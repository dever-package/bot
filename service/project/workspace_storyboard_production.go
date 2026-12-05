package project

import (
	"context"
	"fmt"
	"reflect"
	"strconv"
	"strings"

	assetmodel "github.com/dever-package/bot/model/asset"
	botmodel "github.com/dever-package/bot/model/energon"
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
	if canvasStoryboardItemType(node) != "shot" {
		return prepareCanvasStoryboardProductionNodeFromDocument(node, document)
	}
	shotID := firstText(node.StoryboardItem["item_id"], node.StoryboardItem["itemId"])
	frames, err := energonservice.PlanStoryboardVideoFrames(document, shotID)
	if err != nil {
		return node, err
	}
	if len(node.StoryboardVideoPlan.targets) == 0 {
		plan, err := planCanvasStoryboardVideoSource(ctx, node, frames)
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
	openingUsage      string
	referenceMode     string
	imageLimit        int
	targets           []uint64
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

func (plan *canvasStoryboardVideoPlan) consider(targetID uint64, params []energoninput.PowerParam, mode string, continuous bool) error {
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
	preferMultiImageRefs := plan.requestedMode == "" && plan.hasExtraImageRefs && images && (imageLimit == 0 || imageLimit > minRequiredImages)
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
	if canvasStoryboardItemType(node) != "shot" || shotID == "" {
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
	if canvasStoryboardItemType(node) != "shot" || firstText(node.StoryboardItem["shared_start_shot_id"], node.StoryboardItem["sharedStartShotId"]) == "" {
		return references, nil, nil
	}
	nodes, _, err := parseCanvasRunGraph(req.Canvas)
	if err != nil {
		return nil, nil, err
	}
	parentID, err := canvasStoryboardContinuationSource(node, canvasRunNodeMap(nodes))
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
	frameURL, err := processor.ExtractVideoLastFrame(ctx, urls[0], canvasChildRequestID(req.RequestID, node.ID))
	if err != nil {
		return nil, nil, err
	}
	frame := energoninput.MediaReference{
		ReferenceType: canvasReferenceTypeAsset, ReferenceID: reference.ReferenceID, MediaIndex: 1,
		Label: "上一段视频实际末帧", Kind: "image", URL: frameURL,
		Usage: canvasMediaUsageFirstFrame, StrictUsage: true, Required: true,
	}
	provenance := map[string]any{
		"node_id": parentID, "asset_id": reference.ReferenceID, "version_id": reference.VersionID,
		"video_url": urls[0], "frame_url": frameURL,
	}
	return append([]energoninput.MediaReference{frame}, references...), provenance, nil
}

func planCanvasStoryboardVideoSource(ctx context.Context, node canvasRunNode, frames energonservice.StoryboardVideoFramePlan) (canvasStoryboardVideoPlan, error) {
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
	}
	var sourceErr error
	for _, source := range sources {
		if node.SelectedTarget != 0 && source.TargetID != node.SelectedTarget {
			continue
		}
		form, err := gateway.PowerTargetParamConfig(ctx, power.Key, source.TargetID)
		if err != nil {
			return plan, err
		}
		if err := plan.consider(source.TargetID, form.Params, frames.Mode, frames.Continuous); err != nil {
			sourceErr = err
		}
	}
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
		if board.StoryboardWorkType == botmodel.StoryboardWorkTypeMV {
			return nil
		}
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
	plan := canvasStoryboardVideoPlan{selectedSource: target != 0, requestedMode: requestedMode}
	optionsByTarget := map[uint64][]string{}
	for _, source := range form.Sources {
		if target != 0 && source.TargetID != target {
			continue
		}
		var options []string
		for _, value := range source.SupportedOptions[botmodel.ParamDurationKey] {
			if seconds, err := strconv.Atoi(value); err == nil && seconds >= board.StoryboardMinShotDuration {
				options = append(options, value)
			}
		}
		if len(options) == 0 {
			continue
		}
		targetForm, err := gateway.PowerTargetParamConfig(ctx, key, source.TargetID)
		if err != nil {
			return err
		}
		if err := plan.consider(source.TargetID, targetForm.Params, botmodel.StoryboardShotImageFirstFrame, false); err == nil {
			optionsByTarget[source.TargetID] = options
		}
	}
	if len(plan.targets) > 0 && board.StoryboardWorkType != botmodel.StoryboardWorkTypeMV {
		input[botmodel.StoryboardDurationOptionsInputKey] = optionsByTarget[plan.targets[0]]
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
			NativeAudio: document["work_type"] != botmodel.StoryboardWorkTypeMV &&
				textValue(mapValue(document["production_plan"])["voice_mode"]) == storyboardProductionNative,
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
