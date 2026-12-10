package project

import (
	"fmt"
	"testing"
)

func TestStoryboardSheetBatchAndFallback(t *testing.T) {
	doc := map[string]any{"type": "storyboard", "aspect_ratio": "9:16", "materials": []any{map[string]any{"id": "shop", "type": "scene"}}}
	canvas := map[string]any{"nodes": []any{map[string]any{"id": "story", "result_output": doc}}}
	var shots []any
	var nodes []canvasRunNode
	for i := 0; i < 8; i++ {
		id := fmt.Sprint(i)
		shots = append(shots, map[string]any{"id": id, "material_ids": []any{"shop"}, "match_previous": i == 6 || i == 7, "continue_previous": i == 5, "handoff": map[string]any{"match_action": i == 6}})
		nodes = append(nodes, canvasRunNode{ID: id, PowerID: 1, StoryboardItem: map[string]any{"source_node_id": "story", "item_type": "shot_image", "shot_id": id, "frame_role": "start"}})
	}
	doc["shots"] = shots
	batches := storyboardSheetBatches(canvas, nodes)
	if len(batches) != 2 || len(batches[0].members) != 3 || len(batches[1].members) != 2 {
		t.Fatalf("incorrect batches: %v", batches)
	}
	if len(storyboardSheetBatches(canvas, nodes[:1])) != 0 {
		t.Fatal("single retry was batched")
	}
	b := batches[1]
	frames := map[string]string{}
	for _, render := range []func(storyboardSheetBatch) ([]string, error){func(storyboardSheetBatch) ([]string, error) { return nil, fmt.Errorf("model failure") }, func(storyboardSheetBatch) ([]string, error) { return []string{"partial"}, nil }} {
		if err := b.collect(frames, render); err == nil || len(frames) != 0 {
			t.Fatal("partial sheet replaced single-node fallback", frames)
		}
	}
	calls := 0
	if err := b.collect(frames, func(storyboardSheetBatch) ([]string, error) { calls++; return []string{"first.png", "second.png"}, nil }); err != nil || calls != 1 || frames["3"] != "first.png" || frames["4"] != "second.png" {
		t.Fatal(frames, err)
	}
}
