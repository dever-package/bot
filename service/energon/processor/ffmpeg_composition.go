package processor

import (
	"context"
	"encoding/json"
	"fmt"
	"math"
	"os"
	"os/exec"
	"path/filepath"
	"sort"
	"strconv"
	"strings"

	botprotocol "github.com/dever-package/bot/service/energon/protocol"
)

const (
	ffmpegCompositionVersion       = 3
	FFmpegCompositionMaxClips      = 50
	ffmpegCompositionVideoPadFloor = 1.0
	ffmpegCompositionVideoPadRatio = 0.1

	ffmpegCompositionModeTranscode         = "transcode"
	ffmpegCompositionModeStreamCopy        = "stream_copy"
	ffmpegCompositionModeCopyVideoMixAudio = "copy_video_mix_audio"
)

type ffmpegComposition struct {
	Packaging             *remotionPackaging             `json:"packaging"`
	SFXCues               []ffmpegSFXCue                 `json:"sfx_cues"`
	BroadcastAudio        bool                           `json:"broadcast_audio"`
	PreserveAmbience      bool                           `json:"preserve_ambience"`
	StoryboardVoiceTiming bool                           `json:"storyboard_voice_timing"`
	Version               int                            `json:"version"`
	Clips                 []ffmpegCompositionClip        `json:"clips"`
	AudioTracks           []ffmpegCompositionGlobalAudio `json:"audio_tracks"`
	Settings              ffmpegCompositionSettings      `json:"settings"`
}

type ffmpegCompositionClip struct {
	FlashIn              bool                        `json:"flash_in"`
	ColorGrade           string                      `json:"color_grade"`
	ID                   string                      `json:"id"`
	Title                string                      `json:"title"`
	VisualVideo          string                      `json:"visual_video"`
	OriginalAudio        string                      `json:"original_audio_source"`
	PreserveNativeSpeech bool                        `json:"preserve_native_speech"`
	SourceStart          float64                     `json:"source_start"`
	Duration             float64                     `json:"duration"`
	SpeechHold           float64                     `json:"-"`
	OriginalVolume       float64                     `json:"original_volume"`
	ADRAlign             bool                        `json:"adr_align"`
	HasADRSpeechWindow   bool                        `json:"-"`
	ADRFirstSpeechStart  float64                     `json:"-"`
	ADRLastSpeechEnd     float64                     `json:"-"`
	SpeechTracks         []ffmpegCompositionSpeech   `json:"speech_tracks"`
	SubtitleTracks       []ffmpegCompositionSubtitle `json:"subtitle_tracks"`
	TransitionToNext     ffmpegCompositionTransition `json:"transition_to_next"`
}

type ffmpegCompositionSpeech struct {
	ID            string  `json:"id"`
	Audio         string  `json:"audio"`
	StartTime     float64 `json:"start_time"`
	SourceStart   float64 `json:"source_start"`
	Fit           string  `json:"fit"`
	Kind          string  `json:"kind"`
	CharacterID   string  `json:"character_id"`
	Text          string  `json:"text"`
	Volume        float64 `json:"volume"`
	PreNormalized bool    `json:"pre_normalized"`
	Tempo         float64 `json:"-"`
}

type ffmpegCompositionGlobalAudio struct {
	ID          string  `json:"id"`
	Audio       string  `json:"audio"`
	StartTime   float64 `json:"start_time"`
	SourceStart float64 `json:"source_start"`
	Kind        string  `json:"kind"`
	Volume      float64 `json:"volume"`
	Fit         string  `json:"fit"`
	Loop        bool    `json:"loop"`
	FadeOut     float64 `json:"fade_out"`
	FadeIn      float64 `json:"fade_in"`
	EndTime     float64 `json:"end_time"`
	Duck        bool    `json:"duck"`
	ShotID      string  `json:"storyboard_shot_id"`
	ShotStart   float64 `json:"storyboard_shot_start"`
	Tempo       float64 `json:"-"`
}

type ffmpegCompositionSubtitle struct {
	ID        string  `json:"id"`
	Text      string  `json:"text"`
	StartTime float64 `json:"start_time"`
	EndTime   float64 `json:"end_time"`
	SpeechID  string  `json:"speech_id"`
	Source    string  `json:"source"`
}

type ffmpegCompositionTransition struct {
	MatchColor           bool   `json:"match_color"`
	Type                 string `json:"type"`
	DurationMS           int    `json:"duration_ms"`
	SoundLeadMS          int    `json:"sound_lead_ms"`
	CarryRoomTone        bool   `json:"carry_room_tone"`
	ReactionCut          bool   `json:"reaction_cut"`
	SeamlessContinuation bool   `json:"seamless_continuation"`
	MatchAmbientLevel    bool   `json:"match_ambient_level"`
	RoomToneFromNextMS   int    `json:"room_tone_from_next_ms"`
}

type ffmpegCompositionSettings struct {
	TargetResolution string `json:"target_resolution"`
	QualityPreset    string `json:"quality_preset"`
	Resolution       string `json:"resolution"`
	FPS              int    `json:"fps"`
}

type ffmpegPreparedClip struct {
	BroadcastAudio          bool
	ColorFilter             string
	Clip                    ffmpegCompositionClip
	VisualVideoInputIndex   int
	OriginalAudioInputIndex int
	Duration                float64
	VideoPadDuration        float64
	VisualVideoPath         string
	VisualProbe             ffmpegMediaProbe
	HasOriginalAudio        bool
	SpeechTracks            []ffmpegPreparedSpeech
	RoomTone                ffmpegPreparedRoomTone
	TailRoomTone            ffmpegPreparedRoomTone
	AmbientBed              ffmpegPreparedAmbientBed
	SuppressOriginalVocals  bool
	HeadAttenuationDB       float64
	FadeHead, FadeTail      bool
	AmbientCrossfadeMS      int
	ReactionHead            float64
	TailAttenuationDB       float64
}

type ffmpegPreparedSpeech struct {
	Track          ffmpegCompositionSpeech
	InputIndex     int
	Duration       float64
	SourceDuration float64
}

type ffmpegPreparedGlobalAudio struct {
	Track          ffmpegCompositionGlobalAudio
	InputIndex     int
	Duration       float64
	SourceDuration float64
}

type ffmpegCompositionTimeline struct {
	TotalDuration       float64
	TransitionDurations []float64
}

func parseFFmpegComposition(value any) (ffmpegComposition, bool, error) {
	if value == nil {
		return ffmpegComposition{}, false, nil
	}
	if text, ok := value.(string); ok && strings.TrimSpace(text) == "" {
		return ffmpegComposition{}, false, nil
	}
	payload, err := json.Marshal(value)
	if err != nil {
		return ffmpegComposition{}, false, fmt.Errorf("视频合成清单格式错误")
	}
	if text, ok := value.(string); ok {
		payload = []byte(text)
	}
	composition := ffmpegComposition{}
	if err := json.Unmarshal(payload, &composition); err != nil {
		return ffmpegComposition{}, false, fmt.Errorf("视频合成清单格式错误: %w", err)
	}
	if composition.Version != ffmpegCompositionVersion {
		return ffmpegComposition{}, false, fmt.Errorf("视频合成清单版本无效")
	}
	if len(composition.Clips) == 0 {
		return ffmpegComposition{}, false, fmt.Errorf("视频合成至少需要一个镜头")
	}
	if len(composition.Clips) > FFmpegCompositionMaxClips {
		return ffmpegComposition{}, false, fmt.Errorf("单次视频合成最多支持 %d 个镜头", FFmpegCompositionMaxClips)
	}
	return composition, true, nil
}

func buildFFmpegCompositionArgs(
	ctx context.Context,
	workspace string,
	outputPath string,
	composition ffmpegComposition,
) ([]string, string, error) {
	ffprobePath, err := exec.LookPath("ffprobe")
	if err != nil {
		return nil, "", fmt.Errorf("当前服务器未安装 ffprobe，无法读取镜头信息")
	}
	mediaResolver := newFFmpegMediaResolver(ctx, workspace)
	composition, err = localizeFFmpegCompositionMedia(mediaResolver, composition)
	if err != nil {
		return nil, "", err
	}
	return buildFFmpegLocalCompositionArgs(ctx, workspace, outputPath, ffprobePath, composition)
}

func buildFFmpegLocalCompositionArgs(
	ctx context.Context,
	workspace, outputPath, ffprobePath string,
	composition ffmpegComposition,
) ([]string, string, error) {
	probeCache := newFFmpegProbeCache(ffprobePath)
	if err := probeCache.Preload(ctx, ffmpegCompositionProbePaths(composition)); err != nil {
		return nil, "", err
	}
	if err := prepareFFmpegDialogueADR(ctx, workspace, probeCache, &composition); err != nil {
		return nil, "", err
	}
	if composition.StoryboardVoiceTiming {
		if err := planFFmpegStoryboardSpeech(ctx, probeCache, &composition); err != nil {
			return nil, "", err
		}
	}
	resolution, err := normalizeFFmpegResolution(composition.Settings.Resolution)
	if err != nil {
		return nil, "", err
	}
	fps, err := normalizeFFmpegFPS(composition.Settings.FPS)
	if err != nil {
		return nil, "", err
	}
	inputArgs := ffmpegCommandArgs()
	prepared := make([]ffmpegPreparedClip, 0, len(composition.Clips))
	hasOverlay := composition.Packaging != nil && composition.Packaging.Template != "" && composition.Packaging.Template != "none"
	needsFilters := hasOverlay || len(composition.SFXCues) > 0 || composition.BroadcastAudio || composition.Settings.QualityPreset != "" || composition.Settings.TargetResolution != ""
	nextInputIndex := 0
	for index, clip := range composition.Clips {
		if composition.PreserveAmbience && clip.OriginalAudio == "" {
			clip.OriginalAudio = clip.VisualVideo
		}
		needsFilters = needsFilters || clip.FlashIn || (clip.ColorGrade != "" && clip.ColorGrade != "none")
		current, currentArgs, nextIndex, prepareErr := prepareFFmpegCompositionClip(
			ctx,
			probeCache,
			index,
			clip,
			nextInputIndex,
		)
		if prepareErr != nil {
			return nil, "", prepareErr
		}
		if composition.StoryboardVoiceTiming {
			videoDuration := current.VisualProbe.VideoDuration
			if videoDuration <= 0 {
				videoDuration = current.VisualProbe.Duration
			}
			frameSeconds := 0.0
			if current.VisualProbe.VideoFrameRate > 0 {
				frameSeconds = 1 / current.VisualProbe.VideoFrameRate
			}
			if current.Duration > videoDuration+frameSeconds+0.001 {
				return nil, "", fmt.Errorf("第 %d 段实际画面只有 %.3f 秒，不能用定格补到 %.3f 秒", index+1, videoDuration, current.Duration)
			}
			current.Duration = min(current.Duration, videoDuration)
			current.VideoPadDuration = 0
		}
		current.BroadcastAudio = composition.BroadcastAudio
		inputArgs = append(inputArgs, currentArgs...)
		prepared = append(prepared, current)
		nextInputIndex = nextIndex
	}
	musicOnly := true
	for _, track := range composition.AudioTracks {
		if track.Kind != "music" {
			musicOnly = false
			break
		}
	}
	for i := 1; i < len(prepared); i++ {
		prev, next := &prepared[i-1], &prepared[i]
		tr := &prev.Clip.TransitionToNext
		if tr.Type != botprotocol.VideoTransitionNone {
			continue
		}
		if !musicOnly || len(prev.SpeechTracks)+len(next.SpeechTracks) > 0 || prev.Clip.ADRAlign || next.Clip.ADRAlign {
			tr.SoundLeadMS = 0
			tr.ReactionCut = false
			tr.CarryRoomTone = false
			tr.MatchAmbientLevel = false
		}
		if musicOnly && tr.SeamlessContinuation && next.Clip.SourceStart == 0 && len(next.SpeechTracks) == 0 && !next.Clip.ADRAlign && next.Duration > 0.6 && next.VisualProbe.VideoDuration > 0.6 {
			if err := trimFFmpegContinuationHead(ctx, next); err != nil {
				return nil, "", err
			}
		}
	}
	if composition.BroadcastAudio || composition.Settings.QualityPreset == "broadcast" {
		for i := range prepared {
			c := &prepared[i]
			if c.Clip.SourceStart == 0 && len(c.SpeechTracks) == 0 && !c.Clip.ADRAlign && !c.Clip.PreserveNativeSpeech && c.Duration > 1.0 && c.VisualProbe.VideoDuration > 1.0 && (!c.HasOriginalAudio || c.Clip.OriginalVolume <= 0.35) {
				_ = trimFFmpegFrozenI2VHead(ctx, c)
			}
		}
	}
	if composition.StoryboardVoiceTiming {
		for i := range prepared {
			c := &prepared[i]
			outgoing := c.Clip.TransitionToNext
			locked := outgoing.SeamlessContinuation || outgoing.ReactionCut || outgoing.SoundLeadMS > 0
			if i > 0 {
				incoming := prepared[i-1].Clip.TransitionToNext
				locked = locked || incoming.SeamlessContinuation || incoming.ReactionCut || incoming.SoundLeadMS > 0
			}
			if !locked && c.Clip.SourceStart == 0 && c.Duration >= 2.0 {
				_ = trimFFmpegStoryboardClipPerformance(ctx, c)
			}
		}
	}
	if err := prepareFFmpegSeparateDubbingAmbience(ctx, composition, prepared); err != nil {
		return nil, "", err
	}
	for index := 1; index < len(prepared); index++ {
		previous, next := &prepared[index-1], &prepared[index]
		transition := &previous.Clip.TransitionToNext
		if transition.Type != botprotocol.VideoTransitionNone || !transition.ReactionCut && transition.SoundLeadMS == 0 {
			continue
		}
		if !prepareFFmpegSpeechSafeBridge(ctx, previous, next, fps) {
			transition.ReactionCut = false
			transition.SoundLeadMS = 0
			transition.MatchAmbientLevel = transition.CarryRoomTone
		}
	}
	if err := prepareFFmpegCompositionRoomTone(ctx, prepared); err != nil {
		return nil, "", err
	}
	for i := 1; i < len(prepared); i++ {
		p, n := &prepared[i-1], &prepared[i]
		tr := &p.Clip.TransitionToNext
		if tr.SoundLeadMS != 0 && (p.TailRoomTone.duration > 0 || n.RoomTone.duration > 0) {
			tr.SoundLeadMS = 0
			tr.MatchAmbientLevel = tr.CarryRoomTone
		}
		if shouldCrossfadeFFmpegSameSceneAmbient(composition, *p, *n) {
			n.AmbientCrossfadeMS = 60
			continue
		}
		if (composition.StoryboardVoiceTiming || tr.MatchAmbientLevel || tr.SeamlessContinuation) && tr.Type == botprotocol.VideoTransitionNone && tr.SoundLeadMS == 0 && n.ReactionHead == 0 && p.HasOriginalAudio && n.HasOriginalAudio && p.Clip.OriginalVolume > 0 && n.Clip.OriginalVolume > 0 && len(p.SpeechTracks)+len(n.SpeechTracks) == 0 {
			p.FadeTail = true
			n.FadeHead = true
		}
	}
	if err := prepareFFmpegColorMatches(ctx, prepared); err != nil {
		return nil, "", err
	}
	switch composition.Settings.TargetResolution {
	case "1080p":
		w, h := prepared[0].VisualProbe.Width, prepared[0].VisualProbe.Height
		if resolution != "" {
			w, h = parseFFmpegResolutionDims(resolution)
		}
		resolution = "1920x1080"
		if h > w {
			resolution = "1080x1920"
		}
	case "":
	default:
		return nil, "", fmt.Errorf("不支持的 target_resolution %q", composition.Settings.TargetResolution)
	}
	if resolution == "" {
		resolution, err = ffmpegCompositionAutoResolution(prepared[0])
		if err != nil {
			return nil, "", err
		}
	}
	if !needsFilters && len(composition.AudioTracks) == 0 {
		if !composition.StoryboardVoiceTiming {
			fastArgs, fastConcat, fastErr := buildFFmpegFastConcatArgs(
				workspace,
				outputPath,
				prepared,
				resolution,
				fps,
			)
			if fastErr != nil || fastConcat {
				return fastArgs, ffmpegCompositionModeStreamCopy, fastErr
			}
		}
		mixedAudioArgs, copyVideoMixAudio, mixErr := buildFFmpegCopyVideoMixAudioArgs(
			workspace,
			outputPath,
			inputArgs,
			nextInputIndex,
			prepared,
			resolution,
			fps,
		)
		if mixErr != nil || copyVideoMixAudio {
			return mixedAudioArgs, ffmpegCompositionModeCopyVideoMixAudio, mixErr
		}
	}
	if fps == 0 {
		fps, err = ffmpegCompositionAutoFPS(prepared[0])
		if err != nil {
			return nil, "", err
		}
	}

	timeline, err := buildFFmpegCompositionTimeline(prepared)
	if err != nil {
		return nil, "", err
	}
	globalAudio, globalAudioArgs, nextInputIndex, err := prepareFFmpegCompositionGlobalAudio(
		ctx,
		probeCache,
		composition.AudioTracks,
		timeline.TotalDuration,
		nextInputIndex,
	)
	if err != nil {
		return nil, "", err
	}
	inputArgs = append(inputArgs, globalAudioArgs...)
	for i, cue := range composition.SFXCues {
		if cue.TimeSec < 0 || cue.TimeSec >= timeline.TotalDuration {
			return nil, "", fmt.Errorf("音效 %d 开始时间超出全片范围", i+1)
		}
		if err := validateFFmpegCompositionVolume("音效", cue.Volume); err != nil {
			return nil, "", err
		}
		path := filepath.Join(workspace, fmt.Sprintf("sfx-%d.wav", i))
		duration, err := writeFFmpegSFX(path, cue.Type)
		if err != nil {
			return nil, "", err
		}
		inputArgs = append(inputArgs, "-i", path)
		globalAudio = append(globalAudio, ffmpegPreparedGlobalAudio{Track: ffmpegCompositionGlobalAudio{Kind: "sfx", StartTime: cue.TimeSec, Volume: cue.Volume}, InputIndex: nextInputIndex, Duration: duration})
		nextInputIndex++
	}

	filters, videoLabel, audioLabel, err := buildFFmpegCompositionFilters(
		workspace,
		prepared,
		resolution,
		fps,
		timeline, composition.Settings,
	)
	if err != nil {
		return nil, "", err
	}
	filters, audioLabel = appendFFmpegCompositionGlobalAudioFilters(
		filters,
		audioLabel,
		globalAudio,
		timeline.TotalDuration,
		hasFFmpegOriginalAmbientBed(prepared), composition.BroadcastAudio,
	)
	if hasOverlay {
		width, height := parseFFmpegResolutionDims(resolution)
		path := filepath.Join(workspace, "overlay.webm")
		if err := renderRemotionOverlay(ctx, path, *composition.Packaging, width, height, fps, timeline.TotalDuration); err != nil {
			return nil, "", fmt.Errorf("渲染包装层失败: %w", err)
		}
		inputArgs = append(inputArgs, "-c:v", "libvpx-vp9", "-i", path)
		filters = append(filters, fmt.Sprintf("[%s][%d:v:0]overlay=eof_action=pass[vpackaged]", videoLabel, nextInputIndex))
		videoLabel = "vpackaged"
	}
	args := append(inputArgs,
		"-filter_complex", strings.Join(filters, ";"),
		"-map", "["+videoLabel+"]",
		"-map", "["+audioLabel+"]",
		"-t", formatFFmpegSeconds(timeline.TotalDuration),
		"-r", strconv.Itoa(fps),
	)
	args = appendFFmpegVideoEncodingArgs(args)
	args = append(args,
		"-c:a", "aac",
		"-movflags", "+faststart",
		"-y", outputPath,
	)
	return args, ffmpegCompositionModeTranscode, nil
}

func ffmpegCompositionProbePaths(composition ffmpegComposition) []string {
	values := make([]string, 0, len(composition.Clips)*2+len(composition.AudioTracks))
	appendPath := func(value string) {
		if path := strings.TrimSpace(value); path != "" {
			values = append(values, path)
		}
	}
	for _, clip := range composition.Clips {
		appendPath(clip.VisualVideo)
		if strings.TrimSpace(clip.OriginalAudio) != "" {
			appendPath(clip.OriginalAudio)
		}
		for _, speech := range clip.SpeechTracks {
			appendPath(speech.Audio)
		}
	}
	for _, track := range composition.AudioTracks {
		appendPath(track.Audio)
	}
	return values
}

func localizeFFmpegCompositionMedia(
	resolver *ffmpegMediaResolver,
	composition ffmpegComposition,
) (ffmpegComposition, error) {
	composition.Clips = append([]ffmpegCompositionClip(nil), composition.Clips...)
	for clipIndex := range composition.Clips {
		clip := &composition.Clips[clipIndex]
		label := fmt.Sprintf("第 %d 个镜头", clipIndex+1)

		videoPath, err := resolver.Resolve(clip.VisualVideo)
		if err != nil {
			return ffmpegComposition{}, fmt.Errorf("读取%s画面失败: %w", label, err)
		}
		clip.VisualVideo = videoPath

		if strings.TrimSpace(clip.OriginalAudio) != "" {
			originalPath, resolveErr := resolver.Resolve(clip.OriginalAudio)
			if resolveErr != nil {
				return ffmpegComposition{}, fmt.Errorf("读取%s原声失败: %w", label, resolveErr)
			}
			clip.OriginalAudio = originalPath
		}

		clip.SpeechTracks = append([]ffmpegCompositionSpeech(nil), clip.SpeechTracks...)
		for speechIndex := range clip.SpeechTracks {
			track := &clip.SpeechTracks[speechIndex]
			if strings.TrimSpace(track.Audio) == "" {
				continue
			}
			audioPath, resolveErr := resolver.Resolve(track.Audio)
			if resolveErr != nil {
				return ffmpegComposition{}, fmt.Errorf(
					"读取%s第 %d 条语音失败: %w",
					label,
					speechIndex+1,
					resolveErr,
				)
			}
			track.Audio = audioPath
		}
	}
	composition.AudioTracks = append([]ffmpegCompositionGlobalAudio(nil), composition.AudioTracks...)
	for index := range composition.AudioTracks {
		track := &composition.AudioTracks[index]
		if strings.TrimSpace(track.Audio) == "" {
			continue
		}
		audioPath, err := resolver.Resolve(track.Audio)
		if err != nil {
			return ffmpegComposition{}, fmt.Errorf("读取第 %d 条全片声音失败: %w", index+1, err)
		}
		track.Audio = audioPath
	}
	return composition, nil
}

func ffmpegCompositionAutoResolution(clip ffmpegPreparedClip) (string, error) {
	width := clip.VisualProbe.Width - clip.VisualProbe.Width%2
	height := clip.VisualProbe.Height - clip.VisualProbe.Height%2
	if width < 2 || height < 2 {
		return "", fmt.Errorf("无法读取首个镜头的画面尺寸，请手动选择输出分辨率")
	}
	if width > ffmpegMaxDimension || height > ffmpegMaxDimension || width*height > ffmpegMaxPixels {
		return "", fmt.Errorf("首个镜头分辨率超过 4K 像素规模，请手动选择较低的输出分辨率")
	}
	return fmt.Sprintf("%dx%d", width, height), nil
}

func ffmpegCompositionAutoFPS(clip ffmpegPreparedClip) (int, error) {
	fps := int(math.Round(clip.VisualProbe.VideoFrameRate))
	if fps < 1 || fps > 120 {
		return 0, fmt.Errorf("无法读取首个镜头的帧率，请手动选择输出帧率")
	}
	return fps, nil
}

// Resolve sound bridges before room-tone synthesis so fallback sees the same
// effective transition as the audio graph.
func prepareFFmpegSpeechSafeBridge(ctx context.Context, previous, next *ffmpegPreparedClip, fps int) bool {
	tr := previous.Clip.TransitionToNext
	if previous.AmbientBed.enabled || next.AmbientBed.enabled || previous.SuppressOriginalVocals || next.SuppressOriginalVocals ||
		next.Clip.SourceStart != 0 || !previous.HasOriginalAudio || !next.HasOriginalAudio ||
		previous.OriginalAudioInputIndex != previous.VisualVideoInputIndex || next.OriginalAudioInputIndex != next.VisualVideoInputIndex ||
		previous.Clip.OriginalVolume <= 0 || next.Clip.OriginalVolume <= 0 {
		return false
	}
	isQuiet := func(clip *ffmpegPreparedClip, from, to float64) bool {
		intervals, err := detectFFmpegAudioSilenceWindow(ctx, "ffmpeg", clip.VisualVideoPath, "-38dB", to+0.1)
		return err == nil && reviewRangeSilent(intervals, from, to)
	}
	if tr.SoundLeadMS != 0 {
		lead := float64(tr.SoundLeadMS) / 1000
		if tr.SoundLeadMS < 100 || tr.SoundLeadMS > 900 || lead >= next.Duration || lead >= previous.Duration {
			return false
		}
		end := previous.Clip.SourceStart + previous.Duration
		return (!next.Clip.PreserveNativeSpeech || isQuiet(next, 0, lead)) &&
			(!previous.Clip.PreserveNativeSpeech || isQuiet(previous, end-lead, end))
	}
	if !tr.ReactionCut || !tr.CarryRoomTone || previous.VideoPadDuration != 0 || next.VideoPadDuration != 0 ||
		previous.Duration < 1 || next.Duration < 1 {
		return false
	}
	rate := previous.VisualProbe.VideoFrameRate
	if fps > 0 {
		rate = float64(fps)
	}
	end := previous.Clip.SourceStart + previous.Duration
	if rate < 12 {
		return false
	}
	head := math.Round(rate*0.25) / rate
	if previous.VisualProbe.AudioDuration < end+head-0.01 ||
		!isQuiet(previous, end, end+head) || !isQuiet(next, 0, head) {
		return false
	}
	// Carry the verified quiet tail across the picture cut without moving the
	// video endpoint that was already used to generate the incoming frame.
	next.ReactionHead = head
	return true
}

func prepareFFmpegCompositionClip(
	ctx context.Context,
	probeCache *ffmpegProbeCache,
	index int,
	clip ffmpegCompositionClip,
	inputIndex int,
) (ffmpegPreparedClip, []string, int, error) {
	label := fmt.Sprintf("第 %d 个镜头", index+1)
	videoPath, err := validateFFmpegMediaPath(clip.VisualVideo)
	if err != nil {
		return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("读取%s画面失败: %w", label, err)
	}
	probe, err := probeCache.Probe(ctx, videoPath)
	if err != nil {
		return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("读取%s画面信息失败: %w", label, err)
	}
	if !probe.HasVideo || probe.Duration <= 0 {
		return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("%s画面不是有效视频", label)
	}
	duration := clip.Duration
	videoPadDuration := 0.0
	if clip.SourceStart < 0 {
		return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("%s素材入点不能小于零", label)
	}
	if clip.SourceStart > 0 {
		videoDuration := probe.VideoDuration
		if videoDuration <= 0 {
			videoDuration = probe.Duration
		}
		if duration <= 0 || clip.SourceStart+duration > videoDuration+0.001 {
			return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("%s裁切范围超出实际素材时长 %.3f 秒", label, videoDuration)
		}
	} else if duration <= 0 {
		duration = probe.Duration
	} else if duration > probe.Duration {
		videoPadDuration = duration - probe.Duration
		maxPadDuration := math.Max(
			ffmpegCompositionVideoPadFloor,
			duration*ffmpegCompositionVideoPadRatio,
		)
		if videoPadDuration > maxPadDuration+clip.SpeechHold+0.01 {
			return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf(
				"%s画面只有 %.2f 秒，明显短于脚本要求的 %.2f 秒，请重新生成该镜头",
				label,
				probe.Duration,
				duration,
			)
		}
	}
	if clip.PreserveNativeSpeech && clip.SourceStart == 0 {
		speechEnd, err := ffmpegNativeSpeechEnd(ctx, "ffmpeg", videoPath, duration, probe)
		if err != nil {
			return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("%s：%w", label, err)
		}
		duration = speechEnd
	}
	if duration < 0.1 {
		return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("%s时长过短", label)
	}
	if err := validateFFmpegCompositionVolume(label+"原声", clip.OriginalVolume); err != nil {
		return ffmpegPreparedClip{}, nil, inputIndex, err
	}
	transitionType, ok := botprotocol.NormalizeVideoTransitionType(clip.TransitionToNext.Type)
	if !ok {
		return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("%s使用了不支持的转场", label)
	}
	clip.TransitionToNext.Type = transitionType

	prepared := ffmpegPreparedClip{
		Clip:                    clip,
		VisualVideoInputIndex:   inputIndex,
		OriginalAudioInputIndex: -1,
		Duration:                duration,
		VideoPadDuration:        videoPadDuration,
		VisualVideoPath:         videoPath,
		VisualProbe:             probe,
	}
	args := []string{"-i", videoPath}
	nextInputIndex := inputIndex + 1
	if strings.TrimSpace(clip.OriginalAudio) != "" {
		originalPath, resolveErr := validateFFmpegMediaPath(clip.OriginalAudio)
		if resolveErr != nil {
			return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("读取%s原声失败: %w", label, resolveErr)
		}
		if originalPath == videoPath {
			if probe.HasAudio {
				prepared.OriginalAudioInputIndex = inputIndex
				prepared.HasOriginalAudio = true
			}
		} else {
			originalProbe, probeErr := probeCache.Probe(ctx, originalPath)
			if probeErr != nil {
				return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("读取%s原声信息失败: %w", label, probeErr)
			}
			if !originalProbe.HasAudio {
				return ffmpegPreparedClip{}, nil, inputIndex, fmt.Errorf("%s原声来源不包含音频", label)
			}
			prepared.OriginalAudioInputIndex = nextInputIndex
			prepared.HasOriginalAudio = true
			nextInputIndex++
			args = append(args, "-i", originalPath)
		}
	}

	for speechIndex, track := range clip.SpeechTracks {
		preparedTrack, audioPath, prepareErr := prepareFFmpegCompositionSpeech(
			ctx,
			probeCache,
			label,
			speechIndex,
			track,
			duration,
			nextInputIndex,
		)
		if prepareErr != nil {
			return ffmpegPreparedClip{}, nil, inputIndex, prepareErr
		}
		prepared.SpeechTracks = append(prepared.SpeechTracks, preparedTrack)
		args = append(args, "-i", audioPath)
		nextInputIndex++
	}
	if err := validateFFmpegSpeechTimeline(label, prepared.SpeechTracks); err != nil {
		return ffmpegPreparedClip{}, nil, inputIndex, err
	}
	return prepared, args, nextInputIndex, nil
}

func prepareFFmpegCompositionSpeech(
	ctx context.Context,
	probeCache *ffmpegProbeCache,
	clipLabel string,
	index int,
	track ffmpegCompositionSpeech,
	clipDuration float64,
	inputIndex int,
) (ffmpegPreparedSpeech, string, error) {
	label := fmt.Sprintf("%s第 %d 条语音", clipLabel, index+1)
	if strings.TrimSpace(track.ID) == "" || strings.TrimSpace(track.Audio) == "" {
		return ffmpegPreparedSpeech{}, "", fmt.Errorf("%s配置不完整", label)
	}
	if track.StartTime < 0 || track.StartTime >= clipDuration {
		return ffmpegPreparedSpeech{}, "", fmt.Errorf("%s开始时间超出镜头范围", label)
	}
	if track.SourceStart < 0 {
		return ffmpegPreparedSpeech{}, "", fmt.Errorf("%s源起点不能小于 0", label)
	}
	fit, err := normalizeFFmpegCompositionAudioFit(track.Fit, "trim")
	if err != nil {
		return ffmpegPreparedSpeech{}, "", fmt.Errorf("%s%s", label, err.Error())
	}
	track.Fit = fit
	if err := validateFFmpegCompositionVolume(label, track.Volume); err != nil {
		return ffmpegPreparedSpeech{}, "", err
	}
	audioPath, err := validateFFmpegMediaPath(track.Audio)
	if err != nil {
		return ffmpegPreparedSpeech{}, "", fmt.Errorf("读取%s失败: %w", label, err)
	}
	probe, err := probeCache.Probe(ctx, audioPath)
	if err != nil {
		return ffmpegPreparedSpeech{}, "", fmt.Errorf("读取%s信息失败: %w", label, err)
	}
	if !probe.HasAudio || probe.Duration <= 0 {
		return ffmpegPreparedSpeech{}, "", fmt.Errorf("%s不是有效音频", label)
	}
	tempo := track.Tempo
	if tempo <= 0 {
		tempo = 1
	}
	effectiveProbeDuration := track.SourceStart + (probe.Duration-track.SourceStart)/tempo
	duration, err := ffmpegCompositionAudioWindow(
		label,
		effectiveProbeDuration,
		track.SourceStart,
		clipDuration,
		track.StartTime,
		track.Fit,
		false,
	)
	if err != nil {
		return ffmpegPreparedSpeech{}, "", err
	}
	sourceDuration := math.Min(probe.Duration-track.SourceStart, duration*tempo)
	return ffmpegPreparedSpeech{
		Track:          track,
		InputIndex:     inputIndex,
		Duration:       duration,
		SourceDuration: sourceDuration,
	}, audioPath, nil
}

func prepareFFmpegCompositionGlobalAudio(
	ctx context.Context,
	probeCache *ffmpegProbeCache,
	tracks []ffmpegCompositionGlobalAudio,
	totalDuration float64,
	inputIndex int,
) ([]ffmpegPreparedGlobalAudio, []string, int, error) {
	prepared := make([]ffmpegPreparedGlobalAudio, 0, len(tracks))
	args := make([]string, 0, len(tracks)*2)
	nextInputIndex := inputIndex
	usedIDs := map[string]bool{}
	for index, track := range tracks {
		label := fmt.Sprintf("第 %d 条全片声音", index+1)
		if strings.TrimSpace(track.ID) == "" || usedIDs[track.ID] || strings.TrimSpace(track.Audio) == "" {
			return nil, nil, inputIndex, fmt.Errorf("%s配置不完整", label)
		}
		usedIDs[track.ID] = true
		if track.StartTime < 0 || track.StartTime >= totalDuration {
			return nil, nil, inputIndex, fmt.Errorf("%s开始时间超出全片范围", label)
		}
		if track.EndTime < 0 || (track.EndTime > 0 && (track.EndTime <= track.StartTime || track.EndTime > totalDuration)) {
			return nil, nil, inputIndex, fmt.Errorf("%s结束时间超出全片范围", label)
		}
		if track.FadeIn < 0 || track.FadeIn > 10 {
			return nil, nil, inputIndex, fmt.Errorf("%s淡入时长必须在0到10秒之间", label)
		}
		if track.SourceStart < 0 {
			return nil, nil, inputIndex, fmt.Errorf("%s源起点不能小于 0", label)
		}
		track.Kind = strings.ToLower(strings.TrimSpace(track.Kind))
		if track.Kind != "music" && track.Kind != "narration" {
			return nil, nil, inputIndex, fmt.Errorf("%s类型无效", label)
		}
		fallbackFit := "strict"
		if track.Kind == "music" {
			fallbackFit = "trim"
		}
		fit, err := normalizeFFmpegCompositionAudioFit(track.Fit, fallbackFit)
		if err != nil {
			return nil, nil, inputIndex, fmt.Errorf("%s%s", label, err.Error())
		}
		track.Fit = fit
		if track.Loop && track.Kind != "music" {
			return nil, nil, inputIndex, fmt.Errorf("%s只有背景音乐可以循环", label)
		}
		if track.FadeOut < 0 || track.FadeOut > 10 {
			return nil, nil, inputIndex, fmt.Errorf("%s淡出时长必须在 0 到 10 秒之间", label)
		}
		if err := validateFFmpegCompositionVolume(label, track.Volume); err != nil {
			return nil, nil, inputIndex, err
		}
		audioPath, err := validateFFmpegMediaPath(track.Audio)
		if err != nil {
			return nil, nil, inputIndex, fmt.Errorf("读取%s失败: %w", label, err)
		}
		probe, err := probeCache.Probe(ctx, audioPath)
		if err != nil {
			return nil, nil, inputIndex, fmt.Errorf("读取%s信息失败: %w", label, err)
		}
		if !probe.HasAudio || probe.Duration <= 0 {
			return nil, nil, inputIndex, fmt.Errorf("%s不是有效音频", label)
		}
		windowEnd := totalDuration
		if track.EndTime > 0 {
			windowEnd = track.EndTime
		}
		tempo := track.Tempo
		if tempo <= 0 || track.Loop {
			tempo = 1
		}
		effectiveProbeDuration := track.SourceStart + (probe.Duration-track.SourceStart)/tempo
		duration, err := ffmpegCompositionAudioWindow(
			label,
			effectiveProbeDuration,
			track.SourceStart,
			windowEnd,
			track.StartTime,
			track.Fit,
			track.Loop,
		)
		if err != nil {
			return nil, nil, inputIndex, err
		}
		sourceDuration := duration
		if !track.Loop {
			sourceDuration = math.Min(probe.Duration-track.SourceStart, duration*tempo)
		}
		prepared = append(prepared, ffmpegPreparedGlobalAudio{
			Track:          track,
			InputIndex:     nextInputIndex,
			Duration:       duration,
			SourceDuration: sourceDuration,
		})
		if track.Loop {
			// 每段配乐已有明确窗口；无限读取会使多段循环 MP3 在输出结束后无法退出。
			loops := max(0, int(math.Ceil((track.SourceStart+duration)/probe.Duration))-1)
			if loops > 0 {
				args = append(args, "-stream_loop", strconv.Itoa(loops))
			}
		}
		args = append(args, "-i", audioPath)
		nextInputIndex++
	}
	return prepared, args, nextInputIndex, nil
}

func normalizeFFmpegCompositionAudioFit(value string, fallback string) (string, error) {
	fit := strings.ToLower(strings.TrimSpace(value))
	if fit == "" {
		return fallback, nil
	}
	if fit != "trim" && fit != "strict" {
		return "", fmt.Errorf("超长处理方式无效")
	}
	return fit, nil
}

func ffmpegCompositionAudioWindow(
	label string,
	sourceDuration float64,
	sourceStart float64,
	targetDuration float64,
	targetStart float64,
	fit string,
	loop bool,
) (float64, error) {
	availableDuration := targetDuration - targetStart
	if availableDuration <= 0.02 {
		return 0, fmt.Errorf("%s没有可用的播放时长", label)
	}
	if sourceStart >= sourceDuration-0.02 {
		return 0, fmt.Errorf("%s源起点超出音频范围", label)
	}
	if loop {
		return availableDuration, nil
	}
	sourceRemaining := sourceDuration - sourceStart
	if fit == "strict" && sourceRemaining > availableDuration+0.02 {
		return 0, fmt.Errorf(
			"%s剩余 %.2f 秒，超过可用的 %.2f 秒；请选择自动裁剪或调整起点",
			label,
			sourceRemaining,
			availableDuration,
		)
	}
	return math.Min(sourceRemaining, availableDuration), nil
}

func validateFFmpegSpeechTimeline(label string, tracks []ffmpegPreparedSpeech) error {
	intervals := make([]ffmpegSpeechInterval, 0, len(tracks))
	for _, track := range tracks {
		intervals = append(intervals, ffmpegSpeechInterval{
			ID:        track.Track.ID,
			StartTime: track.Track.StartTime,
			Duration:  track.Duration,
		})
	}
	return validateFFmpegSpeechIntervals(label, intervals)
}

func buildFFmpegCompositionTimeline(clips []ffmpegPreparedClip) (ffmpegCompositionTimeline, error) {
	if len(clips) == 0 {
		return ffmpegCompositionTimeline{}, fmt.Errorf("视频合成至少需要一个镜头")
	}
	timeline := ffmpegCompositionTimeline{
		TotalDuration:       clips[0].Duration,
		TransitionDurations: make([]float64, len(clips)),
	}
	for index := 1; index < len(clips); index++ {
		transitionDuration, err := normalizeFFmpegTransitionDuration(clips[index-1], clips[index])
		if err != nil {
			return ffmpegCompositionTimeline{}, err
		}
		timeline.TransitionDurations[index-1] = transitionDuration
		timeline.TotalDuration += clips[index].Duration - transitionDuration
	}
	return timeline, nil
}

func buildFFmpegCompositionFilters(
	workspace string,
	clips []ffmpegPreparedClip,
	resolution string,
	fps int,
	timeline ffmpegCompositionTimeline, settings ffmpegCompositionSettings,
) ([]string, string, string, error) {
	filters := make([]string, 0, len(clips)*4+8)
	for index, clip := range clips {
		visualFilter := ffmpegCompositionVideoNormalizeFilter(clip.VisualProbe, resolution, fps) + clip.ColorFilter
		switch settings.QualityPreset {
		case "broadcast":
			visualFilter += ",unsharp=5:5:0.70:3:3:0.32"
		case "":
		default:
			return nil, "", "", fmt.Errorf("不支持的 quality_preset %q", settings.QualityPreset)
		}
		switch clip.Clip.ColorGrade {
		case "", "none":
		case "cool":
			visualFilter += ",eq=saturation=0.78:contrast=1.04,colorbalance=bs=.06:rs=-.035"
		case "warm":
			visualFilter += ",colorbalance=rm=.045:bm=-.045,eq=saturation=1.08"
		case "culinary":
			visualFilter += ",eq=saturation=1.18:contrast=1.06,colorbalance=rm=.07:gm=.018:bm=-.045"
		case "cinema":
			visualFilter += ",eq=contrast=1.09:saturation=.88,colorbalance=bs=.035:rh=.035"
		default:
			return nil, "", "", fmt.Errorf("不支持的 color_grade %q", clip.Clip.ColorGrade)
		}
		if clip.Clip.FlashIn {
			visualFilter += ",fade=t=in:st=0:d=0.14:color=white"
		}
		videoPadFilter := ""
		if clip.VideoPadDuration > 0 {
			videoPadFilter = fmt.Sprintf(
				"tpad=stop_mode=clone:stop_duration=%s,",
				formatFFmpegSeconds(clip.VideoPadDuration),
			)
		}
		filters = append(filters, fmt.Sprintf(
			"[%d:v:0]%s%s,setpts=PTS-STARTPTS,%s[v%d]",
			clip.VisualVideoInputIndex,
			videoPadFilter,
			ffmpegVideoTrimFilter(clip.Clip.SourceStart, clip.Duration, clip.VisualProbe.VideoFrameRate),
			visualFilter,
			index,
		))
		filters = appendFFmpegCompositionClipAudioFilters(filters, clips, index)
	}

	filters, clipAudioLabels := applyFFmpegSameSceneAmbientCrossfades(filters, clips)

	videoLabel := "v0"
	audioLabel := clipAudioLabels[0]
	totalDuration := clips[0].Duration
	for index := 1; index < len(clips); index++ {
		previous := clips[index-1]
		transitionDuration := timeline.TransitionDurations[index-1]
		nextVideoLabel := fmt.Sprintf("vjoin%d", index)
		nextAudioLabel := fmt.Sprintf("ajoin%d", index)
		if transitionDuration <= 0 {
			filters = append(filters, fmt.Sprintf(
				"[%s][%s][v%d][%s]concat=n=2:v=1:a=1[%s][%s]",
				videoLabel,
				audioLabel,
				index,
				clipAudioLabels[index],
				nextVideoLabel,
				nextAudioLabel,
			))
			totalDuration += clips[index].Duration
		} else {
			xfadeType, ok := botprotocol.FFmpegVideoTransitionName(previous.Clip.TransitionToNext.Type)
			if !ok || xfadeType == "" {
				return nil, "", "", fmt.Errorf("镜头“%s”的转场配置无效", previous.Clip.Title)
			}
			filters = append(filters,
				fmt.Sprintf(
					"[%s][v%d]xfade=transition=%s:duration=%s:offset=%s[%s]",
					videoLabel,
					index,
					xfadeType,
					formatFFmpegSeconds(transitionDuration),
					formatFFmpegSeconds(totalDuration-transitionDuration),
					nextVideoLabel,
				),
				fmt.Sprintf(
					"[%s][%s]acrossfade=d=%s:c1=tri:c2=tri[%s]",
					audioLabel,
					clipAudioLabels[index],
					formatFFmpegSeconds(transitionDuration),
					nextAudioLabel,
				),
			)
			totalDuration += clips[index].Duration - transitionDuration
		}
		videoLabel = nextVideoLabel
		audioLabel = nextAudioLabel
	}
	if err := validateFFmpegCompositionSpeechTimeline(clips, timeline.TransitionDurations); err != nil {
		return nil, "", "", err
	}

	subtitlePath, err := writeFFmpegCompositionSubtitles(workspace, clips, timeline.TransitionDurations, resolution)
	if err != nil {
		return nil, "", "", err
	}
	if subtitlePath != "" {
		outputVideoLabel := "vsubtitle"
		filters = append(filters, fmt.Sprintf(
			"[%s]subtitles='%s':charenc=UTF-8[%s]",
			videoLabel,
			escapeFFmpegFilterPath(subtitlePath),
			outputVideoLabel,
		))
		videoLabel = outputVideoLabel
	}
	return filters, videoLabel, audioLabel, nil
}

func ffmpegCompositionVideoNormalizeFilter(
	probe ffmpegMediaProbe,
	resolution string,
	fps int,
) string {
	filters := make([]string, 0, 4)
	if resolution != fmt.Sprintf("%dx%d", probe.Width, probe.Height) {
		filters = append(filters, ffmpegScalePadFilter(resolution))
	}
	filters = append(filters, "setsar=1")
	if math.Abs(probe.VideoFrameRate-float64(fps)) > 0.001 {
		filters = append(filters, "fps="+strconv.Itoa(fps))
	}
	filters = append(filters, "settb=AVTB")
	if probe.VideoPixelFormat != "yuv420p" {
		filters = append(filters, "format=yuv420p")
	}
	return strings.Join(filters, ",")
}

func appendFFmpegCompositionClipAudioFilters(
	filters []string,
	clips []ffmpegPreparedClip,
	index int,
) []string {
	clip := clips[index]
	baseLabel := fmt.Sprintf("abase%d", index)
	finalLabel := fmt.Sprintf("a%d", index)
	if len(clip.SpeechTracks) == 0 {
		baseLabel = finalLabel
	}
	finalBaseLabel := baseLabel
	if clip.FadeHead || clip.FadeTail {
		baseLabel = fmt.Sprintf("abeforefade%d", index)
	}
	baseOutput := baseLabel
	if clip.RoomTone.duration > 0 || clip.TailRoomTone.duration > 0 {
		baseOutput = fmt.Sprintf("aoriginal%d", index)
	}
	clipOutput := baseOutput
	var lead float64
	if index+1 < len(clips) && clip.Clip.TransitionToNext.Type == botprotocol.VideoTransitionNone &&
		clip.HasOriginalAudio && clip.Clip.OriginalVolume > 0 && !clip.AmbientBed.enabled && !clip.SuppressOriginalVocals {
		next := clips[index+1]
		leadMS := clip.Clip.TransitionToNext.SoundLeadMS
		if leadMS >= 100 && leadMS <= 900 && clip.TailRoomTone.duration == 0 && next.RoomTone.duration == 0 && next.Clip.SourceStart == 0 &&
			!next.AmbientBed.enabled && !next.SuppressOriginalVocals &&
			next.HasOriginalAudio && next.Clip.OriginalVolume > 0 {
			lead = min(float64(leadMS)/1000, clip.Duration, next.Duration)
			clipOutput = fmt.Sprintf("aout%d", index)
		}
	}
	joinOutput := clipOutput
	if clip.ReactionHead > 0 {
		clipOutput = fmt.Sprintf("areactionbase%d", index)
	}
	if clip.AmbientBed.enabled {
		filters = appendFFmpegAmbientBedFilters(filters, clips, index, clipOutput)
	} else if clip.SuppressOriginalVocals && clip.OriginalAudioInputIndex >= 0 && clip.HasOriginalAudio {
		filters = append(filters, buildFFmpegVocalSuppressedBaseFilter(clip, clipOutput))
	} else {
		baseFilter := fmt.Sprintf(
			"anullsrc=channel_layout=stereo:sample_rate=48000,atrim=duration=%s,asetpts=PTS-STARTPTS,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[%s]",
			formatFFmpegSeconds(clip.Duration),
			clipOutput,
		)
		if clip.OriginalAudioInputIndex >= 0 && clip.HasOriginalAudio {
			gain := ""
			if clip.HeadAttenuationDB > 0 || clip.TailAttenuationDB > 0 {
				gain = fmt.Sprintf(",volume='pow(10,(-%f*max(0,1-t/%f)-%f*max(0,1-(%f-t)/%f))/20)':eval=frame", clip.HeadAttenuationDB, ambientEdgeSeconds, clip.TailAttenuationDB, clip.Duration, ambientEdgeSeconds)
			}
			baseFilter = fmt.Sprintf(
				"[%d:a:0]atrim=start=%s:duration=%s,asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=%s%s,apad,atrim=duration=%s[%s]",
				clip.OriginalAudioInputIndex,
				formatFFmpegSeconds(clip.Clip.SourceStart),
				formatFFmpegSeconds(clip.Duration),
				formatFFmpegVolume(clip.Clip.OriginalVolume),
				gain,
				formatFFmpegSeconds(clip.Duration),
				clipOutput,
			)
		}
		filters = append(filters, baseFilter)
	}
	if clip.ReactionHead > 0 {
		previous := clips[index-1]
		filters = append(filters,
			fmt.Sprintf("[%d:a:0]atrim=start=%s:duration=%s,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=N/SR/TB,volume=%s[atail%d]", previous.OriginalAudioInputIndex, formatFFmpegSeconds(previous.Clip.SourceStart+previous.Duration), formatFFmpegSeconds(clip.ReactionHead), formatFFmpegVolume(previous.Clip.OriginalVolume), index),
			fmt.Sprintf("[%s]atrim=start=%s,asetpts=N/SR/TB[aafter%d]", clipOutput, formatFFmpegSeconds(clip.ReactionHead-0.04), index),
			fmt.Sprintf("[atail%d][aafter%d]acrossfade=d=0.04[%s]", index, index, joinOutput))
		clipOutput = joinOutput
	}
	if lead > 0 {
		next := clips[index+1]
		leadDuration := formatFFmpegSeconds(lead)
		leadLabel := fmt.Sprintf("alead%d", index)
		filters = append(filters,
			fmt.Sprintf("[%d:a:0]atrim=duration=%s,aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,apad,atrim=duration=%s,areverse,asetpts=N/SR/TB,volume=%s[%s]",
				next.OriginalAudioInputIndex, leadDuration, leadDuration, formatFFmpegVolume(next.Clip.OriginalVolume), leadLabel),
			fmt.Sprintf("[%s][%s]acrossfade=d=%s:c1=tri:c2=tri[%s]", clipOutput, leadLabel, leadDuration, baseOutput),
		)
	}
	if clip.RoomTone.duration > 0 {
		output := baseLabel
		if clip.TailRoomTone.duration > 0 {
			output = fmt.Sprintf("awithhead%d", index)
		}
		filters = appendFFmpegCompositionRoomToneFilters(filters, clips[clip.RoomTone.sourceIndex], clip.RoomTone, fmt.Sprintf("head%d", index), baseOutput, output)
		baseOutput = output
	}
	if clip.TailRoomTone.duration > 0 {
		filters = appendFFmpegCompositionRoomToneFilters(filters, clips[clip.TailRoomTone.sourceIndex], clip.TailRoomTone, fmt.Sprintf("tail%d", index), baseOutput, baseLabel)
	}
	if clip.FadeHead || clip.FadeTail {
		var ramps []string
		if clip.FadeHead {
			ramps = append(ramps, "afade=t=in:d=0.008")
		}
		if clip.FadeTail {
			ramps = append(ramps, "afade=t=out:st="+formatFFmpegSeconds(clip.Duration-0.008)+":d=0.008")
		}
		filters = append(filters, "["+baseLabel+"]"+strings.Join(ramps, ",")+"["+finalBaseLabel+"]")
		baseLabel = finalBaseLabel
	}
	if len(clip.SpeechTracks) == 0 {
		return filters
	}
	if clip.HasOriginalAudio && clip.Clip.OriginalVolume > 0 {
		duckedLabel := fmt.Sprintf("aducked%d", index)
		filters = append(filters, buildFFmpegSpeechDuckingFilter(baseLabel, duckedLabel, clip.SpeechTracks))
		baseLabel = duckedLabel
	}
	mixInputs := []string{"[" + baseLabel + "]"}
	for speechIndex, speech := range clip.SpeechTracks {
		speechLabel := fmt.Sprintf("speech%d_%d", index, speechIndex)
		delayMS := int64(math.Round(speech.Track.StartTime * 1000))
		sourceDur := speech.SourceDuration
		if sourceDur <= 0 {
			sourceDur = speech.Duration
		}
		tempoFilter := ""
		if speech.Track.Tempo > 1.001 {
			tempoFilter = "atempo=" + strconv.FormatFloat(speech.Track.Tempo, 'f', 4, 64) + ","
		}
		if clip.BroadcastAudio && speech.Track.Kind == "narration" {
			tempoFilter += broadcastNarrationEQ + ","
		}
		filters = append(filters, fmt.Sprintf(
			"[%d:a:0]atrim=start=%s:duration=%s,asetpts=PTS-STARTPTS,%saresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=%s,adelay=%d|%d,apad,atrim=duration=%s[%s]",
			speech.InputIndex,
			formatFFmpegSeconds(speech.Track.SourceStart),
			formatFFmpegSeconds(sourceDur),
			tempoFilter,
			formatFFmpegVolume(speech.Track.Volume),
			delayMS,
			delayMS,
			formatFFmpegSeconds(clip.Duration),
			speechLabel,
		))
		mixInputs = append(mixInputs, "["+speechLabel+"]")
	}
	return append(filters, fmt.Sprintf(
		"%samix=inputs=%d:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.79:attack=5:release=60:level=false,atrim=duration=%s[%s]",
		strings.Join(mixInputs, ""),
		len(mixInputs),
		formatFFmpegSeconds(clip.Duration),
		finalLabel,
	))
}

func hasFFmpegOriginalAmbientBed(clips []ffmpegPreparedClip) bool {
	for _, clip := range clips {
		if clip.HasOriginalAudio && clip.Clip.OriginalVolume > 0 {
			return true
		}
	}
	return false
}

func clipHasAudibleStream(clip ffmpegPreparedClip) bool {
	return (clip.HasOriginalAudio && clip.Clip.OriginalVolume > 0) || len(clip.SpeechTracks) > 0
}

func shouldCrossfadeFFmpegSameSceneAmbient(composition ffmpegComposition, prev, next ffmpegPreparedClip) bool {
	if !composition.StoryboardVoiceTiming {
		return false
	}
	tr := prev.Clip.TransitionToNext
	if tr.Type != botprotocol.VideoTransitionNone || !tr.MatchColor || tr.SoundLeadMS != 0 || next.ReactionHead > 0 {
		return false
	}
	if prev.TailRoomTone.duration > 0 || next.RoomTone.duration > 0 {
		return false
	}
	if prev.Duration < 0.30 || next.Duration < 0.30 {
		return false
	}
	if !clipHasAudibleStream(prev) || !clipHasAudibleStream(next) {
		return false
	}
	if _, prevLast, ok := clipSpeechWindowBounds(prev); ok && prevLast > prev.Duration-0.08 {
		return false
	}
	if nextFirst, _, ok := clipSpeechWindowBounds(next); ok && nextFirst < 0.08 {
		return false
	}
	return true
}

// applyFFmpegSameSceneAmbientCrossfades blends a short (60ms) ambient tail from
// each same-scene preceding clip over the opening of the next clip while preserving
// exact per-clip durations so hard picture cuts stay frame-locked with zero A/V drift.
func applyFFmpegSameSceneAmbientCrossfades(filters []string, clips []ffmpegPreparedClip) ([]string, []string) {
	labels := make([]string, len(clips))
	for i := range clips {
		labels[i] = fmt.Sprintf("a%d", i)
	}
	for i := 1; i < len(clips); i++ {
		xfMS := clips[i].AmbientCrossfadeMS
		if xfMS <= 0 {
			continue
		}
		xf := float64(xfMS) / 1000.0
		prevDur := clips[i-1].Duration
		nextDur := clips[i].Duration
		if prevDur <= xf+0.02 || nextDur <= xf+0.02 {
			continue
		}
		keepPrev := fmt.Sprintf("axfkeep%d", i)
		tailSrc := fmt.Sprintf("axftailsrc%d", i)
		tailOut := fmt.Sprintf("axftail%d", i)
		headSrc := fmt.Sprintf("axfheadsrc%d", i)
		restSrc := fmt.Sprintf("axfrestsrc%d", i)
		headOut := fmt.Sprintf("axfhead%d", i)
		blendOut := fmt.Sprintf("axfblend%d", i)
		restOut := fmt.Sprintf("axfrest%d", i)
		nextOut := fmt.Sprintf("axfnext%d", i)
		xfStr := formatFFmpegSeconds(xf)
		tailStart := formatFFmpegSeconds(math.Max(0, prevDur-xf))
		nextDurStr := formatFFmpegSeconds(nextDur)
		filters = append(filters,
			fmt.Sprintf("[%s]asplit=2[%s][%s]", labels[i-1], keepPrev, tailSrc),
			fmt.Sprintf("[%s]atrim=start=%s:duration=%s,areverse,asetpts=PTS-STARTPTS,afade=t=out:st=0:d=%s:curve=tri[%s]", tailSrc, tailStart, xfStr, xfStr, tailOut),
			fmt.Sprintf("[%s]asplit=2[%s][%s]", labels[i], headSrc, restSrc),
			fmt.Sprintf("[%s]atrim=start=0:duration=%s,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=%s:curve=tri[%s]", headSrc, xfStr, xfStr, headOut),
			fmt.Sprintf("[%s][%s]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,atrim=duration=%s,asetpts=PTS-STARTPTS[%s]", tailOut, headOut, xfStr, blendOut),
			fmt.Sprintf("[%s]atrim=start=%s,asetpts=PTS-STARTPTS[%s]", restSrc, xfStr, restOut),
			fmt.Sprintf("[%s][%s]concat=n=2:v=0:a=1,atrim=duration=%s,asetpts=PTS-STARTPTS[%s]", blendOut, restOut, nextDurStr, nextOut),
		)
		labels[i-1] = keepPrev
		labels[i] = nextOut
	}
	return filters, labels
}

// buildFFmpegSpeechDuckingFilter keeps continuous ambient/background sound from the video clip
// while smoothly ducking it during separate dubbing windows so any residual vocal leakage
// cannot ghost over the dedicated speech track.
func buildFFmpegSpeechDuckingFilter(inputLabel, outputLabel string, tracks []ffmpegPreparedSpeech) string {
	windows := make([]ffmpegSpeechInterval, 0, len(tracks))
	for _, speech := range tracks {
		windows = append(windows, ffmpegSpeechInterval{
			StartTime: speech.Track.StartTime,
			Duration:  speech.Duration,
		})
	}
	return buildFFmpegSpeechWindowsDuckingFilter(inputLabel, outputLabel, windows)
}

func buildFFmpegSpeechWindowsDuckingFilter(inputLabel, outputLabel string, windows []ffmpegSpeechInterval) string {
	const (
		attackSec  = 0.08
		releaseSec = 0.12
		duckDepth  = 0.75 // 1.0 outside speech -> 0.25 (-12 dB) during speech
	)
	envelopes := make([]string, 0, len(windows))
	for _, window := range windows {
		start := math.Max(0, window.StartTime)
		end := start + math.Max(0.05, window.Duration)
		var leadExpr string
		if rampStart := start - attackSec; rampStart < 0 {
			leadExpr = fmt.Sprintf("(t+%s)/%s", formatFFmpegSeconds(-rampStart), formatFFmpegSeconds(attackSec))
		} else {
			leadExpr = fmt.Sprintf("(t-%s)/%s", formatFFmpegSeconds(rampStart), formatFFmpegSeconds(attackSec))
		}
		envelopes = append(envelopes, fmt.Sprintf(
			"min(1,max(0,min(%s,(%s-t)/%s)))",
			leadExpr,
			formatFFmpegSeconds(end+releaseSec),
			formatFFmpegSeconds(releaseSec),
		))
	}
	expr := fmt.Sprintf("1-%s*min(1,%s)", formatFFmpegVolume(duckDepth), strings.Join(envelopes, "+"))
	return fmt.Sprintf("[%s]volume='%s':eval=frame[%s]", inputLabel, expr, outputLabel)
}

const broadcastNarrationEQ = "highpass=f=80,volume=1.25,alimiter=limit=0.79:attack=5:release=60:level=false"

func appendFFmpegCompositionGlobalAudioFilters(
	filters []string,
	baseAudioLabel string,
	tracks []ffmpegPreparedGlobalAudio,
	totalDuration float64,
	hasOriginalBed, broadcast bool,
) ([]string, string) {
	if len(tracks) == 0 {
		return filters, baseAudioLabel
	}
	if hasOriginalBed {
		var narrationWindows []ffmpegSpeechInterval
		for _, prepared := range tracks {
			if prepared.Track.Kind == "narration" && prepared.Track.Volume > 0 {
				narrationWindows = append(narrationWindows, ffmpegSpeechInterval{
					StartTime: prepared.Track.StartTime,
					Duration:  prepared.Duration,
				})
			}
		}
		if len(narrationWindows) > 0 {
			duckedBase := "audio_narration_ducked"
			filters = append(filters, buildFFmpegSpeechWindowsDuckingFilter(baseAudioLabel, duckedBase, narrationWindows))
			baseAudioLabel = duckedBase
		}
	}
	duckCount := 0
	for _, prepared := range tracks {
		if prepared.Track.Duck && prepared.Track.Kind == "music" {
			duckCount++
		}
	}
	var narration []string
	if broadcast && duckCount > 0 {
		for i, t := range tracks {
			if t.Track.Kind == "narration" {
				narration = append(narration, fmt.Sprintf("[global_audio%d]", i))
			}
		}
	}
	if duckCount > 0 {
		key := baseAudioLabel
		mix := "audio_base_mix"
		if len(narration) > 0 {
			key = "narration_key"
			mix = "narration_mix"
			filters = append(filters, fmt.Sprintf("%samix=inputs=%d:normalize=0[%s]", strings.Join(narration, ""), len(narration), key))
		} else {
			baseAudioLabel = mix
		}
		labels := "[" + mix + "]"
		for index := 0; index < duckCount; index++ {
			labels += fmt.Sprintf("[audio_duck%d]", index)
		}
		filters = append(filters, fmt.Sprintf("[%s]asplit=%d%s", key, duckCount+1, labels))
	}
	duckIndex := 0
	mixInputs := []string{"[" + baseAudioLabel + "]"}
	if len(narration) > 0 {
		mixInputs = append(mixInputs, "[narration_mix]")
	}
	for index, prepared := range tracks {
		track := prepared.Track
		trackLabel := fmt.Sprintf("global_audio%d", index)
		delayMS := int64(math.Round(track.StartTime * 1000))
		sourceDur := prepared.SourceDuration
		if sourceDur <= 0 || track.Loop {
			sourceDur = prepared.Duration
		}
		audioFilters := []string{
			fmt.Sprintf(
				"atrim=start=%s:duration=%s",
				formatFFmpegSeconds(track.SourceStart),
				formatFFmpegSeconds(sourceDur),
			),
			"asetpts=PTS-STARTPTS",
		}
		if !track.Loop && track.Tempo > 1.001 {
			audioFilters = append(audioFilters, "atempo="+strconv.FormatFloat(track.Tempo, 'f', 4, 64))
		}
		if broadcast && track.Kind == "narration" {
			audioFilters = append(audioFilters, broadcastNarrationEQ)
		}
		audioFilters = append(audioFilters,
			"aresample=48000",
			"aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo",
			"volume="+formatFFmpegVolume(track.Volume),
		)
		fadeDuration := math.Min(track.FadeOut, prepared.Duration)
		fades := track.Kind == "music" || track.Kind == "ambience_lead"
		if fadeIn := math.Min(track.FadeIn, prepared.Duration); fades && fadeIn > 0.02 {
			audioFilters = append(audioFilters, "afade=t=in:st=0:d="+formatFFmpegSeconds(fadeIn))
		}
		if fades && fadeDuration > 0.02 {
			audioFilters = append(audioFilters, fmt.Sprintf(
				"afade=t=out:st=%s:d=%s",
				formatFFmpegSeconds(prepared.Duration-fadeDuration),
				formatFFmpegSeconds(fadeDuration),
			))
		}
		audioFilters = append(audioFilters,
			fmt.Sprintf("adelay=%d|%d", delayMS, delayMS),
			"apad",
			"atrim=duration="+formatFFmpegSeconds(totalDuration),
		)
		filters = append(filters, fmt.Sprintf(
			"[%d:a:0]%s[%s]",
			prepared.InputIndex,
			strings.Join(audioFilters, ","),
			trackLabel,
		))
		if track.Duck && track.Kind == "music" {
			ratio := "8"
			if broadcast {
				ratio = "3.2"
			}
			ducked := trackLabel + "_ducked"
			filters = append(filters, fmt.Sprintf("[%s][audio_duck%d]sidechaincompress=threshold=0.02:ratio=%s:attack=15:release=250[%s]", trackLabel, duckIndex, ratio, ducked))
			duckIndex++
			trackLabel = ducked
		}
		if len(narration) == 0 || track.Kind != "narration" {
			mixInputs = append(mixInputs, "["+trackLabel+"]")
		}
	}
	outputLabel := "audio_final"
	filters = append(filters, fmt.Sprintf(
		"%samix=inputs=%d:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.79:attack=5:release=60:level=false,atrim=duration=%s[%s]",
		strings.Join(mixInputs, ""),
		len(mixInputs),
		formatFFmpegSeconds(totalDuration),
		outputLabel,
	))
	return filters, outputLabel
}

func validateFFmpegCompositionSpeechTimeline(
	clips []ffmpegPreparedClip,
	transitionDurations []float64,
) error {
	intervals := make([]ffmpegSpeechInterval, 0)
	clipStart := 0.0
	for index, clip := range clips {
		for _, speech := range clip.SpeechTracks {
			intervals = append(intervals, ffmpegSpeechInterval{
				ID:        clip.Clip.ID + ":" + speech.Track.ID,
				StartTime: clipStart + speech.Track.StartTime,
				Duration:  speech.Duration,
			})
		}
		clipStart += clip.Duration
		if index < len(transitionDurations) {
			clipStart -= transitionDurations[index]
		}
	}
	return validateFFmpegSpeechIntervals("整部视频", intervals)
}

func normalizeFFmpegTransitionDuration(previous ffmpegPreparedClip, next ffmpegPreparedClip) (float64, error) {
	transition := previous.Clip.TransitionToNext
	if transition.Type == botprotocol.VideoTransitionNone {
		return 0, nil
	}
	duration := float64(transition.DurationMS) / 1000
	if duration < 0.1 || duration > 5 {
		return 0, fmt.Errorf("镜头“%s”的转场时长必须在 0.1 到 5 秒之间", previous.Clip.Title)
	}
	maxDuration := math.Min(previous.Duration, next.Duration) - 0.05
	if maxDuration < 0.1 || duration > maxDuration {
		return 0, fmt.Errorf("镜头“%s”的转场时长不能超过相邻镜头时长", previous.Clip.Title)
	}
	return duration, nil
}

// prepareFFmpegDialogueADR runs clause-level Whisper + RMS acoustic ADR alignment
// for dialogue clips whose video carries an audio-driven mouth-open guide track.
// Original video audio is muted (OriginalVolume = 0) and replaced cleanly with the
// aligned Mandarin TTS track, while speech-bound subtitles adopt exact clause timestamps.
func prepareFFmpegDialogueADR(
	ctx context.Context,
	workspace string,
	probeCache *ffmpegProbeCache,
	composition *ffmpegComposition,
) error {
	if workspace == "" || composition == nil {
		return nil
	}
	adrDir := filepath.Join(workspace, "adr")
	for clipIdx := range composition.Clips {
		clip := &composition.Clips[clipIdx]
		if strings.TrimSpace(clip.VisualVideo) == "" {
			continue
		}
		outgoing := clip.TransitionToNext
		preserveWindow := clip.PreserveNativeSpeech || outgoing.SeamlessContinuation || outgoing.ReactionCut || outgoing.SoundLeadMS > 0
		if clipIdx > 0 {
			incoming := composition.Clips[clipIdx-1].TransitionToNext
			preserveWindow = preserveWindow || incoming.SeamlessContinuation || incoming.ReactionCut || incoming.SoundLeadMS > 0
		}
		if !clip.ADRAlign || len(clip.SpeechTracks) == 0 {
			if clip.OriginalVolume > 0 && len(clip.SpeechTracks) == 0 && len(clip.SubtitleTracks) > 0 {
				if err := prepareFFmpegNativeAudioSubtitles(ctx, adrDir, probeCache, clip, clipIdx, preserveWindow); err != nil {
					return err
				}
			}
			continue
		}
		probe, err := probeCache.Probe(ctx, clip.VisualVideo)
		if err != nil {
			return err
		}
		if !probe.HasAudio {
			continue
		}
		clipDur := clip.Duration
		// For uncropped ADR dialogue clips, analyze the full actual video duration so
		// audio-driven shots that expanded beyond the initial LLM estimate are never cut off;
		// auto-trim below then trims dead leading/trailing silence back to the spoken window.
		if !preserveWindow && clip.SourceStart == 0 && probe.VideoDuration > 0 {
			clipDur = probe.VideoDuration
		} else if clipDur <= 0 {
			clipDur = probe.VideoDuration
			if clipDur <= 0 {
				clipDur = probe.Duration
			}
		}
		if probe.VideoDuration > 0 && clipDur > probe.VideoDuration {
			clipDur = probe.VideoDuration
		}
		if clipDur <= 0.1 {
			continue
		}
		updatedSubs := make([]ffmpegCompositionSubtitle, 0, len(clip.SubtitleTracks))
		clauseMap := map[string][]ADRClause{}
		for trackIdx := range clip.SpeechTracks {
			track := &clip.SpeechTracks[trackIdx]
			if strings.TrimSpace(track.Audio) == "" || strings.EqualFold(track.Kind, "narration") {
				continue
			}
			adrRes, adrErr := AlignDialogueClipADR(
				ctx,
				clip.VisualVideo,
				track.Audio,
				clip.SourceStart,
				clipDur,
				track.Text,
				track.PreNormalized,
				adrDir,
				fmt.Sprintf("clip_%02d_sp_%02d", clipIdx+1, trackIdx+1),
			)
			if adrErr != nil {
				return fmt.Errorf("镜头“%s”自动 ADR 对口型失败: %w", clip.Title, adrErr)
			}
			track.Audio = adrRes.OutputWAV
			track.StartTime = 0
			track.SourceStart = 0
			track.Fit = "trim"
			track.Tempo = 1
			clip.OriginalVolume = 0
			// Preserve full original shot performance (including opening action and SFX
			// before the actor starts speaking) instead of cropping leading intervals.
			if clip.SourceStart == 0 && clipDur > clip.Duration {
				clip.Duration = clipDur
			}
			shiftedClauses := make([]ADRClause, 0, len(adrRes.Clauses))
			for _, c := range adrRes.Clauses {
				start := math.Max(0, math.Round(c.ADRStart*1000)/1000)
				end := math.Min(clip.Duration, math.Round(c.ADREnd*1000)/1000)
				if start >= clip.Duration-0.06 {
					if len(shiftedClauses) > 0 {
						shiftedClauses[len(shiftedClauses)-1].ADREnd = clip.Duration
						continue
					}
					start = math.Max(0, clip.Duration-0.20)
				}
				if end <= start+0.05 {
					end = math.Min(clip.Duration, start+0.20)
				}
				if end > start {
					c.ADRStart = start
					c.ADREnd = end
					shiftedClauses = append(shiftedClauses, c)
				}
			}
			if len(shiftedClauses) > 0 {
				first := shiftedClauses[0].ADRStart
				last := shiftedClauses[len(shiftedClauses)-1].ADREnd
				if !clip.HasADRSpeechWindow {
					clip.HasADRSpeechWindow = true
					clip.ADRFirstSpeechStart = first
					clip.ADRLastSpeechEnd = last
				} else {
					if first < clip.ADRFirstSpeechStart {
						clip.ADRFirstSpeechStart = first
					}
					if last > clip.ADRLastSpeechEnd {
						clip.ADRLastSpeechEnd = last
					}
				}
			}
			clauseMap[track.ID] = shiftedClauses
			if _, err := probeCache.Probe(ctx, adrRes.OutputWAV); err != nil {
				return err
			}
		}
		if len(clauseMap) == 0 {
			continue
		}
		for _, sub := range clip.SubtitleTracks {
			clauses, ok := clauseMap[strings.TrimSpace(sub.SpeechID)]
			if !ok || len(clauses) == 0 {
				updatedSubs = append(updatedSubs, sub)
				continue
			}
			mapped := MapSubtitleTextToADRClauses(sub.Text, clauses)
			for idx, item := range mapped {
				item.ID = fmt.Sprintf("%s_c%d", sub.ID, idx+1)
				item.SpeechID = ""
				updatedSubs = append(updatedSubs, item)
			}
		}
		clip.SubtitleTracks = updatedSubs
	}
	return nil
}

// prepareFFmpegNativeAudioSubtitles aligns speech subtitles to a video model's native
// dialogue audio via internal ai-whisper and trims dead leading/trailing silence on
// uncropped shots so native-audio films get the same crisp pacing and clause subtitles as ADR.
func prepareFFmpegNativeAudioSubtitles(
	ctx context.Context,
	workDir string,
	probeCache *ffmpegProbeCache,
	clip *ffmpegCompositionClip,
	clipIdx int,
	preserveWindow bool,
) error {
	probe, err := probeCache.Probe(ctx, clip.VisualVideo)
	if err != nil {
		return err
	}
	if !probe.HasAudio {
		return nil
	}
	var speechSubs []int
	var hintParts []string
	for idx, sub := range clip.SubtitleTracks {
		if strings.TrimSpace(sub.SpeechID) != "" {
			continue
		}
		if sub.Source == "" || strings.EqualFold(sub.Source, "speech") {
			if text := strings.TrimSpace(sub.Text); text != "" {
				speechSubs = append(speechSubs, idx)
				hintParts = append(hintParts, text)
			}
		}
	}
	if len(speechSubs) == 0 {
		return nil
	}
	clipDur := clip.Duration
	if clip.SourceStart == 0 && clip.PreserveNativeSpeech {
		clipDur, err = ffmpegNativeSpeechEnd(ctx, "ffmpeg", clip.VisualVideo, clipDur, probe)
		if err != nil {
			return err
		}
	}
	if clip.SourceStart == 0 && probe.VideoDuration > 0 && !preserveWindow {
		clipDur = probe.VideoDuration
	} else if clipDur <= 0 {
		clipDur = probe.VideoDuration
		if clipDur <= 0 {
			clipDur = probe.Duration
		}
	}
	if probe.VideoDuration > 0 && clipDur > probe.VideoDuration {
		clipDur = probe.VideoDuration
	}
	if clipDur <= 0.1 {
		return nil
	}
	if err := os.MkdirAll(workDir, 0755); err != nil {
		return err
	}
	wavPath := filepath.Join(workDir, fmt.Sprintf("native_clip_%02d.wav", clipIdx+1))
	extractArgs := []string{"-y", "-v", "error"}
	if clip.SourceStart > 0 {
		extractArgs = append(extractArgs, "-ss", formatFFmpegSeconds(clip.SourceStart))
	}
	extractArgs = append(extractArgs,
		"-i", clip.VisualVideo,
		"-t", formatFFmpegSeconds(clipDur),
		"-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le",
		wavPath,
	)
	if err := runADRFFmpeg(ctx, extractArgs...); err != nil {
		return nil
	}
	tr, err := TranscribeWithWhisper(ctx, wavPath, "zh", strings.Join(hintParts, " "))
	if err != nil {
		return nil
	}
	rawClauses := nativeWhisperClauses(tr, clipDur)
	// Measure actual acoustic speech end so an early-stopping Whisper pass can never
	// truncate a native-audio actor mid-sentence.
	acousticEnd := 0.0
	if _, env, envErr := adrSpeechEnvelope(ctx, wavPath, adrEnvelopeStepMS); envErr == nil && len(env) > 0 {
		peakDB := -90.0
		for _, f := range env {
			if f.DB > peakDB {
				peakDB = f.DB
			}
		}
		threshDB := math.Max(-36.0, peakDB-20.0)
		for _, f := range env {
			if f.DB >= threshDB && f.Time > acousticEnd {
				acousticEnd = f.Time
			}
		}
	}
	whisperEnd := 0.0
	if len(rawClauses) > 0 {
		whisperEnd = rawClauses[len(rawClauses)-1].ADREnd
	}
	// If Whisper with prompt hint stopped significantly before the real acoustic speech end,
	// retry without prompt hint and keep whichever transcript covers more of the speech.
	if acousticEnd > whisperEnd+0.8 {
		if tr2, err2 := TranscribeWithWhisper(ctx, wavPath, "zh", ""); err2 == nil {
			if clauses2 := nativeWhisperClauses(tr2, clipDur); len(clauses2) > 0 {
				if clauses2[len(clauses2)-1].ADREnd > whisperEnd+0.3 {
					rawClauses = clauses2
					whisperEnd = clauses2[len(clauses2)-1].ADREnd
				}
			}
		}
	}
	if len(rawClauses) == 0 {
		if !preserveWindow && clip.SourceStart == 0 && clipDur > clip.Duration {
			clip.Duration = clipDur
		}
		return nil
	}
	leadTrim := 0.0
	if clip.SourceStart == 0 && !preserveWindow {
		firstStart := rawClauses[0].ADRStart
		if firstStart > 0.55 {
			leadTrim = math.Round((firstStart-0.30)*1000) / 1000
		}
		if clipDur-leadTrim >= 0.8 {
			clip.SourceStart = leadTrim
			clip.Duration = math.Round((clipDur-leadTrim)*1000) / 1000
		} else {
			leadTrim = 0
			if clipDur > clip.Duration {
				clip.Duration = clipDur
			}
		}
	}
	subtitleDuration := clip.Duration
	if clip.PreserveNativeSpeech && clip.SourceStart == 0 {
		// Caption alignment can use the verified extension without changing
		// the planned duration that composition still has to validate.
		subtitleDuration = clipDur
	}
	shifted := make([]ADRClause, 0, len(rawClauses))
	for _, c := range rawClauses {
		start := math.Max(0, math.Round((c.ADRStart-leadTrim)*1000)/1000)
		end := math.Min(subtitleDuration, math.Round((c.ADREnd-leadTrim)*1000)/1000)
		if start >= subtitleDuration-0.06 {
			if len(shifted) > 0 {
				shifted[len(shifted)-1].ADREnd = subtitleDuration
				continue
			}
			start = math.Max(0, subtitleDuration-0.20)
		}
		if end <= start+0.05 {
			end = math.Min(subtitleDuration, start+0.20)
		}
		if end > start {
			c.ADRStart = start
			c.ADREnd = end
			shifted = append(shifted, c)
		}
	}
	if len(shifted) == 0 {
		return nil
	}
	speechSet := map[int]bool{}
	for _, idx := range speechSubs {
		speechSet[idx] = true
	}
	updatedSubs := make([]ffmpegCompositionSubtitle, 0, len(clip.SubtitleTracks)+len(shifted))
	for idx, sub := range clip.SubtitleTracks {
		if !speechSet[idx] {
			if leadTrim > 0 {
				sub.StartTime = math.Max(0, sub.StartTime-leadTrim)
				sub.EndTime = math.Min(clip.Duration, math.Max(sub.StartTime+0.1, sub.EndTime-leadTrim))
			}
			updatedSubs = append(updatedSubs, sub)
			continue
		}
		mapped := MapSubtitleTextToADRClauses(sub.Text, shifted)
		for cIdx, item := range mapped {
			item.ID = fmt.Sprintf("%s_n%d", sub.ID, cIdx+1)
			item.SpeechID = ""
			updatedSubs = append(updatedSubs, item)
		}
	}
	clip.SubtitleTracks = updatedSubs
	return nil
}

func nativeWhisperClauses(tr WhisperTranscript, clipDur float64) []ADRClause {
	var clauses []ADRClause
	if len(tr.Words) > 0 {
		var curStart, curEnd float64
		var buf strings.Builder
		flush := func() {
			text := strings.TrimSpace(buf.String())
			if text == "" || curEnd <= curStart {
				buf.Reset()
				return
			}
			clauses = append(clauses, ADRClause{
				Index:       len(clauses) + 1,
				ADRStart:    math.Max(0, curStart),
				ADREnd:      math.Min(clipDur, curEnd),
				WhisperMuse: text,
			})
			buf.Reset()
		}
		for _, w := range tr.Words {
			token := strings.TrimSpace(w.Word)
			if token == "" {
				continue
			}
			if buf.Len() == 0 {
				curStart = w.Start
				curEnd = w.End
				buf.WriteString(token)
			} else if w.Start-curEnd >= 0.32 {
				flush()
				curStart = w.Start
				curEnd = w.End
				buf.WriteString(token)
			} else {
				curEnd = math.Max(curEnd, w.End)
				buf.WriteString(token)
			}
			if strings.ContainsAny(token, "。！？，；,.!?;") && curEnd-curStart >= 0.45 {
				flush()
			}
		}
		flush()
	}
	if len(clauses) == 0 {
		for _, seg := range tr.Segments {
			text := strings.TrimSpace(seg.Text)
			if text == "" || seg.End <= seg.Start {
				continue
			}
			clauses = append(clauses, ADRClause{
				Index:       len(clauses) + 1,
				ADRStart:    math.Max(0, seg.Start),
				ADREnd:      math.Min(clipDur, seg.End),
				WhisperMuse: text,
			})
		}
	}
	return clauses
}

func writeFFmpegCompositionSubtitles(
	workspace string,
	clips []ffmpegPreparedClip,
	transitionDurations []float64,
	resolution string,
) (string, error) {
	playResX, playResY := parseFFmpegResolutionDims(resolution)
	vertical := playResY > playResX
	fontSize := int(math.Round(float64(playResY) * 0.044))
	marginV := int(math.Round(float64(playResY) * 0.065))
	maxLineChars := 24
	if vertical {
		fontSize = int(math.Round(float64(playResY) * 0.036))
		marginV = int(math.Round(float64(playResY) * 0.16))
		maxLineChars = 16
	}
	if fontSize < 22 {
		fontSize = 22
	}
	marginH := max(28, int(math.Round(float64(playResX)*0.075)))

	var content strings.Builder
	content.WriteString("[Script Info]\n")
	content.WriteString("ScriptType: v4.00+\n")
	content.WriteString(fmt.Sprintf("PlayResX: %d\n", playResX))
	content.WriteString(fmt.Sprintf("PlayResY: %d\n", playResY))
	content.WriteString("WrapStyle: 2\n")
	content.WriteString("ScaledBorderAndShadow: yes\n\n")
	content.WriteString("[V4+ Styles]\n")
	content.WriteString("Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n")
	content.WriteString(fmt.Sprintf(
		"Style: Drama,Noto Sans CJK SC,%d,&H00D6E4EA,&H000000FF,&H000B0E12,&H78000000,-1,0,0,0,100,100,1.2,0,1,2.6,2.0,2,%d,%d,%d,1\n\n",
		fontSize, marginH, marginH, marginV,
	))
	content.WriteString("[Events]\n")
	content.WriteString("Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")

	sequence := 0
	start := 0.0
	for index, clip := range clips {
		orderedSubtitles := append([]ffmpegCompositionSubtitle(nil), clip.Clip.SubtitleTracks...)
		sort.SliceStable(orderedSubtitles, func(left, right int) bool {
			return orderedSubtitles[left].StartTime < orderedSubtitles[right].StartTime
		})
		for _, subtitle := range orderedSubtitles {
			text := strings.TrimSpace(strings.ReplaceAll(subtitle.Text, "\r", ""))
			if text == "" {
				return "", fmt.Errorf("镜头“%s”的字幕文本不能为空", clip.Clip.Title)
			}
			startTime := subtitle.StartTime
			endTime := subtitle.EndTime
			if strings.TrimSpace(subtitle.SpeechID) != "" {
				matched := false
				for _, speech := range clip.SpeechTracks {
					if speech.Track.ID != subtitle.SpeechID {
						continue
					}
					startTime = speech.Track.StartTime
					endTime = startTime + speech.Duration
					matched = true
					break
				}
				if !matched {
					return "", fmt.Errorf("镜头“%s”的字幕未找到对应语音 %s", clip.Clip.Title, subtitle.SpeechID)
				}
			}
			if startTime < 0 || endTime <= startTime || endTime > clip.Duration+0.02 {
				return "", fmt.Errorf("镜头“%s”的字幕时间范围无效", clip.Clip.Title)
			}
			// Only speech captions follow the incoming audio head.
			if subtitle.Source == "speech" || subtitle.Source == "" {
				startTime = max(startTime, clip.ReactionHead)
			}
			if startTime >= endTime {
				continue
			}
			sequence++
			writeFFmpegASSEntry(
				&content,
				start+startTime,
				start+endTime,
				wrapFFmpegASSText(text, maxLineChars),
			)
		}
		start += clip.Duration
		if index < len(transitionDurations) {
			start -= transitionDurations[index]
		}
	}
	if sequence == 0 {
		return "", nil
	}
	path := filepath.Join(workspace, "composition.ass")
	if err := os.WriteFile(path, []byte(content.String()), 0600); err != nil {
		return "", fmt.Errorf("写入合成字幕失败: %w", err)
	}
	return path, nil
}

func parseFFmpegResolutionDims(resolution string) (int, int) {
	parts := strings.Split(strings.ToLower(strings.TrimSpace(resolution)), "x")
	if len(parts) == 2 {
		w, errW := strconv.Atoi(parts[0])
		h, errH := strconv.Atoi(parts[1])
		if errW == nil && errH == nil && w > 0 && h > 0 {
			return w, h
		}
	}
	return 1280, 720
}

func wrapFFmpegASSText(text string, maxChars int) string {
	lines := strings.Split(text, "\n")
	var wrapped []string
	for _, line := range lines {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		runes := []rune(line)
		if len(runes) <= maxChars || maxChars < 6 {
			wrapped = append(wrapped, escapeFFmpegASSText(line))
			continue
		}
		// Split cleanly near midpoint on Chinese punctuation if possible.
		mid := len(runes) / 2
		splitAt := -1
		bestDist := len(runes)
		for i := 3; i < len(runes)-2; i++ {
			switch runes[i] {
			case '，', '、', '；', '。', '！', '？', ',', ';', ' ':
				d := int(math.Abs(float64(i - mid)))
				if d < bestDist {
					bestDist = d
					splitAt = i + 1
				}
			}
		}
		if splitAt <= 0 {
			splitAt = mid
		}
		left := strings.TrimSpace(string(runes[:splitAt]))
		right := strings.TrimSpace(string(runes[splitAt:]))
		if left != "" {
			wrapped = append(wrapped, escapeFFmpegASSText(left))
		}
		if right != "" {
			wrapped = append(wrapped, escapeFFmpegASSText(right))
		}
	}
	return strings.Join(wrapped, `\N`)
}

func escapeFFmpegASSText(text string) string {
	replacer := strings.NewReplacer(`\`, `\\`, `{`, `\{`, `}`, `\}`)
	return replacer.Replace(text)
}

func writeFFmpegASSEntry(
	content *strings.Builder,
	start float64,
	end float64,
	text string,
) {
	content.WriteString("Dialogue: 0,")
	content.WriteString(formatFFmpegASSTime(start))
	content.WriteByte(',')
	content.WriteString(formatFFmpegASSTime(end))
	content.WriteString(",Drama,,0,0,0,,")
	content.WriteString(text)
	content.WriteByte('\n')
}

func formatFFmpegASSTime(value float64) string {
	if value < 0 {
		value = 0
	}
	centis := int64(math.Round(value * 100))
	hours := centis / 360_000
	centis %= 360_000
	minutes := centis / 6_000
	centis %= 6_000
	seconds := centis / 100
	centis %= 100
	return fmt.Sprintf("%d:%02d:%02d.%02d", hours, minutes, seconds, centis)
}

func validateFFmpegCompositionVolume(label string, value float64) error {
	if math.IsNaN(value) || math.IsInf(value, 0) || value < 0 || value > 1 {
		return fmt.Errorf("%s音量必须在 0 到 1 之间", label)
	}
	return nil
}

func ffmpegVideoTrimFilter(start, duration, rate float64) string {
	if rate > 0 && start > 0 {
		startFrame := math.Round(start * rate)
		if math.Abs(start*rate-startFrame) < 1e-3 {
			frameCount := math.Round(duration * rate)
			if frameCount > 0 && math.Abs(duration*rate-frameCount) < 1e-3 {
				return fmt.Sprintf("trim=start_frame=%d:end_frame=%d", int(startFrame), int(startFrame+frameCount))
			}
			return fmt.Sprintf("trim=start_frame=%d:duration=%s", int(startFrame), strconv.FormatFloat(duration, 'f', 6, 64))
		}
	}
	return fmt.Sprintf("trim=start=%s:duration=%s", formatFFmpegSeconds(start), formatFFmpegSeconds(duration))
}

func formatFFmpegSeconds(value float64) string {
	return strconv.FormatFloat(value, 'f', 3, 64)
}

func formatFFmpegVolume(value float64) string {
	return strconv.FormatFloat(value, 'f', 3, 64)
}
