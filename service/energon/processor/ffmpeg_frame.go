package processor

import (
	"context"
	"fmt"
	"math"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"slices"
	"strconv"
	"strings"

	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	frontupload "github.com/dever-package/front/service/upload"
	uploadrepo "github.com/dever-package/front/service/upload/repository"
)

const videoReviewSheetDuration = 5.5

type VideoReviewSheet struct {
	URL         string
	SampleTimes []float64
}

type VideoContinuityMetrics struct {
	HardCutTimes []float64
}

type VideoReviewInspection struct {
	Sheets     []VideoReviewSheet
	Continuity VideoContinuityMetrics
}

type VideoReviewEdge struct {
	Sheet    VideoReviewSheet
	SafeCuts []int
}

type VideoReviewEdges struct {
	Head     VideoReviewEdge
	Tail     VideoReviewEdge
	Duration float64
}

type ffmpegVideoReviewMedia struct {
	ffmpegPath string
	workspace  string
	videoPath  string
	probe      ffmpegMediaProbe
	duration   float64
}

func openFFmpegVideoReviewMedia(ctx context.Context, videoURL string) (media ffmpegVideoReviewMedia, err error) {
	media.ffmpegPath, err = exec.LookPath("ffmpeg")
	if err != nil {
		return media, err
	}
	ffprobePath, err := exec.LookPath("ffprobe")
	if err != nil {
		return media, err
	}
	media.workspace, err = os.MkdirTemp("", "energon-video-review-")
	if err != nil {
		return media, err
	}
	defer func() {
		if err != nil {
			os.RemoveAll(media.workspace)
		}
	}()
	media.videoPath, err = newFFmpegMediaResolver(ctx, media.workspace).Resolve(videoURL)
	if err != nil {
		return media, err
	}
	media.probe, err = probeFFmpegMedia(ctx, ffprobePath, media.videoPath)
	if err != nil {
		return media, err
	}
	media.duration = media.probe.VideoDuration
	if media.duration <= 0 {
		media.duration = media.probe.Duration
	}
	if !media.probe.HasVideo || media.duration <= 0 {
		return media, fmt.Errorf("无法从无效视频提取核验画面")
	}
	return media, nil
}

func ExtractVideoReviewSheets(ctx context.Context, videoURL, requestID string, requireSpeech bool) ([]VideoReviewSheet, error) {
	inspection, err := InspectStoryboardVideo(ctx, videoURL, "", requestID, requireSpeech)
	if err != nil {
		return nil, err
	}
	return inspection.Sheets, nil
}

func InspectStoryboardVideoHardCuts(ctx context.Context, videoURL string) ([]float64, error) {
	media, err := openFFmpegVideoReviewMedia(ctx, videoURL)
	if err != nil {
		return nil, err
	}
	defer os.RemoveAll(media.workspace)
	return media.detectHardCuts(ctx)
}

func InspectStoryboardVideo(ctx context.Context, videoURL, firstFrameURL, requestID string, requireSpeech bool) (VideoReviewInspection, error) {
	_ = firstFrameURL
	inspection := VideoReviewInspection{}
	media, err := openFFmpegVideoReviewMedia(ctx, videoURL)
	if err != nil {
		return inspection, err
	}
	defer os.RemoveAll(media.workspace)
	if requireSpeech {
		if _, err := media.reviewOriginalSound(ctx, true); err != nil {
			return inspection, err
		}
	}
	if cuts, cutErr := media.detectHardCuts(ctx); cutErr == nil {
		inspection.Continuity.HardCutTimes = cuts
	}
	duration := media.duration
	count := int(math.Ceil(duration / videoReviewSheetDuration))
	sheets := make([]VideoReviewSheet, 0, count)
	for index := range count {
		start := duration * float64(index) / float64(count)
		end := duration * float64(index+1) / float64(count)
		times := videoReviewSampleTimes(start, end)
		name := fmt.Sprintf("%s-review-%d.jpg", strings.TrimSuffix(ffmpegOutputName(requestID), ".mp4"), len(sheets)+1)
		sheet, err := media.reviewSheet(ctx, name, times)
		if err != nil {
			return inspection, err
		}
		sheets = append(sheets, sheet)
	}
	inspection.Sheets = sheets
	return inspection, nil
}

var ffmpegShowinfoPTSTimePat = regexp.MustCompile(`pts_time:([0-9]+(?:\.[0-9]+)?)`)

func (media ffmpegVideoReviewMedia) detectHardCuts(ctx context.Context) ([]float64, error) {
	command := exec.CommandContext(ctx, media.ffmpegPath, "-hide_banner",
		"-i", media.videoPath, "-vf", "select=gt(scene\\,0.22),showinfo", "-f", "null", "-")
	raw, err := command.CombinedOutput()
	if err != nil {
		return nil, fmt.Errorf("检测中途硬切失败：%w: %s", err, strings.TrimSpace(string(raw)))
	}
	matches := ffmpegShowinfoPTSTimePat.FindAllStringSubmatch(string(raw), -1)
	cuts := make([]float64, 0, len(matches))
	for _, match := range matches {
		if len(match) < 2 {
			continue
		}
		seconds, parseErr := strconv.ParseFloat(match[1], 64)
		if parseErr != nil {
			continue
		}
		if seconds < 0.15 || (media.duration > 0.4 && seconds > media.duration-0.15) {
			continue
		}
		cuts = append(cuts, seconds)
	}
	return cuts, nil
}

func (media ffmpegVideoReviewMedia) reviewSheet(ctx context.Context, name string, times []float64) (VideoReviewSheet, error) {
	output := filepath.Join(media.workspace, name)
	if err := writeFFmpegVideoReviewSheet(ctx, media.ffmpegPath, media.videoPath, output, times); err != nil {
		return VideoReviewSheet{}, err
	}
	url, err := importFFmpegVideoFrame(ctx, output, name, "image/jpeg", "视频核验")
	if err != nil {
		return VideoReviewSheet{}, err
	}
	return VideoReviewSheet{URL: url, SampleTimes: times}, nil
}

// ExtractVideoLastFrame returns the final decoded frame, without changing the
// source video, its timing, dimensions, or audio. Only this image is a model input.
func ExtractVideoLastFrame(ctx context.Context, videoURL, requestID string) (string, error) {
	return ExtractVideoLastFrameAt(ctx, videoURL, requestID, 0)
}

func ExtractVideoLastFrameAt(ctx context.Context, videoURL, requestID string, atSeconds float64) (string, error) {
	return extractVideoLastFrameAt(ctx, videoURL, requestID, atSeconds, false)
}

// ExtractStoryboardVideoLastFrame uses the same end window as native dialogue composition.
func ExtractStoryboardVideoLastFrame(ctx context.Context, videoURL, requestID string, atSeconds float64, preserveSpeech bool) (string, error) {
	return extractVideoLastFrameAt(ctx, videoURL, requestID, atSeconds, preserveSpeech)
}

func extractVideoLastFrameAt(ctx context.Context, videoURL, requestID string, atSeconds float64, preserveSpeech bool) (string, error) {
	media, err := openFFmpegVideoReviewMedia(ctx, videoURL)
	if err != nil {
		return "", err
	}
	defer os.RemoveAll(media.workspace)
	if preserveSpeech {
		atSeconds, err = ffmpegNativeSpeechEnd(ctx, media.ffmpegPath, media.videoPath, atSeconds, media.probe)
		if err != nil {
			return "", err
		}
	}
	name := strings.TrimSuffix(ffmpegOutputName(requestID), ".mp4") + "-continuation.png"
	output := filepath.Join(media.workspace, name)
	if err := media.writeLastFrame(ctx, output, atSeconds); err != nil {
		return "", err
	}
	return importFFmpegVideoFrame(ctx, output, name, "image/png", "视频续拍末帧")
}

func (media ffmpegVideoReviewMedia) writeLastFrame(ctx context.Context, output string, atSeconds float64) error {
	end := media.duration
	if atSeconds > 0 && atSeconds < end {
		end = atSeconds
	}
	// Use the same exclusive end timestamp as the composition's video trim.
	filter := fmt.Sprintf("trim=start=%s:end=%s,reverse", formatFFmpegSeconds(max(0, end-1)), formatFFmpegSeconds(end))
	cmd := exec.CommandContext(ctx, media.ffmpegPath, "-v", "error", "-i", media.videoPath, "-map", "0:v:0", "-vf", filter, "-frames:v", "1", "-y", output)
	if raw, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("提取续拍末帧失败：%w: %s", err, raw)
	}
	return nil
}

func importFFmpegVideoFrame(ctx context.Context, output, name, mime, purpose string) (string, error) {
	file, err := frontupload.ImportFile(ctx, frontupload.ImportFileInput{RuleID: ffmpegImageRuleID, Kind: botprotocol.MediaTypeImage, Name: name, Mime: mime, LocalPath: output, BizKey: "energon", BizName: purpose})
	if err != nil {
		return "", err
	}
	url := strings.TrimSpace(botprotocol.AsText(uploadrepo.BuildUploadFilePayload(file)["url"]))
	if url == "" {
		return "", fmt.Errorf("保存%s后未返回文件地址", purpose)
	}
	return url, nil
}

func ExtractVideoReviewEdges(ctx context.Context, videoURL, requestID string, head, tail, protectDialogue bool) (VideoReviewEdges, error) {
	media, err := openFFmpegVideoReviewMedia(ctx, videoURL)
	if err != nil {
		return VideoReviewEdges{}, err
	}
	defer os.RemoveAll(media.workspace)
	var silence []ffmpegReviewSilence
	if protectDialogue || head || tail {
		silence, err = media.reviewOriginalSound(ctx, protectDialogue)
		if err != nil {
			return VideoReviewEdges{}, err
		}
	}
	window := min(0.8, media.duration*0.16)
	name := strings.TrimSuffix(ffmpegOutputName(requestID), ".mp4")
	result := VideoReviewEdges{Duration: media.duration}
	for _, isHead := range []bool{true, false} {
		if (isHead && !head) || (!isHead && !tail) {
			continue
		}
		start, label := media.duration-window, "tail"
		if isHead {
			start, label = 0, "head"
		}
		times := make([]float64, 5)
		for index := range times {
			times[index] = start + window*float64(index)/4
		}
		sheet, err := media.reviewSheet(ctx, name+"-"+label+".jpg", times)
		if err != nil {
			return VideoReviewEdges{}, err
		}
		edge := VideoReviewEdge{Sheet: sheet}
		for index, seconds := range times {
			from, to := seconds, media.duration
			if isHead {
				from, to = 0, seconds
			}
			if to-from < 0.001 || (!protectDialogue && reviewRangeSilent(silence, from, to)) {
				edge.SafeCuts = append(edge.SafeCuts, index+1)
			}
		}
		if isHead {
			result.Head = edge
		} else {
			result.Tail = edge
		}
	}
	return result, nil
}

type ffmpegReviewSilence struct{ start, end float64 }

var ffmpegReviewSilenceEvent = regexp.MustCompile(`silence_(start|end): ([-+0-9.eE]+)`)

func (media ffmpegVideoReviewMedia) reviewOriginalSound(ctx context.Context, requireSpeech bool) ([]ffmpegReviewSilence, error) {
	if !media.probe.HasAudio {
		if requireSpeech {
			return nil, fmt.Errorf("镜头有计划对白，但视频没有原声音轨")
		}
		return nil, nil
	}
	silence, err := media.reviewSilence(ctx)
	if err != nil {
		return nil, err
	}
	audioEnd := media.duration
	if media.probe.AudioDuration > 0 {
		audioEnd = min(audioEnd, media.probe.AudioDuration)
	}
	if requireSpeech && reviewRangeSilent(silence, 0, audioEnd) {
		return nil, fmt.Errorf("镜头有计划对白，但原声音轨全段静音")
	}
	return silence, nil
}

func (media ffmpegVideoReviewMedia) reviewSilence(ctx context.Context) ([]ffmpegReviewSilence, error) {
	return detectFFmpegAudioSilence(ctx, media.ffmpegPath, media.videoPath)
}

func detectFFmpegAudioSilence(ctx context.Context, ffmpegPath, mediaPath string) ([]ffmpegReviewSilence, error) {
	return detectFFmpegAudioSilenceAt(ctx, ffmpegPath, mediaPath, "-60dB")
}

func detectFFmpegAudioSilenceAt(ctx context.Context, ffmpegPath, mediaPath, noiseFloor string) ([]ffmpegReviewSilence, error) {
	return detectFFmpegAudioSilenceWindow(ctx, ffmpegPath, mediaPath, noiseFloor, 0)
}

func detectFFmpegAudioSilenceWindow(ctx context.Context, ffmpegPath, mediaPath, noiseFloor string, duration float64) ([]ffmpegReviewSilence, error) {
	args := []string{"-hide_banner", "-loglevel", "info", "-nostats"}
	if duration > 0 {
		args = append(args, "-t", formatFFmpegSeconds(duration))
	}
	args = append(args, "-i", mediaPath, "-map", "0:a:0", "-af", "silencedetect=n="+noiseFloor+":d=0.08", "-f", "null", "-")
	command := exec.CommandContext(ctx, ffmpegPath, args...)
	raw, err := command.CombinedOutput()
	if err != nil {
		return nil, fmt.Errorf("检测镜头原声静音区间失败：%w: %s", err, strings.TrimSpace(string(raw)))
	}
	var intervals []ffmpegReviewSilence
	var start float64
	started := false
	for _, event := range ffmpegReviewSilenceEvent.FindAllStringSubmatch(string(raw), -1) {
		seconds, err := strconv.ParseFloat(event[2], 64)
		if err != nil {
			return nil, fmt.Errorf("镜头原声静音时间无效：%w", err)
		}
		if event[1] == "start" {
			start, started = seconds, true
		} else if started {
			intervals = append(intervals, ffmpegReviewSilence{start, seconds})
			started = false
		}
	}
	return intervals, nil
}

// When the planned endpoint falls in audible material, extend only as far as
// the next verified quiet interval. With no safe pause, keep the available tail.
func ffmpegNativeSpeechEnd(ctx context.Context, ffmpegPath, mediaPath string, planned float64, probe ffmpegMediaProbe) (float64, error) {
	end := probe.VideoDuration
	if end <= 0 {
		end = probe.Duration
	}
	if !probe.HasAudio {
		return 0, fmt.Errorf("镜头有计划原声台词，但素材没有原声音轨")
	}
	if planned <= 0 || end <= planned {
		return planned, nil
	}
	quiet, err := detectFFmpegAudioSilenceWindow(ctx, ffmpegPath, mediaPath, "-38dB", end)
	if err != nil {
		return 0, err
	}
	const breath = 0.04
	for _, interval := range quiet {
		if planned >= interval.start && planned <= interval.end {
			return planned, nil
		}
		if interval.start > planned && interval.end-interval.start >= breath {
			return min(end, interval.start+breath), nil
		}
	}
	return end, nil
}

func reviewRangeSilent(silence []ffmpegReviewSilence, start, end float64) bool {
	for _, interval := range silence {
		if interval.start <= start+0.001 && interval.end >= end-0.001 {
			return true
		}
	}
	return false
}

func videoReviewSampleTimes(start, end float64) []float64 {
	samples := int(math.Ceil((end-start)*2)) + 1
	times := make([]float64, samples)
	for index := range times {
		times[index] = start + (end-start)*float64(index)/float64(samples-1)
	}
	return times
}

func writeFFmpegVideoReviewSheet(ctx context.Context, ffmpegPath, videoPath, output string, times []float64) error {
	samples := len(times)
	start, end := times[0], times[samples-1]
	filter := fmt.Sprintf("[0:v]trim=start=%s:end=%s,setpts=PTS-STARTPTS,scale=640:-2,setsar=1,split=2[body][tail];[body]fps=fps=%d/%s:start_time=0:round=up,trim=end_frame=%d,tile=3x%d:nb_frames=%d[grid];[tail]reverse,trim=end_frame=1,setpts=PTS-STARTPTS[exit];[grid][exit]overlay=x=%d:y=%d*overlay_h:shortest=1[out]", formatFFmpegSeconds(start), formatFFmpegSeconds(end), samples-1, formatFFmpegSeconds(end-start), samples-1, (samples+2)/3, samples-1, ((samples-1)%3)*640, (samples-1)/3)
	command := exec.CommandContext(ctx, ffmpegPath, "-hide_banner", "-loglevel", "error", "-i", videoPath, "-filter_complex", filter, "-map", "[out]", "-frames:v", "1", "-q:v", "2", "-y", output)
	if raw, err := command.CombinedOutput(); err != nil {
		return fmt.Errorf("提取视频核验画面失败：%w: %s", err, strings.TrimSpace(string(raw)))
	}
	return nil
}

// -30 dBFS (~1036 in signed 16-bit PCM): above quiet ambient room tone
// (-45..-35 dBFS) so duplicate continuation head frames still trim, while
// remaining well below real dialogue or sharp SFX onsets.
const ffmpegHeadTrimAudioOnsetPeak = 1036

// Compare consecutive opening frames against the actual first image. Stop at
// the first change, so a later pause never extends a head trim.
func trimFFmpegContinuationHead(ctx context.Context, clip *ffmpegPreparedClip) error {
	rate := clip.VisualProbe.VideoFrameRate
	if rate < 5 {
		return nil
	}
	const pixels = 96 * 64
	count := int(math.Floor(0.2 * rate))
	cmd := exec.CommandContext(ctx, "ffmpeg", "-v", "error", "-i", clip.VisualVideoPath, "-map", "0:v:0", "-frames:v", strconv.Itoa(count), "-vf", "scale=96:64:flags=area,format=rgb24", "-vsync", "0", "-f", "rawvideo", "pipe:1")
	raw, err := cmd.Output()
	if err != nil {
		return fmt.Errorf("读取续拍开头画面：%w", err)
	}
	const size = pixels * 3
	if len(raw) < size {
		return fmt.Errorf("续拍视频缺少首帧")
	}
	frames := 1
	for ; frames < count && (frames+1)*size <= len(raw); frames++ {
		var difference, changed int
		for i, v := range raw[frames*size : (frames+1)*size] {
			d := int(v) - int(raw[i])
			if d < 0 {
				d = -d
			}
			difference += d
			if d > 4 {
				changed++
			}
		}
		if difference > size || changed > size/500 {
			break
		}
	}
	trim := float64(frames) / rate
	if clip.HasOriginalAudio && clip.Clip.OriginalVolume > 0 {
		// Inspect individual channels so opposite phases cannot conceal an onset.
		samples, err := exec.CommandContext(ctx, "ffmpeg", "-v", "error", "-i", clip.Clip.OriginalAudio, "-map", "0:a:0", "-t", formatFFmpegSeconds(trim), "-f", "s16le", "pipe:1").Output()
		if err != nil {
			return fmt.Errorf("读取续拍开头原声：%w", err)
		}
		for i := 0; i+1 < len(samples); i += 2 {
			v := int16(uint16(samples[i]) | uint16(samples[i+1])<<8)
			if v > ffmpegHeadTrimAudioOnsetPeak || v < -ffmpegHeadTrimAudioOnsetPeak {
				return nil
			}
		}
	}
	clip.Clip.SourceStart = trim
	clip.Duration = min(clip.Duration, clip.VisualProbe.VideoDuration) - trim
	clip.VideoPadDuration = 0
	subtitles := make([]ffmpegCompositionSubtitle, 0, len(clip.Clip.SubtitleTracks))
	for _, sub := range clip.Clip.SubtitleTracks {
		sub.StartTime = max(0, sub.StartTime-trim)
		sub.EndTime = min(clip.Duration, sub.EndTime-trim)
		if sub.EndTime > sub.StartTime {
			subtitles = append(subtitles, sub)
		}
	}
	clip.Clip.SubtitleTracks = subtitles
	return nil
}

// trimFFmpegFrozenI2VHead trims 1-5 frozen leading initialization frames on AI-generated
// (I2V) video clips when SourceStart is 0, preventing a brief still-frame hiccup on cuts.
func trimFFmpegFrozenI2VHead(ctx context.Context, clip *ffmpegPreparedClip) error {
	rate := clip.VisualProbe.VideoFrameRate
	if rate < 5 || clip.Clip.SourceStart > 0 || clip.Duration <= 1.0 || clip.VisualProbe.VideoDuration <= 1.0 {
		return nil
	}
	const (
		w, h    = 96, 64
		pixels  = w * h
		maxTrim = 5
	)
	count := min(20, int(math.Floor(clip.VisualProbe.VideoDuration*rate)))
	if count < 8 {
		return nil
	}
	cmd := exec.CommandContext(
		ctx, "ffmpeg", "-v", "error", "-i", clip.VisualVideoPath,
		"-map", "0:v:0", "-frames:v", strconv.Itoa(count),
		"-vf", "scale=96:64:flags=area,format=gray", "-vsync", "0", "-f", "rawvideo", "pipe:1",
	)
	raw, err := cmd.Output()
	if err != nil {
		return nil // non-fatal: keep original head if probe fails
	}
	actualFrames := len(raw) / pixels
	if actualFrames < 8 {
		return nil
	}
	diffs := make([]float64, actualFrames-1)
	for f := 0; f < actualFrames-1; f++ {
		a := raw[f*pixels : (f+1)*pixels]
		b := raw[(f+1)*pixels : (f+2)*pixels]
		var sum int
		for i := range a {
			d := int(b[i]) - int(a[i])
			if d < 0 {
				d = -d
			}
			sum += d
		}
		diffs[f] = float64(sum) / float64(pixels)
	}
	tail := append([]float64(nil), diffs[min(4, len(diffs)-1):]...)
	slices.Sort(tail)
	refMotion := tail[len(tail)/2]
	if refMotion < 0.6 {
		return nil
	}
	thresh := math.Min(0.50, refMotion*0.20)
	trimFrames := 0
	for k := 0; k < min(maxTrim, len(diffs)-2); k++ {
		if diffs[k] <= thresh {
			trimFrames = k + 1
		} else {
			break
		}
	}
	if trimFrames > 0 && trimFrames < maxTrim && trimFrames < len(diffs) && diffs[trimFrames] > refMotion*1.35 && refMotion > 4.0 {
		trimFrames++
	}
	if trimFrames == 0 {
		return nil
	}
	trimSec := float64(trimFrames) / rate
	if clip.HasOriginalAudio && clip.Clip.OriginalVolume > 0 && strings.TrimSpace(clip.Clip.OriginalAudio) != "" {
		samples, audioErr := exec.CommandContext(
			ctx, "ffmpeg", "-v", "error", "-i", clip.Clip.OriginalAudio,
			"-map", "0:a:0", "-t", formatFFmpegSeconds(trimSec), "-f", "s16le", "pipe:1",
		).Output()
		if audioErr != nil {
			return nil
		}
		for i := 0; i+1 < len(samples); i += 2 {
			v := int16(uint16(samples[i]) | uint16(samples[i+1])<<8)
			if v > ffmpegHeadTrimAudioOnsetPeak || v < -ffmpegHeadTrimAudioOnsetPeak {
				return nil
			}
		}
	}
	if clip.VisualProbe.VideoDuration-trimSec < clip.Duration {
		// Only trim when clip has headroom or when broadcast allows keeping exact trimmed length
		if clip.VisualProbe.VideoDuration-trimSec < 0.6 {
			return nil
		}
		clip.Duration = clip.VisualProbe.VideoDuration - trimSec
	}
	clip.Clip.SourceStart = trimSec
	clip.VideoPadDuration = 0
	return nil
}

// clipSpeechWindowBounds returns the earliest speech onset and latest speech end
// within a prepared clip (relative to the clip's current trimmed start).
func clipSpeechWindowBounds(clip ffmpegPreparedClip) (firstStart, lastEnd float64, hasSpeech bool) {
	if clip.Clip.HasADRSpeechWindow {
		return clip.Clip.ADRFirstSpeechStart, clip.Clip.ADRLastSpeechEnd, true
	}
	for _, sp := range clip.SpeechTracks {
		start := sp.Track.StartTime
		end := start + sp.Duration
		if !hasSpeech {
			firstStart, lastEnd, hasSpeech = start, end, true
			continue
		}
		if start < firstStart {
			firstStart = start
		}
		if end > lastEnd {
			lastEnd = end
		}
	}
	return firstStart, lastEnd, hasSpeech
}

// trimFFmpegStoryboardClipPerformance conservatively trims:
//  1. Opening static I2V wake-up freeze frames (up to 0.35s, only well before speech/SFX onset).
//  2. Trailing idle tail frames after both speech and visual motion have settled
//     (always preserving >= 0.60s natural reaction linger and any trailing SFX transients).
//
// All video, ADR speech, and subtitle timestamps are shifted in lockstep.
func trimFFmpegStoryboardClipPerformance(ctx context.Context, clip *ffmpegPreparedClip) error {
	if clip == nil || clip.Clip.SourceStart > 0 {
		return nil
	}
	rate := clip.VisualProbe.VideoFrameRate
	videoDur := clip.VisualProbe.VideoDuration
	if videoDur <= 0 {
		videoDur = clip.VisualProbe.Duration
	}
	if rate < 5 || clip.Duration < 2.0 || videoDur < 2.0 {
		return nil
	}
	analyzeDur := min(clip.Duration, videoDur)
	totalFrames := int(math.Floor(analyzeDur * rate))
	if totalFrames < 16 {
		return nil
	}
	const (
		w, h   = 96, 64
		pixels = w * h
	)
	cmd := exec.CommandContext(
		ctx, "ffmpeg", "-v", "error", "-i", clip.VisualVideoPath,
		"-map", "0:v:0", "-frames:v", strconv.Itoa(totalFrames),
		"-vf", "scale=96:64:flags=area,format=gray", "-vsync", "0", "-f", "rawvideo", "pipe:1",
	)
	raw, err := cmd.Output()
	if err != nil {
		return nil // non-fatal: keep untrimmed clip on decode error
	}
	actualFrames := len(raw) / pixels
	if actualFrames < 16 {
		return nil
	}
	diffs := make([]float64, actualFrames-1)
	for f := 0; f < actualFrames-1; f++ {
		a := raw[f*pixels : (f+1)*pixels]
		b := raw[(f+1)*pixels : (f+2)*pixels]
		var sum int
		for i := range a {
			d := int(b[i]) - int(a[i])
			if d < 0 {
				d = -d
			}
			sum += d
		}
		diffs[f] = float64(sum) / float64(pixels)
	}
	sortedDiffs := append([]float64(nil), diffs...)
	slices.Sort(sortedDiffs)
	refMotion := sortedDiffs[int(float64(len(sortedDiffs)-1)*0.60)]
	if refMotion < 0.45 {
		return nil
	}

	firstSpeech, lastSpeech, hasSpeech := clipSpeechWindowBounds(*clip)

	// Measure original clip audio envelope once (when available) so we never cut an SFX transient.
	var audioEnv []adrEnvelopeFrame
	audioFloorDB := -60.0
	audioPath := clip.VisualVideoPath
	if clip.HasOriginalAudio && strings.TrimSpace(clip.Clip.OriginalAudio) != "" {
		audioPath = clip.Clip.OriginalAudio
	}
	if clip.VisualProbe.HasAudio || clip.HasOriginalAudio {
		if _, env, envErr := adrSpeechEnvelope(ctx, audioPath, adrEnvelopeStepMS); envErr == nil && len(env) > 0 {
			audioEnv = env
			dbs := make([]float64, len(env))
			for i, f := range env {
				dbs[i] = f.DB
			}
			slices.Sort(dbs)
			audioFloorDB = dbs[int(float64(len(dbs)-1)*0.25)]
		}
	}
	sfxSpikeThresh := math.Max(audioFloorDB+8.0, -24.0)

	// 1. Conservative opening freeze trim (max 0.35s, >= 0.25s clear of speech & SFX).
	headTrim := 0.0
	maxHeadSec := 0.35
	if hasSpeech {
		maxHeadSec = math.Min(maxHeadSec, firstSpeech-0.25)
	} else if clip.Clip.PreserveNativeSpeech {
		maxHeadSec = 0
	}
	if maxHeadSec >= 2.0/rate {
		maxHeadFrames := min(int(math.Floor(maxHeadSec*rate)), len(diffs)-2)
		headThresh := math.Max(0.30, math.Min(0.65, refMotion*0.25))
		headFrames := 0
		for k := 0; k < maxHeadFrames; k++ {
			if diffs[k] <= headThresh {
				headFrames = k + 1
			} else {
				break
			}
		}
		if headFrames >= 2 {
			candidate := float64(headFrames) / rate
			hasOpeningSpike := false
			for _, f := range audioEnv {
				if f.Time > candidate+0.04 {
					break
				}
				if f.DB > sfxSpikeThresh {
					hasOpeningSpike = true
					break
				}
			}
			if !hasOpeningSpike {
				headTrim = candidate
			}
		}
	}

	// 2. Conservative trailing idle trim (keep >= 0.60s post-speech and >= 0.55s post-motion linger).
	newEnd := clip.Duration
	tailSafeFloor := math.Max(2.4, clip.Duration*0.60)
	canTrimTail := true
	if hasSpeech {
		tailSafeFloor = lastSpeech + 0.60
	} else if clip.Clip.PreserveNativeSpeech {
		canTrimTail = false
	}
	tailSafeFloor = math.Max(tailSafeFloor, clip.Duration-1.50)
	tailSafeFloor = math.Max(tailSafeFloor, headTrim+2.20)
	if canTrimTail && clip.Duration-tailSafeFloor >= 0.20 {
		tailThresh := math.Max(0.45, math.Min(0.85, refMotion*0.30))
		lastActive := -1
		for k := len(diffs) - 1; k >= 0; k-- {
			if diffs[k] > tailThresh {
				lastActive = k
				break
			}
		}
		motionSafeEnd := tailSafeFloor
		if lastActive >= 0 {
			motionSafeEnd = float64(lastActive+1)/rate + 0.55
		}
		audioSafeEnd := tailSafeFloor
		for _, f := range audioEnv {
			if f.Time >= tailSafeFloor && f.Time <= clip.Duration && f.DB > sfxSpikeThresh {
				if f.Time+0.30 > audioSafeEnd {
					audioSafeEnd = f.Time + 0.30
				}
			}
		}
		candidateEnd := math.Max(tailSafeFloor, math.Max(motionSafeEnd, audioSafeEnd))
		candidateEnd = math.Ceil(candidateEnd*rate) / rate
		if candidateEnd < clip.Duration-0.20 {
			newEnd = candidateEnd
		}
	}

	if headTrim <= 0 && newEnd >= clip.Duration-0.001 {
		return nil
	}
	newDuration := newEnd - headTrim
	if newDuration < 1.5 {
		return nil
	}

	clip.Clip.SourceStart += headTrim
	clip.Duration = newDuration
	clip.VideoPadDuration = 0
	if clip.Clip.HasADRSpeechWindow {
		clip.Clip.ADRFirstSpeechStart = math.Max(0, clip.Clip.ADRFirstSpeechStart-headTrim)
		clip.Clip.ADRLastSpeechEnd = math.Min(newDuration, math.Max(0, clip.Clip.ADRLastSpeechEnd-headTrim))
	}
	for i := range clip.SpeechTracks {
		sp := &clip.SpeechTracks[i]
		if clip.Clip.ADRAlign {
			sp.Track.SourceStart += headTrim
			sp.Duration = math.Min(math.Max(0, sp.Duration-headTrim), newDuration)
			sp.SourceDuration = math.Min(math.Max(0, sp.SourceDuration-headTrim), newDuration)
		} else {
			sp.Track.StartTime = math.Max(0, sp.Track.StartTime-headTrim)
			if sp.Track.StartTime+sp.Duration > newDuration {
				sp.Duration = math.Max(0, newDuration-sp.Track.StartTime)
				sp.SourceDuration = math.Min(sp.SourceDuration, sp.Duration)
			}
		}
	}
	subtitles := make([]ffmpegCompositionSubtitle, 0, len(clip.Clip.SubtitleTracks))
	for _, sub := range clip.Clip.SubtitleTracks {
		sub.StartTime = math.Max(0, sub.StartTime-headTrim)
		sub.EndTime = math.Min(newDuration, sub.EndTime-headTrim)
		if sub.EndTime > sub.StartTime {
			subtitles = append(subtitles, sub)
		}
	}
	clip.Clip.SubtitleTracks = subtitles
	return nil
}
