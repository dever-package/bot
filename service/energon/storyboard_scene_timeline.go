package energon

import (
	"fmt"
	"maps"
	"math"
	"regexp"
	"slices"
	"strings"
	"unicode"

	botmodel "github.com/dever-package/bot/model/energon"
)

const storyboardLongBeatSeconds = 4

const storyboardSceneTimelineRules = `本次先排戏，再设计摄影。一句话创意展开为有可见变化的小场景；已有剧本保留原有动作、停顿、对白和顺序。不要要求用户补动作提示词。
全场从 0 秒累计计时，换拍不归零。cues 中的 done_at 是该动作阶段完成的时刻；起点由上一条完成时刻确定。每拍最后一条 done_at 就是拍末，全场末条等于成片时长。短动作完成就收手，随后排可见反应；把自然停顿单独计时，不延长前一动作。多人同场只写此刻发生的双方动作；递交或展示面向接收者，不朝镜头。` + storyboardShotImageModeRule + `shared_end_shot_id 留空。默认只录人物同期台词和表演声。默认 sound_cue 留空、sound_lead_ms 填 0；仅无外配对白或全片旁白干扰的 native 同场切镜可规划持续底声提前进入（绝不写一次性动作音效）。镜内不配乐，交给全片的音乐节点。
1. 先输出 scene_timeline（先写 staging_check，再写 initial_props、opening_state 和 beats），再输出 target_shot_count 和 shots。先排人物与道具，不写机位、运镜或切镜。真实片场常识：先在 staging_check 按现实物理与日常习惯推演整场戏，自动补全隐含的合理先后顺序与起止闭环，不机械照搬概括文案的字面语序；随后严格按推演结果排 opening_state 和 beats。opening_state 按同一套固定地标明确人物位置、朝向、视线与初始持物，来者与迎接者不可互换，从首拍动作发生前或进行中开场。道具台账与守恒：initial_props 只登记独立道具素材。日常小物写入首次出场的动作、构图和相对手部的尺度。仅开场已经可见的独立道具登记为 in_frame，已持有就记录哪只手；将在节拍里从画外或遮挡处取出、带入再放下的用 offscreen_enter，开场不在桌面预摆。手持道具如需腾手接物，须先排放下或递出动作及收妥形态，严禁蒸发或叠出同类副本；道具放下归位且后续镜不再触碰时，只在放手拍的 end_state 写清静置形态，后续续拍镜头的 material_ids、spatial_layout 和 description 不再点名该已退场静止道具。节奏与物理可达性：每个 4–6 秒生成段只安排 1 个顺手主动作 + 1 个自然小反应，不硬塞 3–4 个大动作；取放、递推物件必须在人物自然臂展与顺手一侧完成，严禁跨过他人胸前或弯腰横跨整张桌子去够远处物品（需要靠近则先走近一步或把物件放在顺手边）；人物相隔数步时严禁跳过走近过程直接隔空递物或接触；同框配角与前景人物须保持自然呼吸、视线跟随或轻点头等活人微动态，严禁写死成一动不动的雕塑；精细机械折叠或复杂变形动作除非明确要求特写拍全过程，否则优先从已收拢或接近完成的利落状态起拍或单独留足时段。物理守恒与防诡异：每件道具数量恒定、符合重力与支撑关系，严禁穿模、悬空、自行移动或无故消失；已在上一拍完成的动作与表情反应（如关门、抬头微笑）严禁在下一拍重复起势。已在场开场第一秒即给叙事主体可见动作；反应写清视线落点；道具转移写清触碰、接重与脱手。end_state 写本拍末可见状态（无变化留空），下一拍承接它不重做；仅换场或跳时填 reset_state。
2. 台词只在说话开始的那一拍写一次，speech.start_time 同样用全场秒数。先排停顿、眼神和语气，再定发声和结束时刻；每句 end_time 按自然语速排，距本段剪辑末点至少 0.3 秒。不要切开一句话，不在表演里复述台词；单句对白控制在 15–30 字（2–4 个自然分句），外部配音每镜最多一名出镜发言人且不超过 10 秒；原声可在连续运镜中轮流发言。道具操作写清双手分工与视线，同一只手不做互斥动作。一次性动作音效只写在发生拍的 cues[].action 中，严禁写入跨镜复用的 handoff.sound_cue。subtitle_mode 固定 off，captions 为空，speech.subtitle_enabled 为 false。
3. 排完戏才确定 shots：先让观众看清动作发生的部位、接触的物件或被触发的反应，再决定跟拍、移焦或换机位。反应是落点时，保留那个角色的表演时间，让首尾构图分别看得见本人在反应前后的视线、手势或姿态；推拉和景别变化不能代替人物表演。按叙事需要固定、跟拍或横移，人物反应与空间关系应始终可读。同机位跨生成段用 camera_connection=continue，承接上一段视频实际末帧的方向、速度与动作阶段。同场正反打或切回先前固定机位时，给同一机位填一致的 camera_setup_id（如 cam_two_shot、cam_ots_a），换新机位填新标识，换场重新命名；切回先前只露背影的角色正脸时，start_framing 须明确延续其对应神情与微倾姿态，绝不重置为立正面无表情。按作品类型决定是否切镜。短片同场默认全程从真实末帧续拍，使用推进、侧移或慢摇切换关注点；只在真实换场、跳时、用户或已确认剧本明确切镜，或外配对白必须换出镜发言人时切镜。短剧可按叙事安排正反打。明确要求同场一镜到底时将 allow_camera_cuts 设为 false。首镜和换场开场也写 cut，不绑定旧画面。camera_moves 用相对本镜的秒数只框出确需移动的时段；人物视线或身体转向不代表相机要动，description 和构图只写怎么呈现既定状态，不另编动作。handoff 只安排镜间相机及声场交接，不重拍上一镜动作、台词或音效。
4. cut_at_second 是本镜结束的全场累计秒数（三段各五秒为 5、10、15），可以落在一拍或一个连续动作的中间。先按自然表演排节拍，不按生成段等分；能分清接点前后阶段时写为不同 cue，只写各阶段实际发生的部分。按真实台词长度与动作紧凑选择每镜时长（10–14 字短句 + 1 个顺手动作优先 4–5 秒，不必短戏硬拉 6 秒造成结尾站桩发呆）。动作与对白在所选时长档位的接点自然落拍（beat 结束对齐 cut_at_second），避免把一次递物、转身或开口劈在接点半空中；{{timeline_seam}}拍内接点写在 end_framing 的主体位置与姿态，拍末取 end_state。start_framing、end_framing 分别画该时刻：起点留出路程，动作跨段就画途中，真正到达才画终点；静候保留原位。相邻切点之差须符合模型支持的时长，最后一个切点等于全场时长；换场前切镜，不切断一句对白。duration、首尾状态、镜内动作、对白时刻和镜间绑定由系统按时间生成。`

func addStoryboardSceneTimelineSchema(schema, shotSchema map[string]any) {
	fields := mapField(shotSchema, "properties")
	mapField(fields, "description")["description"] = "只写取景内的人物、道具和相互位置。摄影移动只在 camera_moves 安排，不在画面概述中重复指挥相机。"
	properties := mapField(schema, "properties")
	if materials := mapField(properties, "materials"); materials != nil {
		delete(mapField(mapField(mapField(materials, "items"), "properties"), "reference_keys"), "uniqueItems")
	}
	delete(mapField(fields, "reference_keys"), "uniqueItems")
	delete(mapField(fields, "lyric_line_indexes"), "uniqueItems")
	mapField(properties, "shots")["description"] = "先排完整场节拍，再以 cut_at_second 标记每段边界；原机位继续拍（固定或移动）用 camera_connection=continue。"
	handoff := mapField(fields, "handoff")
	handoffFields := mapField(handoff, "properties")
	handoffFields["reaction_cut"] = map[string]any{"type": "boolean", "description": "native 原声同场切镜，前镜有对白、后镜无台词或首句至少在 0.4 秒，且 sound_lead_ms=0 时默认 true。后镜先拍反应，开头只留底声，不安排开口或接触音。合成检测后镜实际起音，前镜最后约四分之一秒已收口且后镜开头安静时，让前镜气口或底声延续至后镜开头，画面仍在计划接点切换。外配、旁白、续拍、动作匹配或换场均为 false。"}
	mapField(handoffFields, "sound_lead_ms")["description"] = "仅 native 同场自然切镜、无外配对白或全片旁白、明确安排持续底声时取 100–900 毫秒。同期对白起点须在提前段之后；反应切、动作匹配、续拍或换场填 0。"
	mapField(handoffFields, "sound_cue")["description"] = "默认留空；仅用户明确要求现场环境原声时填写持续不断的稳态环境底声（如连续细雨声、室内自然空间混响），只写稳定声源的远近、强弱和混响。严禁写入一次性触发音效（如门铃响、开门声、放杯声、脚步声、碰撞声）；这些动作音只写在发生那一拍的 cues[].action 里，不得作为跨镜底声重复。明确静音时留空。"
	delete(handoffFields, "match_action")
	mapField(handoffFields, "camera_path")["description"] = "仅同一摄影路线穿过相通空间时写途经的开口和逐步显露的新空间，否则留空。"
	mapField(handoffFields, "outgoing")["description"] = "仅补充 end_framing 未包含的接点姿态或持物状态；能由尾帧构图得知时留空。"
	delete(fields, "camera_instruction")
	fields["camera_moves"] = map[string]any{
		"type": "array", "maxItems": 1, "description": "按本镜目的设计移动时间窗，固定镜头填空数组。",
		"items": map[string]any{"type": "object", "additionalProperties": false, "required": []string{"start_time", "end_time", "route"}, "properties": map[string]any{
			"start_time": map[string]any{"type": "number", "minimum": 0, "description": "从本镜开头计秒，原构图仍看得清时不提前启动。"},
			"end_time":   map[string]any{"type": "number", "exclusiveMinimum": 0, "description": "从本镜开头计秒，到达能看清新信息的位置就收住，不默认横贯整镜。"},
			"route":      map[string]any{"type": "string", "minLength": 1, "description": "写可见动机、相机方向和落点；若运动跨段，写接点正在经过哪里，而非停车。"},
		}},
	}
	handoffFields["camera_through"] = map[string]any{"type": "string", "description": "下一段沿同一次运镜续拍时，只在前段写一次跨接点的摄影路线：接点前半秒从哪里来、同一固定景物此刻落在画面哪里、后半秒以什么方向和速度离开。固定机位写保持不动。两段共用此路线。真正换机位或收场留空；在下一镜 transition 写观众此时要看的反应或新信息，不因满五秒就换机位。"}
	handoff["required"] = append(handoff["required"].([]string), "camera_through", "camera_path", "reaction_cut")
	speech := mapField(mapField(fields, "speech"), "items")
	speech["required"] = append(speech["required"].([]any), "character_id", "speaker_mode", "offscreen_speaker")
	mapField(mapField(speech, "properties"), "start_time")["description"] = "说话开始的全场累计秒数，须落在当前拍内，不从本拍重新计时。"
	speech["required"] = append(speech["required"].([]any), "end_time")
	mapField(speech, "properties")["end_time"] = map[string]any{"type": "number", "exclusiveMinimum": 0, "description": "完整台词最后一个字说完的全场累计秒数，须晚于 start_time，且距离本生成段结束至少 0.3 秒。"}
	beatFields := map[string]any{
		"cues":          storyboardPerformanceSchema(map[string]any{"type": "number", "exclusiveMinimum": 0}, "各阶段按全场累计完成秒数递增，不在本拍重新计时。末条是本拍结束时刻；4 秒及以上的拍须安排至少两个阶段。"),
		"end_state":     map[string]any{"type": "string", "description": "本拍末人物相对地标的位置及道具状态；还在途中就写到哪一步，无变化留空。"},
		"motion_at_end": map[string]any{"type": "string", "description": "只写接点尚在移动的部位、目标和方向。已经停住的手势或注视是状态，写入 end_state；没有运动就留空。"},
		"reset_state":   map[string]any{"type": "string", "description": "仅换场或跳时后重新建立的第 0 秒静态开场状态（直接写人物位置、姿态与道具现状，严禁写“场景转至/画面切至”等转场用语）；第一拍和同一时空内留空。"},
		"speech":        fields["speech"],
	}
	mapField(schema, "properties")["scene_timeline"] = map[string]any{
		"type": "object",
		"properties": map[string]any{
			"staging_check":           map[string]any{"type": "string", "minLength": 1, "description": "用 2–3 句写本场具体的起始条件、关键互动前还缺哪一步、临时改变的状态最终如何保留或结束。只写与剧情有关的事实，不写泛泛评价；所需动作须出现在对应节拍。"},
			"continuous_camera_route": map[string]any{"type": "string", "description": "原文要求贯穿全场的同一条运镜（如一路跟拍）时，只在这里写跟谁、朝向与速度；各生成段继承，不重新写。固定机位、分场或只在局部运镜填空串。"},
			"allow_camera_cuts":       map[string]any{"type": "boolean", "description": "明确要求同场一镜到底时为 false；允许按叙事自然换机位时为 true。换场或跳时由 reset_state 表示。"},
			"opening_state":           map[string]any{"type": "string", "minLength": 1, "description": "按推演后的真实先后顺序确定人物位于固定地标的哪侧、来处和目的地，同时交代开场已在画内的主要道具位置与状态；与 storyline 一致，不互换来者与迎接者。此处不设计摄影机。"},
			"initial_props": map[string]any{
				"type":        "array",
				"description": "仅登记独立道具素材（type=prop）。日常手持或桌面小物只写动作和构图，无独立道具时填空数组。在该连续段首镜已在画内的道具填 entry_mode=in_frame 并写明位置与状态；原本不在画内、在节拍中从遮挡处或画外带入的填 entry_mode=offscreen_enter 并在对应节拍写清取出路径。",
				"items": map[string]any{
					"type": "object",
					"properties": map[string]any{
						"material_id": map[string]any{"type": "string", "minLength": 1},
						"entry_mode":  map[string]any{"type": "string", "enum": []any{"in_frame", "offscreen_enter"}},
						"placement":   map[string]any{"type": "string", "minLength": 1, "description": "开场时的承托面或持有者及方位；offscreen_enter 写初始遮挡/画外位置。"},
						"state":       map[string]any{"type": "string", "minLength": 1, "description": "开场瞬间的物理状态。"},
					},
					"required":             []any{"material_id", "entry_mode", "placement", "state"},
					"additionalProperties": false,
				},
			},
			"beats": map[string]any{"type": "array", "minItems": 1, "items": map[string]any{
				"type": "object", "properties": beatFields, "required": []any{"cues", "end_state", "motion_at_end", "reset_state", "speech"}, "additionalProperties": false,
			}},
		},
		"required": []any{"staging_check", "continuous_camera_route", "allow_camera_cuts", "opening_state", "initial_props", "beats"}, "additionalProperties": false,
	}
	schema["required"] = append([]any{"scene_timeline"}, schema["required"].([]any)...)
	for _, field := range []string{"duration", "video_prompt", "continuity_state", "continuity_anchor", "speech", "continue_previous", "match_previous"} {
		delete(fields, field)
	}
	fields["cut_at_second"] = map[string]any{"type": "integer", "minimum": 1}
	fields["camera_connection"] = map[string]any{"type": "string", "enum": []any{"continue", "cut"}}
	required := []any{"cut_at_second", "camera_connection", "camera_moves", "handoff"}
	for _, field := range shotSchema["required"].([]any) {
		if _, kept := fields[field.(string)]; kept {
			required = append(required, field)
		}
	}
	shotSchema["required"] = required
}

type storyboardSceneBeat struct {
	start, end  float64
	entry, exit string
	motionAtEnd string
	reset       bool
	speech      []any
	cues        []storyboardPerformanceCue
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

type storyboardInitialProp struct {
	materialID string
	entryMode  string
	placement  string
	state      string
}

type storyboardSceneTimeline struct {
	continuousRoute     string
	allowCameraCuts     bool
	shortFilm           bool
	requestedCuts       bool
	requestedSingleTake bool
	voiceMode           string
	materialIDLookup    map[string]string
	previousSpeaker     string
	hasInitialProps     bool
	initialProps        []storyboardInitialProp
	beats               []storyboardSceneBeat
	next                int
	previousExit        string
	previousFraming     string
	previousHandoff     map[string]any
}

func readStoryboardSceneTimeline(value any) (storyboardSceneTimeline, error) {
	plan, _ := value.(map[string]any)
	if requiredString(plan, "staging_check") == "" {
		return storyboardSceneTimeline{}, fmt.Errorf("场次时间线的 staging_check 不能为空")
	}
	state := requiredString(plan, "opening_state")
	items, _ := storyboardValueItems(plan["beats"])
	if state == "" || len(items) == 0 {
		return storyboardSceneTimeline{}, fmt.Errorf("场次时间线缺少开场状态或节拍")
	}
	allowCuts, ok := plan["allow_camera_cuts"].(bool)
	if !ok {
		return storyboardSceneTimeline{}, fmt.Errorf("场次时间线缺少同场机位安排")
	}
	timeline := storyboardSceneTimeline{continuousRoute: requiredString(plan, "continuous_camera_route"), allowCameraCuts: allowCuts, beats: make([]storyboardSceneBeat, 0, len(items))}
	if rawProps, present := plan["initial_props"]; present {
		propItems, ok := storyboardValueItems(rawProps)
		if !ok {
			return storyboardSceneTimeline{}, fmt.Errorf("initial_props 必须是道具台账数组")
		}
		timeline.hasInitialProps = true
		seenProps := map[string]bool{}
		for idx, raw := range propItems {
			row, _ := raw.(map[string]any)
			mid := requiredString(row, "material_id")
			entryMode := strings.ToLower(requiredString(row, "entry_mode"))
			placement := requiredString(row, "placement")
			propState := requiredString(row, "state")
			if mid == "" || (entryMode != "in_frame" && entryMode != "offscreen_enter") || placement == "" || propState == "" {
				return storyboardSceneTimeline{}, fmt.Errorf("第 %d 条 initial_props 缺少有效 material_id、entry_mode(in_frame/offscreen_enter)、placement 或 state", idx+1)
			}
			if seenProps[mid] {
				return storyboardSceneTimeline{}, fmt.Errorf("initial_props 重复登记了道具 %s", mid)
			}
			seenProps[mid] = true
			timeline.initialProps = append(timeline.initialProps, storyboardInitialProp{
				materialID: mid,
				entryMode:  entryMode,
				placement:  placement,
				state:      propState,
			})
		}
	}
	elapsed := 0.0
	for index, item := range items {
		row, _ := item.(map[string]any)
		cues, err := readStoryboardPerformance(row["cues"], elapsed)
		if err != nil {
			return storyboardSceneTimeline{}, fmt.Errorf("第 %d 拍：%w", index+1, err)
		}
		end := cues[len(cues)-1].end
		if seconds := end - elapsed; seconds >= storyboardLongBeatSeconds && len(cues) < 2 {
			return storyboardSceneTimeline{}, fmt.Errorf("第 %d 拍共 %g 秒，只有 %d 个动作阶段；长拍另写后段进展", index+1, seconds, len(cues))
		}
		reset := requiredString(row, "reset_state")
		if reset != "" {
			state = reset
		}
		endState := firstStoryboardText(requiredString(row, "end_state"), state)
		speech, _ := storyboardValueItems(row["speech"])
		timeline.beats = append(timeline.beats, storyboardSceneBeat{
			start: elapsed, end: end, entry: state, exit: endState, reset: reset != "", speech: speech,
			motionAtEnd: requiredString(row, "motion_at_end"), cues: cues,
		})
		elapsed = end
		state = endState
	}
	return timeline, nil
}

func (timeline *storyboardSceneTimeline) projectShot(shot map[string]any, sceneConnection string) error {
	cameraConnection, _ := shot["camera_connection"].(string)
	if cameraConnection != "continue" && cameraConnection != "cut" {
		return fmt.Errorf("camera_connection 必须是 continue 或 cut")
	}
	cut, valid := integerValue(shot["cut_at_second"])
	from := timeline.next
	fromSecond, cutSecond := float64(from), float64(cut)
	if !valid || cut <= from || len(timeline.beats) == 0 || cutSecond > timeline.beats[len(timeline.beats)-1].end {
		return fmt.Errorf("镜头结束秒数须递增且不能超出全场时间线，当前从第 %d 秒开始", from)
	}
	duration := cut - from
	moves, ok := shot["camera_moves"].([]any)
	if !ok || len(moves) > 1 {
		return fmt.Errorf("摄影安排须为固定机位或一段运镜")
	}
	var actions []string
	speech := []any{}
	var entry, exit, outgoingMotion string
	connected := from > 0 && sceneConnection != "reset"
	for index, beat := range timeline.beats {
		if beat.end <= fromSecond || beat.start >= cutSecond {
			continue
		}
		if beat.reset && beat.start > fromSecond {
			return fmt.Errorf("须在第 %d 拍换场前切镜", index+1)
		}
		if beat.start <= fromSecond {
			entry = beat.entry
			if fromSecond > beat.start {
				entry = timeline.previousExit
			} else if beat.reset && sceneConnection == "" {
				// A confirmed screenplay takes precedence over a generated reset.
				connected = false
			}
		}
		for _, cue := range beat.cues {
			start, end := cue.start, cue.end
			left, right := max(fromSecond, start), min(cutSecond, end)
			if left >= right {
				continue
			}
			action := cue.action
			if left > start {
				// The operation was introduced in the previous segment. Resume its
				// visible motion rather than asking the model to start it again.
				action = storyboardProductionClause("承接首帧中的动作", requiredString(timeline.previousHandoff, "outgoing_motion"))
				if action == "" {
					if beat.exit != "" && beat.exit != beat.entry {
						action = fmt.Sprintf("承接首帧中的动作，顺势完成至：%s（不重做起势）", beat.exit)
					} else {
						action = "首帧已进行的动作顺势接演，不重做起势"
					}
				}
				if right == end {
					action += "；在本拍末完成这一阶段"
				}
			} else if right < end {
				boundaryState := firstStoryboardText(
					requiredString(mapField(shot, "handoff"), "outgoing"),
					requiredString(mapField(shot, "end_framing"), "subject_to_target"),
				)
				if boundaryState != "" {
					action += fmt.Sprintf("；本段仅推进至第 %g 秒接点状态（%s），未完成的收尾动作留给下一段，不在本段提前做完", right-fromSecond, boundaryState)
				} else {
					action += "；本段只演到共用接点的进行中状态，后续留给下一段"
				}
			}
			if right == cutSecond && cutSecond < beat.end {
				exit = firstStoryboardText(requiredString(mapField(shot, "handoff"), "outgoing"), requiredString(mapField(shot, "end_framing"), "subject_to_target"))
				outgoingMotion = requiredString(mapField(shot, "handoff"), "outgoing_motion")
			}
			performance := storyboardPerformanceLine(left-fromSecond, right-fromSecond, action)
			if right == beat.end {
				exit = beat.exit
				if beat.end < cutSecond && beat.exit != beat.entry {
					performance += fmt.Sprintf("；到第 %g 秒可见：%s", right-fromSecond, beat.exit)
				}
				if index+1 < len(timeline.beats) && !timeline.beats[index+1].reset && beat.motionAtEnd != "" {
					if beat.end == cutSecond {
						outgoingMotion = beat.motionAtEnd
					} else {
						performance += "；接入下一拍的动作：" + beat.motionAtEnd
					}
				}
			}
			actions = append(actions, performance)
		}
		for _, item := range beat.speech {
			line, _ := item.(map[string]any)
			start, ok := numberValue(line["start_time"])
			if !ok || start < beat.start || start >= beat.end {
				return fmt.Errorf("第 %d 拍的对白起点不在本拍内", index+1)
			}
			if start >= fromSecond && start < cutSecond {
				end, valid := numberValue(line["end_time"])
				if !valid || end <= start || end+0.3 > cutSecond+0.000001 {
					return fmt.Errorf("第 %d 拍台词「%s」无法在第 %g 秒接点前完整说完并留足 0.3 秒，请调整台词或生成段边界", index+1, requiredString(line, "text"), cutSecond)
				}
				if end-start+0.000001 < 0.12*float64(storyboardSpeechUnits(requiredString(line, "text"))) {
					return fmt.Errorf("第 %d 拍台词「%s」的起止时间过短，请按自然语速留足时间", index+1, requiredString(line, "text"))
				}
				line = maps.Clone(line)
				line["start_time"] = math.Round((start-fromSecond)*1000) / 1000
				line["end_time"] = math.Round((end-fromSecond)*1000) / 1000
				speech = append(speech, line)
			}
		}
	}
	if err := validateStoryboardShotSpeechOverlap(speech, timeline.materialIDLookup); err != nil {
		return err
	}
	speaker := storyboardTimelineVisibleSpeaker(speech, timeline.materialIDLookup)
	switchesSpeaker := timeline.voiceMode == botmodel.StoryboardVoiceModeDialogue &&
		timeline.previousSpeaker != "" && speaker != "" && timeline.previousSpeaker != speaker
	allowSameSceneCut := !timeline.requestedSingleTake && timeline.allowCameraCuts
	if timeline.shortFilm {
		allowSameSceneCut = !timeline.requestedSingleTake && (timeline.requestedCuts || switchesSpeaker)
	}
	if connected && cameraConnection == "cut" &&
		(sceneConnection == "continue" || sceneConnection == "" && !allowSameSceneCut) {
		return fmt.Errorf("第 %g 秒同场未获切镜授权，请局部重排为 camera_connection=continue，并从上一镜尾部机位重新安排运镜、构图与动作", fromSecond)
	}
	continues := connected && (sceneConnection == "continue" || sceneConnection == "" && cameraConnection == "continue")
	if connected {
		entry = timeline.previousExit
	}
	if from > 0 && !continues {
		timeline.continuousRoute = ""
	}
	camera := "固定机位，人物按节拍表演，取景不随视线漂移"
	movesAtEntry, movesAtExit := false, false
	if len(moves) == 0 && timeline.continuousRoute != "" {
		camera = timeline.continuousRoute
		movesAtEntry, movesAtExit = true, true
	} else if len(moves) == 1 {
		move, _ := moves[0].(map[string]any)
		from, fromOK := numberValue(move["start_time"])
		through, throughOK := numberValue(move["end_time"])
		duration := float64(duration)
		if fromOK && throughOK && fromSecond > 0 && from >= fromSecond && through > from && through <= cutSecond {
			from = math.Round((from-fromSecond)*1000) / 1000
			through = math.Round((through-fromSecond)*1000) / 1000
		}
		route := requiredString(move, "route")
		if !fromOK || !throughOK || from < 0 || through <= from || through > duration || route == "" {
			return fmt.Errorf("运镜须指定本镜 0 至 %g 秒内的起止时间和路线", duration)
		}
		camera = fmt.Sprintf("%g–%g 秒：%s", from, through, route)
		if from != 0 || through != duration {
			camera += "；其余时段机位固定，表演按节拍继续"
		}
		movesAtEntry, movesAtExit = from == 0, through == duration
	}
	if !continues || !movesAtEntry {
		delete(timeline.previousHandoff, "camera_through")
	}
	matches := connected && !continues
	handoff := maps.Clone(mapField(shot, "handoff"))
	if handoff == nil {
		handoff = map[string]any{}
	}
	if outgoingMotion != "" {
		handoff["outgoing_motion"] = outgoingMotion
	}
	handoff["outgoing"] = exit
	if continues {
		handoff["incoming"] = entry
		handoff["sound_lead_ms"] = 0
	}
	handoff["match_action"] = matches && requiredString(timeline.previousHandoff, "outgoing_motion") != ""
	if !matches {
		handoff["reaction_cut"] = false
	}
	if !movesAtExit || cutSecond == timeline.beats[len(timeline.beats)-1].end {
		delete(handoff, "camera_through")
	}
	if len(moves) == 0 && timeline.continuousRoute != "" && cutSecond < timeline.beats[len(timeline.beats)-1].end {
		handoff["camera_through"] = timeline.continuousRoute
	}
	if !movesAtEntry && !movesAtExit && len(moves) == 0 {
		delete(handoff, "camera_path")
	}
	if err := projectStoryboardFramePositions(shot); err != nil {
		return err
	}
	if continues {
		shot["start_framing"] = timeline.previousFraming
	}
	shot["camera_locked"] = len(moves) == 0 && timeline.continuousRoute == ""
	shot["camera_instruction"] = camera
	shot["handoff"] = handoff
	shot["duration"] = duration
	shot["video_prompt"] = strings.Join(actions, "\n")
	shot["speech"] = speech
	shot["continuity_state"] = map[string]any{"entry": entry, "exit": exit}
	shot["continuity_anchor"] = ""
	shot["continue_previous"] = continues
	shot["match_previous"] = matches
	timeline.previousHandoff = handoff
	timeline.previousExit = exit
	timeline.previousSpeaker = speaker
	timeline.previousFraming = requiredString(shot, "end_framing")
	timeline.next = cut
	return nil
}

const storyboardCutInstruction = `切(?:换)?镜头?|正反打|反打|切(?:到|入|成|至)?(?:特写|近景|反面)|(?:切换|变换)(?:机位|视角)|多机位(?:切换|交替)`

var storyboardCameraCutRequest = regexp.MustCompile(storyboardCutInstruction + `|\b(?:hard cut|reverse shot|cut to|switch angles)\b`)
var storyboardNoCameraCut = regexp.MustCompile(`(?:不要|不能|禁止|严禁|避免|不许|不必|无需|不)(?:再|随意|突然|直接)?\s*(?:` + storyboardCutInstruction + `)|\b(?:(?:do\s+not|don['’]t|never)\s+(?:(?:hard\s+)?cut(?:\s+to)?|switch\s+angles|(?:use\s+)?(?:a\s+)?reverse\s+shot)|no cuts?)\b`)
var storyboardSingleTake = regexp.MustCompile(`一镜到底|\b(?:single take|one take)\b`)
var storyboardQuotedDialogue = regexp.MustCompile(`“[^”]*”|‘[^’]*’|「[^」]*」|『[^』]*』|"[^"\n]*"|(?:^|[^\p{L}\p{N}])'[^'\n]+'`)
var storyboardCutException = regexp.MustCompile(`(?:但是|不过|但|除非|\b(?:but|however|unless)\b)`)

func configureStoryboardSceneTimeline(timeline *storyboardSceneTimeline, contract storyboardGenerationContract, output, request map[string]any) {
	timeline.shortFilm = contract.WorkType == botmodel.StoryboardWorkTypeShort
	timeline.voiceMode = storyboardRequestedVoiceMode(contract, output, request)
	materials := output["materials"]
	if definitions, _ := storyboardValueItems(request[botmodel.StoryboardMaterialsInputKey]); len(definitions) > 0 {
		materials = definitions
	}
	_, materialTypes, lookup, _ := normalizeStoryboardMaterials(materials)
	for key, id := range lookup {
		if materialTypes[id] != "character" {
			delete(lookup, key)
		}
	}
	timeline.materialIDLookup = lookup
	text := strings.ToLower(strings.Join([]string{requiredString(request, "prompt"), requiredString(mapField(request, storyboardScreenplayInputKey), "production_request")}, "。"))
	text = storyboardQuotedDialogue.ReplaceAllString(text, " ")
	text = storyboardCutException.ReplaceAllString(text, "；$0")
	forbidden, exception := false, false
	timeline.requestedCuts = false
	timeline.requestedSingleTake = storyboardSingleTake.MatchString(text)
	for _, clause := range strings.FieldsFunc(text, storyboardPropClauseBoundary) {
		clause = strings.TrimSpace(clause)
		if storyboardNoCameraCut.MatchString(clause) {
			forbidden = true
		} else if storyboardCameraCutRequest.MatchString(clause) {
			timeline.requestedCuts = true
			if match := storyboardCutException.FindStringIndex(clause); match != nil && match[0] == 0 {
				exception = true
			}
		}
	}
	timeline.requestedSingleTake = timeline.requestedSingleTake || forbidden && !exception
}

func storyboardTimelineVisibleSpeaker(lines []any, lookup map[string]string) string {
	speaker := ""
	for _, raw := range lines {
		line, _ := raw.(map[string]any)
		if normalizeStoryboardSpeechKind(requiredString(line, "kind")) != "dialogue" ||
			normalizeStoryboardSpeakerMode(requiredString(line, "speaker_mode")) != "visible" || requiredString(line, "text") == "" {
			continue
		}
		rawID := requiredString(line, "character_id")
		if lookup[storyboardLookupKey(rawID)] == "" {
			// Unknown or not yet streamed aliases cannot authorize a camera cut.
			return ""
		}
		id := resolveStoryboardMaterialID(rawID, lookup)
		if speaker != "" && speaker != id {
			return ""
		}
		speaker = id
	}
	return speaker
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

func storyboardSpeechUnits(text string) int {
	count, inWord := 0, false
	for _, r := range text {
		switch {
		case unicode.Is(unicode.Han, r) || unicode.In(r, unicode.Hiragana, unicode.Katakana, unicode.Hangul):
			count++
			inWord = false
		case unicode.IsDigit(r):
			count++
			inWord = false
		case unicode.IsLetter(r):
			if !inWord {
				count++
			}
			inWord = true
		case r != '\'' && r != '’':
			inWord = false
		}
	}
	return count
}

func projectStoryboardPlanningShots(output, request map[string]any, contract storyboardGenerationContract) (map[string]any, error) {
	var timeline storyboardSceneTimeline
	if contract.SceneTimeline {
		var err error
		timeline, err = readStoryboardSceneTimeline(output["scene_timeline"])
		if err != nil {
			return nil, err
		}
		configureStoryboardSceneTimeline(&timeline, contract, output, request)
	}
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
		if !contract.SceneTimeline {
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
			continue
		}
		if err := timeline.projectShot(shot, connection); err != nil {
			return nil, fmt.Errorf("镜头 %d：%w", index+1, err)
		}
		seconds := shot["duration"].(int)
		if duration, err := normalizeStoryboardShotDuration(seconds, contract); err != nil || duration != seconds {
			return nil, fmt.Errorf("镜头 %d 的 %d 秒编排不符合当前模型的单镜时长", index+1, seconds)
		}
	}
	if contract.SceneTimeline {
		if total := timeline.beats[len(timeline.beats)-1].end; float64(timeline.next) != total {
			return nil, fmt.Errorf("镜头只拍到第 %d 秒，时间线还有 %g 秒未安排", timeline.next, total-float64(timeline.next))
		}
		if err := applyStoryboardSceneTimelineProps(output, projected, timeline); err != nil {
			return nil, err
		}
	}
	result := maps.Clone(output)
	result["shots"] = projected
	return result, nil
}

func applyStoryboardSceneTimelineProps(output map[string]any, projected []any, timeline storyboardSceneTimeline) error {
	propNames := map[string]string{}
	materials, _ := storyboardValueItems(output["materials"])
	for _, raw := range materials {
		material, _ := raw.(map[string]any)
		if normalizeStoryboardMaterialType(requiredString(material, "type")) == "prop" {
			id := requiredString(material, "id")
			if id != "" {
				propNames[id] = firstStoryboardText(requiredString(material, "name"), id)
			}
		}
	}
	initialPropByID := make(map[string]storyboardInitialProp, len(timeline.initialProps))
	for _, prop := range timeline.initialProps {
		if propNames[prop.materialID] == "" {
			return fmt.Errorf("initial_props 中的 %s 不是已定义的道具素材（type=prop）", prop.materialID)
		}
		for _, raw := range projected {
			shot := raw.(map[string]any)
			if !slices.Contains(storyboardStringItems(shot["material_ids"]), prop.materialID) {
				continue
			}
			if storyboardPropEntersDuringShot(shot, propNames[prop.materialID], prop.placement) {
				prop.entryMode = "offscreen_enter"
			}
			if prop.entryMode == "offscreen_enter" {
				hidden := storyboardStringItems(shot["opening_hidden_props"])
				if !slices.Contains(hidden, prop.materialID) {
					shot["opening_hidden_props"] = append(hidden, prop.materialID)
				}
			}
			break
		}
		initialPropByID[prop.materialID] = prop
	}
	for segStart := 0; segStart < len(projected); {
		segEnd := segStart
		for segEnd+1 < len(projected) && projected[segEnd+1].(map[string]any)["continue_previous"] == true {
			segEnd++
		}
		openingShot := projected[segStart].(map[string]any)
		openingIDs := storyboardStringItems(openingShot["material_ids"])
		openingSet := make(map[string]bool, len(openingIDs))
		for _, id := range openingIDs {
			openingSet[id] = true
		}
		var stagedProps []storyboardInitialProp
		if segStart == 0 {
			for _, id := range openingIDs {
				if prop, ok := initialPropByID[id]; ok && prop.entryMode == "in_frame" {
					stagedProps = append(stagedProps, prop)
				}
			}
		}
		for k := segStart + 1; k <= segEnd; k++ {
			shot := projected[k].(map[string]any)
			for _, id := range storyboardStringItems(shot["material_ids"]) {
				if propNames[id] == "" || openingSet[id] {
					continue
				}
				prop, declared := initialPropByID[id]
				if declared && prop.entryMode == "in_frame" {
					entry := requiredString(mapField(openingShot, "continuity_state"), "entry")
					if segStart == 0 || strings.Contains(entry, propNames[id]) {
						openingIDs = append(openingIDs, id)
						openingSet[id] = true
						stagedProps = append(stagedProps, prop)
					}
					continue
				}
				if declared && prop.entryMode == "offscreen_enter" {
					continue
				}
				if timeline.hasInitialProps {
					return fmt.Errorf("续拍镜头 %d 出现了开场未登记的道具「%s」（%s）：若开场就在画内请加入 initial_props(entry_mode=in_frame) 并放入开场镜头，若从画外或遮挡处取出请标为 offscreen_enter 并在节拍写出取出过程", k+1, propNames[id], id)
				}
			}
		}
		if len(openingIDs) > len(storyboardStringItems(openingShot["material_ids"])) {
			updated := make([]any, len(openingIDs))
			for i, id := range openingIDs {
				updated[i] = id
			}
			openingShot["material_ids"] = updated
		}
		if segStart == 0 && len(stagedProps) > 0 {
			state := maps.Clone(mapField(openingShot, "continuity_state"))
			entry := requiredString(state, "entry")
			var additions []string
			for _, prop := range stagedProps {
				name := propNames[prop.materialID]
				if name != "" && !strings.Contains(entry, name) {
					additions = append(additions, fmt.Sprintf("%s开场已位于%s（%s）", name, prop.placement, prop.state))
				}
			}
			if len(additions) > 0 {
				if entry != "" && !strings.HasSuffix(entry, "。") && !strings.HasSuffix(entry, "；") {
					entry += "。"
				}
				entry += strings.Join(additions, "；") + "。"
				state["entry"] = entry
				openingShot["continuity_state"] = state
				if handoff := mapField(openingShot, "handoff"); handoff != nil && requiredString(handoff, "incoming") != "" {
					handoff = maps.Clone(handoff)
					handoff["incoming"] = entry
					openingShot["handoff"] = handoff
				}
			}
		}
		segStart = segEnd + 1
	}
	return nil
}

// A wrongly staged prop can still enter during its first shot. Scope the
// fallback to the named prop and leave an already visible held prop in frame.
var storyboardPropReveal = regexp.MustCompile(`取出|掏出|拿出|随身(?:带来|携带)|带进|带入`)
var storyboardPropHeld = regexp.MustCompile(`左手|右手|双手|手里|手中|掌中|掌心|指间|手持|握住|握着|拿着`)
var storyboardPropSetDown = regexp.MustCompile(`递出|轻放|放在[^，。；、！？\n]{0,16}上`)

func storyboardPropEntersDuringShot(shot map[string]any, name, placement string) bool {
	entry := requiredString(mapField(shot, "continuity_state"), "entry")
	visibleHold := storyboardPropHeld.MatchString(placement)
	for _, clause := range strings.FieldsFunc(entry, storyboardPropClauseBoundary) {
		if strings.Contains(clause, name) && storyboardPropHeld.MatchString(clause) {
			visibleHold = true
		}
	}
	for _, field := range []string{entry, requiredString(shot, "video_prompt")} {
		for _, clause := range strings.FieldsFunc(field, storyboardPropClauseBoundary) {
			if !strings.Contains(clause, name) {
				continue
			}
			if storyboardPropReveal.MatchString(clause) || (!visibleHold && storyboardPropSetDown.MatchString(clause)) {
				return true
			}
		}
	}
	return false
}

func storyboardPropClauseBoundary(r rune) bool {
	return strings.ContainsRune("，,。；;！？\n", r)
}
