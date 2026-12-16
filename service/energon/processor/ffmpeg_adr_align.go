package processor

import (
	"context"
	"encoding/binary"
	"fmt"
	"math"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"unicode"

	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	frontupload "github.com/dever-package/front/service/upload"
	uploadrepo "github.com/dever-package/front/service/upload/repository"
)

const (
	adrDefaultMinTempo = 1.00
	adrDefaultMaxTempo = 1.12
	adrHardMaxTempo    = 1.18
	adrEnvelopeStepMS  = 20
	adrSampleRate      = 16000
)

type ADRClause struct {
	Index       int     `json:"index"`
	TTSStart    float64 `json:"tts_start"`
	TTSEnd      float64 `json:"tts_end"`
	MuseStart   float64 `json:"muse_start"`
	MuseEnd     float64 `json:"muse_end"`
	ADRStart    float64 `json:"adr_start"`
	ADREnd      float64 `json:"adr_end"`
	Atempo      float64 `json:"atempo"`
	WhisperTTS  string  `json:"whisper_tts"`
	WhisperMuse string  `json:"whisper_muse"`
}

type FFmpegADRResult struct {
	OutputWAV        string      `json:"output_wav"`
	Duration         float64     `json:"duration"`
	PreservedTailEnd float64     `json:"preserved_tail_end,omitempty"`
	Clauses          []ADRClause `json:"clauses"`
}

type SpeakerMasterLine struct {
	LineID string
	ShotID string
	Text   string
}

type SlicedSpeakerLine struct {
	LineID    string
	ShotID    string
	LocalPath string
	Duration  float64
}

type adrEnvelopeFrame struct {
	Time float64
	DB   float64
}

type adrCharSpan struct {
	Char      rune
	Start     float64
	End       float64
	WordID    int
	WordStart float64
	WordEnd   float64
}

type adrAnchorPair struct {
	Src int
	Dst int
}

func runADRFFmpeg(ctx context.Context, args ...string) error {
	cmd := exec.CommandContext(ctx, "ffmpeg", args...)
	if out, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("ffmpeg 执行失败: %w (%s)", err, strings.TrimSpace(string(out)))
	}
	return nil
}

func adrSpeechEnvelope(ctx context.Context, mediaPath string, stepMS int) (float64, []adrEnvelopeFrame, error) {
	cmd := exec.CommandContext(
		ctx, "ffmpeg", "-v", "error", "-i", mediaPath,
		"-af", "highpass=f=250,lowpass=f=3500",
		"-ac", "1", "-ar", strconv.Itoa(adrSampleRate), "-f", "s16le", "-",
	)
	raw, err := cmd.Output()
	if err != nil {
		return 0, nil, fmt.Errorf("提取语音频段能量失败: %w", err)
	}
	n := len(raw) / 2
	if n == 0 {
		return 0, nil, fmt.Errorf("音频流为空: %s", mediaPath)
	}
	step := adrSampleRate * stepMS / 1000
	if step < 1 {
		step = 1
	}
	frames := make([]adrEnvelopeFrame, 0, (n+step-1)/step)
	for i := 0; i < n; i += step {
		end := min(n, i+step)
		var sumSq float64
		for j := i; j < end; j++ {
			v := float64(int16(binary.LittleEndian.Uint16(raw[j*2 : j*2+2])))
			sumSq += v * v
		}
		rms := math.Sqrt(sumSq/float64(end-i)) / 32768.0
		if rms < 1e-6 {
			rms = 1e-6
		}
		frames = append(frames, adrEnvelopeFrame{
			Time: float64(i) / float64(adrSampleRate),
			DB:   20.0 * math.Log10(rms),
		})
	}
	return float64(n) / float64(adrSampleRate), frames, nil
}

func adrFindSpeechIslands(dur float64, env []adrEnvelopeFrame, stepS, threshDB, mergeGapS, minIslandS float64) [][2]float64 {
	var raw [][2]float64
	inSeg := false
	start := 0.0
	for _, f := range env {
		if f.DB >= threshDB && !inSeg {
			inSeg = true
			start = f.Time
		} else if f.DB < threshDB && inSeg {
			inSeg = false
			raw = append(raw, [2]float64{start, f.Time})
		}
	}
	if inSeg {
		raw = append(raw, [2]float64{start, dur})
	}
	var merged [][2]float64
	for _, seg := range raw {
		if len(merged) > 0 && seg[0]-merged[len(merged)-1][1] < mergeGapS {
			merged[len(merged)-1][1] = seg[1]
		} else {
			merged = append(merged, seg)
		}
	}
	var filtered [][2]float64
	for _, seg := range merged {
		if seg[1]-seg[0] >= minIslandS {
			filtered = append(filtered, seg)
		}
	}
	if len(filtered) == 0 {
		return nil
	}
	padded := make([][2]float64, len(filtered))
	for i, seg := range filtered {
		lo := 0.0
		if i > 0 {
			lo = (filtered[i-1][1] + seg[0]) * 0.5
		}
		hi := dur
		if i+1 < len(filtered) {
			hi = (seg[1] + filtered[i+1][0]) * 0.5
		}
		padded[i] = [2]float64{
			math.Round(math.Max(lo, seg[0]-stepS)*1000) / 1000,
			math.Round(math.Min(hi, seg[1]+stepS*1.5)*1000) / 1000,
		}
	}
	return padded
}

func adrStripPunctRunes(text string) []rune {
	var out []rune
	for _, r := range text {
		if unicode.IsLetter(r) || unicode.IsDigit(r) {
			out = append(out, unicode.ToLower(r))
		}
	}
	return out
}

func adrExpandWhisperChars(tr WhisperTranscript) []adrCharSpan {
	var chars []adrCharSpan
	wordID := 0
	for _, w := range tr.Words {
		runes := adrStripPunctRunes(w.Word)
		if len(runes) == 0 {
			continue
		}
		dur := math.Max(0.02, w.End-w.Start)
		per := dur / float64(len(runes))
		for i, r := range runes {
			s := w.Start + float64(i)*per
			chars = append(chars, adrCharSpan{
				Char:      r,
				Start:     s,
				End:       s + per,
				WordID:    wordID,
				WordStart: w.Start,
				WordEnd:   w.End,
			})
		}
		wordID++
	}
	return chars
}

// adrComputeLCSAnchors finds monotonic matching character indices between src and dst
// so homophones or accented syllables are smoothly interpolated between exact matches.
func adrComputeLCSAnchors(src, dst []rune) []adrAnchorPair {
	n, m := len(src), len(dst)
	if n == 0 || m == 0 {
		return nil
	}
	dp := make([][]int, n+1)
	for i := range dp {
		dp[i] = make([]int, m+1)
	}
	for i := n - 1; i >= 0; i-- {
		for j := m - 1; j >= 0; j-- {
			if src[i] == dst[j] {
				dp[i][j] = dp[i+1][j+1] + 1
			} else if dp[i+1][j] >= dp[i][j+1] {
				dp[i][j] = dp[i+1][j]
			} else {
				dp[i][j] = dp[i][j+1]
			}
		}
	}
	anchors := []adrAnchorPair{{Src: 0, Dst: 0}}
	i, j := 0, 0
	for i < n && j < m {
		if src[i] == dst[j] {
			anchors = append(anchors, adrAnchorPair{Src: i, Dst: j})
			i++
			j++
		} else if dp[i+1][j] >= dp[i][j+1] {
			i++
		} else {
			j++
		}
	}
	anchors = append(anchors, adrAnchorPair{Src: n - 1, Dst: m - 1})
	var clean []adrAnchorPair
	for _, a := range anchors {
		if len(clean) > 0 && a.Src == clean[len(clean)-1].Src {
			continue
		}
		if len(clean) > 0 && a.Dst < clean[len(clean)-1].Dst {
			a.Dst = clean[len(clean)-1].Dst
		}
		clean = append(clean, a)
	}
	return clean
}

func adrMapIndex(idx, srcLen, dstLen int, anchors []adrAnchorPair) int {
	if dstLen <= 0 || srcLen <= 1 {
		return 0
	}
	for k := 0; k < len(anchors)-1; k++ {
		a0, a1 := anchors[k], anchors[k+1]
		if a0.Src <= idx && idx <= a1.Src {
			if a1.Src == a0.Src {
				return max(0, min(dstLen-1, a0.Dst))
			}
			frac := float64(idx-a0.Src) / float64(a1.Src-a0.Src)
			mapped := int(math.Round(float64(a0.Dst) + frac*float64(a1.Dst-a0.Dst)))
			return max(0, min(dstLen-1, mapped))
		}
	}
	return dstLen - 1
}

func adrRefineMuseWindow(env []adrEnvelopeFrame, threshDB, wStart, wEnd, prevEnd, clipDur float64) (float64, float64) {
	scanLo := math.Max(prevEnd, wStart-0.04)
	onset := -1.0
	for _, f := range env {
		if f.Time < scanLo {
			continue
		}
		if f.Time > wEnd {
			break
		}
		if f.DB >= threshDB {
			onset = math.Max(prevEnd, f.Time-0.02)
			break
		}
	}
	if onset < 0 {
		onset = math.Max(prevEnd, wStart)
	}

	scanHi := math.Min(clipDur, wEnd+0.08)
	offset := -1.0
	for i := len(env) - 1; i >= 0; i-- {
		f := env[i]
		if f.Time > scanHi {
			continue
		}
		if f.Time < onset+0.08 {
			break
		}
		if f.DB >= threshDB {
			offset = math.Min(clipDur, f.Time+0.04)
			break
		}
	}
	if offset < 0 || offset <= onset+0.08 {
		offset = math.Min(clipDur, math.Max(onset+0.15, wEnd))
	}
	return math.Round(onset*1000) / 1000, math.Round(offset*1000) / 1000
}

// SliceSpeakerMaster globally loudness-normalizes one single-pass speaker master track
// once (eliminating shot-to-shot timbre/level drift), then uses Whisper word timestamps
// and silence-dip boundaries to slice clean individual line WAVs.
func SliceSpeakerMaster(
	ctx context.Context,
	masterPath string,
	lines []SpeakerMasterLine,
	workDir string,
) ([]SlicedSpeakerLine, error) {
	if len(lines) == 0 {
		return nil, nil
	}
	if err := os.MkdirAll(workDir, 0o755); err != nil {
		return nil, err
	}
	normPath := filepath.Join(workDir, "master_norm.wav")
	if err := runADRFFmpeg(
		ctx, "-y", "-v", "error", "-i", masterPath,
		"-af", "loudnorm=I=-16:TP=-1.5:LRA=8",
		"-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", normPath,
	); err != nil {
		return nil, fmt.Errorf("母带全局响度归一化失败: %w", err)
	}

	dur, env, err := adrSpeechEnvelope(ctx, normPath, adrEnvelopeStepMS)
	if err != nil {
		return nil, err
	}
	if len(lines) == 1 {
		outPath := filepath.Join(workDir, "line_01_"+sanitizeADRFilePart(lines[0].LineID)+".wav")
		// Trim excess leading/trailing silence (e.g. x_vector_only sometimes emits 1-5s of leading breath/silence).
		if tr, err := TranscribeWithWhisper(ctx, normPath, "zh", ""); err == nil {
			if chars := adrExpandWhisperChars(tr); len(chars) > 0 {
				s := math.Max(0, chars[0].Start-0.15)
				e := math.Min(dur, chars[len(chars)-1].End+0.20)
				if e > s+0.20 && (s > 0.25 || dur-e > 0.35) {
					segDur := e - s
					fadeOut := math.Max(0, segDur-0.02)
					af := fmt.Sprintf("atrim=start=%.3f:end=%.3f,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.015,afade=t=out:st=%.3f:d=0.02", s, e, fadeOut)
					if err := runADRFFmpeg(ctx, "-y", "-v", "error", "-i", normPath, "-af", af, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", outPath); err == nil {
						return []SlicedSpeakerLine{{
							LineID:    lines[0].LineID,
							ShotID:    lines[0].ShotID,
							LocalPath: outPath,
							Duration:  math.Round(segDur*1000) / 1000,
						}}, nil
					}
				}
			}
		}
		if err := copyFile(normPath, outPath); err != nil {
			return nil, err
		}
		return []SlicedSpeakerLine{{
			LineID:    lines[0].LineID,
			ShotID:    lines[0].ShotID,
			LocalPath: outPath,
			Duration:  math.Round(dur*1000) / 1000,
		}}, nil
	}

	var expectedRunes []rune
	lineBounds := make([][2]int, len(lines))
	for i, line := range lines {
		startIdx := len(expectedRunes)
		expectedRunes = append(expectedRunes, adrStripPunctRunes(line.Text)...)
		endIdx := len(expectedRunes) - 1
		if endIdx < startIdx {
			endIdx = startIdx
		}
		lineBounds[i] = [2]int{startIdx, endIdx}
	}

	// Omit initial_prompt on Chinese word-timestamp requests so faster-whisper large-v3-turbo
	// does not emit U+FFFD on full-width punctuation and truncate words[].
	tr, err := TranscribeWithWhisper(ctx, normPath, "zh", "")
	if err != nil {
		return nil, err
	}
	chars := adrExpandWhisperChars(tr)
	if len(chars) == 0 || len(expectedRunes) == 0 {
		return nil, fmt.Errorf("母带转写未检测到有效语音，无法切片")
	}

	actualRunes := make([]rune, len(chars))
	for i, c := range chars {
		actualRunes[i] = c.Char
	}
	anchors := adrComputeLCSAnchors(expectedRunes, actualRunes)

	// Map each line's expected character span to Whisper's actual start/end,
	// then cut cleanly at the quietest midpoint between adjacent lines.
	rawRanges := make([][2]float64, len(lines))
	for i, b := range lineBounds {
		j0 := adrMapIndex(b[0], len(expectedRunes), len(chars), anchors)
		j1 := max(j0, adrMapIndex(b[1], len(expectedRunes), len(chars), anchors))
		rawRanges[i] = [2]float64{chars[j0].Start, chars[j1].End}
	}

	cuts := make([]float64, len(lines)+1)
	cuts[0] = math.Max(0, rawRanges[0][0]-0.15)
	if cuts[0] < 0.25 {
		cuts[0] = 0.0
	}
	cuts[len(lines)] = math.Min(dur, rawRanges[len(lines)-1][1]+0.20)
	if dur-cuts[len(lines)] < 0.35 {
		cuts[len(lines)] = dur
	}
	for i := 0; i < len(lines)-1; i++ {
		lo := rawRanges[i][1]
		hi := rawRanges[i+1][0]
		mid := math.Min(dur, math.Max(0, (lo+hi)*0.5))
		// Search a slightly expanded silence window (handles both clear gaps and
		// tight/overlapping Whisper segment boundaries) using a 5-frame (~100ms)
		// smoothed RMS average so we land in the deepest sustained breath valley.
		searchLo := math.Max(rawRanges[i][0]+0.25, math.Min(lo, hi)-0.45)
		searchHi := math.Min(rawRanges[i+1][1]-0.25, math.Max(lo, hi)+0.45)
		bestT := mid
		if searchHi > searchLo && len(env) > 0 {
			bestDB := 0.0
			bestDist := math.MaxFloat64
			found := false
			for idx, f := range env {
				if f.Time < searchLo || f.Time > searchHi {
					continue
				}
				sumDB := 0.0
				count := 0
				for k := idx - 2; k <= idx+2; k++ {
					if k >= 0 && k < len(env) {
						sumDB += env[k].DB
						count++
					}
				}
				avgDB := sumDB / float64(count)
				dist := math.Abs(f.Time - mid)
				if !found || avgDB < bestDB-0.5 || (math.Abs(avgDB-bestDB) <= 0.5 && dist < bestDist) {
					bestDB = avgDB
					bestT = f.Time
					bestDist = dist
					found = true
				}
			}
		}
		if bestT <= cuts[i]+0.15 {
			bestT = math.Min(dur-0.1, math.Max(mid, cuts[i]+0.15))
		}
		cuts[i+1] = math.Round(bestT*1000) / 1000
	}

	results := make([]SlicedSpeakerLine, 0, len(lines))
	for i, line := range lines {
		s := math.Max(0, cuts[i])
		e := math.Min(dur, cuts[i+1])
		if e <= s+0.05 {
			return nil, fmt.Errorf("母带切片第 %d 句（%s）时间范围异常: %.2f–%.2fs", i+1, line.LineID, s, e)
		}
		segDur := e - s
		fadeOut := math.Max(0, segDur-0.02)
		outPath := filepath.Join(workDir, fmt.Sprintf("line_%02d_%s.wav", i+1, sanitizeADRFilePart(line.LineID)))
		af := fmt.Sprintf("atrim=start=%.3f:end=%.3f,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.015,afade=t=out:st=%.3f:d=0.02", s, e, fadeOut)
		if err := runADRFFmpeg(ctx, "-y", "-v", "error", "-i", normPath, "-af", af, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", outPath); err != nil {
			return nil, fmt.Errorf("切出母带第 %d 句失败: %w", i+1, err)
		}
		results = append(results, SlicedSpeakerLine{
			LineID:    line.LineID,
			ShotID:    line.ShotID,
			LocalPath: outPath,
			Duration:  math.Round(segDur*1000) / 1000,
		})
	}
	return results, nil
}

func adrRefineTTSSlice(env []adrEnvelopeFrame, ttsChars []adrCharSpan, i0, i1 int, ttsDur float64) (float64, float64) {
	const threshDB = -38.0
	rawS := ttsChars[i0].Start
	rawE := ttsChars[i1].End

	var ts float64
	if i0 == 0 {
		// Anchor at Whisper's first character and walk backward up to 450ms while speech
		// continues above an adaptive floor (stopping after >=0.45s of silence or past
		// rawS-0.45). This preserves soft/dropped leading syllables without absorbing
		// multi-second leading noise bursts or ambient hiss before speech onset.
		scanLo := math.Max(0, rawS-0.45)
		speechPeak := -120.0
		for _, f := range env {
			if f.Time >= rawS && f.Time <= rawE && f.DB > speechPeak {
				speechPeak = f.DB
			}
		}
		leadThresh := threshDB
		if speechPeak > -30.0 {
			leadThresh = math.Min(-24.0, math.Max(threshDB, speechPeak-18.0))
		}
		found := false
		startK := -1
		for k, f := range env {
			if f.Time < rawS {
				continue
			}
			if f.Time > rawE {
				break
			}
			if f.DB >= leadThresh {
				startK = k
				break
			}
		}
		if startK < 0 {
			for k := len(env) - 1; k >= 0; k-- {
				if env[k].Time <= rawS && env[k].Time >= scanLo && env[k].DB >= leadThresh {
					startK = k
					break
				}
			}
		}
		if startK >= 0 {
			ts = math.Max(scanLo, env[startK].Time-0.02)
			found = true
			lastActiveT := env[startK].Time
			for k := startK - 1; k >= 0; k-- {
				if env[k].Time < scanLo {
					break
				}
				if env[k].DB >= leadThresh {
					ts = math.Max(scanLo, env[k].Time-0.02)
					lastActiveT = env[k].Time
				} else if lastActiveT-env[k].Time >= 0.45 {
					break
				}
			}
		}
		if !found {
			ts = math.Max(0, rawS)
		}
	} else {
		prevE := ttsChars[i0-1].End
		gap := rawS - prevE
		if gap >= 0.08 {
			scanLo := math.Max(prevE+gap*0.45, rawS-0.12)
			found := false
			for _, f := range env {
				if f.Time < scanLo {
					continue
				}
				if f.Time > rawE {
					break
				}
				if f.DB >= threshDB {
					ts = math.Max(scanLo, f.Time-0.02)
					found = true
					break
				}
			}
			if !found {
				ts = rawS
			}
		} else {
			ts = (prevE + rawS) * 0.5
			firstEnd := ttsChars[i0].End
			if firstEnd-ts >= 0.22 {
				var sub []adrEnvelopeFrame
				for _, f := range env {
					if f.Time >= ts && f.Time <= firstEnd {
						sub = append(sub, f)
					}
				}
				lastActive := -1
				for k := len(sub) - 1; k >= 0; k-- {
					if sub[k].DB >= threshDB {
						lastActive = k
						break
					}
				}
				if lastActive >= 0 {
					onsetK := lastActive
					for onsetK > 0 && sub[onsetK-1].DB >= threshDB {
						onsetK--
					}
					silK := onsetK - 1
					silCount := 0
					for silK >= 0 && sub[silK].DB < threshDB {
						silCount++
						silK--
					}
					if silCount >= 3 {
						ts = math.Max(ts, sub[onsetK].Time-0.02)
					}
				}
			}
		}
	}

	var te float64
	if i1 >= len(ttsChars)-1 {
		// Anchor at Whisper's last character and walk forward while speech continues
		// (stopping after >=0.50s of silence). This preserves trailing words truncated from
		// Whisper word timestamps without grabbing distant trailing clicks/breath.
		found := false
		endK := -1
		for k := len(env) - 1; k >= 0; k-- {
			if env[k].Time > rawE {
				continue
			}
			if env[k].Time < ts+0.06 {
				break
			}
			if env[k].DB >= threshDB {
				endK = k
				break
			}
		}
		if endK < 0 {
			for k, f := range env {
				if f.Time >= rawE && f.Time <= rawE+0.50 && f.DB >= threshDB {
					endK = k
					break
				}
			}
		}
		if endK >= 0 {
			te = math.Min(ttsDur, env[endK].Time+0.03)
			found = true
			lastActiveT := env[endK].Time
			for k := endK + 1; k < len(env); k++ {
				if env[k].DB >= threshDB {
					te = math.Min(ttsDur, env[k].Time+0.03)
					lastActiveT = env[k].Time
				} else if env[k].Time-lastActiveT >= 0.50 {
					break
				}
			}
		}
		if !found {
			te = math.Min(ttsDur, rawE+0.03)
		}
	} else {
		nextS := ttsChars[i1+1].Start
		gap := nextS - rawE
		if gap >= 0.08 {
			scanHi := math.Min(nextS-gap*0.45, rawE+0.12)
			found := false
			for k := len(env) - 1; k >= 0; k-- {
				f := env[k]
				if f.Time > scanHi {
					continue
				}
				if f.Time < ts+0.06 {
					break
				}
				if f.DB >= threshDB {
					te = math.Min(scanHi, f.Time+0.025)
					found = true
					break
				}
			}
			if !found {
				te = rawE
			}
		} else {
			te = (rawE + nextS) * 0.5
		}
	}

	if te <= ts+0.05 {
		te = math.Min(ttsDur, ts+math.Max(0.08, rawE-rawS))
	}
	return math.Round(ts*1000) / 1000, math.Round(te*1000) / 1000
}

// AlignDialogueClipADR separates the original actor's voice via HDemucs, preserves all
// original scene sound effects and room ambience via secondary STFT spectral masking,
// and aligns dubbed dialogue clause-by-clause onto the original performance's onset and
// pauses without forced speed distortion.
func AlignDialogueClipADR(
	ctx context.Context,
	museClipPath string,
	ttsLinePath string,
	trimStart float64,
	targetDur float64,
	lineTextHint string,
	preNormalized bool,
	workDir string,
	prefix string,
) (FFmpegADRResult, error) {
	if err := os.MkdirAll(workDir, 0o755); err != nil {
		return FFmpegADRResult{}, err
	}
	museAudioPath := filepath.Join(workDir, prefix+"_muse.wav")
	trimFilter := fmt.Sprintf("atrim=start=%.3f:duration=%.3f,asetpts=PTS-STARTPTS", math.Max(0, trimStart), targetDur)
	if targetDur <= 0 {
		trimFilter = fmt.Sprintf("atrim=start=%.3f,asetpts=PTS-STARTPTS", math.Max(0, trimStart))
	}
	if err := runADRFFmpeg(
		ctx, "-y", "-v", "error", "-i", museClipPath,
		"-af", trimFilter, "-ac", "2", "-ar", "44100", "-c:a", "pcm_s16le", museAudioPath,
	); err != nil {
		return FFmpegADRResult{}, fmt.Errorf("提取视频原声进行 ADR 对齐失败: %w", err)
	}

	museVocalPath := filepath.Join(workDir, prefix+"_muse_vocal.wav")
	if err := SeparateVocalsWithComfyUI(ctx, museAudioPath, museVocalPath); err != nil {
		return FFmpegADRResult{}, fmt.Errorf("分离原片人声轨失败: %w", err)
	}

	museDur, museEnv, err := adrSpeechEnvelope(ctx, museVocalPath, adrEnvelopeStepMS)
	if err != nil {
		return FFmpegADRResult{}, err
	}
	clipDur := targetDur
	if clipDur <= 0 {
		clipDur = museDur
	}

	ttsDur, ttsEnv, err := adrSpeechEnvelope(ctx, ttsLinePath, adrEnvelopeStepMS)
	if err != nil {
		return FFmpegADRResult{}, err
	}

	sortedDB := make([]float64, len(museEnv))
	for i, f := range museEnv {
		sortedDB[i] = f.DB
	}
	slices.Sort(sortedDB)
	floorDB := sortedDB[max(0, int(float64(len(sortedDB))*0.20))]
	museThresh := math.Max(floorDB+10.0, -34.0)

	// Omit initial_prompt on Chinese word-timestamp alignment so faster-whisper large-v3-turbo
	// never emits U+FFFD on full-width punctuation and truncates words[] mid-line.
	ttsTr, err := TranscribeWithWhisper(ctx, ttsLinePath, "zh", "")
	if err != nil {
		return FFmpegADRResult{}, err
	}
	museTr, err := TranscribeWithWhisper(ctx, museVocalPath, "zh", "")
	if err != nil {
		return FFmpegADRResult{}, err
	}

	ttsChars := adrExpandWhisperChars(ttsTr)
	museChars := adrExpandWhisperChars(museTr)
	if len(ttsChars) == 0 || len(museChars) == 0 {
		return FFmpegADRResult{}, fmt.Errorf("Whisper 未检测到足够对齐字词 (tts=%d, muse=%d)", len(ttsChars), len(museChars))
	}

	// 1. Detect Muse's real vocal speech islands on the clean HDemucs vocal stem.
	rawMuseIslands := adrFindSpeechIslands(museDur, museEnv, float64(adrEnvelopeStepMS)/1000.0, museThresh, 0.11, 0.12)
	speechStartBound := math.Max(0, museChars[0].Start-0.15)
	speechEndBound := math.Min(clipDur, museChars[len(museChars)-1].End+0.18)
	var museIslands [][2]float64
	for _, isl := range rawMuseIslands {
		if isl[1] >= speechStartBound && isl[0] <= speechEndBound {
			museIslands = append(museIslands, isl)
		}
	}
	if len(museIslands) == 0 {
		museIslands = [][2]float64{{
			math.Round(museChars[0].Start*1000) / 1000,
			math.Round(math.Min(clipDur, museChars[len(museChars)-1].End)*1000) / 1000,
		}}
	}

	// Group Muse characters by atomic Whisper word so multi-char words never split across islands
	var wordGroups [][]int
	for ci, c := range museChars {
		if len(wordGroups) > 0 && museChars[wordGroups[len(wordGroups)-1][0]].WordID == c.WordID {
			wordGroups[len(wordGroups)-1] = append(wordGroups[len(wordGroups)-1], ci)
		} else {
			wordGroups = append(wordGroups, []int{ci})
		}
	}

	islandMuseChars := make([][]int, len(museIslands))
	for _, grp := range wordGroups {
		ws := museChars[grp[0]].WordStart
		we := museChars[grp[len(grp)-1]].WordEnd
		wMid := (ws + we) * 0.5
		bestK := 0
		bestScore := -1.0
		bestNegDist := -1e9
		for k, isl := range museIslands {
			lo := math.Max(ws, isl[0])
			hi := math.Min(we, isl[1])
			ov := 0.0
			if hi > lo {
				activeOv := 0.0
				for _, f := range museEnv {
					if f.Time >= lo && f.Time <= hi && f.DB >= museThresh {
						activeOv += 0.02
					}
				}
				ov = activeOv + (hi-lo)*0.1
			}
			dist := 0.0
			if wMid < isl[0] {
				dist = isl[0] - wMid
			} else if wMid > isl[1] {
				dist = wMid - isl[1]
			}
			endIn := 0.0
			if we >= isl[0] && we <= isl[1]+0.04 {
				endIn = 1.0
			}
			score := ov + endIn*0.06
			if score > bestScore || (score == bestScore && -dist > bestNegDist) {
				bestScore = score
				bestNegDist = -dist
				bestK = k
			}
		}
		islandMuseChars[bestK] = append(islandMuseChars[bestK], grp...)
	}

	type activeIsland struct {
		mStart, mEnd float64
		j0, j1       int
	}
	var active []activeIsland
	for idx, isl := range museIslands {
		idxs := islandMuseChars[idx]
		if len(idxs) == 0 {
			continue
		}
		active = append(active, activeIsland{
			mStart: isl[0],
			mEnd:   math.Min(clipDur, isl[1]),
			j0:     idxs[0],
			j1:     idxs[len(idxs)-1],
		})
	}
	if len(active) == 0 {
		active = []activeIsland{{
			mStart: museIslands[0][0],
			mEnd:   math.Min(clipDur, museIslands[len(museIslands)-1][1]),
			j0:     0,
			j1:     len(museChars) - 1,
		}}
	}

	// Split clauses along authored punctuation boundaries when a single acoustic island
	// spans two distinct clauses (e.g. a brief comma breath <110ms), so every clause
	// aligns to the actor's real onset without altering voice speed.
	if hintSplits := adrPunctuationSplitIndices(lineTextHint, museChars); len(hintSplits) > 0 {
		var punctActive []activeIsland
		for _, isl := range active {
			cur := isl
			for _, splitJ := range hintSplits {
				if splitJ < cur.j0+2 || splitJ > cur.j1-3 {
					continue
				}
				if museChars[splitJ].WordID == museChars[splitJ+1].WordID {
					continue
				}
				splitT := (museChars[splitJ].End + museChars[splitJ+1].Start) * 0.5
				bestT := splitT
				bestDB := 1e9
				for _, f := range museEnv {
					if f.Time >= splitT-0.08 && f.Time <= splitT+0.08 && f.DB < bestDB {
						bestDB = f.DB
						bestT = f.Time
					}
				}
				bestT = math.Round(bestT*1000) / 1000
				nextOnset := math.Round(math.Max(bestT, museChars[splitJ+1].Start-0.02)*1000) / 1000
				if bestT-cur.mStart < 0.45 || cur.mEnd-nextOnset < 0.45 {
					continue
				}
				punctActive = append(punctActive, activeIsland{
					mStart: cur.mStart, mEnd: bestT, j0: cur.j0, j1: splitJ,
				})
				cur = activeIsland{
					mStart: nextOnset, mEnd: cur.mEnd, j0: splitJ + 1, j1: cur.j1,
				}
			}
			punctActive = append(punctActive, cur)
		}
		active = punctActive
	}

	// Only split truly long unbroken monologues (>=12 chars, >=2.60s) on a deep internal
	// breath/energy valley where both halves are >=0.95s. Normal 1-2.5s clauses must stay
	// intact so stop-consonant dips never chop a phrase into tiny <0.8s fragments that force
	// jarring mid-clause speed jumps or false tempo failures.
	var refinedActive []activeIsland
	for _, isl := range active {
		refinedActive = append(refinedActive, isl)
		if isl.j1-isl.j0+1 < 12 || isl.mEnd-isl.mStart < 2.60 {
			continue
		}
		peakDB := -90.0
		for _, f := range museEnv {
			if f.Time >= isl.mStart && f.Time <= isl.mEnd && f.DB > peakDB {
				peakDB = f.DB
			}
		}
		midLo := isl.mStart + (isl.mEnd-isl.mStart)*0.30
		midHi := isl.mStart + (isl.mEnd-isl.mStart)*0.70
		bestSplitJ := -1
		bestSplitT := 0.0
		bestDipDB := 0.0
		for j := isl.j0 + 3; j <= isl.j1-3; j++ {
			if museChars[j].WordID == museChars[j+1].WordID {
				continue
			}
			bt := (museChars[j].End + museChars[j+1].Start) * 0.5
			if bt < midLo || bt > midHi {
				continue
			}
			minDB := 0.0
			minT := bt
			found := false
			for _, f := range museEnv {
				if f.Time < bt-0.06 || f.Time > bt+0.06 {
					continue
				}
				if !found || f.DB < minDB {
					minDB = f.DB
					minT = f.Time
					found = true
				}
			}
			if found && minDB <= peakDB-10.0 && minDB <= -28.0 && (bestSplitJ < 0 || minDB < bestDipDB) {
				bestSplitJ = j
				bestSplitT = math.Round(minT*1000) / 1000
				bestDipDB = minDB
			}
		}
		if bestSplitJ >= 0 && bestSplitT-isl.mStart >= 0.95 && isl.mEnd-bestSplitT >= 0.95 {
			refinedActive = refinedActive[:len(refinedActive)-1]
			refinedActive = append(refinedActive,
				activeIsland{mStart: isl.mStart, mEnd: bestSplitT, j0: isl.j0, j1: bestSplitJ},
				activeIsland{mStart: bestSplitT, mEnd: isl.mEnd, j0: bestSplitJ + 1, j1: isl.j1},
			)
		}
	}
	active = refinedActive

	// 2. Monotonic mapping from Muse chars -> Qwen TTS chars
	ttsRunes := make([]rune, len(ttsChars))
	for i, c := range ttsChars {
		ttsRunes[i] = c.Char
	}
	museRunes := make([]rune, len(museChars))
	for i, c := range museChars {
		museRunes[i] = c.Char
	}
	anchorsM2T := adrComputeLCSAnchors(museRunes, ttsRunes)

	clauses := make([]ADRClause, 0, len(active))
	prevI1 := -1
	nActive := len(active)
	for idx, isl := range active {
		i0 := 0
		if idx > 0 {
			i0 = min(len(ttsChars)-1, prevI1+1)
		}
		var i1 int
		if idx == nActive-1 {
			i1 = len(ttsChars) - 1
		} else {
			mappedI1 := adrMapIndex(isl.j1, len(museChars), len(ttsChars), anchorsM2T)
			if mappedI1+1 < len(ttsChars) && ttsChars[mappedI1].WordID == ttsChars[mappedI1+1].WordID {
				wFirst := mappedI1
				for wFirst > i0 && ttsChars[wFirst-1].WordID == ttsChars[mappedI1].WordID {
					wFirst--
				}
				if wFirst > i0 && (ttsChars[wFirst].Start-ttsChars[wFirst-1].End) >= 0.18 {
					mappedI1 = wFirst - 1
				}
			}
			for mappedI1 > i0 && (ttsChars[mappedI1].Start-ttsChars[mappedI1-1].End) >= 0.20 {
				mappedI1--
			}
			maxAllowed := max(i0, len(ttsChars)-(nActive-idx))
			i1 = max(i0, min(maxAllowed, mappedI1))
		}
		prevI1 = i1

		ts, te := adrRefineTTSSlice(ttsEnv, ttsChars, i0, i1, ttsDur)
		clauses = append(clauses, ADRClause{
			Index:       idx,
			TTSStart:    ts,
			TTSEnd:      te,
			MuseStart:   math.Round(isl.mStart*1000) / 1000,
			MuseEnd:     math.Round(isl.mEnd*1000) / 1000,
			ADRStart:    math.Round(isl.mStart*1000) / 1000,
			WhisperTTS:  string(ttsRunes[i0 : i1+1]),
			WhisperMuse: string(museRunes[isl.j0 : isl.j1+1]),
		})
	}

	// Compact excess internal TTS pauses (>180ms below -38dB) down to a natural 100ms breath
	// ONLY when a TTS clause is slower than Muse's continuous mouth-open window, preventing
	// unnecessary tempo speedup or lip-sync drift.
	clauseSources := make([]string, len(clauses))
	clauseTrimmed := make([]bool, len(clauses))
	for idx := range clauses {
		c := &clauses[idx]
		clauseSources[idx] = ttsLinePath
		srcDur := c.TTSEnd - c.TTSStart
		museDur := c.MuseEnd - c.MuseStart
		if museDur > 0.25 && srcDur > museDur*1.12 && adrHasInternalPause(ttsEnv, c.TTSStart, c.TTSEnd, -38.0, 0.18) {
			compacted := filepath.Join(workDir, fmt.Sprintf("%s_compact_%d.wav", prefix, idx+1))
			af := fmt.Sprintf(
				"atrim=start=%.3f:end=%.3f,asetpts=PTS-STARTPTS,silenceremove=stop_periods=-1:stop_duration=0.10:stop_threshold=-38dB",
				c.TTSStart, c.TTSEnd,
			)
			if err := runADRFFmpeg(ctx, "-y", "-v", "error", "-i", ttsLinePath, "-af", af, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", compacted); err == nil {
				if compDur, _, envErr := adrSpeechEnvelope(ctx, compacted, adrEnvelopeStepMS); envErr == nil && compDur >= 0.15 && compDur < srcDur-0.08 {
					clauseSources[idx] = compacted
					clauseTrimmed[idx] = true
					c.TTSStart = 0
					c.TTSEnd = math.Round(compDur*1000) / 1000
				}
			}
		}
	}

	if err := fitADRClauseTiming(clauses, clipDur); err != nil {
		return FFmpegADRResult{}, err
	}

	// Render each aligned clause at natural speed (or minimal protective tempo only if needed)
	// with smooth 20ms crossfades and highpass on voice only, leaving the preserved original
	// scene background bed untouched.
	_, museFineEnv, museFineErr := adrSpeechEnvelope(ctx, museVocalPath, 10)
	partPaths := make([]string, 0, len(clauses))
	delaysMS := make([]int, 0, len(clauses))
	for idx := range clauses {
		c := &clauses[idx]
		srcDur := math.Max(0.05, c.TTSEnd-c.TTSStart)
		maxRenderDur := math.Max(0.05, c.ADREnd-c.ADRStart)
		actualDur := math.Min(srcDur/c.Atempo, maxRenderDur)
		fadeIn := math.Min(0.020, actualDur*0.15)
		fadeOutD := math.Min(0.020, actualDur*0.15)
		fadeOutSt := math.Max(0, actualDur-fadeOutD)
		part := filepath.Join(workDir, fmt.Sprintf("%s_c%d.wav", prefix, idx+1))
		tempoFilter := ""
		if math.Abs(c.Atempo-1.0) > 0.005 {
			tempoFilter = fmt.Sprintf("atempo=%.4f,", c.Atempo)
		}
		var af string
		if clauseTrimmed[idx] {
			af = fmt.Sprintf(
				"%satrim=0:%.3f,asetpts=PTS-STARTPTS,highpass=f=80,afade=t=in:st=0:d=%.3f,afade=t=out:st=%.3f:d=%.3f,aresample=48000",
				tempoFilter, actualDur, fadeIn, fadeOutSt, fadeOutD,
			)
		} else {
			af = fmt.Sprintf(
				"atrim=start=%.3f:end=%.3f,asetpts=PTS-STARTPTS,%satrim=0:%.3f,asetpts=PTS-STARTPTS,highpass=f=80,afade=t=in:st=0:d=%.3f,afade=t=out:st=%.3f:d=%.3f,aresample=48000",
				c.TTSStart, c.TTSEnd, tempoFilter, actualDur, fadeIn, fadeOutSt, fadeOutD,
			)
		}
		if err := runADRFFmpeg(ctx, "-y", "-v", "error", "-i", clauseSources[idx], "-af", af, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", part); err != nil {
			return FFmpegADRResult{}, err
		}
		delayMS := int(math.Round(c.ADRStart * 1000))
		if museFineErr == nil && len(museFineEnv) > 0 {
			minMS := 0
			if idx > 0 {
				minMS = int(math.Round((clauses[idx-1].ADREnd + 0.005) * 1000))
			}
			maxMS := int(math.Round(math.Max(0, clipDur-actualDur) * 1000))
			if idx+1 < len(clauses) {
				nextLimit := int(math.Round((clauses[idx+1].ADRStart - actualDur - 0.005) * 1000))
				maxMS = min(maxMS, nextLimit)
			}
			if refinedMS, ok := adrRefineClauseDelayMS(ctx, museFineEnv, part, delayMS, minMS, maxMS); ok {
				shift := float64(refinedMS-delayMS) / 1000.0
				c.ADRStart = math.Round((c.ADRStart+shift)*1000) / 1000
				c.ADREnd = math.Round((c.ADREnd+shift)*1000) / 1000
				delayMS = refinedMS
			}
		}
		partPaths = append(partPaths, part)
		delaysMS = append(delaysMS, delayMS)
	}

	// Build the vocal-replaced background bed: keep non-dialogue intervals bit-for-bit
	// identical to the original shot, suppress original speech inside [speechStart, speechEnd]
	// using the HDemucs stem + secondary STFT mask, and smoothly restore speech-window room tone.
	speechStart := clauses[0].MuseStart
	speechEnd := clauses[len(clauses)-1].MuseEnd
	if len(museIslands) > 0 {
		speechStart = math.Min(speechStart, museIslands[0][0])
		speechEnd = math.Max(speechEnd, museIslands[len(museIslands)-1][1])
	}
	if len(museChars) > 0 {
		speechStart = math.Min(speechStart, museChars[0].Start)
		speechEnd = math.Max(speechEnd, museChars[len(museChars)-1].End)
	}
	speechStart = math.Max(0, math.Round((speechStart-0.10)*1000)/1000)
	speechEnd = math.Min(clipDur, math.Round((speechEnd+0.12)*1000)/1000)

	bedWAV := filepath.Join(workDir, prefix+"_roomfx_bed.wav")
	if err := buildADRBackgroundBed(ctx, museClipPath, museVocalPath, trimStart, clipDur, speechStart, speechEnd, bedWAV); err != nil {
		return FFmpegADRResult{}, fmt.Errorf("保留原片现场音失败: %w", err)
	}

	outWAV := filepath.Join(workDir, prefix+"_adr.wav")
	args := []string{"-y", "-v", "error", "-i", bedWAV}
	for _, p := range partPaths {
		args = append(args, "-i", p)
	}
	var fc []string
	mixIn := []string{"[0:a]"}
	voiceGain := ""
	if !preNormalized {
		voiceGain = ",volume=1.08"
	}
	for i, dMS := range delaysMS {
		fc = append(fc, fmt.Sprintf("[%d:a]adelay=%d:all=1%s[p%d]", i+1, dMS, voiceGain, i+1))
		mixIn = append(mixIn, fmt.Sprintf("[p%d]", i+1))
	}
	post := fmt.Sprintf("alimiter=limit=0.95:attack=5:release=60:level=false,atrim=0:%.3f,asetpts=PTS-STARTPTS", clipDur)
	fc = append(fc, fmt.Sprintf("%samix=inputs=%d:duration=first:dropout_transition=0:normalize=0,%s[outa]", strings.Join(mixIn, ""), len(mixIn), post))

	args = append(args, "-filter_complex", strings.Join(fc, ";"), "-map", "[outa]", "-ac", "2", "-ar", "48000", "-c:a", "pcm_s16le", outWAV)
	if err := runADRFFmpeg(ctx, args...); err != nil {
		return FFmpegADRResult{}, fmt.Errorf("合成 ADR 对齐音轨失败: %w", err)
	}
	return FFmpegADRResult{
		OutputWAV: outWAV,
		Duration:  clipDur,
		Clauses:   clauses,
	}, nil
}

type UploadedSpeakerLine struct {
	LineID   string  `json:"line_id"`
	ShotID   string  `json:"shot_id"`
	URL      string  `json:"url"`
	Duration float64 `json:"duration"`
}

// SliceAndUploadSpeakerMaster resolves a generated speaker master audio URL, runs
// one global loudnorm + Whisper silence slicing via SliceSpeakerMaster, and imports
// every sliced line WAV through front/service/upload so downstream video targets
// (audio-driven Muse Video) and FFmpeg ADR composition consume stable CDN URLs.
func SliceAndUploadSpeakerMaster(
	ctx context.Context,
	masterAudioURL string,
	lines []SpeakerMasterLine,
	requestID string,
) (map[string]UploadedSpeakerLine, error) {
	if len(lines) == 0 || strings.TrimSpace(masterAudioURL) == "" {
		return nil, nil
	}
	workspace, err := os.MkdirTemp("", "energon-speaker-master-")
	if err != nil {
		return nil, fmt.Errorf("创建配音母带切片临时目录失败: %w", err)
	}
	defer os.RemoveAll(workspace)

	localMaster, err := newFFmpegMediaResolver(ctx, workspace).Resolve(masterAudioURL)
	if err != nil {
		return nil, fmt.Errorf("读取配音母带音频失败: %w", err)
	}
	sliced, err := SliceSpeakerMaster(ctx, localMaster, lines, filepath.Join(workspace, "slices"))
	if err != nil {
		return nil, err
	}
	out := make(map[string]UploadedSpeakerLine, len(sliced))
	reqTag := sanitizeADRFilePart(requestID)
	for _, item := range sliced {
		fileName := fmt.Sprintf("speech_%s_%s.wav", reqTag, sanitizeADRFilePart(item.LineID))
		uploaded, uploadErr := frontupload.ImportFile(ctx, frontupload.ImportFileInput{
			RuleID:    ffmpegAudioRuleID,
			Kind:      botprotocol.MediaTypeAudio,
			Name:      fileName,
			Mime:      "audio/wav",
			LocalPath: item.LocalPath,
			BizKey:    "energon",
			BizName:   "分镜单角母带切片",
		})
		if uploadErr != nil {
			return nil, fmt.Errorf("上传分镜切片语音 %s 失败: %w", item.LineID, uploadErr)
		}
		payload := uploadrepo.BuildUploadFilePayload(uploaded)
		fileURL := strings.TrimSpace(botprotocol.AsText(payload["url"]))
		if fileURL == "" {
			return nil, fmt.Errorf("上传分镜切片语音 %s 未返回地址", item.LineID)
		}
		out[item.LineID] = UploadedSpeakerLine{
			LineID:   item.LineID,
			ShotID:   item.ShotID,
			URL:      fileURL,
			Duration: item.Duration,
		}
	}
	return out, nil
}

// NormalizeAndUploadDialogueLines loudness-normalizes per-shot generated dialogue lines
// to -16 LUFS, uploads each individual line WAV, and builds one preview master WAV when
// multiple lines belong to the same character node.
func NormalizeAndUploadDialogueLines(
	ctx context.Context,
	entries []struct {
		LineID   string
		ShotID   string
		AudioURL string
	},
	requestID string,
) (string, map[string]UploadedSpeakerLine, error) {
	if len(entries) == 0 {
		return "", nil, nil
	}
	workspace, err := os.MkdirTemp("", "energon-dialogue-lines-")
	if err != nil {
		return "", nil, fmt.Errorf("创建对白归一化临时目录失败: %w", err)
	}
	defer os.RemoveAll(workspace)

	resolver := newFFmpegMediaResolver(ctx, workspace)
	reqTag := sanitizeADRFilePart(requestID)
	out := make(map[string]UploadedSpeakerLine, len(entries))
	normPaths := make([]string, 0, len(entries))
	firstURL := ""

	for idx, entry := range entries {
		localSrc, err := resolver.Resolve(entry.AudioURL)
		if err != nil {
			return "", nil, fmt.Errorf("读取第 %d 句生成配音失败: %w", idx+1, err)
		}
		normWAV := filepath.Join(workspace, fmt.Sprintf("line_%02d_%s.wav", idx+1, sanitizeADRFilePart(entry.LineID)))
		if err := runADRFFmpeg(
			ctx, "-y", "-v", "error", "-i", localSrc,
			"-af", "loudnorm=I=-16:TP=-1.5:LRA=8",
			"-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", normWAV,
		); err != nil {
			return "", nil, fmt.Errorf("第 %d 句对白响度归一化失败: %w", idx+1, err)
		}
		dur, _, err := adrSpeechEnvelope(ctx, normWAV, adrEnvelopeStepMS)
		if err != nil {
			return "", nil, err
		}
		uploaded, err := frontupload.ImportFile(ctx, frontupload.ImportFileInput{
			RuleID:    ffmpegAudioRuleID,
			Kind:      botprotocol.MediaTypeAudio,
			Name:      fmt.Sprintf("speech_%s_%s.wav", reqTag, sanitizeADRFilePart(entry.LineID)),
			Mime:      "audio/wav",
			LocalPath: normWAV,
			BizKey:    "energon",
			BizName:   "分镜逐镜情绪配音",
		})
		if err != nil {
			return "", nil, fmt.Errorf("上传第 %d 句对白失败: %w", idx+1, err)
		}
		payload := uploadrepo.BuildUploadFilePayload(uploaded)
		fileURL := strings.TrimSpace(botprotocol.AsText(payload["url"]))
		if fileURL == "" {
			return "", nil, fmt.Errorf("上传第 %d 句对白未返回地址", idx+1)
		}
		if firstURL == "" {
			firstURL = fileURL
		}
		normPaths = append(normPaths, normWAV)
		out[entry.LineID] = UploadedSpeakerLine{
			LineID:   entry.LineID,
			ShotID:   entry.ShotID,
			URL:      fileURL,
			Duration: math.Round(dur*1000) / 1000,
		}
	}

	if len(normPaths) == 1 {
		return firstURL, out, nil
	}
	masterWAV := filepath.Join(workspace, "master_preview.wav")
	args := []string{"-y", "-v", "error"}
	for _, p := range normPaths {
		args = append(args, "-i", p)
	}
	var fc []string
	var concatIn []string
	for i := range normPaths {
		if i < len(normPaths)-1 {
			fc = append(fc, fmt.Sprintf("[%d:a]apad=pad_dur=0.35[a%d]", i, i))
			concatIn = append(concatIn, fmt.Sprintf("[a%d]", i))
		} else {
			concatIn = append(concatIn, fmt.Sprintf("[%d:a]", i))
		}
	}
	fc = append(fc, fmt.Sprintf("%sconcat=n=%d:v=0:a=1[outa]", strings.Join(concatIn, ""), len(normPaths)))
	args = append(args, "-filter_complex", strings.Join(fc, ";"), "-map", "[outa]", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", masterWAV)
	if err := runADRFFmpeg(ctx, args...); err != nil {
		return firstURL, out, nil
	}
	uploaded, err := frontupload.ImportFile(ctx, frontupload.ImportFileInput{
		RuleID:    ffmpegAudioRuleID,
		Kind:      botprotocol.MediaTypeAudio,
		Name:      fmt.Sprintf("speech_%s_master.wav", reqTag),
		Mime:      "audio/wav",
		LocalPath: masterWAV,
		BizKey:    "energon",
		BizName:   "分镜角色配音合集",
	})
	if err != nil {
		return firstURL, out, nil
	}
	if masterURL := strings.TrimSpace(botprotocol.AsText(uploadrepo.BuildUploadFilePayload(uploaded)["url"])); masterURL != "" {
		return masterURL, out, nil
	}
	return firstURL, out, nil
}

// ExtractAndUploadSpeechReference extracts ONLY the active spoken voice window
// from a completed shot video as a clean uncompressed 44.1kHz WAV (without afftdn)
// and uploads it for ComfyUI DeverVoiceReference (`505.file`), where HDemucs separates
// the actor's pure acting vocal for IndexTTS 2.5 emotion reference.
func ExtractAndUploadSpeechReference(
	ctx context.Context,
	mediaURL string,
	requestID string,
) (string, error) {
	mediaURL = strings.TrimSpace(mediaURL)
	if mediaURL == "" {
		return "", nil
	}
	workspace, err := os.MkdirTemp("", "energon-speech-ref-")
	if err != nil {
		return "", fmt.Errorf("创建演员参考人声临时目录失败: %w", err)
	}
	defer os.RemoveAll(workspace)

	localMedia, err := newFFmpegMediaResolver(ctx, workspace).Resolve(mediaURL)
	if err != nil {
		return "", fmt.Errorf("读取原片参考音频失败: %w", err)
	}
	full16k := filepath.Join(workspace, "full_16k.wav")
	if err := runADRFFmpeg(ctx, "-y", "-v", "error", "-i", localMedia, "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", full16k); err != nil {
		return "", fmt.Errorf("提取原片音轨失败: %w", err)
	}
	dur, env, err := adrSpeechEnvelope(ctx, full16k, adrEnvelopeStepMS)
	if err != nil || dur < 1.0 {
		return "", fmt.Errorf("分析原片人声区间失败: %w", err)
	}

	speechStart, speechEnd := 0.0, dur
	found := false
	if tr, trErr := TranscribeWithWhisper(ctx, full16k, "zh", ""); trErr == nil {
		chars := adrExpandWhisperChars(tr)
		if len(chars) > 0 {
			speechStart = math.Max(0, chars[0].Start-0.08)
			speechEnd = math.Min(dur, chars[len(chars)-1].End+0.12)
			if speechEnd-speechStart >= 0.45 {
				found = true
			}
		}
	}
	if !found && len(env) > 0 {
		sortedDB := make([]float64, len(env))
		for i, f := range env {
			sortedDB[i] = f.DB
		}
		slices.Sort(sortedDB)
		floorDB := sortedDB[max(0, int(float64(len(sortedDB))*0.20))]
		thresh := math.Max(floorDB+10.0, -32.0)
		if islands := adrFindSpeechIslands(dur, env, float64(adrEnvelopeStepMS)/1000.0, thresh, 0.35, 0.14); len(islands) > 0 {
			speechStart = math.Max(0, islands[0][0]-0.05)
			speechEnd = math.Min(dur, islands[len(islands)-1][1]+0.08)
			found = true
		}
	}
	// Ensure ComfyUI DeverVoiceReference receives a valid 1.2–12.0s speech-only clip.
	if speechEnd-speechStart < 1.2 {
		mid := (speechStart + speechEnd) * 0.5
		speechStart = math.Max(0, mid-0.65)
		speechEnd = math.Min(dur, speechStart+1.30)
		if speechEnd-speechStart < 1.2 {
			speechStart = math.Max(0, dur-1.30)
			speechEnd = dur
		}
	}
	if speechEnd-speechStart > 12.0 {
		speechEnd = speechStart + 12.0
	}

	refWAV := filepath.Join(workspace, "speech_ref_44k.wav")
	af := fmt.Sprintf("atrim=start=%.3f:end=%.3f,asetpts=PTS-STARTPTS", speechStart, speechEnd)
	if err := runADRFFmpeg(ctx, "-y", "-v", "error", "-i", localMedia, "-vn", "-af", af, "-ac", "2", "-ar", "44100", "-c:a", "pcm_s16le", refWAV); err != nil {
		return "", fmt.Errorf("裁切原片表演人声失败: %w", err)
	}
	uploaded, err := frontupload.ImportFile(ctx, frontupload.ImportFileInput{
		RuleID:    ffmpegAudioRuleID,
		Kind:      botprotocol.MediaTypeAudio,
		Name:      fmt.Sprintf("voice_ref_%s.wav", sanitizeADRFilePart(requestID)),
		Mime:      "audio/wav",
		LocalPath: refWAV,
		BizKey:    "energon",
		BizName:   "原片演员纯净参考人声",
	})
	if err != nil {
		return "", fmt.Errorf("上传纯净演员参考人声失败: %w", err)
	}
	payload := uploadrepo.BuildUploadFilePayload(uploaded)
	fileURL := strings.TrimSpace(botprotocol.AsText(payload["url"]))
	if fileURL == "" {
		return "", fmt.Errorf("上传纯净演员参考人声未返回地址")
	}
	return fileURL, nil
}

// MapSubtitleTextToADRClauses splits an authored subtitle line across ADR aligned
// clause windows so each clause appears exactly when the actor speaks it.
func MapSubtitleTextToADRClauses(text string, clauses []ADRClause) []ffmpegCompositionSubtitle {
	clean := strings.TrimSpace(strings.ReplaceAll(text, "\r", ""))
	if clean == "" || len(clauses) == 0 {
		return nil
	}
	if len(clauses) == 1 {
		return []ffmpegCompositionSubtitle{{
			Text:      clean,
			StartTime: clauses[0].ADRStart,
			EndTime:   clauses[0].ADREnd,
			Source:    "speech",
		}}
	}
	// Split original text on natural Chinese/English clause punctuation first.
	var segments []string
	var cur strings.Builder
	for _, r := range clean {
		cur.WriteRune(r)
		switch r {
		case '，', '。', '！', '？', '；', '、', ',', '.', '!', '?', ';', '\n':
			if s := strings.TrimSpace(cur.String()); s != "" {
				segments = append(segments, s)
			}
			cur.Reset()
		}
	}
	if s := strings.TrimSpace(cur.String()); s != "" {
		segments = append(segments, s)
	}
	if len(segments) == len(clauses) {
		out := make([]ffmpegCompositionSubtitle, len(clauses))
		for i, c := range clauses {
			out[i] = ffmpegCompositionSubtitle{
				Text:      strings.TrimRight(segments[i], "，。；、,;"),
				StartTime: c.ADRStart,
				EndTime:   c.ADREnd,
				Source:    "speech",
			}
		}
		return out
	}
	// Proportional fallback by WhisperTTS rune count per clause.
	runes := []rune(clean)
	totalWeight := 0
	weights := make([]int, len(clauses))
	for i, c := range clauses {
		w := len([]rune(c.WhisperTTS))
		if w < 1 {
			w = 1
		}
		weights[i] = w
		totalWeight += w
	}
	out := make([]ffmpegCompositionSubtitle, 0, len(clauses))
	cursor := 0
	for i, c := range clauses {
		end := len(runes)
		if i < len(clauses)-1 {
			take := max(1, int(math.Round(float64(len(runes))*float64(weights[i])/float64(totalWeight))))
			end = min(len(runes), cursor+take)
		}
		chunk := strings.TrimSpace(string(runes[cursor:end]))
		cursor = end
		if chunk == "" {
			continue
		}
		out = append(out, ffmpegCompositionSubtitle{
			Text:      strings.TrimRight(chunk, "，。；、,;"),
			StartTime: c.ADRStart,
			EndTime:   c.ADREnd,
			Source:    "speech",
		})
	}
	if len(out) == 0 {
		return []ffmpegCompositionSubtitle{{
			Text:      clean,
			StartTime: clauses[0].ADRStart,
			EndTime:   clauses[len(clauses)-1].ADREnd,
			Source:    "speech",
		}}
	}
	return out
}

func sanitizeADRFilePart(raw string) string {
	var b strings.Builder
	for _, r := range raw {
		if (r >= 'a' && r <= 'z') || (r >= 'A' && r <= 'Z') || (r >= '0' && r <= '9') || r == '_' || r == '-' {
			b.WriteRune(r)
		}
	}
	if b.Len() == 0 {
		return "item"
	}
	return b.String()
}

func copyFile(src, dst string) error {
	data, err := os.ReadFile(src)
	if err != nil {
		return err
	}
	return os.WriteFile(dst, data, 0o600)
}

func adrHasInternalPause(env []adrEnvelopeFrame, start, end, threshDB, minPauseS float64) bool {
	if len(env) == 0 || end <= start+minPauseS+0.12 {
		return false
	}
	inSpeech := false
	pauseStart := -1.0
	for _, f := range env {
		if f.Time < start+0.04 || f.Time > end-0.04 {
			continue
		}
		if f.DB >= threshDB {
			if inSpeech && pauseStart >= 0 && f.Time-pauseStart >= minPauseS {
				return true
			}
			inSpeech = true
			pauseStart = -1.0
		} else if inSpeech && pauseStart < 0 {
			pauseStart = f.Time
		}
	}
	return false
}

func adrPunctuationSplitIndices(lineTextHint string, museChars []adrCharSpan) []int {
	if strings.TrimSpace(lineTextHint) == "" || len(museChars) < 6 {
		return nil
	}
	var hintRunes []rune
	var boundaryAfter []int
	for _, r := range lineTextHint {
		if unicode.IsLetter(r) || unicode.IsDigit(r) {
			hintRunes = append(hintRunes, unicode.ToLower(r))
		} else if strings.ContainsRune("，,。！？；：、!?;", r) && len(hintRunes) > 0 {
			lastIdx := len(hintRunes) - 1
			if len(boundaryAfter) == 0 || boundaryAfter[len(boundaryAfter)-1] != lastIdx {
				boundaryAfter = append(boundaryAfter, lastIdx)
			}
		}
	}
	if len(hintRunes) < 6 || len(boundaryAfter) == 0 {
		return nil
	}
	// Drop terminal punctuation at the very end of the line.
	if boundaryAfter[len(boundaryAfter)-1] >= len(hintRunes)-1 {
		boundaryAfter = boundaryAfter[:len(boundaryAfter)-1]
	}
	if len(boundaryAfter) == 0 {
		return nil
	}
	museRunes := make([]rune, len(museChars))
	for i, c := range museChars {
		museRunes[i] = c.Char
	}
	anchors := adrComputeLCSAnchors(hintRunes, museRunes)
	var out []int
	for _, b := range boundaryAfter {
		j := adrMapIndex(b, len(hintRunes), len(museChars), anchors)
		if j >= 2 && j < len(museChars)-2 && (len(out) == 0 || j > out[len(out)-1]) {
			out = append(out, j)
		}
	}
	return out
}

// fitADRClauseTiming aligns each clause to the original actor's clause onset at natural
// 1.0x speed. It never forces speedup or slowdown to match MuseEnd; minimal protective
// tempo (<= 1.18x) is applied only when a clause would otherwise collide or overflow clipDur.
func fitADRClauseTiming(clauses []ADRClause, clipDur float64) error {
	const (
		minGap         = 0.015
		maxLeadShift   = 0.05
		maxClauseShift = 0.08
		maxTailPush    = 0.18
	)
	n := len(clauses)
	if n == 0 {
		return nil
	}
	for i := range clauses {
		source := clauses[i].TTSEnd - clauses[i].TTSStart
		if source <= 0 {
			return fmt.Errorf("第 %d 句配音长 %.2f 秒，可用 %.2f 秒，请检查台词或延长镜头", i+1, source, max(0, clipDur-clauses[i].ADRStart))
		}
		start := clauses[i].MuseStart
		if start <= 0 && clauses[i].ADRStart > 0 {
			start = clauses[i].ADRStart
		}
		if i > 0 && start < clauses[i-1].ADREnd+minGap {
			start = clauses[i-1].ADREnd + minGap
		}
		limit := clipDur
		if i+1 < n {
			nextStart := clauses[i+1].MuseStart
			if nextStart <= 0 && clauses[i+1].ADRStart > 0 {
				nextStart = clauses[i+1].ADRStart
			}
			// Allow a small natural push into the gap before the next clause instead of rushing speech.
			limit = min(clipDur, nextStart+maxTailPush-minGap)
		}
		available := limit - start
		if source > available+1e-6 {
			shiftCap := maxClauseShift
			if i == 0 {
				shiftCap = maxLeadShift
			}
			floorStart := 0.0
			if i > 0 {
				floorStart = clauses[i-1].ADREnd + minGap
			}
			shift := min(shiftCap, max(0, source-available))
			if start-shift < floorStart {
				shift = max(0, start-floorStart)
			}
			start -= shift
			available = limit - start
		}
		if available <= 0.05 || source > available*adrHardMaxTempo+1e-6 {
			return fmt.Errorf("第 %d 句配音长 %.2f 秒，镜头可用窗口仅 %.2f 秒，请精简台词或延长镜头", i+1, source, max(0, available))
		}
		tempo := 1.0
		if source > available+1e-6 {
			tempo = source / available
			if tempo > adrHardMaxTempo {
				tempo = adrHardMaxTempo
			}
		}
		clauses[i].ADRStart = math.Round(start*1000) / 1000
		clauses[i].Atempo = tempo
		clauses[i].ADREnd = math.Round((start+source/tempo)*1000) / 1000
	}
	return nil
}

func adrRefineClauseDelayMS(ctx context.Context, museEnv []adrEnvelopeFrame, partPath string, baseMS, minMS, maxMS int) (int, bool) {
	if maxMS < minMS {
		return baseMS, false
	}
	_, partEnv, err := adrSpeechEnvelope(ctx, partPath, 10)
	if err != nil || len(partEnv) < 8 {
		return baseMS, false
	}
	toLin := func(db float64) float64 { return math.Pow(10, db/20.0) }
	partVec := make([]float64, len(partEnv))
	var pSum float64
	for i, f := range partEnv {
		v := toLin(f.DB)
		partVec[i] = v
		pSum += v
	}
	pMean := pSum / float64(len(partVec))
	var pVar float64
	for i := range partVec {
		partVec[i] -= pMean
		pVar += partVec[i] * partVec[i]
	}
	if pVar < 1e-10 {
		return baseMS, false
	}
	corrAt := func(offsetMS int) (float64, bool) {
		startIdx := offsetMS / 10
		if startIdx < 0 || startIdx+len(partVec) > len(museEnv) {
			return 0, false
		}
		var mSum float64
		for i := range partVec {
			mSum += toLin(museEnv[startIdx+i].DB)
		}
		mMean := mSum / float64(len(partVec))
		var num, mVar float64
		for i := range partVec {
			mv := toLin(museEnv[startIdx+i].DB) - mMean
			num += partVec[i] * mv
			mVar += mv * mv
		}
		if mVar < 1e-10 {
			return 0, false
		}
		return num / math.Sqrt(pVar*mVar), true
	}
	zeroCorr, ok := corrAt(baseMS)
	if !ok {
		return baseMS, false
	}
	bestMS := baseMS
	bestCorr := zeroCorr
	lo := max(minMS, baseMS-60)
	hi := min(maxMS, baseMS+60)
	for cand := (lo / 10) * 10; cand <= hi; cand += 10 {
		if cand < lo {
			continue
		}
		if c, valid := corrAt(cand); valid && c > bestCorr {
			bestCorr = c
			bestMS = cand
		}
	}
	if bestMS != baseMS && bestCorr >= 0.45 && bestCorr > zeroCorr+0.02 {
		return bestMS, true
	}
	return baseMS, false
}
