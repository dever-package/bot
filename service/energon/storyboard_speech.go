package energon

import (
	"fmt"
	"strings"
	"unicode/utf8"

	botmodel "github.com/dever-package/bot/model/energon"
)

type SpeechMaster struct {
	ID     string         `json:"id"`
	Title  string         `json:"title"`
	Kind   string         `json:"kind"`
	Params map[string]any `json:"params"`
	Lines  []any          `json:"lines"`
	Prompt string         `json:"prompt"`
}

func speechParams(workType, voice string, layers ...map[string]any) (map[string]any, error) {
	style := "自然口语"
	if workType == botmodel.StoryboardWorkTypeReading {
		style = "平稳阅读"
	} else if workType == botmodel.StoryboardWorkTypeDrama || workType == botmodel.StoryboardWorkTypeShort {
		style = "情绪参考"
	}
	detail := ""
	rate := 1.0
	for _, layer := range layers {
		raw, exists := layer["speech_settings"]
		if !exists {
			continue
		}
		options, ok := raw.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("说话设置必须是对象")
		}
		for key, value := range options {
			switch key {
			case "style":
				switch value {
				case "自然口语", "平稳阅读", "知识讲解", "专业主持", "情绪参考", "自定义":
					style = value.(string)
				default:
					return nil, fmt.Errorf("不支持的说话方式：%v", value)
				}
			case "instructions":
				text, ok := value.(string)
				if !ok {
					return nil, fmt.Errorf("表达要求必须是文本")
				}
				detail = strings.TrimSpace(text)
			case "rate":
				number, ok := value.(float64)
				if !ok || number < 0.5 || number > 2 {
					return nil, fmt.Errorf("语速必须在 0.5–2 倍之间")
				}
				rate = number
			default:
				return nil, fmt.Errorf("未知的说话设置：%s", key)
			}
		}
	}
	if style == "自定义" && detail == "" {
		return nil, fmt.Errorf("自定义说话方式需要填写表达要求")
	}
	params := map[string]any{"speechMode": "单人配音", "language": "中文", "speed": "极速", "rate": rate,
		"instructions": strings.TrimSpace(style + "\n" + detail)}
	if voice != "" {
		params["voice"] = voice
	}
	return params, nil
}

func PlanStoryboardSpeech(document map[string]any) ([]*SpeechMaster, error) {
	plan, _ := document["production_plan"].(map[string]any)
	mode := requiredString(plan, "voice_mode")
	workType := requiredString(document, "work_type")
	if !botmodel.StoryboardVoiceModeUsesExternalTTS(mode) || workType == botmodel.StoryboardWorkTypeMV {
		return nil, nil
	}
	actors := map[string]map[string]any{}
	materials, _ := storyboardValueItems(document["materials"])
	for _, raw := range materials {
		actor, _ := raw.(map[string]any)
		if requiredString(actor, "type") == "character" {
			actors[requiredString(actor, "id")] = actor
		}
	}
	var masters []*SpeechMaster
	groups := map[string]*SpeechMaster{}
	seen := map[string]bool{}
	shots, ok := document["shots"].([]any)
	if !ok {
		return nil, fmt.Errorf("分镜列表无效")
	}
	individualNarration := workType == botmodel.StoryboardWorkTypeReading
	if mode == "narration" {
		for _, raw := range shots {
			shot, _ := raw.(map[string]any)
			lines, _ := storyboardValueItems(shot["speech"])
			for _, rawLine := range lines {
				line, _ := rawLine.(map[string]any)
				settings, _ := line["speech_settings"].(map[string]any)
				if len(settings) > 0 {
					individualNarration = true
				}
			}
		}
	}
	for _, raw := range shots {
		shot, ok := raw.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("镜头必须是对象")
		}
		lines, ok := storyboardValueItems(shot["speech"])
		if !ok {
			return nil, fmt.Errorf("镜头台词无效")
		}
		for _, rawLine := range lines {
			line, ok := rawLine.(map[string]any)
			if !ok {
				return nil, fmt.Errorf("台词必须是对象")
			}
			id, text := requiredString(line, "id"), requiredString(line, "text")
			if text == "" {
				continue
			}
			if id == "" || seen[id] {
				return nil, fmt.Errorf("缺失或重复的台词标识：%s", id)
			}
			seen[id] = true
			voice := requiredString(document, "narrator_voice")
			key, title, kind := "master:narration", "旁白配音母带", "narration"
			var actor map[string]any
			if mode != "narration" && requiredString(line, "kind") == "dialogue" {
				kind = "dialogue"
				if charID := requiredString(line, "character_id"); charID != "" {
					actor = actors[charID]
					key = "master:char:" + charID
					title = firstStoryboardText(requiredString(actor, "name"), charID) + " 配音母带"
					voice = firstStoryboardText(requiredString(actor, "voice"), voice)
				} else {
					name := firstStoryboardText(requiredString(line, "offscreen_speaker"), id)
					key, title = "master:offscreen:"+name, name+" 配音母带"
				}
			}
			if settings, _ := line["speech_settings"].(map[string]any); len(settings) > 0 || individualNarration {
				key = "master:line:" + id
				title += " · " + id
			}
			master := groups[key]
			if master == nil {
				params, err := speechParams(workType, voice, document, actor, line)
				if err != nil {
					return nil, fmt.Errorf("%s：%w", title, err)
				}
				master = &SpeechMaster{ID: key, Title: title, Kind: kind, Params: params}
				groups[key] = master
				masters = append(masters, master)
			}
			if master.Prompt != "" {
				master.Prompt += "\n\n"
			}
			master.Prompt += text
			if utf8.RuneCountInString(master.Prompt) > 1000 {
				return nil, fmt.Errorf("%s 超过 1000 字符，请按段拆分", title)
			}
			master.Lines = append(master.Lines, map[string]any{"line_id": id, "shot_id": requiredString(shot, "id"), "text": text, "start_time": line["start_time"], "speaker_mode": line["speaker_mode"]})
		}
	}
	return masters, nil
}
