package processor

import (
	"context"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

func TestMapSubtitleTextToADRClausesAndCinemaASS(t *testing.T) {
	clauses := []ADRClause{
		{Index: 0, ADRStart: 0.12, ADREnd: 1.65, WhisperTTS: "房本写我妈名"},
		{Index: 1, ADRStart: 1.90, ADREnd: 3.40, WhisperTTS: "你还得生个儿子"},
	}
	subs := MapSubtitleTextToADRClauses("房本写我妈名，你还得生个儿子。", clauses)
	if len(subs) != 2 {
		t.Fatalf("expected 2 mapped clause subtitles, got %d: %+v", len(subs), subs)
	}
	if subs[0].Text != "房本写我妈名" || subs[0].StartTime != 0.12 || subs[0].EndTime != 1.65 {
		t.Fatalf("unexpected clause 0 subtitle: %+v", subs[0])
	}
	if subs[1].Text != "你还得生个儿子" || subs[1].StartTime != 1.90 || subs[1].EndTime != 3.40 {
		t.Fatalf("unexpected clause 1 subtitle: %+v", subs[1])
	}

	ws := t.TempDir()
	clips := []ffmpegPreparedClip{{
		Clip: ffmpegCompositionClip{
			ID:             "s1",
			Title:          "镜头 1",
			SubtitleTracks: subs,
		},
		Duration: 4.0,
	}}
	assPath, err := writeFFmpegCompositionSubtitles(ws, clips, []float64{0}, "720x1280")
	if err != nil {
		t.Fatalf("writeFFmpegCompositionSubtitles failed: %v", err)
	}
	if filepath.Ext(assPath) != ".ass" {
		t.Fatalf("expected .ass output, got %s", assPath)
	}
	raw, err := os.ReadFile(assPath)
	if err != nil {
		t.Fatal(err)
	}
	text := string(raw)
	for _, want := range []string{
		"PlayResX: 720",
		"PlayResY: 1280",
		"Style: Drama,Noto Sans CJK SC,",
		"Dialogue: 0,0:00:00.12,0:00:01.65,Drama,,0,0,0,,房本写我妈名",
		"Dialogue: 0,0:00:01.90,0:00:03.40,Drama,,0,0,0,,你还得生个儿子",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("ASS output missing %q:\n%s", want, text)
		}
	}
}

func TestLiveWhisperSliceAndADRAlignment(t *testing.T) {
	masterMale := "/dm/service/project/video/jobs/20261207-xiangqin-fansha/work/audio_v2/master_man.wav"
	clip02 := "/dm/service/project/video/jobs/20261207-xiangqin-fansha/raw/shots/shot_02_man.mp4"
	if _, err := os.Stat(masterMale); err != nil {
		t.Skip("benchmark audio asset not present")
	}
	if _, err := os.Stat(clip02); err != nil {
		t.Skip("benchmark video asset not present")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
	defer cancel()

	workDir := t.TempDir()
	lines := []SpeakerMasterLine{
		{LineID: "s02", ShotID: "s02", Text: "姑娘，我这人直爽，年薪百万，婚后你辞职在家照顾我妈就行。"},
		{LineID: "s04", ShotID: "s04", Text: "谈钱多伤感情，房子写我妈名字，对了，今天咖啡咱俩AA。"},
		{LineID: "s07", ShotID: "s07", Text: "什么背调？我简历上的工作经历，那可全都是真的！"},
	}
	sliced, err := SliceSpeakerMaster(ctx, masterMale, lines, filepath.Join(workDir, "slices"))
	if err != nil {
		t.Fatalf("SliceSpeakerMaster failed: %v", err)
	}
	if len(sliced) != 3 {
		t.Fatalf("expected 3 sliced lines, got %d", len(sliced))
	}
	for _, s := range sliced {
		t.Logf("sliced %s: dur=%.3fs path=%s", s.LineID, s.Duration, s.LocalPath)
		if s.Duration < 2.0 || s.Duration > 9.0 {
			t.Fatalf("unexpected duration for %s: %.3fs", s.LineID, s.Duration)
		}
	}

	adr, err := AlignDialogueClipADR(
		ctx,
		clip02,
		sliced[0].LocalPath,
		0,
		0,
		lines[0].Text,
		true,
		filepath.Join(workDir, "adr"),
		"s02",
	)
	if err != nil {
		t.Fatalf("AlignDialogueClipADR failed: %v", err)
	}
	if len(adr.Clauses) == 0 {
		t.Fatal("expected at least 1 ADR clause")
	}
	for _, c := range adr.Clauses {
		t.Logf("ADR clause %d: tts=[%.2f,%.2f] -> adr=[%.2f,%.2f] tempo=%.4f text=%q", c.Index, c.TTSStart, c.TTSEnd, c.ADRStart, c.ADREnd, c.Atempo, c.WhisperTTS)
		if c.Atempo < adrDefaultMinTempo-1e-4 || c.Atempo > adrDefaultMaxTempo+1e-4 {
			t.Fatalf("clause %d tempo %.4f outside [%.2f, %.2f]", c.Index, c.Atempo, adrDefaultMinTempo, adrDefaultMaxTempo)
		}
	}
	if info, err := os.Stat(adr.OutputWAV); err != nil || info.Size() < 10000 {
		t.Fatalf("expected valid ADR output WAV, got %v / %v", info, err)
	}
}
