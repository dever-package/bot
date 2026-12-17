package test

import (
	"encoding/json"
	"strings"
	"testing"

	botmodel "github.com/dever-package/bot/model/energon"
	energonservice "github.com/dever-package/bot/service/energon"
)

func TestStoryboardContinuousCaptureFramePlan(t *testing.T) {
	document := map[string]any{
		"shots": []any{
			map[string]any{"id": "opening", "shot_image_mode": "first_frame"},
			map[string]any{"id": "middle", "shot_image_mode": "first_frame", "continue_previous": true},
			map[string]any{"id": "ending", "shot_image_mode": "first_frame", "continue_previous": true},
			map[string]any{"id": "cut", "shot_image_mode": "first_frame", "match_previous": true},
		},
	}
	before, _ := json.Marshal(document)
	for _, tc := range []struct {
		id         string
		mode       string
		continuous bool
	}{
		{"opening", "first_frame", true},
		{"middle", "first_frame", true},
		{"ending", "first_frame", true},
		{"cut", "first_frame", false},
	} {
		plan, err := energonservice.PlanStoryboardVideoFrames(document, tc.id)
		if err != nil || plan.Mode != tc.mode || plan.Continuous != tc.continuous {
			t.Fatalf("%s: frame plan = %+v / %v", tc.id, plan, err)
		}
	}
	after, _ := json.Marshal(document)
	if string(before) != string(after) {
		t.Fatal("planning modified the confirmed storyboard")
	}
	document["shots"] = []any{map[string]any{"id": "chapter", "shot_image_mode": "first_frame"}}
	document["chapter_boundary"] = map[string]any{"connection": "continue"}
	plan, err := energonservice.PlanStoryboardVideoFrames(document, "chapter")
	if err != nil || !plan.Continuous || plan.Mode != "first_frame" {
		t.Fatalf("chapter continuation lost its frame lock: %+v / %v", plan, err)
	}
}

func TestStoryboardContinuousCapturePreservesPlanAcrossTransports(t *testing.T) {
	document := map[string]any{"shots": []any{
		map[string]any{"id": "opening", "duration": 5, "shot_image_mode": "first_frame", "video_prompt": "0–2 秒：她走近；2–5 秒：两人拥抱", "camera_locked": true,
			"continuity_state": map[string]any{"entry": "两人隔着门", "exit": "两人抱在一起"}, "handoff": map[string]any{"outgoing": "两人抱在一起"}},
		map[string]any{"id": "ending", "duration": 5, "shot_image_mode": "first_frame", "continue_previous": true, "video_prompt": "0–2 秒：两人稍稍分开；2–5 秒：她靠回他肩上", "camera_locked": true},
	}}
	for _, raw := range document["shots"].([]any) {
		shot := raw.(map[string]any)
		var semantic string
		for _, mode := range []string{botmodel.ReferenceModeFrames, botmodel.ReferenceModeReferences, botmodel.ReferenceModeTransition} {
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: shot["id"].(string), ReferenceMode: mode})
			if err != nil || projection.Duration != 5 || projection.ReferenceMode != mode {
				t.Fatalf("transport changed the confirmed shot: %+v / %v", projection, err)
			}
			// The first clause describes actual attachment roles; all scene semantics stay intact.
			_, body, ok := strings.Cut(projection.Prompt, "。")
			if !ok || !strings.Contains(body, shot["video_prompt"].(string)) || !strings.Contains(body, "单镜连贯不切机位") {
				t.Fatalf("missing authored action or continuous take: %s", projection.Prompt)
			}
			if mode != botmodel.ReferenceModeReferences && semantic != "" && semantic != body {
				t.Fatalf("transport rewrote the performance: %s / %s", semantic, body)
			}
			if mode != botmodel.ReferenceModeReferences {
				semantic = body
			}
		}
	}
}

func TestStoryboardContinuousCaptureLockedCameraSurvivesPromptOverride(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["camera_locked"] = true
	shot["camera_instruction"] = "固定机位，完整拍到两人从坐姿站起"
	shot["continue_previous"] = false
	for _, mode := range []string{botmodel.ReferenceModeFrames, botmodel.ReferenceModeReferences} {
		for _, edited := range []string{"", "她起身后伸手接住对方。"} {
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ReferenceMode: mode, EditablePrompt: edited})
			if err != nil {
				t.Fatal(err)
			}
			for _, required := range []string{shot["camera_instruction"].(string), "摄影机固定，景别与构图保持稳定", edited} {
				if !strings.Contains(projection.Prompt, required) {
					t.Fatalf("%s lost camera or authored action %q: %s", mode, required, projection.Prompt)
				}
			}
		}
	}
}

func TestStoryboardContinuousCaptureActualFrameOverridesPlannedOpening(t *testing.T) {
	document := map[string]any{"shots": []any{
		map[string]any{"id": "a", "handoff": map[string]any{"outgoing_motion": "向右跨过门槛", "camera_through": "沿门框右侧向前跟拍"}},
		map[string]any{"id": "b", "continue_previous": true, "shot_image_mode": "first_frame", "duration": 5,
			"description": "错误预摆开场", "start_framing": "错误旧构图", "end_framing": "不必命中的规划构图",
			"spatial_layout":   "摄影机在门内，门框远侧是室外；室内落点在镜头近侧",
			"continuity_state": map[string]any{"entry": "错误旧姿态", "exit": "两人牵手进入室内"},
			"video_prompt":     "0–2秒：两人松手；2–5秒：牵手进屋", "camera_instruction": "沿原方向跟拍"},
	}}
	for _, mode := range []string{"frames", "references"} {
		p, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "b", ReferenceMode: mode})
		if err != nil {
			t.Fatal(err)
		}
		for _, stale := range []string{"错误预摆开场", "错误旧构图", "错误旧姿态", "不必命中的规划构图"} {
			if strings.Contains(p.Prompt, stale) {
				t.Fatalf("planned opening overrode actual frame: %s", p.Prompt)
			}
		}
		for _, required := range []string{"上一段视频实际末帧", "向右跨过门槛", "沿门框右侧向前跟拍", "沿原方向跟拍", "两人牵手进入室内", "不生成字幕", "背景音乐"} {
			if !strings.Contains(p.Prompt, required) {
				t.Fatalf("lost continuity/audio rule %q: %s", required, p.Prompt)
			}
		}
		const layout = "摄影机在门内，门框远侧是室外；室内落点在镜头近侧"
		wantLayout := mode == "references"
		if strings.Contains(p.Prompt, layout) != wantLayout {
			t.Fatalf("mode=%s spatial layout presence mismatch: %s", mode, p.Prompt)
		}
	}
}

func TestStoryboardContinuousCaptureNativeVoiceStaysWithSpeaker(t *testing.T) {
	document := map[string]any{
		"materials": []any{
			map[string]any{"id": "a", "type": "character", "name": "归来者", "prompt": "深色上衣", "voice": "成年男声，普通话"},
			map[string]any{"id": "b", "type": "character", "name": "迎接者", "prompt": "浅色上衣", "voice": "成年女声，普通话"},
		},
		"shots": []any{
			map[string]any{"id": "one", "duration": 5, "shot_image_mode": "first_frame", "material_ids": []any{"b", "a"},
				"speech": []any{map[string]any{"kind": "dialogue", "character_id": "a", "speaker_mode": "visible", "start_time": 3.4, "text": "我回来了。"}}},
			map[string]any{"id": "two", "duration": 5, "shot_image_mode": "first_frame", "continue_previous": true, "material_ids": []any{"a", "b"},
				"speech": []any{map[string]any{"kind": "dialogue", "character_id": "b", "speaker_mode": "visible", "start_time": 0.7, "text": "这次别走了。"}}},
		},
	}
	for _, tc := range []struct{ id, speaker, voice, other, words string }{
		{"one", "归来者", "成年男声，普通话", "成年女声，普通话", "我回来了。"},
		{"two", "迎接者", "成年女声，普通话", "成年男声，普通话", "这次别走了。"},
	} {
		p, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: tc.id, NativeAudio: true})
		if err != nil {
			t.Fatal(err)
		}
		_, dialogue, ok := strings.Cut(p.Prompt, "台词起点")
		if !ok || !strings.Contains(dialogue, tc.speaker+"（出镜对白") || !strings.Contains(dialogue, tc.voice) || !strings.Contains(dialogue, tc.words) || strings.Contains(dialogue, tc.other) {
			t.Fatalf("voice was lost or assigned by cast order instead of speaker: %s", p.Prompt)
		}
	}
}
