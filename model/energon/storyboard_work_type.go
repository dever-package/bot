package energon

import (
	"fmt"
	"strings"
)

const (
	StoryboardWorkTypeShort      = "short"
	StoryboardWorkTypeDrama      = "drama"
	StoryboardWorkTypeMV         = "mv"
	StoryboardWorkTypePromo      = "promo"
	StoryboardWorkTypeShortVideo = "short_video"
	StoryboardWorkTypeMashup     = "mashup"
	StoryboardWorkTypeReading    = "reading"
)

const (
	StoryboardVoiceModeDialogue  = "dialogue"
	StoryboardVoiceModeNarration = "narration"
	StoryboardVoiceModeNative    = "native"
	StoryboardVoiceModeOff       = "off"
)

type StoryboardWorkTypeSpec struct {
	Key                       string   `json:"key"`
	Name                      string   `json:"name"`
	Sort                      int      `json:"sort"`
	RequiredReferencePurposes []string `json:"required_reference_purposes"`
}

type StoryboardSoundPolicy struct {
	GeneratedSpeech   bool
	GeneratedCaptions bool
}

var storyboardWorkTypeSpecs = []StoryboardWorkTypeSpec{
	{Key: StoryboardWorkTypeShortVideo, Name: "短视频", Sort: 10},
	{Key: StoryboardWorkTypePromo, Name: "宣传片", Sort: 20},
	{Key: StoryboardWorkTypeMashup, Name: "混剪", Sort: 25},
	{Key: StoryboardWorkTypeMV, Name: "MV", Sort: 30, RequiredReferencePurposes: []string{StoryboardReferencePurposeSoundtrack}},
	{Key: StoryboardWorkTypeDrama, Name: "短剧", Sort: 40},
	{Key: StoryboardWorkTypeShort, Name: "短片", Sort: 50},
	{Key: StoryboardWorkTypeReading, Name: "阅读", Sort: 60},
}

func StoryboardUsesSceneTimeline(workType string) bool {
	return workType == StoryboardWorkTypeShort || workType == StoryboardWorkTypeDrama
}

func IsStoryboardVoiceMode(value string) bool {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case StoryboardVoiceModeDialogue, StoryboardVoiceModeNarration, StoryboardVoiceModeNative, StoryboardVoiceModeOff:
		return true
	default:
		return false
	}
}

func StoryboardVoiceModeUsesExternalTTS(value string) bool {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case StoryboardVoiceModeDialogue, StoryboardVoiceModeNarration:
		return true
	default:
		return false
	}
}

func DefaultStoryboardVoiceModeForWorkType(workType string) string {
	switch strings.ToLower(strings.TrimSpace(workType)) {
	case StoryboardWorkTypeMV:
		return StoryboardVoiceModeOff
	case StoryboardWorkTypeShortVideo, StoryboardWorkTypePromo, StoryboardWorkTypeMashup, StoryboardWorkTypeReading:
		return StoryboardVoiceModeNarration
	default:
		return StoryboardVoiceModeNative
	}
}

func StoryboardWorkTypeSpecs() []StoryboardWorkTypeSpec {
	result := make([]StoryboardWorkTypeSpec, 0, len(storyboardWorkTypeSpecs))
	for _, spec := range storyboardWorkTypeSpecs {
		result = append(result, cloneStoryboardWorkTypeSpec(spec))
	}
	return result
}

func FindStoryboardWorkTypeSpec(value string) (StoryboardWorkTypeSpec, bool) {
	key := strings.ToLower(strings.TrimSpace(value))
	for _, spec := range storyboardWorkTypeSpecs {
		if spec.Key == key {
			return cloneStoryboardWorkTypeSpec(spec), true
		}
	}
	return StoryboardWorkTypeSpec{}, false
}

func NormalizeStoryboardWorkType(value string) (string, error) {
	key := strings.ToLower(strings.TrimSpace(value))
	if key == "" {
		return StoryboardWorkTypeShort, nil
	}
	if _, exists := FindStoryboardWorkTypeSpec(key); !exists {
		return "", fmt.Errorf("作品类型无效")
	}
	return key, nil
}

func StoryboardSoundPolicyForWorkType(value string) StoryboardSoundPolicy {
	generated := !strings.EqualFold(strings.TrimSpace(value), StoryboardWorkTypeMV)
	return StoryboardSoundPolicy{
		GeneratedSpeech:   generated,
		GeneratedCaptions: false,
	}
}

func cloneStoryboardWorkTypeSpec(spec StoryboardWorkTypeSpec) StoryboardWorkTypeSpec {
	next := spec
	next.RequiredReferencePurposes = cloneStoryboardStringValues(spec.RequiredReferencePurposes)
	return next
}

func StoryboardUsesAudioFirst(workType string) bool {
	return workType == StoryboardWorkTypeShortVideo || workType == StoryboardWorkTypePromo || workType == StoryboardWorkTypeMashup || workType == StoryboardWorkTypeMV || workType == StoryboardWorkTypeReading
}
func StoryboardDriveModeForWorkType(workType string) string {
	if StoryboardUsesAudioFirst(workType) {
		return "audio_first"
	}
	return "shot_first"
}
func StoryboardUsesContinuousTakes(workType string) bool { return workType == StoryboardWorkTypeShort }
func StoryboardDefaultPackagingTemplate(workType string) string {
	switch workType {
	case StoryboardWorkTypeShortVideo, StoryboardWorkTypeMashup:
		return "xhs_lifestyle"
	case StoryboardWorkTypePromo:
		return "variety_promo"
	}
	return "none"
}
func StoryboardDefaultAspectRatio(workType string) string {
	if workType == StoryboardWorkTypeShortVideo || workType == StoryboardWorkTypeMashup || workType == StoryboardWorkTypeDrama {
		return "9:16"
	}
	return "16:9"
}
