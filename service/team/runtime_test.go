package team

import (
	"reflect"
	"testing"

	energonmodel "github.com/dever-package/bot/model/energon"
)

func TestExecutionInputPreservesStoryboardDurationOptions(t *testing.T) {
	durations := []int{4, 6, 8, 12}
	in := map[string]any{
		"prompt":                                     "write storyboard",
		"_mode":                                      "flow",
		"_flow_id":                                   uint64(7),
		"_billing":                                   map[string]any{"enabled": true},
		energonmodel.StoryboardDurationOptionsInputKey: durations,
	}
	got := executionInput(in)
	if got["prompt"] != "write storyboard" {
		t.Fatalf("lost normal key: %#v", got)
	}
	if !reflect.DeepEqual(got[energonmodel.StoryboardDurationOptionsInputKey], durations) {
		t.Fatalf("lost storyboard duration options: %#v", got)
	}
	for _, hidden := range []string{"_mode", "_flow_id", "_billing"} {
		if _, exists := got[hidden]; exists {
			t.Fatalf("internal key %s should have been stripped: %#v", hidden, got)
		}
	}
}
