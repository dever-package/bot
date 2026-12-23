package project

import (
	"context"
	"fmt"
	"hash/fnv"
	"math"
	"reflect"
	"regexp"
	"slices"
	"sort"
	"strconv"
	"strings"

	assetmodel "github.com/dever-package/bot/model/asset"
	botmodel "github.com/dever-package/bot/model/energon"
	teammodel "github.com/dever-package/bot/model/team"
	assetservice "github.com/dever-package/bot/service/asset"
	energonservice "github.com/dever-package/bot/service/energon"
	energoninput "github.com/dever-package/bot/service/energon/input"
	"github.com/dever-package/bot/service/energon/processor"
	teamservice "github.com/dever-package/bot/service/team"
)

const canvasStoryboardProductionPreparedKey = "_production_prepared"

func prepareCanvasStoryboardProductionNode(
	ctx context.Context,
	projectID uint64,
	canvas map[string]any,
	node canvasRunNode,
) (canvasRunNode, error) {
	itemType := canvasStoryboardItemType(node)
	if !canvasStoryboardProductionItemType(itemType) {
		return node, nil
	}
	if prepared := mapValue(node.StoryboardItem[canvasStoryboardProductionPreparedKey]); prepared != nil {
		node.ImageSequenceFixedConstraints = canvasStringList(prepared["image_sequence_fixed_constraints"])
		if len(node.StoryboardVideoPlan.targets) == 0 {
			node.StoryboardVideoPlan.openingUsage = textValue(prepared["video_opening_usage"])
			node.StoryboardVideoPlan.referenceMode = textValue(node.ParamValues["referenceMode"])
			node.StoryboardVideoPlan.imageLimit = int(uint64Value(prepared["video_image_limit"]))
			for _, target := range sliceValue(prepared["video_source_target_ids"]) {
				node.StoryboardVideoPlan.targets = append(node.StoryboardVideoPlan.targets, uint64Value(target))
			}
		}
		return node, nil
	}

	sourceNodeID := canvasStoryboardSourceNodeID(node)
	if sourceNodeID == "" {
		return node, fmt.Errorf("分镜制作节点缺少来源节点")
	}
	document, err := canvasStoryboardProductionDocument(ctx, projectID, sourceNodeID, canvas)
	if err != nil {
		return node, err
	}
	if err := validateCanvasStorySettingReferences(ctx, projectID, node, canvas, nil); err != nil {
		return node, err
	}
	return prepareCanvasStoryboardSourceParams(ctx, node, document)
}

func prepareCanvasStoryboardSourceParams(ctx context.Context, node canvasRunNode, document map[string]any) (canvasRunNode, error) {
	itemType := canvasStoryboardItemType(node)
	if itemType == "speech" {
		prepared, err := prepareCanvasStoryboardProductionNodeFromDocument(node, document)
		if err != nil {
			return node, err
		}
		return prepareCanvasStoryboardSpeechParams(ctx, prepared, document)
	}
	if itemType != "shot" {
		return prepareCanvasStoryboardProductionNodeFromDocument(node, document)
	}
	shotID := firstText(node.StoryboardItem["item_id"], node.StoryboardItem["itemId"])
	frames, err := energonservice.PlanStoryboardVideoFrames(document, shotID)
	if err != nil {
		return node, err
	}
	if len(node.StoryboardVideoPlan.targets) == 0 {
		voiceMode := strings.ToLower(textValue(valueAtPath(document, "production_plan", "voice_mode")))
		needsNativeAudio := voiceMode == storyboardProductionNative && (canvasStoryboardDocumentShotHasVisibleDialogue(document, shotID) || energonservice.StoryboardUsesNativeMusic(document))
		plan, err := planCanvasStoryboardVideoSource(ctx, node, frames, needsNativeAudio)
		if err != nil {
			return node, err
		}
		node.StoryboardVideoPlan = plan
	}
	plan := node.StoryboardVideoPlan
	node.StoryboardItem = cloneInput(node.StoryboardItem)
	node.StoryboardItem["shot_image_mode"] = frames.Mode
	prepared, err := prepareCanvasStoryboardProductionNodeFromDocument(node, document)
	if err != nil {
		return node, err
	}
	if plan.referenceMode == "" {
		delete(prepared.ParamValues, "referenceMode")
	}
	targets := make([]any, len(plan.targets))
	for i, target := range plan.targets {
		targets[i] = target
	}
	snapshot := mapValue(prepared.StoryboardItem[canvasStoryboardProductionPreparedKey])
	for _, raw := range sliceValue(document["shots"]) {
		if shot := mapValue(raw); textValue(shot["id"]) == shotID {
			snapshot["planned_duration"] = shot["duration"]
			snapshot["internal_cut"] = energonservice.StoryboardHasInternalCut(shot)
			snapshot["preserve_native_speech"] = canvasStoryboardShotHasNativeSpeech(document, shot)
			break
		}
	}
	snapshot["video_source_target_ids"] = targets
	snapshot["video_opening_usage"] = plan.openingUsage
	if plan.imageLimit > 0 {
		snapshot["video_image_limit"] = plan.imageLimit
	}
	return prepared, nil
}

// Source failover can use the same frame inputs, not a different dependency graph.
type canvasStoryboardVideoPlan struct {
	requestedMode     string
	selectedSource    bool
	hasExtraImageRefs bool
	hasDialogueAudio  bool
	openingUsage      string
	referenceMode     string
	imageLimit        int
	targets           []uint64
}

func canvasStoryboardNodeHasDialogueAudio(node canvasRunNode) bool {
	return firstText(node.StoryboardItem["speech_line_id"], node.StoryboardItem["speechLineId"]) != "" &&
		firstText(node.StoryboardItem["speech_node_id"], node.StoryboardItem["speechNodeId"]) != ""
}

func canvasStoryboardNodeHasExtraImageRefs(node canvasRunNode) bool {
	for _, value := range sliceValue(firstPresent(
		node.StoryboardItem["external_reference_asset_ids"],
		node.StoryboardItem["externalReferenceAssetIds"],
	)) {
		if uint64Value(value) > 0 {
			return true
		}
	}
	return false
}

func canvasStoryboardVideoFrameMode(node canvasRunNode) string {
	return botmodel.NormalizeStoryboardVideoFrameMode(firstText(node.StoryboardItem["shot_image_mode"], node.StoryboardItem["shotImageMode"]))
}

func (plan *canvasStoryboardVideoPlan) consider(targetID uint64, params []energoninput.PowerParam, mode string, preferFrames bool) error {
	var first, last, transitionFirst, transitionLast, images, hasSelector bool
	var imageLimit int
	for _, param := range params {
		if param.Key == "referenceMode" {
			hasSelector = true
		}
		if !energoninput.MediaParamSupports(param, "image") {
			continue
		}
		frames := param.ActiveWhenKey != "referenceMode" || param.ActiveWhenValue == botmodel.ReferenceModeFrames
		transition := param.ActiveWhenKey == "referenceMode" && param.ActiveWhenValue == botmodel.ReferenceModeTransition
		switch param.Key {
		case canvasMediaUsageFirstFrame:
			first = first || frames
			transitionFirst = transitionFirst || transition
		case canvasMediaUsageLastFrame:
			last = last || frames
			transitionLast = transitionLast || transition
		case canvasMediaUsageReference:
			images = param.ActiveWhenKey != "referenceMode" || param.ActiveWhenValue == botmodel.ReferenceModeReferences
			imageLimit = param.MaxFiles
		}
	}
	openingUsage := canvasMediaUsageFirstFrame
	referenceMode := botmodel.ReferenceModeFrames
	pair := mode == botmodel.StoryboardShotImageFirstLast
	minRequiredImages := 1
	if pair {
		minRequiredImages = 2
	}
	guidedTransition := hasSelector && transitionFirst && transitionLast
	useTransition := plan.requestedMode == botmodel.ReferenceModeTransition || plan.selectedSource && plan.requestedMode == "" && guidedTransition && !images && (!first || pair && !last)
	preferMultiImageRefs := plan.requestedMode == "" && (plan.hasDialogueAudio || !preferFrames && plan.hasExtraImageRefs) && images && (imageLimit == 0 || imageLimit > minRequiredImages)
	selectedImagesOnly := plan.selectedSource && images && !first && !last && plan.requestedMode != botmodel.ReferenceModeFrames
	switch {
	case useTransition && !pair:
		return fmt.Errorf("自然过渡需要首尾两张图；单图续拍请选择首帧模式，或明确选择参考素材引导")
	case plan.requestedMode == botmodel.ReferenceModeTransition && !guidedTransition:
		return fmt.Errorf("自然过渡需要支持该模式的独立首尾图输入")
	case useTransition && pair:
		referenceMode = botmodel.ReferenceModeTransition
	case plan.requestedMode == botmodel.ReferenceModeReferences || selectedImagesOnly || preferMultiImageRefs:
		if !images || pair && imageLimit == 1 {
			return fmt.Errorf("所选来源不能按参考图模式接收本镜规划图片")
		}
		openingUsage = canvasMediaUsageReference
		referenceMode = botmodel.ReferenceModeReferences
	case pair && (!first || !last):
		if plan.requestedMode == botmodel.ReferenceModeFrames {
			return fmt.Errorf("所选来源不能按首尾帧模式接收两张规划图片")
		}
		if !images || imageLimit == 1 {
			return fmt.Errorf("所选来源无法接收本镜的两张规划图片")
		}
		openingUsage = canvasMediaUsageReference
		referenceMode = botmodel.ReferenceModeReferences
	case !first:
		if plan.requestedMode == botmodel.ReferenceModeFrames {
			return fmt.Errorf("所选来源不能按首帧模式接收开场图片")
		}
		if !images {
			return fmt.Errorf("当前视频来源无法接收开场图片，请选择支持首帧或参考图的来源")
		}
		openingUsage = canvasMediaUsageReference
		referenceMode = botmodel.ReferenceModeReferences
	}
	if !hasSelector {
		referenceMode = ""
	}
	if preferFrames && plan.requestedMode == "" && !plan.hasDialogueAudio &&
		plan.openingUsage == canvasMediaUsageReference && openingUsage == canvasMediaUsageFirstFrame {
		plan.targets = nil
		plan.imageLimit = 0
	}
	if len(plan.targets) == 0 {
		plan.openingUsage = openingUsage
		plan.referenceMode = referenceMode
		if openingUsage == canvasMediaUsageReference {
			plan.imageLimit = imageLimit
		}
	}
	if plan.openingUsage == openingUsage && plan.referenceMode == referenceMode {
		plan.targets = append(plan.targets, targetID)
		if openingUsage == canvasMediaUsageReference && imageLimit > 0 && (plan.imageLimit == 0 || imageLimit < plan.imageLimit) {
			plan.imageLimit = imageLimit
		}
	}
	return nil
}

// Continuations depend on the preceding video, never on its planned end image.
func canvasStoryboardContinuationSource(node canvasRunNode, nodesByID map[string]canvasRunNode) (string, error) {
	shotID := firstText(node.StoryboardItem["shared_start_shot_id"], node.StoryboardItem["sharedStartShotId"])
	if (canvasStoryboardItemType(node) != "shot" && canvasStoryboardItemType(node) != "shot_image") || shotID == "" {
		return "", nil
	}
	for _, id := range canvasStringList(firstPresent(node.StoryboardItem["dependency_node_ids"], node.StoryboardItem["dependencyNodeIds"])) {
		source := nodesByID[id]
		if canvasStoryboardItemType(source) == "shot" && firstText(source.StoryboardItem["item_id"], source.StoryboardItem["itemId"], source.StoryboardItem["shot_id"], source.StoryboardItem["shotId"]) == shotID {
			return id, nil
		}
	}
	return "", fmt.Errorf("续拍镜头缺少上一段视频依赖，请刷新分镜派生节点")
}

func prepareCanvasStoryboardContinuation(ctx context.Context, projectID uint64, req CanvasRunRequest, node canvasRunNode, results []canvasNodeResult, references []energoninput.MediaReference) ([]energoninput.MediaReference, map[string]any, error) {
	if firstText(node.StoryboardItem["shared_start_shot_id"], node.StoryboardItem["sharedStartShotId"]) == "" {
		return references, nil, nil
	}
	nodes, _, err := parseCanvasRunGraph(req.Canvas)
	if err != nil {
		return nil, nil, err
	}
	nodesByID := canvasRunNodeMap(nodes)
	parentID, err := canvasStoryboardContinuationSource(node, nodesByID)
	if err != nil || parentID == "" {
		return references, nil, err
	}
	reference, ok := canvasNodeCurrentAssetReference(parentID, results, req.Canvas)
	if !ok {
		return nil, nil, fmt.Errorf("上一段视频尚未生成，不能开始续拍")
	}
	resolved, content, err := resolveCanvasReference(ctx, projectID, reference)
	if err != nil {
		return nil, nil, err
	}
	if uint64Value(resolved["version_id"]) != reference.VersionID {
		return nil, nil, fmt.Errorf("上一段视频版本已变化，请使用最新结果重新续拍")
	}
	urls := canvasMediaURLs(content, "video")
	if len(urls) != 1 {
		return nil, nil, fmt.Errorf("续拍需要上一段的单个视频结果")
	}
	parent := nodesByID[parentID]
	snapshot := mapValue(parent.StoryboardItem[canvasStoryboardProductionPreparedKey])
	duration := canvasFloat64Value(snapshot["planned_duration"])
	preserveSpeech, hasSpeechPlan := snapshot["preserve_native_speech"].(bool)
	if duration == 0 || !hasSpeechPlan {
		source := canvasNodeByID(canvasStoryboardSourceNodeID(parent), req.Canvas)
		doc, _ := storyboardDocument(firstPresent(valueAtPath(source, "asset", "version", "content"), source["result_output"], source["resultOutput"], valueAtPath(source, "result", "output"), valueAtPath(source, "result_ref", "output")))
		for _, raw := range sliceValue(doc["shots"]) {
			if shot := mapValue(raw); textValue(shot["id"]) == firstText(node.StoryboardItem["shared_start_shot_id"], node.StoryboardItem["sharedStartShotId"]) {
				if duration == 0 {
					duration = canvasFloat64Value(shot["duration"])
				}
				preserveSpeech = canvasStoryboardShotHasNativeSpeech(doc, shot)
				break
			}
		}
	}
	frameURL, err := processor.ExtractStoryboardVideoLastFrame(ctx, urls[0], canvasChildRequestID(req.RequestID, node.ID), duration, preserveSpeech)
	if err != nil {
		return nil, nil, err
	}
	frame := energoninput.MediaReference{
		ReferenceType: canvasReferenceTypeAsset, ReferenceID: reference.ReferenceID, MediaIndex: 1,
		Label: "上一段视频实际末帧", Kind: "image", URL: frameURL,
		Usage: canvasMediaUsageFirstFrame, StrictUsage: true, Required: true,
	}
	if canvasStoryboardItemType(node) == "shot_image" {
		frame.Usage = canvasMediaUsageReference
		references = slices.DeleteFunc(slices.Clone(references), func(r energoninput.MediaReference) bool {
			return r.ReferenceID == reference.ReferenceID && r.Kind == "video"
		})
	}
	provenance := map[string]any{
		"node_id": parentID, "asset_id": reference.ReferenceID, "version_id": reference.VersionID,
		"video_url": urls[0], "frame_url": frameURL,
	}
	if canvasStoryboardItemType(node) == "shot_image" {
		cameraAnchorShotID := firstText(node.StoryboardItem["camera_anchor_shot_id"], node.StoryboardItem["cameraAnchorShotId"])
		if cameraAnchorShotID != "" {
			anchorIdx := canvasStoryboardCameraAnchorRefIndex(cameraAnchorShotID, nodesByID, results, req.Canvas, references)
			anchorRef, hasVideoAnchor, anchorErr := extractCanvasStoryboardCameraAnchorLastFrame(ctx, projectID, req, node, cameraAnchorShotID, nodesByID, results)
			if anchorErr != nil {
				return nil, nil, anchorErr
			}
			if !hasVideoAnchor && anchorIdx >= 0 {
				anchorRef = references[anchorIdx]
				anchorRef.Label = "同机位基准画面"
				hasVideoAnchor = true
			}
			if hasVideoAnchor {
				reordered := make([]energoninput.MediaReference, 0, len(references)+2)
				reordered = append(reordered, anchorRef, frame)
				for idx, ref := range references {
					if idx != anchorIdx {
						reordered = append(reordered, ref)
					}
				}
				provenance["camera_anchor_shot_id"] = cameraAnchorShotID
				provenance["camera_anchor_frame_url"] = anchorRef.URL
				return reordered, provenance, nil
			}
		}
	}
	return append([]energoninput.MediaReference{frame}, references...), provenance, nil
}

// extractCanvasStoryboardCameraAnchorLastFrame extracts the actual last frame of the
// most recent video shot sharing the same camera_setup_id. Using that shot's real video
// end frame (instead of its outdated start frame before its action took place) locks the
// camera angle and room geometry while keeping characters at their latest positions and
// avoiding resurrecting props that were already handed over.
func extractCanvasStoryboardCameraAnchorLastFrame(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	node canvasRunNode,
	cameraAnchorShotID string,
	nodesByID map[string]canvasRunNode,
	results []canvasNodeResult,
) (energoninput.MediaReference, bool, error) {
	sourceNodeID := canvasStoryboardSourceNodeID(node)
	var anchorNodeID string
	for nodeID, candidate := range nodesByID {
		if canvasStoryboardItemType(candidate) != "shot" {
			continue
		}
		if sourceNodeID != "" && canvasStoryboardSourceNodeID(candidate) != sourceNodeID {
			continue
		}
		if firstText(candidate.StoryboardItem["item_id"], candidate.StoryboardItem["itemId"], candidate.StoryboardItem["shot_id"], candidate.StoryboardItem["shotId"]) == cameraAnchorShotID {
			anchorNodeID = nodeID
			break
		}
	}
	if anchorNodeID == "" {
		return energoninput.MediaReference{}, false, nil
	}
	reference, ok := canvasNodeCurrentAssetReference(anchorNodeID, results, req.Canvas)
	if !ok {
		return energoninput.MediaReference{}, false, nil
	}
	_, content, err := resolveCanvasReference(ctx, projectID, reference)
	if err != nil {
		return energoninput.MediaReference{}, false, err
	}
	urls := canvasMediaURLs(content, "video")
	if len(urls) != 1 {
		return energoninput.MediaReference{}, false, nil
	}
	anchorNode := nodesByID[anchorNodeID]
	snapshot := mapValue(anchorNode.StoryboardItem[canvasStoryboardProductionPreparedKey])
	duration := canvasFloat64Value(snapshot["planned_duration"])
	preserveSpeech, hasSpeechPlan := snapshot["preserve_native_speech"].(bool)
	if duration == 0 || !hasSpeechPlan {
		source := canvasNodeByID(canvasStoryboardSourceNodeID(anchorNode), req.Canvas)
		doc, _ := storyboardDocument(firstPresent(valueAtPath(source, "asset", "version", "content"), source["result_output"], source["resultOutput"], valueAtPath(source, "result", "output"), valueAtPath(source, "result_ref", "output")))
		for _, raw := range sliceValue(doc["shots"]) {
			if shot := mapValue(raw); textValue(shot["id"]) == cameraAnchorShotID {
				if duration == 0 {
					duration = canvasFloat64Value(shot["duration"])
				}
				preserveSpeech = canvasStoryboardShotHasNativeSpeech(doc, shot)
				break
			}
		}
	}
	frameURL, err := processor.ExtractStoryboardVideoLastFrame(ctx, urls[0], canvasChildRequestID(req.RequestID, node.ID+"-cam-anchor"), duration, preserveSpeech)
	if err != nil {
		return energoninput.MediaReference{}, false, err
	}
	return energoninput.MediaReference{
		ReferenceType: canvasReferenceTypeAsset, ReferenceID: reference.ReferenceID, MediaIndex: 1,
		Label: "同机位最近真实画面", Kind: "image", URL: frameURL,
		Usage: canvasMediaUsageReference, StrictUsage: true, Required: true,
	}, true, nil
}

func canvasStoryboardCameraAnchorRefIndex(
	cameraAnchorShotID string,
	nodesByID map[string]canvasRunNode,
	results []canvasNodeResult,
	canvas map[string]any,
	references []energoninput.MediaReference,
) int {
	for nodeID, candidate := range nodesByID {
		if canvasStoryboardItemType(candidate) != "shot_image" {
			continue
		}
		role := firstText(candidate.StoryboardItem["frame_role"], candidate.StoryboardItem["frameRole"])
		if role == "end" {
			continue
		}
		if firstText(candidate.StoryboardItem["shot_id"], candidate.StoryboardItem["shotId"]) != cameraAnchorShotID {
			continue
		}
		ref, ok := canvasNodeCurrentAssetReference(nodeID, results, canvas)
		if !ok {
			continue
		}
		for idx, item := range references {
			if item.Kind == "image" && item.ReferenceID == ref.ReferenceID {
				return idx
			}
		}
	}
	return -1
}

func canvasStoryboardShotHasNativeSpeech(document, shot map[string]any) bool {
	if textValue(valueAtPath(document, "production_plan", "voice_mode")) != storyboardProductionNative {
		return false
	}
	for _, line := range sliceValue(shot["speech"]) {
		if textValue(mapValue(line)["text"]) != "" {
			return true
		}
	}
	return false
}

func canvasStoryboardDocumentShotHasVisibleDialogue(document map[string]any, shotID string) bool {
	for _, rawShot := range sliceValue(document["shots"]) {
		shot := mapValue(rawShot)
		if textValue(shot["id"]) != shotID {
			continue
		}
		for _, rawLine := range sliceValue(shot["speech"]) {
			line := mapValue(rawLine)
			if textValue(line["kind"]) == "dialogue" &&
				textValue(line["speaker_mode"]) != "offscreen" &&
				strings.TrimSpace(textValue(line["text"])) != "" {
				return true
			}
		}
	}
	return false
}

type storyboardVideoSourceCandidate struct {
	source energoninput.PowerSource
	params []energoninput.PowerParam
}

func (candidate storyboardVideoSourceCandidate) audioPriority(plan canvasStoryboardVideoPlan, hasNativeDialogue bool) (int, bool) {
	if plan.selectedSource {
		return 0, true
	}
	mode := candidate.source.EffectiveVideoAudioMode(candidate.params)
	if hasNativeDialogue && (mode != botmodel.VideoAudioModeNative || slices.ContainsFunc(candidate.params, func(param energoninput.PowerParam) bool {
		return param.Key == "h3SoundMode"
	})) {
		return 0, false
	}
	if plan.hasDialogueAudio && mode == botmodel.VideoAudioModeExternalTTS {
		if candidate.source.VideoAudioMode != "" {
			return 2, true
		}
		return 1, true
	}
	return 0, true
}

func (plan canvasStoryboardVideoPlan) withCompatibleSources(candidates []storyboardVideoSourceCandidate, frames energonservice.StoryboardVideoFramePlan, hasNativeDialogue bool) (canvasStoryboardVideoPlan, error) {
	candidates = slices.Clone(candidates)
	if !plan.selectedSource && plan.hasDialogueAudio {
		sort.SliceStable(candidates, func(i, j int) bool {
			a, _ := candidates[i].audioPriority(plan, hasNativeDialogue)
			b, _ := candidates[j].audioPriority(plan, hasNativeDialogue)
			return a > b
		})
	}
	var sourceErr error
	for _, candidate := range candidates {
		if _, ok := candidate.audioPriority(plan, hasNativeDialogue); !ok {
			continue
		}
		if err := plan.consider(candidate.source.TargetID, candidate.params, frames.Mode, frames.Continuous || frames.Connection == "cut"); err != nil {
			sourceErr = err
		}
	}
	return plan, sourceErr
}

func planCanvasStoryboardVideoSource(ctx context.Context, node canvasRunNode, frames energonservice.StoryboardVideoFramePlan, hasNativeDialogue bool) (canvasStoryboardVideoPlan, error) {
	ctx = energonservice.WithPowerRequestCache(ctx)
	power, ok := (teamservice.Repo{}).FindPowerOption(ctx, node.PowerID, node.PowerKey)
	if !ok {
		return canvasStoryboardVideoPlan{}, fmt.Errorf("生成能力不存在")
	}
	gateway := energonservice.NewGatewayService()
	sources, err := gateway.CompatiblePowerSourcesForOptions(ctx, power.Key, node.SourceRequirements)
	if err != nil {
		return canvasStoryboardVideoPlan{}, err
	}
	plan := canvasStoryboardVideoPlan{
		requestedMode:     textValue(node.ParamValues["referenceMode"]),
		selectedSource:    node.SelectedTarget != 0,
		hasExtraImageRefs: canvasStoryboardNodeHasExtraImageRefs(node),
		hasDialogueAudio:  canvasStoryboardNodeHasDialogueAudio(node),
	}
	candidates := make([]storyboardVideoSourceCandidate, 0, len(sources))
	for _, source := range sources {
		if node.SelectedTarget != 0 && source.TargetID != node.SelectedTarget {
			continue
		}
		form, err := gateway.PowerTargetParamConfig(ctx, power.Key, source.TargetID)
		if err != nil {
			return plan, err
		}
		candidates = append(candidates, storyboardVideoSourceCandidate{source, form.Params})
	}
	plan, sourceErr := plan.withCompatibleSources(candidates, frames, hasNativeDialogue)
	if len(plan.targets) > 0 {
		return plan, nil
	}
	if sourceErr != nil {
		return plan, sourceErr
	}
	if durations := node.SourceRequirements[botmodel.ParamDurationKey]; len(durations) > 0 {
		return plan, fmt.Errorf("没有同时支持 %s 秒的可用视频来源", strings.Join(durations, "、"))
	}
	return plan, fmt.Errorf("没有可用的视频来源")
}

// Read the same duration mappings that source selection uses. Before a new
// storyboard has video nodes, use the configured first usable video source.
func applyCanvasStoryboardVideoDurationOptions(ctx context.Context, input map[string]any, board canvasRunNode, canvas map[string]any) error {
	delete(input, "storyboard_video_audio_mode")
	delete(input, botmodel.StoryboardDurationOptionsInputKey)
	delete(input, botmodel.StoryboardVideoReferenceModeKey)
	if botmodel.NormalizeOutputType(board.OutputType) != botmodel.OutputTypeStoryboard {
		return nil
	}
	var key string
	var target uint64
	var requestedMode string
	repo := teamservice.Repo{}
	for _, raw := range sliceValue(canvas["nodes"]) {
		row := mapValue(raw)
		item := mapValue(row["storyboard_item"])
		if textValue(item["source_node_id"]) != board.ID || textValue(item["item_type"]) != "shot" {
			continue
		}
		option := mapValue(row["power"])
		power, ok := repo.FindPowerOption(ctx, uint64Value(option["id"]), textValue(option["key"]))
		if !ok {
			continue
		}
		key = power.Key
		target = uint64Value(valueAtPath(row, "composer_draft", "selected_target_id"))
		requestedMode = textValue(valueAtPath(row, "composer_draft", "param_values", "referenceMode"))
		if target != 0 {
			break
		}
	}
	if key == "" {
		for _, power := range repo.ListPowers(ctx) {
			if power.Kind == "video" && botmodel.NormalizeOutputType(power.OutputType) == botmodel.OutputTypeGeneral {
				key = power.Key
				break
			}
		}
	}
	if key == "" {
		return nil
	}
	ctx = energonservice.WithPowerRequestCache(ctx)
	gateway := energonservice.NewGatewayService()
	form, err := gateway.PowerParamConfig(ctx, key, target)
	if err != nil {
		return err
	}
	base := canvasStoryboardVideoPlan{selectedSource: target != 0, requestedMode: requestedMode}
	optionsByTarget := map[uint64][]string{}
	audioByTarget := map[uint64]string{}
	var candidates []storyboardVideoSourceCandidate
	for _, source := range form.Sources {
		if target != 0 && source.TargetID != target {
			continue
		}
		targetForm, err := gateway.PowerTargetParamConfig(ctx, key, source.TargetID)
		if err != nil {
			return err
		}
		var options []string
		for _, value := range source.SupportedOptions[botmodel.ParamDurationKey] {
			if seconds, err := strconv.Atoi(value); err == nil && seconds >= board.StoryboardMinShotDuration {
				options = append(options, value)
			}
		}
		if len(options) > 0 {
			optionsByTarget[source.TargetID] = options
			audioByTarget[source.TargetID] = source.EffectiveVideoAudioMode(targetForm.Params)
			candidates = append(candidates, storyboardVideoSourceCandidate{source, targetForm.Params})
		}
	}
	frames := energonservice.StoryboardVideoFramePlan{Mode: botmodel.StoryboardShotImageFirstFrame, Continuous: board.StoryboardWorkType == botmodel.StoryboardWorkTypeShort}
	voice := energonservice.StoryboardPreferredVoiceMode(input)
	if voice == "" && !botmodel.StoryboardUsesAudioFirst(board.StoryboardWorkType) {
		initial, _ := base.withCompatibleSources(candidates, frames, false)
		if len(initial.targets) != 0 {
			switch audioByTarget[initial.targets[0]] {
			case botmodel.VideoAudioModeNative:
				voice = botmodel.StoryboardVoiceModeNative
			case botmodel.VideoAudioModeExternalTTS, botmodel.VideoAudioModeSilent:
				voice = botmodel.StoryboardVoiceModeDialogue
			}
		}
	}
	base.hasDialogueAudio = voice == botmodel.StoryboardVoiceModeDialogue
	plan, _ := base.withCompatibleSources(candidates, frames, voice == botmodel.StoryboardVoiceModeNative)
	if len(plan.targets) > 0 {
		input[botmodel.StoryboardDurationOptionsInputKey] = optionsByTarget[plan.targets[0]]
		if board.StoryboardWorkType != botmodel.StoryboardWorkTypeMV {
			input["storyboard_video_audio_mode"] = audioByTarget[plan.targets[0]]
		}
	} else if len(candidates) > 0 && voice == botmodel.StoryboardVoiceModeNative && board.StoryboardWorkType != botmodel.StoryboardWorkTypeMV {
		return fmt.Errorf("没有同时支持分镜首帧和视频原声的来源，请调整视频来源或配音方式")
	}
	return nil
}

func prepareCanvasStoryboardVideoReferences(node canvasRunNode, references []energoninput.MediaReference) ([]energoninput.MediaReference, error) {
	if canvasStoryboardItemType(node) != "shot" {
		return references, nil
	}
	openingIndex, closingIndex, first, last := 0, 0, 0, 0
	for index, reference := range references {
		if reference.Kind != "image" {
			continue
		}
		switch reference.Usage {
		case canvasMediaUsageFirstFrame:
			openingIndex = index
			first++
		case canvasMediaUsageLastFrame:
			closingIndex = index
			last++
		}
	}
	if canvasStoryboardVideoFrameMode(node) == botmodel.StoryboardShotImageFirstLast {
		if first != 1 || last != 1 {
			return nil, fmt.Errorf("镜头视频需要各一张首图和尾图，请先生成镜头参考图")
		}
	} else if first != 1 || last != 0 {
		return nil, fmt.Errorf("此镜头只需要一张开场图，不使用尾图")
	}
	if node.StoryboardVideoPlan.openingUsage != canvasMediaUsageReference {
		filtered := make([]energoninput.MediaReference, 0, len(references))
		for _, reference := range references {
			if reference.Kind == "image" &&
				reference.Usage != canvasMediaUsageFirstFrame &&
				reference.Usage != canvasMediaUsageLastFrame {
				continue
			}
			filtered = append(filtered, reference)
		}
		return filtered, nil
	}
	opening := references[openingIndex]
	opening.Usage = canvasMediaUsageReference
	ordered := make([]energoninput.MediaReference, 0, len(references))
	seenImageURLs := map[string]bool{}
	ordered = append(ordered, opening)
	if url := strings.TrimSpace(opening.URL); url != "" {
		seenImageURLs[url] = true
	}
	imageCount := 1
	if last == 1 {
		closing := references[closingIndex]
		closing.Usage = canvasMediaUsageReference
		ordered = append(ordered, closing)
		if url := strings.TrimSpace(closing.URL); url != "" {
			seenImageURLs[url] = true
		}
		imageCount++
	}
	imageLimit := node.StoryboardVideoPlan.imageLimit
	for index, reference := range references {
		if index == openingIndex || (last == 1 && index == closingIndex) {
			continue
		}
		if reference.Kind != "image" {
			ordered = append(ordered, reference)
			continue
		}
		if imageLimit > 0 && imageCount >= imageLimit {
			continue
		}
		if url := strings.TrimSpace(reference.URL); url != "" {
			if seenImageURLs[url] {
				continue
			}
			seenImageURLs[url] = true
		}
		reference.Usage = canvasMediaUsageReference
		ordered = append(ordered, reference)
		imageCount++
	}
	return ordered, nil
}

func canvasStoryboardProductionItemType(itemType string) bool {
	switch itemType {
	case "character", "scene", "prop", "shot_image", "shot", "speech":
		return true
	default:
		return false
	}
}

func canvasStoryboardProductionDocument(
	ctx context.Context,
	projectID uint64,
	sourceNodeID string,
	canvas map[string]any,
) (map[string]any, error) {
	source := canvasNodeByID(sourceNodeID, canvas)
	if source == nil {
		return nil, fmt.Errorf("分镜来源节点不存在")
	}
	if canvasStorySettingGroup(sourceNodeID, canvas) != nil {
		return canvasStorySettingProductionDocument(ctx, projectID, source, canvas)
	}
	document, ok := storyboardDocument(firstPresent(
		valueAtPath(source, "asset", "version", "content"),
		firstPresent(source["result_output"], source["resultOutput"]),
		valueAtPath(source, "result", "output"),
		valueAtPath(source, "result_ref", "output"),
	))
	if !ok {
		return nil, fmt.Errorf("分镜来源内容无效，请刷新画布后重试")
	}
	if storyboardStatus(document) != storyboardWorkflowConfirm {
		return nil, fmt.Errorf("分镜脚本尚未确认")
	}
	assetRef := mapValue(source["asset"])
	resultRef := mapValue(firstPresent(source["result_ref"], source["resultRef"]))
	assetID := firstUint64(uint64Value(assetRef["id"]), uint64Value(resultRef["asset_id"]), uint64Value(resultRef["assetId"]))
	assets := assetservice.NewService()
	asset := assets.FindProjectAsset(ctx, projectID, assetID)
	if asset == nil || asset.Status != assetmodel.StatusCurrent || asset.VersionID == 0 {
		return nil, fmt.Errorf("分镜资产不存在，请刷新画布后重试")
	}
	requestedVersionID := firstUint64(
		uint64Value(resultRef["version_id"]),
		uint64Value(resultRef["versionId"]),
		uint64Value(assetRef["version_id"]),
		uint64Value(valueAtPath(assetRef, "version", "id")),
	)
	if requestedVersionID > 0 && requestedVersionID != asset.VersionID {
		return nil, fmt.Errorf("分镜脚本已更新，请刷新画布后重试")
	}
	version := assets.FindVersion(ctx, asset.VersionID)
	if version == nil || version.AssetID != asset.ID {
		return nil, fmt.Errorf("分镜当前版本不存在，请刷新画布后重试")
	}
	current, ok := storyboardDocument(assetservice.VersionToMap(*version)["content"])
	if !ok || storyboardStatus(current) != storyboardWorkflowConfirm || !reflect.DeepEqual(document, current) {
		return nil, fmt.Errorf("分镜脚本已更新，请刷新画布后重试")
	}
	if err := validateCanvasStoryboardSettings(ctx, projectID, sourceNodeID, document, canvas); err != nil {
		return nil, err
	}
	return document, nil
}

type StoryboardVideoPromptPreviewRequest struct {
	AssetID        uint64
	VersionID      uint64
	ShotID         string
	PromptOverride string
	PowerID        uint64
	PowerKey       string
	SourceTargetID uint64
	Params         map[string]any
}

// PreviewStoryboardVideoPrompt runs the same prompt projection as production,
// including the selected source's attachment roles, without creating a run or invoking a model.
func (s Service) PreviewStoryboardVideoPrompt(ctx context.Context, projectID uint64, req StoryboardVideoPromptPreviewRequest) (map[string]any, error) {
	data, err := s.AssetVersionDetail(ctx, projectID, req.AssetID, req.VersionID)
	if err != nil {
		return nil, err
	}
	document, ok := storyboardDocument(mapValue(data["version"])["content"])
	if !ok {
		return nil, fmt.Errorf("分镜脚本版本不存在")
	}
	node := canvasRunNode{
		PowerID: req.PowerID, PowerKey: req.PowerKey, SelectedTarget: req.SourceTargetID, ParamValues: req.Params,
		StoryboardPromptOverride: req.PromptOverride,
		StoryboardItem: map[string]any{
			"item_type": "shot",
			"item_id":   req.ShotID,
		},
	}
	if node.PowerID != 0 || node.PowerKey != "" {
		for _, raw := range sliceValue(document["shots"]) {
			shot := mapValue(raw)
			if textValue(shot["id"]) == req.ShotID {
				node.StoryboardItem["required_duration_values"] = []any{firstPresent(shot["capture_duration"], shot["duration"])}
				break
			}
		}
		node.SourceRequirements, err = canvasStoryboardSourceRequirements(node.StoryboardItem)
		if err == nil {
			node, err = prepareCanvasStoryboardSourceParams(ctx, node, document)
		}
	} else {
		node, err = prepareCanvasStoryboardProductionNodeFromDocument(node, document)
	}
	if err != nil {
		return nil, err
	}
	return map[string]any{"prompt": node.ComposerPrompt}, nil
}

func prepareCanvasStoryboardProductionNodeFromDocument(
	node canvasRunNode,
	document map[string]any,
) (canvasRunNode, error) {
	node.StoryboardItem = cloneInput(node.StoryboardItem)
	node.StoryboardWorkType = textValue(document["work_type"])
	node.StoryboardItem["work_type"] = node.StoryboardWorkType
	itemType := canvasStoryboardItemType(node)
	generatedPrompt := strings.TrimSpace(firstText(
		node.StoryboardItem["generated_prompt"],
		node.StoryboardItem["generatedPrompt"],
	))
	editablePrompt := canvasStoryboardEditablePrompt(node, generatedPrompt)
	itemID := firstText(node.StoryboardItem["item_id"], node.StoryboardItem["itemId"])
	if itemType == "shot_image" {
		itemID = firstText(node.StoryboardItem["shot_id"], node.StoryboardItem["shotId"])
	}
	if itemType == "shot_image" {
		role := firstText(node.StoryboardItem["frame_role"], node.StoryboardItem["frameRole"])
		if role != "end" {
			shot := canvasVideoCompositionItemsByID(document["shots"])[itemID]
			ref, err := canvasStoryboardBoundFirstFrame(document, shot)
			if err != nil {
				return node, err
			}
			if ref != nil {
				node.StoryboardItem["bound_first_frame"] = ref
				return node, nil
			}
		}
		frames, err := energonservice.PlanStoryboardVideoFrames(document, itemID)
		if err != nil {
			return node, err
		}
		if (frames.Connection == "cut" && role == "start") || (frames.Connection == "continue" && role == "end") {
			node.StoryboardItem["shared_start_shot_id"] = frames.PreviousID
		}
		if frames.Connection == "cut" && role == "start" && frames.CameraAnchorShotID != "" {
			node.StoryboardItem["camera_anchor_shot_id"] = frames.CameraAnchorShotID
		}
	}

	mode := firstText(node.StoryboardItem["shot_image_mode"], node.StoryboardItem["shotImageMode"])
	referenceMode := node.StoryboardVideoPlan.referenceMode
	if node.StoryboardVideoPlan.openingUsage == canvasMediaUsageReference {
		referenceMode = botmodel.ReferenceModeReferences
	}
	projection, err := energonservice.BuildStoryboardProductionPrompt(
		document,
		energonservice.StoryboardProductionPromptRequest{
			ItemType:       itemType,
			ItemID:         itemID,
			ShotImageMode:  mode,
			ReferenceMode:  referenceMode,
			FrameRole:      firstText(node.StoryboardItem["frame_role"], node.StoryboardItem["frameRole"]),
			EditablePrompt: editablePrompt,
			NativeAudio:    textValue(valueAtPath(document, "production_plan", "voice_mode")) == botmodel.StoryboardVoiceModeNative && textValue(document["work_type"]) != botmodel.StoryboardWorkTypeMV,
			PreviousSceneFrame: itemType == "shot_image" && firstText(
				node.StoryboardItem["continuity_anchor"],
				node.StoryboardItem["continuityAnchor"],
			) != "",
		},
	)
	if err != nil {
		return node, err
	}

	node.ComposerPrompt = projection.Prompt
	node.ImageSequenceFixedConstraints = append([]string(nil), projection.ImageSequenceFixedConstraints...)

	params := cloneInput(node.ParamValues)
	params["prompt"] = projection.Prompt
	if projection.AspectRatio != "" {
		params["aspectRatio"] = projection.AspectRatio
	}
	if projection.Duration > 0 {
		params["duration"] = projection.Duration
	}
	if itemType == "shot" {
		if projection.ReferenceMode == "" {
			delete(params, "referenceMode")
		} else {
			params["referenceMode"] = projection.ReferenceMode
		}
	}
	node.ParamValues = params

	if itemType == "shot_image" && projection.StartFramePrompt != "" && projection.EndFramePrompt != "" {
		node.StoryboardItem = withCanvasStoryboardFramePrompts(
			node.StoryboardItem,
			projection.StartFramePrompt,
			projection.EndFramePrompt,
		)
	}
	// 预检画布会再次解析，恢复和单独执行也必须保留同一份内部投影。
	constraints := make([]any, len(node.ImageSequenceFixedConstraints))
	for index, constraint := range node.ImageSequenceFixedConstraints {
		constraints[index] = constraint
	}
	node.StoryboardItem[canvasStoryboardProductionPreparedKey] = map[string]any{
		"image_sequence_fixed_constraints": constraints,
	}
	if textValue(document["type"]) == botmodel.OutputTypeSetting {
		definition, err := canvasStorySettingDefinition(document, node.StoryboardItem)
		if err != nil {
			return node, err
		}
		mapValue(node.StoryboardItem[canvasStoryboardProductionPreparedKey])["story_setting"] = definition
	}
	return node, nil
}

// Bind only an image from the board's asset references. Resolve project access again when executing.
func canvasStoryboardBoundFirstFrame(document, shot map[string]any) (map[string]any, error) {
	key := firstText(shot["first_frame"], shot["reference_image"])
	if key == "" && textValue(shot["keyframe_mode"]) != "ref_image" {
		return nil, nil
	}
	keys := canvasStringList(shot["reference_keys"])
	if key != "" {
		keys = []string{key}
	}
	for _, k := range keys {
		for _, raw := range sliceValue(document["references"]) {
			r := mapValue(raw)
			if textValue(r["key"]) == k && textValue(r["kind"]) == "image" && uint64Value(r["asset_id"]) > 0 {
				return r, nil
			}
		}
	}
	return nil, fmt.Errorf("镜头 %s 的首帧未绑定有效图片资产", textValue(shot["id"]))
}
func canvasStoryboardEditablePrompt(node canvasRunNode, generatedPrompt string) string {
	switch canvasStoryboardItemType(node) {
	case "shot", "shot_image":
		return strings.TrimSpace(node.StoryboardPromptOverride)
	}
	prompt := strings.TrimSpace(node.ComposerPrompt)
	if prompt == generatedPrompt {
		return ""
	}
	if uint64Value(node.PromptContent["version"]) != 1 {
		return prompt
	}
	// 引用标签由共享编辑器自动插入，不代表用户改写了画面要求。
	var rendered, plain strings.Builder
	for _, raw := range sliceValue(node.PromptContent["parts"]) {
		part := mapValue(raw)
		switch textValue(part["type"]) {
		case "text":
			text, _ := part["text"].(string)
			rendered.WriteString(text)
			plain.WriteString(text)
		case "reference":
			label := textValue(part["label"])
			if !strings.HasPrefix(label, "@") {
				rendered.WriteString("@")
			}
			rendered.WriteString(label)
		}
	}
	if prompt == strings.TrimSpace(rendered.String()) && strings.TrimSpace(plain.String()) == generatedPrompt {
		return ""
	}
	return prompt
}

// postprocessCanvasStoryboardMasterSpeech globally loudness-normalizes and Whisper-slices
// a completed per-character or narration master speech node into individual line WAVs,
// uploading each slice so downstream audio-driven video targets and ADR composition
// consume stable CDN URLs and accurate durations.
func postprocessCanvasStoryboardMasterSpeech(
	ctx context.Context,
	req CanvasRunRequest,
	node canvasRunNode,
	result map[string]any,
) (map[string]any, error) {
	if canvasStoryboardItemType(node) != "speech" || len(result) == 0 {
		return result, nil
	}
	if len(mapValue(mapValue(result["output"])["sliced_lines"])) > 0 {
		return result, nil
	}
	rawLines := sliceValue(firstPresent(node.StoryboardItem["master_lines"], node.StoryboardItem["masterLines"]))
	if len(rawLines) == 0 {
		return result, nil
	}
	lines := make([]processor.SpeakerMasterLine, 0, len(rawLines))
	for _, raw := range rawLines {
		row := mapValue(raw)
		lineID := firstText(row["line_id"], row["lineId"])
		text := textValue(row["text"])
		if lineID == "" || text == "" {
			continue
		}
		lines = append(lines, processor.SpeakerMasterLine{
			LineID: lineID,
			ShotID: firstText(row["shot_id"], row["shotId"]),
			Text:   text,
		})
	}
	if len(lines) == 0 {
		return result, nil
	}
	audioURLs := canvasMediaURLs(result["output"], "audio")
	if len(audioURLs) == 0 {
		return result, nil
	}
	sliced, err := processor.SliceAndUploadSpeakerMaster(
		ctx,
		audioURLs[0],
		lines,
		canvasChildRequestID(req.RequestID, node.ID),
	)
	if err != nil {
		return result, err
	}
	if len(sliced) == 0 {
		return result, nil
	}
	slicedMap := make(map[string]any, len(sliced))
	for lineID, entry := range sliced {
		slicedMap[lineID] = map[string]any{
			"line_id":  entry.LineID,
			"shot_id":  entry.ShotID,
			"url":      entry.URL,
			"duration": entry.Duration,
		}
	}
	next := cloneInput(result)
	output := cloneInput(mapValue(next["output"]))
	if output == nil {
		output = map[string]any{}
	}
	output["sliced_lines"] = slicedMap
	next["output"] = output
	return next, nil
}

// applyCanvasStoryboardDialogueVoiceReference defaults dialogue speech masters to
// `情绪参考` (IndexTTS 2.5 with fixed character voice + HDemucs original acting vocal)
// and binds the active spoken window from the speaker's completed shot video onto
// ComfyUI DeverVoiceReference (`505.file`) when running a single-request node.
func applyCanvasStoryboardDialogueVoiceReference(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	node canvasRunNode,
	results []canvasNodeResult,
	params map[string]any,
	mediaReferences []energoninput.MediaReference,
) ([]energoninput.MediaReference, error) {
	if canvasStoryboardItemType(node) != "speech" {
		return mediaReferences, nil
	}
	if strings.EqualFold(firstText(node.StoryboardItem["speech_kind"], node.StoryboardItem["speechKind"]), "narration") {
		return mediaReferences, nil
	}

	rawInst := strings.TrimSpace(textValue(params["instructions"]))
	firstLine, rest, _ := strings.Cut(rawInst, "\n")
	firstLine = strings.TrimSpace(firstLine)
	rest = strings.TrimSpace(rest)
	if firstLine != "情绪参考" {
		detail := rest
		if firstLine != "" && firstLine != "自然口语" && firstLine != "平稳阅读" && firstLine != "知识讲解" && firstLine != "专业主持" {
			detail = rawInst
		}
		params["instructions"] = strings.TrimSpace("情绪参考\n" + detail)
	}

	// Per-line emotion reference execution handles each shot's own acting video individually.
	if shouldRunCanvasStoryboardPerLineEmotionSpeech(node, params) {
		return mediaReferences, nil
	}

	// Respect an explicit user-uploaded voice reference audio.
	if strings.TrimSpace(textValue(params["audio"])) != "" {
		return mediaReferences, nil
	}
	for _, ref := range mediaReferences {
		if strings.EqualFold(strings.TrimSpace(ref.Kind), "audio") && strings.TrimSpace(ref.URL) != "" {
			return mediaReferences, nil
		}
	}

	shotNodeByShotID := canvasStoryboardShotNodeMap(req.Canvas, canvasStoryboardSourceNodeID(node))
	var candidateShotNodeIDs []string
	for _, rawLine := range sliceValue(firstPresent(node.StoryboardItem["master_lines"], node.StoryboardItem["masterLines"])) {
		line := mapValue(rawLine)
		if strings.EqualFold(firstText(line["speaker_mode"], line["speakerMode"]), "offscreen") {
			continue
		}
		shotID := firstText(line["shot_id"], line["shotId"])
		if nid := shotNodeByShotID[shotID]; nid != "" && !slices.Contains(candidateShotNodeIDs, nid) {
			candidateShotNodeIDs = append(candidateShotNodeIDs, nid)
		}
	}
	for _, depID := range canvasStringList(firstPresent(node.StoryboardItem["dependency_node_ids"], node.StoryboardItem["dependencyNodeIds"])) {
		if depID != "" && !slices.Contains(candidateShotNodeIDs, depID) {
			candidateShotNodeIDs = append(candidateShotNodeIDs, depID)
		}
	}

	refVideoURL := ""
	for _, shotNodeID := range candidateShotNodeIDs {
		if url := resolveCanvasShotNodeVideoURL(ctx, projectID, req.Canvas, results, shotNodeID); url != "" {
			refVideoURL = url
			break
		}
	}
	if refVideoURL == "" {
		return mediaReferences, nil
	}
	audioParamKey := resolveCanvasTTSAudioParamKey(ctx, node)
	if audioParamKey == "" {
		return mediaReferences, nil
	}
	cleanRefURL, extractErr := processor.ExtractAndUploadSpeechReference(ctx, refVideoURL, node.ID)
	if extractErr != nil || strings.TrimSpace(cleanRefURL) == "" {
		cleanRefURL = refVideoURL
	}
	params[audioParamKey] = cleanRefURL
	return mediaReferences, nil
}

func canvasStoryboardShotNodeMap(canvas map[string]any, sourceNodeID string) map[string]string {
	shotNodeByShotID := map[string]string{}
	for _, raw := range sliceValue(canvas["nodes"]) {
		row := mapValue(raw)
		item := mapValue(row["storyboard_item"])
		if textValue(item["item_type"]) != "shot" {
			continue
		}
		if sourceNodeID != "" && firstText(item["source_node_id"], item["sourceNodeId"]) != sourceNodeID {
			continue
		}
		shotID := firstText(item["shot_id"], item["shotId"], item["item_id"], item["itemId"])
		nodeID := textValue(row["id"])
		if shotID != "" && nodeID != "" {
			shotNodeByShotID[shotID] = nodeID
		}
	}
	return shotNodeByShotID
}

func resolveCanvasShotNodeVideoURL(ctx context.Context, projectID uint64, canvas map[string]any, results []canvasNodeResult, shotNodeID string) string {
	if shotNodeID == "" {
		return ""
	}
	if last := lastCanvasNodeResult(results, shotNodeID); last != nil {
		if urls := canvasMediaURLs(mapValue(last["output"]), "video"); len(urls) > 0 && urls[0] != "" {
			return urls[0]
		}
	}
	if ref, ok := canvasNodeCurrentAssetReference(shotNodeID, results, canvas); ok {
		if _, content, err := resolveCanvasReference(ctx, projectID, ref); err == nil {
			if urls := canvasMediaURLs(mapValue(content), "video"); len(urls) > 0 && urls[0] != "" {
				return urls[0]
			}
		}
	}
	return ""
}

func resolveCanvasTTSAudioParamKey(ctx context.Context, node canvasRunNode) string {
	ctx = energonservice.WithPowerRequestCache(ctx)
	power, ok := (teamservice.Repo{}).FindPowerOption(ctx, node.PowerID, node.PowerKey)
	if !ok {
		return ""
	}
	gateway := energonservice.NewGatewayService()
	targetID := node.SelectedTarget
	if targetID == 0 {
		if sources, err := gateway.CompatiblePowerSourcesForOptions(ctx, power.Key, node.SourceRequirements); err == nil && len(sources) > 0 {
			targetID = sources[0].TargetID
		}
	}
	if targetID == 0 {
		return ""
	}
	form, err := gateway.PowerTargetParamConfig(ctx, power.Key, targetID)
	if err != nil {
		return ""
	}
	for _, param := range form.Params {
		if param.Key == "audio" || energoninput.MediaParamSupports(param, "audio") {
			return param.Key
		}
	}
	return ""
}

func shouldRunCanvasStoryboardPerLineEmotionSpeech(node canvasRunNode, params map[string]any) bool {
	if canvasStoryboardItemType(node) != "speech" {
		return false
	}
	if strings.EqualFold(firstText(node.StoryboardItem["speech_kind"], node.StoryboardItem["speechKind"]), "narration") {
		return false
	}
	rawLines := sliceValue(firstPresent(node.StoryboardItem["master_lines"], node.StoryboardItem["masterLines"]))
	if len(rawLines) == 0 {
		return false
	}
	firstLine, _, _ := strings.Cut(strings.TrimSpace(textValue(params["instructions"])), "\n")
	return strings.TrimSpace(firstLine) == "情绪参考"
}

// runCanvasStoryboardEmotionDialogueSpeech generates each dialogue line of a character
// individually with IndexTTS 2.5, keeping the character's fixed voice timbre constant
// while binding each line to its own shot's acting vocal emotion.
func (s WorkspaceService) runCanvasStoryboardEmotionDialogueSpeech(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	run *teammodel.Run,
	node canvasRunNode,
	nodeRunID uint64,
	results []canvasNodeResult,
	input map[string]any,
	params map[string]any,
	mediaReferences []energoninput.MediaReference,
) (map[string]any, error) {
	rawLines := sliceValue(firstPresent(node.StoryboardItem["master_lines"], node.StoryboardItem["masterLines"]))
	shotNodeByShotID := canvasStoryboardShotNodeMap(req.Canvas, canvasStoryboardSourceNodeID(node))
	audioParamKey := resolveCanvasTTSAudioParamKey(ctx, node)
	explicitAudio := strings.TrimSpace(textValue(params["audio"])) != ""
	for _, ref := range mediaReferences {
		if strings.EqualFold(strings.TrimSpace(ref.Kind), "audio") && strings.TrimSpace(ref.URL) != "" {
			explicitAudio = true
			break
		}
	}

	requestID := canvasChildRequestID(req.RequestID, node.ID)
	var generated []struct {
		LineID   string
		ShotID   string
		AudioURL string
	}
	var lastResult map[string]any

	for idx, raw := range rawLines {
		if workspaceRunCanceled(ctx, run.ID) {
			return lastResult, nil
		}
		row := mapValue(raw)
		lineID := firstText(row["line_id"], row["lineId"])
		shotID := firstText(row["shot_id"], row["shotId"])
		text := strings.TrimSpace(textValue(row["text"]))
		speakerMode := firstText(row["speaker_mode"], row["speakerMode"])
		if lineID == "" || text == "" {
			continue
		}

		lineParams := cloneInput(params)
		lineInput := cloneInput(input)
		lineParams["prompt"] = text
		lineInput["prompt"] = text
		if !explicitAudio && audioParamKey != "" && !strings.EqualFold(speakerMode, "offscreen") {
			shotVideoURL := resolveCanvasShotNodeVideoURL(ctx, projectID, req.Canvas, results, shotNodeByShotID[shotID])
			if shotVideoURL != "" {
				cleanRefURL, extractErr := processor.ExtractAndUploadSpeechReference(ctx, shotVideoURL, fmt.Sprintf("%s_%s", node.ID, lineID))
				if extractErr != nil || strings.TrimSpace(cleanRefURL) == "" {
					cleanRefURL = shotVideoURL
				}
				lineParams[audioParamKey] = cleanRefURL
			}
		}

		childRequestID := canvasChildRequestID(requestID, fmt.Sprintf("line-%02d-%s", idx+1, lineID))
		current, err := s.runCanvasPowerRequest(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			childRequestID,
			lineInput,
			lineParams,
			mediaReferences,
			nil,
		)
		lastResult = current
		if err != nil {
			return current, fmt.Errorf("第 %d 句情绪参考配音失败: %w", idx+1, err)
		}
		if workspaceRunCanceled(ctx, run.ID) {
			return current, nil
		}
		urls := canvasMediaURLs(mapValue(current["output"]), "audio")
		if len(urls) == 0 || strings.TrimSpace(urls[0]) == "" {
			return current, fmt.Errorf("第 %d 句情绪参考配音未返回音频", idx+1)
		}
		generated = append(generated, struct {
			LineID   string
			ShotID   string
			AudioURL string
		}{LineID: lineID, ShotID: shotID, AudioURL: urls[0]})
	}

	if len(generated) == 0 {
		return lastResult, fmt.Errorf("情绪参考配音未生成任何有效对白")
	}
	masterURL, uploaded, err := processor.NormalizeAndUploadDialogueLines(ctx, generated, requestID)
	if err != nil {
		return lastResult, err
	}
	slicedMap := make(map[string]any, len(uploaded))
	for lineID, entry := range uploaded {
		slicedMap[lineID] = map[string]any{
			"line_id":  entry.LineID,
			"shot_id":  entry.ShotID,
			"url":      entry.URL,
			"duration": entry.Duration,
		}
	}
	next := cloneInput(lastResult)
	if next == nil {
		next = map[string]any{"status": teammodel.RunStatusSuccess}
	}
	output := cloneInput(mapValue(next["output"]))
	if output == nil {
		output = map[string]any{}
	}
	if masterURL != "" {
		output["audios"] = []string{masterURL}
	}
	output["sliced_lines"] = slicedMap
	next["output"] = output
	return next, nil
}

// applyCanvasStoryboardDialogueAudioInput resolves the sliced dialogue WAV from the
// speaking character's master speech node, attaches it to audio-capable video targets
// (e.g., Muse Video `audio` input), and dynamically adjusts capture duration to
// ceil(tts_duration)+2 clamped to the target's supported duration range.
func applyCanvasStoryboardDialogueAudioInput(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	node canvasRunNode,
	results []canvasNodeResult,
	input map[string]any,
	params map[string]any,
	mediaReferences []energoninput.MediaReference,
) ([]energoninput.MediaReference, error) {
	if canvasStoryboardItemType(node) != "shot" {
		return mediaReferences, nil
	}
	lineID := firstText(node.StoryboardItem["speech_line_id"], node.StoryboardItem["speechLineId"])
	speechNodeID := firstText(node.StoryboardItem["speech_node_id"], node.StoryboardItem["speechNodeId"])
	if lineID == "" || speechNodeID == "" {
		return mediaReferences, nil
	}
	var speechOutput map[string]any
	if last := lastCanvasNodeResult(results, speechNodeID); last != nil {
		speechOutput = mapValue(last["output"])
	}
	if speechOutput == nil {
		if ref, ok := canvasNodeCurrentAssetReference(speechNodeID, results, req.Canvas); ok {
			if _, content, err := resolveCanvasReference(ctx, projectID, ref); err == nil {
				speechOutput = mapValue(content)
			}
		}
	}
	if speechOutput == nil {
		return mediaReferences, nil
	}
	var audioURL string
	var lineDur float64
	if sliced := mapValue(mapValue(speechOutput["sliced_lines"])[lineID]); sliced != nil {
		audioURL = textValue(sliced["url"])
		lineDur = canvasFloat64Value(sliced["duration"])
	}
	if audioURL == "" {
		if urls := canvasMediaURLs(speechOutput, "audio"); len(urls) > 0 {
			audioURL = urls[0]
		}
	}
	if audioURL == "" {
		return mediaReferences, nil
	}

	// Check whether the selected/planned video target accepts an audio input and read
	// its supported duration options so we never send unsupported fields or durations.
	ctx = energonservice.WithPowerRequestCache(ctx)
	power, ok := (teamservice.Repo{}).FindPowerOption(ctx, node.PowerID, node.PowerKey)
	if !ok {
		return mediaReferences, nil
	}
	gateway := energonservice.NewGatewayService()
	targetID := node.SelectedTarget
	if targetID == 0 && len(node.StoryboardVideoPlan.targets) > 0 {
		targetID = node.StoryboardVideoPlan.targets[0]
	}
	if targetID == 0 {
		return mediaReferences, nil
	}
	form, err := gateway.PowerTargetParamConfig(ctx, power.Key, targetID)
	if err != nil {
		return mediaReferences, nil
	}
	for _, source := range form.Sources {
		if source.TargetID == targetID && source.VideoAudioMode == botmodel.VideoAudioModeSilent {
			return mediaReferences, nil
		}
	}
	audioParamKey := ""
	soundtrackParamKey := ""
	hasH3SoundMode := false
	var supportedDurations []int
	for _, param := range form.Params {
		if param.Key == "h3SoundMode" {
			hasH3SoundMode = true
		}
		if param.Key == "soundtrackAudio" && energoninput.MediaParamSupports(param, "audio") {
			soundtrackParamKey = param.Key
		} else if audioParamKey == "" && energoninput.MediaParamSupports(param, "audio") {
			audioParamKey = param.Key
		}
		if param.Key == botmodel.ParamDurationKey {
			for _, opt := range param.Options {
				rawVal := strings.TrimSuffix(strings.TrimSpace(opt.Value), "秒")
				if sec, convErr := strconv.Atoi(rawVal); convErr == nil && sec > 0 {
					supportedDurations = append(supportedDurations, sec)
				}
			}
		}
	}
	targetAudioKey := audioParamKey
	if hasH3SoundMode && soundtrackParamKey != "" {
		// When an H3 workflow target is explicitly chosen for dialogue, bind the sliced
		// speech WAV to its locked soundtrack input so it preserves the exact dialogue track.
		params["h3SoundMode"] = "固定音轨"
		targetAudioKey = soundtrackParamKey
	}
	if targetAudioKey != "" {
		params[targetAudioKey] = audioURL
		mediaReferences = append(mediaReferences, energoninput.MediaReference{
			ReferenceType: canvasReferenceTypeAsset,
			Label:         "角色对白母带切片",
			Kind:          "audio",
			URL:           audioURL,
			Usage:         targetAudioKey,
			StrictUsage:   true,
			Required:      false,
		})
	}
	if lineDur > 0 {
		const maxDialogueVideoDuration = 10
		safeDur := int(math.Ceil(lineDur)) + 2
		if safeDur < 4 {
			safeDur = 4
		}
		if safeDur > maxDialogueVideoDuration {
			safeDur = maxDialogueVideoDuration
		}
		if len(supportedDurations) > 0 {
			sort.Ints(supportedDurations)
			capped := make([]int, 0, len(supportedDurations))
			for _, sec := range supportedDurations {
				if sec <= maxDialogueVideoDuration {
					capped = append(capped, sec)
				}
			}
			pool := capped
			if len(pool) == 0 {
				pool = supportedDurations
			}
			chosen := pool[len(pool)-1]
			for _, sec := range pool {
				if sec >= safeDur {
					chosen = sec
					break
				}
			}
			safeDur = chosen
		}
		oldDur := intValue(params[botmodel.ParamDurationKey])
		params[botmodel.ParamDurationKey] = safeDur
		if oldDur != safeDur {
			if p := textValue(params["prompt"]); p != "" {
				params["prompt"] = syncCanvasShotPromptDuration(p, oldDur, safeDur)
			}
			if p := textValue(input["prompt"]); p != "" {
				input["prompt"] = syncCanvasShotPromptDuration(p, oldDur, safeDur)
			}
		}
	}
	return mediaReferences, nil
}

var canvasShotPromptDurationPat = regexp.MustCompile(`时长：\s*(\d+)\s*秒`)

func syncCanvasShotPromptDuration(prompt string, oldDur, newDur int) string {
	if prompt == "" || newDur <= 0 {
		return prompt
	}
	if oldDur <= 0 {
		if m := canvasShotPromptDurationPat.FindStringSubmatch(prompt); len(m) == 2 {
			oldDur, _ = strconv.Atoi(m[1])
		}
	}
	updated := canvasShotPromptDurationPat.ReplaceAllString(prompt, fmt.Sprintf("时长：%d 秒", newDur))
	if oldDur > 0 && newDur != oldDur {
		updated = strings.ReplaceAll(
			updated,
			fmt.Sprintf("本段仅推进至第 %d 秒接点状态", oldDur),
			fmt.Sprintf("本段推进至第 %d 秒接点状态", newDur),
		)
		updated = strings.ReplaceAll(
			updated,
			fmt.Sprintf("–%d 秒：", oldDur),
			fmt.Sprintf("–%d 秒：", newDur),
		)
	}
	return updated
}

// prepareCanvasStoryboardSpeechParams resolves descriptive storyboard voice notes
// (e.g. "26岁女性，普通话，直爽轻快。") onto a concrete option supported by the active
// TTS target (setting voice, voiceGender, and instructions when applicable).
func prepareCanvasStoryboardSpeechParams(ctx context.Context, node canvasRunNode, document map[string]any) (canvasRunNode, error) {
	ctx = energonservice.WithPowerRequestCache(ctx)
	power, ok := (teamservice.Repo{}).FindPowerOption(ctx, node.PowerID, node.PowerKey)
	if !ok {
		return node, nil
	}
	gateway := energonservice.NewGatewayService()
	sources, err := gateway.CompatiblePowerSourcesForOptions(ctx, power.Key, node.SourceRequirements)
	if err != nil || len(sources) == 0 {
		return node, nil
	}
	targetID := node.SelectedTarget
	if targetID == 0 {
		targetID = sources[0].TargetID
	}
	form, err := gateway.PowerTargetParamConfig(ctx, power.Key, targetID)
	if err != nil {
		return node, nil
	}
	var voiceParam, genderParam, instructionsParam *energoninput.PowerParam
	for idx := range form.Params {
		param := &form.Params[idx]
		switch param.Key {
		case "voice":
			voiceParam = param
		case "voiceGender":
			genderParam = param
		case "instructions":
			instructionsParam = param
		}
	}
	if voiceParam == nil || len(voiceParam.Options) == 0 {
		return node, nil
	}
	params := cloneInput(node.ParamValues)
	rawVoice := strings.TrimSpace(textValue(params["voice"]))
	itemID := firstText(node.StoryboardItem["item_id"], node.StoryboardItem["itemId"])
	fallbackDesc := canvasStoryboardSpeechCharacterContext(document, itemID, rawVoice)
	chosen, exact := selectCanvasStoryboardVoiceOption(voiceParam.Options, rawVoice, fallbackDesc, itemID)
	if chosen.Value != "" {
		params["voice"] = chosen.Value
		if genderParam != nil && strings.TrimSpace(chosen.Group) != "" {
			params["voiceGender"] = strings.TrimSpace(chosen.Group)
		}
		if instructionsParam != nil && !exact && rawVoice != "" && strings.TrimSpace(textValue(params["instructions"])) == "" {
			params["instructions"] = "自然、清晰地说话；" + rawVoice
		}
	}
	node.ParamValues = params
	return node, nil
}

func canvasStoryboardSpeechCharacterContext(document map[string]any, itemID string, rawVoice string) string {
	var parts []string
	if rawVoice != "" {
		parts = append(parts, rawVoice)
	}
	if charID, ok := strings.CutPrefix(strings.TrimSpace(itemID), "master:char:"); ok && charID != "" {
		for _, raw := range sliceValue(document["materials"]) {
			mat := mapValue(raw)
			if textValue(mat["id"]) == charID {
				if p := strings.TrimSpace(textValue(mat["prompt"])); p != "" {
					parts = append(parts, p)
				}
				if v := strings.TrimSpace(textValue(mat["voice"])); v != "" && v != rawVoice {
					parts = append(parts, v)
				}
				break
			}
		}
	}
	if strings.HasPrefix(strings.TrimSpace(itemID), "master:narration") {
		if nv := strings.TrimSpace(textValue(document["narrator_voice"])); nv != "" && nv != rawVoice {
			parts = append(parts, nv)
		}
		parts = append(parts, "旁白 解说")
	}
	return strings.Join(parts, " ")
}

func selectCanvasStoryboardVoiceOption(options []energoninput.PowerParamOption, rawVoice string, contextDesc string, seedKey string) (energoninput.PowerParamOption, bool) {
	if len(options) == 0 {
		return energoninput.PowerParamOption{}, false
	}
	trimmed := strings.TrimSpace(rawVoice)
	if trimmed != "" {
		for _, opt := range options {
			if strings.EqualFold(trimmed, strings.TrimSpace(opt.Value)) ||
				strings.EqualFold(trimmed, strings.TrimSpace(opt.NativeValue)) ||
				strings.EqualFold(trimmed, strings.TrimSpace(opt.Name)) {
				return opt, true
			}
		}
	}

	desc := strings.TrimSpace(contextDesc)
	if desc == "" {
		desc = trimmed
	}
	gender := ""
	maleScore := countAnySubstrings(desc, "男声", "男性", "男", "青年", "少年", "大叔", "男友", "爷爷", "先生", "硬朗", "厚重")
	femaleScore := countAnySubstrings(desc, "女声", "女性", "女", "少女", "姐姐", "御姐", "甜妹", "女孩", "妈妈", "奶奶", "女士", "清丽")
	if maleScore > femaleScore {
		gender = "男声"
	} else if femaleScore > maleScore {
		gender = "女声"
	}

	candidates := make([]energoninput.PowerParamOption, 0, len(options))
	if gender != "" {
		for _, opt := range options {
			if strings.TrimSpace(opt.Group) == gender {
				candidates = append(candidates, opt)
			}
		}
	}
	if len(candidates) == 0 {
		candidates = options
	}

	// Score candidates by semantic tone traits + direct character overlap with option label.
	toneGroups := [][]string{
		{"直爽", "爽朗", "轻快", "明亮", "清丽", "活泼", "元气", "开朗", "阳光", "清亮"},
		{"温柔", "亲切", "温暖", "柔和", "圆润", "甜", "甜妹", "治愈"},
		{"沉稳", "克制", "冷静", "低沉", "磁性", "成熟", "理性", "醇厚", "厚重", "硬朗", "大叔", "书卷"},
		{"旁白", "解说", "讲解", "纪录片", "主播", "播报", "电台", "讲述", "干练", "知性", "清冷"},
		{"少年", "少女", "青春", "年轻", "动画"},
		{"爷爷", "奶奶", "慈祥", "年长", "老"},
		{"沙哑", "烟嗓", "低音", "御姐", "慵懒"},
		{"北京", "北方"},
		{"四川", "西南"},
	}

	bestScore := -1
	var tied []energoninput.PowerParamOption
	for _, opt := range candidates {
		label := strings.TrimSpace(opt.Value + " " + opt.Name)
		score := 0
		for _, group := range toneGroups {
			descHit := countAnySubstrings(desc, group...)
			labelHit := countAnySubstrings(label, group...)
			if descHit > 0 && labelHit > 0 {
				score += 4 + labelHit*2
			}
		}
		// Direct 2-rune overlap between description and option label.
		runes := []rune(label)
		for i := 0; i+1 < len(runes); i++ {
			pair := string(runes[i : i+2])
			if strings.ContainsRune(" ·，。；：、", runes[i]) || strings.ContainsRune(" ·，。；：、", runes[i+1]) {
				continue
			}
			if strings.Contains(desc, pair) {
				score += 5
			}
		}
		// Mildly prefer ordinary Mandarin voices unless a dialect/foreign style was requested.
		if !strings.Contains(desc, "北京") && strings.Contains(label, "北京") {
			score -= 2
		}
		if !strings.Contains(desc, "四川") && strings.Contains(label, "四川") {
			score -= 2
		}
		if !strings.Contains(desc, "美式") && !strings.Contains(desc, "英语") && strings.Contains(label, "美式") {
			score -= 3
		}
		if !strings.Contains(desc, "日系") && !strings.Contains(desc, "日语") && strings.Contains(label, "日系") {
			score -= 3
		}
		if !strings.Contains(desc, "韩系") && !strings.Contains(desc, "韩语") && strings.Contains(label, "韩系") {
			score -= 3
		}
		if score > bestScore {
			bestScore = score
			tied = []energoninput.PowerParamOption{opt}
		} else if score == bestScore {
			tied = append(tied, opt)
		}
	}
	if len(tied) == 1 {
		return tied[0], false
	}
	h := fnv.New32a()
	_, _ = h.Write([]byte(seedKey + "|" + desc))
	return tied[int(h.Sum32())%len(tied)], false
}

func countAnySubstrings(text string, subs ...string) int {
	count := 0
	for _, sub := range subs {
		if sub != "" && strings.Contains(text, sub) {
			count++
		}
	}
	return count
}

func withCanvasStoryboardFramePrompts(
	metadata map[string]any,
	startPrompt string,
	endPrompt string,
) map[string]any {
	frames := sliceValue(firstPresent(
		metadata["image_sequence_frames"],
		metadata["imageSequenceFrames"],
	))
	if len(frames) == 0 {
		return metadata
	}
	nextMetadata := cloneInput(metadata)
	nextFrames := make([]any, 0, len(frames))
	for index, raw := range frames {
		frame := cloneInput(mapValue(raw))
		switch index {
		case 0:
			frame["prompt"] = startPrompt
		case 1:
			frame["prompt"] = endPrompt
		}
		nextFrames = append(nextFrames, frame)
	}
	nextMetadata["image_sequence_frames"] = nextFrames
	delete(nextMetadata, "imageSequenceFrames")
	return nextMetadata
}
