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
	prompt := "你是导演。忠实保留输入中的事实、人物、原文、台词与停顿。一句话创意自行补足可拍的情境与必要细节。" + profile
	prompt += `
先按整场戏安排人物动机、动作和回应，再按实际进度分镜。一个动作可以跨镜延续，不为凑时长重复起手、停住摆拍或每镜都加转折。保留有剧情作用的停顿和速度变化。
按用户意图、共用设定和参考素材统一画风。先确定谁从哪里拍，首帧和视频视角一致。仅明确手持自拍时用一臂距离的手机前摄视角，持机侧前臂自然出画，手机本身不入画，机位随持机人运动。material_ids 不引用本镜仅用于拍摄的画外设备，镜中反射或他拍可见时才作为道具引用。旁观机位按人物关系安排视线，不让演员无故看镜头。
image_prompt 只写首帧可见的构图、光色、站位、朝向和姿态。新起动作优先选重心自然、能顺势发力的前一刻，避免悬空定格在动作顶点。指定姿态照原意。沿用原图或真实末帧时可留空，从已有姿态和动作进度接演。
景别以拍清关键动作和接触部位为准，跑动留出前方空间，脚部动作须看得见脚。对坐交谈写清面对面或斜对坐的方位和视线，并行、追逐按实际动线。交代必要的遮挡、道具尺度与归属，交接后保持一致。
video_prompt 从首帧之后的变化写起。互动写清谁先做什么、对方受到什么影响后如何回应，表情随事件变化。日常动作默认自然实时速度，保留惯性和重心转移。运镜速度与人物速度分开，慢推不等于慢动作。明确指定的慢动作、卡点或静止按要求拍。构图够用就保持机位。两段按需简写，直接供模型生成，不重复外貌设定，不生成画面文字、字幕或水印。
`
	if storyboardRequiresIndependentShots(c.WorkType) {
		prompt += "混剪采用独立快切（continue_previous=false，match_previous=false）。"
	} else {
		prompt += "同场默认沿真实末帧连续拍摄，仅 continue_previous=true。只在换场、跳时或明确要求时切镜。同场换机位仅 match_previous=true，新首帧紧承上一镜站位、视线、动作进度与道具状态，双人对话保留对方前景参照。首镜和换场均为 false。"
	}
	prompt += "同机位复用 camera_setup_id。单镜只绑定一个主场景素材。"
	if c.WorkType == botmodel.StoryboardWorkTypeMV {
		prompt += "video_prompt 不写对白。" + storyboardLyricsRules
	} else {
		prompt += "speech 按发声顺序、镜内秒数记录全部原词，不截断台词。narration 只用 kind=narration，人物闭嘴表演。每镜最多一名出镜发言人且不超过10秒。换人接话时沿动作续拍，听者用动作回应。出镜说话时让脸和口型清晰，优先中近景、四分之三脸或过肩借位。video_prompt 可写现场声。按 speech 顺序把每句对白放在引发它的动作旁，写清说话人、语气与说完闭嘴，不写起口秒数。"
	}
	prompt += storyboardVoiceModeRule(c) + "默认画幅" + botmodel.StoryboardDefaultAspectRatio(c.WorkType) + "。"
	prompt += "逐镜选择 internal_cut。普通镜填 none，镜内连贯不切镜。变装转场镜填 transform，写清起手、遮挡硬切和揭晓动作，end_framing 写变装后的定妆尾帧，禁止渐变融化。仅需镜内卡点快切时填 beat_cut，写清重拍对应的动作与机位变化。其余镜头 end_framing 留空。遵守一镜到底和禁止切镜要求。变装和混剪优先复用可直接起拍的实拍图。用原图起手时填 keyframe_mode=ref_image 和对应 reference_keys，其余用 ai_image。"
	if c.canUseNativeMusic(request) {
		prompt += "单段无台词变装或卡点作品优先在允许时长内一次完成，没有主音轨时默认用 native 原生节奏纯音乐，speech 留空，不添加解说、痛点或推销。要求无配乐则用 off。"
	}
	prompt += "video_prompt 不另写配乐。已有主音轨按其节奏编排，多段作品仅在全片合成时统一配乐。"
	if settingVoiceMode := strings.ToLower(requiredString(request, "storyboard_setting_voice_mode")); c.WorkType != botmodel.StoryboardWorkTypeMV && botmodel.IsStoryboardVoiceMode(settingVoiceMode) {
		prompt += fmt.Sprintf("当前共用设定默认配音方式为 %s，除非本条输入明确切换，否则 production_plan.voice_mode 填 %s。", settingVoiceMode, settingVoiceMode)
		if botmodel.StoryboardVoiceModeUsesExternalTTS(settingVoiceMode) {
			prompt += "独立配音模式下，新建角色的 voice 留空或填系统配音音色名称，不写自然语言声线描述。"
		}
	}
	if len(c.VoiceOptions) > 0 && c.WorkType != botmodel.StoryboardWorkTypeMV {
		effectiveVoice := strings.ToLower(requiredString(request, "storyboard_setting_voice_mode"))
		if !botmodel.IsStoryboardVoiceMode(effectiveVoice) {
			effectiveVoice = c.defaultVoiceMode()
		}
		if botmodel.StoryboardVoiceModeUsesExternalTTS(effectiveVoice) {
			prompt += "旁白 narrator_voice 与需要外配的角色 voice 必须从系统可用音色枚举中挑选最贴合题材和人物气质的准确名称（不得自编自然语言声线描述），无旁白或非角色留空。"
		} else {
			prompt += "若有旁白，narrator_voice 必须从系统可用音色枚举中挑选准确名称，无旁白留空。"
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
	shot := map[string]any{"id": text, "beat": text, "duration": duration, "camera_setup_id": text, "match_previous": flag, "continue_previous": flag, "material_ids": array(text), "image_prompt": text, "video_prompt": text}
	if isMV {
		shot["lyric_line_indexes"] = array(map[string]any{"type": "integer", "minimum": 1})
	}
	shot["reference_keys"] = array(text)
	shot["keyframe_mode"] = enum("ai_image", "ref_image")
	shot["internal_cut"] = enum("none", storyboardTransform, storyboardBeatCut)
	shot["end_framing"] = text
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
		speech["character_id"] = enum(actors...)
		prompt += "仅引用共用设定 ID。"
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
		prompt += "仅 photoreal 按实拍视频截帧设计首帧。日常真人用自然环境光与真实皮肤质感，保留现场明暗差和可辨的环境，避免棚拍磨皮。按景别选一两处当下可见的细节，如视线刚转回、嘴角不对称的浅笑、重心偏移带动衣褶或侧光落在发梢。视频让这些变化随动作自然延续，不逐项摆拍。电影按指定光影和景深，风格化作品保留原画风。"
	}
	if isMV {
		shot["speech"] = map[string]any{"type": "array", "maxItems": 0, "items": text}
	} else {
		shot["speech"] = array(object(speech))
	}
	fields["shots"] = array(object(shot))
	mapField(fields, "shots")["minItems"] = minShots
	mapField(fields, "shots")["maxItems"] = maxShots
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
	cuts := storyboardCutPolicy(c, request)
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
func directStoryboardShot(row map[string]any, shots []any, connection string, mirror bool, c storyboardGenerationContract, cuts storyboardCuts, voice string, types, lookup map[string]string, lines map[string]struct{}) (map[string]any, error) {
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
	ids, set = pruneStoryboardExtraScenes(ids, set, types, false)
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
			cont, match = false, false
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
	if image == "" && !cont && !mirror && !usesRefImage && !(i == 0 && connection == "continue") {
		return nil, fmt.Errorf("缺少首帧提示词")
	}
	shotImageMode := botmodel.StoryboardShotImageFirstFrame
	endFraming := ""
	if cut == storyboardTransform {
		endFraming = requiredString(row, "end_framing")
		if endFraming == "" && !mirror {
			return nil, fmt.Errorf("首尾帧镜头缺少尾帧提示词")
		}
		shotImageMode = botmodel.StoryboardShotImageFirstLast
	}
	shot := map[string]any{"id": id, "order": i + 1, "duration": duration, "beat": beat, "description": beat, "image_prompt": image, "start_framing": image, "video_prompt": video, "camera_setup_id": camera, "match_previous": match, "continue_previous": cont, "material_ids": ids, "speech": normalizedSpeech, "end_framing": endFraming, "spatial_layout": "", "camera_instruction": "", "shot_image_mode": shotImageMode, "shared_end_shot_id": "", "continuity_anchor": "", "continuity_state": map[string]any{"entry": "", "exit": ""}, "captions": []any{}, "transition": "", "transition_type": "none", "transition_duration_ms": 0, "lyric_line_indexes": lyricIndexes, "reference_keys": refKeys, "handoff": map[string]any{}}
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
