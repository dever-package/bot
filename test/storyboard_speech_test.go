package test

import (
	"github.com/dever-package/bot/service/energon"
	"testing"
)

func TestSpeechMasterSettings(t *testing.T) {
	plan := map[string]any{"voice_mode": "dialogue"}
	first := map[string]any{"id": "l1", "kind": "dialogue", "character_id": "c1", "text": "今天见。"}
	second := map[string]any{"id": "l2", "kind": "dialogue", "character_id": "c1", "text": "好！", "speech_settings": map[string]any{"instructions": "放轻声音"}}
	document := map[string]any{
		"work_type": "drama", "production_plan": plan,
		"speech_settings": map[string]any{"style": "自然口语", "rate": 0.95},
		"materials":       []any{map[string]any{"id": "c1", "type": "character", "voice": "温柔姐姐", "speech_settings": map[string]any{"style": "情绪参考"}}},
		"shots":           []any{map[string]any{"id": "s1", "speech": []any{first, second}}},
	}
	masters, err := energon.PlanStoryboardSpeech(document)
	if err != nil || len(masters) != 2 {
		t.Fatalf("%v: %+v", err, masters)
	}
	if masters[0].ID != "master:char:c1" || masters[1].ID != "master:line:l2" || masters[1].Params["instructions"] != "情绪参考\n放轻声音" || masters[1].Params["rate"] != 0.95 || masters[1].Params["voice"] != "温柔姐姐" {
		t.Fatalf("%+v %+v", masters[0], masters[1])
	}
	for _, mode := range []string{"off", "native"} {
		plan["voice_mode"] = mode
		if masters, err := energon.PlanStoryboardSpeech(document); err != nil || len(masters) > 0 {
			t.Fatalf("unexpected TTS in %s", mode)
		}
	}
	document["work_type"] = "mv"
	plan["voice_mode"] = "narration"
	if masters, err := energon.PlanStoryboardSpeech(document); err != nil || len(masters) > 0 {
		t.Fatal("unexpected MV voice")
	}
	document["work_type"] = "reading"
	delete(document, "speech_settings")
	masters, err = energon.PlanStoryboardSpeech(document)
	if err != nil || len(masters) != 2 || masters[0].Params["instructions"] != "平稳阅读" {
		t.Fatalf("reading: %+v %v", masters, err)
	}
	second["speech_settings"] = map[string]any{"rate": 3.0}
	if _, err := energon.PlanStoryboardSpeech(document); err == nil {
		t.Fatal("accepted invalid rate")
	}
}
