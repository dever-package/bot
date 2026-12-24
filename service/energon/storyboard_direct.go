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

type storyboardCuts struct {
	betweenShots bool
	forbidden    bool
}

func storyboardCutPolicy(contract storyboardGenerationContract, request map[string]any) storyboardCuts {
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
	if singleTake || forbidden && !exception {
		return storyboardCuts{forbidden: true}
	}
	return storyboardCuts{betweenShots: storyboardRequiresIndependentShots(contract.WorkType) || requestedCuts}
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

const (
	storyboardTransform = "transform"
	storyboardBeatCut   = "beat_cut"
)

// 镜内转场和相邻两个生成片段的衔接分别规划。
func StoryboardHasInternalCut(shot map[string]any) bool {
	return shot["internal_cut"] == storyboardTransform || shot["internal_cut"] == storyboardBeatCut
}

func (c storyboardGenerationContract) canUseNativeMusic(request map[string]any) bool {
	return c.WorkType != botmodel.StoryboardWorkTypeMV && c.WorkType != botmodel.StoryboardWorkTypeReading &&
		(c.VideoAudioMode == "" || c.VideoAudioMode == botmodel.VideoAudioModeNative) &&
		c.SoundtrackDurationMS == 0 && !storyboardHasSoundtrack(request["storyboard_references"])
}

func storyboardDirectPrompt(c storyboardGenerationContract, request map[string]any) (string, error) {
	profile := strings.TrimSpace(storyboardProfiles[c.WorkType])
	if profile == "" {
		return "", fmt.Errorf("作品类型缺少创作规则")
	}
	prompt := "你是导演。保留原文事实、人物、台词与停顿，简略创意只补必要情境。" + profile
	prompt += `
先在 storyline 按原序排整场。依原文和人物关系定基调，亲近的人一出场就熟络自在，原有隔阂照演。双方各有主动，一方的回应改变另一方的下一步。用表情、动作和回应传情。独处回应眼前事物，空镜留空。
分别安排走位和机位。先让人物走得通，再选能看清过程的位置。穿越边界写谁让路、谁先过、谁跟进，镜头从哪侧跟到哪侧。交接拍清接触与松手，交接后保持归属。对坐交代相对方位，追逐并行留足前路，脚部动作露脚。按真实尺度取景，够用就稳住。
再按自然实时速度分到各镜 events，把每个人的动作拍到指定位置、姿态和结果。用户指定的镜次、动作顺序和终点姿态照办。留足行动时间，只做必要过渡，通道让开后保持畅通。短动作做完接着演，长动作可跨镜。尊重原定停顿、慢动作、静止和卡点。
用户明确要求的动作从发生前拍起。首个事件先定 take，从发起者一侧看清发起者与作用对象。起拍和接点都要看得见下一步所需的通道或接触处。遮挡解除后才露出另一侧。material_ids 列全镜素材，后来入画者随动作带出辨识特征。
按指定视角拍。旁观机位按人物关系安排视线。仅明确手持自拍用一臂距离前摄随人移动，持机前臂出画，画外设备不进 material_ids。保留现场声，省去画面文字、字幕和水印。
`
	if storyboardRequiresIndependentShots(c.WorkType) {
		prompt += "混剪独立快切，continue_previous 和 match_previous 均为 false。"
	} else {
		prompt += "同场默认沿真实末帧续拍，连续穿行相邻区域仍属同场，continue_previous=true。接住情绪、动作进度和运镜方向速度。仅换场、跳时或明确要求才切镜。同场换机位仅 match_previous=true，匹配站位、视线、动作与道具，双人对话留对方前景。首镜和换场两项均为 false。"
	}
	prompt += "同机位复用 camera_setup_id，连通区域共用一个主场景。整段路线跨区域就选同侧跟拍，依整场走位定机位。用户指定的拍法优先。"
	if c.WorkType == botmodel.StoryboardWorkTypeMV {
		prompt += "events 不写对白。" + storyboardLyricsRules
	} else {
		if c.WorkType == botmodel.StoryboardWorkTypeShort || c.WorkType == botmodel.StoryboardWorkTypeDrama {
			prompt += "只给梗概时，生活交流创作贴合关系的简短对白，边行动边接话。有原词照演，指定无对白、默戏和空镜留空。"
		}
		prompt += "对白原句随触发动作写进 action，speech 按顺序记原词和镜内秒数。每镜最多一名出镜发言人且不超过10秒，走动时保留前路，静态对话用中近景拍清脸和口型。换人续拍，听者回应。旁白用 kind=narration，人物闭嘴。"
	}
	prompt += storyboardVoiceModeRule(c) + "默认画幅" + botmodel.StoryboardDefaultAspectRatio(c.WorkType) + "。"
	if storyboardCutPolicy(c, request).forbidden {
		prompt += "不切镜，internal_cut=none。"
	} else {
		prompt += "internal_cut 默认 none 不切镜。变装转场用 transform，起手、全遮挡硬切、揭晓，禁止渐变融化。镜内卡点快切用 beat_cut，写重拍动作和机位变化。transform 末项事件的 after 写揭晓后的定妆画面。"
	}
	prompt += "仅定身份的参考图归角色，镜头用 ai_image。仅要求从原图直接起拍时用 ref_image 并填镜头 reference_keys，变装与混剪优先。"
	if c.canUseNativeMusic(request) {
		prompt += "无台词变装或卡点尽量单段完成，单段默认 native 节奏纯音乐，禁配乐用 off，speech 留空，不加推销。"
	}
	prompt += "按主音轨节奏编排，多段统一配乐，events 不写配乐。"
	if c.WorkType != botmodel.StoryboardWorkTypeMV {
		voice := strings.ToLower(requiredString(request, "storyboard_setting_voice_mode"))
		if botmodel.IsStoryboardVoiceMode(voice) {
			prompt += "共用设定默认 voice_mode=" + voice + "，用户明确切换时除外。"
			if botmodel.StoryboardVoiceModeUsesExternalTTS(voice) && len(c.VoiceOptions) == 0 {
				prompt += "新角色 voice 留空或填系统音色名。"
			}
		} else {
			voice = c.defaultVoiceMode()
		}
		if len(c.VoiceOptions) > 0 {
			if botmodel.StoryboardVoiceModeUsesExternalTTS(voice) {
				prompt += "narrator_voice 和外配角色 voice 按题材与人物选系统音色枚举值，无旁白或非角色留空。"
			} else {
				prompt += "narrator_voice 选系统音色枚举值，无旁白留空。"
			}
		}
	}
	prompt += fmt.Sprintf("每镜 duration 为 %d–%d 秒整数。", c.MinShotDuration, c.MaxShotDuration)
	if c.TargetDuration > 0 {
		prompt += fmt.Sprintf("本次制作主音轨 %.3f 秒至 %.3f 秒（共 %.3f 秒），必须完整覆盖，shots 为 %d 至 %d 个。", float64(c.RangeStartMS)/1000, float64(c.RangeEndMS)/1000, float64(c.TimelineDurationMS)/1000, c.MinShotCount, c.MaxShotCount)
	} else {
		prompt += "用户指定全片总时长时，全部镜头时长之和须贴合。"
	}
	return prompt, nil
}

func storyboardDirectContract(c storyboardGenerationContract, request, chapter map[string]any) (powerOutputContract, error) {
	prompt, err := storyboardDirectPrompt(c, request)
	if err != nil {
		return powerOutputContract{}, err
	}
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
	isMV := c.WorkType == botmodel.StoryboardWorkTypeMV
	audioFirst := botmodel.StoryboardUsesAudioFirst(c.WorkType)
	minShots, maxShots := 1, botmodel.StoryboardMaxShots
	if c.TargetDuration > 0 {
		minShots, maxShots = c.MinShotCount, c.MaxShotCount
	}
	duration := map[string]any{"type": "integer", "minimum": c.MinShotDuration, "maximum": c.MaxShotDuration}
	if len(c.DurationOptions) > 0 {
		duration["enum"] = c.DurationOptions
	}
	speech := map[string]any{"id": text, "kind": enum("dialogue", "narration"), "character_id": text, "speaker_mode": enum("visible", "offscreen"), "offscreen_speaker": text, "text": text, "start_time": seconds, "end_time": seconds}
	event := map[string]any{
		"after":  map[string]any{"type": "string", "description": "动作落点，接上句只补新位置、朝向或持物。已写完整时直接摘用原句结尾，不复述。"},
		"at":     map[string]any{"type": "number", "minimum": 0, "description": "本镜起始秒数，从0递增，小于本镜 duration。"},
		"action": map[string]any{"type": "string", "description": "人物行动与回应，台词随动作。一个动作只写一次，已发生的不重演。特殊运镜只写当下变化。"},
	}
	visibleAtStart := array(text)
	visibleAtStart["description"] = "只列从机位能看见的素材 ID，含可见环境。排除被挡住和稍后才出现的主体。"
	take := object(map[string]any{
		"opening_space":       map[string]any{"type": "string", "minLength": 1, "description": "从发起者所在一侧拍空景。写可见边界、前路和物体初态，按后续动作定景别和光色，不写人。"},
		"visible_at_start":    visibleAtStart,
		"camera_path":         enum("侧后方同侧跟拍，人物停下时稳住", "侧前方同侧退拍，人物停下时稳住", "同侧平行跟拍，人物停下时稳住", "构图够用时稳住，人物走出取景范围时同侧跟进", ""),
		"before_first_action": map[string]any{"type": "string", "minLength": 1, "description": "首帧与动作的共同起点。只摆 visible_at_start 中的主体，写朝向、姿态、持物，画外的人名不写。空镜写景物初态。"},
	})
	mapField(mapField(take, "properties"), "camera_path")["description"] = "整次拍摄共用。按全程走位选择。指定固定机位、特殊运镜或自拍时，本字段留空，拍法写在 action 内。"
	take["required"] = []any{"opening_space", "visible_at_start", "before_first_action", "camera_path"}
	event["take"] = map[string]any{"type": "array", "maxItems": 1, "items": take, "description": "全片开场、换场或切机位的第一项事件填一幅完整起拍画面，取景与初态必填。后续动作和末帧续拍填空数组。"}
	shot := map[string]any{
		"id": text, "duration": duration, "camera_setup_id": text,
		"match_previous": flag, "continue_previous": flag, "material_ids": array(text),
	}
	if isMV {
		shot["lyric_line_indexes"] = array(map[string]any{"type": "integer", "minimum": 1})
	}
	shot["reference_keys"] = array(text)
	shot["keyframe_mode"] = enum("ai_image", "ref_image")
	shot["internal_cut"] = enum("none", storyboardTransform, storyboardBeatCut)
	narratorVoiceSchema := text
	if !isMV && len(c.VoiceOptions) > 0 {
		narratorVoiceSchema = enum(append([]string{""}, c.VoiceOptions...)...)
	}
	fields := map[string]any{"title": text, "summary": text, "storyline": object(map[string]any{"setup": text, "development": text, "payoff": text}), "aspect_ratio": text, "visual_mode": enum("photoreal", "stylized"), "style_prompt": text, "narrator_voice": narratorVoiceSchema, "production_plan": object(map[string]any{"voice_mode": enum("native", "dialogue", "narration", "off")}), "target_shot_count": map[string]any{"type": "integer", "minimum": minShots, "maximum": maxShots}}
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
	stylized := false
	if defs, _ := storyboardValueItems(request[botmodel.StoryboardMaterialsInputKey]); len(defs) > 0 {
		ids, actors := []string{}, []string{""}
		for _, raw := range defs {
			m, ok := raw.(map[string]any)
			if !ok {
				return powerOutputContract{}, fmt.Errorf("共用设定格式无效")
			}
			id := requiredString(m, "id")
			ids = append(ids, id)
			if m["visual_mode"] == botmodel.StoryboardVisualModeStylized {
				stylized = true
			}
			if m["type"] == "character" {
				actors = append(actors, id)
			}
		}
		shot["material_ids"] = array(enum(ids...))
		visibleAtStart["items"] = enum(ids...)
		speech["character_id"] = enum(actors...)
		prompt += "仅引用共用设定 ID，沿用已有空间布局与通行关系。"
	} else {
		materialVoiceSchema := text
		effectiveVoice := strings.ToLower(requiredString(request, "storyboard_setting_voice_mode"))
		if !botmodel.IsStoryboardVoiceMode(effectiveVoice) {
			effectiveVoice = c.defaultVoiceMode()
		}
		if !isMV && len(c.VoiceOptions) > 0 && effectiveVoice == botmodel.StoryboardVoiceModeDialogue {
			materialVoiceSchema = enum(append([]string{""}, c.VoiceOptions...)...)
		}
		material := map[string]any{"id": text, "name": text, "type": enum("character", "scene", "prop"), "prompt": text, "voice": materialVoiceSchema}
		if audioFirst {
			material["reference_keys"] = array(text)
		}
		fields["materials"] = array(object(material))
		prompt += "materials 跨镜复用 ID。" + storyboardMaterialDirection
	}
	if !stylized {
		prompt += "photoreal 首帧像实拍视频截帧，日常真人保留自然环境光、明暗差、真实皮肤质感与可辨环境，避免棚拍磨皮。电影遵循指定光影与景深，风格化沿用原画风。"
	}
	if isMV {
		shot["speech"] = map[string]any{"type": "array", "maxItems": 0, "items": text}
	} else {
		shot["speech"] = array(object(speech))
	}
	eventSchema := object(event)
	eventSchema["required"] = []any{"at", "take", "action", "after"}
	story := mapField(fields, "storyline")
	story["required"] = []any{"setup", "development", "payoff"}
	story["description"] = "按整场先排戏。setup 交代动机、站位、遮挡，development 排先后、回应、人物路线与摄影机路线，payoff 交代到达的位置与结果。"
	shot["events"] = map[string]any{"type": "array", "minItems": 1, "items": eventSchema}
	fields["shots"] = array(object(shot))
	mapField(fields, "shots")["minItems"] = minShots
	mapField(fields, "shots")["maxItems"] = maxShots
	return powerOutputContract{Type: "分镜脚本", Strict: true, Description: "先排 storyline，再输出 target_shot_count 和对应的 shots。", Prompt: prompt, Schema: object(fields), Normalize: func(out, in map[string]any) (map[string]any, error) { return normalizeStoryboardOutput(out, in, c) }}, nil
}

// Events belong to their shot. A long movement may continue across shots, but
// its next step cannot be shifted into a different shot by a duration edit.
type storyboardEvent struct {
	take          map[string]any
	action, after string
}

func storyboardShotEvents(value any, duration int) ([]storyboardEvent, error) {
	rows, _ := value.([]any)
	if len(rows) == 0 {
		return nil, fmt.Errorf("缺少本镜动作")
	}
	events := make([]storyboardEvent, len(rows))
	var last float64
	for i, raw := range rows {
		event, _ := raw.(map[string]any)
		at, ok := numberValue(event["at"])
		action, after := requiredString(event, "action"), requiredString(event, "after")
		if !ok || at < last || at >= float64(duration) || action == "" || after == "" {
			return nil, fmt.Errorf("事件 %d 缺少动作、落点或镜内时间无效", i+1)
		}
		last = at
		frames, valid := event["take"].([]any)
		if !valid || len(frames) > 1 {
			return nil, fmt.Errorf("事件 %d 起拍画面格式无效", i+1)
		}
		if len(frames) == 1 {
			take, valid := frames[0].(map[string]any)
			if !valid || i != 0 {
				return nil, fmt.Errorf("起拍画面只属于首个事件")
			}
			events[i].take = take
		}
		events[i].action, events[i].after = action, after
	}
	return events, nil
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
	cuts := storyboardCutPolicy(c, request)
	voice := storyboardRequestedVoiceMode(c, input, request)
	shared, _ := storyboardValueItems(request[botmodel.StoryboardMaterialsInputKey])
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
		shot, err := directStoryboardShot(row, shots, connection, i == 0 && hasMirror, len(shared) > 0, c, cuts, voice, types, lookup, lines)
		if err != nil {
			return nil, fmt.Errorf("镜头 %d：%w", i+1, err)
		}
		shot["id"] = uniqueStoryboardID(requiredString(row, "id"), fmt.Sprintf("shot-%d", i+1), used)
		shots = append(shots, shot)
	}
	return shots, nil
}

// The director supplies a single performance. Only this projection writes the
// editable prompts, both during streaming and when the storyboard is saved.
func storyboardTakePrompts(events []storyboardEvent, continued, supplied bool) (image, video string, err error) {
	take := events[0].take
	parts := make([]string, 0, 2*len(events)+1)
	if take != nil {
		stage, stageOK := stringField(take, "opening_space")
		pose, poseOK := stringField(take, "before_first_action")
		if !stageOK || !poseOK {
			return "", "", fmt.Errorf("缺少起拍空间或初始状态")
		}
		if !continued {
			if !supplied && (stage == "" || pose == "") {
				return "", "", fmt.Errorf("新拍镜头缺少取景或初始状态")
			}
			image = storyboardProductionJoin(stage, pose)
			if !supplied {
				parts = append(parts, "起始画面："+image)
			}
		}
	} else if !continued && !supplied {
		return "", "", fmt.Errorf("新拍镜头的首个事件缺少起拍画面")
	}
	// Each visible result belongs to its own action, never to the opening frame.
	for _, event := range events {
		parts = append(parts, event.action)
		if !strings.Contains(event.action, strings.TrimRight(event.after, "。！？!?")) {
			parts = append(parts, event.after)
		}
	}
	return image, strings.Join(parts, "\n"), nil
}

func directStoryboardShot(row map[string]any, shots []any, connection string, mirror, shared bool, c storyboardGenerationContract, cuts storyboardCuts, voice string, types, lookup map[string]string, lines map[string]struct{}) (map[string]any, error) {
	i := len(shots)
	id := requiredString(row, "id")
	camera, cameraOK := stringField(row, "camera_setup_id")
	match, mok := row["match_previous"].(bool)
	cont, cok := row["continue_previous"].(bool)
	rawIDs, idsOK := row["material_ids"].([]any)
	speech, sok := row["speech"].([]any)
	if id == "" || !cameraOK || !mok || !cok || !idsOK || !sok {
		return nil, fmt.Errorf("导演镜头字段不完整")
	}
	duration, ok := integerValue(row["duration"])
	if !ok || duration < c.MinShotDuration || duration > c.MaxShotDuration || len(c.DurationOptions) > 0 && !slices.Contains(c.DurationOptions, duration) {
		return nil, fmt.Errorf("单镜时长无效：%v", row["duration"])
	}
	events, err := storyboardShotEvents(row["events"], duration)
	if err != nil {
		return nil, err
	}
	ids, set := normalizeStoryboardMaterialIDs(rawIDs, types, lookup)
	ids, set = pruneStoryboardExtraScenes(ids, set, types, false)
	take := events[0].take
	beat := events[len(events)-1].after
	refKeys := normalizeStoryboardReferenceKeys(row["reference_keys"])
	lyricIndexes := []any{}
	if c.WorkType == botmodel.StoryboardWorkTypeMV {
		lyricIndexes = normalizeStoryboardLyricLineIndexes(row["lyric_line_indexes"], 0, 0)
	}
	soundPolicy := botmodel.StoryboardSoundPolicyForWorkType(c.WorkType)
	normalizedSpeech := []any{}
	if soundPolicy.GeneratedSpeech {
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
		normalizedSpeech = normalizeStoryboardSpeech(speech, i, lines, types, lookup, set)
	}
	cut, specified := row["internal_cut"]
	if specified && cut != "none" && !StoryboardHasInternalCut(row) {
		return nil, fmt.Errorf("镜内切换方式无效")
	}
	if cuts.forbidden && StoryboardHasInternalCut(row) && !mirror {
		return nil, fmt.Errorf("镜内切换与连续拍摄要求冲突")
	}
	usesRefImage := requiredString(row, "keyframe_mode") == "ref_image"
	if usesRefImage && len(refKeys) == 0 && !mirror {
		return nil, fmt.Errorf("使用原图首帧需要指定参考图")
	}
	if i == 0 || storyboardRequiresIndependentShots(c.WorkType) {
		match, cont = false, false
	} else if connection != "" {
		match, cont = connection == "match", connection == "continue"
	} else {
		prev := shots[i-1].(map[string]any)
		_, prior := normalizeStoryboardMaterialIDs(prev["material_ids"], types, lookup)
		same := !storyboardIntroducesScene(prior, set, types)
		if !same {
			// A tracking shot can enter a separately defined area without a cut.
			cont, match = cont && !usesRefImage, false
		} else if usesRefImage {
			cont = false
			if !cuts.betweenShots && storyboardShouldMatchPrevious(prior, set, types) {
				match = true
			}
		} else if !cuts.betweenShots {
			cont = true
		} else if !cont && storyboardShouldMatchPrevious(prior, set, types) {
			match = true
		}
		if cont {
			match = false
		}
	}
	continued := cont || (i == 0 && connection == "continue")
	image, video, err := storyboardTakePrompts(events, continued, usesRefImage || mirror)
	if err != nil {
		return nil, err
	}
	shotImageMode := botmodel.StoryboardShotImageFirstFrame
	endFraming := ""
	if cut == storyboardTransform {
		endFraming = beat
		shotImageMode = botmodel.StoryboardShotImageFirstLast
	}
	entry := ""
	path := requiredString(take, "camera_path")
	if continued && i > 0 {
		previous := shots[i-1].(map[string]any)
		entry = requiredString(mapField(previous, "continuity_state"), "exit")
		path = requiredString(previous, "camera_instruction")
	}
	shot := map[string]any{"id": id, "order": i + 1, "duration": duration, "beat": beat, "description": beat, "image_prompt": image, "start_framing": image, "video_prompt": video, "camera_setup_id": camera, "match_previous": match, "continue_previous": cont, "material_ids": ids, "speech": normalizedSpeech, "end_framing": endFraming, "spatial_layout": "", "camera_instruction": path, "shot_image_mode": shotImageMode, "shared_end_shot_id": "", "continuity_anchor": "", "continuity_state": map[string]any{"entry": entry, "exit": beat}, "captions": []any{}, "transition": "", "transition_type": "none", "transition_duration_ms": 0, "lyric_line_indexes": lyricIndexes, "reference_keys": refKeys, "handoff": map[string]any{}}
	if !shared && !continued && !usesRefImage && !mirror {
		shot["spatial_layout"] = storyboardProductionJoin(requiredString(take, "opening_space"))
	}
	if take != nil {
		visible, ok := take["visible_at_start"].([]any)
		if !ok {
			return nil, fmt.Errorf("缺少起拍可见素材")
		}
		_, opening := normalizeStoryboardMaterialIDs(visible, types, lookup)
		var later []any
		for _, id := range ids {
			if _, present := opening[id.(string)]; !present {
				later = append(later, id)
			}
		}
		if len(later) > 0 {
			shot["entering_material_ids"] = later
		}
	}
	if StoryboardHasInternalCut(row) {
		shot["internal_cut"] = cut
	}
	for _, k := range []string{"edit", "keyframe_mode", "first_frame", "reference_image"} {
		if v, ok := row[k]; ok {
			shot[k] = v
		}
	}
	if cont {
		delete(shot, "first_frame")
		delete(shot, "reference_image")
		shot["keyframe_mode"] = "continue_last_frame"
	}
	if scene, ok := row["scene_index"]; ok {
		shot["scene_index"] = scene
	}
	if i > 0 && voice == "native" && StoryboardReactionCut(shots[i-1].(map[string]any), shot) {
		mapField(shot, "handoff")["reaction_cut"] = true
	}
	return shot, nil
}
