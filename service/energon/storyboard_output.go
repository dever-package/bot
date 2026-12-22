package energon

import (
	"encoding/json"
	"fmt"
	"maps"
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
	singleShotEdit := requiredString(contractContext.RequestInput, "_storyboard_shot_edit") != ""
	isMV := durationContract.WorkType == botmodel.StoryboardWorkTypeMV
	isPromo := durationContract.WorkType == botmodel.StoryboardWorkTypePromo
	if storyboardTracksContinuity(durationContract.WorkType) {
		durationContract.DirectShots = true
		return storyboardDirectContract(durationContract, contractContext.RequestInput, chapter)
	}
	durationContract.EditTimelineState = singleShotEdit && contractContext.RequestInput["_storyboard_edit_timeline_state"] == true
	durationContract.ShotPerformance = true
	prompt, err := storyboardOutputPrompt(durationContract)
	if err != nil {
		return powerOutputContract{}, err
	}
	if chapter != nil {
		prompt += "\n本次只按已保存的 storyboard_screenplay.screenplay.parts 逐场生成镜头，description 是已保存的剧本唯一依据。source_passages 只供追溯，不重新改编，不扩拍后章。锁定原场序、场间连接、动作顺序、说话人、台词原词与停顿。storyboard_previous 仅作第一镜的边界参考：reset 换场；match 继承人物与道具状态但按当前镜头重新构图；continue 沿同一摄影路线，等待上一章视频后取其实际末帧续拍。首镜的内部 match_previous/continue_previous 仍为 false，跨章边界由系统绑定。"
		prompt += "\n保留 storyboard_screenplay.production_request 中适用于本集的时长、声音和字幕要求。每场的 target_duration 是该场全部镜头的时长预算，不是单镜时长。按对白和事件拆成足够多的镜头，完整覆盖整场的动作、对白和结尾，不要只给开场一个短镜。"
	}
	if settingVoiceMode := strings.ToLower(requiredString(contractContext.RequestInput, "storyboard_setting_voice_mode")); !isMV && botmodel.IsStoryboardVoiceMode(settingVoiceMode) {
		prompt += fmt.Sprintf("\n当前分镜关联的共用设定默认配音方式为 %s：除非本条输入明确要求切换其他配音方式，否则 production_plan.voice_mode 填 %s。", settingVoiceMode, settingVoiceMode)
		if botmodel.StoryboardVoiceModeUsesExternalTTS(settingVoiceMode) {
			prompt += "独立配音模式下，新建角色的 voice 留空字符串或填写系统配音音色名称，不要编写自然语言声线描述。"
		}
	}
	schema := storyboardOutputSchema(durationContract)
	properties := schema["properties"].(map[string]any)
	shotSchema := properties["shots"].(map[string]any)["items"].(map[string]any)
	{
		mapField(shotSchema, "properties")["camera_locked"] = map[string]any{"type": "boolean", "description": "本段摄影机保持同一机位、视角和焦距时为 true。固定机位从开场容纳整段表演，人物走动不等于运镜。跟拍时为 false，沿同侧路线取景。"}
		shotSchema["required"] = append(shotSchema["required"].([]any), "camera_locked")
	}
	if chapter != nil {
		screenplay, _ := chapter["screenplay"].(map[string]any)
		parts, _ := storyboardValueItems(screenplay["parts"])
		sceneCount := len(parts)
		if sceneCount == 0 {
			return powerOutputContract{}, fmt.Errorf("已保存剧本缺少场次")
		}
		shotSchema["properties"].(map[string]any)["scene_index"] = map[string]any{"type": "integer", "minimum": 1, "maximum": sceneCount, "description": fmt.Sprintf("对应已保存剧本的场次序号，共 %d 场；按原顺序覆盖，最后一个镜头必须属于第 %d 场。", sceneCount, sceneCount)}
		shotSchema["required"] = append(shotSchema["required"].([]any), "scene_index")
		prompt += fmt.Sprintf("\n已保存剧本共 %d 场，镜头填写 scene_index（1 至 %d），按顺序完整覆盖每场，最后一个镜头必须属于第 %d 场。target_shot_count 是拍摄段数，不是场次数。场次 connection=continue 沿原机位或同一路线续拍；match 换机位但不换时空；reset 换场或跳时。", sceneCount, sceneCount, sceneCount)
	}
	if chapter == nil && contractContext.RequestInput["storyboard_previous"] != nil {
		properties["previous_connection"] = map[string]any{"type": "string", "enum": []any{"reset", "match", "continue"}}
		schema["required"] = append(schema["required"].([]any), "previous_connection")
		prompt += "\n已连接前一份分镜，storyboard_previous 是其真实末镜与素材。必须填写 previous_connection：reset 换场或跳时；match 同场换机位，继承状态并按当前镜头重新构图；continue 沿前章的摄影路线继续，系统绑定上一章视频的实际末帧。只有空间不相通、跳时或确需独立取景时才另起开场。首镜内部 match_previous/continue_previous 仍为 false。"
	}
	if materials, _ := storyboardValueItems(contractContext.RequestInput[botmodel.StoryboardMaterialsInputKey]); len(materials) > 0 {
		// Shared definitions are server-owned. Generate shot references only.
		delete(properties, "materials")
		required := []any{}
		for _, key := range schema["required"].([]any) {
			if key != "materials" {
				required = append(required, key)
			}
		}
		schema["required"] = required
		ids, actors := []any{}, []any{""}
		for _, raw := range materials {
			material := raw.(map[string]any)
			ids = append(ids, material["id"])
			if material["type"] == "character" {
				actors = append(actors, material["id"])
			}
		}
		fields := shotSchema["properties"].(map[string]any)
		fields["material_ids"].(map[string]any)["items"] = map[string]any{"type": "string", "enum": ids}
		speech := fields["speech"].(map[string]any)["items"].(map[string]any)["properties"].(map[string]any)
		speech["character_id"] = map[string]any{"type": "string", "enum": actors}
		prompt += "\nmaterials 由系统绑定，不输出或重写。镜头 material_ids 和非空 character_id 只能用共用设定 ID。只有不入画且没有设定的说话人用 offscreen、空 character_id 和 offscreen_speaker 保留原对白和称呼，不让画内角色代说。"
	}
	description := "提交最终分镜脚本。先确定 target_shot_count，并在任何 shots 内容之前输出该字段；必须完整填写系统定义的字段，不得改变字段名或结构。"
	if durationContract.ShotPerformance {
		fields := mapField(shotSchema, "properties")
		delete(fields, "video_prompt")
		fields["action_cues"] = storyboardPerformanceSchema(map[string]any{"type": "number", "exclusiveMinimum": 0, "maximum": durationContract.MaxShotDuration}, "从本镜 0 秒按实际耗时排。一次操作在目标已实现时结束，收手归在同一拍；随后看见或回应什么另算反应拍，不把反应和调整物件合写。原文要求持物或停顿照原意。")
		required := shotSchema["required"].([]any)
		for i, field := range required {
			if field == "video_prompt" {
				required[i] = "action_cues"
			}
		}
		handoff := mapField(fields, "handoff")
		handoffFields := mapField(handoff, "properties")
		delete(handoffFields, "outgoing")
		handoffFields["outgoing_motion"] = map[string]any{
			"type": "string", "description": "仅续拍或动作匹配时写接点还在动的是谁、往哪动、什么速度；只有相机动就只写相机。不重复静态结束姿势，无运动或收场留空。",
		}
		handoffRequired := handoff["required"].([]string)
		for i, field := range handoffRequired {
			if field == "outgoing" {
				handoffRequired[i] = "outgoing_motion"
			}
		}
	}
	if botmodel.StoryboardUsesAudioFirst(durationContract.WorkType) {
		fields := mapField(shotSchema, "properties")
		text := map[string]any{"type": "string"}
		properties["packaging"] = map[string]any{"type": "object", "properties": map[string]any{"template": map[string]any{"type": "string", "enum": []string{"none", "xhs_lifestyle", "variety_promo", "mv_lyrics"}}, "props": map[string]any{"type": "object"}}, "required": []string{"template", "props"}}
		if !isMV {
			properties["narration_script"] = map[string]any{"type": "array", "items": map[string]any{"type": "object", "properties": map[string]any{"act": text, "text": text, "emotion": text, "voice": text}, "required": []string{"act", "text", "emotion", "voice"}}}
		}
		gain := map[string]any{"type": "number", "minimum": 0, "maximum": 1}
		properties["sfx_cues"] = map[string]any{"type": "array", "items": map[string]any{"type": "object", "properties": map[string]any{"type": map[string]any{"type": "string", "enum": []string{"whoosh", "sub_boom", "chime", "pop", "tick"}}, "time_sec": map[string]any{"type": "number", "minimum": 0}, "volume": gain}, "required": []string{"type", "time_sec", "volume"}}}
		fields["edit"] = map[string]any{"type": "object", "properties": map[string]any{"color_grade": map[string]any{"type": "string", "enum": []string{"none", "cool", "warm", "culinary", "cinema"}}, "flash_in": map[string]any{"type": "boolean"}, "ambience_gain": gain, "transition_type": map[string]any{"type": "string", "enum": []string{"none", "fade", "fadeblack", "fadewhite", "crossfade"}}, "transition_duration_ms": map[string]any{"type": "integer", "minimum": 0, "maximum": 5000}}}
		fields["keyframe_mode"] = map[string]any{"type": "string", "enum": []string{"ai_image", "ref_image"}}
	}
	if isMV || isPromo {
		fields := mapField(shotSchema, "properties")
		shotSchema["required"] = append(shotSchema["required"].([]any), "handoff")
		handoff := mapField(fields, "handoff")
		handoff["required"] = append(handoff["required"].([]string), "camera_path", "match_action")
		if isMV {
			for _, key := range []string{"speech", "captions"} {
				fields[key] = map[string]any{"type": "array", "maxItems": 0, "items": map[string]any{"type": "string"}}
			}
		} else {
			speech := mapField(mapField(fields, "speech"), "items")
			speech["required"] = append(speech["required"].([]any), "character_id", "speaker_mode", "offscreen_speaker")
		}
		delete(mapField(fields, "reference_keys"), "uniqueItems")
		delete(mapField(fields, "lyric_line_indexes"), "uniqueItems")
		if materials := mapField(properties, "materials"); materials != nil {
			delete(mapField(mapField(mapField(materials, "items"), "properties"), "reference_keys"), "uniqueItems")
		}
	}
	return powerOutputContract{
		Type:        "分镜脚本",
		Description: description,
		Strict:      isMV || isPromo,
		Prompt:      prompt,
		Schema:      schema,
		Normalize: func(output map[string]any, requestInput map[string]any) (map[string]any, error) {
			projected, err := projectStoryboardPlanningShots(output, requestInput, durationContract)
			if err != nil {
				return nil, err
			}
			return normalizeStoryboardOutput(projected, requestInput, durationContract)
		},
	}, nil
}

func storyboardPerformanceFrameMode(shot map[string]any, continues, holdsResult bool) string {
	if continues && holdsResult && requiredString(mapField(shot, "handoff"), "outgoing_motion") == "" {
		return botmodel.StoryboardShotImageFirstLast
	}
	return botmodel.NormalizeStoryboardVideoFrameMode(requiredString(shot, "shot_image_mode"))
}

func storyboardFrameSchema() map[string]any {
	return map[string]any{
		"type": "object", "additionalProperties": false, "required": []any{"coverage", "scale", "visible_layout", "subject_to_target"},
		"properties": map[string]any{
			"coverage":          map[string]any{"type": "string", "enum": []any{"route", "action"}, "description": "按主要事件取景。路程本身是事件才选 route；交互从接触前到完成都选 action，拍清物件与目标是分离、接触还是已换支撑。顺带迈步或相机移动不改变分类。反应、静候、空景或指定局部也选 action。"},
			"scale":             map[string]any{"type": "string", "enum": []any{"远景", "全景", "中全景", "中景", "中近景", "近景", "特写", "大特写"}, "description": "选能看清本帧站位与动作的景别；固定机位容纳整条路线，不用缩放表示位移。"},
			"visible_layout":    map[string]any{"type": "string", "minLength": 1, "description": "写本帧从哪侧看、主体相对固定地标在何处。走位让画内看见脚下或运动轨迹、通路和落点方位；跟拍标明哪处地标已到身侧或身后。原地按动作取景，静候不编位移。"},
			"subject_to_target": map[string]any{"type": "string", "minLength": 1, "description": "用已有地标钉住具体落点，不把一整面墙或整张台当成一个点。写主体与该处的当前关系：伸手可及、相隔几步或正经过哪个已有地标；以画得出的间隔代替“尚有一段路”。原地操作写手、物和支点的间隔或接触；静候保留原位，不造目的地、不拉画外物入画。"},
		},
	}
}

func projectStoryboardFramePositions(shot map[string]any) error {
	for _, key := range []string{"start_framing", "end_framing"} {
		frame := mapField(shot, key)
		scale, layout, relation, coverage := requiredString(frame, "scale"), requiredString(frame, "visible_layout"), requiredString(frame, "subject_to_target"), requiredString(frame, "coverage")
		if scale == "" || layout == "" || relation == "" || coverage == "" {
			return fmt.Errorf("%s 缺少景别、可见位置、取景目的或主体与落点的关系", key)
		}
		const trailing = "。；，;,. "
		framing := strings.Join([]string{strings.TrimRight(scale, trailing), strings.TrimRight(layout, trailing), strings.TrimRight(relation, trailing)}, "，")
		if coverage == "route" {
			framing += "；通路入画：沿既定机位把主体立足处或行进轨迹、前方的路与落点方位拍清，以固定地标显出间隔，不让前景遮住这段路。"
		}
		shot[key] = framing
	}
	return nil
}

func storyboardOutputSchema(contract storyboardGenerationContract) map[string]any {
	minShotDuration := contract.MinShotDuration
	maxShotDuration := contract.MaxShotDuration
	durationSchema := map[string]any{"type": "integer", "minimum": minShotDuration, "maximum": maxShotDuration}
	if len(contract.DurationOptions) > 0 && !storyboardTracksContinuity(contract.WorkType) {
		durationSchema["enum"] = contract.DurationOptions
	}
	minShotCount := 1
	maxShotCount := botmodel.StoryboardMaxShots
	if contract.TargetDuration > 0 {
		minShotCount, maxShotCount = contract.MinShotCount, contract.MaxShotCount
	}
	continuityStateSchema := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"entry": map[string]any{"type": "string", "minLength": 1},
			"exit":  map[string]any{"type": "string", "minLength": 1, "description": "段末实际可拍的一帧。已经做完的动作只写结果；写此刻的手、支点与视线，动作确实跨段才写进行中。"},
		},
		"required":             []any{"entry", "exit"},
		"additionalProperties": false,
	}
	if storyboardTracksContinuity(contract.WorkType) && !contract.EditTimelineState {
		continuityStateSchema = storyboardContinuitySchema()
	}
	storylineSchema := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"setup":       map[string]any{"type": "string", "minLength": 1},
			"development": map[string]any{"type": "string", "minLength": 1},
			"payoff":      map[string]any{"type": "string", "minLength": 1},
		},
		"required":             []any{"setup", "development", "payoff"},
		"additionalProperties": false,
	}
	speechSchema := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"id":                map[string]any{"type": "string", "minLength": 1},
			"kind":              map[string]any{"type": "string", "enum": []any{"dialogue", "narration"}},
			"text":              map[string]any{"type": "string", "minLength": 1},
			"start_time":        map[string]any{"type": "number", "minimum": 0},
			"character_id":      map[string]any{"type": "string"},
			"speaker_mode":      map[string]any{"type": "string", "enum": []any{"visible", "offscreen"}},
			"offscreen_speaker": map[string]any{"type": "string", "description": "仅无设定的画外对白填写原剧本的说话人称呼，character_id 留空。其余留空。"},
			"subtitle_enabled":  map[string]any{"type": "boolean"},
			"subtitle_text":     map[string]any{"type": "string"},
		},
		"required":             []any{"id", "kind", "text", "start_time", "subtitle_enabled", "subtitle_text"},
		"additionalProperties": false,
	}
	captionSchema := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"id":         map[string]any{"type": "string", "minLength": 1},
			"type":       map[string]any{"type": "string", "enum": []any{"caption", "title", "highlight"}},
			"text":       map[string]any{"type": "string", "minLength": 1},
			"start_time": map[string]any{"type": "number", "minimum": 0},
			"end_time":   map[string]any{"type": "number", "exclusiveMinimum": 0},
		},
		"required":             []any{"id", "type", "text", "start_time", "end_time"},
		"additionalProperties": false,
	}
	materialSchema := storyboardMaterialSchema()
	return map[string]any{
		"type": "object",
		"properties": map[string]any{
			"type":    map[string]any{"type": "string", "enum": []any{botmodel.OutputTypeStoryboard}},
			"version": map[string]any{"type": "integer", "enum": []any{botmodel.StoryboardVersion}},
			"title":   map[string]any{"type": "string"},
			"summary": map[string]any{"type": "string", "minLength": 1},
			"target_duration": map[string]any{
				"type":    "integer",
				"minimum": minShotDuration,
			},
			"target_shot_count": map[string]any{
				"type":    "integer",
				"minimum": minShotCount,
				"maximum": maxShotCount,
			},
			"narrator_voice": map[string]any{"type": "string"},
			"storyline":      storylineSchema,
			"style_prompt":   map[string]any{"type": "string", "minLength": 1},
			"visual_mode": map[string]any{
				"type": "string",
				"enum": []any{botmodel.StoryboardVisualModePhotoreal, botmodel.StoryboardVisualModeStylized},
			},
			"aspect_ratio": map[string]any{"type": "string", "enum": []any{"16:9", "9:16", "1:1", "4:3", "3:4", "21:9"}},
			"production_plan": map[string]any{
				"type": "object",
				"properties": map[string]any{
					"voice_mode":    map[string]any{"type": "string", "enum": []any{botmodel.StoryboardVoiceModeDialogue, botmodel.StoryboardVoiceModeNarration, botmodel.StoryboardVoiceModeNative, botmodel.StoryboardVoiceModeOff}, "description": storyboardVoiceModeRule(contract)},
					"subtitle_mode": map[string]any{"type": "string", "enum": []any{"off"}, "description": "分镜成片默认关闭字幕。"},
				},
				"required":             []any{"voice_mode", "subtitle_mode"},
				"additionalProperties": false,
			},
			"shots": map[string]any{
				"description": "按一条完整摄影路线从开场到落点排列的生成段。同一摄影镜头拆出的后段使用 continue_previous，机位和景别在连续运镜里推进。",
				"type":        "array",
				"minItems":    minShotCount,
				"maxItems":    maxShotCount,
				"items": map[string]any{
					"type": "object",
					"properties": map[string]any{
						"id":         map[string]any{"type": "string", "minLength": 1},
						"order":      map[string]any{"type": "integer", "minimum": 1},
						"duration":   durationSchema,
						"beat":       map[string]any{"type": "string", "minLength": 1},
						"transition": map[string]any{"type": "string"},
						"handoff": map[string]any{
							"type": "object", "additionalProperties": false,
							"properties": map[string]any{
								"outgoing":      map[string]any{"type": "string", "description": "本段尾帧的运动方向、速度感、画面重心及下一段可接住的动作或视线。"},
								"incoming":      map[string]any{"type": "string", "description": "续拍沿用上一段 outgoing 的同一时刻；实际切镜时，写新取景如何接住前段的动作或视线。"},
								"camera_path":   map[string]any{"type": "string", "description": "仅在跨不同场景素材仍连续可拍时填写。从上一段末帧通过哪个已有开口或路径进入新空间、如何逐步显露新画面，并设置 continue_previous；其他情况留空。"},
								"match_action":  map[string]any{"type": "boolean", "description": "仅当同场换机位的直接切点需要用相邻上一镜实际末帧承接同一个动作或刚造成的道具状态时为 true；普通同场切镜、省略时间或换场用 false。"},
								"sound_cue":     map[string]any{"type": "string"},
								"sound_lead_ms": map[string]any{"type": "integer", "minimum": 0, "maximum": 900},
							},
							"required": []string{"outgoing", "incoming", "sound_cue", "sound_lead_ms"},
						},
						"transition_type": map[string]any{
							"type": "string",
							"enum": []string{botmodel.StoryboardTransitionNone},
						},
						"transition_duration_ms": map[string]any{"type": "integer", "enum": []int{0}},
						"description":            map[string]any{"type": "string", "minLength": 1},
						"camera_setup_id":        map[string]any{"type": "string", "description": "同场机位标识。同场正反打或切回先前固定机位/构图（如双人中景、过肩近景）时填相同简短英文标识（如 cam_two_shot、cam_ots_a），换新机位填新标识，换场重新命名；系统据此自动锁定同机位透视与布景。"},
						"camera_instruction":     map[string]any{"type": "string", "description": "从开场位置与景别出发，写清摄影机移动的方向、速度感和最终关注点；稳定取景时写明机位。"},
						"start_framing":          storyboardFrameSchema(),
						"end_framing":            storyboardFrameSchema(),
						"spatial_layout":         map[string]any{"type": "string", "minLength": 1, "description": storyboardSpatialLayoutDescription},
						"video_prompt":           map[string]any{"type": "string", "minLength": 1, "description": "按本镜起止状态写镜内动作、反应和现场声；移动沿 spatial_layout 的地标写起点、路线和落点，不只写进出或向前。动作切镜只写接点后的表演，不写镜间剪辑；台词原文与起点只写 speech。"},
						"material_ids":           map[string]any{"type": "array", "items": map[string]any{"type": "string", "minLength": 1}},
						"reference_keys":         map[string]any{"type": "array", "items": map[string]any{"type": "string", "minLength": 1}, "uniqueItems": true},
						"shared_end_shot_id":     map[string]any{"type": "string"},
						"shot_image_mode":        map[string]any{"type": "string", "enum": []string{botmodel.StoryboardShotImageFirstFrame, botmodel.StoryboardShotImageFirstLast}, "description": storyboardShotImageModeRule},
						"match_previous":         map[string]any{"type": "boolean", "description": "同场换机位，重新生成本镜构图的首帧。以紧邻上一镜视频实际末帧为状态参考，从新角度重画首帧。与 continue_previous 互斥。"},
						"continue_previous":      map[string]any{"type": "boolean", "description": "同一次拍摄的后段为 true，系统等待前段视频并提取实际末帧作为本段起始参考；entry 和 start_framing 只作规划，实际姿态与构图以该视频末帧为准。运镜和动作越过接点继续推进；时空有跳跃时为 false。"},
						"continuity_anchor":      map[string]any{"type": "string"},
						"continuity_state":       continuityStateSchema,
						"lyric_line_indexes": map[string]any{
							"type": "array", "items": map[string]any{"type": "integer", "minimum": 1}, "uniqueItems": true,
							"description": "按音轨时间顺序对应歌词行；本镜最小行号不得小于此前镜头已用的最大行号。跨镜延续只可重复此前最后一行，不能按画面意象回填早先歌词。",
						},
						"speech":   map[string]any{"type": "array", "items": speechSchema},
						"captions": map[string]any{"type": "array", "items": captionSchema},
					},
					"required":             storyboardShotRequiredFields(),
					"additionalProperties": false,
				},
			},
			"materials": map[string]any{"type": "array", "items": materialSchema},
		},
		"required":             []any{"type", "version", "title", "summary", "target_duration", "target_shot_count", "narrator_voice", "storyline", "style_prompt", "visual_mode", "aspect_ratio", "production_plan", "shots", "materials"},
		"additionalProperties": false,
	}
}

// 最终输出 schema 和只读流式预览共享必填字段；预览不补造缺失内容。
func storyboardShotRequiredFields() []any {
	return []any{
		"id", "order", "duration", "beat", "transition", "transition_type", "transition_duration_ms", "description", "camera_setup_id", "camera_instruction", "start_framing", "end_framing", "spatial_layout", "video_prompt", "material_ids", "reference_keys", "shot_image_mode", "shared_end_shot_id", "match_previous", "continue_previous", "continuity_anchor", "continuity_state", "lyric_line_indexes", "speech", "captions",
	}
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
	var shots []any
	if durationContract.DirectShots {
		shots, err = normalizeDirectShots(input, requestInput, durationContract, materialTypes, materialIDLookup)
	} else {
		shots, err = normalizeStoryboardShots(input["shots"], materialTypes, materialIDLookup, durationContract)
	}
	if err != nil {
		return nil, err
	}
	if durationContract.EditTimelineState {
		for _, raw := range shots {
			shot := raw.(map[string]any)
			state := mapField(shot, "continuity_state")
			shot["continuity_state"] = map[string]any{
				"entry": requiredString(state, "entry"),
				"exit":  requiredString(state, "exit"),
			}
		}
	}
	if storyboardTracksContinuity(durationContract.WorkType) && !durationContract.DirectShots && !durationContract.EditTimelineState {
		for index, value := range shots {
			shot := value.(map[string]any)
			if _, exists := mapField(shot, "continuity_state")["facts"]; !exists {
				return nil, fmt.Errorf("镜头 %d 缺少动作连续性计划", index+1)
			}
		}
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
	if stylePrompt == "" {
		stylePrompt = botmodel.DefaultStoryboardStylePrompt(visualMode, false)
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
	if durationContract.VideoAudioMode == botmodel.VideoAudioModeSilent && botmodel.StoryboardUsesDirectShots(durationContract.WorkType) && setting == "" && !storyboardPromptExplicitlyRequestsVoiceMode(requestInput, voiceMode, "") {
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
	if botmodel.StoryboardUsesDirectShots(durationContract.WorkType) &&
		voiceMode == botmodel.StoryboardVoiceModeNative &&
		setting == "" &&
		!storyboardPromptExplicitlyRequestsVoiceMode(requestInput, botmodel.StoryboardVoiceModeNative, "") &&
		storyboardNeedsDialogueVoiceLock(shots) {
		voiceMode = botmodel.StoryboardVoiceModeDialogue
	}
	if durationContract.WorkType == botmodel.StoryboardWorkTypeMV {
		voiceMode = "off"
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

func normalizeStoryboardShots(
	value any,
	materialTypes map[string]string,
	materialIDLookup map[string]string,
	durationContract storyboardGenerationContract,
) ([]any, error) {
	items, ok := storyboardValueItems(value)
	if !ok || len(items) == 0 {
		return nil, fmt.Errorf("shots 至少需要一个镜头")
	}
	if len(items) > botmodel.StoryboardMaxShots {
		return nil, fmt.Errorf("shots 最多允许 %d 个镜头", botmodel.StoryboardMaxShots)
	}
	shots := make([]any, 0, len(items))
	shotIDs := make(map[string]struct{}, len(items))
	speechIDs := make(map[string]struct{})
	captionIDs := make(map[string]struct{})
	soundPolicy := botmodel.StoryboardSoundPolicyForWorkType(durationContract.WorkType)
	previousExitState := ""
	previousEndFraming := ""
	previousOutgoing := ""
	previousAmbience := ""
	var previousMaterialIDs map[string]struct{}
	for index, item := range items {
		row, ok := item.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("镜头 %d 格式无效", index+1)
		}
		shotID := uniqueStoryboardID(requiredString(row, "id"), fmt.Sprintf("shot-%d", index+1), shotIDs)
		duration, captureDuration, err := storyboardShotDurations(row["duration"], durationContract)
		if err != nil {
			return nil, fmt.Errorf("镜头 %d: %w", index+1, err)
		}
		beat := requiredString(row, "beat")
		description := requiredString(row, "description")
		videoPrompt := requiredString(row, "video_prompt")
		holdsResult := false
		if durationContract.ShotPerformance {
			videoPrompt, holdsResult, err = storyboardShotPerformance(row["action_cues"], float64(duration))
			if err != nil {
				return nil, fmt.Errorf("镜头 %d：%w", index+1, err)
			}
		}
		if beat == "" && description == "" && videoPrompt == "" {
			return nil, fmt.Errorf("镜头 %d 缺少可执行的画面语义", index+1)
		}
		beat = firstStoryboardText(beat, description, videoPrompt)
		description = firstStoryboardText(description, videoPrompt, beat)
		videoPrompt = firstStoryboardText(videoPrompt, description, beat)
		transition := ""
		if index > 0 {
			transition = requiredString(row, "transition")
		}
		cameraInstruction := firstStoryboardText(requiredString(row, "camera_instruction"), "固定机位")
		startFraming := firstStoryboardText(requiredString(row, "start_framing"), cameraInstruction)
		endFraming := firstStoryboardText(requiredString(row, "end_framing"), startFraming)
		materialIDs, materialIDSet := normalizeStoryboardMaterialIDs(
			row["material_ids"],
			materialTypes,
			materialIDLookup,
		)
		referenceKeys := normalizeStoryboardReferenceKeys(row["reference_keys"])
		matchPrevious, matchPreviousProvided := row["match_previous"].(bool)
		continuePrevious, _ := row["continue_previous"].(bool)
		matchesPrevious := index > 0 && matchPrevious
		if index > 0 && !matchPreviousProvided {
			matchesPrevious = storyboardShouldMatchPrevious(previousMaterialIDs, materialIDSet, materialTypes)
		}
		continuesPrevious := index > 0 && continuePrevious
		if storyboardRequiresIndependentShots(durationContract.WorkType) {
			continuesPrevious = false
			matchesPrevious = false
		}
		rawHandoff := mapField(row, "handoff")
		cameraPath := requiredString(rawHandoff, "camera_path")
		materialIDs, materialIDSet = pruneStoryboardExtraScenes(
			materialIDs,
			materialIDSet,
			materialTypes,
			continuesPrevious && cameraPath != "",
		)
		if continuesPrevious && cameraPath == "" && storyboardIntroducesScene(previousMaterialIDs, materialIDSet, materialTypes) {
			// 接不上尾帧但仍在同一场戏内时，以尾帧为底改图，不从零重画。
			continuesPrevious = false
			matchesPrevious = storyboardShouldMatchPrevious(previousMaterialIDs, materialIDSet, materialTypes)
		}
		hasTimeJump := strings.TrimSpace(requiredString(mapField(row, "continuity_state"), "time_jump")) != ""
		if index > 0 && botmodel.StoryboardUsesAudioFirst(durationContract.WorkType) &&
			!storyboardRequiresIndependentShots(durationContract.WorkType) &&
			!continuesPrevious && !matchesPrevious && !hasTimeJump &&
			storyboardShouldMatchPrevious(previousMaterialIDs, materialIDSet, materialTypes) {
			matchesPrevious = true
		}
		if continuesPrevious {
			matchesPrevious = false
		}
		speech := normalizeStoryboardSpeech(
			row["speech"],
			index,
			speechIDs,
			materialTypes,
			materialIDLookup,
			materialIDSet,
		)
		if !soundPolicy.GeneratedSpeech {
			speech = []any{}
		}
		continuityAnchor := ""
		if continuesPrevious {
			continuityAnchor = firstStoryboardText(
				requiredString(row, "continuity_anchor"),
				transition,
				"承接上一镜头结束状态，保持角色、场景、主体位置、姿态、动作方向与光线连续，并说明道具变化",
			)
		}
		continuityState, err := normalizeStoryboardContinuityState(
			row["continuity_state"], durationContract.WorkType,
			index,
			materialIDLookup,
		)
		if err != nil {
			return nil, err
		}
		matchAction := matchesPrevious && rawHandoff["match_action"] == true && !storyboardIntroducesScene(previousMaterialIDs, materialIDSet, materialTypes)
		if continuesPrevious || matchAction {
			continuityState["entry"] = previousExitState
		}
		if continuesPrevious && previousEndFraming != "" {
			startFraming = previousEndFraming
		}
		incoming := requiredString(rawHandoff, "incoming")
		if continuesPrevious {
			// The shared frame also represents one camera and action state.
			incoming = firstStoryboardText(previousOutgoing, incoming)
		}
		outgoing := requiredString(rawHandoff, "outgoing")
		soundCue := requiredString(rawHandoff, "sound_cue")
		if (continuesPrevious || matchAction) && previousAmbience != "" && soundCue != "" &&
			!storyboardIntroducesScene(previousMaterialIDs, materialIDSet, materialTypes) && !storyboardIntroducesScene(materialIDSet, previousMaterialIDs, materialTypes) && cameraPath == "" {
			soundCue = previousAmbience
		}
		previousAmbience = soundCue
		lead, _ := integerValue(rawHandoff["sound_lead_ms"])
		if index == 0 || soundCue == "" || lead < 100 || !soundPolicy.GeneratedSpeech {
			lead = 0
		}
		handoff := map[string]any{
			"outgoing":      firstStoryboardText(outgoing, requiredString(continuityState, "exit")),
			"incoming":      firstStoryboardText(incoming, requiredString(continuityState, "entry")),
			"sound_cue":     soundCue,
			"sound_lead_ms": min(900, lead),
		}
		if motion := requiredString(rawHandoff, "outgoing_motion"); motion != "" {
			handoff["outgoing_motion"] = motion
		}
		if route := requiredString(rawHandoff, "camera_through"); route != "" {
			handoff["camera_through"] = route
		}
		// A connected chapter can also share a planning frame.
		if cameraPath != "" && (continuesPrevious || index == 0) {
			handoff["camera_path"] = cameraPath
		}
		// Keep the spatial layout separate from movement at an action cut.
		spatialLayout := requiredString(row, "spatial_layout")
		if matchAction {
			handoff["match_action"] = true

		} else {
			spatialLayout = firstStoryboardText(spatialLayout, description)
		}
		captions := normalizeStoryboardCaptions(row["captions"], index, float64(duration), captionIDs)
		if !soundPolicy.GeneratedCaptions {
			captions = []any{}
		}
		shots = append(shots, map[string]any{
			"id":                     shotID,
			"order":                  index + 1,
			"duration":               duration,
			"beat":                   beat,
			"transition":             transition,
			"handoff":                handoff,
			"transition_type":        botmodel.StoryboardTransitionNone,
			"transition_duration_ms": 0,
			"description":            description,
			"camera_setup_id":        strings.TrimSpace(requiredString(row, "camera_setup_id")),
			"camera_instruction":     cameraInstruction,
			"start_framing":          startFraming,
			"end_framing":            endFraming,
			"spatial_layout":         spatialLayout,
			"video_prompt":           videoPrompt,
			"material_ids":           materialIDs,
			"opening_hidden_props":   storyboardStringItems(row["opening_hidden_props"]),
			"reference_keys":         referenceKeys,
			"shot_image_mode":        storyboardPerformanceFrameMode(row, continuesPrevious, holdsResult),
			"shared_end_shot_id":     "",
			"match_previous":         matchesPrevious,
			"continue_previous":      continuesPrevious,
			"continuity_anchor":      continuityAnchor,
			"continuity_state":       continuityState,
			"lyric_line_indexes":     normalizeStoryboardLyricLineIndexes(row["lyric_line_indexes"], 0, 0),
			"speech":                 speech,
			"captions":               captions,
		})
		shot := shots[len(shots)-1].(map[string]any)
		if botmodel.StoryboardUsesAudioFirst(durationContract.WorkType) {
			for _, k := range []string{"edit", "keyframe_mode", "first_frame", "reference_image"} {
				if v, ok := row[k]; ok {
					shot[k] = v
				}
			}
		}
		if continuesPrevious {
			delete(shot, "first_frame")
			delete(shot, "reference_image")
			shot["keyframe_mode"] = "continue_last_frame"
		}
		if captureDuration > duration {
			shots[len(shots)-1].(map[string]any)["capture_duration"] = captureDuration
		}
		if locked, ok := row["camera_locked"].(bool); ok {
			shots[len(shots)-1].(map[string]any)["camera_locked"] = locked
		}
		if sceneIndex, exists := row["scene_index"]; exists {
			shots[len(shots)-1].(map[string]any)["scene_index"] = sceneIndex
		}
		previousExitState = requiredString(continuityState, "exit")
		previousEndFraming = endFraming
		previousOutgoing = outgoing
		previousMaterialIDs = materialIDSet
	}
	if len(shots) == 0 {
		return nil, fmt.Errorf("shots 至少需要一个有效镜头")
	}
	return shots, nil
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

func normalizeStoryboardContinuityState(value any, workType string, shotIndex int, materialIDLookup map[string]string) (map[string]any, error) {
	state, ok := value.(map[string]any)
	if !ok {
		return map[string]any{"entry": "", "exit": ""}, nil
	}
	result := map[string]any{"entry": requiredString(state, "entry"), "exit": requiredString(state, "exit")}
	if workType == botmodel.StoryboardWorkTypePromo {
		return result, nil
	}
	if facts, exists := state["facts"]; exists {
		if items, ok := facts.([]any); ok {
			for _, item := range items {
				fact, _ := item.(map[string]any)
				if id := requiredString(fact, "material_id"); id != "" {
					fact["material_id"] = resolveStoryboardMaterialID(id, materialIDLookup)
				}
			}
		}
		result["facts"] = facts
		result["time_jump"] = state["time_jump"]
	}
	return result, nil
}

func storyboardShotDurations(value any, contract storyboardGenerationContract) (int, int, error) {
	capture, err := normalizeStoryboardShotDuration(value, contract)
	if err != nil {
		return 0, 0, err
	}
	duration := capture
	if len(contract.DurationOptions) > 0 && storyboardTracksContinuity(contract.WorkType) {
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

func normalizeStoryboardCaptions(
	value any,
	shotIndex int,
	duration float64,
	usedIDs map[string]struct{},
) []any {
	items := storyboardCaptionItems(value)
	result := make([]any, 0, len(items))
	for index, item := range items {
		row, ok := item.(map[string]any)
		if !ok {
			if text, textOK := item.(string); textOK {
				row = map[string]any{"text": text}
			} else {
				continue
			}
		}
		text := requiredString(row, "text")
		if text == "" {
			continue
		}
		id := uniqueStoryboardID(requiredString(row, "id"), fmt.Sprintf("caption-%d-%d", shotIndex+1, index+1), usedIDs)
		captionType := normalizeStoryboardCaptionType(requiredString(row, "type"))
		if captionType != "caption" && captionType != "title" && captionType != "highlight" {
			captionType = "caption"
		}
		startTime, startOK := numberValue(row["start_time"])
		endTime, endOK := numberValue(row["end_time"])
		if !startOK || startTime < 0 || startTime >= duration {
			startTime = 0
		}
		if !endOK || endTime <= startTime || endTime > duration {
			endTime = duration
		}
		result = append(result, map[string]any{
			"id":         id,
			"type":       captionType,
			"text":       text,
			"start_time": startTime,
			"end_time":   endTime,
		})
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

func storyboardCaptionItems(value any) []any {
	return storyboardSpeechItems(value)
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

func normalizeStoryboardCaptionType(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "title", "标题":
		return "title"
	case "highlight", "重点", "强调":
		return "highlight"
	default:
		return "caption"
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

type storyboardPerformanceCue struct {
	start, end float64
	action     string
}

func storyboardPerformanceSchema(timeField map[string]any, description string) map[string]any {
	return map[string]any{
		"type": "array", "minItems": 1,
		"description": description,
		"items": map[string]any{
			"type": "object", "additionalProperties": false, "required": []any{"done_at", "action"},
			"properties": map[string]any{
				"done_at": timeField,
				"action":  map[string]any{"type": "string", "minLength": 1, "description": "用短句写谁对谁或什么做了什么、做到哪。移动写从哪个地标的哪侧、经哪里、到哪里，与开场和上一阶段末位置一致，越过边界后才改变所在侧；不只写进出或向前，分清身体朝向与行进方向。操作写到接触改变和收手；反应另排可见的视线、姿态或手势，保留未改变的持物。这里不重复对白原文或运镜。"},
			},
		},
	}
}

func readStoryboardPerformance(value any, start float64) ([]storyboardPerformanceCue, error) {
	stages, _ := storyboardValueItems(value)
	if len(stages) == 0 {
		return nil, fmt.Errorf("缺少动作节拍")
	}
	cues := make([]storyboardPerformanceCue, 0, len(stages))
	for index, raw := range stages {
		stage, _ := raw.(map[string]any)
		action := requiredString(stage, "action")
		if action == "" {
			return nil, fmt.Errorf("第 %d 个动作阶段缺少表演", index+1)
		}
		end, valid := numberValue(stage["done_at"])
		if !valid || end <= start {
			return nil, fmt.Errorf("第 %d 个动作阶段的完成时刻须晚于 %g 秒", index+1, start)
		}
		cues = append(cues, storyboardPerformanceCue{start: start, end: end, action: action})
		start = end
	}
	return cues, nil
}

func storyboardPerformanceLine(from, to float64, action string) string {
	return fmt.Sprintf("%g–%g 秒：%s", math.Round(from*1000)/1000, math.Round(to*1000)/1000, action)
}

func storyboardShotPerformance(value any, seconds float64) (string, bool, error) {
	cues, err := readStoryboardPerformance(value, 0)
	if err != nil {
		return "", false, err
	}
	end := cues[len(cues)-1].end
	if end > seconds {
		return "", false, fmt.Errorf("动作完成时刻 %g 秒超出本镜 %g 秒", end, seconds)
	}
	lines := make([]string, 0, len(cues))
	for _, cue := range cues {
		lines = append(lines, storyboardPerformanceLine(cue.start, cue.end, cue.action))
	}
	return strings.Join(lines, "\n"), end < seconds, nil
}

func projectStoryboardPlanningShots(output, request map[string]any, contract storyboardGenerationContract) (map[string]any, error) {
	shots, ok := storyboardValueItems(output["shots"])
	if !ok {
		return nil, fmt.Errorf("镜头列表格式无效")
	}
	connections, err := storyboardSavedSceneConnections(shots, request)
	if err != nil {
		return nil, err
	}
	projected := make([]any, len(shots))
	for index, item := range shots {
		shot, ok := item.(map[string]any)
		if !ok {
			return nil, fmt.Errorf("镜头 %d 格式无效", index+1)
		}
		shot = maps.Clone(shot)
		projected[index] = shot
		connection := ""
		if connections != nil {
			connection = connections[index]
		}
		if connection != "" {
			handoff := maps.Clone(mapField(shot, "handoff"))
			shot["handoff"] = handoff
			if index == 0 || connection == "reset" {
				delete(handoff, "match_action")
				if index > 0 || connection != "continue" {
					delete(handoff, "camera_path")
				}
			}
		}

		if connection != "" {
			shot["match_previous"] = index > 0 && connection == "match"
			shot["continue_previous"] = index > 0 && connection == "continue"
			state := mapField(shot, "continuity_state")
			if _, tracked := state["facts"]; tracked && index > 0 && connection == "reset" && state["time_jump"] == "" {
				state = maps.Clone(state)
				state["time_jump"] = fmt.Sprintf("按剧本切到第 %v 场新的时空", shot["scene_index"])
				shot["continuity_state"] = state
			}
		}
		if err := projectStoryboardFramePositions(shot); err != nil {
			return nil, fmt.Errorf("镜头 %d：%w", index+1, err)
		}
	}
	result := maps.Clone(output)
	result["shots"] = projected
	return result, nil
}
