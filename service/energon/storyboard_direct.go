package energon

import (
	"fmt"
	botmodel "github.com/dever-package/bot/model/energon"
	"maps"
	"math"
	"regexp"
	"slices"
	"strconv"
	"strings"
)

const storyboardCutInstruction = `切(?:换)?镜头?|正反打|反打|切(?:到|入|成|至)?(?:特写|近景|反面)|(?:切换|变换)(?:机位|视角)|多机位(?:切换|交替)`

var storyboardCameraCutRequest = regexp.MustCompile(storyboardCutInstruction + `|\b(?:hard cut|reverse shot|cut to|switch angles)\b`)
var storyboardNoCameraCut = regexp.MustCompile(`(?:不要|不能|禁止|严禁|避免|不许|不必|无需|不)(?:再|随意|突然|直接)?\s*(?:` + storyboardCutInstruction + `)|\b(?:(?:do\s+not|don['’]t|never)\s+(?:(?:hard\s+)?cut(?:\s+to)?|switch\s+angles|(?:use\s+)?(?:a\s+)?reverse\s+shot)|no cuts?)\b`)
var storyboardSingleTake = regexp.MustCompile(`一镜到底|\b(?:single take|one take)\b`)
var storyboardQuotedDialogue = regexp.MustCompile(`“[^”]*”|‘[^’]*’|「[^」]*」|『[^』]*』|"[^"\n]*"|(?:^|[^\p{L}\p{N}])'[^'\n]+'`)
var storyboardCutException = regexp.MustCompile(`(?:但是|不过|但|除非|\b(?:but|however|unless)\b)`)

// Explicit total and count are a single measurement. Do not infer them from
// isolated time mentions, dialogue, or a collection of scene lengths.
var storyboardLengthAndCount = regexp.MustCompile(`(?i)(?:^|[^0-9.约近])([1-9][0-9]*)\s*(?:秒|seconds?|s)\s*[,，、/·]?\s*([1-9][0-9]*)\s*(?:个?镜(?:头)?|shots?\b)`)

func storyboardDurationsReachable(options []int, count, total int) bool {
	if count <= 0 || total <= 0 {
		return false
	}
	reachable := make([]bool, total+1)
	reachable[0] = true
	for step := 0; step < count; step++ {
		next := make([]bool, total+1)
		anyReachable := false
		for sum, ok := range reachable {
			if !ok {
				continue
			}
			for _, d := range options {
				if sum+d <= total {
					next[sum+d] = true
					anyReachable = true
				}
			}
		}
		if !anyReachable {
			return false
		}
		reachable = next
	}
	return reachable[total]
}

func storyboardLengthConstraint(c storyboardGenerationContract, request map[string]any) (int, int) {
	if c.TargetDuration > 0 || request[storyboardScreenplayInputKey] != nil || requiredString(request, "_storyboard_shot_edit") != "" {
		return 0, 0
	}
	text := storyboardQuotedDialogue.ReplaceAllString(requiredString(request, "prompt"), " ")
	matches := storyboardLengthAndCount.FindAllStringSubmatch(text, 2)
	if len(matches) != 1 {
		return 0, 0
	}
	total, err := strconv.Atoi(matches[0][1])
	if err != nil {
		return 0, 0
	}
	count, err := strconv.Atoi(matches[0][2])
	if err != nil || count > botmodel.StoryboardMaxShots || total < count*c.MinShotDuration || total > count*c.MaxShotDuration {
		return 0, 0
	}
	if len(c.DurationOptions) > 0 && !storyboardDurationsReachable(c.DurationOptions, count, total) {
		return 0, 0
	}
	return total, count
}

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

func storyboardRequiresIndependentShots(workType string) bool {
	return workType == botmodel.StoryboardWorkTypeMashup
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
	cuts := storyboardCutPolicy(c, request)
	prompt := "你是电影导演。忠实保留原文事实、人物、顺序、台词原词、画风与结局；一句话创意自然补足生活细节与真实情绪。" + profile + `
先顺清整场故事、人物关系与空间动线，再自然分镜，把真实表演空间留给视频模型：
1. 真实自然：写实按普通手机或现场实拍视频自然截帧，真实白平衡与环境光、背景清晰可辨，不套重暖橙柔光滤镜或奶油虚化，保留真实皮肤纹理、眼下细纹、碎发、衣褶与眉眼嘴角微不对称，不棚拍磨皮；人物互动自然松弛，让对方反应引出下一步。
2. 物理常识与实时节奏：走位、动作与机位符合物理常识，按真人正常步速和语速推进，不慢动作也不硬塞过多动作。
   - 视野与动线同向：续拍穿过出入口或连通空间时，镜头跟在行进者同侧斜后方朝行进方向纵深推进，让人物顺着镜头视线往画面深处移动、已通过边界自然留在镜头后方出画；后续镜头只驱动当前视野内或前方路线上的物体，不对已留在镜头后方出画的物体回头操作或补写动作音效。
   - 接点留人留物、单向稳运镜：续拍段尾不靠大幅摇镜或推死特写把下一镜仍要互动的人物或关键道具甩出画外，且段尾顺着下一镜起手状态停住，不提前做收尾、拿起或离开动作以免下一镜原路退回重做；放置、交接物件与多人互动保持能同时容纳双方及关键物件的稳定中景，确需强调情绪再单向缓推至中近景，不先甩出画再拉远重建；后续镜头带到已放置的关键物件时顺带交代其仍在原位。
   - 相对方位与真实视线：人物交流或情绪回应优先安排面对面、斜对角或一立一坐斜相对方位，避免并排同向面朝镜头；对视或看人看物时写清转头朝向与具体视线落点（如转头直视对方双眼），让头转向与眼神方向一致。画外自拍手机不建素材、不进 material_ids。
   - 肢体冲突一招一果、紧景重反馈：遇到搏斗、推撞、抓捕、逃脱等高速肢体冲突时，每镜只做一至两个明确发力动作与受力结果（如突进推撞护栏、夺物压制、闪避砸墙），不堆叠连续多招拳脚对打或复杂摔技；收紧至过肩或贴身中近景并配轻微手持冲力运镜，借身体背影遮挡直接接触点，重点表现蓄力起势、受击踉跄、喘息与硬质撞击声，非一镜到底要求时爆发瞬间可用 internal_cut="beat_cut" 做干脆的动作切镜。
3. 首帧与视频简洁分工：image_prompt 只写动作发生前的真实静态开场（被遮挡或尚未入画的人和物不提前露面），续拍留空；material_ids 列全镜出现或发言的素材，首帧尚不可见的同步填入 entering_material_ids；video_prompt 直接写清本段谁做什么、说什么、情绪变化与简洁运镜，保留现场声，不加字幕水印，不写生硬的禁令词。
`
	switch {
	case storyboardRequiresIndependentShots(c.WorkType):
		prompt += "混剪独立快切，continue_previous 和 match_previous 均为 false；相邻镜头尽量靠运动方向、视线或前景遮挡自然衔接。"
	case cuts.forbidden:
		prompt += "用户明确要求一镜到底或不切镜：同场与相邻连通空间必须 continue_previous=true 沿真实末帧接演，借推拉摇移、跟拍穿门或前景遮挡自然穿场，internal_cut=none；仅首镜或物理不可达的跨时空大换场为 false，大换场上下镜用同向运镜动势衔接。"
	default:
		prompt += "默认尽量一镜到底，沿真实末帧续拍（continue_previous=true，match_previous=false，整段只生第 1 镜首帧）。相邻或连通空间换场优先通过跟拍穿门、推拉穿越或前景遮挡扫过继续 continue_previous=true 运镜穿过去；仅物理不可达的跨时空/跨地点大换场才用 continue_previous=false 新起首帧，并在上一镜尾段与下一镜开场用同向运镜（推入拉出、仰摇下摇或前景遮挡滑出）做动势衔接。仅用户明确要求切机位时同场可用 continue_previous=false、match_previous=true。首镜均为 false。"
	}
	prompt += "同机位复用 camera_setup_id，连通区域尽量共用一个主场景。"
	if c.WorkType == botmodel.StoryboardWorkTypeMV {
		prompt += "不写对白。" + storyboardLyricsRules
	} else {
		if c.WorkType == botmodel.StoryboardWorkTypeShort || c.WorkType == botmodel.StoryboardWorkTypeDrama {
			prompt += "仅有梗概时按情境写简短自然日常对白，动作能表达就留白。"
		}
		prompt += "video_prompt 里的每句台词都按发声顺序和本镜内 0 至 duration 秒记入 speech（不截断原词，旁白用 narration 且画内人物闭嘴），不写起口秒数。"
	}
	prompt += storyboardVoiceModeRule(c) + "默认画幅" + botmodel.StoryboardDefaultAspectRatio(c.WorkType) + "。"
	if !cuts.forbidden {
		prompt += "internal_cut 默认 none。变装 transform 写起手、全遮挡硬切、揭晓定妆，禁止渐变融化。卡点或动作爆发 beat_cut 写发力起势、撞击或重拍切点与机位变化。"
	}
	prompt += "身份参考归角色，镜头默认 ai_image。从原图起拍用 ref_image 并填 reference_keys，变装与混剪优先。"
	if c.canUseNativeMusic(request) {
		prompt += "无台词变装或卡点尽量单段完成，单段默认 native 节奏纯音乐，禁配乐用 off，speech 留空，不加推销。"
	}
	prompt += "有主音轨时跟随其节奏，多段统一配乐，单镜不写配乐。"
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
		prompt += "duration 是本段秒数，逐段相加须等于指定总时长。未指定时按表演所需安排。"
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
	seconds := map[string]any{"type": "number", "minimum": 0, "description": "本镜内秒数（0 至本镜 duration），整句话在本镜结束前说完。"}
	enum := func(values ...string) map[string]any { return map[string]any{"type": "string", "enum": values} }
	array := func(items any) map[string]any { return map[string]any{"type": "array", "items": items} }
	object := func(fields map[string]any) map[string]any {
		keys := slices.Sorted(maps.Keys(fields))
		required := make([]any, 0, len(keys))
		for _, k := range keys {
			if k != "target_shot_count" && k != "shots" {
				required = append(required, k)
			}
		}
		if fields["shots"] != nil {
			required = append(required, "target_shot_count", "shots")
		}
		return map[string]any{"type": "object", "properties": fields, "additionalProperties": false, "required": required}
	}
	isMV := c.WorkType == botmodel.StoryboardWorkTypeMV
	refs, _ := storyboardValueItems(request["storyboard_references"])
	minShots, maxShots := 1, botmodel.StoryboardMaxShots
	if c.TargetDuration > 0 {
		minShots, maxShots = c.MinShotCount, c.MaxShotCount
	}
	duration := map[string]any{"type": "integer", "minimum": c.MinShotDuration, "maximum": c.MaxShotDuration}
	if len(c.DurationOptions) > 0 {
		duration["enum"] = c.DurationOptions
	}
	if total, count := storyboardLengthConstraint(c, request); count > 0 {
		minShots, maxShots = count, count
		lo := max(c.MinShotDuration, total-(count-1)*c.MaxShotDuration)
		hi := min(c.MaxShotDuration, total-(count-1)*c.MinShotDuration)
		duration["minimum"], duration["maximum"] = lo, hi
		if len(c.DurationOptions) > 0 {
			filtered := slices.DeleteFunc(slices.Clone(c.DurationOptions), func(v int) bool { return v < lo || v > hi })
			if len(filtered) > 0 {
				duration["enum"] = filtered
			}
		}
		prompt += fmt.Sprintf("全片共 %d 秒，%d 镜，每镜可用 %d–%d 秒。", total, count, lo, hi)
	}
	speech := map[string]any{
		"id": text, "kind": enum("dialogue", "narration"), "character_id": text,
		"speaker_mode": enum("visible", "offscreen"), "offscreen_speaker": text,
		"text": text, "start_time": seconds, "end_time": seconds,
	}
	shotMaterials := array(text)
	shotMaterials["description"] = "本镜全程出现、中途入画或发言的全部素材 ID（首帧尚不可见的同步填入 entering_material_ids）。"
	enteringMaterials := array(text)
	enteringMaterials["description"] = "仅新拍首帧时填本镜中途才入画、首帧尚不可见的素材 ID；首帧均可见或续拍填 []。"
	shot := map[string]any{
		"id":                    text,
		"beat":                  map[string]any{"type": "string", "minLength": 1, "description": "本镜一句话概要，供分镜卡片展示。"},
		"duration":              duration,
		"camera_setup_id":       text,
		"match_previous":        flag,
		"continue_previous":     flag,
		"material_ids":          shotMaterials,
		"entering_material_ids": enteringMaterials,
		"image_prompt":          map[string]any{"type": "string", "description": "仅新拍或切机位必填，续拍或 ref_image 留空。写一段完整流畅的静态开场画面：环境与光线、机位景别、首帧可见人物的站位姿态与神情（不含尚未入画者和动作经过）。"},
		"video_prompt":          map[string]any{"type": "string", "minLength": 1, "description": "直接发给视频模型的单镜动态描述：按发生顺序写清动作经过、人物反应互动、自然台词（如有）、简洁运镜与现场声。不重演上段已完成动作，不内部切镜。"},
		"reference_keys":        array(text),
		"keyframe_mode":         enum("ai_image", "ref_image"),
		"internal_cut":          enum("none", storyboardTransform, storyboardBeatCut),
	}
	if isMV {
		shot["lyric_line_indexes"] = array(map[string]any{"type": "integer", "minimum": 1})
		shot["speech"] = map[string]any{"type": "array", "maxItems": 0, "items": text}
	} else {
		shot["speech"] = array(object(speech))
	}
	narratorVoiceSchema := text
	if !isMV && len(c.VoiceOptions) > 0 {
		narratorVoiceSchema = enum(append([]string{""}, c.VoiceOptions...)...)
	}
	fields := map[string]any{
		"title":             text,
		"summary":           text,
		"storyline":         object(map[string]any{"setup": text, "development": text, "payoff": text}),
		"aspect_ratio":      text,
		"visual_mode":       enum("photoreal", "stylized"),
		"style_prompt":      map[string]any{"type": "string", "minLength": 1, "description": storyboardStyleDescription},
		"narrator_voice":    narratorVoiceSchema,
		"production_plan":   object(map[string]any{"voice_mode": enum("native", "dialogue", "narration", "off")}),
		"target_shot_count": map[string]any{"type": "integer", "minimum": minShots, "maximum": maxShots},
	}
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
		ids, nonScenes, actors := []string{}, []string{}, []string{""}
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
			if m["type"] != "scene" {
				nonScenes = append(nonScenes, id)
			}
			if m["type"] == "character" {
				actors = append(actors, id)
			}
		}
		shotMaterials["items"] = enum(ids...)
		if len(nonScenes) > 0 {
			enteringMaterials["items"] = enum(nonScenes...)
		} else {
			enteringMaterials["maxItems"] = 0
		}
		if !isMV {
			speech["character_id"] = enum(actors...)
			shot["speech"] = array(object(speech))
		}
		prompt += "仅引用共用设定 ID，沿用已有外观与空间布局。"
	} else {
		materialVoiceSchema := map[string]any{"type": "string", "description": storyboardMaterialVoiceDescription}
		effectiveVoice := strings.ToLower(requiredString(request, "storyboard_setting_voice_mode"))
		if !botmodel.IsStoryboardVoiceMode(effectiveVoice) {
			effectiveVoice = c.defaultVoiceMode()
		}
		if !isMV && len(c.VoiceOptions) > 0 && effectiveVoice == botmodel.StoryboardVoiceModeDialogue {
			materialVoiceSchema = enum(append([]string{""}, c.VoiceOptions...)...)
		}
		material := map[string]any{
			"id": text, "name": text, "type": enum("character", "scene", "prop"),
			"prompt": map[string]any{"type": "string", "description": storyboardMaterialPromptDescription},
			"voice":  materialVoiceSchema,
		}
		if len(refs) > 0 || botmodel.StoryboardUsesAudioFirst(c.WorkType) {
			material["reference_keys"] = array(text)
		}
		fields["materials"] = array(object(material))
		prompt += "materials 跨镜复用 ID。" + storyboardMaterialDirection
		if !isMV && !botmodel.StoryboardVoiceModeUsesExternalTTS(effectiveVoice) {
			prompt += "原生有声时，每个开口角色都在 materials[].voice 填一句简短稳定声线描述（年龄感、男/女声与语言），跨镜复用。"
		}
	}
	if !stylized {
		prompt += "photoreal 按实拍视频自然截帧设计素材与首帧：真实白平衡与自然环境光、背景可辨不重虚化、保留真实皮肤质感与眼下细纹及碎发衣褶，选一两处自然微不对称神态，不套偶像剧暖橙柔光滤镜和棚拍磨皮。"
	}
	shotSchema := object(shot)
	fields["shots"] = array(shotSchema)
	mapField(fields, "shots")["minItems"] = minShots
	mapField(fields, "shots")["maxItems"] = maxShots
	return powerOutputContract{
		Type:        "分镜脚本",
		Strict:      true,
		Description: "先确定 target_shot_count，再按拍摄顺序自然输出 shots。",
		Prompt:      prompt,
		Schema:      object(fields),
		Normalize:   func(out, in map[string]any) (map[string]any, error) { return normalizeStoryboardOutput(out, in, c) },
	}, nil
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
	totalDuration := 0
	for i, raw := range rows {
		row, _ := raw.(map[string]any)
		connection := ""
		if i == 0 {
			connection = requiredString(input, "previous_connection")
		}
		if connections != nil {
			connection = connections[i]
		}
		shot, err := normalizeDirectShot(row, shots, connection, i == 0 && hasMirror, c, cuts, voice, types, lookup, lines)
		if err != nil {
			return nil, fmt.Errorf("镜头 %d：%w", i+1, err)
		}
		shot["id"] = uniqueStoryboardID(requiredString(row, "id"), fmt.Sprintf("shot-%d", i+1), used)
		dur, _ := integerValue(shot["duration"])
		totalDuration += dur
		shots = append(shots, shot)
	}
	if total, count := storyboardLengthConstraint(c, request); count > 0 && (totalDuration != total || len(shots) != count) {
		return nil, fmt.Errorf("原文指定 %d 秒 %d 镜，实际排为 %d 秒 %d 镜", total, count, totalDuration, len(shots))
	}
	return shots, nil
}

// Preview and final output use the exact same per-shot normalizer.
func normalizeDirectShot(row map[string]any, shots []any, connection string, mirror bool, c storyboardGenerationContract, cuts storyboardCuts, voice string, types, lookup map[string]string, lines map[string]struct{}) (map[string]any, error) {
	i := len(shots)
	id := requiredString(row, "id")
	camera, cameraOK := stringField(row, "camera_setup_id")
	match, mok := row["match_previous"].(bool)
	cont, cok := row["continue_previous"].(bool)
	rawIDs, idsOK := row["material_ids"].([]any)
	image, imageOK := stringField(row, "image_prompt")
	video := requiredString(row, "video_prompt")
	if id == "" || !cameraOK || !mok || !cok || !idsOK || !imageOK || video == "" {
		return nil, fmt.Errorf("导演镜头字段不完整")
	}
	duration, ok := integerValue(row["duration"])
	if !ok || duration < c.MinShotDuration || duration > c.MaxShotDuration || len(c.DurationOptions) > 0 && !slices.Contains(c.DurationOptions, duration) {
		return nil, fmt.Errorf("单镜时长无效：%v", row["duration"])
	}
	declared, members := normalizeStoryboardMaterialIDs(rawIDs, types, lookup)
	ids, set := pruneStoryboardExtraScenes(declared, members, types, false)
	var enteringCandidates []string
	if rawEntering, ok := row["entering_material_ids"].([]any); ok && len(rawEntering) > 0 {
		enteringIDs, _ := normalizeStoryboardMaterialIDs(rawEntering, types, lookup)
		for _, eid := range enteringIDs {
			idStr := eid.(string)
			if types[idStr] == "" || types[idStr] == "scene" {
				continue
			}
			if _, present := set[idStr]; !present {
				ids = append(ids, idStr)
				set[idStr] = struct{}{}
			}
			if !slices.Contains(enteringCandidates, idStr) {
				enteringCandidates = append(enteringCandidates, idStr)
			}
		}
	}
	refKeys := normalizeStoryboardReferenceKeys(row["reference_keys"])
	lyricIndexes := []any{}
	if c.WorkType == botmodel.StoryboardWorkTypeMV {
		lyricIndexes = normalizeStoryboardLyricLineIndexes(row["lyric_line_indexes"], 0, 0)
	}
	soundPolicy := botmodel.StoryboardSoundPolicyForWorkType(c.WorkType)
	normalizedSpeech := []any{}
	if soundPolicy.GeneratedSpeech {
		rawSpeech, _ := storyboardValueItems(row["speech"])
		speech := make([]any, 0, len(rawSpeech))
		for j, raw := range rawSpeech {
			line, ok := raw.(map[string]any)
			if !ok {
				return nil, fmt.Errorf("第 %d 句语音格式无效", j+1)
			}
			line = maps.Clone(line)
			if kind := normalizeStoryboardSpeechKind(requiredString(line, "kind")); kind == "" || kind == "dialogue" {
				cid := resolveStoryboardMaterialID(requiredString(line, "character_id"), lookup)
				if cid != "" && types[cid] == "character" {
					if _, present := set[cid]; !present {
						ids = append(ids, cid)
						set[cid] = struct{}{}
						if normalizeStoryboardSpeakerMode(requiredString(line, "speaker_mode")) != "offscreen" && !slices.Contains(enteringCandidates, cid) {
							enteringCandidates = append(enteringCandidates, cid)
						}
					}
				}
			}
			start, _ := numberValue(line["start_time"])
			end, _ := numberValue(line["end_time"])
			start = math.Round(start*1000) / 1000
			end = math.Round(end*1000) / 1000
			if start < 0 || (end > start && start >= float64(duration)) {
				return nil, fmt.Errorf("第 %d 句语音时间 %.3f–%.3f 超出本镜 %d 秒", j+1, start, end, duration)
			}
			if end > float64(duration) {
				end = float64(duration)
			}
			if end <= start {
				start = min(max(start, 0), float64(duration)-0.1)
				end = min(float64(duration), start+0.1)
			}
			line["start_time"], line["end_time"] = start, end
			speech = append(speech, line)
		}
		if !mirror {
			if err := validateStoryboardShotSpeechOverlap(speech, lookup); err != nil {
				return nil, err
			}
			// Keep consecutive lines by different speakers from overlapping in timestamps.
			prevEnd := -1.0
			for j, raw := range speech {
				line := raw.(map[string]any)
				if requiredString(line, "text") == "" {
					continue
				}
				start, _ := numberValue(line["start_time"])
				end, _ := numberValue(line["end_time"])
				if prevEnd >= 0 && start < prevEnd {
					gapStart := math.Round((prevEnd+0.1)*1000) / 1000
					if gapStart < end {
						start = gapStart
						line["start_time"] = start
					} else if j > 0 {
						prevLine := speech[j-1].(map[string]any)
						prevStart, _ := numberValue(prevLine["start_time"])
						trimmedPrevEnd := math.Round(max(prevStart+0.1, start-0.1)*1000) / 1000
						if trimmedPrevEnd < prevEnd {
							prevLine["end_time"] = trimmedPrevEnd
						}
					}
				}
				if end > prevEnd {
					prevEnd = end
				}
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
		} else if cuts.forbidden || !cuts.betweenShots {
			cont, match = true, false
		} else if cont {
			match = false
		} else if !match && storyboardShouldMatchPrevious(prior, set, types) {
			match = true
		}
	}
	continued := cont || (i == 0 && connection == "continue")
	if continued {
		image = ""
	} else if !usesRefImage && !mirror && image == "" {
		return nil, fmt.Errorf("新拍或切机位镜头缺少首帧画面描述")
	}
	beat := firstStoryboardText(requiredString(row, "beat"), video)
	prevExit := ""
	if i > 0 && (continued || match) {
		prevExit = requiredString(mapField(shots[i-1].(map[string]any), "continuity_state"), "exit")
	}
	shotImageMode := botmodel.StoryboardShotImageFirstFrame
	endFraming := ""
	if cut == storyboardTransform {
		endFraming = beat
		shotImageMode = botmodel.StoryboardShotImageFirstLast
	}
	shot := map[string]any{
		"id":                     id,
		"order":                  i + 1,
		"duration":               duration,
		"beat":                   beat,
		"description":            beat,
		"image_prompt":           image,
		"start_framing":          image,
		"video_prompt":           video,
		"camera_setup_id":        camera,
		"match_previous":         match,
		"continue_previous":      cont,
		"material_ids":           ids,
		"speech":                 normalizedSpeech,
		"end_framing":            endFraming,
		"spatial_layout":         "",
		"camera_instruction":     "",
		"shot_image_mode":        shotImageMode,
		"shared_end_shot_id":     "",
		"continuity_anchor":      "",
		"continuity_state":       map[string]any{"entry": prevExit, "exit": beat},
		"captions":               []any{},
		"transition":             "",
		"transition_type":        "none",
		"transition_duration_ms": 0,
		"lyric_line_indexes":     lyricIndexes,
		"reference_keys":         refKeys,
		"handoff":                map[string]any{},
	}
	if !continued && len(enteringCandidates) > 0 {
		later := make([]any, 0, len(enteringCandidates))
		for _, idStr := range enteringCandidates {
			if _, present := set[idStr]; present && types[idStr] != "scene" {
				later = append(later, idStr)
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
