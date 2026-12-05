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
	StoryboardVoiceTiming bool                           `json:"storyboard_voice_timing"`
	Version               int                            `json:"version"`
	Clips                 []ffmpegCompositionClip        `json:"clips"`
	AudioTracks           []ffmpegCompositionGlobalAudio `json:"audio_tracks"`
	Settings              ffmpegCompositionSettings      `json:"settings"`
}

type ffmpegCompositionClip struct {
	ID               string                      `json:"id"`
	Title            string                      `json:"title"`
	VisualVideo      string                      `json:"visual_video"`
	OriginalAudio    string                      `json:"original_audio_source"`
	SourceStart      float64                     `json:"source_start"`
	Duration         float64                     `json:"duration"`
	SpeechHold       float64                     `json:"-"`
	OriginalVolume   float64                     `json:"original_volume"`
	SpeechTracks     []ffmpegCompositionSpeech   `json:"speech_tracks"`
	SubtitleTracks   []ffmpegCompositionSubtitle `json:"subtitle_tracks"`
	TransitionToNext ffmpegCompositionTransition `json:"transition_to_next"`
}

type ffmpegCompositionSpeech struct {
	ID          string  `json:"id"`
	Audio       string  `json:"audio"`
	StartTime   float64 `json:"start_time"`
	SourceStart float64 `json:"source_start"`
	Fit         string  `json:"fit"`
	Kind        string  `json:"kind"`
	CharacterID string  `json:"character_id"`
	Text        string  `json:"text"`
	Volume      float64 `json:"volume"`
	Tempo       float64 `json:"-"`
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
	Type               string `json:"type"`
	DurationMS         int    `json:"duration_ms"`
	SoundLeadMS        int    `json:"sound_lead_ms"`
	CarryRoomTone      bool   `json:"carry_room_tone"`
	ReactionCut        bool   `json:"reaction_cut"`
	MatchAmbientLevel  bool   `json:"match_ambient_level"`
	RoomToneFromNextMS int    `json:"room_tone_from_next_ms"`
}

type ffmpegCompositionSettings struct {
	Resolution string `json:"resolution"`
	FPS        int    `json:"fps"`
}

type ffmpegPreparedClip struct {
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
	nextInputIndex := 0
	for index, clip := range composition.Clips {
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
		inputArgs = append(inputArgs, currentArgs...)
		prepared = append(prepared, current)
		nextInputIndex = nextIndex
	}
	if err := prepareFFmpegSeparateDubbingAmbience(ctx, composition, prepared); err != nil {
		return nil, "", err
	}
	if err := prepareFFmpegCompositionRoomTone(ctx, prepared); err != nil {
		return nil, "", err
	}
	if len(composition.AudioTracks) == 0 {
		for index := 1; index < len(prepared); index++ {
			previous, next := &prepared[index-1], &prepared[index]
			transition := previous.Clip.TransitionToNext
			if !transition.ReactionCut || !transition.CarryRoomTone || transition.Type != botprotocol.VideoTransitionNone || transition.SoundLeadMS != 0 ||
				previous.AmbientBed.enabled || next.AmbientBed.enabled || previous.SuppressOriginalVocals || next.SuppressOriginalVocals ||
				previous.VideoPadDuration != 0 || next.VideoPadDuration != 0 || previous.Clip.SourceStart != 0 || next.Clip.SourceStart != 0 || previous.Duration < 1 || next.Duration < 1 ||
				!previous.HasOriginalAudio || !next.HasOriginalAudio || previous.OriginalAudioInputIndex != previous.VisualVideoInputIndex || next.OriginalAudioInputIndex != next.VisualVideoInputIndex ||
				previous.Clip.OriginalVolume <= 0 || next.Clip.OriginalVolume <= 0 || len(previous.SpeechTracks)+len(next.SpeechTracks)+len(previous.Clip.SubtitleTracks)+len(next.Clip.SubtitleTracks) != 0 || previous.TailRoomTone.duration > 0 || next.RoomTone.duration > 0 {
				continue
			}
			rate := previous.VisualProbe.VideoFrameRate
			if fps > 0 {
				rate = float64(fps)
			}
			if rate >= 12 && previous.VisualProbe.AudioDuration >= previous.Duration-0.01 {
				next.ReactionHead = math.Round(rate*0.25) / rate
				previous.Duration -= next.ReactionHead
			}
		}
	}
	if resolution == "" {
		resolution, err = ffmpegCompositionAutoResolution(prepared[0])
		if err != nil {
			return nil, "", err
		}
	}
	if len(composition.AudioTracks) == 0 {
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
	globalAudio, globalAudioArgs, _, err := prepareFFmpegCompositionGlobalAudio(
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

	filters, videoLabel, audioLabel, err := buildFFmpegCompositionFilters(
		workspace,
		prepared,
		resolution,
		fps,
		timeline,
	)
	if err != nil {
		return nil, "", err
	}
	filters, audioLabel = appendFFmpegCompositionGlobalAudioFilters(
		filters,
		audioLabel,
		globalAudio,
		timeline.TotalDuration,
		hasFFmpegOriginalAmbientBed(prepared),
	)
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
	timeline ffmpegCompositionTimeline,
) ([]string, string, string, error) {
	filters := make([]string, 0, len(clips)*4+8)
	for index, clip := range clips {
		videoPadFilter := ""
		if clip.VideoPadDuration > 0 {
			videoPadFilter = fmt.Sprintf(
				"tpad=stop_mode=clone:stop_duration=%s,",
				formatFFmpegSeconds(clip.VideoPadDuration),
			)
		}
		filters = append(filters, fmt.Sprintf(
			"[%d:v:0]%strim=start=%s:duration=%s,setpts=PTS-STARTPTS,%s[v%d]",
			clip.VisualVideoInputIndex,
			videoPadFilter,
			formatFFmpegSeconds(clip.Clip.SourceStart),
			formatFFmpegSeconds(clip.Duration),
			ffmpegCompositionVideoNormalizeFilter(clip.VisualProbe, resolution, fps),
			index,
		))
		filters = appendFFmpegCompositionClipAudioFilters(filters, clips, index)
	}

	videoLabel := "v0"
	audioLabel := "a0"
	totalDuration := clips[0].Duration
	for index := 1; index < len(clips); index++ {
		previous := clips[index-1]
		transitionDuration := timeline.TransitionDurations[index-1]
		nextVideoLabel := fmt.Sprintf("vjoin%d", index)
		nextAudioLabel := fmt.Sprintf("ajoin%d", index)
		if transitionDuration <= 0 {
			filters = append(filters, fmt.Sprintf(
				"[%s][%s][v%d][a%d]concat=n=2:v=1:a=1[%s][%s]",
				videoLabel,
				audioLabel,
				index,
				index,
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
					"[%s][a%d]acrossfade=d=%s:c1=tri:c2=tri[%s]",
					audioLabel,
					index,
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

	subtitlePath, err := writeFFmpegCompositionSubtitles(workspace, clips, timeline.TransitionDurations)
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
			fmt.Sprintf("[%d:a:0]atrim=start=%s:duration=%s,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,asetpts=N/SR/TB,volume=%s[atail%d]", previous.OriginalAudioInputIndex, formatFFmpegSeconds(previous.Duration), formatFFmpegSeconds(clip.ReactionHead), formatFFmpegVolume(previous.Clip.OriginalVolume), index),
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
		"%samix=inputs=%d:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95,atrim=duration=%s[%s]",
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

func appendFFmpegCompositionGlobalAudioFilters(
	filters []string,
	baseAudioLabel string,
	tracks []ffmpegPreparedGlobalAudio,
	totalDuration float64,
	hasOriginalBed bool,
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
	if duckCount > 0 {
		labels := "[audio_base_mix]"
		for index := 0; index < duckCount; index++ {
			labels += fmt.Sprintf("[audio_duck%d]", index)
		}
		filters = append(filters, fmt.Sprintf("[%s]asplit=%d%s", baseAudioLabel, duckCount+1, labels))
		baseAudioLabel = "audio_base_mix"
	}
	duckIndex := 0
	mixInputs := []string{"[" + baseAudioLabel + "]"}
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
			ducked := trackLabel + "_ducked"
			filters = append(filters, fmt.Sprintf("[%s][audio_duck%d]sidechaincompress=threshold=0.02:ratio=8:attack=15:release=250[%s]", trackLabel, duckIndex, ducked))
			duckIndex++
			trackLabel = ducked
		}
		mixInputs = append(mixInputs, "["+trackLabel+"]")
	}
	outputLabel := "audio_final"
	filters = append(filters, fmt.Sprintf(
		"%samix=inputs=%d:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95,atrim=duration=%s[%s]",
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

func writeFFmpegCompositionSubtitles(
	workspace string,
	clips []ffmpegPreparedClip,
	transitionDurations []float64,
) (string, error) {
	var content strings.Builder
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
			sequence++
			writeFFmpegSRTEntry(
				&content,
				sequence,
				start+startTime,
				start+endTime,
				text,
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
	path := filepath.Join(workspace, "composition.srt")
	if err := os.WriteFile(path, []byte(content.String()), 0600); err != nil {
		return "", fmt.Errorf("写入合成字幕失败: %w", err)
	}
	return path, nil
}

func writeFFmpegSRTEntry(
	content *strings.Builder,
	sequence int,
	start float64,
	end float64,
	text string,
) {
	content.WriteString(strconv.Itoa(sequence))
	content.WriteByte('\n')
	content.WriteString(formatFFmpegSRTTime(start))
	content.WriteString(" --> ")
	content.WriteString(formatFFmpegSRTTime(end))
	content.WriteByte('\n')
	content.WriteString(text)
	content.WriteString("\n\n")
}

func validateFFmpegCompositionVolume(label string, value float64) error {
	if math.IsNaN(value) || math.IsInf(value, 0) || value < 0 || value > 1 {
		return fmt.Errorf("%s音量必须在 0 到 1 之间", label)
	}
	return nil
}

func formatFFmpegSeconds(value float64) string {
	return strconv.FormatFloat(value, 'f', 3, 64)
}

func formatFFmpegVolume(value float64) string {
	return strconv.FormatFloat(value, 'f', 3, 64)
}

func formatFFmpegSRTTime(value float64) string {
	if value < 0 {
		value = 0
	}
	milliseconds := int64(math.Round(value * 1000))
	hours := milliseconds / 3_600_000
	milliseconds %= 3_600_000
	minutes := milliseconds / 60_000
	milliseconds %= 60_000
	seconds := milliseconds / 1000
	milliseconds %= 1000
	return fmt.Sprintf("%02d:%02d:%02d,%03d", hours, minutes, seconds, milliseconds)
}
