package energon

import (
	"fmt"
	"slices"
	"strings"

	botmodel "github.com/dever-package/bot/model/energon"
)

type storyboardGenerationContract struct {
	VideoAudioMode       string
	WorkType             string
	WorkTypeName         string
	MinShotDuration      int
	MaxShotDuration      int
	DurationOptions      []int
	VoiceOptions         []string
	TargetDuration       int
	TimelineDurationMS   int64
	RangeStartMS         int64
	RangeEndMS           int64
	SoundtrackDurationMS int64
	MinShotCount         int
	MaxShotCount         int
}

const storyboardMaterialPromptDescription = "只写本素材可复现的稳定外观、材质与尺度。"

const storyboardLyricsRules = `MV 歌词规则：
- 输入中的 storyboard_lyrics 按歌词正文的非空行编号；LRC 时间码和 [Intro]、[Verse]、[Chorus]、[Bridge]、[Interlude]、[Outro] 等中英文段落标签都不计入行号。每镜 lyric_line_indexes 按音轨时间顺序填写当前的一行或多行编号；本镜最小行号不得小于此前已用的最大行号。同一句跨镜延续时，只能重复此前最后一行，不能为了贴合画面意象回填已经唱完的歌词。
- 前奏、间奏或尾奏没有歌词正文时，相应镜头可以使用空 lyric_line_indexes；段落标签只用于理解歌曲结构，不得当作歌词文本。
- 有 storyboard_lyrics 时覆盖全部歌词行。以镜内动作对应歌词，不在动作或接点里解释歌词意象。
- lyric_line_indexes 只建立歌词与画面的关系，不把歌词写入 speech，也不要求图片或视频生成可见歌词文字。`

func storyboardGenerationContractForRequest(input map[string]any, maxShotDuration int) (storyboardGenerationContract, error) {
	workType, err := botmodel.NormalizeStoryboardWorkType(
		storyboardProfileInputText(input["storyboard_work_type"]),
	)
	if err != nil {
		return storyboardGenerationContract{}, err
	}
	workTypeSpec, exists := botmodel.FindStoryboardWorkTypeSpec(workType)
	if !exists {
		return storyboardGenerationContract{}, fmt.Errorf("作品类型缺少注册信息")
	}
	minShotDuration, err := botmodel.NormalizeStoryboardMinShotDuration(
		input[botmodel.StoryboardMinShotDurationKey],
	)
	if err != nil {
		return storyboardGenerationContract{}, err
	}
	var durationOptions []int
	if maxShotDuration == 0 {
		maxShotDuration = botmodel.StoryboardMaxGeneratedShotDuration
		for _, value := range storyboardStringItems(input[botmodel.StoryboardDurationOptionsInputKey]) {
			if seconds, ok := integerValue(value); ok && seconds >= minShotDuration {
				durationOptions = append(durationOptions, seconds)
			}
		}
		if len(durationOptions) > 0 {
			slices.Sort(durationOptions)
			durationOptions = slices.Compact(durationOptions)
			maxShotDuration = durationOptions[len(durationOptions)-1]
		}
	} else if maxShotDuration < 1 {
		return storyboardGenerationContract{}, fmt.Errorf("单镜头生成上限无效")
	}
	if minShotDuration > maxShotDuration {
		return storyboardGenerationContract{}, fmt.Errorf("最短镜头时长不能超过生成上限")
	}
	var voiceOptions []string
	seenVoices := map[string]struct{}{}
	for _, value := range storyboardStringItems(input[botmodel.StoryboardVoiceOptionsInputKey]) {
		if _, exists := seenVoices[value]; !exists {
			seenVoices[value] = struct{}{}
			voiceOptions = append(voiceOptions, value)
		}
	}
	contract := storyboardGenerationContract{
		WorkType:        workType,
		VideoAudioMode:  requiredString(input, "storyboard_video_audio_mode"),
		WorkTypeName:    workTypeSpec.Name,
		MinShotDuration: minShotDuration,
		MaxShotDuration: maxShotDuration,
		DurationOptions: durationOptions,
		VoiceOptions:    voiceOptions,
	}
	timeline, hasTimeline, err := botmodel.NormalizeStoryboardTimelineInput(input)
	if err != nil {
		return storyboardGenerationContract{}, err
	}
	if !hasTimeline {
		return contract, nil
	}
	if !botmodel.StoryboardUsesAudioFirst(workType) {
		return storyboardGenerationContract{}, fmt.Errorf("制作时间范围只适用于音频先行分镜")
	}
	targetDuration := timeline.TargetDurationSeconds()
	minShotCount, maxShotCount, err := botmodel.StoryboardShotCountRange(
		targetDuration,
		minShotDuration,
		maxShotDuration,
	)
	if err != nil {
		return storyboardGenerationContract{}, err
	}
	contract.TargetDuration = targetDuration
	contract.TimelineDurationMS = timeline.DurationMS()
	contract.RangeStartMS = timeline.StartMS
	contract.RangeEndMS = timeline.EndMS
	contract.SoundtrackDurationMS = timeline.SoundtrackDurationMS
	contract.MinShotCount = minShotCount
	contract.MaxShotCount = maxShotCount
	return contract, nil
}

func storyboardProfileInputText(value any) string {
	if value == nil {
		return ""
	}
	return strings.TrimSpace(fmt.Sprint(value))
}
