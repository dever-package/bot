package energon

import (
	"encoding/json"
	"fmt"
	"math"
	"slices"
	"sort"
	"strconv"
	"strings"

	botmodel "github.com/dever-package/bot/model/energon"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
)

func storyboardOutputContract(contractContext powerOutputContractContext) (powerOutputContract, error) {
	chapter, _ := contractContext.RequestInput[storyboardScreenplayInputKey].(map[string]any)
	if chapter != nil && chapter["screenplay"] == nil {
		return storyboardScreenplayContract(contractContext.RequestInput), nil
	}

	durationContract, err := storyboardGenerationContractForRequest(
		contractContext.RequestInput,
		contractContext.StoryboardMaxShotDuration,
	)
	if err != nil {
		return powerOutputContract{}, err
	}
	return storyboardDirectContract(durationContract, contractContext.RequestInput, chapter)
}

func normalizeStoryboardOutput(
	input map[string]any,
	requestInput map[string]any,
	durationContract storyboardGenerationContract,
) (map[string]any, error) {
	if definitions, _ := storyboardValueItems(requestInput[botmodel.StoryboardMaterialsInputKey]); len(definitions) > 0 {
		input = cloneAnyMap(input)
		input["materials"] = definitions
		known := map[string]string{}
		for _, raw := range definitions {
			material := raw.(map[string]any)
			known[requiredString(material, "id")] = requiredString(material, "type")
		}
		shots, _ := storyboardValueItems(input["shots"])
		for i, raw := range shots {
			shot, ok := raw.(map[string]any)
			if !ok {
				return nil, fmt.Errorf("镜头%d格式无效", i+1)
			}
			for _, id := range storyboardStringItems(shot["material_ids"]) {
				if known[id] == "" {
					return nil, fmt.Errorf("镜头%d引用了共用素材以外的身份：%s", i+1, id)
				}
			}
			for _, id := range storyboardStringItems(shot["entering_material_ids"]) {
				if known[id] == "" {
					return nil, fmt.Errorf("镜头%d的入画素材引用了共用素材以外的身份：%s", i+1, id)
				}
			}
			speech, _ := storyboardValueItems(shot["speech"])
			for _, raw := range speech {
				line, ok := raw.(map[string]any)
				if !ok {
					return nil, fmt.Errorf("镜头%d的对白格式无效", i+1)
				}
				if requiredString(line, "kind") == "dialogue" && known[requiredString(line, "character_id")] != "character" && storyboardOffscreenSpeaker(line) == "" {
					return nil, fmt.Errorf("镜头%d的对白未引用共用角色", i+1)
				}
			}
		}
	}
	narratorVoice := requiredString(input, "narrator_voice")
	materials, materialTypes, materialIDLookup, err := normalizeStoryboardMaterials(input["materials"])
	if err != nil {
		return nil, err
	}
	settingStyle, err := normalizeStoryboardSettingMaterials(materials, requestInput[botmodel.StoryboardMaterialsInputKey])
	if err != nil {
		return nil, err
	}
	shots, err := normalizeDirectShots(input, requestInput, durationContract, materialTypes, materialIDLookup)
	if err != nil {
		return nil, err
	}
	storyline := normalizeStoryboardStoryline(input["storyline"], shots)
	summary := requiredString(input, "summary")
	if summary == "" {
		summary = botmodel.StoryboardSummaryFromStoryline(
			requiredString(storyline, "setup"),
			requiredString(storyline, "development"),
			requiredString(storyline, "payoff"),
		)
	}
	if summary == "" {
		summary = "围绕当前主题展开并完成一个连贯事件"
	}
	lyricsLRC, err := normalizeStoryboardLyricsPlan(requestInput, durationContract.WorkType, shots)
	if err != nil {
		return nil, err
	}
	title := storyboardOutputTitle(requiredString(input, "title"), requestInput, summary, shots)
	visualMode := botmodel.NormalizeStoryboardVisualMode(requiredString(input, "visual_mode"))
	if !botmodel.IsStoryboardVisualMode(visualMode) {
		visualMode = botmodel.StoryboardVisualModePhotoreal
	}
	stylePrompt := requiredString(input, "style_prompt")
	if stylePrompt == "" && len(settingStyle) == 0 {
		return nil, fmt.Errorf("分镜缺少画风")
	}
	aspectRatio := normalizeStoryboardAspectRatio(firstStoryboardText(requiredString(input, "aspect_ratio"), botmodel.StoryboardDefaultAspectRatio(durationContract.WorkType)))
	if mode := requiredString(settingStyle, "visual_mode"); mode != "" {
		visualMode = mode
		stylePrompt = requiredString(settingStyle, "style_prompt")
		aspectRatio = normalizeStoryboardAspectRatio(requiredString(settingStyle, "aspect_ratio"))
	}
	// Totals are derived from the shots, not a reason to reject the script.
	targetDuration := 0
	for _, value := range shots {
		shot, _ := value.(map[string]any)
		duration, _ := integerValue(shot["duration"])
		targetDuration += duration
	}
	result := map[string]any{
		"type":      botmodel.OutputTypeStoryboard,
		"version":   botmodel.StoryboardVersion,
		"work_type": durationContract.WorkType, "drive_mode": botmodel.StoryboardDriveModeForWorkType(durationContract.WorkType),
		"workflow": map[string]any{
			"status":       "draft",
			"confirmed_at": "",
		},
		"title":             title,
		"summary":           summary,
		"target_duration":   targetDuration,
		"target_shot_count": len(shots),
		"min_shot_duration": durationContract.MinShotDuration,
		"lyrics_lrc":        lyricsLRC,
		"narrator_voice":    narratorVoice,
		"storyline":         storyline,
		"style_prompt":      stylePrompt,
		"visual_mode":       visualMode,
		"aspect_ratio":      aspectRatio,
		"references":        []any{},
		"shots":             shots,
		"materials":         materials,
	}
	if botmodel.StoryboardUsesAudioFirst(durationContract.WorkType) {
		for _, k := range []string{"narration_script", "sfx_cues", "packaging"} {
			if v, ok := input[k]; ok {
				result[k] = v
			}
		}
		if durationContract.WorkType == botmodel.StoryboardWorkTypeMV &&
			strings.EqualFold(requiredString(mapField(result, "packaging"), "template"), "mv_lyrics") {
			result["packaging"] = map[string]any{"template": "none", "props": map[string]any{}}
		}
		if result["packaging"] == nil {
			result["packaging"] = map[string]any{"template": botmodel.StoryboardDefaultPackagingTemplate(durationContract.WorkType), "props": map[string]any{}}
		}
	}
	if durationContract.TargetDuration > 0 {
		result[botmodel.StoryboardRangeStartMSKey] = durationContract.RangeStartMS
		result[botmodel.StoryboardRangeEndMSKey] = durationContract.RangeEndMS
		result[botmodel.StoryboardSoundtrackDurationMSKey] = durationContract.SoundtrackDurationMS
		result[botmodel.StoryboardTimelineDurationMSKey] = durationContract.TimelineDurationMS
	}
	if requestInput["storyboard_previous"] != nil && requestInput[storyboardScreenplayInputKey] == nil {
		result["previous_connection"] = requiredString(input, "previous_connection")
	}
	if err := applyStoryboardChapterBoundary(result, requestInput); err != nil {
		return nil, err
	}
	if err := ResolveStoryboardContinuity(result); err != nil {
		return nil, err
	}
	voiceMode := storyboardRequestedVoiceMode(durationContract, input, requestInput)
	setting := strings.ToLower(requiredString(requestInput, "storyboard_setting_voice_mode"))
	if durationContract.VideoAudioMode == botmodel.VideoAudioModeSilent && !botmodel.StoryboardUsesAudioFirst(durationContract.WorkType) && setting == "" && !storyboardPromptExplicitlyRequestsVoiceMode(requestInput, voiceMode, "") {
		voiceMode = "off"
		for _, raw := range shots {
			for _, line := range botprotocol.NormalizeAnyList(botprotocol.NormalizeMap(raw)["speech"]) {
				if requiredString(botprotocol.NormalizeMap(line), "kind") == "dialogue" {
					voiceMode = "dialogue"
				} else if voiceMode == "off" {
					voiceMode = "narration"
				}
			}
		}
	}
	if !botmodel.StoryboardUsesAudioFirst(durationContract.WorkType) &&
		voiceMode == botmodel.StoryboardVoiceModeNative &&
		setting == "" &&
		!storyboardPromptExplicitlyRequestsVoiceMode(requestInput, botmodel.StoryboardVoiceModeNative, "") &&
		storyboardNeedsDialogueVoiceLock(shots) {
		voiceMode = botmodel.StoryboardVoiceModeDialogue
	}
	if durationContract.WorkType == botmodel.StoryboardWorkTypeMV {
		voiceMode = "off"
	} else if len(shots) == 1 && durationContract.WorkType != botmodel.StoryboardWorkTypeReading && setting == "" {
		shot := shots[0].(map[string]any)
		if StoryboardHasInternalCut(shot) && len(storyboardSpeechItems(shot["speech"])) == 0 {
			voiceMode = botmodel.StoryboardVoiceModeOff
			if durationContract.canUseNativeMusic(requestInput) && requiredString(mapField(input, "production_plan"), "voice_mode") != botmodel.StoryboardVoiceModeOff {
				voiceMode = botmodel.StoryboardVoiceModeNative
			}
		}
	}
	if len(durationContract.VoiceOptions) > 0 && botmodel.StoryboardVoiceModeUsesExternalTTS(voiceMode) {
		hasNarration := false
		speakingChars := map[string]bool{}
		for _, raw := range shots {
			for _, line := range botprotocol.NormalizeAnyList(botprotocol.NormalizeMap(raw)["speech"]) {
				item := botprotocol.NormalizeMap(line)
				if requiredString(item, "text") == "" {
					continue
				}
				if requiredString(item, "kind") == "narration" {
					hasNarration = true
				} else if cid := requiredString(item, "character_id"); cid != "" {
					speakingChars[cid] = true
				}
			}
		}
		if hasNarration {
			result["narrator_voice"] = resolveStoryboardVoiceOption(requiredString(result, "narrator_voice"), "", durationContract.VoiceOptions, 0)
		}
		if voiceMode == botmodel.StoryboardVoiceModeDialogue {
			fallbackIdx := 0
			for _, raw := range materials {
				m, _ := raw.(map[string]any)
				if requiredString(m, "type") != "character" || !speakingChars[requiredString(m, "id")] {
					continue
				}
				hint := strings.TrimSpace(requiredString(m, "prompt") + " " + requiredString(m, "name"))
				m["voice"] = resolveStoryboardVoiceOption(requiredString(m, "voice"), hint, durationContract.VoiceOptions, fallbackIdx)
				fallbackIdx++
			}
		}
	}
	result["production_plan"] = map[string]any{"output_target": "final_video", "shot_visual_strategy": "auto", "voice_mode": voiceMode, "subtitle_mode": "off"}
	for index, raw := range shots {
		shot, _ := raw.(map[string]any)
		if index > 0 && voiceMode == botmodel.StoryboardVoiceModeNative && StoryboardReactionCut(botprotocol.NormalizeMap(shots[index-1]), shot) {
			mapField(shot, "handoff")["reaction_cut"] = true
		}
	}
	if err := ValidateStoryboardDialogue(result); err != nil {
		return nil, err
	}

	return result, nil
}

// Shared identities are checked against the supplied setting, not inferred from
// the model's newly generated material list. New story objects remain allowed.
func normalizeStoryboardSettingMaterials(materials []any, input any) (map[string]any, error) {
	style := map[string]any{}
	if input == nil {
		return style, nil
	}
	definitions, ok := storyboardValueItems(input)
	if !ok {
		return nil, fmt.Errorf("共用设定必须是素材数组")
	}
	byID := map[string]map[string]any{}
	byName := map[string]string{}
	for _, raw := range definitions {
		definition, ok := raw.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("共用设定条目格式无效")
		}
		id, kind, name := requiredString(definition, "id"), requiredString(definition, "type"), requiredString(definition, "name")
		if id == "" || normalizeStoryboardMaterialType(kind) == "" || name == "" || requiredString(definition, "prompt") == "" || byID[id] != nil {
			return nil, fmt.Errorf("共用设定需要唯一身份、有效类型、名称和外观描述")
		}
		key := kind + ":" + storyboardLookupKey(name)
		if byName[key] != "" {
			return nil, fmt.Errorf("共用设定名称重复：%s", name)
		}
		byID[id], byName[key] = definition, id
		if mode := requiredString(definition, "visual_mode"); mode != "" {
			if !botmodel.IsStoryboardVisualMode(mode) || requiredString(definition, "style_prompt") == "" {
				return nil, fmt.Errorf("共用设定画风无效")
			}
			for _, field := range []string{"visual_mode", "style_prompt", "aspect_ratio"} {
				value := requiredString(definition, field)
				if previous, exists := style[field]; exists && previous != value {
					return nil, fmt.Errorf("共用设定画风不一致")
				}
				style[field] = value
			}
		}
	}
	for _, raw := range materials {
		material := raw.(map[string]any)
		id, kind, name := requiredString(material, "id"), requiredString(material, "type"), requiredString(material, "name")
		definition := byID[id]
		if definition == nil {
			if byName[kind+":"+storyboardLookupKey(name)] != "" {
				return nil, fmt.Errorf("角色或素材“%s”未沿用共用设定的身份，请重新生成分镜", name)
			}
			continue
		}
		if kind != requiredString(definition, "type") || name != requiredString(definition, "name") {
			return nil, fmt.Errorf("共用设定身份与名称或类型不一致：%s", id)
		}
		material["prompt"] = requiredString(definition, "prompt")
		if voice := requiredString(definition, "voice"); kind == "character" && voice != "" {
			material["voice"] = voice
		}
	}
	return style, nil
}

func storyboardOutputTitle(current string, requestInput map[string]any, summary string, shots []any) string {
	if title := storyboardTitleCandidate(current); title != "" && !isGenericStoryboardTitle(title) {
		return title
	}
	candidates := []any{requestInput["prompt"], requestInput["text"], summary}
	if len(shots) > 0 {
		shot, _ := shots[0].(map[string]any)
		candidates = append(candidates, shot["beat"], shot["description"])
	}
	for _, candidate := range candidates {
		if title := storyboardTitleCandidate(powerPromptText(candidate)); title != "" && !isGenericStoryboardTitle(title) {
			return title
		}
	}
	return "分镜脚本"
}

func storyboardTitleCandidate(value string) string {
	value = strings.TrimSpace(value)
	if index := strings.IndexAny(value, "\r\n"); index >= 0 {
		value = value[:index]
	}
	value = strings.Join(strings.Fields(value), " ")
	if index := strings.IndexAny(value, "@#。！？!?；;"); index >= 0 {
		value = value[:index]
	}
	value = strings.Trim(value, " \t，,。.!！?？:：;；-—")
	runes := []rune(value)
	if len(runes) > 24 {
		value = string(runes[:24])
	}
	return strings.TrimSpace(value)
}

func isGenericStoryboardTitle(value string) bool {
	switch strings.TrimSpace(value) {
	case "未命名", "未命名分镜", "分镜", "分镜脚本", "暂无内容简介", "围绕当前主题展开并完成一个连贯事件":
		return true
	default:
		return false
	}
}

func normalizeStoryboardStoryline(value any, shots []any) map[string]any {
	storyline, _ := value.(map[string]any)
	setup := requiredString(storyline, "setup")
	development := requiredString(storyline, "development")
	payoff := requiredString(storyline, "payoff")
	if len(shots) > 0 {
		first, _ := shots[0].(map[string]any)
		last, _ := shots[len(shots)-1].(map[string]any)
		setup = firstStoryboardText(setup, requiredString(first, "description"), requiredString(first, "beat"))
		payoff = firstStoryboardText(payoff, requiredString(last, "description"), requiredString(last, "beat"))
		if development == "" {
			parts := make([]string, 0, len(shots))
			for _, value := range shots {
				shot, _ := value.(map[string]any)
				if beat := requiredString(shot, "beat"); beat != "" {
					parts = append(parts, beat)
				}
			}
			development = strings.Join(parts, "；")
		}
	}
	setup = firstStoryboardText(setup, development, payoff, "建立人物、环境与当前处境")
	development = firstStoryboardText(development, setup, payoff, "事件在镜头间持续推进")
	payoff = firstStoryboardText(payoff, development, setup, "事件形成清晰的可见结果")
	return map[string]any{
		"setup":       setup,
		"development": development,
		"payoff":      payoff,
	}
}

func normalizeStoryboardAspectRatio(value string) string {
	switch strings.TrimSpace(value) {
	case "16:9", "9:16", "1:1", "4:3", "3:4", "21:9":
		return strings.TrimSpace(value)
	default:
		return "16:9"
	}
}

// A change in named surroundings needs a filmed path. Shots without named
// scene assets still follow the authored continuation decision.
func storyboardIntroducesScene(previous, current map[string]struct{}, materialTypes map[string]string) bool {
	for id := range current {
		if materialTypes[id] == "scene" {
			if _, shared := previous[id]; !shared {
				return true
			}
		}
	}
	return false
}

func pruneStoryboardExtraScenes(
	materialIDs []any,
	materialIDSet map[string]struct{},
	materialTypes map[string]string,
	allowTransitionPair bool,
) ([]any, map[string]struct{}) {
	maxScenes := 1
	if allowTransitionPair {
		maxScenes = 2
	}
	scenes := 0
	for _, raw := range materialIDs {
		if id, ok := raw.(string); ok && materialTypes[id] == "scene" {
			scenes++
		}
	}
	if scenes <= maxScenes {
		return materialIDs, materialIDSet
	}
	kept := make([]any, 0, len(materialIDs))
	keptSet := make(map[string]struct{}, len(materialIDSet))
	keptScenes := 0
	for _, raw := range materialIDs {
		id, _ := raw.(string)
		if materialTypes[id] == "scene" {
			if keptScenes >= maxScenes {
				continue
			}
			keptScenes++
		}
		kept = append(kept, raw)
		if id != "" {
			keptSet[id] = struct{}{}
		}
	}
	return kept, keptSet
}

func storyboardShouldMatchPrevious(
	previousMaterialIDs map[string]struct{},
	currentMaterialIDs map[string]struct{},
	materialTypes map[string]string,
) bool {
	sharedScene := false
	sharedSubject := false
	for id := range currentMaterialIDs {
		if _, exists := previousMaterialIDs[id]; !exists {
			continue
		}
		switch materialTypes[id] {
		case "scene":
			sharedScene = true
		case "character", "prop":
			sharedSubject = true
		}
	}
	return sharedScene && sharedSubject
}

func normalizeStoryboardLyricsPlan(requestInput map[string]any, workType string, shots []any) (string, error) {
	lyricsInput := storyboardProfileInputText(requestInput[botmodel.StoryboardLyricsInputKey])
	lyrics := botmodel.NormalizeStoryboardLyrics(lyricsInput)
	if workType != botmodel.StoryboardWorkTypeMV || len(lyrics) == 0 {
		for _, value := range shots {
			value.(map[string]any)["lyric_line_indexes"] = []any{}
		}
		return "", nil
	}
	plans := make([]botmodel.StoryboardLyricShotPlan, 0, len(shots))
	lastIndex := 0
	for _, value := range shots {
		shot := value.(map[string]any)
		duration, _ := integerValue(shot["duration"])
		indexes := normalizeStoryboardLyricLineIndexes(shot["lyric_line_indexes"], len(lyrics), lastIndex)
		shot["lyric_line_indexes"] = indexes
		plan := botmodel.StoryboardLyricShotPlan{Duration: duration}
		for _, raw := range indexes {
			lineIndex := raw.(int)
			plan.LineIndexes = append(plan.LineIndexes, lineIndex)
			if lineIndex > lastIndex {
				lastIndex = lineIndex
			}
		}
		plans = append(plans, plan)
	}
	completedPlans, err := botmodel.CompleteStoryboardLyricShotPlans(len(lyrics), plans)
	if err != nil {
		return "", err
	}
	for index, plan := range completedPlans {
		indexes := make([]any, len(plan.LineIndexes))
		for lineIndex, value := range plan.LineIndexes {
			indexes[lineIndex] = value
		}
		shots[index].(map[string]any)["lyric_line_indexes"] = indexes
	}
	return botmodel.BuildStoryboardLyricsLRCFromInput(lyricsInput, completedPlans)
}

func normalizeStoryboardLyricLineIndexes(value any, maxLine int, minLine int) []any {
	seen := map[int]struct{}{}
	indexes := make([]int, 0)
	items, ok := storyboardValueItems(value)
	if !ok {
		return []any{}
	}
	for _, raw := range items {
		index, ok := integerValue(raw)
		if !ok || index < 1 || (maxLine > 0 && index > maxLine) || index < minLine {
			continue
		}
		if _, exists := seen[index]; exists {
			continue
		}
		seen[index] = struct{}{}
		indexes = append(indexes, index)
	}
	sort.Ints(indexes)
	result := make([]any, 0, len(indexes))
	for _, index := range indexes {
		result = append(result, index)
	}
	return result
}

func storyboardShotDurations(value any, contract storyboardGenerationContract) (int, int, error) {
	capture, err := normalizeStoryboardShotDuration(value, contract)
	if err != nil {
		return 0, 0, err
	}
	duration := capture
	if len(contract.DurationOptions) > 0 && !botmodel.StoryboardUsesAudioFirst(contract.WorkType) {
		planned, _ := integerValue(value)
		duration = min(capture, max(contract.MinShotDuration, planned))
	}
	return duration, capture, nil
}

func normalizeStoryboardShotDuration(value any, contract storyboardGenerationContract) (int, error) {
	duration, ok := integerValue(value)
	if !ok {
		return 0, fmt.Errorf("duration 必须是整数")
	}
	if len(contract.DurationOptions) > 0 {
		for _, option := range contract.DurationOptions {
			if duration <= option {
				return option, nil
			}
		}
		return contract.MaxShotDuration, nil
	}
	if duration < contract.MinShotDuration {
		return contract.MinShotDuration, nil
	}
	if duration > contract.MaxShotDuration {
		return 0, fmt.Errorf(
			"duration %d 秒超过本次允许的最大时长 %d 秒",
			duration,
			contract.MaxShotDuration,
		)
	}
	return duration, nil
}

func normalizeStoryboardSpeech(
	value any,
	shotIndex int,
	usedIDs map[string]struct{},
	materialTypes map[string]string,
	materialIDLookup map[string]string,
	shotMaterialIDs map[string]struct{},
) []any {
	items := storyboardSpeechItems(value)
	result := make([]any, 0, len(items))
	for index, item := range items {
		row, ok := item.(map[string]any)
		if !ok {
			if text, textOK := item.(string); textOK {
				row = map[string]any{"kind": "narration", "text": text}
			} else {
				continue
			}
		}
		text := requiredString(row, "text")
		if text == "" {
			continue
		}
		id := uniqueStoryboardID(requiredString(row, "id"), fmt.Sprintf("speech-%d-%d", shotIndex+1, index+1), usedIDs)
		kind := normalizeStoryboardSpeechKind(requiredString(row, "kind"))
		characterID := resolveStoryboardMaterialID(requiredString(row, "character_id"), materialIDLookup)
		if kind == "" {
			if characterID != "" {
				kind = "dialogue"
			} else {
				kind = "narration"
			}
		}
		startTime, ok := numberValue(row["start_time"])
		if !ok || startTime < 0 {
			startTime = 0
		} else {
			startTime = math.Round(startTime*1000) / 1000
		}
		subtitleEnabled, _ := row["subtitle_enabled"].(bool)
		normalized := map[string]any{
			"id":               id,
			"kind":             kind,
			"text":             text,
			"start_time":       startTime,
			"subtitle_enabled": subtitleEnabled,
			"subtitle_text":    requiredString(row, "subtitle_text"),
		}
		if end, ok := numberValue(row["end_time"]); ok && end > startTime {
			normalized["end_time"] = math.Round(end*1000) / 1000
		}
		if kind == "dialogue" {
			mode := normalizeStoryboardSpeakerMode(requiredString(row, "speaker_mode"))
			if speaker := storyboardOffscreenSpeaker(row); speaker != "" {
				normalized["character_id"] = ""
				normalized["speaker_mode"] = mode
				normalized["offscreen_speaker"] = speaker
				result = append(result, normalized)
				continue
			}
			if materialTypes[characterID] != "character" {
				characterID = singleStoryboardCharacterID(shotMaterialIDs, materialTypes)
			}
			if _, exists := shotMaterialIDs[characterID]; (!exists && mode == "visible") || materialTypes[characterID] != "character" {
				normalized["kind"] = "narration"
				result = append(result, normalized)
				continue
			}
			normalized["character_id"] = characterID
			normalized["speaker_mode"] = mode
		}
		result = append(result, normalized)
	}
	return result
}

func normalizeStoryboardMaterials(value any) ([]any, map[string]string, map[string]string, error) {
	items, ok := storyboardValueItems(value)
	if !ok {
		return nil, nil, nil, fmt.Errorf("materials 必须是素材数组")
	}
	result := make([]any, 0, len(items))
	materialTypes := make(map[string]string, len(items))
	materialIDLookup := make(map[string]string, len(items)*2)
	materialNames := make(map[string]struct{}, len(items))
	materialIDs := make(map[string]struct{}, len(items))
	for index, item := range items {
		row, ok := item.(map[string]any)
		if !ok {
			return nil, nil, nil, fmt.Errorf("素材 %d 格式无效", index+1)
		}
		materialType := normalizeStoryboardMaterialType(requiredString(row, "type"))
		if materialType == "" {
			return nil, nil, nil, fmt.Errorf("素材 %d 的 type 必须是 character、scene 或 prop", index+1)
		}
		id := uniqueStoryboardID(requiredString(row, "id"), fmt.Sprintf("%s-%d", materialType, index+1), materialIDs)
		name := firstStoryboardText(
			normalizeStoryboardMaterialName(requiredString(row, "name")),
			fmt.Sprintf("%s%d", storyboardMaterialTypeLabel(materialType), index+1),
		)
		name = uniqueStoryboardName(name, materialNames)
		prompt := firstStoryboardText(requiredString(row, "prompt"), fmt.Sprintf("%s的清晰素材设定图", name))
		voice := requiredString(row, "voice")
		referenceKeys := normalizeStoryboardReferenceKeys(row["reference_keys"])
		if materialType != "character" {
			voice = ""
		}
		materialTypes[id] = materialType
		materialIDLookup[storyboardLookupKey(id)] = id
		materialIDLookup[storyboardLookupKey(name)] = id
		result = append(result, map[string]any{
			"id":             id,
			"type":           materialType,
			"name":           name,
			"prompt":         prompt,
			"voice":          voice,
			"reference_keys": referenceKeys,
		})
	}
	return result, materialTypes, materialIDLookup, nil
}

// StoryboardPreferredVoiceMode reports an explicit request or a shared setting before a video source is chosen.
func StoryboardPreferredVoiceMode(requestInput map[string]any) string {
	for _, mode := range []string{botmodel.StoryboardVoiceModeNative, botmodel.StoryboardVoiceModeDialogue, botmodel.StoryboardVoiceModeNarration, botmodel.StoryboardVoiceModeOff} {
		if storyboardPromptExplicitlyRequestsVoiceMode(requestInput, mode, "") {
			return mode
		}
	}
	if mode := strings.ToLower(requiredString(requestInput, "storyboard_setting_voice_mode")); botmodel.IsStoryboardVoiceMode(mode) {
		return mode
	}
	return ""
}

func storyboardRequestedVoiceMode(contract storyboardGenerationContract, input, requestInput map[string]any) string {
	voiceMode := contract.defaultVoiceMode()
	setting := strings.ToLower(requiredString(requestInput, "storyboard_setting_voice_mode"))
	if botmodel.IsStoryboardVoiceMode(setting) {
		voiceMode = setting
	}
	suggested := strings.ToLower(requiredString(mapField(input, "production_plan"), "voice_mode"))
	if botmodel.IsStoryboardVoiceMode(suggested) && (setting == "" && contract.VideoAudioMode == "" || storyboardPromptExplicitlyRequestsVoiceMode(requestInput, suggested, voiceMode)) {
		voiceMode = suggested
	}
	return voiceMode
}

func storyboardPromptExplicitlyRequestsVoiceMode(requestInput map[string]any, modelVoiceMode, settingVoiceMode string) bool {
	if modelVoiceMode == "" || modelVoiceMode == settingVoiceMode {
		return false
	}
	text := strings.ToLower(strings.Join([]string{
		requiredString(requestInput, "prompt"),
		requiredString(mapField(requestInput, storyboardScreenplayInputKey), "production_request"),
	}, "\n"))
	if strings.TrimSpace(text) == "" {
		return false
	}
	switch modelVoiceMode {
	case botmodel.StoryboardVoiceModeDialogue:
		return strings.Contains(text, "对白配音") || strings.Contains(text, "外配") || strings.Contains(text, "dialogue") || strings.Contains(text, "独立配音") || strings.Contains(text, "另行配音") || strings.Contains(text, "统一音色") || strings.Contains(text, "锁音色") || strings.Contains(text, "锁定音色")
	case botmodel.StoryboardVoiceModeNarration:
		return strings.Contains(text, "独白") || strings.Contains(text, "旁白") || strings.Contains(text, "纯解说")
	case botmodel.StoryboardVoiceModeNative:
		return strings.Contains(text, "视频原声") || strings.Contains(text, "同期声") || strings.Contains(text, "原声对白")
	case botmodel.StoryboardVoiceModeOff:
		return strings.Contains(text, "无配音") || strings.Contains(text, "不要配音") || strings.Contains(text, "不配音") || strings.Contains(text, "静音")
	default:
		return false
	}
}

func normalizeStoryboardReferenceKeys(value any) []any {
	items := storyboardStringItems(value)
	result := make([]any, 0, len(items))
	seen := make(map[string]struct{}, len(items))
	for _, key := range items {
		if _, exists := seen[key]; exists {
			continue
		}
		seen[key] = struct{}{}
		result = append(result, key)
	}
	return result
}

func normalizeStoryboardMaterialIDs(
	value any,
	materialTypes map[string]string,
	materialIDLookup map[string]string,
) ([]any, map[string]struct{}) {
	items := storyboardStringItems(value)
	result := make([]any, 0, len(items))
	seen := make(map[string]struct{}, len(items))
	for _, value := range items {
		id := resolveStoryboardMaterialID(value, materialIDLookup)
		if _, exists := materialTypes[id]; !exists {
			continue
		}
		if _, exists := seen[id]; exists {
			continue
		}
		seen[id] = struct{}{}
		result = append(result, id)
	}
	return result, seen
}

func storyboardValueItems(value any) ([]any, bool) {
	switch current := value.(type) {
	case nil:
		return []any{}, true
	case []any:
		return current, true
	case map[string]any:
		return []any{current}, true
	default:
		return nil, false
	}
}

func storyboardSpeechItems(value any) []any {
	if text, ok := value.(string); ok {
		return []any{text}
	}
	items, ok := storyboardValueItems(value)
	if !ok {
		return []any{}
	}
	return items
}

func storyboardStringItems(value any) []string {
	var raw []any
	switch current := value.(type) {
	case nil:
		return []string{}
	case string:
		raw = []any{current}
	case []string:
		raw = make([]any, 0, len(current))
		for _, item := range current {
			raw = append(raw, item)
		}
	case []any:
		raw = current
	default:
		return []string{}
	}
	result := make([]string, 0, len(raw))
	for _, item := range raw {
		text, ok := item.(string)
		text = strings.TrimSpace(text)
		if ok && text != "" {
			result = append(result, text)
		}
	}
	return result
}

func uniqueStoryboardID(preferred string, fallback string, used map[string]struct{}) string {
	base := firstStoryboardText(preferred, fallback, "item")
	candidate := base
	for suffix := 2; ; suffix++ {
		if _, exists := used[candidate]; !exists {
			used[candidate] = struct{}{}
			return candidate
		}
		candidate = fmt.Sprintf("%s-%d", base, suffix)
	}
}

func uniqueStoryboardName(preferred string, used map[string]struct{}) string {
	base := firstStoryboardText(preferred, "未命名素材")
	candidate := base
	for suffix := 2; ; suffix++ {
		key := storyboardLookupKey(candidate)
		if _, exists := used[key]; !exists {
			used[key] = struct{}{}
			return candidate
		}
		candidate = fmt.Sprintf("%s %d", base, suffix)
	}
}

func storyboardLookupKey(value string) string {
	return strings.ToLower(normalizeStoryboardMaterialName(value))
}

func resolveStoryboardMaterialID(value string, lookup map[string]string) string {
	value = strings.TrimSpace(value)
	if id := lookup[storyboardLookupKey(value)]; id != "" {
		return id
	}
	return value
}

func normalizeStoryboardMaterialType(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "character", "role", "person", "角色", "人物":
		return "character"
	case "scene", "location", "environment", "场景", "地点", "环境":
		return "scene"
	case "prop", "object", "item", "道具", "物品":
		return "prop"
	default:
		return ""
	}
}

func storyboardMaterialTypeLabel(materialType string) string {
	switch materialType {
	case "character":
		return "角色"
	case "scene":
		return "场景"
	default:
		return "道具"
	}
}

func normalizeStoryboardSpeechKind(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "dialogue", "dialog", "speech", "对白", "台词":
		return "dialogue"
	case "narration", "narrator", "voiceover", "voice_over", "旁白", "解说":
		return "narration"
	default:
		return ""
	}
}

func storyboardOffscreenSpeaker(line map[string]any) string {
	if requiredString(line, "speaker_mode") == "offscreen" && requiredString(line, "character_id") == "" {
		return requiredString(line, "offscreen_speaker")
	}
	return ""
}

func normalizeStoryboardSpeakerMode(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "visible", "onscreen", "on_screen", "出镜", "画内":
		return "visible"
	default:
		return "offscreen"
	}
}

func singleStoryboardCharacterID(materialIDs map[string]struct{}, materialTypes map[string]string) string {
	characterID := ""
	for id := range materialIDs {
		if materialTypes[id] != "character" {
			continue
		}
		if characterID != "" {
			return ""
		}
		characterID = id
	}
	return characterID
}

func firstStoryboardText(values ...string) string {
	for _, value := range values {
		if text := strings.TrimSpace(value); text != "" {
			return text
		}
	}
	return ""
}

func normalizeStoryboardMaterialName(value string) string {
	return strings.TrimSpace(strings.TrimLeft(strings.TrimSpace(value), "@#"))
}

func requiredString(row map[string]any, key string) string {
	value, ok := stringField(row, key)
	if !ok {
		return ""
	}
	return value
}

func stringField(row map[string]any, key string) (string, bool) {
	value, exists := row[key]
	if !exists {
		return "", false
	}
	text, ok := value.(string)
	if !ok {
		return "", false
	}
	return strings.TrimSpace(text), true
}

func integerValue(value any) (int, bool) {
	number, ok := numberValue(value)
	if !ok || math.Trunc(number) != number {
		return 0, false
	}
	return int(number), true
}

func numberValue(value any) (float64, bool) {
	switch current := value.(type) {
	case float64:
		return current, !math.IsNaN(current) && !math.IsInf(current, 0)
	case float32:
		parsed := float64(current)
		return parsed, !math.IsNaN(parsed) && !math.IsInf(parsed, 0)
	case int:
		return float64(current), true
	case int64:
		return float64(current), true
	case json.Number:
		parsed, err := current.Float64()
		return parsed, err == nil && !math.IsNaN(parsed) && !math.IsInf(parsed, 0)
	case string:
		parsed, err := strconv.ParseFloat(strings.TrimSpace(current), 64)
		return parsed, err == nil && !math.IsNaN(parsed) && !math.IsInf(parsed, 0)
	default:
		return 0, false
	}
}

// StoryboardReactionCut allows the previous line to ring out under the picture cut.
func StoryboardReactionCut(previous, next map[string]any) bool {
	handoff := mapField(next, "handoff")
	lead, _ := numberValue(handoff["sound_lead_ms"])
	if next["match_previous"] != true || next["continue_previous"] == true || handoff["match_action"] == true ||
		lead != 0 || requiredString(mapField(next, "continuity_state"), "time_jump") != "" {
		return false
	}
	lines, _ := storyboardValueItems(next["speech"])
	for _, raw := range lines {
		line, _ := raw.(map[string]any)
		if requiredString(line, "text") == "" {
			continue
		}
		start, ok := numberValue(line["start_time"])
		if !ok || start < 0.4 {
			return false
		}
	}
	lines, _ = storyboardValueItems(previous["speech"])
	return slices.ContainsFunc(lines, func(raw any) bool {
		line, _ := raw.(map[string]any)
		return requiredString(line, "kind") == "dialogue" && requiredString(line, "text") != ""
	})
}

// storyboardNeedsDialogueVoiceLock reports whether a recurring speaking character
// appears across non-consecutive shots or across a cut while every speaking shot stays
// compatible with single-speaker ADR dubbing (<=10s, 1 visible speaker per shot).
func storyboardNeedsDialogueVoiceLock(shots []any) bool {
	if len(shots) < 2 {
		return false
	}
	lastShot := map[string]int{}
	recurring := false
	for index, raw := range shots {
		shot, _ := raw.(map[string]any)
		speech, _ := storyboardValueItems(shot["speech"])
		speaker := ""
		for _, item := range speech {
			line, _ := item.(map[string]any)
			if requiredString(line, "kind") != "dialogue" || requiredString(line, "speaker_mode") == "offscreen" || requiredString(line, "text") == "" {
				continue
			}
			id := requiredString(line, "character_id")
			if id == "" {
				continue
			}
			if speaker != "" && speaker != id {
				return false
			}
			speaker = id
		}
		if speaker == "" {
			continue
		}
		if duration, _ := numberValue(shot["duration"]); duration > 10 {
			return false
		}
		if prevIdx, seen := lastShot[speaker]; seen {
			if index > prevIdx+1 || shot["continue_previous"] != true {
				recurring = true
			}
		}
		lastShot[speaker] = index
	}
	return recurring
}

// ValidateStoryboardDialogue checks the single audio input used by externally voiced shots.
func ValidateStoryboardDialogue(document map[string]any) error {
	if requiredString(mapField(document, "production_plan"), "voice_mode") != botmodel.StoryboardVoiceModeDialogue {
		return nil
	}
	shots, _ := storyboardValueItems(document["shots"])
	for index, raw := range shots {
		shot, _ := raw.(map[string]any)
		speech, _ := storyboardValueItems(shot["speech"])
		speaker := ""
		for _, item := range speech {
			line, _ := item.(map[string]any)
			if requiredString(line, "kind") != "dialogue" || requiredString(line, "speaker_mode") == "offscreen" {
				continue
			}
			id := requiredString(line, "character_id")
			if speaker != "" && speaker != id {
				return fmt.Errorf("镜头 %d 的外部对白只能绑定一名出镜说话人", index+1)
			}
			speaker = id
		}
		if duration, _ := numberValue(shot["duration"]); speaker != "" && duration > 10 {
			return fmt.Errorf("镜头 %d 的出镜配音对白不能超过 10 秒", index+1)
		}
	}
	return nil
}

func ResolveStoryboardContinuity(document map[string]any) error {
	shots, _ := storyboardValueItems(document["shots"])
	chapterConnection := requiredString(mapField(document, "chapter_boundary"), "connection")
	for index, value := range shots {
		shot, _ := value.(map[string]any)
		state := mapField(shot, "continuity_state")
		jump := strings.TrimSpace(requiredString(state, "time_jump"))
		sharesChapterBoundary := index == 0 && (chapterConnection == "continue" || chapterConnection == "match")
		if jump != "" && (shot["continue_previous"] == true || shot["match_previous"] == true || sharesChapterBoundary) {
			return fmt.Errorf("镜头 %d 已安排换场或跳时，不能沿用上一镜的画面", index+1)
		}
	}
	return nil
}

// InferStoryboardVoiceGender infers "男声" or "女声" from character voice/prompt metadata.
func InferStoryboardVoiceGender(text string) string {
	male := 0
	for _, k := range []string{"男声", "男性", "男生", "男人", "男主", "男友", "老公", "大叔", "少年", "青年男", "爷爷", "父亲", "爸爸", "哥哥", "弟弟", "先生", "硬朗", "厚重", "福叔", "迪伦", "埃里克", "瑞恩", "艾登", "男中音", "男主播", "阳光青年", "书卷青年", "爽朗青年", "青年", "男"} {
		if strings.Contains(text, k) {
			male++
		}
	}
	female := 0
	for _, k := range []string{"女声", "女性", "女生", "女人", "女主", "女友", "老婆", "少女", "女孩", "姐姐", "御姐", "甜妹", "妈妈", "奶奶", "母亲", "小姐", "女士", "清丽", "女中音", "薇薇安", "瑟琳娜", "小野杏", "素熙", "女"} {
		if strings.Contains(text, k) {
			female++
		}
	}
	if male > female {
		return "男声"
	}
	if female > male {
		return "女声"
	}
	return ""
}

func resolveStoryboardVoiceOption(current, hint string, options []string, fallbackIndex int) string {
	if len(options) == 0 {
		return current
	}
	trimmed := strings.TrimSpace(current)
	if trimmed != "" {
		if slices.Contains(options, trimmed) {
			return trimmed
		}
		for _, option := range options {
			if strings.Contains(trimmed, option) || strings.Contains(option, trimmed) {
				return option
			}
		}
	}
	desc := strings.TrimSpace(trimmed + " " + hint)
	candidates := options
	if gender := InferStoryboardVoiceGender(desc); gender != "" {
		var matched []string
		for _, option := range options {
			if InferStoryboardVoiceGender(option) == gender {
				matched = append(matched, option)
			}
		}
		if len(matched) > 0 {
			candidates = matched
		}
	}
	accented := []string{"北京", "四川", "美式", "日系", "韩系"}
	wantsAccent := false
	for _, k := range accented {
		if strings.Contains(desc, k) {
			wantsAccent = true
			break
		}
	}
	if !wantsAccent {
		var standard []string
		for _, option := range candidates {
			hasAccent := false
			for _, k := range accented {
				if strings.Contains(option, k) {
					hasAccent = true
					break
				}
			}
			if !hasAccent {
				standard = append(standard, option)
			}
		}
		if len(standard) > 0 {
			candidates = standard
		}
	}
	if desc != "" {
		traits := [][]string{
			{"温柔", "温润", "温暖", "亲切", "柔和", "治愈"},
			{"阳光", "清爽", "爽朗", "清亮", "明亮", "清丽", "轻快", "活泼", "元气"},
			{"低沉", "磁性", "沉稳", "成熟", "醇厚", "厚重", "硬朗", "大叔", "御姐"},
			{"少年", "少女", "青春", "年轻", "青年"},
			{"爷爷", "奶奶", "慈祥", "年长"},
			{"书卷", "知性", "清冷", "干练"},
		}
		bestScore := 0
		var best []string
		for _, option := range candidates {
			score := 0
			for _, group := range traits {
				descHit, optHit := false, false
				for _, k := range group {
					if strings.Contains(desc, k) {
						descHit = true
					}
					if strings.Contains(option, k) {
						optHit = true
					}
				}
				if descHit && optHit {
					score++
				}
			}
			if score > bestScore {
				bestScore = score
				best = []string{option}
			} else if score == bestScore && score > 0 {
				best = append(best, option)
			}
		}
		if len(best) > 0 {
			candidates = best
		}
	}
	return candidates[fallbackIndex%len(candidates)]
}
