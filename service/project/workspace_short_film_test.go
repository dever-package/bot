package project

import (
	"encoding/json"
	energonservice "github.com/dever-package/bot/service/energon"
	"os"
	"slices"
	"strings"
	"testing"

	botmodel "github.com/dever-package/bot/model/energon"
	assetservice "github.com/dever-package/bot/service/asset"
	energoninput "github.com/dever-package/bot/service/energon/input"
	teamservice "github.com/dever-package/bot/service/team"
)

func TestCanvasShortFilmProductionDialogueMasterAndContinuity(t *testing.T) {
	powers := []teamservice.PowerOption{
		{ID: 1, Key: "img", Kind: "image", OutputType: botmodel.OutputTypeGeneral},
		{ID: 2, Key: "vid", Kind: "video", OutputType: botmodel.OutputTypeGeneral},
		{ID: 3, Key: "tts", Kind: "audio", OutputType: botmodel.OutputTypeSpeech},
		{ID: 4, Key: "cmp", Kind: "video", OutputType: botmodel.OutputTypeVideoCompose},
	}
	source := map[string]any{"id": "board-1", "type": "power", "output_type": botmodel.OutputTypeStoryboard}
	document := map[string]any{
		"work_type":    botmodel.StoryboardWorkTypeShort,
		"aspect_ratio": "9:16",
		"production_plan": map[string]any{
			"output_target": "final_video",
			"voice_mode":    botmodel.StoryboardVoiceModeDialogue,
			"subtitle_mode": "auto",
		},
		"materials": []any{
			map[string]any{"id": "c1", "type": "character", "name": "女主", "voice": "温柔姐姐"},
			map[string]any{"id": "c2", "type": "character", "name": "男主", "voice": "爽朗青年"},
			map[string]any{"id": "sc1", "type": "scene", "name": "咖啡馆"},
		},
		"shots": []any{
			map[string]any{
				"id": "s1", "order": 1, "duration": 6, "shot_image_mode": "first_frame",
				"material_ids": []any{"c1", "sc1"},
				"speech": []any{
					map[string]any{"id": "l1", "kind": "dialogue", "character_id": "c1", "speaker_mode": "visible", "start_time": 0, "text": "你先说清楚条件。", "subtitle_enabled": true},
				},
			},
			map[string]any{
				"id": "s2", "order": 2, "duration": 6, "shot_image_mode": "first_frame",
				"continue_previous": true, "material_ids": []any{"c2", "sc1"},
				"speech": []any{
					map[string]any{"id": "l2", "kind": "dialogue", "character_id": "c2", "speaker_mode": "visible", "start_time": 0, "text": "房本只写我妈名字。", "subtitle_enabled": true},
				},
			},
			map[string]any{
				"id": "s3", "order": 3, "duration": 6, "shot_image_mode": "first_frame",
				"continue_previous": true, "material_ids": []any{"c1", "sc1"},
				"speech": []any{
					map[string]any{"id": "l3", "kind": "dialogue", "character_id": "c1", "speaker_mode": "visible", "start_time": 0, "text": "那这顿饭你买单吧。", "subtitle_enabled": true},
				},
			},
			map[string]any{
				"id": "s4", "order": 4, "duration": 5, "shot_image_mode": "first_frame",
				"continue_previous": true, "material_ids": []any{"c2", "sc1"},
				"speech": []any{},
			},
		},
	}

	canvas, err := canvasShortFilmProduction(source, document, powers)
	if err != nil {
		t.Fatalf("canvasShortFilmProduction failed: %v", err)
	}
	nodes := sliceValue(canvas["nodes"])

	speechNodes := map[string]map[string]any{}
	shotNodes := map[string]map[string]any{}
	var sceneNodeID string
	charRefCount := 0
	var composeNode map[string]any
	for _, raw := range nodes {
		n := mapValue(raw)
		item := mapValue(n["storyboard_item"])
		switch textValue(item["item_type"]) {
		case "scene":
			sceneNodeID = textValue(n["id"])
		case "character":
			if len(sliceValue(item["reference_node_ids"])) > 0 {
				charRefCount++
			}
		case "speech":
			speechNodes[textValue(item["item_id"])] = n
		case "shot":
			shotNodes[textValue(item["item_id"])] = n
		case "video_compose":
			composeNode = n
		}
	}

	if sceneNodeID == "" || charRefCount != 2 {
		t.Fatalf("expected two-stage scene->character references on both characters, scene=%q charRefCount=%d", sceneNodeID, charRefCount)
	}
	if len(speechNodes) != 2 {
		t.Fatalf("expected exactly 2 per-character master speech nodes, got %d: %v", len(speechNodes), speechNodes)
	}
	c1Master := speechNodes["master:char:c1"]
	if c1Master == nil {
		t.Fatal("missing master:char:c1 speech node")
	}
	if got := len(sliceValue(valueAtPath(c1Master, "storyboard_item", "master_lines"))); got != 2 {
		t.Fatalf("expected 2 lines in master:char:c1, got %d", got)
	}

	// Dialogue runs post-video: master:char:c1 depends on s1 & s3 (so dubbing locks onto the
	// video actor's real voice), while s1 shoots directly from its single locked seat frame.
	c1Deps := canvasStringList(valueAtPath(c1Master, "storyboard_item", "dependency_node_ids"))
	if !slices.Contains(c1Deps, textValue(shotNodes["s1"]["id"])) || !slices.Contains(c1Deps, textValue(shotNodes["s3"]["id"])) {
		t.Fatalf("expected master:char:c1 to depend on s1 and s3 videos, got %v", c1Deps)
	}
	s1Item := mapValue(shotNodes["s1"]["storyboard_item"])
	if got := len(sliceValue(s1Item["reference_node_ids"])); got != 1 {
		t.Fatalf("dialogue shot s1 must pass exactly 1 locked seat frame to video model, got %d: %v", got, s1Item["reference_node_ids"])
	}

	// The third continuation consumes the preceding video exactly like the first two.
	s4Item := mapValue(shotNodes["s4"]["storyboard_item"])
	if textValue(s4Item["shared_start_shot_id"]) != "s3" || !slices.Contains(canvasStringList(s4Item["dependency_node_ids"]), textValue(shotNodes["s3"]["id"])) || len(sliceValue(s4Item["reference_node_ids"])) != 0 {
		t.Fatalf("expected s4 to continue the s3 video, got shared_start_shot_id=%q", s4Item["shared_start_shot_id"])
	}

	// Composition clips for dialogue must have original_volume=0 and adr_align=true on speaking shots
	comp := mapValue(valueAtPath(composeNode, "composer_draft", "video_composition"))
	clips := sliceValue(comp["clips"])
	if len(clips) != 4 {
		t.Fatalf("expected 4 clips, got %d", len(clips))
	}
	c0 := mapValue(clips[0])
	if canvasFloat64Value(c0["original_volume"]) != 0 || !boolValue(c0["adr_align"]) {
		t.Fatalf("expected clip 0 original_volume=0 and adr_align=true, got %v", c0)
	}
	c3 := mapValue(clips[3])
	if canvasFloat64Value(c3["original_volume"]) != 0 || boolValue(c3["adr_align"]) {
		t.Fatalf("expected silent reaction clip 3 original_volume=0 and adr_align=false, got %v", c3)
	}
}

func TestSelectCanvasStoryboardVoiceOption(t *testing.T) {
	options := []energoninput.PowerParamOption{
		{Name: "薇薇安·明亮清丽", Value: "薇薇安·明亮清丽", Group: "女声"},
		{Name: "温柔姐姐", Value: "温柔姐姐", Group: "女声"},
		{Name: "沉稳大叔", Value: "沉稳大叔", Group: "男声"},
		{Name: "低沉磁性", Value: "低沉磁性", Group: "男声"},
		{Name: "爽朗青年", Value: "爽朗青年", Group: "男声"},
	}

	opt, exact := selectCanvasStoryboardVoiceOption(options, "薇薇安·明亮清丽", "薇薇安·明亮清丽", "master:char:c1")
	if !exact || opt.Value != "薇薇安·明亮清丽" || opt.Group != "女声" {
		t.Fatalf("expected exact match, got %+v exact=%v", opt, exact)
	}

	optF, exactF := selectCanvasStoryboardVoiceOption(options, "26岁女性，普通话，直爽轻快。", "26岁女性，普通话，直爽轻快。", "master:char:linwan")
	if exactF || optF.Group != "女声" || optF.Value != "薇薇安·明亮清丽" {
		t.Fatalf("expected bright female voice, got %+v exact=%v", optF, exactF)
	}

	optM, exactM := selectCanvasStoryboardVoiceOption(options, "28岁男性，普通话，沉稳克制。", "28岁男性，普通话，沉稳克制。", "master:char:luchen")
	if exactM || optM.Group != "男声" {
		t.Fatalf("expected calm male voice, got %+v exact=%v", optM, exactM)
	}
}

func TestCanvasShortFilmDialogueFramesRespectComposition(t *testing.T) {
	powers := []teamservice.PowerOption{
		{ID: 1, Key: "img", Kind: "image", OutputType: botmodel.OutputTypeGeneral},
		{ID: 2, Key: "vid", Kind: "video", OutputType: botmodel.OutputTypeGeneral},
		{ID: 3, Key: "tts", Kind: "audio", OutputType: botmodel.OutputTypeSpeech},
		{ID: 4, Key: "cmp", Kind: "video", OutputType: botmodel.OutputTypeVideoCompose},
	}
	source := map[string]any{"id": "board-1", "type": "power", "output_type": botmodel.OutputTypeStoryboard}
	document := map[string]any{
		"work_type":    botmodel.StoryboardWorkTypeShort,
		"aspect_ratio": "16:9",
		"production_plan": map[string]any{
			"output_target": "final_video",
			"voice_mode":    botmodel.StoryboardVoiceModeDialogue,
			"subtitle_mode": "auto",
		},
		"materials": []any{
			map[string]any{"id": "c1", "type": "character", "name": "女儿", "voice": "元气少女"},
			map[string]any{"id": "c2", "type": "character", "name": "妈妈", "voice": "温柔姐姐"},
			map[string]any{"id": "sc1", "type": "scene", "name": "客厅"},
		},
		"shots": []any{
			map[string]any{
				"id": "s1", "order": 1, "duration": 6, "shot_image_mode": "first_frame",
				"material_ids": []any{"c1", "c2", "sc1"},
				"speech": []any{
					map[string]any{"id": "l1", "kind": "dialogue", "character_id": "c1", "speaker_mode": "visible", "start_time": 0, "text": "我就要嫁给做程序员的！", "subtitle_enabled": true},
				},
			},
			map[string]any{
				"id": "s2", "order": 2, "match_previous": true, "duration": 6, "shot_image_mode": "first_frame",
				"material_ids": []any{"c1", "c2", "sc1"},
				"speech": []any{
					map[string]any{"id": "l2", "kind": "dialogue", "character_id": "c2", "speaker_mode": "visible", "start_time": 0, "text": "你别胡闹！", "subtitle_enabled": true},
				},
			},
			map[string]any{
				"id": "s3", "order": 3, "match_previous": true, "duration": 6, "shot_image_mode": "first_frame",
				"material_ids": []any{"c1", "sc1"},
				"speech": []any{
					map[string]any{"id": "l3", "kind": "dialogue", "character_id": "c1", "speaker_mode": "visible", "start_time": 0, "text": "凭什么我闺蜜能嫁？", "subtitle_enabled": true},
				},
			},
		},
	}
	canvas, err := canvasShortFilmProduction(source, document, powers)
	if err != nil {
		t.Fatalf("canvasShortFilmProduction failed: %v", err)
	}
	var c1NodeID, c2NodeID string
	frameNodes := map[string]map[string]any{}
	shotNodes := map[string]map[string]any{}
	for _, raw := range sliceValue(canvas["nodes"]) {
		n := mapValue(raw)
		item := mapValue(n["storyboard_item"])
		switch textValue(item["item_type"]) {
		case "character":
			if textValue(item["item_id"]) == "c1" {
				c1NodeID = textValue(n["id"])
			} else if textValue(item["item_id"]) == "c2" {
				c2NodeID = textValue(n["id"])
			}
		case "shot_image":
			frameNodes[textValue(n["id"])] = n
		case "shot":
			shotNodes[textValue(item["item_id"])] = n
		}
	}
	if len(frameNodes) != 3 {
		t.Fatalf("expected independent start frames for all three shots, got %d", len(frameNodes))
	}
	s1Refs := sliceValue(valueAtPath(shotNodes["s1"], "storyboard_item", "reference_node_ids"))
	s3Refs := sliceValue(valueAtPath(shotNodes["s3"], "storyboard_item", "reference_node_ids"))
	if len(s1Refs) != 1 || len(s3Refs) != 1 || textValue(s1Refs[0]) == textValue(s3Refs[0]) {
		t.Fatalf("expected s1 and s3 to use independent frames, got s1=%v s3=%v", s1Refs, s3Refs)
	}
	deps := canvasStringList(valueAtPath(frameNodes[textValue(s3Refs[0])], "storyboard_item", "dependency_node_ids"))
	if len(deps) != 1 || deps[0] != textValue(shotNodes["s2"]["id"]) {
		t.Fatalf("cut requires preceding video: %v", deps)
	}
	s1FrameRefs := canvasStringList(valueAtPath(frameNodes[textValue(s1Refs[0])], "storyboard_item", "reference_node_ids"))
	if !slices.Contains(s1FrameRefs, c1NodeID) || !slices.Contains(s1FrameRefs, c2NodeID) {
		t.Fatalf("missing planned cast in two-shot: %v", s1FrameRefs)
	}
}

func TestWorkspaceCanvasAssetContentPreservesSlicedLines(t *testing.T) {
	payload := map[string]any{
		"node_results": []any{
			map[string]any{
				"asset": map[string]any{
					"version": map[string]any{
						"content": map[string]any{
							"url": "https://cdn.example/master.mp3",
						},
					},
				},
			},
		},
	}
	fallback := map[string]any{
		"url": "https://cdn.example/master.mp3",
		"sliced_lines": map[string]any{
			"l1": map[string]any{"url": "https://cdn.example/l1.wav", "duration": 3.8},
		},
	}
	got := mapValue(workspaceCanvasAssetContent(payload, fallback))
	if mapValue(got["sliced_lines"])["l1"] == nil {
		t.Fatalf("expected sliced_lines to be preserved on saved asset content, got %v", got)
	}
	doc := assetservice.EnsureDocument(map[string]any{
		"type": "doc",
		"content": []any{
			map[string]any{"type": "editorMediaAudio", "attrs": map[string]any{"src": "https://cdn.example/master.mp3"}},
		},
		"sliced_lines": fallback["sliced_lines"],
	}, "audio")
	if mapValue(doc["sliced_lines"])["l1"] == nil {
		t.Fatalf("expected EnsureDocument to preserve sliced_lines on structured audio doc, got %v", doc)
	}
}

func TestValidateStoryboardDialogueHardGuards(t *testing.T) {
	baseDoc := func(shots []any) map[string]any {
		return map[string]any{
			"version":        storyboardVersion,
			"work_type":      botmodel.StoryboardWorkTypeShort,
			"visual_mode":    botmodel.StoryboardVisualModePhotoreal,
			"aspect_ratio":   "16:9",
			"narrator_voice": "",
			"production_plan": map[string]any{
				"output_target":        "final_video",
				"voice_mode":           botmodel.StoryboardVoiceModeDialogue,
				"subtitle_mode":        "auto",
				"shot_visual_strategy": "auto",
			},
			"references": []any{},
			"materials": []any{
				map[string]any{"id": "c1", "type": "character", "name": "小萌", "prompt": "酒红连衣裙高马尾", "voice": "元气女声", "reference_keys": []any{}},
				map[string]any{"id": "c2", "type": "character", "name": "周女士", "prompt": "浅米白真丝衬衫低盘发", "voice": "温和女声", "reference_keys": []any{}},
				map[string]any{"id": "sc1", "type": "scene", "name": "客厅", "prompt": "明亮现代客厅", "voice": "", "reference_keys": []any{}},
			},
			"shots": shots,
		}
	}
	makeShot := func(id string, order int, dur int, cont bool, mids []any, speech []any) map[string]any {
		return map[string]any{
			"id": id, "order": order, "duration": dur, "description": "镜头描述",
			"start_framing": "中近景", "end_framing": "中近景", "camera_instruction": "固定机位",
			"spatial_layout": "客厅沙发旁", "video_prompt": "0-3秒动作", "transition": "",
			"match_previous": false, "continue_previous": cont, "continuity_anchor": "",
			"shot_image_mode": "first_frame", "material_ids": mids, "reference_keys": []any{},
			"continuity_state": map[string]any{"entry": "起拍", "exit": "结束"},
			"speech":           speech, "captions": []any{}, "lyric_line_indexes": []any{},
		}
	}

	for _, mode := range []string{"native", "dialogue"} {
		doc := baseDoc([]any{makeShot("s1", 1, 12, false, []any{"sc1"}, []any{})})
		mapValue(doc["production_plan"])["voice_mode"] = mode
		if err := validateStoryboard(doc); err != nil {
			t.Fatalf("silent long take in %s: %v", mode, err)
		}
	}

	if err := validateStoryboard(baseDoc([]any{
		makeShot("s1", 1, 12, false, []any{"c1", "sc1"}, []any{
			map[string]any{"id": "l1", "kind": "dialogue", "character_id": "c1", "speaker_mode": "visible", "start_time": 0, "text": "超长台词", "subtitle_enabled": true, "subtitle_text": "超长台词"},
		}),
	})); err == nil {
		t.Fatal("expected duration > 10s dialogue shot to be rejected")
	}

	if err := validateStoryboard(baseDoc([]any{
		makeShot("s1", 1, 6, false, []any{"c1", "c2", "sc1"}, []any{
			map[string]any{"id": "l1", "kind": "dialogue", "character_id": "c1", "speaker_mode": "visible", "start_time": 0, "text": "第一句", "subtitle_enabled": true, "subtitle_text": "第一句"},
			map[string]any{"id": "l2", "kind": "dialogue", "character_id": "c2", "speaker_mode": "visible", "start_time": 3, "text": "第二句", "subtitle_enabled": true, "subtitle_text": "第二句"},
		}),
	})); err == nil {
		t.Fatal("expected two visible speakers in one shot to be rejected")
	}

	if err := validateStoryboard(baseDoc([]any{
		makeShot("s1", 1, 6, false, []any{"c1", "sc1"}, []any{
			map[string]any{"id": "l1", "kind": "dialogue", "character_id": "c1", "speaker_mode": "visible", "start_time": 0, "text": "我就要程序员", "subtitle_enabled": true, "subtitle_text": "我就要程序员"},
		}),
		makeShot("s2", 2, 6, true, []any{"c2", "sc1"}, []any{
			map[string]any{"id": "l2", "kind": "dialogue", "character_id": "c2", "speaker_mode": "visible", "start_time": 0, "text": "你别胡闹", "subtitle_enabled": true, "subtitle_text": "你别胡闹"},
		}),
	})); err != nil {
		t.Fatalf("expected continue_previous=true across single-speaker-per-shot switch to be allowed, got: %v", err)
	}
}

func TestCanvasShortFilmNativeCutRefresh(t *testing.T) {
	powers := []teamservice.PowerOption{{ID: 1, Kind: "image", OutputType: botmodel.OutputTypeGeneral}, {ID: 2, Kind: "video", OutputType: botmodel.OutputTypeGeneral}, {ID: 3, Kind: "video", OutputType: botmodel.OutputTypeVideoCompose}}
	handoff := map[string]any{"sound_cue": "雨声", "sound_lead_ms": 0}
	incoming := map[string]any{"id": "b", "duration": 5, "shot_image_mode": "first_frame", "match_previous": true, "handoff": handoff}
	plan := map[string]any{"voice_mode": "native", "subtitle_mode": "off", "output_target": "final_video"}
	outgoing := map[string]any{"id": "a", "duration": 5, "shot_image_mode": "first_frame",
		"speech": []any{map[string]any{"kind": "dialogue", "text": "请坐。"}}}
	document := map[string]any{"type": "storyboard", "work_type": "short", "production_plan": plan, "shots": []any{outgoing, incoming}}
	source := map[string]any{"id": "board", "result_output": document}
	canvas, err := canvasShortFilmProduction(source, document, powers)
	if err != nil {
		t.Fatal(err)
	}
	nodes := sliceValue(canvas["nodes"])
	draft := mapValue(valueAtPath(mapValue(nodes[len(nodes)-1]), "composer_draft", "video_composition"))
	cut := func(draft map[string]any) map[string]any {
		return mapValue(mapValue(sliceValue(draft["clips"])[0])["transition_to_next"])
	}
	if cut(draft)["reaction_cut"] != true || cut(draft)["carry_room_tone"] != true {
		t.Fatalf("missing native reaction: %v", cut(draft))
	}
	node := canvasRunNode{StoryboardItem: map[string]any{"source_node_id": "board", "item_type": "video_compose"}}
	refresh := func() map[string]any { return cut(refreshCanvasVideoCompositionReferences(node, draft, nil, canvas)) }
	incoming["speech"] = []any{map[string]any{"kind": "dialogue", "text": "好。", "start_time": 0.4}}
	if refresh()["reaction_cut"] != true {
		t.Fatal("eligible saved shots without an explicit flag should get a reaction cut")
	}
	mapValue(sliceValue(incoming["speech"])[0])["start_time"] = 0.399
	if refresh()["reaction_cut"] == true {
		t.Fatal("an early incoming line must prevent an automatic reaction cut")
	}
	delete(outgoing, "speech")
	delete(incoming, "speech")
	handoff["reaction_cut"] = true
	if refresh()["reaction_cut"] == true {
		t.Fatal("recomputing after deleting dialogue must drop the saved reaction flag")
	}
	handoff["sound_lead_ms"] = 300
	if refresh()["sound_lead_ms"] != 300 {
		t.Fatalf("lost current lead: %v", refresh())
	}
	assertHard := func() {
		t.Helper()
		got := refresh()
		if len(got) != 3 || got["type"] != "none" || got["match_color"] != true {
			t.Fatalf("unexpected auto transition: %v", got)
		}
	}
	plan["voice_mode"] = "dialogue"
	assertHard()
	plan["voice_mode"] = "native"
	handoff["match_action"] = true
	if refresh()["match_ambient_level"] != true || refresh()["sound_lead_ms"] != nil {
		t.Fatal("action cut must match ambience only")
	}
	handoff["match_action"] = false
	incoming["continue_previous"] = true
	if refresh()["seamless_continuation"] != true || refresh()["match_ambient_level"] != true {
		t.Fatal("missing continuation")
	}
	plan["voice_mode"] = "off"
	if refresh()["seamless_continuation"] != true || refresh()["carry_room_tone"] != true || refresh()["match_ambient_level"] != true {
		t.Fatal("voice_mode=off short film should preserve seamless ambient transition")
	}
	offCanvas, err := canvasShortFilmProduction(source, document, powers)
	if err != nil {
		t.Fatal(err)
	}
	offNodes := sliceValue(offCanvas["nodes"])
	offClips := sliceValue(valueAtPath(mapValue(offNodes[len(offNodes)-1]), "composer_draft", "video_composition", "clips"))
	if len(offClips) == 0 || canvasFloat64Value(mapValue(offClips[0])["original_volume"]) != 1 {
		t.Fatalf("voice_mode=off short film should preserve original_volume=1, got %v", offClips)
	}
	plan["voice_mode"] = "native"
	incoming["continue_previous"] = false
	draft["audio_tracks"] = []any{map[string]any{"id": "music", "kind": "music"}}
	if refresh()["sound_lead_ms"] != 300 {
		t.Fatal("music blocked sound lead")
	}
	draft["audio_tracks"] = []any{map[string]any{"kind": "narration"}}
	assertHard()
	draft["audio_tracks"] = []any{}
	second := mapValue(sliceValue(draft["clips"])[1])
	second["subtitle_tracks"] = []any{map[string]any{"id": "sub"}}
	if refresh()["sound_lead_ms"] != 300 {
		t.Fatal("subtitle blocked sound lead")
	}
	second["subtitle_tracks"] = []any{}
	first := cloneInput(mapValue(sliceValue(draft["clips"])[0]))
	first["transition_to_next"] = map[string]any{"type": "fade", "duration_ms": 300}
	draft["clips"] = []any{first, second}
	if refresh()["type"] != "fade" {
		t.Fatal("manual transition overwritten")
	}
	for _, raw := range []map[string]any{{"type": "none", "carryRoomTone": true, "reactionCut": true}, {"type": "none", "carry_room_tone": true, "reaction_cut": true}} {
		got, err := resolveCanvasVideoTransition("a", raw)
		if err != nil || got["reaction_cut"] != true || got["carry_room_tone"] != true {
			t.Fatalf("transition transport %v: %v", got, err)
		}
	}
}

func TestCanvasShortFilmWorkTypes(t *testing.T) {
	for _, tc := range []struct {
		workType, voice string
		allowed         bool
	}{{"short", "native", true}, {"drama", "native", true}, {"promo", "narration", false}, {"short_video", "narration", false}, {"mashup", "narration", false}, {"mv", "off", false}} {
		source := map[string]any{"id": "board", "type": "power", "output_type": "storyboard", "composer_draft": map[string]any{"storyboard_work_type": tc.workType}}
		_, err := prepareCanvasShortFilmRun(CanvasRunRequest{StartNodeID: "board", Canvas: map[string]any{"nodes": []any{source}}})
		if (err == nil) != tc.allowed {
			t.Fatalf("unexpected eligibility for %s: %v", tc.workType, err)
		}
		plan, err := normalizeStoryboardProductionPlan(nil, tc.workType)
		if err != nil || plan["voice_mode"] != tc.voice {
			t.Fatalf("unexpected %s plan: %v, %v", tc.workType, plan, err)
		}
	}
	for _, spec := range botmodel.StoryboardReferencePurposeSpecs() {
		for _, kind := range spec.MediaKinds {
			short := botmodel.ValidateStoryboardReferencePurpose("short", kind, spec.Key)
			drama := botmodel.ValidateStoryboardReferencePurpose("drama", kind, spec.Key)
			if (short == nil) != (drama == nil) {
				t.Errorf("%s/%s has different reference permissions", kind, spec.Key)
			}
		}
	}
}

func TestSyncCanvasShotPromptDuration(t *testing.T) {
	raw := "5.5–6 秒：周明低头划手机。本段仅推进至第 6 秒接点状态（手拿单子）。时长：6 秒"
	got := syncCanvasShotPromptDuration(raw, 6, 8)
	if !strings.Contains(got, "时长：8 秒") || !strings.Contains(got, "第 8 秒接点状态") || !strings.Contains(got, "5.5–8 秒：") {
		t.Fatalf("expected prompt duration markers synced to 8s, got: %s", got)
	}
}

func TestCanvasShortFilmEntryMaterials(t *testing.T) {
	shot := map[string]any{"id": "start", "duration": 5, "shot_image_mode": "first_frame", "material_ids": []any{"shop", "alias", "owner", "watch"}, "entering_material_ids": []any{"alias", "owner", "watch"}}
	remapStoryboardShotMaterialIDs(shot, map[string]string{"alias": "owner"})
	if !slices.Equal(canvasStringList(shot["entering_material_ids"]), []string{"owner", "watch"}) {
		t.Fatal(shot)
	}
	doc := map[string]any{"work_type": "short", "shots": []any{shot}, "materials": []any{
		map[string]any{"id": "shop", "type": "scene", "name": "店面"},
		map[string]any{"id": "owner", "type": "character", "name": "店主"},
		map[string]any{"id": "watch", "type": "prop", "name": "怀表"},
	}}
	source := map[string]any{"id": "story", "result_output": doc}
	powers := []teamservice.PowerOption{{ID: 1, Kind: "image", OutputType: "general"}, {ID: 2, Kind: "video", OutputType: "general"}, {ID: 3, Kind: "video", OutputType: botmodel.OutputTypeVideoCompose}}
	canvas, err := canvasShortFilmProduction(source, doc, powers)
	if err != nil {
		t.Fatal(err)
	}
	for _, raw := range sliceValue(canvas["nodes"]) {
		item := mapValue(mapValue(raw)["storyboard_item"])
		if item["item_type"] == "shot_image" && item["frame_role"] == "start" {
			if !slices.Equal(canvasStringList(item["reference_node_ids"]), []string{canvasShortFilmItemID("story", "scene", "shop")}) {
				t.Fatal(item)
			}
			return
		}
	}
	t.Fatal("missing start frame")
}

func TestCanvasShortFilmWatchShop(t *testing.T) {
	raw, err := os.ReadFile("../../test/storyboard_watch_shop.json")
	if err != nil {
		t.Fatal(err)
	}
	var doc map[string]any
	if err = json.Unmarshal(raw, &doc); err != nil {
		t.Fatal(err)
	}
	source := map[string]any{"id": "story", "result_output": doc}
	powers := []teamservice.PowerOption{{ID: 1, Kind: "image", OutputType: "general"}, {ID: 2, Kind: "video", OutputType: "general"}, {ID: 3, Kind: "video", OutputType: botmodel.OutputTypeVideoCompose}}
	canvas, err := canvasShortFilmProduction(source, doc, powers)
	if err != nil {
		t.Fatal(err)
	}
	var images []string
	for _, r := range sliceValue(canvas["nodes"]) {
		n := mapValue(r)
		m := mapValue(n["storyboard_item"])
		if m["item_type"] != "shot_image" {
			continue
		}
		images = append(images, textValue(m["item_id"]))
		if slices.Contains(canvasStringList(m["reference_node_ids"]), canvasShortFilmItemID("story", "prop", "watch")) {
			t.Fatal(m)
		}
		if m["shot_id"] == "s3" && !slices.Equal(canvasStringList(m["dependency_node_ids"]), []string{canvasShortFilmItemID("story", "shot", "s2")}) {
			t.Fatal(m)
		}
	}
	if !slices.Equal(images, []string{"start:s1", "start:s3"}) {
		t.Fatal(images)
	}
	p, err := energonservice.BuildStoryboardProductionPrompt(doc, energonservice.StoryboardProductionPromptRequest{ItemID: "watch", ItemType: "prop"})
	if err != nil || !strings.Contains(p.Prompt, "纯中性灰") || strings.Contains(p.Prompt, "暖黄台灯") {
		t.Fatal(p.Prompt, err)
	}
}

func TestStoryboardDirectEditAndAppend(t *testing.T) {
	for _, spec := range botmodel.StoryboardWorkTypeSpecs() {
		t.Run(spec.Key, func(t *testing.T) {
			current := map[string]any{"work_type": spec.Key, "shots": []any{map[string]any{"id": "first", "duration": 5, "scene_index": 1, "end_framing": "旧构图"}}}
			for i, id := range []string{"first", "new"} {
				prompt, err := storyboardShotGenerationPrompt(current, id, i, 2, 5, "慢动作转身")
				if err != nil || strings.Contains(prompt, "action_cues") || !strings.Contains(prompt, "保留原定动作顺序、已有素材 ID 和未改动的机位关系") || !strings.Contains(prompt, "慢动作转身") {
					t.Fatal(err, prompt)
				}
				if i == 0 && !strings.Contains(prompt, "接上下镜") || i == 1 && !strings.Contains(prompt, "不重演上一镜") {
					t.Fatal(err, prompt)
				}
				if i == 1 {
					if spec.Key == botmodel.StoryboardWorkTypeMV && !strings.Contains(prompt, "speech 使用空数组") {
						t.Fatalf("MV mirror shot must keep empty speech: %s", prompt)
					}
					if spec.Key != botmodel.StoryboardWorkTypeMV && !strings.Contains(prompt, "speech 保留原词和说话人") {
						t.Fatalf("%s mirror shot should preserve speech: %s", spec.Key, prompt)
					}
				}
				generated := map[string]any{"shots": []any{map[string]any{"id": id, "duration": 5, "continue_previous": i == 1, "image_prompt": "逆光", "video_prompt": "转身"}}}
				shot, _, err := mergeGeneratedStoryboardShot(current, generated, id, i, 5)
				if err != nil || shot["start_framing"] != "逆光" || shot["video_prompt"] != "转身" || i == 0 && shot["scene_index"] != 1 {
					t.Fatal(err, shot)
				}
			}
		})
	}
}

func TestCanvasStoryboardTransformFirstLast(t *testing.T) {
	doc := map[string]any{
		"work_type":    botmodel.StoryboardWorkTypeShort,
		"aspect_ratio": "9:16",
		"production_plan": map[string]any{
			"output_target": "final_video",
			"voice_mode":    "native",
		},
		"materials": []any{},
		"shots": []any{
			map[string]any{
				"id":              "s1",
				"order":           1,
				"duration":        10,
				"beat":            "手掌遮镜覆面变装",
				"internal_cut":    "transform",
				"image_prompt":    "室内白墙黑T恤自拍",
				"end_framing":     "地下通道白礼帽无相黑西装",
				"video_prompt":    "抬手遮镜隐藏硬切变装大步走来",
				"shot_image_mode": botmodel.StoryboardShotImageFirstLast,
				"material_ids":    []any{},
				"reference_keys":  []any{},
				"speech":          []any{},
			},
		},
	}
	source := map[string]any{"id": "story", "composer_draft": map[string]any{"storyboard_work_type": botmodel.StoryboardWorkTypeShort}}
	powers := []teamservice.PowerOption{{ID: 1, Kind: "image", OutputType: "general"}, {ID: 2, Kind: "video", OutputType: "general"}, {ID: 3, Kind: "video", OutputType: botmodel.OutputTypeVideoCompose}}
	prod, err := canvasShortFilmProduction(source, doc, powers)
	if err != nil {
		t.Fatal(err)
	}
	var sawStart, sawEnd, sawVideo bool
	for _, raw := range sliceValue(prod["nodes"]) {
		m := mapValue(mapValue(raw)["storyboard_item"])
		switch m["item_type"] {
		case "shot_image":
			if m["item_id"] == "start:s1" {
				sawStart = true
			}
			if m["item_id"] == "end:s1" {
				sawEnd = true
			}
		case "shot":
			if m["item_id"] == "s1" {
				sawVideo = true
				if m["shot_image_mode"] != botmodel.StoryboardShotImageFirstLast {
					t.Fatalf("expected first_last mode on shot video metadata, got %v", m)
				}
				if len(canvasStringList(m["reference_node_ids"])) != 2 {
					t.Fatalf("expected both start and end frame refs, got %v", m["reference_node_ids"])
				}
			}
		}
	}
	if !sawStart || !sawEnd || !sawVideo {
		t.Fatalf("expected start, end, and video nodes, got start=%v end=%v video=%v", sawStart, sawEnd, sawVideo)
	}

	shot := mapValue(sliceValue(doc["shots"])[0])
	shot["keyframe_mode"], shot["reference_keys"] = "ref_image", []any{"portrait"}
	doc["references"] = []any{map[string]any{"kind": "image", "key": "portrait", "asset_id": uint64(12)}}
	for _, role := range []string{"start", "end"} {
		frame, err := prepareCanvasStoryboardProductionNodeFromDocument(canvasRunNode{StoryboardItem: map[string]any{"item_type": "shot_image", "shot_id": "s1", "frame_role": role}}, doc)
		if err != nil || (valueAtPath(frame.StoryboardItem, "bound_first_frame", "asset_id") == uint64(12)) != (role == "start") || role == "end" && !strings.Contains(frame.ComposerPrompt, "白礼帽") {
			t.Fatal(role, err, frame.StoryboardItem, frame.ComposerPrompt)
		}
	}
	node, err := prepareCanvasStoryboardSourceParams(t.Context(), canvasRunNode{
		StoryboardItem:      map[string]any{"item_type": "shot", "item_id": "s1"},
		StoryboardVideoPlan: canvasStoryboardVideoPlan{targets: []uint64{2}},
	}, doc)
	if err != nil || valueAtPath(node.StoryboardItem, canvasStoryboardProductionPreparedKey, "internal_cut") != true {
		t.Fatal(err, node.StoryboardItem)
	}
	reviewRes, err := (WorkspaceService{}).inspectCanvasStoryboardShotVideo(t.Context(), node,
		map[string]any{
			"status": "success",
			"output": map[string]any{"videos": []any{"https://example.com/v.mp4"}},
		},
	)
	if err != nil {
		t.Fatal(err)
	}
	meta := mapValue(mapValue(reviewRes["output"])["meta"])
	if meta["video_review_status"] != "skipped" {
		t.Fatalf("expected transform hard-cut review skipped, got %v", meta)
	}
}

func TestCanvasShortFilmAppendContinuityEntry(t *testing.T) {
	prev := map[string]any{"exit": "举起"}
	current := map[string]any{"shots": []any{map[string]any{"id": "a", "continuity_state": prev}}, "materials": []any{map[string]any{"id": "p", "name": "杯子", "type": "prop"}}}
	state := map[string]any{"entry": "", "exit": "放好"}
	generated := map[string]any{"materials": []any{map[string]any{"id": "cup", "type": "prop", "name": "杯子"}}, "shots": []any{map[string]any{"id": "b", "duration": 5, "continue_previous": true, "image_prompt": "", "video_prompt": "放好", "material_ids": []any{"cup"}, "continuity_state": state}}}
	shot, _, err := mergeGeneratedStoryboardShot(current, generated, "b", 1, 5)
	if err != nil {
		t.Fatal(err)
	}
	out := mapValue(shot["continuity_state"])
	if out["entry"] != "举起" || out["exit"] != "放好" {
		t.Fatal(out)
	}
}
