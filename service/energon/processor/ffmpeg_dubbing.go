package processor

import (
	"context"
	"encoding/binary"
	"fmt"
	"math"
	"os/exec"
	"slices"
	"strings"
)

type ffmpegPreparedAmbientBed struct {
	sourceIndex    int
	start          float64
	sampleDuration float64
	volume         float64
	enabled        bool
}

type ffmpegAmbientWindow struct {
	start    float64
	duration float64
	meanDB   float64
	score    float64
	valid    bool
}

type ffmpegClipAmbientProfile struct {
	valid          bool
	constantSteady bool
	totalDB        []float64
	vocalDB        []float64
	p10            float64
	p20            float64
	p50            float64
	p90            float64
	p95            float64
	maxDB          float64
	vocalP10       float64
	vocalP20       float64
	vocalP95       float64
	vocalMaxDB     float64
	bestWindow     ffmpegAmbientWindow
}

const (
	separateDubbingSampleRate   = 16000
	separateDubbingFrameSamples = 800 // 50ms @ 16kHz
	separateDubbingFrameSeconds = 0.05
)

// prepareFFmpegSeparateDubbingAmbience eliminates AI-generated human vocals from
// original video audio tracks when mixing independent dubbing (voice_mode="auto"),
// preserving only clean, continuous background/environment sound.
func prepareFFmpegSeparateDubbingAmbience(
	ctx context.Context,
	composition ffmpegComposition,
	clips []ffmpegPreparedClip,
) error {
	if composition.PreserveAmbience || !composition.StoryboardVoiceTiming || len(clips) == 0 {
		return nil
	}
	hasSeparateSpeech := false
	for _, clip := range clips {
		if len(clip.SpeechTracks) > 0 {
			hasSeparateSpeech = true
			break
		}
	}
	var narrationRanges [][2]float64
	for _, track := range composition.AudioTracks {
		if strings.EqualFold(strings.TrimSpace(track.Kind), "narration") && track.Volume > 0 {
			hasSeparateSpeech = true
			end := track.EndTime
			if end <= track.StartTime {
				end = track.StartTime + 4.0
			}
			narrationRanges = append(narrationRanges, [2]float64{track.StartTime, end})
		}
	}
	if !hasSeparateSpeech {
		return nil
	}

	hasAmbientCandidate := false
	for _, clip := range clips {
		if clip.HasOriginalAudio && clip.OriginalAudioInputIndex >= 0 &&
			clip.Clip.OriginalVolume > 0 && clip.Clip.OriginalVolume < 0.99 {
			hasAmbientCandidate = true
			break
		}
	}
	if !hasAmbientCandidate {
		return nil
	}
	if _, err := exec.LookPath("ffmpeg"); err != nil {
		return nil
	}

	clipDubbed := make([]bool, len(clips))
	cursor := 0.0
	for i, clip := range clips {
		start := cursor
		end := cursor + clip.Duration
		cursor = end
		if len(clip.SpeechTracks) > 0 {
			clipDubbed[i] = true
			continue
		}
		for _, nr := range narrationRanges {
			if nr[0] < end-0.02 && nr[1] > start+0.02 {
				clipDubbed[i] = true
				break
			}
		}
	}

	profiles := make([]ffmpegClipAmbientProfile, len(clips))
	for i, clip := range clips {
		if !clip.HasOriginalAudio || clip.OriginalAudioInputIndex < 0 ||
			clip.Clip.OriginalVolume <= 0 || clip.Clip.OriginalVolume >= 0.99 {
			continue
		}
		profile, err := analyzeFFmpegClipAmbience(ctx, clip)
		if err != nil {
			return err
		}
		profiles[i] = profile
	}

	var validWindowMeans []float64
	for _, p := range profiles {
		if p.bestWindow.valid {
			validWindowMeans = append(validWindowMeans, p.bestWindow.meanDB)
		}
	}
	slices.Sort(validWindowMeans)
	sceneFloorDB := -32.0
	if len(validWindowMeans) > 0 {
		sceneFloorDB = validWindowMeans[len(validWindowMeans)/2]
	}

	needsCleanAmbient := make([]bool, len(clips))
	for i, p := range profiles {
		if !p.valid || p.constantSteady {
			continue
		}
		if clipDubbed[i] {
			if p.maxDB > -26.0 || p.vocalMaxDB > p.vocalP20+5.0 || p.p90-p.p20 > 5.5 {
				needsCleanAmbient[i] = true
			}
		} else if hasSustainedVocalBurst(p) {
			needsCleanAmbient[i] = true
		}
	}

	for i := range clips {
		if !needsCleanAmbient[i] {
			continue
		}
		sourceIdx, win, found := pickCleanAmbientSource(i, profiles, needsCleanAmbient, sceneFloorDB)
		if !found {
			clips[i].SuppressOriginalVocals = true
			continue
		}
		vol := clips[i].Clip.OriginalVolume
		if outDB := win.meanDB + 20*math.Log10(max(1e-4, vol)); outDB > -33.0 {
			vol = min(vol, math.Pow(10, (-33.0-win.meanDB)/20))
		}
		clips[i].AmbientBed = ffmpegPreparedAmbientBed{
			sourceIndex:    sourceIdx,
			start:          clips[sourceIdx].Clip.SourceStart + win.start,
			sampleDuration: win.duration,
			volume:         vol,
			enabled:        true,
		}
	}
	return nil
}

func analyzeFFmpegClipAmbience(ctx context.Context, clip ffmpegPreparedClip) (ffmpegClipAmbientProfile, error) {
	audioPath := clip.VisualVideoPath
	if clip.OriginalAudioInputIndex != clip.VisualVideoInputIndex && strings.TrimSpace(clip.Clip.OriginalAudio) != "" {
		audioPath = clip.Clip.OriginalAudio
	}
	args := []string{"-v", "error"}
	if clip.Clip.SourceStart > 0 {
		args = append(args, "-ss", formatFFmpegSeconds(clip.Clip.SourceStart))
	}
	args = append(args,
		"-i", audioPath,
		"-vn",
		"-t", formatFFmpegSeconds(clip.Duration),
		"-ac", "1",
		"-ar", fmt.Sprintf("%d", separateDubbingSampleRate),
		"-f", "s16le",
		"pipe:1",
	)
	raw, err := exec.CommandContext(ctx, "ffmpeg", args...).Output()
	if err != nil {
		return ffmpegClipAmbientProfile{}, fmt.Errorf("分析镜头 %s 环境底声失败: %w", clip.Clip.ID, err)
	}
	frameBytes := separateDubbingFrameSamples * 2
	numFrames := len(raw) / frameBytes
	if numFrames < 4 {
		return ffmpegClipAmbientProfile{}, nil
	}

	// 1st-order cascade bandpass [300 Hz .. 3600 Hz] to isolate human speech fundamentals & formants.
	const dt = 1.0 / separateDubbingSampleRate
	rcHP := 1.0 / (2 * math.Pi * 300.0)
	alphaHP := rcHP / (rcHP + dt)
	rcLP := 1.0 / (2 * math.Pi * 3600.0)
	alphaLP := dt / (rcLP + dt)

	var prevX, prevHP, prevLP float64
	totalDB := make([]float64, numFrames)
	vocalDB := make([]float64, numFrames)
	for f := 0; f < numFrames; f++ {
		var sumTotal, sumVocal float64
		base := f * frameBytes
		for s := 0; s < separateDubbingFrameSamples; s++ {
			off := base + s*2
			x := float64(int16(binary.LittleEndian.Uint16(raw[off:off+2]))) / 32768.0
			hp := alphaHP * (prevHP + x - prevX)
			prevX = x
			prevHP = hp
			bp := prevLP + alphaLP*(hp-prevLP)
			prevLP = bp
			sumTotal += x * x
			sumVocal += bp * bp
		}
		rmsTotal := math.Sqrt(sumTotal / separateDubbingFrameSamples)
		rmsVocal := math.Sqrt(sumVocal / separateDubbingFrameSamples)
		totalDB[f] = 20 * math.Log10(max(1e-5, rmsTotal))
		vocalDB[f] = 20 * math.Log10(max(1e-5, rmsVocal))
	}

	sortedTotal := slices.Clone(totalDB)
	sortedVocal := slices.Clone(vocalDB)
	slices.Sort(sortedTotal)
	slices.Sort(sortedVocal)

	pct := func(vals []float64, q float64) float64 {
		idx := int(math.Round(float64(len(vals)-1) * q))
		return vals[max(0, min(len(vals)-1, idx))]
	}

	profile := ffmpegClipAmbientProfile{
		valid:      true,
		totalDB:    totalDB,
		vocalDB:    vocalDB,
		p10:        pct(sortedTotal, 0.10),
		p20:        pct(sortedTotal, 0.20),
		p50:        pct(sortedTotal, 0.50),
		p90:        pct(sortedTotal, 0.90),
		p95:        pct(sortedTotal, 0.95),
		maxDB:      sortedTotal[len(sortedTotal)-1],
		vocalP10:   pct(sortedVocal, 0.10),
		vocalP20:   pct(sortedVocal, 0.20),
		vocalP95:   pct(sortedVocal, 0.95),
		vocalMaxDB: sortedVocal[len(sortedVocal)-1],
	}
	profile.constantSteady = (profile.p95-profile.p10 <= 2.5) && (profile.vocalP95-profile.vocalP10 <= 2.5)
	profile.bestWindow = findBestCleanAmbientWindow(profile)
	return profile, nil
}

func findBestCleanAmbientWindow(profile ffmpegClipAmbientProfile) ffmpegAmbientWindow {
	n := len(profile.totalDB)
	if n < 16 {
		return ffmpegAmbientWindow{}
	}
	if profile.constantSteady {
		if profile.p50 <= -23.0 && profile.p50 >= -52.0 && profile.vocalP95 <= -24.0 {
			startFrame := min(2, n/4)
			durFrames := min(36, n-startFrame*2)
			if durFrames >= 12 {
				return ffmpegAmbientWindow{
					start:    float64(startFrame) * separateDubbingFrameSeconds,
					duration: float64(durFrames) * separateDubbingFrameSeconds,
					meanDB:   profile.p50,
					score:    20.0,
					valid:    true,
				}
			}
		}
		return ffmpegAmbientWindow{}
	}

	edge := 2 // skip 100ms at clip boundaries
	if n < edge*2+16 {
		edge = 0
	}
	var best ffmpegAmbientWindow
	best.score = -1e9
	for winFrames := min(36, n-edge*2); winFrames >= 16; winFrames -= 2 {
		for s := edge; s+winFrames <= n-edge; s += 2 {
			minT, maxT, sumT, sumV := 1e9, -1e9, 0.0, 0.0
			clean := true
			for f := s; f < s+winFrames; f++ {
				tDB := profile.totalDB[f]
				vDB := profile.vocalDB[f]
				if tDB > -22.5 || vDB > -24.0 || vDB > profile.vocalP20+5.5 {
					clean = false
					break
				}
				if tDB < minT {
					minT = tDB
				}
				if tDB > maxT {
					maxT = tDB
				}
				sumT += tDB
				sumV += vDB
			}
			if !clean {
				continue
			}
			meanT := sumT / float64(winFrames)
			meanV := sumV / float64(winFrames)
			spread := maxT - minT
			if spread > 7.5 || meanT < -52.0 {
				continue
			}
			durSec := float64(winFrames) * separateDubbingFrameSeconds
			// Reward longer duration, steadier envelope, and non-vocal spectral balance.
			score := durSec*6.0 - spread*1.2 - (meanV-meanT)*0.8
			if score > best.score {
				best = ffmpegAmbientWindow{
					start:    float64(s) * separateDubbingFrameSeconds,
					duration: durSec,
					meanDB:   meanT,
					score:    score,
					valid:    true,
				}
			}
		}
	}
	return best
}

func hasSustainedVocalBurst(profile ffmpegClipAmbientProfile) bool {
	n := len(profile.vocalDB)
	if n < 7 {
		return false
	}
	for s := 0; s+7 <= n; s++ {
		loudVocalFrames := 0
		for f := s; f < s+7; f++ {
			if profile.vocalDB[f] > -20.5 &&
				profile.vocalDB[f] > profile.vocalP20+8.5 &&
				profile.vocalDB[f] >= profile.totalDB[f]-3.0 {
				loudVocalFrames++
			}
		}
		if loudVocalFrames >= 5 {
			return true
		}
	}
	return false
}

func pickCleanAmbientSource(
	targetIdx int,
	profiles []ffmpegClipAmbientProfile,
	needsClean []bool,
	sceneFloorDB float64,
) (int, ffmpegAmbientWindow, bool) {
	own := profiles[targetIdx].bestWindow
	if own.valid && own.duration >= 1.0 && math.Abs(own.meanDB-sceneFloorDB) <= 8.0 {
		return targetIdx, own, true
	}
	bestIdx := -1
	bestScore := -1e9
	for k, p := range profiles {
		if !p.bestWindow.valid {
			continue
		}
		dist := math.Abs(float64(k - targetIdx))
		cleanClipBonus := 0.0
		if !needsClean[k] {
			cleanClipBonus = 3.0
		}
		levelPenalty := math.Max(0, math.Abs(p.bestWindow.meanDB-sceneFloorDB)-4.0) * 1.2
		candidateScore := p.bestWindow.score + cleanClipBonus - dist*2.5 - levelPenalty
		if candidateScore > bestScore {
			bestScore = candidateScore
			bestIdx = k
		}
	}
	if bestIdx < 0 {
		return -1, ffmpegAmbientWindow{}, false
	}
	return bestIdx, profiles[bestIdx].bestWindow, true
}

func appendFFmpegAmbientBedFilters(
	filters []string,
	clips []ffmpegPreparedClip,
	index int,
	clipOutput string,
) []string {
	clip := clips[index]
	source := clips[clip.AmbientBed.sourceIndex]
	fwdLabel := fmt.Sprintf("ambfwd%d", index)
	revSrcLabel := fmt.Sprintf("ambrevsrc%d", index)
	revLabel := fmt.Sprintf("ambrev%d", index)
	loopSamples := max(2, int(math.Round(clip.AmbientBed.sampleDuration*48000))*2)
	edgeFade := min(0.035, clip.Duration/4)
	return append(filters,
		fmt.Sprintf(
			"[%d:a:0]atrim=start=%s:duration=%s,asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,highpass=f=65,equalizer=f=1150:t=o:w=2.0:g=-6,volume=%s,asplit=2[%s][%s]",
			source.OriginalAudioInputIndex,
			formatFFmpegSeconds(clip.AmbientBed.start),
			formatFFmpegSeconds(clip.AmbientBed.sampleDuration),
			formatFFmpegVolume(clip.AmbientBed.volume),
			fwdLabel,
			revSrcLabel,
		),
		fmt.Sprintf("[%s]areverse,asetpts=N/SR/TB[%s]", revSrcLabel, revLabel),
		fmt.Sprintf(
			"[%s][%s]concat=n=2:v=0:a=1,aloop=loop=-1:size=%d,atrim=duration=%s,asetpts=N/SR/TB,afade=t=in:st=0:d=%s,afade=t=out:st=%s:d=%s[%s]",
			fwdLabel,
			revLabel,
			loopSamples,
			formatFFmpegSeconds(clip.Duration),
			formatFFmpegSeconds(edgeFade),
			formatFFmpegSeconds(max(0, clip.Duration-edgeFade)),
			formatFFmpegSeconds(edgeFade),
			clipOutput,
		),
	)
}

func buildFFmpegVocalSuppressedBaseFilter(clip ffmpegPreparedClip, clipOutput string) string {
	suppressedVol := clip.Clip.OriginalVolume * 0.40
	return fmt.Sprintf(
		"[%d:a:0]atrim=start=%s:duration=%s,asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,highpass=f=65,equalizer=f=320:t=o:w=1.8:g=-28,equalizer=f=1050:t=o:w=2.0:g=-32,equalizer=f=2800:t=o:w=1.8:g=-30,lowpass=f=5200,volume=%s,apad,atrim=duration=%s[%s]",
		clip.OriginalAudioInputIndex,
		formatFFmpegSeconds(clip.Clip.SourceStart),
		formatFFmpegSeconds(clip.Duration),
		formatFFmpegVolume(suppressedVol),
		formatFFmpegSeconds(clip.Duration),
		clipOutput,
	)
}
