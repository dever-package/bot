package test

import "testing"

func TestFFmpegBroadcastComposition(t *testing.T) {
	runBotReadFixture(t, "energon/processor", "ffmpeg_broadcast_test.go", "^TestBroadcast")
}
