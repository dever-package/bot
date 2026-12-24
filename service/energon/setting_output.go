package energon

import (
	"fmt"
	"strings"

	botmodel "github.com/dever-package/bot/model/energon"
)

// Shared by the setting node and storyboards that create their own materials.
const storyboardMaterialDirection = "依据原文、指定设定和参考图，prompt 只写可复用的稳定特征，省去剧情、表情变化和机位。前置自拍时手机就是机位，对镜自拍或他拍看得到设备时才列入。photoreal 真人以符合年龄和身份的五官、肤色和衣着细节区分，非人角色按自身形态，stylized 沿用画风。场景标明内外边界、出入口与关键陈设的相对位置、区域如何连通与活动空间、光源方向、材质和使用痕迹。道具写材质与尺度。"

func storyboardMaterialSchema() map[string]any {
	return map[string]any{
		"type": "object",
		"properties": map[string]any{
			"id":             map[string]any{"type": "string", "minLength": 1},
			"type":           map[string]any{"type": "string", "enum": []any{"character", "scene", "prop"}},
			"name":           map[string]any{"type": "string", "minLength": 1},
			"prompt":         map[string]any{"type": "string", "minLength": 1, "description": storyboardMaterialPromptDescription},
			"voice":          map[string]any{"type": "string", "description": "用户指定的声音优先。原生对白用一句短语记录已确定的角色声音身份：年龄感、已知男声或女声及语言，供每句对白复用，不要求音色 ID；未知项不猜。独立配音只用明确配置，非角色留空。"},
			"reference_keys": map[string]any{"type": "array", "items": map[string]any{"type": "string", "minLength": 1}, "uniqueItems": true},
		},
		"required":             []any{"id", "type", "name", "prompt", "voice", "reference_keys"},
		"additionalProperties": false,
	}
}

func settingOutputContract(_ powerOutputContractContext) (powerOutputContract, error) {
	return powerOutputContract{
		Type:        "设定",
		Description: "提交角色、场景和道具设定，供多个分镜共用。",
		Prompt:      "根据用户内容提取需要的角色、场景和道具，提交 submit_output。输入中的 " + botmodel.SettingSourceInputKey + " 是用户引用的上游故事或资料原文，素材必须来自其中出场的实体，保留原有名称与身份。只生成素材设定，不生成镜头。每个素材提供唯一且稳定的 id、名称及完整的视觉描述。同一实体只出现一次，类型为 character、scene 或 prop。没有出场的类别可以为空，不为凑数量添加素材。画风、画幅遵循用户需求。" + storyboardMaterialDirection,
		Schema: map[string]any{
			"type": "object",
			"properties": map[string]any{
				"type":         map[string]any{"type": "string", "enum": []any{botmodel.OutputTypeSetting}},
				"version":      map[string]any{"type": "integer", "enum": []any{1}},
				"title":        map[string]any{"type": "string", "minLength": 1},
				"style_prompt": map[string]any{"type": "string", "minLength": 1},
				"visual_mode":  map[string]any{"type": "string", "enum": []any{botmodel.StoryboardVisualModePhotoreal, botmodel.StoryboardVisualModeStylized}},
				"aspect_ratio": map[string]any{"type": "string", "enum": []any{"16:9", "9:16", "1:1", "4:3", "3:4", "21:9"}},
				"materials":    map[string]any{"type": "array", "minItems": 1, "items": storyboardMaterialSchema()},
			},
			"required":             []any{"type", "version", "title", "style_prompt", "visual_mode", "aspect_ratio", "materials"},
			"additionalProperties": false,
		},
		Normalize: normalizeSettingOutput,
	}, nil
}

func normalizeSettingOutput(output, _ map[string]any) (map[string]any, error) {
	return NormalizeSettingDocument(output)
}

// NormalizeSettingDocument is shared by generation and edits of saved settings.
func NormalizeSettingDocument(output map[string]any) (map[string]any, error) {
	version, validVersion := integerValue(output["version"])
	if output["type"] != botmodel.OutputTypeSetting || !validVersion || version != 1 {
		return nil, fmt.Errorf("设定格式或版本无效")
	}
	items, ok := storyboardValueItems(output["materials"])
	if !ok {
		return nil, fmt.Errorf("materials 必须是素材数组")
	}
	ids := map[string]bool{}
	names := map[string]bool{}
	for _, raw := range items {
		item, ok := raw.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("设定素材格式无效")
		}
		id := requiredString(item, "id")
		if id == "" || ids[id] || requiredString(item, "name") == "" || requiredString(item, "prompt") == "" {
			return nil, fmt.Errorf("设定素材需要唯一 ID、名称和外观描述")
		}
		name := requiredString(item, "name")
		key := storyboardLookupKey(name)
		if names[key] {
			return nil, fmt.Errorf("设定素材名称不能重复: %s", name)
		}
		names[key] = true
		ids[id] = true
	}
	materials, _, _, err := normalizeStoryboardMaterials(output["materials"])
	if err != nil {
		return nil, err
	}
	mode := requiredString(output, "visual_mode")
	ratio := requiredString(output, "aspect_ratio")
	if normalizeStoryboardAspectRatio(ratio) != ratio {
		return nil, fmt.Errorf("无效的设定画幅: %s", ratio)
	}
	if len(materials) == 0 || requiredString(output, "title") == "" || requiredString(output, "style_prompt") == "" || !botmodel.IsStoryboardVisualMode(mode) || ratio == "" {
		return nil, fmt.Errorf("设定必须包含标题、画风、有效画幅和至少一个角色、场景或道具")
	}
	voiceMode := strings.ToLower(requiredString(output, "voice_mode"))
	if voiceMode != "" && !botmodel.IsStoryboardVoiceMode(voiceMode) {
		return nil, fmt.Errorf("无效的设定配音方式: %s", voiceMode)
	}
	result := map[string]any{
		"type": botmodel.OutputTypeSetting, "version": 1, "title": requiredString(output, "title"),
		"style_prompt": requiredString(output, "style_prompt"), "visual_mode": mode, "aspect_ratio": ratio, "materials": materials,
	}
	if voiceMode != "" {
		result["voice_mode"] = voiceMode
	}
	return result, nil
}
