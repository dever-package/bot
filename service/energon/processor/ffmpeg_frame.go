package processor

import (
	"context"
	"fmt"
	"math"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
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
	FirstFrameSSIM float64
	HardCutTimes   []float64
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

func InspectStoryboardVideo(ctx context.Context, videoURL, firstFrameURL, requestID string, requireSpeech bool) (VideoReviewInspection, error) {
	inspection := VideoReviewInspection{
		Continuity: VideoContinuityMetrics{FirstFrameSSIM: -1},
	}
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
	if refURL := strings.TrimSpace(firstFrameURL); refURL != "" {
		if ssim, ssimErr := media.measureFirstFrameSSIM(ctx, refURL); ssimErr == nil {
			inspection.Continuity.FirstFrameSSIM = ssim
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

var (
	ffmpegSSIMAllPattern     = regexp.MustCompile(`All:([0-9]+(?:\.[0-9]+)?)`)
	ffmpegShowinfoPTSTimePat = regexp.MustCompile(`pts_time:([0-9]+(?:\.[0-9]+)?)`)
)

func (media ffmpegVideoReviewMedia) measureFirstFrameSSIM(ctx context.Context, firstFrameURL string) (float64, error) {
	refPath, err := newFFmpegMediaResolver(ctx, media.workspace).Resolve(firstFrameURL)
	if err != nil {
		return -1, err
	}
	firstFramePath := filepath.Join(media.workspace, "video-frame-0.png")
	extract := exec.CommandContext(ctx, media.ffmpegPath, "-hide_banner", "-loglevel", "error",
		"-i", media.videoPath, "-vf", "select=eq(n\\,0)", "-frames:v", "1", "-y", firstFramePath)
	if raw, err := extract.CombinedOutput(); err != nil {
		return -1, fmt.Errorf("提取视频第0帧失败：%w: %s", err, strings.TrimSpace(string(raw)))
	}
	compare := exec.CommandContext(ctx, media.ffmpegPath, "-hide_banner",
		"-i", refPath, "-i", firstFramePath,
		"-lavfi", buildFirstFrameSSIMFilter(media.probe.Width, media.probe.Height), "-f", "null", "-")
	raw, err := compare.CombinedOutput()
	if err != nil {
		return -1, fmt.Errorf("计算首帧 SSIM 失败：%w: %s", err, strings.TrimSpace(string(raw)))
	}
	match := ffmpegSSIMAllPattern.FindStringSubmatch(string(raw))
	if len(match) < 2 {
		return -1, fmt.Errorf("未解析到首帧 SSIM 数值")
	}
	return strconv.ParseFloat(match[1], 64)
}

func buildFirstFrameSSIMFilter(width, height int) string {
	if width > 0 && height > 0 {
		// Video models cover-scale and center-crop reference stills to match output dimensions.
		// Aligning the reference image the same way eliminates false-low SSIM from slight aspect-ratio crops.
		return fmt.Sprintf("[0:v]scale=%d:%d:force_original_aspect_ratio=increase,crop=%d:%d,setsar=1[a];[1:v]scale=%d:%d,setsar=1[b];[a][b]ssim", width, height, width, height, width, height)
	}
	return "[1:v][0:v]scale2ref[b][a];[a][b]ssim"
}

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
	if (frames > 1 || clip.Clip.PreserveNativeSpeech) && clip.HasOriginalAudio && clip.Clip.OriginalVolume > 0 {
		// Inspect individual channels so opposite phases cannot conceal an onset.
		samples, err := exec.CommandContext(ctx, "ffmpeg", "-v", "error", "-i", clip.Clip.OriginalAudio, "-map", "0:a:0", "-t", formatFFmpegSeconds(trim), "-f", "s16le", "pipe:1").Output()
		if err != nil {
			return fmt.Errorf("读取续拍开头原声：%w", err)
		}
		for i := 0; i+1 < len(samples); i += 2 {
			v := int16(uint16(samples[i]) | uint16(samples[i+1])<<8)
			if v > 185 || v < -185 {
				if clip.Clip.PreserveNativeSpeech {
					trim = 0
				} else {
					trim = 1 / rate
				}
				break
			}
		}
	}
	if trim == 0 {
		return nil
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
