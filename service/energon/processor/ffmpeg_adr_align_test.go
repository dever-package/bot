package processor

import (
	"context"
	"fmt"
	"math"
	"os"
	"os/exec"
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

func TestADRClauseTiming(t *testing.T) {
	// Natural speed (1.0x) must be preserved when clauses fit within the shot window.
	natural := []ADRClause{
		{TTSStart: 0.0, TTSEnd: 1.19, MuseStart: 1.72, MuseEnd: 2.80, ADRStart: 1.72},
		{TTSStart: 1.19, TTSEnd: 2.45, MuseStart: 2.91, MuseEnd: 4.10, ADRStart: 2.91},
	}
	if err := fitADRClauseTiming(natural, 6.0); err != nil {
		t.Fatal(err)
	}
	if natural[0].Atempo != 1 || natural[1].Atempo != 1 {
		t.Fatalf("expected natural 1.0x speed without forced tempo, got %+v", natural)
	}
	if natural[0].ADRStart != 1.72 || natural[1].ADRStart < 2.91 {
		t.Fatalf("expected clauses locked to onset without overlap, got %+v", natural)
	}

	// Protective gentle tempo (<= 1.18x) only when a clause would overflow clipDur.
	clauses := []ADRClause{
		{TTSEnd: 0.34, MuseEnd: 0.31},
		{TTSStart: 1.0, TTSEnd: 2.2, MuseStart: 1.0, ADRStart: 1.0, MuseEnd: 2.0},
	}
	if err := fitADRClauseTiming(clauses, 2.05); err != nil {
		t.Fatal(err)
	}
	if clauses[0].Atempo != 1 || clauses[1].ADRStart < 0.92 || clauses[1].ADREnd > 2.051 || clauses[1].Atempo > adrHardMaxTempo {
		t.Fatalf("unexpected protective timing: %+v", clauses)
	}

	// Severe overflow exceeding clipDur must fail cleanly rather than rushing above 1.18x.
	tooShort := []ADRClause{
		{TTSEnd: 0.34, MuseEnd: 0.31},
		{TTSStart: 1.0, TTSEnd: 2.2, MuseStart: 1.0, ADRStart: 1.0, MuseEnd: 1.7},
	}
	if err := fitADRClauseTiming(tooShort, 1.7); err == nil {
		t.Fatal("accepted over-compressed final line exceeding hard max tempo")
	}

	// Long clause 0 colliding heavily into clause 1 must fail rather than overlap or rush wildly.
	overlap := []ADRClause{
		{TTSEnd: 1.6, MuseStart: 0, MuseEnd: 0.8},
		{TTSStart: 1, TTSEnd: 2.2, MuseStart: 1, ADRStart: 1, MuseEnd: 2},
	}
	if err := fitADRClauseTiming(overlap, 3); err == nil {
		t.Fatal("accepted severe overlap with next line")
	}
}

func TestSeparateADRBackgroundPreservesOutsideAndRestoresRoomTone(t *testing.T) {
	const sr = 24000
	const dur = 4.0
	n := int(sr * dur)
	orig := make([]float32, n)
	vocal := make([]float32, n)

	// Deterministic ambient room bed across the full clip (~ -41 dB broadband)
	// plus strong 440Hz + 880Hz vocal tone strictly inside [1.2s, 2.6s].
	state := uint32(2107)
	nextRand := func() float64 {
		state = state*1664525 + 1013904223
		return (float64(state>>8)/float64(1<<24))*2.0 - 1.0
	}
	for i := 0; i < n; i++ {
		sec := float64(i) / float64(sr)
		amb := 0.015 * nextRand()
		voice := 0.0
		if sec >= 1.2 && sec <= 2.6 {
			voice = 0.25*math.Sin(2*math.Pi*440*sec) + 0.12*math.Sin(2*math.Pi*880*sec)
		}
		vocal[i] = float32(voice)
		orig[i] = float32(amb + voice)
	}

	bed := separateADRBackgroundSamples(orig, vocal, sr, 1.15, 2.65)
	if len(bed) != n {
		t.Fatalf("expected %d samples, got %d", n, len(bed))
	}
	// 1. Outside [1.15, 2.65] must be bit-for-bit identical to original audio.
	for i := 0; i < int(1.10*sr); i++ {
		if bed[i] != orig[i] {
			t.Fatalf("non-speech sample %d modified: orig=%v bed=%v", i, orig[i], bed[i])
		}
	}
	for i := int(2.70 * sr); i < n; i++ {
		if bed[i] != orig[i] {
			t.Fatalf("post-speech sample %d modified: orig=%v bed=%v", i, orig[i], bed[i])
		}
	}
	// 2. Inside speech window [1.4, 2.4]: vocal energy removed and ambience stays continuous (no -85dB collapse).
	rmsDB := func(s []float32, a, b float64) float64 {
		i0, i1 := int(a*sr), int(b*sr)
		var sum float64
		for i := i0; i < i1; i++ {
			v := float64(s[i])
			sum += v * v
		}
		return 10 * math.Log10(sum/float64(i1-i0)+1e-11)
	}
	outDB := rmsDB(orig, 0.2, 1.0)
	origSpeechDB := rmsDB(orig, 1.4, 2.4)
	bedSpeechDB := rmsDB(bed, 1.4, 2.4)
	if bedSpeechDB > origSpeechDB-12.0 {
		t.Fatalf("expected strong vocal suppression inside speech window: orig=%.1fdB bed=%.1fdB", origSpeechDB, bedSpeechDB)
	}
	if bedSpeechDB < outDB-6.0 {
		t.Fatalf("background collapsed during speech window: outside=%.1fdB bed_inside=%.1fdB", outDB, bedSpeechDB)
	}
}

func TestLiveADRContinuation(t *testing.T) {
	const job = "/dm/service/project/video/jobs/20261207-xiangqin-fansha/"
	video := job + "raw/shots/shot_02_man.mp4"
	voice := job + "work/audio_v2/line_02_man_v2.wav"
	for _, path := range []string{video, voice} {
		if _, err := os.Stat(path); os.IsNotExist(err) {
			t.Skip("benchmark asset not present")
		}
	}
	ctx, cancel := context.WithTimeout(context.Background(), 90*time.Second)
	defer cancel()
	composition := ffmpegComposition{StoryboardVoiceTiming: true, Clips: []ffmpegCompositionClip{
		{VisualVideo: video, Duration: 8, ADRAlign: true,
			TransitionToNext: ffmpegCompositionTransition{SeamlessContinuation: true},
			SpeechTracks:     []ffmpegCompositionSpeech{{ID: "s02", Audio: voice, Kind: "dialogue", Text: "姑娘，我这人直爽，年薪百万，婚后你辞职在家照顾我妈就行。"}}},
		{VisualVideo: video, Duration: 1},
	}}
	cache := newFFmpegProbeCache("ffprobe")
	if err := prepareFFmpegDialogueADR(ctx, t.TempDir(), cache, &composition); err != nil {
		t.Fatal(err)
	}
	if err := planFFmpegStoryboardSpeech(ctx, cache, &composition); err != nil {
		t.Fatal(err)
	}
	clip := composition.Clips[0]
	track := clip.SpeechTracks[0]
	if clip.SourceStart != 0 || clip.Duration != 8 || track.Audio == voice || track.SourceStart != 0 || track.Tempo != 1 {
		t.Fatalf("continuation changed: start=%v duration=%v audio start=%v tempo=%v", clip.SourceStart, clip.Duration, track.SourceStart, track.Tempo)
	}
}

func TestFitADRClauseTimingLocksMouthStartAndFitsFastBurst(t *testing.T) {
	// Clauses stay locked to MuseStart at natural 1.0x speed when they fit without overlapping.
	clauses := []ADRClause{
		{Index: 0, TTSStart: 0.02, TTSEnd: 0.80, MuseStart: 1.12, MuseEnd: 1.73, ADRStart: 1.12},
		{Index: 1, TTSStart: 1.66, TTSEnd: 2.28, MuseStart: 2.62, MuseEnd: 3.10, ADRStart: 2.62},
		{Index: 2, TTSStart: 2.28, TTSEnd: 3.07, MuseStart: 3.30, MuseEnd: 3.97, ADRStart: 3.30},
	}
	if err := fitADRClauseTiming(clauses, 5.0); err != nil {
		t.Fatalf("expected lip-locked fit, got error: %v", err)
	}
	for i, c := range clauses {
		if c.Atempo < adrDefaultMinTempo-1e-4 || c.Atempo > adrHardMaxTempo+1e-4 {
			t.Fatalf("clause %d tempo %.3f out of bounds", i, c.Atempo)
		}
		if c.ADRStart < c.MuseStart-0.085 {
			t.Fatalf("clause %d shifted too early before mouth open: muse=%.3f adr=%.3f", i, c.MuseStart, c.ADRStart)
		}
		if c.ADREnd > 5.0+1e-4 {
			t.Fatalf("clause %d end %.3f exceeds clip duration 5.0", i, c.ADREnd)
		}
		if i > 0 && c.ADRStart < clauses[i-1].ADREnd+0.014 {
			t.Fatalf("clause %d start %.3f overlaps previous end %.3f", i, c.ADRStart, clauses[i-1].ADREnd)
		}
	}

	// Impossible dialogue far exceeding clip remaining window must fail cleanly.
	impossible := []ADRClause{
		{Index: 0, TTSStart: 0.0, TTSEnd: 4.5, MuseStart: 2.5, MuseEnd: 4.5, ADRStart: 2.5},
	}
	if err := fitADRClauseTiming(impossible, 6.0); err == nil {
		t.Fatal("expected impossible 4.5s line in 3.5s remaining clip window to fail")
	}
}

func TestADRRefineTTSSliceIgnoresDistantLeadingAndTrailingBreath(t *testing.T) {
	// 8.0s TTS clip where actual speech is at 5.18-6.34s, with a -32dB breath spike at 0.18s
	// and a -33dB click at 7.80s (reproducing x_vector_only leading silence behavior).
	env := make([]adrEnvelopeFrame, 400)
	for i := range env {
		sec := float64(i) * 0.02
		db := -65.0
		if sec >= 0.16 && sec <= 0.22 {
			db = -32.0
		} else if sec >= 5.16 && sec <= 6.36 {
			db = -18.0
		} else if sec >= 7.78 && sec <= 7.82 {
			db = -33.0
		}
		env[i] = adrEnvelopeFrame{Time: sec, DB: db}
	}
	ttsChars := []adrCharSpan{
		{Char: '太', Start: 5.18, End: 5.38},
		{Char: '阳', Start: 5.38, End: 5.58},
		{Char: '出', Start: 5.58, End: 5.88},
		{Char: '来', Start: 5.88, End: 6.12},
		{Char: '了', Start: 6.12, End: 6.34},
	}
	ts, te := adrRefineTTSSlice(env, ttsChars, 0, len(ttsChars)-1, 8.0)
	if ts < 4.90 || ts > 5.20 {
		t.Fatalf("expected ts near 5.14s (ignoring 0.18s breath), got %.3fs", ts)
	}
	if te < 6.34 || te > 6.55 {
		t.Fatalf("expected te near 6.39s (ignoring 7.80s click), got %.3fs", te)
	}

	// Reproduces real x2_d2.wav: 4.5s of -16dB leading noise + -29dB bridge before -10dB speech at 5.30s.
	for i := range env {
		sec := float64(i) * 0.02
		db := -65.0
		if sec >= 0.20 && sec < 4.70 {
			db = -16.0
		} else if sec >= 4.70 && sec < 5.30 {
			db = -29.0
		} else if sec >= 5.30 && sec <= 6.34 {
			db = -10.0
		}
		env[i] = adrEnvelopeFrame{Time: sec, DB: db}
	}
	ts2, te2 := adrRefineTTSSlice(env, ttsChars, 0, len(ttsChars)-1, 8.0)
	if ts2 < 5.15 || ts2 > 5.35 {
		t.Fatalf("expected ts2 near 5.28s (ignoring 0.20-4.70s noise + -29dB bridge), got %.3fs", ts2)
	}
	if te2 < 6.34 || te2 > 6.50 {
		t.Fatalf("expected te2 near 6.37s, got %.3fs", te2)
	}
}

func TestADRRefineTTSSlicePreservesTailWhenWhisperWordsTruncate(t *testing.T) {
	// Reproduces real Whisper large-v3-turbo UTF-8 split truncation on v2_d2.wav (5.152s):
	// words[] stopped at 4.08s even though active TTS speech continues to 5.12s.
	const ttsDur = 5.152
	env := make([]adrEnvelopeFrame, 258)
	for i := range env {
		sec := float64(i) * 0.02
		db := -70.0
		if sec >= 0.04 && sec <= 2.46 {
			db = -18.0
		} else if sec >= 2.86 && sec <= 5.12 {
			db = -17.0
		}
		env[i] = adrEnvelopeFrame{Time: sec, DB: db}
	}
	ttsChars := []adrCharSpan{
		{Char: '哥', Start: 0.20, End: 0.32, WordID: 0},
		{Char: '紧', Start: 2.28, End: 2.46, WordID: 1},
		{Char: '要', Start: 2.90, End: 3.04, WordID: 2},
		{Char: '疗', Start: 3.86, End: 4.08, WordID: 3},
	}

	ts0, _ := adrRefineTTSSlice(env, ttsChars, 0, 1, ttsDur)
	if ts0 > 0.05 {
		t.Fatalf("expected leading speech before truncated first word to be preserved, got ts0=%.3f", ts0)
	}
	tsLast, teLast := adrRefineTTSSlice(env, ttsChars, 2, 3, ttsDur)
	if tsLast < 2.75 || tsLast > 2.92 {
		t.Fatalf("unexpected last clause start %.3f", tsLast)
	}
	if teLast < 5.10 || teLast > ttsDur+1e-6 {
		t.Fatalf("expected truncated Whisper tail (4.08..5.12s) to be preserved, got teLast=%.3f", teLast)
	}
}

func TestWhisperTranscriptHasCorruptWords(t *testing.T) {
	if !whisperTranscriptHasCorruptWords(WhisperTranscript{Text: "爸,明天一早动手术\ufffd还差两万"}) {
		t.Fatal("expected U+FFFD in transcript text to be detected")
	}
	if !whisperTranscriptHasCorruptWords(WhisperTranscript{Segments: []WhisperSegment{{Text: "保守治疗\ufffd别折腾"}}}) {
		t.Fatal("expected U+FFFD in segment text to be detected")
	}
	if whisperTranscriptHasCorruptWords(WhisperTranscript{Text: "爸明天一早动手术还差两万"}) {
		t.Fatal("unexpected corrupt flag on clean transcript")
	}
}

func TestFFmpegSameSceneAmbientCrossfade(t *testing.T) {
	comp := ffmpegComposition{StoryboardVoiceTiming: true}
	prev := ffmpegPreparedClip{
		Duration: 5.0,
		Clip: ffmpegCompositionClip{
			ADRAlign:            true,
			HasADRSpeechWindow:  true,
			ADRFirstSpeechStart: 0.80,
			ADRLastSpeechEnd:    3.60,
			TransitionToNext:    ffmpegCompositionTransition{Type: "none", MatchColor: true},
		},
		SpeechTracks: []ffmpegPreparedSpeech{{Duration: 5.0}},
	}
	next := ffmpegPreparedClip{
		Duration: 4.5,
		Clip: ffmpegCompositionClip{
			ADRAlign:            true,
			HasADRSpeechWindow:  true,
			ADRFirstSpeechStart: 0.50,
			ADRLastSpeechEnd:    3.20,
		},
		SpeechTracks: []ffmpegPreparedSpeech{{Duration: 4.5}},
	}
	if !shouldCrossfadeFFmpegSameSceneAmbient(comp, prev, next) {
		t.Fatal("expected same-scene speech-safe cut to enable 60ms ambient crossfade")
	}

	// Scene change (MatchColor=false) must not bleed room ambience across scenes.
	sceneChange := prev
	sceneChange.Clip.TransitionToNext.MatchColor = false
	if shouldCrossfadeFFmpegSameSceneAmbient(comp, sceneChange, next) {
		t.Fatal("scene change must not crossfade ambient bed")
	}

	// Speech ending right at cut boundary must not crossfade into dialogue.
	lateSpeech := prev
	lateSpeech.Clip.ADRLastSpeechEnd = 4.95
	if shouldCrossfadeFFmpegSameSceneAmbient(comp, lateSpeech, next) {
		t.Fatal("speech touching cut boundary must not crossfade")
	}

	next.AmbientCrossfadeMS = 60
	filters, labels := applyFFmpegSameSceneAmbientCrossfades(nil, []ffmpegPreparedClip{prev, next})
	if len(labels) != 2 || labels[0] != "axfkeep1" || labels[1] != "axfnext1" {
		t.Fatalf("unexpected crossfade audio labels: %#v", labels)
	}
	joined := strings.Join(filters, ";")
	for _, want := range []string{"afade=t=out:st=0:d=0.060:curve=tri", "afade=t=in:st=0:d=0.060:curve=tri", "amix=inputs=2:duration=first"} {
		if !strings.Contains(joined, want) {
			t.Fatalf("missing crossfade filter stage %q in %s", want, joined)
		}
	}
}

func TestFFmpegStoryboardAutoTrimAndAmbientCrossfadeRender(t *testing.T) {
	ffmpegPath, err := exec.LookPath("ffmpeg")
	if err != nil {
		t.Skip("ffmpeg unavailable")
	}
	ffprobePath, err := exec.LookPath("ffprobe")
	if err != nil {
		t.Skip("ffprobe unavailable")
	}
	ctx := context.Background()
	dir := t.TempDir()
	// Build two 5s 24fps clips:
	// - 0.00..0.30s static (I2V wake-up freeze),
	// - 0.30..3.00s active moving testsrc2,
	// - 3.00..5.00s static idle tail,
	// with quiet pink-noise room ambience.
	makeClip := func(name string, toneFreq int) string {
		p := filepath.Join(dir, name)
		vFilter := "testsrc2=s=160x96:r=24:d=5,split=3[v0][v1][v2];" +
			"[v0]trim=0:0.042,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=0.258,trim=0:0.30,setpts=PTS-STARTPTS[head];" +
			"[v1]trim=0.30:3.00,setpts=PTS-STARTPTS[mid];" +
			"[v2]trim=3.00:3.042,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=1.958,trim=0:2.00,setpts=PTS-STARTPTS[tail];" +
			"[head][mid][tail]concat=n=3:v=1:a=0,fps=24,format=yuv420p[vout]"
		cmd := exec.CommandContext(ctx, ffmpegPath, "-y", "-v", "error",
			"-filter_complex", vFilter,
			"-f", "lavfi", "-i", fmt.Sprintf("sine=f=%d:r=48000:d=5,volume=0.02", toneFreq),
			"-map", "[vout]", "-map", "0:a:0", "-t", "5",
			"-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", p)
		if out, runErr := cmd.CombinedOutput(); runErr != nil {
			t.Fatalf("create test clip %s: %v (%s)", name, runErr, string(out))
		}
		return p
	}
	c1 := makeClip("c1.mp4", 220)
	c2 := makeClip("c2.mp4", 330)
	outPath := filepath.Join(dir, "merged.mp4")
	comp := ffmpegComposition{
		Version:               ffmpegCompositionVersion,
		StoryboardVoiceTiming: true,
		Clips: []ffmpegCompositionClip{
			{
				ID: "s1", Title: "镜头1", VisualVideo: c1, OriginalAudio: c1, OriginalVolume: 1, Duration: 5,
				TransitionToNext: ffmpegCompositionTransition{Type: "none", MatchColor: true},
			},
			{
				ID: "s2", Title: "镜头2", VisualVideo: c2, OriginalAudio: c2, OriginalVolume: 1, Duration: 5,
			},
		},
	}
	args, _, err := buildFFmpegLocalCompositionArgs(ctx, dir, outPath, ffprobePath, comp)
	if err != nil {
		t.Fatalf("buildFFmpegLocalCompositionArgs failed: %v", err)
	}
	graph := strings.Join(args, " ")
	if !strings.Contains(graph, "axfblend1") {
		t.Fatalf("expected 60ms same-scene ambient crossfade in filter graph: %s", graph)
	}
	if out, runErr := exec.CommandContext(ctx, ffmpegPath, args...).CombinedOutput(); runErr != nil {
		t.Fatalf("ffmpeg render failed: %v (%s)", runErr, string(out))
	}
	probe, err := newFFmpegProbeCache(ffprobePath).Probe(ctx, outPath)
	if err != nil {
		t.Fatalf("probe merged output: %v", err)
	}
	// Both clips had 0.30s static head + 2.00s static tail; auto-trim should tighten total below 9.2s
	// while keeping >= 6.5s and keeping video/audio duration locked within 50ms.
	if probe.VideoDuration >= 9.2 || probe.VideoDuration < 6.5 {
		t.Fatalf("expected conservative auto-trim between 6.5s and 9.2s, got %.3fs", probe.VideoDuration)
	}
	if math.Abs(probe.VideoDuration-probe.AudioDuration) > 0.08 {
		t.Fatalf("A/V sync drift detected: video=%.3fs audio=%.3fs", probe.VideoDuration, probe.AudioDuration)
	}
}

func TestFFmpegVideoTrimFilterExact24FPSFrames(t *testing.T) {
	if got := ffmpegVideoTrimFilter(1.0/24.0, 5.0-1.0/24.0, 24); got != "trim=start_frame=1:end_frame=120" {
		t.Fatalf("24fps 1-frame head trim must use exact frame bounds to prevent 0.042 rounding drop/clone, got %q", got)
	}
	if got := ffmpegVideoTrimFilter(0.12, 0.88, 25); got != "trim=start_frame=3:end_frame=25" {
		t.Fatalf("25fps 3-frame head trim mismatch: %q", got)
	}
	if got := ffmpegVideoTrimFilter(0, 5.0, 24); got != "trim=start=0.000:duration=5.000" {
		t.Fatalf("zero start should keep standard time trim, got %q", got)
	}
}
