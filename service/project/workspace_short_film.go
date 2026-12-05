package project

import (
	"context"
	"fmt"
	"slices"
	"strconv"

	botmodel "github.com/dever-package/bot/model/energon"
	teammodel "github.com/dever-package/bot/model/team"
	assetservice "github.com/dever-package/bot/service/asset"
	energonservice "github.com/dever-package/bot/service/energon"
	teamservice "github.com/dever-package/bot/service/team"
)

const (
	canvasExecutionScopeShortFilm  = "storyboard_short_film"
	canvasFunctionProduceShortFilm = "produce_short_film"
	canvasShortFilmProductionInput = "_storyboard_short_film_production"
)

// The two stages are ordinary canvas nodes so the worker can resume the transition
// from a saved storyboard or an already submitted production run.
func prepareCanvasShortFilmRun(req CanvasRunRequest) (CanvasRunRequest, error) {
	sourceID := req.StartNodeID
	source := canvasNodeByID(sourceID, req.Canvas)
	workType, err := botmodel.NormalizeStoryboardWorkType(textValue(valueAtPath(source, "composer_draft", "storyboard_work_type")))
	if err != nil {
		return req, err
	}
	outputType := botmodel.NormalizeOutputType(firstText(source["output_type"], valueAtPath(source, "power", "output_type")))
	if outputType != botmodel.OutputTypeStoryboard ||
		(workType != botmodel.StoryboardWorkTypeShort && workType != botmodel.StoryboardWorkTypeNarrative) {
		return req, fmt.Errorf("生成短片需要短片或剧情片类型的分镜节点")
	}
	startID, productionID := "short-film-start:"+sourceID, "short-film-produce:"+sourceID
	if canvasNodeByID(startID, req.Canvas) != nil || canvasNodeByID(productionID, req.Canvas) != nil {
		return req, fmt.Errorf("画布包含已占用的短片制作节点标识")
	}
	canvas := cloneInput(req.Canvas)
	nodes := append([]any(nil), sliceValue(canvas["nodes"])...)
	for index, raw := range nodes {
		if textValue(mapValue(raw)["id"]) == sourceID {
			row := cloneInput(mapValue(raw))
			delete(row, "group_id")
			nodes[index] = row
			break
		}
	}
	nodes = append(nodes,
		map[string]any{"id": startID, "type": "function", "function_option": map[string]any{"key": canvasFunctionStart}},
		map[string]any{"id": productionID, "type": "function", "title": "生成成片", "function_option": map[string]any{"key": canvasFunctionProduceShortFilm}},
	)
	edges := make([]any, 0, len(sliceValue(canvas["edges"]))+2)
	for _, raw := range sliceValue(canvas["edges"]) {
		edge := cloneInput(mapValue(raw))
		edge["execution_mode"] = "manual"
		edges = append(edges, edge)
	}
	canvas["nodes"] = nodes
	canvas["edges"] = append(edges,
		map[string]any{"id": startID, "from": startID, "to": sourceID, "purpose": canvasEdgePurposeDependency},
		map[string]any{"id": productionID, "from": sourceID, "to": productionID, "purpose": canvasEdgePurposeDependency},
	)
	req.StartNodeID, req.DisplayStartNodeID = startID, sourceID
	req.SingleNode, req.TargetNodeIDs = false, nil
	req.Canvas = canvas
	return req, nil
}

func (s WorkspaceService) runCanvasShortFilmProduction(ctx context.Context, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, results []canvasNodeResult) (map[string]any, error) {
	sourceID := req.DisplayStartNodeID
	assetID, versionID := nodeExecutionAssetRefs(lastCanvasNodeResult(results, sourceID))
	asset := s.project.asset.FindProjectAsset(ctx, run.ProjectID, assetID)
	version := s.project.asset.FindVersion(ctx, versionID)
	if asset == nil || version == nil || version.AssetID != asset.ID || asset.VersionID != versionID {
		return nil, fmt.Errorf("短片制作需要本次生成的分镜版本")
	}
	document, ok := storyboardDocument(assetservice.VersionToMap(*version)["content"])
	if !ok || storyboardStatus(document) != storyboardWorkflowConfirm {
		return nil, fmt.Errorf("短片尚未生成可制作的分镜")
	}
	source := cloneInput(canvasNodeByID(sourceID, req.Canvas))
	source["asset"] = s.project.asset.AssetDetailMap(ctx, *asset, version)
	source["result_output"] = document
	source["result_ref"] = map[string]any{"asset_id": assetID, "version_id": versionID}
	canvas, err := canvasShortFilmProduction(source, document, (teamservice.Repo{}).ListPowers(ctx))
	if err != nil {
		return nil, err
	}
	// Retain upstream setting and reference links for the normal production checks.
	nodeIDs := map[string]bool{}
	for _, raw := range sliceValue(canvas["nodes"]) {
		nodeIDs[textValue(mapValue(raw)["id"])] = true
	}
	for _, raw := range sliceValue(req.Canvas["nodes"]) {
		row := mapValue(raw)
		if !nodeIDs[textValue(row["id"])] && firstText(valueAtPath(row, "storyboard_item", "source_node_id")) != sourceID {
			canvas["nodes"] = append(sliceValue(canvas["nodes"]), row)
		}
	}
	canvas["edges"] = req.Canvas["edges"]
	childRequestID := canvasChildRequestID(req.RequestID, node.ID)
	child, err := s.RunCanvas(ctx, CanvasRunRequest{
		ProjectID: run.ProjectID, CanvasID: req.CanvasID, AssetCateID: req.AssetCateID,
		RequestID: childRequestID, StartNodeID: sourceID, ExecutionScope: canvasExecutionScopeStoryboardFrame,
		Canvas: canvas, Input: map[string]any{canvasShortFilmProductionInput: true},
	})
	if err != nil {
		return nil, err
	}
	childID := uint64Value(child["run_id"])
	trackWorkspaceNodeChildRun(ctx, run.ProjectID, run.ID, nodeRunID, node.ID, childID, childRequestID)
	return canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
		"status": teammodel.RunStatusRunning, "child_run_id": childID, "child_request_id": childRequestID,
	}), nil
}

func canvasShortFilmProduction(source, document map[string]any, powers []teamservice.PowerOption) (map[string]any, error) {
	var imagePower, videoPower, speechPower, composePower teamservice.PowerOption
	for _, power := range powers {
		switch botmodel.NormalizeOutputType(power.OutputType) {
		case botmodel.OutputTypeGeneral:
			if power.Kind == "image" && imagePower.ID == 0 {
				imagePower = power
			}
			if power.Kind == "video" && videoPower.ID == 0 {
				videoPower = power
			}
		case botmodel.OutputTypeSpeech:
			if speechPower.ID == 0 {
				speechPower = power
			}
		case botmodel.OutputTypeVideoCompose:
			if composePower.ID == 0 {
				composePower = power
			}
		}
	}
	if imagePower.ID == 0 || videoPower.ID == 0 || composePower.ID == 0 {
		return nil, fmt.Errorf("短片制作需要可用的图片、视频和视频合成能力")
	}

	sourceID := textValue(source["id"])
	nodes := []any{source}
	add := func(power teamservice.PowerOption, itemType, itemID, title string, metadata, draft map[string]any) string {
		id := canvasShortFilmItemID(sourceID, itemType, itemID)
		metadata = cloneInput(metadata)
		metadata["source_node_id"], metadata["item_type"], metadata["item_id"] = sourceID, itemType, itemID
		nodes = append(nodes, map[string]any{
			"id": id, "type": "power", "title": title, "kind": power.Kind, "output_type": power.OutputType,
			"power":           map[string]any{"id": power.ID, "key": power.Key, "kind": power.Kind, "output_type": power.OutputType},
			"storyboard_item": metadata, "composer_draft": draft,
		})
		return id
	}
	aspectRatio := textValue(document["aspect_ratio"])
	imageDraft := map[string]any{"param_values": map[string]any{"aspectRatio": aspectRatio}}
	references := sliceValue(document["references"])
	materialNodes := map[string]string{}
	voices := map[string]string{}
	for _, raw := range sliceValue(document["materials"]) {
		material := mapValue(raw)
		id := textValue(material["id"])
		draft, metadata := cloneInput(imageDraft), map[string]any{}
		attachShortFilmVisualReferences(draft, metadata, references, canvasStringList(material["reference_keys"]), "image", true)
		materialNodes[id] = add(imagePower, textValue(material["type"]), id, textValue(material["name"]), metadata, draft)
		voices[id] = textValue(material["voice"])
	}
	plan := mapValue(document["production_plan"])
	voiceMode := textValue(plan["voice_mode"])
	subtitles := textValue(plan["subtitle_mode"]) == storyboardProductionAuto
	shots := sliceValue(document["shots"])
	clips := make([]any, 0, len(shots))
	audioTracks := []any{}
	var elapsed float64
	var previousShotID, previousEnd, previousImage, previousVideoID string
	for index, raw := range shots {
		shot := mapValue(raw)
		shotID := textValue(shot["id"])
		title := fmt.Sprintf("镜头 %d", index+1)
		framePlan, err := energonservice.PlanStoryboardVideoFrames(document, shotID)
		if err != nil {
			return nil, err
		}
		mode := framePlan.Mode
		continues := boolValue(shot["continue_previous"])
		refs := []any{}
		for _, id := range canvasStringList(shot["material_ids"]) {
			refs = append(refs, materialNodes[id])
		}
		start, shared := previousImage, previousShotID
		if !continues {
			startRefs := refs
			if boolValue(valueAtPath(shot, "handoff", "match_action")) && previousEnd != "" {
				startRefs = append([]any{previousEnd}, refs...)
			}
			draft := cloneInput(imageDraft)
			metadata := canvasShortFilmFrameMetadata(shotID, "start", startRefs)
			attachShortFilmVisualReferences(draft, metadata, references, canvasStringList(shot["reference_keys"]), "image", len(refs) == 0)
			start = add(imagePower, "shot_image", "start:"+shotID, title+" 首帧", metadata, draft)
			shared = ""
		}
		end := ""
		frames := []any{}
		if !continues {
			frames = append(frames, start)
		}
		if mode == botmodel.StoryboardShotImageFirstLast {
			end = add(imagePower, "shot_image", "end:"+shotID, title+" 尾帧",
				canvasShortFilmFrameMetadata(shotID, "end", append([]any{start}, refs...)), imageDraft)
			frames = append(frames, end)
		}
		duration := shot["duration"]
		capture := firstPresent(shot["capture_duration"], duration)
		videoDependencies := []any{}
		if continues {
			videoDependencies = append(videoDependencies, previousVideoID)
		}
		speechTracks, subtitleTracks := []any{}, []any{}
		for _, raw := range sliceValue(shot["speech"]) {
			line := mapValue(raw)
			lineID := textValue(line["id"])
			if voiceMode == storyboardProductionAuto {
				if speechPower.ID == 0 {
					return nil, fmt.Errorf("分镜要求另行配音，请配置语音合成能力")
				}
				voice := firstText(voices[textValue(line["character_id"])], document["narrator_voice"])
				speechNodeID := add(speechPower, "speech", lineID, title+" 配音",
					map[string]any{
						"shot_id":      shotID,
						"start_time":   line["start_time"],
						"speech_kind":  line["kind"],
						"speaker_mode": line["speaker_mode"],
					},
					map[string]any{"param_values": map[string]any{"voice": voice}})
				if line["kind"] == "narration" {
					audioTracks = append(audioTracks, map[string]any{
						"id": lineID, "kind": "narration", "volume": 1, "fit": "strict",
						"start_time": elapsed + canvasFloat64Value(line["start_time"]),
					})
				} else {
					if textValue(line["speaker_mode"]) != "offscreen" {
						videoDependencies = append(videoDependencies, speechNodeID)
					}
					speechTracks = append(speechTracks, map[string]any{
						"id": lineID, "kind": "dialogue", "text": line["text"], "fit": "strict",
						"character_id": line["character_id"], "start_time": line["start_time"],
					})
				}
			}
			if subtitles && boolValue(line["subtitle_enabled"]) {
				subtitleTracks = append(subtitleTracks, map[string]any{
					"id": "speech:" + lineID, "source": "speech", "speech_id": lineID,
					"text": firstText(line["subtitle_text"], line["text"]), "start_time": line["start_time"],
				})
			}
		}
		videoMetadata := map[string]any{
			"shot_id": shotID, "shot_image_mode": mode, "reference_node_ids": frames,
			"shared_start_shot_id": shared, "required_duration_values": []any{capture},
		}
		if len(videoDependencies) > 0 {
			videoMetadata["dependency_node_ids"] = videoDependencies
		}
		videoDraft := map[string]any{"param_values": map[string]any{
			"aspectRatio": aspectRatio, "duration": capture,
		}}
		attachShortFilmVisualReferences(videoDraft, videoMetadata, references, canvasStringList(shot["reference_keys"]), "video", true)
		previousVideoID = add(videoPower, "shot", shotID, title, videoMetadata, videoDraft)
		clip := map[string]any{"id": shotID, "title": title, "duration": duration, "original_volume": 0}
		if voiceMode == storyboardProductionNative {
			clip["original_volume"] = 1
		} else if voiceMode == storyboardProductionAuto {
			clip["original_volume"] = 0.35
		}
		if subtitles {
			for _, raw := range sliceValue(shot["captions"]) {
				caption := cloneInput(mapValue(raw))
				caption["source"] = "caption"
				subtitleTracks = append(subtitleTracks, caption)
			}
		}
		clip["speech_tracks"], clip["subtitle_tracks"] = speechTracks, subtitleTracks
		clips = append(clips, clip)
		elapsed += canvasFloat64Value(duration)
		previousShotID, previousEnd = shotID, end
		previousImage = start
		if end != "" {
			previousImage = end
		}
	}
	for _, raw := range references {
		reference := mapValue(raw)
		if reference["purpose"] == "soundtrack" {
			audioTracks = append(audioTracks, map[string]any{
				"id": "soundtrack", "kind": "music", "volume": 0.35, "fit": "trim", "audio": reference,
			})
		}
	}
	add(composePower, "video_compose", "composition", "视频合成", nil, map[string]any{
		"video_composition": map[string]any{
			"version": canvasVideoCompositionVersion, "clips": clips, "audio_tracks": audioTracks,
			"storyboardBaseline": map[string]any{"clips": clips, "audioTracks": audioTracks},
		},
	})
	return map[string]any{"nodes": nodes}, nil
}

func attachShortFilmVisualReferences(draft, metadata map[string]any, references []any, keys []string, kind string, includeGlobal bool) {
	parts, assetIDs := []any{}, []any{}
	used := map[uint64]bool{}
	for _, raw := range references {
		ref := mapValue(raw)
		assetID := uint64Value(ref["asset_id"])
		if ref["kind"] != kind || used[assetID] {
			continue
		}
		purpose := textValue(ref["purpose"])
		global := purpose == botmodel.StoryboardReferencePurposeVisualStyle || purpose == botmodel.StoryboardReferencePurposeBrandStyle ||
			(kind == "video" && (purpose == botmodel.StoryboardReferencePurposeMotionStyle || purpose == botmodel.StoryboardReferencePurposePerformance))
		if !slices.Contains(keys, textValue(ref["key"])) && !(includeGlobal && global) {
			continue
		}
		used[assetID] = true
		assetIDs = append(assetIDs, assetID)
		parts = append(parts, map[string]any{
			"type": "reference", "ref_type": canvasReferenceTypeAsset, "ref_id": assetID,
			"ref_version_id": ref["version_id"], "ref_label": ref["label"],
		})
	}
	if len(parts) > 0 {
		draft["prompt_content"] = map[string]any{"version": 1, "parts": parts}
		metadata["external_reference_asset_ids"] = assetIDs
	}
}

func canvasShortFilmFrameMetadata(shotID, role string, references []any) map[string]any {
	mode := botmodel.StoryboardShotImageFirstFrame
	if role == "end" {
		mode = botmodel.StoryboardShotImageLastFrame
	}
	return map[string]any{
		"shot_id": shotID, "frame_role": role, "shot_image_mode": mode, "reference_node_ids": references,
		"frame_media_items": []any{map[string]any{"frame_role": role, "media_index": 1}},
	}
}

func canvasShortFilmItemID(sourceID, itemType, itemID string) string {
	// Corresponds to the canvas's stable derived node IDs, so its editor can
	// reconnect the assets produced by the worker.
	key, prefix := sourceID+"\x00"+itemType+"\x00"+itemID, "script-item-"
	if itemType == "video_compose" {
		key, prefix = sourceID, "script-compose-"
	}
	hash := uint32(2166136261)
	for _, char := range key {
		hash = (hash ^ uint32(char)) * 16777619
	}
	return prefix + strconv.FormatUint(uint64(hash), 36)
}
