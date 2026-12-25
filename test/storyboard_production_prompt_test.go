package test

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	botmodel "github.com/dever-package/bot/model/energon"
	energonservice "github.com/dever-package/bot/service/energon"
	energoninput "github.com/dever-package/bot/service/energon/input"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	botadapters "github.com/dever-package/bot/service/energon/protocol/adapters"
)

func TestStoryboardProductionFullPromptReachesModelRequest(t *testing.T) {
	for _, scenario := range []struct{ item, role, edited string }{
		{"shot_image", "start", ""}, {"shot_image", "end", ""}, {"shot", "", ""},
		{"shot_image", "start", "用户修改后的完整图片要求：从日光切到夜晚的蓝色灯光"},
		{"shot", "", "用户修改后的完整镜头要求：按下开关，室内灯光由暗到亮"},
	} {
		t.Run(scenario.item+"/"+scenario.role+"/"+scenario.edited, func(t *testing.T) {
			document := storyboardProductionTestDocument()
			document["style_prompt"] = strings.Repeat("保留全部视觉细节。", 100) + "风格末尾标记"
			shot := document["shots"].([]any)[0].(map[string]any)
			shot["beat"] = "硬切至同场另一侧中景，剪辑说明不属于镜内动作"
			shot["transition"] = "从上一镜切入新机位"
			shot["image_prompt"] = "人物站在窗前，阴天柔光，曝光稳定"
			shot["end_framing"] = "人物按下开关，台灯亮起，桌面变为暖光"
			shot["video_prompt"] = strings.Repeat("保留本镜全部视听细节。", 100) +
				"人物按下开关，台灯亮起，随后收手走向桌边。室内低声雨声贯穿本镜。"
			shot["speech"] = []any{map[string]any{"kind": "dialogue", "character_id": "character-1", "start_time": 0.5, "text": "这次把声音也带上。"}}
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
				ItemType: scenario.item, ItemID: "shot-1", FrameRole: scenario.role, EditablePrompt: scenario.edited,
				NativeAudio: scenario.item == "shot",
			})
			if err != nil {
				t.Fatal(err)
			}
			wantStyle := scenario.item == "shot_image" && scenario.role == "start" && scenario.edited == ""
			if strings.Contains(projection.Prompt, document["style_prompt"].(string)) != wantStyle {
				t.Fatalf("style presence mismatch want=%v: %s", wantStyle, projection.Prompt)
			}
			if scenario.edited != "" && !strings.Contains(projection.Prompt, scenario.edited) {
				t.Fatalf("editable prompt dropped: %s", projection.Prompt)
			}
			kind := "image"
			if scenario.item == "shot" {
				kind = "video"
			}
			references := generationPromptReferences()[:1]
			request := &botprotocol.ShemicRequest{
				Protocol:             botmodel.ProtocolComfyUI,
				Input:                map[string]any{"instructions": projection.Prompt, "images": []string{references[0].URL}},
				MediaReferencePrompt: generationPromptContext(references),
			}
			repo := generationPromptRepository{serviceParams: []botmodel.ServiceParam{
				{ID: 1, ParamID: 1, Key: "500.prompt", ParamRule: botmodel.ServiceParamRuleDirect, Status: 1},
				{ID: 2, ParamID: 2, Key: "501.file", ParamRule: botmodel.ServiceParamRuleAttachment, Mapping: "[1]", Status: 1},
			}}
			mapped, err := energoninput.BuildMapped(context.Background(), repo, request, energoninput.Target{
				PowerID: 1, ServiceID: 1, Kind: kind, MediaParams: []energoninput.PowerParam{{ParamID: 2, AcceptedKinds: []string{"image"}}},
			})
			if err != nil {
				t.Fatal(err)
			}
			native, err := (botadapters.ComfyUIAdapter{}).BuildNativeRequest(botprotocol.NativeInput{
				Request: request, Mapped: mapped,
				Provider: botmodel.Provider{Host: "https://example.invalid", Protocol: botmodel.ProtocolComfyUI},
				Account:  botmodel.Account{Key: "{\"username\":\"test-user\",\"password\":\"test-password\"}"},
				Power:    botmodel.Power{Kind: kind}, Service: botmodel.Service{Type: kind},
				ServiceEndpoint: botmodel.ServiceEndpoint{InterfaceType: botmodel.ServiceEndpointTypeWorkflowJSON,
					WorkflowJSON: "{\"500\":{\"class_type\":\"Prompt\",\"inputs\":{\"prompt\":\"\"}},\"501\":{\"class_type\":\"LoadURL\",\"inputs\":{\"file\":\"\"}}}"},
			})
			if err != nil {
				t.Fatal(err)
			}
			inputs, name, err := botprotocol.ComfyWorkflowInput(botprotocol.NormalizeMap(native.Body["prompt"]), "500.prompt")
			if err != nil {
				t.Fatal(err)
			}
			sent := botprotocol.AsText(inputs[name])
			if !strings.HasPrefix(sent, projection.Prompt) {
				t.Fatal("model request replaced or truncated the full production prompt")
			}
			if strings.Contains(sent, shot["beat"].(string)) || strings.Contains(sent, shot["transition"].(string)) {
				t.Fatal("editing instructions leaked into the model request")
			}
			if scenario.item == "shot" {
				if !strings.Contains(sent, "这次把声音也带上。") {
					t.Fatal("model request dropped the authored dialogue")
				}
				if scenario.edited == "" && !strings.Contains(sent, shot["video_prompt"].(string)) {
					t.Fatal("model request dropped the authored video_prompt")
				}
			}
		})
	}
}

func TestStoryboardDirectArrivalAppearance(t *testing.T) {
	d := storyboardProductionTestDocument()
	s := d["shots"].([]any)[0].(map[string]any)
	s["image_prompt"], s["video_prompt"] = "空站台", "甲从车厢下车"
	s["material_ids"] = []any{"scene-1", "character-1"}
	s["entering_material_ids"] = []any{"character-1"}
	d["materials"].([]any)[0].(map[string]any)["prompt"] = "成年男性，外貌对齐参考图1（ref-1），穿白衬衫"
	img, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: "start"})
	if err != nil || strings.Contains(img.Prompt, "参考角色图") {
		t.Fatal(err, img.Prompt)
	}
	vid, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", NativeAudio: true})
	if err != nil || !strings.Contains(vid.Prompt, "甲出场时的外观：成年男性，穿白衬衫") || strings.Contains(vid.Prompt, "参考图1") {
		t.Fatal(err, vid.Prompt)
	}
	// Continuation shot with a newly entering character also receives clean appearance text.
	d["shots"] = []any{
		map[string]any{"id": "a", "duration": 5, "image_prompt": "门外", "video_prompt": "拍门", "material_ids": []any{"scene-1"}},
		map[string]any{"id": "b", "duration": 5, "continue_previous": true, "image_prompt": "", "video_prompt": "甲开门", "material_ids": []any{"scene-1", "character-1"}},
	}
	vid2, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "b", NativeAudio: true})
	if err != nil || !strings.Contains(vid2.Prompt, "甲出场时的外观：成年男性，穿白衬衫") || strings.Contains(vid2.Prompt, "ref-1") {
		t.Fatal(err, vid2.Prompt)
	}
	// Match-previous cut where character was already visible skips redundant appearance repeat.
	d["shots"] = []any{
		map[string]any{"id": "a", "duration": 5, "image_prompt": "客厅", "video_prompt": "甲起身", "material_ids": []any{"scene-1", "character-1"}},
		map[string]any{"id": "b", "duration": 5, "match_previous": true, "image_prompt": "门边侧拍", "video_prompt": "甲开门", "material_ids": []any{"scene-1", "character-1"}, "entering_material_ids": []any{"character-1"}},
	}
	vidCut, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "b", NativeAudio: true})
	if err != nil || strings.Contains(vidCut.Prompt, "甲出场时的外观") {
		t.Fatalf("already-visible character on match_previous must not repeat appearance: %v / %s", err, vidCut.Prompt)
	}
	// Continuation shot entering a new scene in a single take injects the new scene's visual setting once.
	d["materials"] = append(d["materials"].([]any), map[string]any{
		"id": "scene-2", "type": "scene", "name": "卧室", "prompt": "暖色台灯照亮木质床头与米白窗帘",
	})
	d["shots"] = []any{
		map[string]any{"id": "a", "duration": 5, "image_prompt": "客厅", "video_prompt": "甲走向卧室门口", "material_ids": []any{"scene-1", "character-1"}},
		map[string]any{"id": "b", "duration": 5, "continue_previous": true, "image_prompt": "", "video_prompt": "镜头跟拍穿过房门走进卧室", "material_ids": []any{"scene-2", "character-1"}},
		map[string]any{"id": "c", "duration": 5, "continue_previous": true, "image_prompt": "", "video_prompt": "甲在床边坐下", "material_ids": []any{"scene-2", "character-1"}},
	}
	vidEnterScene, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "b", NativeAudio: true})
	if err != nil || !strings.Contains(vidEnterScene.Prompt, "运镜进入新场景“卧室”：暖色台灯照亮木质床头与米白窗帘") {
		t.Fatalf("continuous take entering new scene must include scene description: %v / %s", err, vidEnterScene.Prompt)
	}
	vidStayScene, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "c", NativeAudio: true})
	if err != nil || strings.Contains(vidStayScene.Prompt, "运镜进入新场景") {
		t.Fatalf("staying in the same scene must not repeat new-scene description: %v / %s", err, vidStayScene.Prompt)
	}
}

func TestStoryboardDirectPhotorealReferencesUseLocalVisuals(t *testing.T) {
	d := storyboardProductionTestDocument()
	s := d["shots"].([]any)[0].(map[string]any)
	s["image_prompt"] = "傍晚公寓门外走廊，江屿抬手准备敲门"
	s["material_ids"] = []any{"character-1", "scene-1"}
	img, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: "start"})
	if err != nil || !strings.Contains(img.Prompt, "角色图仅定外观，神情姿态按本帧") || strings.Contains(img.Prompt, "沿用参考场景的空间布局") || !strings.Contains(img.Prompt, "画幅：16:9") {
		t.Fatal(err, img.Prompt)
	}
}

func TestStoryboardProductionPreparationIsSharedByPreflightAndRun(t *testing.T) {
	runSource := readStoryboardProductionSource(t, "service/project/workspace_run.go")
	preflightSource := readStoryboardProductionSource(t, "service/project/workspace_storyboard_frame.go")
	if !strings.Contains(runSource, "prepareCanvasStoryboardProductionNode(") {
		t.Fatal("run path does not use the shared storyboard production preparation")
	}
	if !strings.Contains(preflightSource, "prepareCanvasStoryboardSourceParams(") {
		t.Fatal("preflight path does not reuse the prepared storyboard document")
	}
	if !strings.Contains(runSource, "prepareCanvasStoryboardVideoReferences(") || !strings.Contains(preflightSource, "prepareCanvasStoryboardVideoReferences(") {
		t.Fatal("preflight and execution must bind the same video frame inputs")
	}
	preparationSource := readStoryboardProductionSource(t, "service/project/workspace_storyboard_production.go")
	for _, contract := range []string{
		`return prepareCanvasStoryboardProductionNodeFromDocument(node, document)`,
		`canvasStoryboardEditablePrompt(node, generatedPrompt)`,
		`EditablePrompt: editablePrompt`,
		`node.ComposerPrompt = projection.Prompt`,
		`params["prompt"] = projection.Prompt`,
		`projection.StartFramePrompt`,
		`projection.EndFramePrompt`,
	} {
		if !strings.Contains(preparationSource, contract) {
			t.Fatalf("manual storyboard prompt compatibility is missing %q", contract)
		}
	}
	frontSource := readStoryboardProductionSource(t, "front/src/nodes/body-work/space/space-storyboard-derived-specs.ts")
	if strings.Contains(frontSource, `resolution: "2k"`) {
		t.Fatal("storyboard derived nodes must not force a 2k model parameter")
	}
	if !strings.Contains(preparationSource, "energonservice.PlanStoryboardVideoFrames(document,") {
		t.Fatal("shot video source selection must use the confirmed storyboard's frame mode and continuity")
	}
	referenceSource := readStoryboardProductionSource(t, "front/src/nodes/body-work/space/space-storyboard-reference.ts")
	if strings.Contains(referenceSource, "inferStoryboardReferencePurpose") ||
		strings.Contains(referenceSource, "storyboardReferenceContext") {
		t.Fatal("reference purposes must not be inferred from prompt keywords")
	}
	teamPowerSource := readStoryboardProductionSource(t, "service/team/frontend.go")
	if !strings.Contains(teamPowerSource, `energoninput.AppendMediaReferenceIndex(`) ||
		!strings.Contains(teamPowerSource, `req.MediaReferences,`) {
		t.Fatal("shared power execution must index the actual bound media references")
	}
}

func TestStoryboardShotImagePromptIndexesActualReferenceOrder(t *testing.T) {
	references := []energoninput.MediaReference{
		{Kind: "image", Label: "角色甲", Usage: "images"},
		{Kind: "image", Label: "室内场景", Usage: "images"},
		{Kind: "image", Label: "剧情道具", Usage: "images"},
	}
	prompt := energoninput.AppendMediaReferenceIndex("生成当前分镜参考图。", references)
	for _, expected := range []string{
		"图1（参考图1）= 第1张图片输入；素材标签：@角色甲（用途：参考图）",
		"图2（参考图2）= 第2张图片输入；素材标签：@室内场景（用途：参考图）",
		"图3（参考图3）= 第3张图片输入；素材标签：@剧情道具（用途：参考图）",
	} {
		if !strings.Contains(prompt, expected) {
			t.Fatalf("media reference index is missing %q: %s", expected, prompt)
		}
	}
	prompt = energoninput.AppendMediaReferenceIndex(prompt, references)
	if strings.Count(prompt, "参考素材索引（顺序与本次媒体输入一致）：") != 1 {
		t.Fatal("media reference index must be idempotent")
	}
}

func storyboardProductionTestDocument() map[string]any {
	return map[string]any{
		"visual_mode":  "photoreal",
		"style_prompt": "自然纪实风格",
		"aspect_ratio": "16:9",
		"references": []any{
			map[string]any{"key": "ref-1", "label": "外观参考", "purpose": "character"},
		},
		"materials": []any{
			map[string]any{"id": "character-1", "type": "character", "name": "甲", "prompt": "短发，深色外套", "reference_keys": []any{"ref-1"}},
			map[string]any{"id": "scene-1", "type": "scene", "name": "乙", "prompt": "有门窗和桌子的室内", "reference_keys": []any{}},
			map[string]any{"id": "prop-1", "type": "prop", "name": "丙", "prompt": "放在桌面上的物件", "reference_keys": []any{}},
		},
		"shots": []any{
			map[string]any{
				"id":                 "shot-1",
				"order":              1,
				"duration":           5,
				"description":        "甲从门边走向桌面",
				"beat":               "走到桌边",
				"camera_instruction": "中景固定机位",
				"image_prompt":       "中景，人物位于门边",
				"start_framing":      "中景，人物位于门边",
				"end_framing":        "中景，人物位于桌边",
				"video_prompt":       "走到桌边，动作自然",
				"material_ids":       []any{"character-1", "scene-1", "prop-1"},
				"reference_keys":     []any{"ref-1"},
				"shot_image_mode":    "first_last",
				"continuity_state": map[string]any{
					"entry": "甲站在门边",
					"exit":  "甲站在桌边",
				},
			},
		},
	}
}

func readStoryboardProductionSource(t *testing.T, relativePath string) string {
	t.Helper()
	data, err := os.ReadFile(filepath.Join("..", filepath.FromSlash(relativePath)))
	if err != nil {
		t.Fatal(err)
	}
	return string(data)
}

func TestStoryboardNewSceneFrameKeepsCharactersFromPreviousScene(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["match_previous"] = false
	shot["continue_previous"] = false
	projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
		ItemType: "shot_image", ItemID: "shot-1", FrameRole: "start", PreviousSceneFrame: true,
	})
	if err != nil {
		t.Fatal(err)
	}
	for _, want := range []string{"本镜换场", "与参考画面是同一个人", "不继承人物参考画面的环境光"} {
		if !strings.Contains(projection.Prompt, want) {
			t.Fatalf("previous scene frame rule missing %q: %s", want, projection.Prompt)
		}
	}
}

func TestStoryboardProductionPhotorealReferencesAndOpening(t *testing.T) {
	doc := storyboardProductionTestDocument()
	shot := doc["shots"].([]any)[0].(map[string]any)
	shot["image_prompt"] = "她偏头看向门边，手搭在门把上"
	project := func(kind, id, role, edit string) string {
		t.Helper()
		got, err := energonservice.BuildStoryboardProductionPrompt(doc, energonservice.StoryboardProductionPromptRequest{
			ItemType: kind, ItemID: id, FrameRole: role, EditablePrompt: edit,
		})
		if err != nil {
			t.Fatal(err)
		}
		return got.Prompt
	}
	for _, mode := range []string{"photoreal", "stylized"} {
		doc["visual_mode"] = mode
		real := mode == "photoreal"
		actor := project("character", "character-1", "", "")
		scene := project("scene", "scene-1", "", "")
		start := project("shot_image", "shot-1", "start", "")
		if strings.Contains(actor, "皮肤纹理") != real || !strings.Contains(actor, "外观参考") || strings.Contains(actor, "自拍") || strings.Contains(scene, "现场光源") != real {
			t.Fatal(actor, scene)
		}
		if strings.Contains(start, "角色图仅定外观，神情姿态按本帧") != real || strings.Contains(start, "沿用参考场景的空间布局") || !strings.Contains(start, "物理比例") {
			t.Fatal(start)
		}
	}
}

func TestStoryboardCameraSetupDualAnchorLocking(t *testing.T) {
	document := map[string]any{
		"visual_mode":  "photoreal",
		"style_prompt": "自然纪实风格",
		"aspect_ratio": "16:9",
		"materials": []any{
			map[string]any{"id": "c1", "type": "character", "name": "陈叔", "prompt": "55岁早餐店主"},
			map[string]any{"id": "c2", "type": "character", "name": "小雨", "prompt": "年轻女孩"},
			map[string]any{"id": "sc1", "type": "scene", "name": "早餐铺", "prompt": "街边小店"},
		},
		"shots": []any{
			map[string]any{"id": "s1", "order": 1, "duration": 5, "camera_setup_id": "cam_two_shot", "shot_image_mode": "first_frame",
				"image_prompt": "双人中景，陈叔站在柜台后", "video_prompt": "陈叔把豆浆递给小雨", "material_ids": []any{"c1", "c2", "sc1"}},
			map[string]any{"id": "s2", "order": 2, "duration": 5, "camera_setup_id": "cam_xiaoyu_cu", "match_previous": true, "shot_image_mode": "first_frame",
				"image_prompt": "小雨近景接过豆浆", "video_prompt": "小雨低头吹豆浆", "material_ids": []any{"c2", "sc1"}},
			map[string]any{"id": "s3", "order": 3, "duration": 5, "camera_setup_id": "cam_two_shot", "match_previous": true, "shot_image_mode": "first_frame",
				"image_prompt": "回到双人中景，陈叔带笑意轻倾，小雨端着豆浆", "video_prompt": "陈叔笑着招呼她慢点喝", "material_ids": []any{"c1", "c2", "sc1"}},
		},
	}
	plan, err := energonservice.PlanStoryboardVideoFrames(document, "s3")
	if err != nil || plan.Connection != "cut" || plan.PreviousID != "s2" || plan.CameraAnchorShotID != "s1" {
		t.Fatalf("expected dual-anchor cut referencing s1, got %+v / %v", plan, err)
	}
	s3Start, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
		ItemType: "shot_image", ItemID: "s3", FrameRole: "start",
	})
	if err != nil {
		t.Fatal(err)
	}
	for _, want := range []string{"图1锁同机位角度", "图2按上一镜真实末帧承接", "回到双人中景，陈叔带笑意轻倾"} {
		if !strings.Contains(s3Start.Prompt, want) {
			t.Fatalf("dual-anchor shot_image missing %q: %s", want, s3Start.Prompt)
		}
	}
	if strings.Contains(s3Start.Prompt, "道具参考图仅用于外观") {
		t.Fatalf("shot without prop material must not inject prop scale rule: %s", s3Start.Prompt)
	}
}

func TestStoryboardDirectVoiceAndFrame(t *testing.T) {
	d := storyboardProductionTestDocument()
	d["production_plan"] = map[string]any{"voice_mode": "native"}
	s := d["shots"].([]any)[0].(map[string]any)
	s["image_prompt"] = "空荡的车站"
	s["material_ids"] = []any{}
	s["reference_keys"] = []any{}
	s["video_prompt"] = "她问：“谁？”"
	d["materials"].([]any)[0].(map[string]any)["voice"] = "轻柔女声"
	build := func(kind string, native bool) string {
		p, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: kind, ItemID: "shot-1", FrameRole: "start", NativeAudio: native})
		if err != nil {
			t.Fatal(err)
		}
		return p.Prompt
	}
	if p := build("shot_image", false); !strings.Contains(p, "自然纪实风格") {
		t.Fatal(p)
	}
	s["continue_previous"] = true
	s["video_prompt"] = "她停下脚步看向站台"
	s["speech"] = []any{nil}
	if p := build("shot", true); !strings.Contains(p, "无台词") || strings.Contains(p, "口型") || !strings.HasPrefix(p, "从上一段真实末帧接演") {
		t.Fatal(p)
	}
	s["video_prompt"] = "她问：“谁？”"
	if p := build("shot", true); strings.Contains(p, "无台词") {
		t.Fatalf("quoted dialogue in video_prompt must not be contradicted by silent cue: %s", p)
	}
	line := map[string]any{"kind": "dialogue", "character_id": "character-1", "text": "谁？"}
	s["speech"] = []any{line}
	d["production_plan"] = map[string]any{"voice_mode": "dialogue"}
	if p := build("shot", false); strings.Count(p, "谁？") != 1 || !strings.Contains(p, "同步口型") {
		t.Fatal(p)
	}
	d["production_plan"] = map[string]any{"voice_mode": "native"}
	s["speech"] = []any{line, line, map[string]any{"kind": "dialogue", "speaker_mode": "offscreen", "offscreen_speaker": "站长", "text": "我。"}}
	p := build("shot", true)
	for _, want := range []string{"谁？", "站长（画外）", "轻柔女声", "普通话"} {
		if strings.Count(p, want) != 1 {
			t.Fatal(p)
		}
	}
	if p := build("shot", false); strings.Contains(p, "站长") {
		t.Fatal(p)
	}
	d["work_type"] = "mv"
	if p := build("shot", true); strings.Contains(p, "站长") {
		t.Fatal(p)
	}
	// Verify narration silent acting and non-mutation.
	d["work_type"] = "reading"
	d["production_plan"] = map[string]any{"voice_mode": "narration"}
	before, _ := json.Marshal(d)
	if p := build("shot", false); !strings.Contains(p, "完全静默表演") {
		t.Fatal(p)
	}
	after, _ := json.Marshal(d)
	if string(before) != string(after) {
		t.Fatal("production mutated storyboard document")
	}
}
