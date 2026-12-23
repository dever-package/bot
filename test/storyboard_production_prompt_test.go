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
		{"shot_image", "start", "用户修改后的完整图片要求：从日光切到夜晚的蓝色灯光"}, {"shot", "", "用户修改后的完整镜头要求：按下开关，室内灯光由暗到亮"},
	} {
		t.Run(scenario.item+"/"+scenario.role+"/"+scenario.edited, func(t *testing.T) {
			document := storyboardProductionTestDocument()
			document["style_prompt"] = strings.Repeat("保留全部视觉细节。", 600) + "风格末尾标记"
			identity := "非人类向导，银蓝色皮肤，额头有两根短触角，穿米白色旅行服"
			document["materials"].([]any)[0].(map[string]any)["prompt"] = identity
			shot := document["shots"].([]any)[0].(map[string]any)
			shot["beat"] = "硬切至同场另一侧中景，剪辑说明不属于镜内动作"
			shot["transition"] = "从上一镜切入新机位"
			shot["video_prompt"] = strings.Repeat("保留本镜全部视听细节。", 600) +
				"0–0.5 秒：人物按下开关，台灯亮起。\n0.5–5 秒：人物收手后走向桌边。室内低声雨声贯穿本镜，脚步声与落脚同步；轻声说话，句末留出停顿。"
			shot["speech"] = []any{map[string]any{"kind": "dialogue", "character_id": "character-1", "start_time": 0.5, "text": "这次把声音也带上。"}}
			shot["continuity_state"] = map[string]any{"entry": "人物站在窗前，阴天柔光，曝光稳定", "exit": "人物按下开关，台灯亮起，桌面变为暖光"}
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
				ItemType: scenario.item, ItemID: "shot-1", FrameRole: scenario.role, EditablePrompt: scenario.edited,
				NativeAudio: scenario.item == "shot",
			})
			if err != nil {
				t.Fatal(err)
			}
			if strings.Contains(projection.Prompt, document["style_prompt"].(string)) != (scenario.item != "shot") || (scenario.edited != "" && !strings.Contains(projection.Prompt, scenario.edited)) {
				t.Fatal("prompt projection dropped authored text")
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
			if !strings.HasPrefix(botprotocol.AsText(inputs[name]), projection.Prompt) {
				t.Fatal("model request replaced or truncated the full production prompt")
			}
			if strings.Contains(botprotocol.AsText(inputs[name]), shot["beat"].(string)) || strings.Contains(botprotocol.AsText(inputs[name]), shot["transition"].(string)) {
				t.Fatal("editing instructions leaked into the model request")
			}
			wantIdentityCount := 1
			if scenario.item == "shot" {
				wantIdentityCount = 0
			}
			if strings.Count(botprotocol.AsText(inputs[name]), identity) != wantIdentityCount {
				t.Fatalf("item=%s identity count mismatch: want %d", scenario.item, wantIdentityCount)
			}
			if strings.Contains(botprotocol.AsText(inputs[name]), "不自行添加侧光扫过") {
				t.Fatal("generic lighting prose leaked into model request")
			}
			if scenario.role == "start" && !strings.Contains(botprotocol.AsText(inputs[name]), "阴天柔光") {
				t.Fatal("authored opening light missing")
			}
			if scenario.item == "shot" || scenario.role == "end" {
				if !strings.Contains(botprotocol.AsText(inputs[name]), shot["continuity_state"].(map[string]any)["exit"].(string)) {
					t.Fatal("default lighting overrode an authored light change")
				}
			}
			if scenario.item == "shot" {
				if !strings.Contains(botprotocol.AsText(inputs[name]), "这次把声音也带上。") {
					t.Fatal("model request dropped the authored dialogue")
				}
				if scenario.edited == "" && !strings.Contains(botprotocol.AsText(inputs[name]), shot["video_prompt"].(string)) {
					t.Fatal("model request dropped the authored action timing or sound direction")
				}
			}
		})
	}
}

func TestStoryboardCloseUpDoesNotRequireFullBody(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["start_framing"], shot["end_framing"] = "手部特写，只见手与纸张", "手部特写，只见手与纸张"
	for _, request := range []energonservice.StoryboardProductionPromptRequest{
		{ItemType: "shot", ItemID: "shot-1"},
		{ItemType: "shot", ItemID: "shot-1", ReferenceMode: "references"},
		{ItemType: "shot_image", ItemID: "shot-1", FrameRole: "start"},
	} {
		projection, err := energonservice.BuildStoryboardProductionPrompt(document, request)
		if err != nil {
			t.Fatal(err)
		}
		wantFraming := request.ItemType == "shot_image" || request.ReferenceMode == "references"
		if strings.Contains(projection.Prompt, "手部特写，只见手与纸张") != wantFraming || strings.Contains(projection.Prompt, "人物始终完整入画") {
			t.Fatal("close-up received conflicting framing requirements", projection.Prompt)
		}
	}
}

func TestStoryboardProductionInheritsShotImageMode(t *testing.T) {
	for _, tc := range []struct{ mode, rule, reference string }{
		{"first_frame", "输入图片作为首帧", "frames"},
		{"first_last", "firstFrame 是开场，lastFrame 是段末接点", "frames"},
		{"last_frame", "输入图片作为尾帧", "frames"},
		{"next_first", "lastFrame 是段末接点", "frames"},
		{"references", "并列视觉参考，不代表时间顺序", "references"},
		{"none", "不假定存在镜头图片", ""},
	} {
		t.Run(tc.mode, func(t *testing.T) {
			document := storyboardProductionTestDocument()
			document["shots"].([]any)[0].(map[string]any)["shot_image_mode"] = tc.mode
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1"})
			if err != nil {
				t.Fatal(err)
			}
			if !strings.Contains(projection.Prompt, tc.rule) || projection.ReferenceMode != tc.reference {
				t.Fatalf("stored mode %s was not inherited: %+v", tc.mode, projection)
			}
		})
	}
	document := storyboardProductionTestDocument()
	image, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1"})
	if err != nil || !strings.Contains(image.Prompt, "按顺序生成两张独立关键帧") {
		t.Fatalf("image projection lost stored first_last mode: %+v %v", image, err)
	}
	overridden, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ShotImageMode: "none"})
	if err != nil || !strings.Contains(overridden.Prompt, "不假定存在镜头图片") || overridden.ReferenceMode != "" {
		t.Fatalf("explicit mode did not override storyboard: %+v %v", overridden, err)
	}
}

func TestStoryboardProductionSingleFrameUsesSelectedEndpoint(t *testing.T) {
	for _, tc := range []struct{ mode, role, endpoint string }{
		{"first_frame", "", "start"},
		{"last_frame", "", "end"},
		{"last_frame", "start", "start"},
		{"first_last", "end", "end"},
	} {
		t.Run(tc.mode+"/"+tc.role, func(t *testing.T) {
			document := storyboardProductionTestDocument()
			document["shots"].([]any)[0].(map[string]any)["shot_image_mode"] = tc.mode
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: tc.role})
			if err != nil {
				t.Fatal(err)
			}
			expected := projection.StartFramePrompt
			if tc.endpoint == "end" {
				expected = projection.EndFramePrompt
			}
			if projection.Prompt != expected {
				t.Fatalf("%s frame used the wrong storyboard state: %s", tc.endpoint, projection.Prompt)
			}
		})
	}
}

func TestStoryboardBoundFramesLeaveSetDressingToImages(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["handoff"] = map[string]any{"outgoing": "右手穿过桌沿", "outgoing_motion": "木盒随右手向前移动"}
	document["shots"] = append(document["shots"].([]any), map[string]any{"id": "shot-2", "continue_previous": true})
	video, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ShotImageMode: "first_last"})
	if err != nil {
		t.Fatal(err)
	}
	for _, required := range []string{"走到桌边，动作自然", "木盒随右手向前移动", "右手穿过桌沿", "中景固定机位", "角色“甲”", "道具“丙”", "不生成字幕", "与人手、五官、桌面的物理比例"} {
		if !strings.Contains(video.Prompt, required) {
			t.Fatalf("missing motion or cast %q: %s", required, video.Prompt)
		}
	}
	for _, redundant := range []string{"有门窗和桌子的室内", "本镜素材设定", "短发，深色外套"} {
		if strings.Contains(video.Prompt, redundant) {
			t.Fatalf("hard endpoint pair repeated static appearance %q", redundant)
		}
	}
}

func TestStoryboardContinuationSeparatesTimedReactionFromMaterialActions(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["continue_previous"] = true
	previous := map[string]any{"id": "previous", "material_ids": []any{"character-1"}, "handoff": map[string]any{"outgoing_motion": "沿过道前行"}}
	document["shots"] = []any{previous, shot}
	for _, scenario := range []struct{ performance, tail string }{
		{"0–1 秒：转过身。\n1–1.5 秒：朝同伴微笑。", "1.5–5 秒：延续最后一拍的反应"},
		{"0–5 秒：停在原处等同伴说完。", ""},
		{"侧身让同伴过去。", ""},
	} {
		shot["video_prompt"] = scenario.performance
		video, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ShotImageMode: "first_last"})
		if err != nil {
			t.Fatal(err)
		}
		for _, preserved := range []string{scenario.performance, "沿过道前行", "角色“甲”", "道具“丙”", scenario.tail} {
			if !strings.Contains(video.Prompt, preserved) {
				t.Fatalf("missing %q in %s", preserved, video.Prompt)
			}
		}
		if strings.Contains(video.Prompt, "短发，深色外套") || strings.Contains(video.Prompt, "延续最后一拍的反应") != (scenario.tail != "") {
			t.Fatalf("redundant identity description or unplanned tail: %s", video.Prompt)
		}
	}
}

func TestStoryboardVideoFramingFollowsEndpointTransport(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	for _, tc := range []struct {
		mode, transport string
		wantFraming     bool
	}{
		{"first_last", "frames", false},
		{"next_first", "frames", false},
		{"first_last", "references", true},
		{"first_last", "transition", true},
	} {
		t.Run(tc.mode+"/"+tc.transport, func(t *testing.T) {
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
				ItemType: "shot", ItemID: "shot-1", ShotImageMode: tc.mode, ReferenceMode: tc.transport,
			})
			if err != nil || projection.ReferenceMode != tc.transport {
				t.Fatalf("unexpected transport: %s / %v", projection.ReferenceMode, err)
			}
			for _, field := range []string{"start_framing", "end_framing"} {
				if strings.Contains(projection.Prompt, shot[field].(string)) != tc.wantFraming {
					t.Fatalf("%s in video prompt: want %v: %s", field, tc.wantFraming, projection.Prompt)
				}
			}
			state := shot["continuity_state"].(map[string]any)
			wants := []string{shot["continuity_state"].(map[string]any)["exit"].(string), shot["video_prompt"].(string), shot["camera_instruction"].(string)}
			if tc.transport == "references" {
				wants = append(wants, state["entry"].(string))
			}
			for _, want := range wants {
				if !strings.Contains(projection.Prompt, want) {
					t.Fatalf("lost action, state or camera direction %q: %s", want, projection.Prompt)
				}
			}
		})
	}
}

func TestStoryboardProductionGenericImagesPreserveEndpointOrder(t *testing.T) {
	for _, tc := range []struct {
		mode, expected string
		continues      bool
	}{
		{"first_frame", "第一张图片参考本镜起始画面", false},
		{"first_last", "第一张参考本镜起始状态，第二张参考本镜结束状态", false},
		{"next_first", "第一张参考本镜起始状态，第二张参考本镜结束状态", false},
		{"last_frame", "输入图片参考本镜结束状态", false},
	} {
		t.Run(tc.mode, func(t *testing.T) {
			document := storyboardProductionTestDocument()
			shot := document["shots"].([]any)[0].(map[string]any)
			shot["shot_image_mode"] = tc.mode
			shot["continue_previous"] = tc.continues
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
				ItemType: "shot", ItemID: "shot-1", ShotImageMode: "references",
			})
			if err != nil {
				t.Fatal(err)
			}
			if projection.ReferenceMode != "references" || !strings.Contains(projection.Prompt, tc.expected) {
				t.Fatalf("generic image transport lost temporal roles: %+v", projection)
			}
			if strings.Contains(projection.Prompt, "并列视觉参考，不代表时间顺序") {
				t.Fatal("endpoint references became unordered appearance references")
			}
			if shot["shot_image_mode"] != tc.mode {
				t.Fatal("source adaptation modified the authored storyboard")
			}
		})
	}
}

func TestStoryboardProductionPromptUsesStructuredShotData(t *testing.T) {
	document := storyboardProductionTestDocument()
	projection, err := energonservice.BuildStoryboardProductionPrompt(
		document,
		energonservice.StoryboardProductionPromptRequest{
			ItemType:      "shot_image",
			ItemID:        "shot-1",
			ShotImageMode: "first_last",
		},
	)
	if err != nil {
		t.Fatal(err)
	}
	for _, expected := range []string{
		"空间关系与真实尺度", "神情姿态按本帧", "道具按当前数量与尺度呈现",
		"角色“甲”：短发，深色外套",
		"场景“乙”：有门窗和桌子的室内",
		"道具“丙”：放在桌面上的物件",
		"画幅：16:9",
	} {
		if !strings.Contains(projection.Prompt, expected) {
			t.Fatalf("production prompt is missing %q: %s", expected, projection.Prompt)
		}
	}
	if projection.StartFramePrompt == projection.EndFramePrompt {
		t.Fatal("first and last frame prompts must project different endpoint states")
	}
	if !strings.Contains(projection.StartFramePrompt, "起始状态") ||
		!strings.Contains(projection.EndFramePrompt, "结束状态") {
		t.Fatal("frame prompts must use the structured continuity endpoints")
	}
	if strings.Contains(projection.StartFramePrompt, "走到桌边") ||
		strings.Contains(projection.EndFramePrompt, "走到桌边") {
		t.Fatal("static frame prompts must not mix in the temporal action beat")
	}
	if !strings.Contains(projection.StartFramePrompt, "人物与桌子保持真实尺度") ||
		!strings.Contains(projection.EndFramePrompt, "中景，人物位于桌边") {
		t.Fatal("frame prompts must project spatial layout and the selected endpoint framing")
	}
}

func TestStoryboardVideoProductionPromptProjectsRuntimeParameters(t *testing.T) {
	projection, err := energonservice.BuildStoryboardProductionPrompt(
		storyboardProductionTestDocument(),
		energonservice.StoryboardProductionPromptRequest{
			ItemType:      "shot",
			ItemID:        "shot-1",
			ShotImageMode: "references",
		},
	)
	if err != nil {
		t.Fatal(err)
	}
	if projection.AspectRatio != "16:9" || projection.Duration != 5 {
		t.Fatalf("unexpected runtime parameters: %#v", projection)
	}
	if projection.ReferenceMode != "references" {
		t.Fatalf("unexpected reference mode: %q", projection.ReferenceMode)
	}
	for _, expected := range []string{"镜内动作与声音：走到桌边，动作自然", "结束状态：甲站在桌边", "时长：5 秒"} {
		if !strings.Contains(projection.Prompt, expected) {
			t.Fatalf("video prompt is missing %q: %s", expected, projection.Prompt)
		}
	}
}

func TestStoryboardProductionPreservesStyleAndSelectedMaterialSettings(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["visual_mode"] = "stylized"
	document["style_prompt"] = "手绘水彩，低饱和暖色，柔和侧光"
	materials := document["materials"].([]any)
	materials[0].(map[string]any)["prompt"] = "成年旅人，身高1米75，深色外套"
	materials[1].(map[string]any)["prompt"] = "高3米的木屋，门窗与桌面保持固定位置"
	materials[2].(map[string]any)["prompt"] = "木盒长30厘米、厚2厘米，能被单手托起"
	document["materials"] = append(materials,
		map[string]any{"id": "offscreen", "type": "character", "name": "远处的巨兽", "prompt": "肩高四米，银色鳞片"},
	)
	document["summary"] = "剧情背景不应复制进每张图片"
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["description"] = "旅人与桌子处于相近景深，桌面低于腰部，木盒仅占桌面一小角"
	shot["spatial_layout"] = "桌面低于旅人腰部，木盒宽度小于肩宽且仅占桌面一角；桌边与门框在同一地面透视中"
	for _, request := range []energonservice.StoryboardProductionPromptRequest{
		{ItemType: "character", ItemID: "character-1"},
		{ItemType: "scene", ItemID: "scene-1"},
		{ItemType: "prop", ItemID: "prop-1"},
		{ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "first_frame"},
		{ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "first_last"},
		{ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "last_frame", FrameRole: "end"},
		{ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "references"},
		{ItemType: "shot", ItemID: "shot-1", ShotImageMode: "first_frame"},
		{ItemType: "shot", ItemID: "shot-1", ShotImageMode: "none"},
	} {
		t.Run(request.ItemType+"/"+request.ItemID+"/"+request.ShotImageMode, func(t *testing.T) {
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, request)
			if err != nil {
				t.Fatal(err)
			}
			prompts := []string{projection.Prompt}
			if request.ShotImageMode == "first_last" {
				prompts = []string{projection.StartFramePrompt, projection.EndFramePrompt}
			}
			isShot := request.ItemID == "shot-1"
			for _, prompt := range prompts {
				for _, expected := range []string{"画面类型：风格化影像", document["style_prompt"].(string)} {
					count := strings.Count(prompt, expected)
					wantCount := 1
					if (request.ItemType == "prop" || request.ItemType == "shot" && request.ShotImageMode == "first_frame") && expected == document["style_prompt"] {
						wantCount = 0
					}
					if count != wantCount {
						t.Errorf("authored style must reach every generation request once: %q in %s", expected, prompt)
					}
				}
				for _, value := range document["materials"].([]any) {
					material := value.(map[string]any)
					boundVideo := request.ItemType == "shot" && request.ShotImageMode != "none" && request.ShotImageMode != "references"
					want := material["id"] == request.ItemID || (isShot && material["id"] != "offscreen" && !boundVideo)
					count := strings.Count(prompt, material["prompt"].(string))
					if (want && count != 1) || (!want && count != 0) {
						t.Errorf("material %s: want included=%v, got occurrences=%d", material["id"], want, count)
					}
				}
				if strings.Contains(prompt, document["summary"].(string)) {
					t.Fatal("production prompt must not copy unrelated story context")
				}
				boundVideo := request.ItemType == "shot" && request.ShotImageMode != "none" && request.ShotImageMode != "references"
				if isShot && !boundVideo && ((request.ItemType == "shot" && !strings.Contains(prompt, shot["description"].(string))) ||
					strings.Count(prompt, shot["spatial_layout"].(string)) != 1 ||
					((request.ItemType != "shot" || request.ShotImageMode == "none") && !strings.Contains(prompt, "画面占比不代表对象间真实大小"))) {
					t.Fatal("shot must preserve authored spatial relationships and distinguish reference crop from physical size")
				}
			}
		})
	}
}

func TestStoryboardStaticFramesDoNotDescribeTheWholeAction(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["description"] = "甲拿起桌上的木盒"
	shot["video_prompt"] = "甲握住盒子两侧，抬离桌面"
	shot["continuity_state"] = map[string]any{"entry": "木盒放在桌面，甲双手尚未接触木盒", "exit": "甲双手捧着离开桌面的木盒"}
	projection, err := energonservice.BuildStoryboardProductionPrompt(document,
		energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "first_last"})
	if err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct{ prompt, state, opposite string }{
		{projection.StartFramePrompt, "木盒放在桌面，甲双手尚未接触木盒", "甲双手捧着离开桌面的木盒"},
		{projection.EndFramePrompt, "甲双手捧着离开桌面的木盒", "木盒放在桌面，甲双手尚未接触木盒"},
	} {
		if !strings.Contains(tc.prompt, tc.state) || strings.Contains(tc.prompt, tc.opposite) || strings.Contains(tc.prompt, shot["description"].(string)) {
			t.Fatalf("static endpoint was polluted by another time state: %s", tc.prompt)
		}
	}
	video, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1"})
	if err != nil || !strings.Contains(video.Prompt, shot["video_prompt"].(string)) || strings.Contains(video.Prompt, shot["description"].(string)) {
		t.Fatalf("bound frames must keep the authored action without repeating its synopsis: %v / %s", err, video.Prompt)
	}
}

func TestStoryboardProductionKeepsAuthoredFantasyScale(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["materials"].([]any)[0].(map[string]any)["prompt"] = "幻想生物，体型超过整个城堡，六足透明骨架"
	document["style_prompt"] = ""
	projection, err := energonservice.BuildStoryboardProductionPrompt(document,
		energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1"})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(projection.Prompt, "幻想生物，体型超过整个城堡，六足透明骨架") {
		t.Fatal("authored nonhuman anatomy and scale must not be replaced by ordinary human dimensions")
	}
	if !strings.Contains(projection.Prompt, "画面类型：写实影像") || strings.Contains(projection.Prompt, "统一视觉风格：") {
		t.Fatal("missing historical style must preserve visual mode without an empty style clause")
	}
}

func TestStoryboardProductionPreservesScaleAcrossEditedEndpoints(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["spatial_layout"] = "甲与木盒处于相近景深；盒宽为甲肩宽的一半，桌面低于甲腰部，门框高于甲头顶"
	shot["continuity_state"] = map[string]any{
		"entry": "木盒底面平放在桌面，甲右手指尖接触盒盖",
		"exit":  "甲右掌托住木盒底面，盒底离开桌面",
	}
	for _, editable := range []string{"", "近景，只显示甲的手和木盒，背景仍为原房间"} {
		projection, err := energonservice.BuildStoryboardProductionPrompt(document,
			energonservice.StoryboardProductionPromptRequest{
				ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "first_last", EditablePrompt: editable,
			})
		if err != nil {
			t.Fatal(err)
		}
		for frameRole, prompt := range map[string]string{"entry": projection.StartFramePrompt, "exit": projection.EndFramePrompt} {
			if strings.Count(prompt, shot["spatial_layout"].(string)) != 1 {
				t.Fatalf("%s must retain the authored body, prop and environment scale once: %s", frameRole, prompt)
			}
			for endpoint, state := range shot["continuity_state"].(map[string]any) {
				wantState := endpoint == frameRole
				if strings.Contains(prompt, state.(string)) != wantState {
					t.Fatalf("%s contact state leaked or was lost with editable=%q: %s", endpoint, editable, prompt)
				}
			}
			if editable != "" && strings.Count(prompt, editable) != 1 {
				t.Fatalf("edited picture note must appear once: %s", prompt)
			}
		}
	}
}

func TestStoryboardProductionReferenceConstraintsPreserveSourceScope(t *testing.T) {
	document := storyboardProductionTestDocument()
	materials := document["materials"].([]any)
	materials[0].(map[string]any)["prompt"] = "旅人身高1米75，短发，深色外套"
	materials[2].(map[string]any)["prompt"] = "幻想木盒宽三米，木质盒盖与金属铰链"
	document["materials"] = append(materials, map[string]any{
		"id": "off-scope", "type": "character", "name": "画外巨人", "prompt": "身高十米",
	})
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["spatial_layout"] = "旅人与木盒处于相近景深；幻想木盒宽三米，大于旅人身高，人物站在盒边且双脚接触地面"
	for _, mode := range []string{"references", "first_frame", "first_last", "last_frame", "none"} {
		t.Run(mode, func(t *testing.T) {
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
				ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: mode,
				EditablePrompt: "盒盖细节近景",
			})
			if err != nil {
				t.Fatal(err)
			}
			if mode != "references" {
				if len(projection.ImageSequenceFixedConstraints) != 0 {
					t.Fatal("non-reference images gained sequence constraints")
				}
				return
			}
			fixed := strings.Join(projection.ImageSequenceFixedConstraints, "\n")
			for _, expected := range []string{
				document["style_prompt"].(string),
				materials[0].(map[string]any)["prompt"].(string),
				materials[1].(map[string]any)["prompt"].(string),
				materials[2].(map[string]any)["prompt"].(string),
				shot["spatial_layout"].(string),
			} {
				if !strings.Contains(fixed, expected) {
					t.Fatalf("fixed constraints lost source setting %q: %s", expected, fixed)
				}
			}
			for _, forbidden := range []string{"画外巨人", "身高十米", "甲站在门边", "甲站在桌边", "走到桌边", "盒盖细节近景"} {
				if strings.Contains(fixed, forbidden) {
					t.Fatalf("fixed constraints included variable or off-scope content %q: %s", forbidden, fixed)
				}
			}
		})
	}
}

func TestStoryboardProductionEditablePromptPreservesShotContract(t *testing.T) {
	document := storyboardProductionTestDocument()
	override := "近景，女孩弯腰观察桌边的木盒，保持真实人物与木盒比例"
	for _, request := range []energonservice.StoryboardProductionPromptRequest{
		{ItemType: "character", ItemID: "character-1", EditablePrompt: override},
		{ItemType: "scene", ItemID: "scene-1", EditablePrompt: override},
		{ItemType: "prop", ItemID: "prop-1", EditablePrompt: override},
		{ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "first_frame", EditablePrompt: override},
		{ItemType: "shot_image", ItemID: "shot-1", ShotImageMode: "first_last", EditablePrompt: override},
		{ItemType: "shot", ItemID: "shot-1", ShotImageMode: "first_frame", EditablePrompt: override},
	} {
		t.Run(request.ItemType+"/"+request.ShotImageMode, func(t *testing.T) {
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, request)
			if err != nil {
				t.Fatal(err)
			}
			prompts := []string{projection.Prompt}
			if request.ShotImageMode == "first_last" {
				prompts = []string{projection.StartFramePrompt, projection.EndFramePrompt}
				if !strings.Contains(prompts[0], "首帧：") || !strings.Contains(prompts[1], "尾帧：") {
					t.Fatal("editable content must retain each image's endpoint role")
				}
			}
			for _, prompt := range prompts {
				if strings.Count(prompt, override) != 1 {
					t.Fatalf("editable prompt must appear exactly once per image: %s", prompt)
				}
				if strings.Contains(prompt, "甲从门边走向桌面") {
					t.Fatalf("generated shot content must be replaced after editing: %s", prompt)
				}
				expected := []string{}
				if request.ItemType == "shot_image" {
					expected = append(expected, "空间关系与真实尺度")
				} else if request.ItemType != "shot" {
					expected = append(expected, "相对尺度稳定")
				}
				if request.ItemType != "shot" && request.ItemType != "prop" {
					expected = append(expected, "统一视觉风格：自然纪实风格")
				}
				if request.ItemID == "shot-1" {
					if request.ItemType != "shot" {
						expected = append(expected, "角色“甲”：短发，深色外套")
					}
					expected = append(expected, "明确参考：外观参考", "不融合或互换对象特征")
					if request.ItemType != "shot" {
						expected = append(expected, "画幅：16:9", "神情姿态按本帧")
					}
				}
				if request.ItemType == "shot" {
					expected = append(expected, "时长：5 秒", "输入图片作为首帧", "结束状态：甲站在桌边")
				}
				if request.ItemID == "shot-1" && request.ItemType != "shot" {
					expected = append(expected, "空间关系与真实尺度：人物与桌子保持真实尺度")
				}
				for _, text := range expected {
					if !strings.Contains(prompt, text) {
						t.Fatalf("production requirement %q must remain after editing: %s", text, prompt)
					}
				}
			}
		})
	}
}

func TestStoryboardVideoUsesOneSourceForCameraAndOpening(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["camera_instruction"] = "从门口推到桌边"
	shot["prompt_overrides"] = map[string]any{"video": "沿桌边走向窗户"}
	shot["handoff"] = map[string]any{"incoming": "甲站在门边"}
	for _, tc := range []struct {
		mode, edit string
		want, omit []string
	}{
		{"first_frame", "机位不动，甲将手中的书放回架上", []string{"机位不动", "输入图片作为首帧", "结束状态：甲站在桌边"}, []string{"从门口推到桌边", "中景，人物位于桌边", "甲站在门边", "沿桌边走向窗户"}},
		{"first_frame", "", []string{"从门口推到桌边", "沿桌边走向窗户"}, []string{"甲站在门边"}},
		{"none", "", []string{"起拍状态：甲站在门边", "从门口推到桌边"}, []string{"本镜入点：甲站在门边"}},
	} {
		projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ShotImageMode: tc.mode, EditablePrompt: tc.edit})
		if err != nil {
			t.Fatal(err)
		}
		for _, want := range tc.want {
			if strings.Count(projection.Prompt, want) != 1 {
				t.Fatalf("%s: expected %q once: %s", tc.mode, want, projection.Prompt)
			}
		}
		for _, omit := range tc.omit {
			if strings.Contains(projection.Prompt, omit) {
				t.Fatalf("%s: stale direction %q: %s", tc.mode, omit, projection.Prompt)
			}
		}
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
				"start_framing":      "中景，人物位于门边",
				"end_framing":        "中景，人物位于桌边",
				"spatial_layout":     "人物与桌子保持真实尺度，木盒只占桌面一小部分",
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

func TestStoryboardProductionMVSeparatesSoundtrackFromStoryActions(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["work_type"] = "mv"
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["beat"] = "她把信纸交给窗边的朋友"
	for _, nativeAudio := range []bool{false, true} {
		projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
			ItemType: "shot", ItemID: "shot-1", NativeAudio: nativeAudio, EditablePrompt: "暖色故事画面，她把信纸交给窗边的朋友",
		})
		if err != nil {
			t.Fatal(err)
		}
		if !strings.Contains(projection.Prompt, "画面角色仅在明确安排出镜演唱时才开口") || !strings.Contains(projection.Prompt, shot["beat"].(string)) {
			t.Fatal("MV lost story action or treated soundtrack as on-screen performance", projection.Prompt)
		}
	}
}

func TestStoryboardFirstFrameKeepsOffscreenCharactersOut(t *testing.T) {
	for _, mode := range []string{"first_frame", "first_last", "next_first", "references", "none"} {
		document := storyboardProductionTestDocument()
		shot := document["shots"].([]any)[0].(map[string]any)
		shot["shot_image_mode"] = mode
		shot["description"] = "甲在画面内，乙站在画外"
		projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ShotImageMode: mode})
		if err != nil {
			t.Fatal(err)
		}
		want := mode == "first_frame" || mode == "first_last" || mode == "next_first"
		if (strings.Contains(projection.Prompt, "输入图片作为首帧") || strings.Contains(projection.Prompt, "firstFrame 是开场")) != want {
			t.Fatalf("first-frame continuity rule does not match input mode %s: %s", mode, projection.Prompt)
		}
	}
}

func TestStoryboardProductionEmptyShotUsesOnlyItsVisualInputs(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["style_prompt"] = "自然遗产环境与友好风格化三维动画角色合成"
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["material_ids"] = []any{"scene-1"}
	shot["reference_keys"] = []any{}
	shot["description"] = "无人崖壁全景"
	shot["beat"] = "保持空旷的崖壁画面"
	shot["camera_instruction"] = "轻微向右侧移"
	shot["start_framing"], shot["end_framing"] = "崖壁全景", "崖壁全景"
	shot["continuity_state"] = map[string]any{"entry": "无人崖壁", "exit": "无人崖壁"}
	shot["spatial_layout"] = "山崖位于远景"
	shot["continuity_anchor"] = "山崖"
	shot["video_prompt"] = "完整保留本镜补充要求，画面无人物"
	shot["speech"] = []any{map[string]any{"kind": "dialogue", "character_id": "character-1", "speaker_mode": "offscreen", "start_time": 0, "text": "看山崖。"}}
	before, _ := json.Marshal(document)
	for _, kind := range []string{"shot_image", "shot"} {
		for _, mode := range []string{"first_frame", "references", "none"} {
			p, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: kind, ItemID: "shot-1", ShotImageMode: mode, NativeAudio: true})
			if err != nil {
				t.Fatal(err)
			}
			for _, unrelated := range []string{"短发，深色外套", "脸、手", "面部结构", "腰胯", "坐站", "换手", "座椅"} {
				if strings.Contains(p.Prompt, unrelated) {
					t.Fatalf("%s/%s: empty shot received unrelated character input %q: %s", kind, mode, unrelated, p.Prompt)
				}
			}
			if kind == "shot" {
				if (mode != "first_frame" && !strings.Contains(p.Prompt, "画面内容：无人崖壁全景")) || !strings.Contains(p.Prompt, "运镜：轻微向右侧移") || !strings.Contains(p.Prompt, shot["video_prompt"].(string)) || !strings.Contains(p.Prompt, "（画外）") {
					t.Fatal("shot lost authored picture, motion, or offscreen audio", p.Prompt)
				}
			}
		}
	}
	after, _ := json.Marshal(document)
	if string(before) != string(after) {
		t.Fatal("production modified the confirmed storyboard")
	}
}

func TestStoryboardVideoStyleFollowsFrameRoles(t *testing.T) {
	for _, tc := range []struct {
		mode, transport     string
		continues, hasStart bool
	}{
		{"first_frame", "first_frame", false, true},
		{"first_last", "first_last", false, true},
		{"next_first", "next_first", false, true},
		{"last_frame", "last_frame", false, false},
		{"references", "references", false, false},
		{"none", "none", false, false},
		{"first_frame", "references", false, true},
		{"first_frame", "references", true, true},
		{"last_frame", "references", false, false},
		{"none", "references", true, true},
	} {
		document := storyboardProductionTestDocument()
		shot := document["shots"].([]any)[0].(map[string]any)
		shot["shot_image_mode"], shot["continue_previous"] = tc.mode, tc.continues
		p, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ShotImageMode: tc.transport})
		if err != nil {
			t.Fatal(err)
		}
		if strings.Contains(p.Prompt, document["style_prompt"].(string)) != (!tc.hasStart || p.ReferenceMode == "references") {
			t.Fatalf("%+v: unexpected style for frame transport: %s", tc, p.Prompt)
		}
		if strings.Contains(p.Prompt, "短发，深色外套") != (!tc.hasStart || p.ReferenceMode == "references") || !strings.Contains(p.Prompt, "角色“甲”") {
			t.Fatalf("%+v: character identity must reach video requests with or without a start frame: %s", tc, p.Prompt)
		}
		if !strings.Contains(p.Prompt, "画面类型：写实影像") || strings.Count(p.Prompt, "一镜到底") != 1 {
			t.Fatalf("%+v: incorrect frame style source: %s", tc, p.Prompt)
		}
		if tc.mode == "first_frame" && tc.transport == "references" && tc.continues {
			if !strings.Contains(p.Prompt, "第一张是上一段视频实际末帧") || !strings.Contains(p.Prompt, "没有固定尾图") || strings.Contains(p.Prompt, "lastFrame") {
				t.Fatalf("reference-only continuation must keep motion without a fixed endpoint: %s", p.Prompt)
			}
		}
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

func TestStoryboardContinuationUsesActualVideoOpening(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["continue_previous"], shot["shot_image_mode"] = true, "first_last"
	shot["camera_locked"] = false
	shot["camera_instruction"] = "沿原方向匀速跟拍"
	shot["handoff"] = map[string]any{"incoming": "接住前一段行进的步伐", "camera_path": "穿过门口"}
	video, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1"})
	if err != nil {
		t.Fatal(err)
	}
	for _, expected := range []string{"firstFrame 是上一段视频实际末帧", "lastFrame 是段末目标", "运镜：沿原方向匀速跟拍", "穿过门口", "结束状态：甲站在桌边"} {
		if !strings.Contains(video.Prompt, expected) {
			t.Fatalf("continued video lost %q: %s", expected, video.Prompt)
		}
	}
	image, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: "end", ShotImageMode: "last_frame"})
	if err != nil {
		t.Fatal(err)
	}
	for _, expected := range []string{"尾帧：中景，人物位于桌边", "结束状态：甲站在桌边", "保持同侧空间关系", "背景随视差自然变化", "按尾帧景别与机位位移重新取景"} {
		if !strings.Contains(image.Prompt, expected) {
			t.Fatalf("end image lost %q: %s", expected, image.Prompt)
		}
	}
	if strings.Contains(image.Prompt, shot["camera_instruction"].(string)) || strings.Contains(image.Prompt, shot["video_prompt"].(string)) || strings.Contains(image.Prompt, "接住前一段行进的步伐") || strings.Contains(image.Prompt, "穿过门口") {
		t.Fatalf("end image received video action or the cross-scene route instead of just its camera and endpoint: %s", image.Prompt)
	}
}

func TestStoryboardContinuationPlansMotionAndOriginalSoundAcrossFiveSecondSegments(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["work_type"] = "short"
	opening := document["shots"].([]any)[0].(map[string]any)
	opening["duration"], opening["speech"] = 5, []any{}
	motion := "甲右脚已经离地，越过左脚向门内迈出，脚还没落地"
	camera := "相机向右横移，近处门框已滑到画幅左侧，远处窗仍在画幅中央"
	route := "门框自中偏左滑向画幅左缘，随后沿原速度滑出"
	framing := "双人中景，门框左侧，双方的手都在画内"
	opening["end_framing"] = framing
	opening["handoff"] = map[string]any{"outgoing": camera, "outgoing_motion": motion, "camera_through": route}
	incoming := map[string]any{
		"id": "shot-2", "duration": 5, "continue_previous": true, "shot_image_mode": "first_frame",
		"camera_instruction": "沿同一方向滑过门框，继续跟住人物",
		"material_ids":       opening["material_ids"],
		"handoff":            map[string]any{"incoming": "曾经记录的入点", "sound_cue": "室内风声", "sound_lead_ms": 200, "camera_path": "沿同一房间的门框横移"},
		"speech":             []any{map[string]any{"kind": "dialogue", "character_id": "character-1", "start_time": 0.4, "text": "这里。"}},
	}
	document["shots"] = []any{opening, incoming}
	build := func(id, mode string) energonservice.StoryboardProductionPrompt {
		t.Helper()
		prompt, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: id, ShotImageMode: mode, NativeAudio: true})
		if err != nil || prompt.Duration != 5 {
			t.Fatalf("shot %s must keep five seconds: %+v / %v", id, prompt, err)
		}
		return prompt
	}
	before, after := build("shot-1", "first_frame"), build("shot-2", "references")
	if before.ReferenceMode != "frames" || strings.Contains(before.Prompt, framing) || strings.Contains(after.Prompt, "开场构图："+framing) || !strings.Contains(after.Prompt, "上一段视频实际末帧") {
		t.Fatal("continuation must consume the actual video frame without resetting to a planned composition")
	}
	if strings.Contains(build("shot-2", "first_frame").Prompt, "共用接点构图：") {
		t.Fatal("a bound opening frame must retain its actual framing")
	}
	if !strings.Contains(before.Prompt, "跨段摄影路线："+route) || !strings.Contains(after.Prompt, "入段摄影路线："+route) {
		t.Fatal("both continuous segments must use their side of the same route")
	}
	if actionAt, seamAt := strings.Index(before.Prompt, opening["video_prompt"].(string)), strings.Index(before.Prompt, motion); actionAt < 0 || seamAt <= actionAt {
		t.Fatal("the first segment must perform its timed action before it reaches the shared frame")
	}
	if strings.Contains(before.Prompt, "最后半秒按同一方向和速度穿过") || strings.Contains(before.Prompt, "同场沿用光线") {
		t.Fatal("a bound continuous shot must not override the authored motion or duplicate the lighting rule")
	}
	for _, expected := range []string{"穿过接点的运动：" + motion, camera, "一镜到底"} {
		if !strings.Contains(before.Prompt, expected) {
			t.Fatalf("missing prepared outgoing cue %q: %s", expected, before.Prompt)
		}
	}
	for _, expected := range []string{"第一张是上一段视频实际末帧", "续接运动：" + motion, "入段摄影路线：" + route, "现场声：室内风声", "0.4秒 ", "沿同一方向滑过门框"} {
		if !strings.Contains(after.Prompt, expected) {
			t.Fatalf("missing incoming cue %q: %s", expected, after.Prompt)
		}
	}
	anchor, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: "end", ShotImageMode: "first_last"})
	if err != nil || !strings.Contains(anchor.Prompt, "同一次拍摄的中途接点") || !strings.Contains(anchor.Prompt, motion) || !strings.Contains(anchor.Prompt, "接点瞬间："+camera) {
		t.Fatalf("the shared image must capture motion in progress: %+v / %v", anchor, err)
	}
	delete(opening["handoff"].(map[string]any), "outgoing_motion")
	settled := build("shot-1", "first_last").Prompt
	if strings.Contains(settled, "最后一帧穿过的动作") || !strings.Contains(settled, "接点状态") {
		t.Fatal("a settled endpoint must remain a state rather than becoming another action")
	}
	incoming["speech"].([]any)[0].(map[string]any)["start_time"] = 0.1
	if strings.Contains(build("shot-1", "first_frame").Prompt, "结束前 200 毫秒") || strings.Contains(build("shot-2", "references").Prompt, "开场前 200 毫秒") {
		t.Fatal("a planned sound lead must not cut into the dialogue")
	}
}

func TestStoryboardGuidedTransitionUsesOnePlannedSeam(t *testing.T) {
	document := storyboardProductionTestDocument()
	opening := document["shots"].([]any)[0].(map[string]any)
	framing := "近处深色衣袖正遮住画幅右半，窗框留在左缘"
	opening["end_framing"] = framing
	opening["handoff"] = map[string]any{"outgoing": "右肩刚与窗框齐平"}
	closing := map[string]any{"id": "shot-2", "duration": 5, "continue_previous": true, "start_framing": "独立开场", "shot_image_mode": "first_last"}
	document["shots"] = []any{opening, closing}
	build := func(kind, id, reference, edit string) string {
		t.Helper()
		result, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
			ItemType: kind, ItemID: id, FrameRole: "end", ShotImageMode: "first_last", ReferenceMode: reference, EditablePrompt: edit,
		})
		if err != nil {
			t.Fatal(err)
		}
		if kind == "shot" && (result.Duration != 5 || result.ReferenceMode != reference) {
			t.Fatalf("changed capture contract: %d / %s", result.Duration, result.ReferenceMode)
		}
		return result.Prompt
	}
	for _, edit := range []string{"", "人物继续向右走"} {
		action := edit
		if action == "" {
			action = opening["video_prompt"].(string)
		}
		first := build("shot", "shot-1", "transition", edit)
		if at, until := strings.Index(first, action), strings.Index(first, "右肩刚与窗框齐平"); at < 0 || until <= at || strings.Index(first, framing) < until {
			t.Fatalf("transition must show the movement before its endpoint: %s", first)
		}
		for _, prompt := range []string{build("shot_image", "shot-1", "", edit), first} {
			if strings.Count(prompt, framing) != 1 {
				t.Fatalf("outgoing endpoint missing or duplicated: %s", prompt)
			}
		}
		incoming := build("shot", "shot-2", "transition", edit)
		if strings.Contains(incoming, framing) || !strings.Contains(incoming, "上一段视频实际末帧") {
			t.Fatalf("continued take must use the actual endpoint: %s", incoming)
		}
	}
	if strings.Contains(build("shot", "shot-2", "frames", ""), framing) {
		t.Fatal("locked opening must use the actual image")
	}
	closing["continue_previous"] = false
	if strings.Contains(build("shot", "shot-2", "transition", ""), framing) {
		t.Fatal("independent shot inherited preceding composition")
	}
}

func TestStoryboardNativeVideoAudioPreservesAuthoredSpeech(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["narrator_voice"] = "低沉平缓的旁白"
	document["materials"].([]any)[0].(map[string]any)["voice"] = "轻柔清晰的女声"
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["speech"] = []any{
		map[string]any{"id": "a", "kind": "dialogue", "character_id": "character-1", "speaker_mode": "onscreen", "start_time": 0.5, "text": "请放在桌上。"},
		map[string]any{"kind": "dialogue", "character_id": "character-1", "start_time": 1.5, "text": "慢点。"},
		map[string]any{"id": "b", "kind": "dialogue", "character_id": "listener", "speaker_mode": "offscreen", "start_time": 2, "text": "好的。"},
		map[string]any{"id": "n", "kind": "narration", "start_time": 3, "text": "雨停了。"},
	}
	before, _ := json.Marshal(document)
	for _, native := range []bool{false, true} {
		p, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", NativeAudio: native})
		if err != nil {
			t.Fatal(err)
		}
		if strings.Contains(p.Prompt, "不生成可辨识对白") == native {
			t.Fatal("contradictory audio instruction", p.Prompt)
		}
		if strings.Count(p.Prompt, "不生成字幕") != 1 {
			t.Fatal("the clean picture rule must not depend on the audio mode", p.Prompt)
		}
		if native && (strings.Count(p.Prompt, "自然普通话") != 1 || strings.Count(p.Prompt, "轻柔清晰的女声") != 1) {
			t.Fatal(p.Prompt)
		}
		for _, text := range []string{"慢点。", "请放在桌上。", "好的。", "雨停了。", "0.5秒 甲（画内）", "listener（画外）", "旁白（画外）", "低沉平缓的旁白", "轻柔清晰的女声"} {
			if strings.Contains(p.Prompt, text) != native {
				t.Fatalf("native=%v speech projection %q: %s", native, text, p.Prompt)
			}
		}
		if p.ReferenceMode != "frames" || strings.Contains(p.Prompt, shot["start_framing"].(string)) || strings.Contains(p.Prompt, shot["end_framing"].(string)) {
			t.Fatal("audio must not change frame transport or repeat its bound compositions")
		}
	}
	after, _ := json.Marshal(document)
	if string(before) != string(after) {
		t.Fatal("projection rewrote authored storyboard")
	}
}

// Execution must obey explicit material IDs, not infer cast by matching prose.
func TestStoryboardProductionPreservesExplicitCast(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["materials"] = append(document["materials"].([]any), map[string]any{"id": "listener", "type": "character", "name": "乙同事", "prompt": "浅色衬衫"})
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["material_ids"] = []any{"character-1", "scene-1", "prop-1"}
	shot["description"] = "甲望向画外乙同事"
	before, _ := json.Marshal(document)
	for _, kind := range []string{"shot_image", "shot"} {
		p, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: kind, ItemID: "shot-1", FrameRole: "start"})
		if err != nil {
			t.Fatal(err)
		}
		if strings.Contains(p.Prompt, "浅色衬衫") || strings.Contains(p.Prompt, "角色“乙”") || (kind == "shot_image" && !strings.Contains(p.Prompt, "短发，深色外套")) || !strings.Contains(p.Prompt, "角色“甲”") {
			t.Fatal("cast changed from authored IDs", p.Prompt)
		}
	}
	after, _ := json.Marshal(document)
	if string(before) != string(after) {
		t.Fatal("production rewrote storyboard")
	}
}

func TestStoryboardNativeAudioWithoutSpeech(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["speech"] = []any{}
	projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", NativeAudio: true})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(projection.Prompt, "本镜没有台词或旁白") || strings.Contains(projection.Prompt, "以下是完整台词") {
		t.Fatal("silent shot must not request dialogue", projection.Prompt)
	}
	if action := strings.Index(projection.Prompt, shot["video_prompt"].(string)); action < 0 || action > strings.Index(projection.Prompt, "本镜没有台词或旁白") {
		t.Fatal("authored shot content must precede generic sound rules")
	}
}

func TestStoryboardFrameUsesAuthoredCameraBeforeMaterialReferences(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["match_previous"] = true
	shot["start_framing"] = "同侧反打近景，仅主体上身入画"
	shot["camera_instruction"] = "固定机位，容纳主体从坐姿起身至站立，保持原景别"
	shot["camera_locked"] = true
	before, _ := json.Marshal(document)
	video, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1"})
	if err != nil || !strings.Contains(video.Prompt, "运镜："+shot["camera_instruction"].(string)) {
		t.Fatalf("video lost the full locked-camera instruction: %v / %s", err, video.Prompt)
	}
	for _, role := range []string{"start", "end"} {
		projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: role})
		if err != nil {
			t.Fatal(err)
		}
		if strings.Index(projection.Prompt, shot[role+"_framing"].(string)) > strings.Index(projection.Prompt, "本镜素材设定") {
			t.Fatal("material references override authored camera")
		}
		if strings.Contains(projection.Prompt, "按新机位取景") != (role == "start") {
			t.Fatal("a new camera must apply at the opening, not be introduced again at its end")
		}
		if strings.Contains(projection.Prompt, shot["camera_instruction"].(string)) {
			t.Fatalf("%s image repeated the full video camera instruction", role)
		}
		if !strings.Contains(projection.Prompt, shot[role+"_framing"].(string)) {
			t.Fatal("frame prompt lost its static framing")
		}
		if !strings.Contains(projection.Prompt, "角色图仅定外观，神情姿态按本帧") {
			t.Fatal("character references must not dictate actors' gaze or pose")
		}
		if role == "end" {
			cameraRule := strings.Index(projection.Prompt, "保留底图的画幅边界、透视与固定景物的位置")
			if cameraRule < 0 || strings.Index(projection.Prompt, "结束状态：") > cameraRule {
				t.Fatal("the endpoint state must precede the rule distinguishing camera motion from subject motion")
			}
		}
	}
	after, _ := json.Marshal(document)
	if string(before) != string(after) {
		t.Fatal("projection rewrote the saved shot")
	}
	shot["camera_locked"] = false
	for _, role := range []string{"start", "end"} {
		projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: role})
		if err != nil || strings.Contains(projection.Prompt, "相对开场图") != (role == "end") || strings.Contains(projection.Prompt, shot["camera_instruction"].(string)) {
			t.Fatalf("%s frame used the wrong camera position: %v / %s", role, err, projection.Prompt)
		}
	}
}

func TestStoryboardNewSceneFrameKeepsCharactersFromPreviousScene(t *testing.T) {
	document := storyboardProductionTestDocument()
	request := energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "shot-1", FrameRole: "start"}
	plain, err := energonservice.BuildStoryboardProductionPrompt(document, request)
	if err != nil {
		t.Fatal(err)
	}
	request.PreviousSceneFrame = true
	carried, err := energonservice.BuildStoryboardProductionPrompt(document, request)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(plain.Prompt, "本镜换场") || !strings.Contains(carried.Prompt, "本镜换场") || !strings.Contains(carried.Prompt, "同一人物必须是同一个人") ||
		!strings.Contains(carried.Prompt, "不带入本镜") || !strings.Contains(carried.Prompt, "正脸或侧脸清晰可见") {
		t.Fatal("a carried new-scene frame must keep identity only", carried.Prompt)
	}
	if !strings.HasPrefix(carried.Prompt, "本镜换场") {
		t.Fatal("the carry instruction must lead the prompt so long prompts keep it", carried.Prompt)
	}
	if !strings.Contains(carried.Prompt, "光照按本镜场景设定和场景参考建立") || !strings.Contains(carried.Prompt, "不继承人物参考画面的环境光") {
		t.Fatal("new-scene identity reference must not override current scene lighting")
	}
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["match_previous"] = true
	cut, err := energonservice.BuildStoryboardProductionPrompt(document, request)
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(cut.Prompt, "本镜换场") {
		t.Fatal("a same-scene cut edits the tail frame and must not be told to redraw the scene")
	}
}

func TestStoryboardNativeAudioAndPhysicalGuard(t *testing.T) {
	document := storyboardProductionTestDocument()
	document["production_plan"] = map[string]any{"voice_mode": "native", "subtitle_mode": "off"}
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["continuity_state"] = map[string]any{
		"entry": "时间连续，场景转至靠窗木桌处；陆沉站在桌旁手持旧画册。",
		"exit":  "画册平放桌面。",
	}
	shot["speech"] = []any{
		map[string]any{
			"id":           "d1",
			"kind":         "dialogue",
			"character_id": "char-1",
			"speaker_mode": "visible",
			"start_time":   0.5,
			"text":         "上次你找的那本画集，我收到了。",
		},
	}

	nativeShot, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
		NativeAudio: true, ItemType: "shot",
		ItemID:        "shot-1",
		ShotImageMode: "first_frame",
		ReferenceMode: "frames",
	})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(nativeShot.Prompt, "上次你找的那本画集") || strings.Contains(nativeShot.Prompt, "无声说话口型") {
		t.Fatalf("expected native dialogue prompt without silent lip-flapping, got: %s", nativeShot.Prompt)
	}
	if masters, err := energonservice.PlanStoryboardSpeech(document); err != nil || len(masters) != 0 {
		t.Fatalf("native dialogue must not produce external speech: %v, %v", masters, err)
	}
	if strings.Contains(nativeShot.Prompt, "场景转至靠窗木桌处") {
		t.Fatalf("first-frame video prompt must strip scene-cut prefix from entry: %s", nativeShot.Prompt)
	}
	if !strings.Contains(nativeShot.Prompt, "一镜到底") || !strings.Contains(nativeShot.Prompt, "沿用外观、光线和物件位置") || strings.Contains(nativeShot.Prompt, "无穿模无悬空") {
		t.Fatalf("expected first-frame continuity and physical realism guards: %s", nativeShot.Prompt)
	}
}

func TestStoryboardLockedDialogueUsesCaptureAndVisibleCast(t *testing.T) {
	doc := storyboardProductionTestDocument()
	doc["work_type"] = "short"
	doc["production_plan"] = map[string]any{"voice_mode": "dialogue"}
	shot := doc["shots"].([]any)[0].(map[string]any)
	shot["camera_locked"], shot["capture_duration"] = true, 8
	shot["speech"] = []any{map[string]any{"kind": "dialogue", "character_id": "character-1", "speaker_mode": "visible", "text": "你好"}}
	for _, single := range []bool{true, false} {
		if !single {
			doc["materials"] = append(doc["materials"].([]any), map[string]any{"id": "listener", "type": "character", "name": "听者"})
			shot["material_ids"] = append(shot["material_ids"].([]any), "listener")
		}
		got, err := energonservice.BuildStoryboardProductionPrompt(doc, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1"})
		if err != nil || got.Duration != 8 || !strings.Contains(got.Prompt, "时长：8 秒") || strings.Contains(got.Prompt, "不出现第二人正脸") != single {
			t.Fatalf("cast/capture mismatch single=%t: %+v %v", single, got, err)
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
		if strings.Contains(start, "现场连续拍摄") != real || !strings.Contains(start, shot["image_prompt"].(string)) || strings.Contains(start, "前摄") {
			t.Fatal(start)
		}
	}
	doc["visual_mode"] = "photoreal"
	shot["prompt_overrides"] = map[string]any{"start": "正面摆拍"}
	for _, edit := range []string{"", "逆光定妆照"} {
		start := project("shot_image", "shot-1", "start", edit)
		if strings.Contains(start, "现场连续拍摄") || !strings.Contains(start, edit) || strings.Contains(start, "正面摆拍") != (edit == "") {
			t.Fatal(start)
		}
	}
	delete(shot, "prompt_overrides")
	shot["material_ids"] = []any{"scene-1"}
	shot["image_prompt"] = "空房间"
	if start := project("shot_image", "shot-1", "start", ""); strings.Contains(start, "角色图") {
		t.Fatal(start)
	}
}

func TestStoryboardProductionCharacterExpressionMatchesFrameRole(t *testing.T) {
	document := storyboardProductionTestDocument()
	character, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "character", ItemID: "character-1"})
	if err != nil || !strings.Contains(character.Prompt, "自然平和的中性表情") {
		t.Fatalf("character reference expression: %v, %s", err, character.Prompt)
	}
	shots := document["shots"].([]any)
	first := shots[0].(map[string]any)
	cut := map[string]any{"id": "cut", "match_previous": true, "start_framing": "右侧近景", "material_ids": first["material_ids"]}
	document["shots"] = append(shots, cut)
	start, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot_image", ItemID: "cut", FrameRole: "start"})
	if err != nil || !strings.Contains(start.Prompt, "图1是上一镜真实末帧") {
		t.Fatalf("the cut must carry the actual performance: %v, %s", err, start.Prompt)
	}
}

func TestStoryboardCameraSetupDualAnchorLocking(t *testing.T) {
	document := map[string]any{
		"work_type":    "drama",
		"aspect_ratio": "16:9",
		"visual_mode":  "photoreal",
		"style_prompt": "清晨自然光写实",
		"materials": []any{
			map[string]any{"id": "chen", "type": "character", "name": "陈叔", "prompt": "55岁早餐店主，深蓝围裙"},
			map[string]any{"id": "yu", "type": "character", "name": "小雨", "prompt": "22岁女孩，米白开衫"},
			map[string]any{"id": "shop", "type": "scene", "name": "早餐小店", "prompt": "临街温暖木质早餐小店"},
		},
		"shots": []any{
			map[string]any{
				"id": "s1", "order": 1, "duration": 5, "shot_image_mode": "first_frame",
				"camera_setup_id": "cam_two_shot", "material_ids": []any{"chen", "yu", "shop"},
				"start_framing": "双人中景", "continuity_state": map[string]any{"entry": "陈叔递豆浆", "exit": "杯子落桌"},
			},
			map[string]any{
				"id": "s2", "order": 2, "duration": 4, "shot_image_mode": "first_frame",
				"camera_setup_id": "cam_ots_yu", "match_previous": true, "material_ids": []any{"chen", "yu", "shop"},
				"start_framing": "过肩近景拍小雨", "continuity_state": map[string]any{"entry": "小雨微笑", "exit": "小雨低头吹豆浆"},
			},
			map[string]any{
				"id": "s3", "order": 3, "duration": 5, "shot_image_mode": "first_frame",
				"camera_setup_id": "cam_two_shot", "match_previous": true, "material_ids": []any{"chen", "yu", "shop"},
				"start_framing": "回到双人中景，陈叔带笑意轻倾", "continuity_state": map[string]any{"entry": "小雨端杯，陈叔带笑叮嘱", "exit": "小雨点头微笑"},
				"video_prompt": "陈叔笑着摆摆手，小雨轻轻点头。",
				"speech":       []any{map[string]any{"kind": "dialogue", "character_id": "chen", "speaker_mode": "visible", "text": "快喝吧，别迟到了。"}},
			},
		},
	}

	plan2, err := energonservice.PlanStoryboardVideoFrames(document, "s2")
	if err != nil {
		t.Fatal(err)
	}
	if plan2.Connection != "cut" || plan2.PreviousID != "s1" || plan2.CameraAnchorShotID != "" {
		t.Fatalf("new angle s2 should not pick camera anchor, got %+v", plan2)
	}

	plan3, err := energonservice.PlanStoryboardVideoFrames(document, "s3")
	if err != nil {
		t.Fatal(err)
	}
	if plan3.Connection != "cut" || plan3.PreviousID != "s2" || plan3.CameraAnchorShotID != "s1" {
		t.Fatalf("returning camera setup s3 must anchor to s1 and continue from s2, got %+v", plan3)
	}

	s3Start, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
		ItemType: "shot_image", ItemID: "s3", FrameRole: "start",
	})
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(s3Start.Prompt, "小雨低头吹豆浆") || !strings.Contains(s3Start.Prompt, "道具仅留在当前归属处") {
		t.Fatalf("returning angle lost current action: %s", s3Start.Prompt)
	}
	if !strings.Contains(s3Start.Prompt, "图1锁同机位角度") || !strings.Contains(s3Start.Prompt, "图2按上一镜真实末帧承接") {
		t.Fatalf("s3 start frame missing dual anchor instructions: %s", s3Start.Prompt)
	}
	if strings.Contains(s3Start.Prompt, "道具参考图仅用于外观、材质与细节参考") {
		t.Fatalf("shot without prop material must not inject prop scale boilerplate: %s", s3Start.Prompt)
	}

	document["production_plan"] = map[string]any{"voice_mode": "dialogue"}
	s3Video, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{
		ItemType: "shot", ItemID: "s3", ShotImageMode: "first_frame", ReferenceMode: "frames",
	})
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(s3Video.Prompt, "保持静止原状不动") || strings.Contains(s3Video.Prompt, "55岁早餐店主") || strings.Contains(s3Video.Prompt, "道具参考图仅用于外观") {
		t.Fatalf("slimmed video prompt kept wax-statue lock or redundant appearance/prop prose: %s", s3Video.Prompt)
	}
	if !strings.Contains(s3Video.Prompt, "自然呼吸") || len([]rune(s3Video.Prompt)) > 450 {
		t.Fatalf("expected concise positive video prompt (<=450 runes) with natural life cues, got len=%d: %s", len([]rune(s3Video.Prompt)), s3Video.Prompt)
	}
}

func TestStoryboardNativeTimedShot(t *testing.T) {
	d := storyboardProductionTestDocument()
	d["production_plan"] = map[string]any{"voice_mode": "native"}
	s := d["shots"].([]any)[0].(map[string]any)
	s["material_ids"] = []any{"character-1", "scene-1"}
	s["reference_keys"] = []any{}
	s["camera_locked"] = true
	s["start_framing"] = "中景，门边窗光落在甲低垂的眼角"
	s["video_prompt"] = "0–3 秒：甲走到桌边，轻声问。\n3–5 秒：垂眼看木盒。"
	s["speech"] = []any{map[string]any{"kind": "dialogue", "character_id": "character-1", "speaker_mode": "visible", "start_time": 1, "end_time": 2.8, "text": "你还留着它？"}}
	for _, item := range []string{"shot_image", "shot"} {
		p, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{NativeAudio: item == "shot", ItemType: item, ItemID: "shot-1", FrameRole: "start", ShotImageMode: "first_frame", ReferenceMode: "frames"})
		if err != nil {
			t.Fatal(err)
		}
		if item == "shot_image" {
			if !strings.Contains(p.Prompt, s["start_framing"].(string)) || strings.Contains(p.Prompt, "垂眼看木盒") {
				t.Fatal(p.Prompt)
			}
		} else {
			for _, want := range []string{"中景固定机位", "1–2.8秒 甲（画内）", "你还留着它？", "自然普通话", "无配乐", "垂眼看木盒"} {
				if strings.Count(p.Prompt, want) != 1 {
					t.Fatal(p.Prompt)
				}
			}
		}
		t.Logf("%s %d %s", item, len([]rune(p.Prompt)), p.Prompt)
	}
}

func TestStoryboardNativeSingleVoice(t *testing.T) {
	d := storyboardProductionTestDocument()
	d["materials"].([]any)[0].(map[string]any)["voice"] = "普通话，青年女声"
	s := d["shots"].([]any)[0].(map[string]any)
	for _, mode := range []string{"visible", "offscreen"} {
		s["speech"] = []any{map[string]any{"kind": "dialogue", "character_id": "character-1", "speaker_mode": mode, "text": "怎么了？"}}
		p, err := energonservice.BuildStoryboardProductionPrompt(d, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", NativeAudio: true})
		if err != nil || strings.Count(p.Prompt, "普通话") != 1 || strings.Contains(p.Prompt, "画外音不对口型") != (mode == "offscreen") || strings.Contains(p.Prompt, "？\"。") || !strings.Contains(p.Prompt, "怎么了？") {
			t.Fatal(err, p.Prompt)
		}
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
	s["speech"] = []any{nil}
	if p := build("shot", true); !strings.Contains(p, "本镜没有台词") || !strings.HasPrefix(p, "首帧取自上一段末帧") {
		t.Fatal(p)
	}
	line := map[string]any{"kind": "dialogue", "character_id": "character-1", "text": "谁？"}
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
}
