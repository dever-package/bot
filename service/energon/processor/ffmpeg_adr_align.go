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
	adrDefaultMinTempo = 0.92
	adrDefaultMaxTempo = 1.12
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
	OutputWAV string      `json:"output_wav"`
	Duration  float64     `json:"duration"`
	Clauses   []ADRClause `json:"clauses"`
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
	Char  rune
	Start float64
	End   float64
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
	for _, w := range tr.Words {
		runes := adrStripPunctRunes(w.Word)
		if len(runes) == 0 {
			continue
		}
		dur := math.Max(0.02, w.End-w.Start)
		per := dur / float64(len(runes))
		for i, r := range runes {
			s := w.Start + float64(i)*per
			chars = append(chars, adrCharSpan{Char: r, Start: s, End: s + per})
		}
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

	var promptParts []string
	var expectedRunes []rune
	lineBounds := make([][2]int, len(lines))
	for i, line := range lines {
		promptParts = append(promptParts, strings.TrimSpace(line.Text))
		startIdx := len(expectedRunes)
		expectedRunes = append(expectedRunes, adrStripPunctRunes(line.Text)...)
		endIdx := len(expectedRunes) - 1
		if endIdx < startIdx {
			endIdx = startIdx
		}
		lineBounds[i] = [2]int{startIdx, endIdx}
	}

	tr, err := TranscribeWithWhisper(ctx, normPath, "zh", strings.Join(promptParts, "\n"))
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
	cuts[0] = 0.0
	cuts[len(lines)] = dur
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

// AlignDialogueClipADR aligns natural clauses of a pure-Mandarin TTS WAV onto the
// exact acoustic mouth-open intervals of an audio-driven video clip (e.g., Muse Video),
// completely replacing accented native audio with natural pitch-preserved atempo [0.92, 1.12].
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
	// Sample-accurate extract of Muse native audio over [trimStart, trimStart+targetDur]
	museAudioPath := filepath.Join(workDir, prefix+"_muse.wav")
	trimFilter := fmt.Sprintf("atrim=start=%.3f:duration=%.3f,asetpts=PTS-STARTPTS", math.Max(0, trimStart), targetDur)
	if targetDur <= 0 {
		trimFilter = fmt.Sprintf("atrim=start=%.3f,asetpts=PTS-STARTPTS", math.Max(0, trimStart))
	}
	if err := runADRFFmpeg(
		ctx, "-y", "-v", "error", "-i", museClipPath,
		"-af", trimFilter, "-ac", "1", "-ar", strconv.Itoa(adrSampleRate), "-c:a", "pcm_s16le", museAudioPath,
	); err != nil {
		return FFmpegADRResult{}, fmt.Errorf("提取视频原声进行 ADR 对齐失败: %w", err)
	}

	museDur, museEnv, err := adrSpeechEnvelope(ctx, museAudioPath, adrEnvelopeStepMS)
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
	islands := adrFindSpeechIslands(ttsDur, ttsEnv, float64(adrEnvelopeStepMS)/1000.0, -42.0, 0.22, 0.12)
	if len(islands) == 0 {
		return FFmpegADRResult{}, fmt.Errorf("配音文件未检测到有效语音频段: %s", ttsLinePath)
	}

	// Adaptive ambient floor on Muse clip (20th percentile)
	sortedDB := make([]float64, len(museEnv))
	for i, f := range museEnv {
		sortedDB[i] = f.DB
	}
	slices.Sort(sortedDB)
	floorDB := sortedDB[max(0, int(float64(len(sortedDB))*0.20))]
	museThresh := math.Max(floorDB+10.0, -32.0)

	hint := "以下是简体中文普通话台词。"
	if strings.TrimSpace(lineTextHint) != "" {
		hint = strings.TrimSpace(lineTextHint)
	}
	ttsTr, err := TranscribeWithWhisper(ctx, ttsLinePath, "zh", hint)
	if err != nil {
		return FFmpegADRResult{}, err
	}
	museTr, err := TranscribeWithWhisper(ctx, museAudioPath, "zh", hint)
	if err != nil {
		return FFmpegADRResult{}, err
	}

	ttsChars := adrExpandWhisperChars(ttsTr)
	museChars := adrExpandWhisperChars(museTr)
	if len(ttsChars) == 0 || len(museChars) == 0 {
		return FFmpegADRResult{}, fmt.Errorf("Whisper 未检测到足够对齐字词 (tts=%d, muse=%d)", len(ttsChars), len(museChars))
	}

	ttsRunes := make([]rune, len(ttsChars))
	for i, c := range ttsChars {
		ttsRunes[i] = c.Char
	}
	museRunes := make([]rune, len(museChars))
	for i, c := range museChars {
		museRunes[i] = c.Char
	}
	anchors := adrComputeLCSAnchors(ttsRunes, museRunes)

	// Assign each TTS Whisper character to the TTS speech island with maximum temporal overlap.
	islandChars := make([][]int, len(islands))
	for ci, c := range ttsChars {
		bestK := 0
		bestOv := -1.0
		bestNegDist := -1e9
		mid := (c.Start + c.End) * 0.5
		for k, isl := range islands {
			ov := math.Max(0, math.Min(c.End, isl[1])-math.Max(c.Start, isl[0]))
			dist := 0.0
			if mid < isl[0] {
				dist = isl[0] - mid
			} else if mid > isl[1] {
				dist = mid - isl[1]
			}
			if ov > bestOv || (ov == bestOv && -dist > bestNegDist) {
				bestOv = ov
				bestNegDist = -dist
				bestK = k
			}
		}
		islandChars[bestK] = append(islandChars[bestK], ci)
	}

	clauses := make([]ADRClause, 0, len(islands))
	prevEnd := 0.0
	for idx, isl := range islands {
		inIdx := islandChars[idx]
		if len(inIdx) == 0 {
			mid := (isl[0] + isl[1]) * 0.5
			nearest := 0
			bestD := 1e9
			for i, c := range ttsChars {
				d := math.Abs((c.Start+c.End)*0.5 - mid)
				if d < bestD {
					bestD = d
					nearest = i
				}
			}
			inIdx = []int{nearest}
		}
		i0, i1 := inIdx[0], inIdx[len(inIdx)-1]
		j0 := adrMapIndex(i0, len(ttsChars), len(museChars), anchors)
		j1 := max(j0, adrMapIndex(i1, len(ttsChars), len(museChars), anchors))
		mStart, mEnd := adrRefineMuseWindow(museEnv, museThresh, museChars[j0].Start, museChars[j1].End, prevEnd, clipDur)

		ttsLen := math.Max(0.08, isl[1]-isl[0])
		museLen := math.Max(0.08, mEnd-mStart)
		tempo := math.Max(adrDefaultMinTempo, math.Min(adrDefaultMaxTempo, ttsLen/museLen))
		adrEnd := math.Min(clipDur, mStart+ttsLen/tempo)

		clauses = append(clauses, ADRClause{
			Index:       idx,
			TTSStart:    isl[0],
			TTSEnd:      isl[1],
			MuseStart:   mStart,
			MuseEnd:     mEnd,
			ADRStart:    mStart,
			ADREnd:      math.Round(adrEnd*1000) / 1000,
			Atempo:      math.Round(tempo*10000) / 10000,
			WhisperTTS:  string(ttsRunes[i0 : i1+1]),
			WhisperMuse: string(museRunes[j0 : j1+1]),
		})
		prevEnd = math.Max(mEnd, adrEnd)
	}

	// Prevent adjacent overlap if a previous clause hit maxTempo clamp
	for k := 0; k < len(clauses)-1; k++ {
		if clauses[k].ADREnd > clauses[k+1].ADRStart-0.015 {
			clauses[k+1].ADRStart = math.Round((clauses[k].ADREnd+0.015)*1000) / 1000
			clauses[k+1].ADREnd = math.Round(math.Min(clipDur, clauses[k+1].ADRStart+(clauses[k+1].TTSEnd-clauses[k+1].TTSStart)/clauses[k+1].Atempo)*1000) / 1000
		}
	}

	// Render each aligned clause WAV and mix onto silent bed of exact clipDur
	partPaths := make([]string, 0, len(clauses))
	delaysMS := make([]int, 0, len(clauses))
	for idx, c := range clauses {
		srcDur := math.Max(0.05, c.TTSEnd-c.TTSStart)
		actualDur := srcDur / c.Atempo
		fadeOut := math.Max(0, actualDur-0.018)
		part := filepath.Join(workDir, fmt.Sprintf("%s_c%d.wav", prefix, idx+1))
		af := fmt.Sprintf(
			"atrim=start=%.3f:end=%.3f,asetpts=PTS-STARTPTS,atempo=%.4f,afade=t=in:st=0:d=0.015,afade=t=out:st=%.3f:d=0.018,aresample=48000",
			c.TTSStart, c.TTSEnd, c.Atempo, fadeOut,
		)
		if err := runADRFFmpeg(ctx, "-y", "-v", "error", "-i", ttsLinePath, "-af", af, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", part); err != nil {
			return FFmpegADRResult{}, err
		}
		partPaths = append(partPaths, part)
		delaysMS = append(delaysMS, int(math.Round(c.ADRStart*1000)))
	}

	outWAV := filepath.Join(workDir, prefix+"_adr.wav")
	args := []string{"-y", "-v", "error", "-f", "lavfi", "-i", fmt.Sprintf("anullsrc=r=48000:cl=mono:d=%.3f", clipDur)}
	for _, p := range partPaths {
		args = append(args, "-i", p)
	}
	var fc []string
	mixIn := []string{"[0:a]"}
	for i, dMS := range delaysMS {
		fc = append(fc, fmt.Sprintf("[%d:a]adelay=%d:all=1[p%d]", i+1, dMS, i+1))
		mixIn = append(mixIn, fmt.Sprintf("[p%d]", i+1))
	}
	post := "highpass=f=85,equalizer=f=220:t=q:w=1.2:g=1.2,aecho=0.8:0.88:18:0.06"
	if !preNormalized {
		post += ",loudnorm=I=-16:TP=-1.5:LRA=8"
	}
	post += fmt.Sprintf(",atrim=0:%.3f,asetpts=PTS-STARTPTS", clipDur)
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
