package processor

import (
	"context"
	"fmt"
	"math"
	"os/exec"
	"strconv"
	"strings"
)

// Measure displayed 8-bit YUV right at the seam edge, independent of the source codec's bit depth.
func sampleFFmpegColor(ctx context.Context, clip ffmpegPreparedClip, tail bool) ([3]float64, error) {
	var mean [3]float64
	window := min(0.12, clip.Duration)
	start := clip.Clip.SourceStart
	if tail {
		end := start + clip.Duration
		if clip.VisualProbe.VideoDuration > 0 {
			end = min(end, clip.VisualProbe.VideoDuration)
		}
		start = max(start, end-window)
	}
	raw, err := exec.CommandContext(ctx, "ffmpeg", "-v", "error", "-ss", formatFFmpegSeconds(start), "-t", formatFFmpegSeconds(window), "-i", clip.VisualVideoPath, "-an", "-vf", "scale=160:-2:flags=area,format=yuv444p,signalstats,metadata=print:file=-", "-f", "null", "-").Output()
	if err != nil {
		return mean, fmt.Errorf("采样镜头 %s 色彩: %w", clip.Clip.ID, err)
	}
	var counts [3]int
	for _, line := range strings.Split(string(raw), "\n") {
		key, value, _ := strings.Cut(line, "=")
		for i, ch := range []string{"YAVG", "UAVG", "VAVG"} {
			if key == "lavfi.signalstats."+ch {
				n, err := strconv.ParseFloat(value, 64)
				if err != nil {
					return mean, err
				}
				mean[i] += n
				counts[i]++
			}
		}
	}
	for i, n := range counts {
		if n == 0 {
			return mean, fmt.Errorf("镜头 %s 缺少色彩采样", clip.Clip.ID)
		}
		mean[i] /= float64(n)
	}
	return mean, nil
}

func prepareFFmpegColorMatches(ctx context.Context, clips []ffmpegPreparedClip) error {
	var offset [3]float64
	for i := 1; i < len(clips); i++ {
		prev, next := clips[i-1], &clips[i]
		if !prev.Clip.TransitionToNext.MatchColor || prev.Clip.TransitionToNext.Type != "none" {
			offset = [3]float64{}
			continue
		}
		tail, err := sampleFFmpegColor(ctx, prev, true)
		if err != nil {
			return err
		}
		head, err := sampleFFmpegColor(ctx, *next, false)
		if err != nil {
			return err
		}
		// Match the actual rendered seam edge so natural lighting changes during
		// a moving take (e.g. dark hallway to bright window) are never pulled back
		// toward an earlier clip's brightness.
		for j, limit := range []float64{18, 10, 10} {
			target := tail[j] + offset[j]
			offset[j] = math.Round(max(-limit, min(limit, target-head[j])))
		}
		if offset != [3]float64{} {
			next.ColorFilter = fmt.Sprintf(",format=yuv420p,lutyuv=y=val%+.0f:u=val%+.0f:v=val%+.0f", offset[0], offset[1], offset[2])
		}
	}
	return nil
}
