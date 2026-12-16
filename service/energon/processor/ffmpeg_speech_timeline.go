package processor

import (
	"context"
	"fmt"
	"math"
	"slices"
	"sort"

	botprotocol "github.com/dever-package/bot/service/energon/protocol"
)

type ffmpegSpeechInterval struct {
	ID        string
	StartTime float64
	Duration  float64
}

func validateFFmpegSpeechIntervals(label string, intervals []ffmpegSpeechInterval) error {
	ordered := append([]ffmpegSpeechInterval(nil), intervals...)
	sort.SliceStable(ordered, func(left, right int) bool {
		return ordered[left].StartTime < ordered[right].StartTime
	})
	for index := 1; index < len(ordered); index++ {
		previous := ordered[index-1]
		current := ordered[index]
		if current.StartTime < previous.StartTime+previous.Duration-0.01 {
			return fmt.Errorf(
				"%s语音“%s”与“%s”时间重叠",
				label,
				previous.ID,
				current.ID,
			)
		}
	}
	return nil
}

const (
	storyboardSpeechMaxLeadPull = 0.65
	storyboardSpeechMinCueGap   = 0.05
	storyboardSpeechTailMargin  = 0.03
	storyboardSpeechMaxTempo    = 1.12
)

// Fit generated recordings to the storyboard after probing the real media.
// Dialogue stays with its shot; narration lives on the whole film timeline.
func planFFmpegStoryboardSpeech(ctx context.Context, cache *ffmpegProbeCache, composition *ffmpegComposition) error {
	noFreeze := composition.StoryboardVoiceTiming
	voiceEnd := make([]float64, len(composition.Clips))
	voiceStart := make([]float64, len(composition.Clips))
	for i := range composition.Clips {
		clip := &composition.Clips[i]
		if len(clip.SpeechTracks) == 0 {
			continue
		}
		var videoProbe ffmpegMediaProbe
		if clip.VisualVideo != "" {
			if p, err := cache.Probe(ctx, clip.VisualVideo); err == nil {
				videoProbe = p
			} else if clip.Duration <= 0 {
				return err
			}
		}
		if clip.Duration <= 0 {
			clip.Duration = videoProbe.Duration
		}
		originalDuration := clip.Duration
		sort.SliceStable(clip.SpeechTracks, func(a, b int) bool { return clip.SpeechTracks[a].StartTime < clip.SpeechTracks[b].StartTime })

		if clip.ADRAlign && len(clip.SpeechTracks) == 1 && clip.SpeechTracks[0].Tempo == 1 {
			voiceEnd[i] = originalDuration
			continue
		}
		if noFreeze {
			clipCap := originalDuration
			actualVideo := videoProbe.VideoDuration
			if actualVideo <= 0 {
				actualVideo = videoProbe.Duration
			}
			if actualVideo > 0 && actualVideo < clipCap {
				clipCap = actualVideo
			}
			if err := fitStoryboardClipSpeechWithoutFreeze(ctx, cache, i, clip, clipCap, &voiceStart[i], &voiceEnd[i]); err != nil {
				return err
			}
			continue
		}

		for j := range clip.SpeechTracks {
			track := &clip.SpeechTracks[j]
			duration, err := ffmpegStoryboardVoiceLength(ctx, cache, track.Audio, track.ID, track.SourceStart)
			if err != nil {
				return err
			}
			if track.Fit != "strict" {
				duration = min(duration, max(0, originalDuration-track.StartTime))
			}
			track.StartTime = max(track.StartTime, voiceEnd[i])
			voiceEnd[i] = track.StartTime + duration
			if j == 0 {
				voiceStart[i] = track.StartTime
			}
		}
		clip.Duration = max(clip.Duration, voiceEnd[i])
		clip.SpeechHold = clip.Duration - originalDuration
	}

	hasNarration := false
	for _, track := range composition.AudioTracks {
		if track.Kind == "narration" && track.Fit == "strict" && !track.Loop {
			hasNarration = true
		}
	}
	if !hasNarration && !slices.ContainsFunc(voiceEnd, func(end float64) bool { return end > 0 }) {
		return nil
	}

	// Shorten an overlapping transition only as far as needed for two voices.
	// Hard cuts remain available when there is under 100 ms of room.
	cursor := 0.0
	var dialogue []ffmpegSpeechInterval
	dialogueEnd := 0.0
	clipStarts := make(map[string]float64, len(composition.Clips))
	for i := range composition.Clips {
		clip := &composition.Clips[i]
		clipStarts[clip.ID] = cursor
		if clip.Duration <= 0 {
			probe, err := cache.Probe(ctx, clip.VisualVideo)
			if err != nil {
				return err
			}
			clip.Duration = probe.Duration
		}
		if voiceEnd[i] > 0 {
			dialogueEnd = cursor + voiceEnd[i]
			dialogue = append(dialogue, ffmpegSpeechInterval{StartTime: cursor + voiceStart[i], Duration: voiceEnd[i] - voiceStart[i]})
		}
		cursor += clip.Duration
		transition := &clip.TransitionToNext
		if i+1 < len(composition.Clips) && transition.Type != botprotocol.VideoTransitionNone && transition.Type != "" {
			if dialogueEnd > 0 && voiceEnd[i+1] > 0 {
				room := cursor + voiceStart[i+1] - dialogueEnd
				transition.DurationMS = min(transition.DurationMS, int(math.Floor(room*1000)))
				if transition.DurationMS < 100 {
					*transition = ffmpegCompositionTransition{Type: botprotocol.VideoTransitionNone}
				}
			}
			cursor -= float64(transition.DurationMS) / 1000
		}
	}

	// Preserve the authored order and any usable pauses without truncating a cue.
	var narration []*ffmpegCompositionGlobalAudio
	for i := range composition.AudioTracks {
		track := &composition.AudioTracks[i]
		if track.Kind == "narration" && track.Fit == "strict" && !track.Loop {
			if start, ok := clipStarts[track.ShotID]; ok {
				track.StartTime = start + track.ShotStart
			}
			narration = append(narration, track)
		}
	}
	sort.SliceStable(narration, func(i, j int) bool { return narration[i].StartTime < narration[j].StartTime })
	end := 0.0
	rawNarrationDurs := make([]float64, len(narration))
	authoredNarrationStarts := make([]float64, len(narration))
	for idx, track := range narration {
		duration, err := ffmpegStoryboardVoiceLength(ctx, cache, track.Audio, track.ID, track.SourceStart)
		if err != nil {
			return err
		}
		rawNarrationDurs[idx] = duration
		authoredNarrationStarts[idx] = track.StartTime
		start := max(track.StartTime, end)
		for _, occupied := range dialogue {
			if start+duration <= occupied.StartTime {
				break
			}
			start = max(start, occupied.StartTime+occupied.Duration)
		}
		track.StartTime = start
		end = start + duration
	}
	if end > cursor {
		if noFreeze && len(narration) > 0 {
			if err := fitStoryboardTrailingNarrationWithoutFreeze(narration, rawNarrationDurs, authoredNarrationStarts, dialogue, cursor); err != nil {
				return err
			}
		} else {
			last := &composition.Clips[len(composition.Clips)-1]
			last.Duration += end - cursor
			last.SpeechHold += end - cursor
		}
	}
	return nil
}

func fitStoryboardClipSpeechWithoutFreeze(
	ctx context.Context,
	cache *ffmpegProbeCache,
	clipIndex int,
	clip *ffmpegCompositionClip,
	clipCap float64,
	outStart, outEnd *float64,
) error {
	n := len(clip.SpeechTracks)
	rawDurs := make([]float64, n)
	authoredStarts := make([]float64, n)
	for j := range clip.SpeechTracks {
		track := &clip.SpeechTracks[j]
		authoredStarts[j] = max(0, track.StartTime)
		dur, err := ffmpegStoryboardVoiceLength(ctx, cache, track.Audio, track.ID, track.SourceStart)
		if err != nil {
			return err
		}
		if track.Fit != "strict" && track.Fit != "" {
			dur = min(dur, max(0, clipCap-authoredStarts[j]))
		}
		rawDurs[j] = dur
	}

	usableCap := max(0.08, clipCap-storyboardSpeechTailMargin)
	starts := make([]float64, n)
	placeWithTempo := func(tempo float64, maxPull float64) float64 {
		cursor := 0.0
		for j := 0; j < n; j++ {
			gap := 0.0
			if j > 0 {
				gap = storyboardSpeechMinCueGap
			}
			starts[j] = max(authoredStarts[j], cursor+gap)
			cursor = starts[j] + rawDurs[j]/tempo
		}
		if cursor <= usableCap {
			return cursor
		}
		// Pull cues earlier (up to maxPull from authored start) from right to left.
		nextLimit := usableCap
		for j := n - 1; j >= 0; j-- {
			dur := rawDurs[j] / tempo
			if starts[j]+dur > nextLimit {
				minAllowed := max(0, authoredStarts[j]-maxPull)
				starts[j] = max(minAllowed, nextLimit-dur)
			}
			gap := 0.0
			if j > 0 {
				gap = storyboardSpeechMinCueGap
			}
			nextLimit = starts[j] - gap
		}
		// Re-sweep forward to guarantee monotonic non-overlap.
		cursor = 0.0
		for j := 0; j < n; j++ {
			gap := 0.0
			if j > 0 {
				gap = storyboardSpeechMinCueGap
			}
			starts[j] = max(starts[j], cursor+gap)
			cursor = starts[j] + rawDurs[j]/tempo
		}
		return cursor
	}

	tempo := 1.0
	finalEnd := placeWithTempo(1.0, storyboardSpeechMaxLeadPull)
	if finalEnd > usableCap+0.005 {
		// Allow full lead pull to 0 if needed before speeding up speech.
		finalEnd = placeWithTempo(1.0, authoredStarts[0])
	}
	if finalEnd > usableCap+0.005 {
		totalRaw := 0.0
		for _, d := range rawDurs {
			totalRaw += d
		}
		gaps := storyboardSpeechMinCueGap * float64(max(0, n-1))
		earliest := max(0, authoredStarts[0]-storyboardSpeechMaxLeadPull)
		available := usableCap - earliest - gaps
		if available <= 0.05 || totalRaw/available > storyboardSpeechMaxTempo {
			earliest = 0
			available = usableCap - gaps
		}
		if available <= 0.05 {
			return fmt.Errorf("第 %d 镜可用时长过短（%.2f 秒），无法容纳配音", clipIndex+1, clipCap)
		}
		tempo = totalRaw / available
		if tempo > storyboardSpeechMaxTempo {
			return fmt.Errorf("第 %d 镜独立配音总时长 %.2f 秒超出镜头画面 %.2f 秒过多，请精简该镜台词", clipIndex+1, totalRaw, clipCap)
		}
		finalEnd = placeWithTempo(tempo, authoredStarts[0])
	}

	for j := range clip.SpeechTracks {
		clip.SpeechTracks[j].StartTime = starts[j]
		if tempo > 1.001 {
			clip.SpeechTracks[j].Tempo = tempo
		}
	}
	*outStart = starts[0]
	*outEnd = finalEnd
	return nil
}

func fitStoryboardTrailingNarrationWithoutFreeze(
	narration []*ffmpegCompositionGlobalAudio,
	rawDurs []float64,
	authoredStarts []float64,
	dialogue []ffmpegSpeechInterval,
	totalCap float64,
) error {
	usableCap := max(0.08, totalCap-storyboardSpeechTailMargin)
	lastIdx := len(narration) - 1
	last := narration[lastIdx]
	rawDur := rawDurs[lastIdx]

	floor := 0.0
	if lastIdx > 0 {
		prevTempo := max(1.0, narration[lastIdx-1].Tempo)
		floor = narration[lastIdx-1].StartTime + rawDurs[lastIdx-1]/prevTempo + storyboardSpeechMinCueGap
	}
	minStart := max(floor, authoredStarts[lastIdx]-0.8)
	candidate := max(minStart, usableCap-rawDur)
	for _, occupied := range dialogue {
		if candidate+rawDur <= occupied.StartTime || candidate >= occupied.StartTime+occupied.Duration {
			continue
		}
		candidate = max(candidate, occupied.StartTime+occupied.Duration)
	}
	if candidate+rawDur <= usableCap+0.005 {
		last.StartTime = candidate
		return nil
	}
	start := min(last.StartTime, candidate)
	available := usableCap - start
	if available <= 0.05 || rawDur/available > storyboardSpeechMaxTempo {
		return fmt.Errorf("末尾旁白时长 %.2f 秒超出全片总时长 %.2f 秒过多，请精简旁白或延长尾镜", rawDur, totalCap)
	}
	last.StartTime = start
	last.Tempo = rawDur / available
	return nil
}

func ffmpegStoryboardVoiceLength(ctx context.Context, cache *ffmpegProbeCache, path, id string, sourceStart float64) (float64, error) {
	probe, err := cache.Probe(ctx, path)
	if err != nil {
		return 0, fmt.Errorf("读取分镜配音 %s 失败: %w", id, err)
	}
	if !probe.HasAudio || sourceStart < 0 || probe.Duration-sourceStart <= 0.02 {
		return 0, fmt.Errorf("分镜配音 %s 没有可用的音频", id)
	}
	return probe.Duration - sourceStart, nil
}
