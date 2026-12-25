package project

import (
	"context"
	"fmt"
	"reflect"
	"strings"

	botmodel "github.com/dever-package/bot/model/energon"
	assetservice "github.com/dever-package/bot/service/asset"
	energonservice "github.com/dever-package/bot/service/energon"
	energoninput "github.com/dever-package/bot/service/energon/input"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
)

const (
	canvasVideoCompositionVersion  = 3
	canvasVideoCompositionMaxClips = 50
)

func refreshCanvasVideoCompositionReferences(
	node canvasRunNode,
	raw map[string]any,
	results []canvasNodeResult,
	canvas map[string]any,
) map[string]any {
	sourceNodeID := canvasStoryboardSourceNodeID(node)
	if raw == nil {
		return raw
	}
	if sourceNodeID == "" {
		composition := cloneInput(raw)
		clips := make([]any, 0, len(sliceValue(raw["clips"])))
		for _, value := range sliceValue(raw["clips"]) {
			clip := cloneInput(mapValue(value))
			delete(clip, "preserve_native_speech")
			edgeID := firstText(clip["sourceEdgeId"], clip["source_edge_id"])
			for _, edgeRaw := range sliceValue(canvas["edges"]) {
				edge := mapValue(edgeRaw)
				if edgeID == "" || textValue(edge["id"]) != edgeID || firstText(edge["logical_to"], edge["to"]) != node.ID {
					continue
				}
				if reference, ok := canvasNodeCurrentAssetReference(firstText(edge["logical_from"], edge["from"]), results, canvas); ok {
					clip["visual_video"] = canvasVideoCompositionReference(reference)
					clip["original_audio_source"] = canvasVideoCompositionReference(reference)
					clip["blocking_issues"] = []any{}
					delete(clip, "visualVideo")
					delete(clip, "originalAudioSource")
					delete(clip, "blockingIssues")
				}
			}
			clips = append(clips, clip)
		}
		composition["clips"] = clips
		return composition
	}
	itemNodeIDs := canvasStoryboardItemNodeIDs(canvas, sourceNodeID)
	baseline := mapValue(raw["storyboardBaseline"])
	baselineClips := canvasVideoCompositionItemsByID(baseline["clips"])
	source := canvasNodeByID(sourceNodeID, canvas)
	document, _ := findWorkspaceDocument(firstPresent(valueAtPath(source, "asset", "version", "content"), source["result_output"], source["resultOutput"], valueAtPath(source, "result", "output"), valueAtPath(source, "result_ref", "output")), storyboardType, storyboardWrapperKeys[:])
	shots := canvasVideoCompositionItemsByID(document["shots"])
	composition := cloneInput(raw)
	audioFirst := botmodel.StoryboardUsesAudioFirst(textValue(document["work_type"]))
	if audioFirst {
		settings := cloneInput(mapValue(composition["settings"]))
		if _, ok := settings["target_resolution"]; !ok {
			settings["target_resolution"] = "1080p"
		}
		if _, ok := settings["quality_preset"]; !ok {
			settings["quality_preset"] = "broadcast"
		}
		composition["settings"] = settings
		if _, ok := composition["broadcast_audio"]; !ok {
			composition["broadcast_audio"] = true
		}
		if _, ok := composition["preserve_ambience"]; !ok {
			composition["preserve_ambience"] = true
		}
		for _, key := range []string{"packaging", "sfx_cues"} {
			if v, ok := document[key]; ok && composition[key] == nil {
				if key == "packaging" &&
					canvasStoryboardSuppressesMVLyricsPackaging(document) &&
					strings.EqualFold(textValue(mapValue(v)["template"]), "mv_lyrics") {
					continue
				}
				composition[key] = v
			}
		}
	}
	rawClips := sliceValue(raw["clips"])
	clips := make([]any, 0, len(rawClips))
	for _, value := range rawClips {
		clip := cloneInput(mapValue(value))
		delete(clip, "preserve_native_speech")
		clipID := textValue(clip["id"])
		baselineClip, generated := baselineClips[clipID]
		shotReference, hasShot := canvasStoryboardItemAssetReference(
			itemNodeIDs,
			"shot",
			clipID,
			results,
			canvas,
		)
		if generated && hasShot {
			if canvasVideoCompositionReferencesEqual(
				firstPresent(clip["original_audio_source"], clip["originalAudioSource"]),
				firstPresent(baselineClip["original_audio_source"], baselineClip["originalAudioSource"]),
			) {
				clip["original_audio_source"] = canvasVideoCompositionReference(shotReference)
				delete(clip, "originalAudioSource")
			}
		}
		if generated && hasShot && canvasVideoCompositionReferencesEqual(
			firstPresent(clip["visual_video"], clip["visualVideo"]),
			firstPresent(baselineClip["visual_video"], baselineClip["visualVideo"]),
		) {
			clip["visual_video"] = canvasVideoCompositionReference(shotReference)
			delete(clip, "visualVideo")
		}

		shot := shots[clipID]
		if audioFirst {
			edit := mapValue(shot["edit"])
			for _, key := range []string{"flash_in", "color_grade"} {
				if v, ok := edit[key]; ok && clip[key] == nil {
					clip[key] = v
				}
			}
			if gain, ok := edit["ambience_gain"]; ok && firstPresent(clip["original_volume"], clip["originalVolume"]) == nil {
				clip["original_volume"] = gain
			}
			var nextShot map[string]any
			if nextIndex := len(clips) + 1; nextIndex < len(rawClips) {
				nextShot = shots[textValue(mapValue(rawClips[nextIndex])["id"])]
			}
			if firstPresent(clip["transition_to_next"], clip["transitionToNext"]) == nil {
				if transition := canvasAudioFirstClipTransition(document, shot, nextShot, edit); transition != nil {
					clip["transition_to_next"] = transition
				}
			}
			if shot["duration_sec"] != nil && clip["duration"] == nil {
				clip["duration"] = shot["duration_sec"]
				transition := mapValue(firstPresent(clip["transition_to_next"], clip["transitionToNext"]))
				if kind := textValue(transition["type"]); len(clips)+1 < len(rawClips) && kind != "" && kind != "none" {
					clip["duration"] = canvasFloat64Value(shot["duration_sec"]) + canvasFloat64Value(firstPresent(transition["duration_ms"], transition["durationMs"]))/1000
				}
			}
		}
		expectedDuration := baselineClip["duration"]
		if len(baselineClips) == 0 {
			expectedDuration = shot["duration"]
		}
		if hasShot && (generated || len(baselineClips) == 0) && canvasStoryboardShotHasNativeSpeech(document, shot) && storyboardNativeClipAudio(clip) &&
			canvasFloat64Value(clip["duration"]) == canvasFloat64Value(expectedDuration) &&
			canvasVideoCompositionReferencesEqual(firstPresent(clip["visual_video"], clip["visualVideo"]), canvasVideoCompositionReference(shotReference)) {
			clip["preserve_native_speech"] = true
		}

		if !generated {
			clips = append(clips, clip)
			continue
		}
		baselineTracks := canvasVideoCompositionItemsByID(firstPresent(baselineClip["speech_tracks"], baselineClip["speechTracks"]))
		tracks := make([]any, 0, len(sliceValue(firstPresent(clip["speech_tracks"], clip["speechTracks"]))))
		for _, trackValue := range sliceValue(firstPresent(clip["speech_tracks"], clip["speechTracks"])) {
			track := cloneInput(mapValue(trackValue))
			lineID := textValue(track["id"])
			baselineTrack, generated := baselineTracks[lineID]
			if !generated || !canvasVideoCompositionReferencesEqual(track["audio"], baselineTrack["audio"]) {
				tracks = append(tracks, track)
				continue
			}
			masterID := firstText(track["speech_master_id"], track["speechMasterId"])
			if reference, ok := canvasStoryboardSpeechLineAssetReference(
				itemNodeIDs,
				lineID,
				masterID,
				results,
				canvas,
			); ok {
				refMap := canvasVideoCompositionReference(reference)
				if masterID != "" {
					refMap["sliced_line_id"] = lineID
				}
				track["audio"] = refMap
			}
			tracks = append(tracks, track)
		}
		clip["speech_tracks"] = tracks
		delete(clip, "speechTracks")
		clip["blocking_issues"] = []any{}
		delete(clip, "blockingIssues")
		clips = append(clips, clip)
	}
	composition["clips"] = clips
	rawTracks := sliceValue(firstPresent(raw["audio_tracks"], raw["audioTracks"]))
	if audioFirst {
		for _, value := range sliceValue(document["references"]) {
			ref := mapValue(value)
			if ref["purpose"] != botmodel.StoryboardReferencePurposeSoundtrack {
				continue
			}
			found := false
			for _, v := range rawTracks {
				if uint64Value(mapValue(mapValue(v)["audio"])["asset_id"]) == uint64Value(ref["asset_id"]) {
					found = true
					break
				}
			}
			if !found {
				kind := "narration"
				if document["work_type"] == botmodel.StoryboardWorkTypeMV {
					kind = "music"
				}
				rawTracks = append(rawTracks, map[string]any{"id": "master-" + textValue(ref["key"]), "audio": ref, "kind": kind, "volume": 1, "fit": "trim", "source_start": canvasFloat64Value(document[botmodel.StoryboardRangeStartMSKey]) / 1000})
			}
			break
		}
	}
	if len(rawTracks) > 0 {
		baselineTracks := canvasVideoCompositionItemsByID(firstPresent(baseline["audio_tracks"], baseline["audioTracks"]))
		tracks := make([]any, 0, len(rawTracks))
		for _, value := range rawTracks {
			track := cloneInput(mapValue(value))
			id := textValue(track["id"])
			baselineTrack, generated := baselineTracks[id]
			if generated && textValue(track["kind"]) == "narration" && textValue(baselineTrack["kind"]) == "narration" &&
				canvasVideoCompositionReferencesEqual(track["audio"], baselineTrack["audio"]) {
				masterID := firstText(track["speech_master_id"], track["speechMasterId"])
				if reference, ok := canvasStoryboardSpeechLineAssetReference(itemNodeIDs, id, masterID, results, canvas); ok {
					refMap := canvasVideoCompositionReference(reference)
					if masterID != "" {
						refMap["sliced_line_id"] = id
					}
					track["audio"] = refMap
				}
				if canvasFloat64Value(firstPresent(track["start_time"], track["startTime"])) == canvasFloat64Value(firstPresent(baselineTrack["start_time"], baselineTrack["startTime"])) {
					if nodeID := itemNodeIDs["speech\x00"+id]; nodeID != "" {
						item := mapValue(canvasNodeByID(nodeID, canvas)["storyboard_item"])
						track["storyboard_shot_id"] = textValue(item["shot_id"])
						track["storyboard_shot_start"] = canvasFloat64Value(item["start_time"])
					}
				}
			}
			tracks = append(tracks, track)
		}
		composition["audio_tracks"] = tracks
		delete(composition, "audioTracks")
	}
	if baseClips := sliceValue(baseline["clips"]); len(baseClips) > 0 {
		updatedBaseline := cloneInput(baseline)
		updatedRows := make([]any, len(baseClips))
		for i, raw := range baseClips {
			updatedRows[i] = cloneInput(mapValue(raw))
		}
		updatedBaseline["clips"] = updatedRows
		applyStoryboardAudioCuts(clips, rawTracks, document, updatedRows)
		composition["storyboardBaseline"] = updatedBaseline
	}
	return composition
}

func canvasAudioFirstClipTransition(document, shot, nextShot, edit map[string]any) map[string]any {
	typ := textValue(edit["transition_type"])
	hasExplicit := typ != "" && typ != botprotocol.VideoTransitionNone
	if nextShot == nil {
		if hasExplicit {
			return map[string]any{"type": typ, "duration_ms": edit["transition_duration_ms"]}
		}
		return nil
	}
	hasTimeJump := strings.TrimSpace(textValue(valueAtPath(nextShot, "continuity_state", "time_jump"))) != ""
	continues := boolValue(nextShot["continue_previous"]) && !hasTimeJump
	matches := boolValue(nextShot["match_previous"]) && !hasTimeJump
	if continues {
		return map[string]any{
			"type":                  botprotocol.VideoTransitionNone,
			"duration_ms":           0,
			"match_color":           true,
			"seamless_continuation": true,
		}
	}
	if hasExplicit {
		transition := map[string]any{"type": typ, "duration_ms": edit["transition_duration_ms"]}
		if matches {
			transition["match_color"] = true
		}
		return transition
	}
	if matches {
		return map[string]any{
			"type":        botprotocol.VideoTransitionNone,
			"duration_ms": 0,
			"match_color": true,
		}
	}
	workType := textValue(document["work_type"])
	if (workType == botmodel.StoryboardWorkTypeMV || workType == botmodel.StoryboardWorkTypeReading) &&
		canvasStoryboardShotSceneChanged(document, shot, nextShot) {
		return map[string]any{"type": "crossfade", "duration_ms": 350}
	}
	return nil
}

func canvasStoryboardShotSceneChanged(document, currentShot, nextShot map[string]any) bool {
	if document == nil || currentShot == nil || nextShot == nil {
		return false
	}
	sceneIDs := map[string]bool{}
	for _, raw := range sliceValue(document["materials"]) {
		material := mapValue(raw)
		if textValue(material["type"]) == "scene" {
			if id := textValue(material["id"]); id != "" {
				sceneIDs[id] = true
			}
		}
	}
	if len(sceneIDs) == 0 {
		return false
	}
	currentScenes := map[string]bool{}
	for _, id := range canvasStringList(currentShot["material_ids"]) {
		if sceneIDs[id] {
			currentScenes[id] = true
		}
	}
	nextScenes := map[string]bool{}
	for _, id := range canvasStringList(nextShot["material_ids"]) {
		if sceneIDs[id] {
			nextScenes[id] = true
		}
	}
	if len(currentScenes) == 0 || len(nextScenes) == 0 {
		return false
	}
	for id := range currentScenes {
		if nextScenes[id] {
			return false
		}
	}
	return true
}

// Project the incoming shot's sound plan onto the outgoing clip after manual edits and reordering.
func applyStoryboardAudioCuts(clips, audioTracks []any, document map[string]any, baselineRows []any) {
	baseline := canvasVideoCompositionItemsByID(baselineRows)
	nextBaseline := map[string]string{}
	for i := 1; i < len(baselineRows); i++ {
		nextBaseline[textValue(mapValue(baselineRows[i-1])["id"])] = textValue(mapValue(baselineRows[i])["id"])
	}
	shots := sliceValue(document["shots"])
	positions := make(map[string]int, len(shots))
	for i, raw := range shots {
		positions[textValue(mapValue(raw)["id"])] = i
	}
	musicOnly := true
	for _, raw := range audioTracks {
		if textValue(mapValue(raw)["kind"]) != "music" {
			musicOnly = false
			break
		}
	}
	for i, raw := range clips {
		clip := mapValue(raw)
		id := textValue(clip["id"])
		prior, generated := baseline[id]
		transition := firstPresent(clip["transition_to_next"], clip["transitionToNext"])
		old := firstPresent(prior["transition_to_next"], prior["transitionToNext"])
		if kind := textValue(mapValue(transition)["type"]); kind != "" && kind != botprotocol.VideoTransitionNone {
			continue
		}
		if baselineRows != nil && (!generated || !reflect.DeepEqual(transition, old)) {
			continue
		}
		cut := map[string]any{"type": botprotocol.VideoTransitionNone, "duration_ms": 0}
		clip["transition_to_next"] = cut
		delete(clip, "transitionToNext")
		if generated {
			prior["transition_to_next"] = cut
			delete(prior, "transitionToNext")
		}
		if i+1 >= len(clips) {
			continue
		}
		next := mapValue(clips[i+1])
		nativePair := musicOnly && storyboardNativeClipAudio(clip) && storyboardNativeClipAudio(next)
		if document == nil {
			// A runtime snapshot can contain only materialized nodes. Its generated baseline already records the plan.
			if generated && old != nil && nextBaseline[id] == textValue(next["id"]) {
				if boolValue(firstPresent(mapValue(old)["match_color"], mapValue(old)["matchColor"])) {
					cut["match_color"] = true
				}
				if nativePair {
					clip["transition_to_next"] = old
					prior["transition_to_next"] = old
				} else if boolValue(firstPresent(mapValue(old)["seamless_continuation"], mapValue(old)["seamlessContinuation"])) {
					cut["seamless_continuation"] = true
				}
			}
			continue
		}
		pos, ok := positions[id]
		if !ok || pos+1 >= len(shots) {
			continue
		}
		incoming := mapValue(shots[pos+1])
		handoff := mapValue(incoming["handoff"])
		if textValue(next["id"]) != textValue(incoming["id"]) {
			continue
		}
		continues := boolValue(incoming["continue_previous"])
		if (continues || boolValue(incoming["match_previous"])) && textValue(valueAtPath(incoming, "continuity_state", "time_jump")) == "" {
			cut["match_color"] = true
		}
		if continues {
			cut["seamless_continuation"] = true
		}
		voiceMode := textValue(valueAtPath(document, "production_plan", "voice_mode"))
		workType, _ := botmodel.NormalizeStoryboardWorkType(textValue(document["work_type"]))
		preservesClipAudio := workType != botmodel.StoryboardWorkTypeMV &&
			(voiceMode == storyboardProductionNative || voiceMode == storyboardProductionOff)
		if !nativePair || !preservesClipAudio ||
			(!continues && !boolValue(incoming["match_previous"])) || textValue(valueAtPath(incoming, "continuity_state", "time_jump")) != "" {
			continue
		}
		cut["carry_room_tone"], cut["match_ambient_level"] = true, true
		if continues || boolValue(handoff["match_action"]) {
			continue
		}
		previous := mapValue(shots[pos])
		if energonservice.StoryboardReactionCut(previous, incoming) {
			delete(cut, "match_ambient_level")
			cut["reaction_cut"] = true
		} else if lead := intValue(handoff["sound_lead_ms"]); lead >= 100 && lead <= 900 && textValue(handoff["sound_cue"]) != "" && len(sliceValue(previous["speech"])) == 0 {
			clearLead := true
			for _, line := range sliceValue(incoming["speech"]) {
				if canvasFloat64Value(mapValue(line)["start_time"])*1000 < float64(lead) {
					clearLead = false
					break
				}
			}
			if clearLead {
				delete(cut, "match_ambient_level")
				cut["sound_lead_ms"] = lead
			}
		}
	}
}

func storyboardNativeClipAudio(clip map[string]any) bool {
	visual := firstPresent(clip["visual_video"], clip["visualVideo"])
	audio := firstPresent(clip["original_audio_source"], clip["originalAudioSource"])
	return canvasFloat64Value(firstPresent(clip["original_volume"], clip["originalVolume"])) > 0 && canvasFloat64Value(clip["duration"]) >= 1 && canvasFloat64Value(firstPresent(clip["source_start"], clip["sourceStart"])) == 0 && !boolValue(firstPresent(clip["adr_align"], clip["adrAlign"])) && len(sliceValue(firstPresent(clip["speech_tracks"], clip["speechTracks"]))) == 0 && canvasVideoCompositionReferencesEqual(visual, audio)
}

func canvasVideoCompositionSourceNodeIDs(node canvasRunNode, canvas map[string]any) []string {
	ids := make([]string, 0)
	for _, raw := range sliceValue(node.VideoComposition["clips"]) {
		clip := mapValue(raw)
		edgeID := firstText(clip["sourceEdgeId"], clip["source_edge_id"])
		sourceID := ""
		for _, rawEdge := range sliceValue(canvas["edges"]) {
			edge := mapValue(rawEdge)
			if edgeID != "" && textValue(edge["id"]) == edgeID && firstText(edge["logical_to"], edge["to"]) == node.ID {
				sourceID = firstText(edge["logical_from"], edge["from"])
				break
			}
		}
		ids = append(ids, sourceID)
	}
	return ids
}

func canvasVideoCompositionItemsByID(value any) map[string]map[string]any {
	result := make(map[string]map[string]any)
	for _, value := range sliceValue(value) {
		item := mapValue(value)
		result[textValue(item["id"])] = item
	}
	return result
}

// 标签和缩略图不改变素材选择；清空、替换或改选媒体才是人工引用编辑。
func canvasVideoCompositionReferencesEqual(left any, right any) bool {
	leftReference := canvasVideoCompositionPromptReference(mapValue(left))
	rightReference := canvasVideoCompositionPromptReference(mapValue(right))
	return leftReference.ReferenceID == rightReference.ReferenceID &&
		leftReference.VersionID == rightReference.VersionID &&
		canvasMediaReferenceSelectionKey(leftReference) == canvasMediaReferenceSelectionKey(rightReference)
}

func canvasVideoCompositionPromptReference(raw map[string]any) canvasPromptReference {
	return canvasPromptReference{
		ReferenceType: canvasReferenceTypeAsset,
		ReferenceID:   uint64Value(firstPresent(raw["asset_id"], raw["assetId"])),
		VersionID:     uint64Value(firstPresent(raw["version_id"], raw["versionId"])),
		Label:         textValue(raw["label"]),
		MediaURL:      firstText(raw["media_url"], raw["mediaUrl"], raw["ref_media_url"], raw["refMediaUrl"]),
		MediaIndex:    int(uint64Value(firstPresent(raw["media_index"], raw["mediaIndex"], raw["ref_media_index"], raw["refMediaIndex"]))),
		MediaItems:    canvasMediaReferenceSelectionItems(firstPresent(raw["media_items"], raw["mediaItems"], raw["ref_media_items"], raw["refMediaItems"])),
	}
}

func canvasStoryboardItemNodeIDs(canvas map[string]any, sourceNodeID string) map[string]string {
	result := map[string]string{}
	for _, value := range sliceValue(canvas["nodes"]) {
		node := mapValue(value)
		metadata := mapValue(firstPresent(node["storyboard_item"], node["storyboardItem"]))
		if firstText(metadata["source_node_id"], metadata["sourceNodeId"]) != sourceNodeID {
			continue
		}
		itemType := firstText(metadata["item_type"], metadata["itemType"])
		itemID := firstText(metadata["item_id"], metadata["itemId"])
		if itemType == "" || itemID == "" {
			continue
		}
		result[itemType+"\x00"+itemID] = textValue(node["id"])
	}
	return result
}

func canvasStoryboardItemAssetReference(
	itemNodeIDs map[string]string,
	itemType string,
	itemID string,
	results []canvasNodeResult,
	canvas map[string]any,
) (canvasPromptReference, bool) {
	nodeID := itemNodeIDs[itemType+"\x00"+itemID]
	if nodeID == "" {
		return canvasPromptReference{}, false
	}
	return canvasNodeCurrentAssetReference(nodeID, results, canvas)
}

func canvasStoryboardSpeechLineAssetReference(
	itemNodeIDs map[string]string,
	lineID string,
	masterID string,
	results []canvasNodeResult,
	canvas map[string]any,
) (canvasPromptReference, bool) {
	if masterID != "" {
		if ref, ok := canvasStoryboardItemAssetReference(itemNodeIDs, "speech", masterID, results, canvas); ok {
			return ref, true
		}
	}
	if ref, ok := canvasStoryboardItemAssetReference(itemNodeIDs, "speech", lineID, results, canvas); ok {
		return ref, true
	}
	for key, nodeID := range itemNodeIDs {
		if !strings.HasPrefix(key, "speech\x00master:") {
			continue
		}
		node := canvasNodeByID(nodeID, canvas)
		metadata := mapValue(firstPresent(node["storyboard_item"], node["storyboardItem"]))
		for _, rawLine := range sliceValue(firstPresent(metadata["master_lines"], metadata["masterLines"])) {
			if firstText(mapValue(rawLine)["line_id"], mapValue(rawLine)["lineId"]) == lineID {
				return canvasNodeCurrentAssetReference(nodeID, results, canvas)
			}
		}
	}
	return canvasPromptReference{}, false
}

func canvasVideoCompositionReference(reference canvasPromptReference) map[string]any {
	result := map[string]any{
		"asset_id":   reference.ReferenceID,
		"version_id": reference.VersionID,
		"label":      reference.Label,
	}
	if reference.MediaURL != "" {
		result["media_url"] = reference.MediaURL
	}
	if reference.MediaIndex > 0 {
		result["media_index"] = reference.MediaIndex
	}
	if len(reference.MediaItems) > 0 {
		result["ref_media_items"] = reference.MediaItems
	}
	return result
}

func resolveCanvasVideoComposition(
	ctx context.Context,
	teamID uint64,
	raw map[string]any,
) (map[string]any, error) {
	if uint64Value(raw["version"]) != canvasVideoCompositionVersion {
		return nil, fmt.Errorf("视频合成清单版本无效")
	}
	rawClips := sliceValue(raw["clips"])
	rawAudioTracks := sliceValue(firstPresent(raw["audio_tracks"], raw["audioTracks"]))
	if len(rawClips) == 0 {
		return nil, fmt.Errorf("视频合成至少需要一个镜头")
	}
	if len(rawClips) > canvasVideoCompositionMaxClips {
		return nil, fmt.Errorf("单次视频合成最多支持 %d 个镜头", canvasVideoCompositionMaxClips)
	}
	for index, value := range rawClips {
		clip := mapValue(value)
		if issues := canvasTextList(firstPresent(clip["blocking_issues"], clip["blockingIssues"])); len(issues) > 0 {
			return nil, fmt.Errorf("第 %d 个镜头尚不能合成: %s", index+1, strings.Join(issues, "；"))
		}
	}
	resolvedReferences, err := assetservice.NewService().RequireCurrentReferences(
		ctx,
		teamID,
		canvasVideoCompositionAssetIDs(rawClips, rawAudioTracks),
	)
	if err != nil {
		return nil, err
	}
	resolver := canvasCompositionReferenceResolver{references: resolvedReferences}
	expandedClips, err := expandCanvasVideoClips(resolver, rawClips)
	if err != nil {
		return nil, err
	}
	if len(expandedClips) > canvasVideoCompositionMaxClips {
		return nil, fmt.Errorf("聚合视频展开后最多支持 %d 个镜头", canvasVideoCompositionMaxClips)
	}

	clips := make([]any, 0, len(expandedClips))
	for index, value := range expandedClips {
		clip, err := resolveCanvasVideoClip(resolver, index, mapValue(value))
		if err != nil {
			return nil, err
		}
		clips = append(clips, clip)
	}
	audioTracks, err := resolveCanvasVideoGlobalAudioTracks(resolver, rawAudioTracks)
	if err != nil {
		return nil, err
	}
	return map[string]any{
		"version":           canvasVideoCompositionVersion,
		"clips":             clips,
		"audio_tracks":      audioTracks,
		"packaging":         raw["packaging"],
		"sfx_cues":          raw["sfx_cues"],
		"broadcast_audio":   raw["broadcast_audio"],
		"preserve_ambience": raw["preserve_ambience"],
		"settings": resolveCanvasVideoCompositionSettings(
			mapValue(raw["settings"]),
		),
	}, nil
}

func expandCanvasVideoClips(
	resolver canvasCompositionReferenceResolver,
	rawClips []any,
) ([]any, error) {
	result := make([]any, 0, len(rawClips))
	for index, value := range rawClips {
		raw := mapValue(value)
		visual := mapValue(firstPresent(raw["visual_video"], raw["visualVideo"]))
		urls, err := resolver.resolveMediaURLsFromTypes(
			visual,
			[]string{botprotocol.MediaTypeVideo},
			fmt.Sprintf("第 %d 个镜头画面", index+1),
		)
		if err != nil {
			return nil, err
		}
		if len(urls) <= 1 || canvasMediaReferenceHasSingleSelection(visual) {
			result = append(result, raw)
			continue
		}

		for mediaIndex, mediaURL := range urls {
			clip := cloneInput(raw)
			clip["visual_video"] = canvasVideoCompositionSelectedReference(
				visual,
				mediaURL,
			)
			if original := mapValue(firstPresent(raw["original_audio_source"], raw["originalAudioSource"])); canvasMediaReferencesSameAsset(visual, original) && !canvasMediaReferenceHasSingleSelection(original) {
				clip["original_audio_source"] = canvasVideoCompositionSelectedReference(
					original,
					mediaURL,
				)
			}
			clip["id"] = fmt.Sprintf("%s-%02d", firstText(raw["id"], fmt.Sprintf("clip-%d", index+1)), mediaIndex+1)
			clip["title"] = fmt.Sprintf("%s %d", firstText(raw["title"], fmt.Sprintf("镜头 %d", index+1)), mediaIndex+1)
			if mediaIndex < len(urls)-1 {
				clip["transition_to_next"] = map[string]any{
					"type":        botprotocol.VideoTransitionNone,
					"duration_ms": 0,
				}
			}
			result = append(result, clip)
		}
	}
	return result, nil
}

func canvasVideoCompositionSelectedReference(
	raw map[string]any,
	mediaURL string,
) map[string]any {
	reference := cloneInput(raw)
	reference["media_url"] = mediaURL
	delete(reference, "media_index")
	delete(reference, "mediaIndex")
	delete(reference, "media_items")
	delete(reference, "mediaItems")
	delete(reference, "ref_media_items")
	delete(reference, "refMediaItems")
	return reference
}

func canvasMediaReferencesSameAsset(left map[string]any, right map[string]any) bool {
	return uint64Value(firstPresent(left["asset_id"], left["assetId"])) > 0 &&
		uint64Value(firstPresent(left["asset_id"], left["assetId"])) ==
			uint64Value(firstPresent(right["asset_id"], right["assetId"])) &&
		uint64Value(firstPresent(left["version_id"], left["versionId"])) ==
			uint64Value(firstPresent(right["version_id"], right["versionId"]))
}

func canvasMediaReferenceHasSingleSelection(raw map[string]any) bool {
	return uint64Value(firstPresent(raw["media_index"], raw["mediaIndex"])) > 0 ||
		firstText(raw["media_url"], raw["mediaUrl"], raw["ref_media_url"], raw["refMediaUrl"]) != ""
}

func canvasVideoCompositionAssetIDs(rawClips []any, rawAudioTracks []any) []uint64 {
	assetIDs := make([]uint64, 0, len(rawClips)*2+len(rawAudioTracks))
	appendReference := func(raw map[string]any) {
		if assetID := uint64Value(firstPresent(raw["asset_id"], raw["assetId"])); assetID > 0 {
			assetIDs = append(assetIDs, assetID)
		}
	}
	for _, value := range rawClips {
		clip := mapValue(value)
		appendReference(mapValue(firstPresent(clip["visual_video"], clip["visualVideo"])))
		appendReference(mapValue(firstPresent(clip["original_audio_source"], clip["originalAudioSource"])))
		for _, track := range sliceValue(firstPresent(clip["speech_tracks"], clip["speechTracks"])) {
			appendReference(mapValue(mapValue(track)["audio"]))
		}
	}
	for _, track := range rawAudioTracks {
		appendReference(mapValue(mapValue(track)["audio"]))
	}
	return assetIDs
}

func canvasVideoCompositionURLs(composition map[string]any) []string {
	result := make([]string, 0, len(sliceValue(composition["clips"])))
	for _, value := range sliceValue(composition["clips"]) {
		if videoURL := textValue(mapValue(value)["visual_video"]); videoURL != "" {
			result = append(result, videoURL)
		}
	}
	return result
}

func resolveCanvasVideoClip(
	resolver canvasCompositionReferenceResolver,
	index int,
	raw map[string]any,
) (map[string]any, error) {
	label := fmt.Sprintf("第 %d 个镜头", index+1)
	visualVideo, err := resolver.resolveMediaURL(
		mapValue(firstPresent(raw["visual_video"], raw["visualVideo"])),
		botprotocol.MediaTypeVideo,
		label+"画面",
	)
	if err != nil {
		return nil, err
	}
	transition, err := resolveCanvasVideoTransition(
		label,
		mapValue(firstPresent(raw["transition_to_next"], raw["transitionToNext"])),
	)
	if err != nil {
		return nil, err
	}

	duration := canvasFloat64Value(raw["duration"])
	clip := map[string]any{
		"id":                     textValue(raw["id"]),
		"title":                  firstText(raw["title"], label),
		"visual_video":           visualVideo,
		"flash_in":               raw["flash_in"],
		"color_grade":            raw["color_grade"],
		"duration":               duration,
		"source_start":           canvasFloat64Value(firstPresent(raw["source_start"], raw["sourceStart"])),
		"original_volume":        boundedCanvasVolume(firstPresent(raw["original_volume"], raw["originalVolume"]), 1),
		"adr_align":              boolValue(firstPresent(raw["adr_align"], raw["adrAlign"])),
		"preserve_native_speech": boolValue(raw["preserve_native_speech"]),
		"speech_tracks":          []any{},
		"subtitle_tracks":        []any{},
		"transition_to_next":     transition,
	}
	if originalRaw := mapValue(firstPresent(raw["original_audio_source"], raw["originalAudioSource"])); len(originalRaw) > 0 {
		originalAudio, originalErr := resolver.resolveMediaURLFromTypes(
			originalRaw,
			[]string{botprotocol.MediaTypeAudio, botprotocol.MediaTypeVideo},
			label+"原声来源",
		)
		if originalErr != nil {
			return nil, originalErr
		}
		clip["original_audio_source"] = originalAudio
	}

	tracks, err := resolveCanvasVideoSpeechTracks(
		resolver,
		label,
		sliceValue(firstPresent(raw["speech_tracks"], raw["speechTracks"])),
	)
	if err != nil {
		return nil, err
	}
	clip["speech_tracks"] = tracks
	subtitleTracks, err := resolveCanvasVideoSubtitleTracks(
		label,
		duration,
		sliceValue(firstPresent(raw["subtitle_tracks"], raw["subtitleTracks"])),
	)
	if err != nil {
		return nil, err
	}
	clip["subtitle_tracks"] = subtitleTracks
	return clip, nil
}

func resolveCanvasVideoSpeechTracks(
	resolver canvasCompositionReferenceResolver,
	clipLabel string,
	rawTracks []any,
) ([]any, error) {
	tracks := make([]any, 0, len(rawTracks))
	usedIDs := map[string]bool{}
	for index, value := range rawTracks {
		raw := mapValue(value)
		trackID := textValue(raw["id"])
		if trackID == "" || usedIDs[trackID] {
			return nil, fmt.Errorf("%s第 %d 条语音标识无效", clipLabel, index+1)
		}
		usedIDs[trackID] = true
		audioURL, err := resolver.resolveMediaURL(
			mapValue(raw["audio"]),
			botprotocol.MediaTypeAudio,
			fmt.Sprintf("%s第 %d 条语音", clipLabel, index+1),
		)
		if err != nil {
			return nil, err
		}
		startTime := canvasFloat64Value(firstPresent(raw["start_time"], raw["startTime"]))
		if startTime < 0 {
			return nil, fmt.Errorf("%s第 %d 条语音开始时间不能小于 0", clipLabel, index+1)
		}
		sourceStart := canvasFloat64Value(firstPresent(raw["source_start"], raw["sourceStart"]))
		if sourceStart < 0 {
			return nil, fmt.Errorf("%s第 %d 条语音源起点不能小于 0", clipLabel, index+1)
		}
		fit, err := resolveCanvasVideoAudioFit(raw["fit"], "trim")
		if err != nil {
			return nil, fmt.Errorf("%s第 %d 条语音%s", clipLabel, index+1, err.Error())
		}
		kind := strings.ToLower(textValue(raw["kind"]))
		if kind != "dialogue" && kind != "narration" {
			return nil, fmt.Errorf("%s第 %d 条语音类型无效", clipLabel, index+1)
		}
		tracks = append(tracks, map[string]any{
			"id":             trackID,
			"audio":          audioURL,
			"start_time":     startTime,
			"source_start":   sourceStart,
			"fit":            fit,
			"kind":           kind,
			"character_id":   textValue(firstPresent(raw["character_id"], raw["characterId"])),
			"text":           textValue(raw["text"]),
			"volume":         boundedCanvasVolume(raw["volume"], 1),
			"pre_normalized": boolValue(firstPresent(raw["pre_normalized"], raw["preNormalized"])),
		})
	}
	return tracks, nil
}

func resolveCanvasVideoGlobalAudioTracks(
	resolver canvasCompositionReferenceResolver,
	rawTracks []any,
) ([]any, error) {
	tracks := make([]any, 0, len(rawTracks))
	usedIDs := map[string]bool{}
	for index, value := range rawTracks {
		raw := mapValue(value)
		label := fmt.Sprintf("第 %d 条全片声音", index+1)
		trackID := textValue(raw["id"])
		if trackID == "" || usedIDs[trackID] {
			return nil, fmt.Errorf("%s标识无效", label)
		}
		usedIDs[trackID] = true
		audioURL, err := resolver.resolveMediaURL(
			mapValue(raw["audio"]),
			botprotocol.MediaTypeAudio,
			label,
		)
		if err != nil {
			return nil, err
		}
		startTime := canvasFloat64Value(firstPresent(raw["start_time"], raw["startTime"]))
		sourceStart := canvasFloat64Value(firstPresent(raw["source_start"], raw["sourceStart"]))
		if startTime < 0 || sourceStart < 0 {
			return nil, fmt.Errorf("%s起点不能小于 0", label)
		}
		kind := strings.ToLower(textValue(raw["kind"]))
		if kind != "music" && kind != "narration" {
			return nil, fmt.Errorf("%s类型无效", label)
		}
		fallbackFit := "strict"
		if kind == "music" {
			fallbackFit = "trim"
		}
		fit, err := resolveCanvasVideoAudioFit(raw["fit"], fallbackFit)
		if err != nil {
			return nil, fmt.Errorf("%s%s", label, err.Error())
		}
		fadeOut := canvasFloat64Value(firstPresent(raw["fade_out"], raw["fadeOut"]))
		if fadeOut < 0 || fadeOut > 10 {
			return nil, fmt.Errorf("%s淡出时长必须在 0 到 10 秒之间", label)
		}
		tracks = append(tracks, map[string]any{
			"id":                    trackID,
			"audio":                 audioURL,
			"start_time":            startTime,
			"source_start":          sourceStart,
			"kind":                  kind,
			"volume":                boundedCanvasVolume(raw["volume"], 1),
			"fit":                   fit,
			"loop":                  kind == "music" && boolValue(raw["loop"]),
			"fade_out":              fadeOut,
			"storyboard_shot_id":    textValue(raw["storyboard_shot_id"]),
			"storyboard_shot_start": canvasFloat64Value(raw["storyboard_shot_start"]),
		})
	}
	return tracks, nil
}

func resolveCanvasVideoAudioFit(value any, fallback string) (string, error) {
	fit := strings.ToLower(textValue(value))
	if fit == "" {
		return fallback, nil
	}
	if fit != "trim" && fit != "strict" {
		return "", fmt.Errorf("超长处理方式无效")
	}
	return fit, nil
}

func resolveCanvasVideoSubtitleTracks(
	clipLabel string,
	clipDuration float64,
	rawTracks []any,
) ([]any, error) {
	tracks := make([]any, 0, len(rawTracks))
	usedIDs := map[string]bool{}
	for index, value := range rawTracks {
		raw := mapValue(value)
		trackID := textValue(raw["id"])
		text := textValue(raw["text"])
		if trackID == "" || usedIDs[trackID] || text == "" {
			return nil, fmt.Errorf("%s第 %d 条字幕轨配置无效", clipLabel, index+1)
		}
		usedIDs[trackID] = true
		startTime := canvasFloat64Value(firstPresent(raw["start_time"], raw["startTime"]))
		endTime := canvasFloat64Value(firstPresent(raw["end_time"], raw["endTime"]))
		speechID := firstText(raw["speech_id"], raw["speechId"])
		if startTime < 0 || startTime >= clipDuration {
			return nil, fmt.Errorf("%s第 %d 条字幕开始时间超出镜头范围", clipLabel, index+1)
		}
		if speechID == "" && (endTime <= startTime || endTime > clipDuration) {
			return nil, fmt.Errorf("%s第 %d 条字幕结束时间超出镜头范围", clipLabel, index+1)
		}
		source := strings.ToLower(textValue(raw["source"]))
		if source != "speech" && source != "caption" {
			return nil, fmt.Errorf("%s第 %d 条字幕来源无效", clipLabel, index+1)
		}
		tracks = append(tracks, map[string]any{
			"id":         trackID,
			"text":       text,
			"start_time": startTime,
			"end_time":   endTime,
			"speech_id":  speechID,
			"source":     source,
		})
	}
	return tracks, nil
}

func resolveCanvasVideoTransition(label string, raw map[string]any) (map[string]any, error) {
	transitionType, ok := botprotocol.NormalizeVideoTransitionType(textValue(raw["type"]))
	if !ok {
		return nil, fmt.Errorf("%s使用了不支持的转场", label)
	}
	durationMS := int(uint64Value(firstPresent(raw["duration_ms"], raw["durationMs"])))
	if transitionType != botprotocol.VideoTransitionNone && (durationMS < 100 || durationMS > 5000) {
		return nil, fmt.Errorf("%s的转场时长必须在 0.1 到 5 秒之间", label)
	}
	transition := map[string]any{"type": transitionType, "duration_ms": durationMS}
	if transitionType == botprotocol.VideoTransitionNone && boolValue(firstPresent(raw["match_color"], raw["matchColor"])) {
		transition["match_color"] = true
	}
	if transitionType == botprotocol.VideoTransitionNone && boolValue(firstPresent(raw["seamless_continuation"], raw["seamlessContinuation"])) {
		transition["seamless_continuation"] = true
	}
	lead := uint64Value(firstPresent(raw["sound_lead_ms"], raw["soundLeadMs"]))
	if transitionType == botprotocol.VideoTransitionNone && lead >= 100 && lead <= 900 {
		transition["sound_lead_ms"] = lead
	}
	if transitionType == botprotocol.VideoTransitionNone && boolValue(firstPresent(raw["carry_room_tone"], raw["carryRoomTone"])) {
		transition["carry_room_tone"] = true
		if boolValue(firstPresent(raw["reaction_cut"], raw["reactionCut"])) {
			transition["reaction_cut"] = true
		}
		if boolValue(firstPresent(raw["match_ambient_level"], raw["matchAmbientLevel"])) {
			transition["match_ambient_level"] = true
		}
	}
	if next := uint64Value(raw["room_tone_from_next_ms"]); transitionType == botprotocol.VideoTransitionNone && lead == 0 && next >= 100 && next <= 900 {
		transition["room_tone_from_next_ms"] = next
	}
	return transition, nil
}

func resolveCanvasVideoCompositionSettings(raw map[string]any) map[string]any {
	return map[string]any{
		"resolution":        firstText(raw["resolution"], "auto"),
		"target_resolution": raw["target_resolution"],
		"quality_preset":    raw["quality_preset"],
		"fps":               firstPresent(raw["fps"], 0),
	}
}

type canvasCompositionReferenceResolver struct {
	references map[uint64]assetservice.CurrentReference
}

func (resolver canvasCompositionReferenceResolver) resolveMediaURL(
	raw map[string]any,
	mediaType string,
	label string,
) (string, error) {
	return resolver.resolveMediaURLFromTypes(raw, []string{mediaType}, label)
}

func (resolver canvasCompositionReferenceResolver) resolveMediaURLFromTypes(
	raw map[string]any,
	mediaTypes []string,
	label string,
) (string, error) {
	values, err := resolver.resolveMediaURLsFromTypes(raw, mediaTypes, label)
	if err != nil {
		return "", err
	}
	return values[0], nil
}

func (resolver canvasCompositionReferenceResolver) resolveMediaURLsFromTypes(
	raw map[string]any,
	mediaTypes []string,
	label string,
) ([]string, error) {
	reference := canvasVideoCompositionPromptReference(raw)
	reference.Label = firstText(reference.Label, label)
	if reference.ReferenceID == 0 || reference.VersionID == 0 {
		return nil, fmt.Errorf("%s缺少有效素材引用", label)
	}
	resolved, ok := resolver.references[reference.ReferenceID]
	if !ok || resolved.Content == nil {
		return nil, fmt.Errorf("%s不可用", label)
	}
	if slicedLineID := firstText(raw["sliced_line_id"], raw["slicedLineId"]); slicedLineID != "" {
		if slicedMap := mapValue(mapValue(resolved.Content)["sliced_lines"]); slicedMap != nil {
			if lineURL := textValue(mapValue(slicedMap[slicedLineID])["url"]); lineURL != "" {
				return []string{lineURL}, nil
			}
		}
	}
	mediaReferences := make([]energoninput.MediaReference, 0)
	seen := map[string]bool{}
	for _, mediaType := range mediaTypes {
		for _, current := range energoninput.MediaReferencesFromContent(
			canvasReferenceTypeAsset,
			reference.ReferenceID,
			mediaType,
			resolved.Content,
			"",
		) {
			if current.Kind != mediaType || seen[current.URL] {
				continue
			}
			seen[current.URL] = true
			mediaReferences = append(mediaReferences, current)
		}
	}
	if len(mediaReferences) == 0 {
		return nil, fmt.Errorf("%s不是可用的%s素材", label, canvasMediaTypeLabels(mediaTypes))
	}
	selection := canvasMediaReferenceSelection(reference)
	selected, err := energoninput.SelectMediaReferences(mediaReferences, selection)
	if err != nil {
		return nil, fmt.Errorf("%s：%w", label, err)
	}
	values := make([]string, 0, len(selected))
	for _, current := range selected {
		values = append(values, current.URL)
	}
	return values, nil
}

func canvasMediaTypeLabels(mediaTypes []string) string {
	labels := make([]string, 0, len(mediaTypes))
	for _, mediaType := range mediaTypes {
		label := botprotocol.MediaOutputLabel(mediaType)
		if label != "" {
			labels = append(labels, label)
		}
	}
	return strings.Join(labels, "或")
}

func boundedCanvasVolume(value any, fallback float64) float64 {
	if value == nil || strings.TrimSpace(fmt.Sprint(value)) == "" {
		return fallback
	}
	volume := canvasFloat64Value(value)
	if volume < 0 || volume > 1 {
		return fallback
	}
	return volume
}

func canvasFloat64Value(value any) float64 {
	switch current := value.(type) {
	case float64:
		return current
	case float32:
		return float64(current)
	case int:
		return float64(current)
	case int64:
		return float64(current)
	case uint64:
		return float64(current)
	default:
		return 0
	}
}

func canvasTextList(value any) []string {
	result := []string{}
	for _, raw := range sliceValue(value) {
		if text := textValue(raw); text != "" {
			result = append(result, text)
		}
	}
	return result
}
