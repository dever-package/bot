package test

import (
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
)

func TestStoryboardStreamProgressReportsCurrentShotBeforeModelShotCount(t *testing.T) {
	directSource := readStoryboardProgressSource(t, "service/energon/storyboard_direct.go")
	for _, contract := range []string{
		"先在 scene_plan 想清整场空间、人物关系与每镜落点，再确定 target_shot_count 并逐镜输出 shots。",
		`required = append(required, "target_shot_count", "shots")`,
	} {
		if !strings.Contains(directSource, contract) {
			t.Fatalf("storyboard direct contract is missing %q", contract)
		}
	}

	progressSource := readStoryboardProgressSource(t, "service/energon/power_output.go")
	for _, contract := range []string{"return progress.storyboardPreview(terminal)", "return progress.structuredPreview(true)"} {
		if !strings.Contains(progressSource, contract) {
			t.Fatalf("storyboard stream progress is missing contract %q", contract)
		}
	}
	if strings.Contains(progressSource, "targetCount == 0 {\n\t\treturn nil, false") {
		t.Fatal("storyboard stream progress must not wait for target_count before reporting the current shot")
	}

}

func readStoryboardProgressSource(t *testing.T, relativePath string) string {
	t.Helper()
	_, currentFile, _, ok := runtime.Caller(0)
	if !ok {
		t.Fatal("cannot resolve test path")
	}
	content, err := os.ReadFile(filepath.Join(filepath.Dir(currentFile), "..", relativePath))
	if err != nil {
		t.Fatalf("read %s: %v", relativePath, err)
	}
	return string(content)
}
