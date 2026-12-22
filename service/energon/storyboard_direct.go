package energon

import (
	"fmt"
	botmodel "github.com/dever-package/bot/model/energon"
	"maps"
	"math"
	"regexp"
	"slices"
	"strings"
)

const storyboardCutInstruction = `切(?:换)?镜头?|正反打|反打|切(?:到|入|成|至)?(?:特写|近景|反面)|(?:切换|变换)(?:机位|视角)|多机位(?:切换|交替)`

var storyboardCameraCutRequest = regexp.MustCompile(storyboardCutInstruction + `|\b(?:hard cut|reverse shot|cut to|switch angles)\b`)
var storyboardNoCameraCut = regexp.MustCompile(`(?:不要|不能|禁止|严禁|避免|不许|不必|无需|不)(?:再|随意|突然|直接)?\s*(?:` + storyboardCutInstruction + `)|\b(?:(?:do\s+not|don['’]t|never)\s+(?:(?:hard\s+)?cut(?:\s+to)?|switch\s+angles|(?:use\s+)?(?:a\s+)?reverse\s+shot)|no cuts?)\b`)
var storyboardSingleTake = regexp.MustCompile(`一镜到底|\b(?:single take|one take)\b`)
var storyboardQuotedDialogue = regexp.MustCompile(`“[^”]*”|‘[^’]*’|「[^」]*」|『[^』]*』|"[^"\n]*"|(?:^|[^\p{L}\p{N}])'[^'\n]+'`)
var storyboardCutException = regexp.MustCompile(`(?:但是|不过|但|除非|\b(?:but|however|unless)\b)`)

func storyboardAllowsCuts(contract storyboardGenerationContract, request map[string]any) bool {
	text := strings.ToLower(strings.Join([]string{requiredString(request, "prompt"), requiredString(mapField(request, storyboardScreenplayInputKey), "production_request")}, "。"))
	text = storyboardQuotedDialogue.ReplaceAllString(text, " ")
	text = storyboardCutException.ReplaceAllString(text, "；$0")
	forbidden, exception := false, false
	requestedCuts := false
	singleTake := storyboardSingleTake.MatchString(text)
	for _, clause := range strings.FieldsFunc(text, storyboardPropClauseBoundary) {
		clause = strings.TrimSpace(clause)
		if storyboardNoCameraCut.MatchString(clause) {
			forbidden = true
		} else if storyboardCameraCutRequest.MatchString(clause) {
			requestedCuts = true
			if match := storyboardCutException.FindStringIndex(clause); match != nil && match[0] == 0 {
				exception = true
			}
		}
	}
	return !singleTake && (!forbidden || exception) && (!botmodel.StoryboardUsesDirectShots(contract.WorkType) || requestedCuts)
}

func storyboardPropClauseBoundary(r rune) bool {
	return strings.ContainsRune("，,。；;！？\n", r)
}
func validateStoryboardShotSpeechOverlap(lines []any, lookup map[string]string) error {
	type window struct{ start, end float64 }
	bySpeaker := map[string][]window{}
	for _, raw := range lines {
		line, _ := raw.(map[string]any)
		if requiredString(line, "text") == "" {
			continue
		}
		speaker := "narration"
		if normalizeStoryboardSpeechKind(requiredString(line, "kind")) == "dialogue" {
			id := resolveStoryboardMaterialID(requiredString(line, "character_id"), lookup)
			speaker = "dialogue:" + firstStoryboardText(id, storyboardOffscreenSpeaker(line))
		}
		start, _ := numberValue(line["start_time"])
		end, _ := numberValue(line["end_time"])
		for _, existing := range bySpeaker[speaker] {
			if start < existing.end && existing.start < end {
				return fmt.Errorf("同一发言人同镜台词「%s」的时间重叠，请依次安排发声", requiredString(line, "text"))
			}
		}
		bySpeaker[speaker] = append(bySpeaker[speaker], window{start, end})
	}
	return nil
}

func storyboardDirectContract(c storyboardGenerationContract, request, chapter map[string]any) (powerOutputContract, error) {
	text := map[string]any{"type": "string"}
	flag := map[string]any{"type": "boolean"}
	seconds := map[string]any{"type": "number", "minimum": 0}
	enum := func(values ...string) map[string]any { return map[string]any{"type": "string", "enum": values} }
	array := func(items any) map[string]any { return map[string]any{"type": "array", "items": items} }
	object := func(fields map[string]any) map[string]any {
		keys := slices.Sorted(maps.Keys(fields))
		required := make([]any, 0, len(keys))
		for _, k := range keys {
			if k != "shots" && k != "target_shot_count" {
				required = append(required, k)
			}
		}
		if fields["shots"] != nil {
			required = append(required, "target_shot_count", "shots")
		}
		return map[string]any{"type": "object", "properties": fields, "additionalProperties": false, "required": required}
	}
	duration := map[string]any{"type": "integer", "minimum": c.MinShotDuration, "maximum": c.MaxShotDuration}
	if len(c.DurationOptions) > 0 {
		duration["enum"] = c.DurationOptions
	}
	speech := map[string]any{"id": text, "kind": enum("dialogue", "narration"), "character_id": text, "speaker_mode": enum("visible", "offscreen"), "offscreen_speaker": text, "text": text, "start_time": seconds, "end_time": seconds}
	shot := map[string]any{"id": text, "beat": text, "duration": duration, "camera_setup_id": text, "match_previous": flag, "continue_previous": flag, "material_ids": array(text), "image_prompt": text, "video_prompt": text}
	fields := map[string]any{"title": text, "summary": text, "storyline": object(map[string]any{"setup": text, "development": text, "payoff": text}), "aspect_ratio": text, "visual_mode": enum("photoreal", "stylized"), "style_prompt": text, "narrator_voice": text, "production_plan": object(map[string]any{"voice_mode": enum("native", "dialogue", "narration", "off")}), "target_shot_count": map[string]any{"type": "integer", "minimum": 1, "maximum": botmodel.StoryboardMaxShots}}
	prompt := "你是电影导演。忠实保留剧本事实、人物、台词原词与停顿；一句话创意补足可拍的情境、反应和必要口语。按片场与生活常理写清可拍的实体空间、站位与朝向，让遮蔽、内外边界和人物状态一眼自洽；有对白镜头保持胸部以上中近景让脸部清晰，优先四分之三脸相对或过肩借位、避免中景纯侧脸开口，5秒单镜只安排1人发言；让视线、情绪和环境对人物的影响可见，暗示的持物入场即落实，交接后保持归属。同一场景默认用连续长镜头（continue_previous=true）靠运镜、微推、平移或跟拍自然推进，不要无故硬切；仅换场景、跳时或明确要求切镜时才切。确需同场切镜（match_previous=true）时，新首帧必须紧承上一镜结束瞬间的站位、视线、动作进度与道具造型，双人对手戏优先用过肩或带入对方肩部、侧影等前景参照，不要突兀切丢对方。每镜 image_prompt 写首帧构图、光色与姿态，续拍可空；video_prompt 写单镜连贯动作、运镜、神态互动与环境声（不内部切镜），不写“0.6秒后开口”这类起口秒数，有台词时写清说话人、语气、原词、说完闭嘴与听者反应。两段各约120–200字，可直接交给图像和视频模型。speech 按镜内秒数记完整对白或旁白，每镜最多一名出镜发言人且不超过10秒。复用同机位 camera_setup_id。同场换机位仅 match_previous=true，沿真实末帧续拍仅 continue_previous=true，首镜、换场均为 false。" + storyboardVoiceModeRule(c) + "默认画幅" + botmodel.StoryboardDefaultAspectRatio(c.WorkType) + "。" + storyboardProfiles[c.WorkType]
	if chapter != nil {
		parts, _ := storyboardValueItems(mapField(chapter, "screenplay")["parts"])
		if len(parts) == 0 {
			return powerOutputContract{}, fmt.Errorf("已保存剧本缺少场次")
		}
		shot["scene_index"] = map[string]any{"type": "integer", "minimum": 1, "maximum": len(parts)}
		prompt += "storyboard_screenplay.screenplay.parts 中 description 是已保存的剧本唯一依据。遵循 storyboard_screenplay.production_request，target_duration 是该场全部镜头的时长预算。顺序完整覆盖场次，scene_index 从1起，遵循场间连接、时长、说话人和原词，source_passages 只供追溯。" + fmt.Sprintf("最后一个镜头必须属于第 %d 场。", len(parts))
	} else if request["storyboard_previous"] != nil {
		fields["previous_connection"] = enum("reset", "match", "continue")
		prompt += "previous_connection 按前章末镜选换场 reset、换机位 match 或续拍 continue。"
	}
	if defs, _ := storyboardValueItems(request[botmodel.StoryboardMaterialsInputKey]); len(defs) > 0 {
		ids, actors := []string{}, []string{""}
		for _, raw := range defs {
			m, ok := raw.(map[string]any)
			if !ok {
				return powerOutputContract{}, fmt.Errorf("共用设定格式无效")
			}
			id := requiredString(m, "id")
			ids = append(ids, id)
			if m["type"] == "character" {
				actors = append(actors, id)
			}
		}
		shot["material_ids"] = array(enum(ids...))
		speech["character_id"] = enum(actors...)
		prompt += "仅引用共用设定 ID。"
	} else {
		fields["materials"] = array(object(map[string]any{"id": text, "name": text, "type": enum("character", "scene", "prop"), "prompt": text, "voice": text}))
		prompt += "materials 只写稳定外观、够站人行动的实体空间结构与声线，跨镜复用 ID。"
	}
	shot["speech"] = array(object(speech))
	fields["shots"] = array(object(shot))
	mapField(fields, "shots")["minItems"] = 1
	mapField(fields, "shots")["maxItems"] = botmodel.StoryboardMaxShots
	return powerOutputContract{Type: "分镜脚本", Strict: true, Description: "先输出 target_shot_count，再按拍摄顺序输出 shots。", Prompt: prompt, Schema: object(fields), Normalize: func(out, in map[string]any) (map[string]any, error) { return normalizeStoryboardOutput(out, in, c) }}, nil
}

func normalizeDirectShots(input, request map[string]any, c storyboardGenerationContract, types, lookup map[string]string) ([]any, error) {
	rows, ok := input["shots"].([]any)
	if !ok || len(rows) == 0 || len(rows) > botmodel.StoryboardMaxShots {
		return nil, fmt.Errorf("分镜列表无效")
	}
	connections, err := storyboardSavedSceneConnections(rows, request)
	if err != nil {
		return nil, err
	}
	shots := make([]any, 0, len(rows))
	used := map[string]struct{}{}
	lines := map[string]struct{}{}
	cuts := storyboardAllowsCuts(c, request)
	voice := storyboardRequestedVoiceMode(c, input, request)
	hasMirror := len(rows) > 1 && requiredString(request, "_storyboard_shot_edit") != ""
	for i, raw := range rows {
		row, _ := raw.(map[string]any)
		connection := ""
		if i == 0 {
			connection = requiredString(input, "previous_connection")
		}
		if connections != nil {
			connection = connections[i]
		}
		shot, err := directStoryboardShot(row, shots, connection, i == 0 && hasMirror, c, cuts, voice, types, lookup, lines)
		if err != nil {
			return nil, fmt.Errorf("镜头 %d：%w", i+1, err)
		}
		shot["id"] = uniqueStoryboardID(requiredString(row, "id"), fmt.Sprintf("shot-%d", i+1), used)
		shots = append(shots, shot)
	}
	return shots, nil
}
func directStoryboardShot(row map[string]any, shots []any, connection string, mirror bool, c storyboardGenerationContract, cuts bool, voice string, types, lookup map[string]string, lines map[string]struct{}) (map[string]any, error) {
	i := len(shots)
	id := requiredString(row, "id")
	beat := requiredString(row, "beat")
	image, imageOK := stringField(row, "image_prompt")
	video := requiredString(row, "video_prompt")
	camera, cameraOK := stringField(row, "camera_setup_id")
	match, mok := row["match_previous"].(bool)
	cont, cok := row["continue_previous"].(bool)
	rawIDs, idsOK := row["material_ids"].([]any)
	speech, sok := row["speech"].([]any)
	if id == "" || beat == "" || video == "" || !imageOK || !cameraOK || !mok || !cok || !idsOK || !sok {
		return nil, fmt.Errorf("导演镜头字段不完整")
	}
	duration, ok := integerValue(row["duration"])
	if !ok || duration < c.MinShotDuration || duration > c.MaxShotDuration || len(c.DurationOptions) > 0 && !slices.Contains(c.DurationOptions, duration) {
		return nil, fmt.Errorf("单镜时长无效：%v", row["duration"])
	}
	ids, set := normalizeStoryboardMaterialIDs(rawIDs, types, lookup)
	speech = slices.Clone(speech)
	for j, raw := range speech {
		line, ok := raw.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("第 %d 句语音格式无效", j+1)
		}
		line = maps.Clone(line)
		speech[j] = line
		start, _ := numberValue(line["start_time"])
		end, _ := numberValue(line["end_time"])
		start = min(max(math.Round(start*1000)/1000, 0), max(0, float64(duration)-0.1))
		end = min(float64(duration), math.Round(end*1000)/1000)
		if end <= start {
			end = min(float64(duration), start+0.1)
		}
		line["start_time"], line["end_time"] = start, end
	}
	if !mirror {
		if err := validateStoryboardShotSpeechOverlap(speech, lookup); err != nil {
			return nil, err
		}
	}
	normalizedSpeech := normalizeStoryboardSpeech(speech, i, lines, types, lookup, set)
	if i == 0 {
		match, cont = false, false
	} else if connection != "" {
		match, cont = connection == "match", connection == "continue"
	} else {
		prev := shots[i-1].(map[string]any)
		_, prior := normalizeStoryboardMaterialIDs(prev["material_ids"], types, lookup)
		same := !storyboardIntroducesScene(prior, set, types)
		if !same {
			cont, match = false, false
		} else if !cuts {
			cont = true
		} else if !cont && storyboardShouldMatchPrevious(prior, set, types) {
			match = true
		}
		if cont {
			match = false
		}
	}
	if image == "" && !cont && !mirror && !(i == 0 && connection == "continue") {
		return nil, fmt.Errorf("缺少首帧提示词")
	}
	shot := map[string]any{"id": id, "order": i + 1, "duration": duration, "beat": beat, "description": beat, "image_prompt": image, "start_framing": image, "video_prompt": video, "camera_setup_id": camera, "match_previous": match, "continue_previous": cont, "material_ids": ids, "speech": normalizedSpeech, "end_framing": "", "spatial_layout": "", "camera_instruction": "", "shot_image_mode": "first_frame", "shared_end_shot_id": "", "continuity_anchor": "", "continuity_state": map[string]any{"entry": "", "exit": ""}, "captions": []any{}, "transition": "", "transition_type": "none", "transition_duration_ms": 0, "lyric_line_indexes": []any{}, "reference_keys": []any{}, "handoff": map[string]any{}}
	if scene, ok := row["scene_index"]; ok {
		shot["scene_index"] = scene
	}
	if i > 0 && voice == "native" && StoryboardReactionCut(shots[i-1].(map[string]any), shot) {
		mapField(shot, "handoff")["reaction_cut"] = true
	}
	return shot, nil
}
