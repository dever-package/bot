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
		map[string]any{"id": "opening", "duration": 5, "shot_image_mode": "first_frame", "video_prompt": "她走近后两人自然拥抱"},
		map[string]any{"id": "middle", "duration": 5, "shot_image_mode": "first_frame", "continue_previous": true, "video_prompt": "两人松开后牵手走进屋内"},
		map[string]any{"id": "ending", "duration": 5, "shot_image_mode": "first_frame", "continue_previous": true, "video_prompt": "两人坐在床沿低声聊天"},
	}}
	for _, raw := range document["shots"].([]any) {
		shot := raw.(map[string]any)
		for _, mode := range []string{botmodel.ReferenceModeFrames, botmodel.ReferenceModeTransition, botmodel.ReferenceModeReferences} {
			projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: shot["id"].(string), ReferenceMode: mode})
			if err != nil || projection.Duration != 5 || projection.ReferenceMode != mode {
				t.Fatalf("transport changed the confirmed shot: %+v / %v", projection, err)
			}
			if !strings.Contains(projection.Prompt, shot["video_prompt"].(string)) || !strings.Contains(projection.Prompt, "单镜连贯不切镜") {
				t.Fatalf("missing authored action or continuous take: %s", projection.Prompt)
			}
			if shot["continue_previous"] == true && !strings.HasPrefix(projection.Prompt, "从上一段真实末帧接演") {
				t.Fatalf("continuation shot missing real last-frame lead-in: %s", projection.Prompt)
			}
		}
	}
}

func TestStoryboardContinuousCaptureEditablePromptOverridesVideo(t *testing.T) {
	document := storyboardProductionTestDocument()
	shot := document["shots"].([]any)[0].(map[string]any)
	shot["continue_previous"] = false
	for _, mode := range []string{botmodel.ReferenceModeFrames, botmodel.ReferenceModeReferences} {
		edited := "她起身后伸手接住对方。"
		projection, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "shot-1", ReferenceMode: mode, EditablePrompt: edited})
		if err != nil {
			t.Fatal(err)
		}
		if !strings.Contains(projection.Prompt, "她起身后伸手接住对方") || strings.Contains(projection.Prompt, shot["video_prompt"].(string)) {
			t.Fatalf("%s override failed: %s", mode, projection.Prompt)
		}
	}
}

func TestStoryboardContinuousCaptureActualFrameOverridesPlannedOpening(t *testing.T) {
	document := map[string]any{"shots": []any{
		map[string]any{"id": "a", "duration": 5, "video_prompt": "打开门向右跨过门槛"},
		map[string]any{"id": "b", "continue_previous": true, "shot_image_mode": "first_frame", "duration": 5,
			"image_prompt": "", "start_framing": "错误旧构图",
			"video_prompt": "两人松手后牵手进屋，机位沿原方向平缓跟拍"},
	}}
	for _, mode := range []string{"frames", "references"} {
		p, err := energonservice.BuildStoryboardProductionPrompt(document, energonservice.StoryboardProductionPromptRequest{ItemType: "shot", ItemID: "b", ReferenceMode: mode})
		if err != nil {
			t.Fatal(err)
		}
		if strings.Contains(p.Prompt, "错误旧构图") {
			t.Fatalf("planned opening leaked into continued video prompt: %s", p.Prompt)
		}
		for _, required := range []string{"从上一段真实末帧接演", "两人松手后牵手进屋", "单镜连贯不切镜", "无字幕", "时长：5 秒"} {
			if !strings.Contains(p.Prompt, required) {
				t.Fatalf("lost continuity rule %q: %s", required, p.Prompt)
			}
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
				"video_prompt": "归来者推门走进来说：“我回来了。”",
				"speech":       []any{map[string]any{"kind": "dialogue", "character_id": "a", "speaker_mode": "visible", "start_time": 3.4, "text": "我回来了。"}}},
			map[string]any{"id": "two", "duration": 5, "shot_image_mode": "first_frame", "continue_previous": true, "material_ids": []any{"a", "b"},
				"video_prompt": "迎接者笑着回应：“这次别走了。”",
				"speech":       []any{map[string]any{"kind": "dialogue", "character_id": "b", "speaker_mode": "visible", "start_time": 0.7, "text": "这次别走了。"}}},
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
		if !strings.Contains(p.Prompt, tc.speaker+"（"+tc.voice+"）") || !strings.Contains(p.Prompt, tc.words) || strings.Contains(p.Prompt, tc.other) {
			t.Fatalf("voice was lost or assigned by cast order instead of speaker: %s", p.Prompt)
		}
	}
}
