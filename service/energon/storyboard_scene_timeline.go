package energon

import (
	"fmt"
	"maps"
	"math"
	"strings"
)

const storyboardLongBeatSeconds = 4

const storyboardSceneTimelineRules = `本次先排戏，再设计摄影。一句话创意展开为有可见变化的小场景；已有剧本保留原有动作、停顿、对白和顺序。不要要求用户补动作提示词。
全场从 0 秒累计计时，换拍不归零。cues 中的 done_at 是该动作阶段完成的时刻；起点由上一条完成时刻确定。每拍最后一条 done_at 就是拍末，全场末条等于成片时长。短动作完成就收手，随后排可见反应；把自然停顿单独计时，不延长前一动作。多人同场只写此刻发生的双方动作；递交或展示面向接收者，不朝镜头。` + storyboardShotImageModeRule + `shared_end_shot_id 留空。默认只录人物同期台词和表演声。sound_cue 留空、sound_lead_ms 填 0；明确要现场环境原声才设计底声。镜内不配乐，交给全片的音乐节点。
1. 先输出 scene_timeline，再输出 target_shot_count 和 shots。先排人物与道具，不写机位、运镜或切镜。opening_state 按原文确定谁从哪里来、去哪里，人物分处哪个固定地标的哪侧；来者与迎接者不可互换。交代朝向、视线、手和主要道具状态，从首拍动作发生前或正在进行的时刻开始，不提前摆出结果。移动沿同一套地标排起点、通路和终点，已越过的边界不再次越过，除非剧情确实折返。人物已在场的开场，除非剧情明确要静候，第一秒就让承担开场叙事的角色做出有原因、看得见的身体动作。反应写清视线从谁或什么移到哪里，目标要符合站位。道具转移写清谁先碰到、谁接住重量、何时放手；没碰到不能带动物件，失去支撑就落到承接面。手有意不松时，让另一人完成自己的动作，不让两人悬着等切点。end_state 写这一拍最后一刻可见的状态，可以在动作中途；没变就用空字符串。下一拍接这个状态，不重做上拍。只有真正换场或跳时才在新一拍填 reset_state；已保存剧本标明 reset 的场次按这个规则开场。
2. 台词只在说话开始的那一拍写一次，speech.start_time 同样用全场秒数。先排停顿、眼神和语气，再定发声时刻，留足说完和回应的时间。不要切开一句话，不在表演里复述台词；角色和道具在同场一直沿用共用设定，不为切镜重新入场。道具操作写清哪只手支撑、哪只手操作、视线落在哪，不能让同一只手同时做互斥的动作。没有其他声音要求时 production_plan.voice_mode 用 native，保留人物同期原声；未要求字幕时 subtitle_mode 用 off。
3. 排完戏才确定 shots：先让观众看清动作发生的部位、接触的物件或被触发的反应，再决定跟拍、移焦或换机位。反应是落点时，保留那个角色的表演时间，让首尾构图分别看得见本人在反应前后的视线、手势或姿态；推拉和景别变化不能代替人物表演。默认用固定机位拍清人物动作与回应，画内能看清就保持景别、轴线和焦点。只有主体即将离开取景、需要揭示画外信息，或剧本明确指定时才运镜；选一次有目的的移动，不叠加推拉、横移、环绕和移焦。固定机位也可跨多个生成段，不因满五秒就换镜头或启动相机。同机位续拍用 camera_connection=continue，系统等待上段视频并取实际末帧作为下段起始参考，两段在同一机位、方向、速度与动作阶段交接。同一场戏默认一次连续拍摄。镜头数或时长只决定分几段生成，不授权剪切。开场就选能容纳整段表演的机位；要看近些就让人物自然走近，或让本机位连续靠近，不能另开近景。只有原剧本明确要求多机位、反打或独立插入镜时才填 allow_camera_cuts=true，按指定位置切；长镜头、连续运镜或不切镜一律为 false。首镜和换场开场也写 cut，不绑定旧画面。camera_moves 用相对本镜的秒数只框出确需移动的时段；人物视线或身体转向不代表相机要动，description 和构图只写怎么呈现既定状态，不另编动作。handoff 只安排镜间相机及声场交接，不重拍上一镜动作、台词或音效。
4. cut_at_second 是本镜结束的全场累计秒数（三段各五秒为 5、10、15），可以落在一拍或一个连续动作的中间。先按自然表演排节拍，不按生成段等分；能分清接点前后阶段时写为不同 cue，只写各阶段实际发生的部分。{{timeline_seam}}拍内接点写在 end_framing 的主体位置与姿态，拍末取 end_state。start_framing、end_framing 分别画该时刻：起点留出路程，动作跨段就画途中，真正到达才画终点；静候保留原位。相邻切点之差须符合模型支持的时长，最后一个切点等于全场时长；换场前切镜，不切断一句对白。duration、首尾状态、镜内动作、对白时刻和镜间绑定由系统按时间生成。`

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
	mapField(mapField(mapField(properties, "production_plan"), "properties"), "voice_mode")["description"] = "默认 native，保留人物同期声，不逐镜生成环境底声；明确要求另配音用 auto，要求静音用 off。"
	handoff := mapField(fields, "handoff")
	handoffFields := mapField(handoff, "properties")
	handoffFields["reaction_cut"] = map[string]any{"type": "boolean", "description": "仅同场换机位，前镜说话、下一镜先拍听者无声反应时为 true。两机位重叠拍同一瞬间：前镜末四分之一秒保留说话人的尾音，后镜前四分之一秒只有听者表情与底声，不开口、不安排接触音；合成会先切画面再切声音，成片比素材之和略短。要求足时、连续运镜、匹配运动或真正换场均为 false。"}
	mapField(handoffFields, "sound_cue")["description"] = "默认留空；仅用户明确要求现场环境原声时设计连续底声：只写稳定声源的远近、强弱和空间混响。同一地点换机位不另起底声。对白、笑声、脚步和道具声写在对应的表演节拍，不能作为循环底声。明确静音时留空。"
	delete(handoffFields, "match_action")
	mapField(handoffFields, "camera_path")["description"] = "仅同一摄影路线穿过相通空间时写途经的开口和逐步显露的新空间，否则留空。"
	mapField(handoffFields, "outgoing")["description"] = "仅补充 end_framing 未包含的接点姿态或持物状态；能由尾帧构图得知时留空。"
	delete(fields, "camera_instruction")
	fields["camera_moves"] = map[string]any{
		"type": "array", "maxItems": 1, "description": "先按固定机位取景，人物都在画内且反应可读时填空数组。只在现有构图即将失去主体、新信息还在画外或用户明确要移动摄影时，给出必要的移动时间窗；可在一拍中途开始或收住。",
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
	beatFields := map[string]any{
		"cues":          storyboardPerformanceSchema(map[string]any{"type": "number", "exclusiveMinimum": 0}, "各阶段按全场累计完成秒数递增，不在本拍重新计时。末条是本拍结束时刻；4 秒及以上的拍须安排至少两个阶段。"),
		"end_state":     map[string]any{"type": "string", "description": "本拍末人物相对地标的位置及道具状态；还在途中就写到哪一步，无变化留空。"},
		"motion_at_end": map[string]any{"type": "string", "description": "只写接点尚在移动的部位、目标和方向。已经停住的手势或注视是状态，写入 end_state；没有运动就留空。"},
		"reset_state":   map[string]any{"type": "string", "description": "仅换场或跳时后重新建立的开场状态；第一拍和同一时空内留空。"},
		"speech":        fields["speech"],
	}
	mapField(schema, "properties")["scene_timeline"] = map[string]any{
		"type": "object",
		"properties": map[string]any{
			"continuous_camera_route": map[string]any{"type": "string", "description": "原文要求贯穿全场的同一条运镜（如一路跟拍）时，只在这里写跟谁、朝向与速度；各生成段继承，不重新写。固定机位、分场或只在局部运镜填空串。"},
			"allow_camera_cuts":       map[string]any{"type": "boolean", "description": "原剧本明确指定同场换机位才为 true；一般剧情描述、镜头数量和生成段时长都不是切镜要求。换场或跳时由 reset_state 表示。"},
			"opening_state":           map[string]any{"type": "string", "minLength": 1, "description": "按原文确定人物位于哪个固定地标的哪侧，以及来处和目的地；与 storyline 一致，不互换来者与迎接者。此处不设计摄影机。"},
			"beats": map[string]any{"type": "array", "minItems": 1, "items": map[string]any{
				"type": "object", "properties": beatFields, "required": []any{"cues", "end_state", "motion_at_end", "reset_state", "speech"}, "additionalProperties": false,
			}},
		},
		"required": []any{"continuous_camera_route", "allow_camera_cuts", "opening_state", "beats"}, "additionalProperties": false,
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

type storyboardSceneTimeline struct {
	continuousRoute string
	allowCameraCuts bool
	beats           []storyboardSceneBeat
	next            int
	previousExit    string
	previousHandoff map[string]any
}

func readStoryboardSceneTimeline(value any) (storyboardSceneTimeline, error) {
	plan, _ := value.(map[string]any)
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
	camera := "固定机位，人物按节拍表演，取景不随视线漂移"
	movesAtEntry, movesAtExit := false, false
	if timeline.continuousRoute != "" {
		camera = timeline.continuousRoute
		movesAtEntry, movesAtExit = true, true
	} else if len(moves) == 1 {
		move, _ := moves[0].(map[string]any)
		from, fromOK := numberValue(move["start_time"])
		through, throughOK := numberValue(move["end_time"])
		duration := float64(duration)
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
			} else if beat.reset {
				if connected && (sceneConnection == "continue" || sceneConnection == "match") {
					entry = timeline.previousExit
				} else {
					connected = false
				}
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
					action = "首帧已进行的动作顺势接演，不重做起势"
				}
				if right == end {
					action += "；在本拍末完成这一阶段"
				}
			} else if right < end {
				action += "；本段只演到共用接点的进行中状态，后续留给下一段"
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
				line = maps.Clone(line)
				line["start_time"] = start - fromSecond
				speech = append(speech, line)
			}
		}
	}
	continues := connected && (sceneConnection == "continue" || sceneConnection == "" && (!timeline.allowCameraCuts || shot["camera_connection"] == "continue"))
	if !continues || !movesAtEntry {
		delete(timeline.previousHandoff, "camera_through")
	}
	matches := connected && !continues
	handoff := mapField(shot, "handoff")
	if handoff == nil {
		handoff = map[string]any{}
	}
	if outgoingMotion != "" {
		handoff["outgoing_motion"] = outgoingMotion
	}
	handoff["outgoing"] = exit
	if continues {
		handoff["incoming"] = entry
	}
	handoff["match_action"] = matches && requiredString(timeline.previousHandoff, "outgoing_motion") != ""
	if !matches {
		handoff["reaction_cut"] = false
	}
	if !movesAtExit || cutSecond == timeline.beats[len(timeline.beats)-1].end {
		delete(handoff, "camera_through")
	}
	if timeline.continuousRoute != "" && cutSecond < timeline.beats[len(timeline.beats)-1].end {
		handoff["camera_through"] = timeline.continuousRoute
	}
	if !movesAtEntry && !movesAtExit && len(moves) == 0 {
		delete(handoff, "camera_path")
	}
	if err := projectStoryboardFramePositions(shot); err != nil {
		return err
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
	timeline.next = cut
	return nil
}

func projectStoryboardPlanningShots(output, request map[string]any, contract storyboardGenerationContract) (map[string]any, error) {
	var timeline storyboardSceneTimeline
	if contract.SceneTimeline {
		var err error
		timeline, err = readStoryboardSceneTimeline(output["scene_timeline"])
		if err != nil {
			return nil, err
		}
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
	}
	result := maps.Clone(output)
	result["shots"] = projected
	return result, nil
}
