package project

import (
	"context"
	"fmt"
	"strings"

	assetmodel "github.com/dever-package/bot/model/asset"
	energonmodel "github.com/dever-package/bot/model/energon"
	teammodel "github.com/dever-package/bot/model/team"
	assetservice "github.com/dever-package/bot/service/asset"
	energonservice "github.com/dever-package/bot/service/energon"
	energoninput "github.com/dever-package/bot/service/energon/input"
	botprocessor "github.com/dever-package/bot/service/energon/processor"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	teamservice "github.com/dever-package/bot/service/team"
)

const (
	canvasMultiImageModePerImage        = "per_image"
	canvasMultiImageModeSharedReference = "shared_reference"
)

type canvasPowerImageSequence struct {
	Mode             string
	MinImages        int
	MaxImages        int
	Frames           []map[string]any
	FixedConstraints []string
}

func normalizeCanvasMultiImageMode(value string) (string, error) {
	mode := strings.ToLower(strings.TrimSpace(value))
	switch mode {
	case "", canvasMultiImageModePerImage, canvasMultiImageModeSharedReference:
		return mode, nil
	default:
		return "", fmt.Errorf("不支持的多图生成方式: %s", value)
	}
}

func (s WorkspaceService) runCanvasPowerRequests(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	run *teammodel.Run,
	node canvasRunNode,
	nodeRunID uint64,
	input map[string]any,
	params map[string]any,
	references []energoninput.MediaReference,
) (map[string]any, error) {
	if err := validateCanvasVideoReferences(node, params, references); err != nil {
		return nil, err
	}
	batches := canvasPowerReferenceBatches(node, references)
	requestID := canvasChildRequestID(req.RequestID, node.ID)
	if len(batches) == 1 {
		result, err := s.runCanvasPowerRequest(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			requestID,
			input,
			params,
			batches[0],
			nil,
		)
		if recovered, recErr, handled := s.recoverCanvasStoryboardShotTextRejection(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			requestID,
			input,
			params,
			batches[0],
			result,
			err,
		); handled {
			result, err = recovered, recErr
		}
		if err != nil {
			return result, err
		}
		if workspaceRunCanceled(ctx, run.ID) {
			return result, nil
		}
		if err := validateCanvasStoryboardImageResult(node, result); err != nil {
			return result, err
		}
		return s.reviewAndCorrectCanvasStoryboardShotVideo(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			requestID,
			input,
			params,
			batches[0],
			result,
		)
	}

	outputs := make([]botprotocol.Output, 0, len(batches))
	var result map[string]any
	for index, batch := range batches {
		if workspaceRunCanceled(ctx, run.ID) {
			return result, nil
		}
		childRequestID := canvasIndexedChildRequestID(requestID, index)
		current, err := s.runCanvasPowerRequest(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			childRequestID,
			input,
			params,
			batch,
			outputs,
		)
		result = current
		if workspaceRunCanceled(ctx, run.ID) {
			return result, nil
		}
		output := botprotocol.ExtractOutput(current)
		if err == nil && canvasRunStatus(current) == teammodel.RunStatusSuccess && len(botprotocol.ExtractPrimaryMediaURLs(output, botprotocol.MediaTypeVideo)) == 0 {
			err = fmt.Errorf("未返回可用视频")
		}
		if err != nil || canvasRunStatus(current) != teammodel.RunStatusSuccess {
			if len(outputs) > 0 && (err != nil || canvasRunStatus(current) == teammodel.RunStatusFail) {
				result = cloneInput(current)
				result["status"] = teammodel.RunStatusFail
				result = canvasPowerStreamPayload(outputs, result)
				output := mapValue(result["output"])
				meta := mapValue(output["meta"])
				meta["partial"], meta["requested_count"], meta["generated_count"] = true, len(batches), len(botprotocol.ExtractPrimaryMediaURLs(output, botprotocol.MediaTypeVideo))
				output["meta"] = meta
				result["output"] = output
			}
			if err != nil {
				return result, fmt.Errorf("第 %d 张参考图生成失败: %w", index+1, err)
			}
			return result, nil
		}
		outputs = append(outputs, output)
		merged := botprotocol.MergeStreamResult(outputs)
		s.forwardWorkspaceNodeStream(ctx, run, node, nodeRunID, map[string]any{
			"output": map[string]any(merged),
		})
	}

	if result == nil {
		return nil, fmt.Errorf("图片参考未生成有效结果")
	}
	result = cloneInput(result)
	result["request_id"] = requestID
	result["status"] = teammodel.RunStatusSuccess
	result["output"] = map[string]any(botprotocol.MergeStreamResult(outputs))
	return result, nil
}

func validateCanvasVideoReferences(node canvasRunNode, params map[string]any, references []energoninput.MediaReference) error {
	if assetservice.NormalizeKind(node.Kind) != assetmodel.KindVideo || energonmodel.NormalizeOutputType(node.OutputType) != energonmodel.OutputTypeGeneral {
		return nil
	}
	first, last, images := 0, 0, 0
	for _, reference := range references {
		if canvasMediaReferenceKind(reference) != botprotocol.MediaTypeImage {
			continue
		}
		images++
		switch canvasFrameUsage(reference.Usage) {
		case "first":
			first++
		case "last":
			last++
		}
	}
	if images == 0 {
		for _, raw := range sliceValue(node.PromptContent["parts"]) {
			if part := mapValue(raw); part["ref_media_excluded"] == true {
				if node.MultiImageMode == canvasMultiImageModePerImage {
					return fmt.Errorf("请选择用于生成视频的图片")
				}
				if textValue(params["referenceMode"]) == "frames" {
					return fmt.Errorf("请选择首帧图片")
				}
			}
		}
	}
	if node.MultiImageMode == canvasMultiImageModePerImage {
		return nil
	}
	if first > 1 || last > 1 {
		return fmt.Errorf("首帧和尾帧各选择1张图片")
	}
	if last > 0 && first == 0 {
		return fmt.Errorf("选择尾帧时请同时选择首帧")
	}
	return nil
}

func validateCanvasStoryboardImageResult(node canvasRunNode, result map[string]any) error {
	if result == nil {
		return nil
	}
	if canvasStoryboardItemType(node) != "shot_image" {
		return nil
	}
	if canvasRunStatus(result) != teammodel.RunStatusSuccess {
		return nil
	}
	output := botprotocol.ExtractOutput(result)
	generated := len(botprotocol.ExtractPrimaryMediaURLs(output, botprotocol.MediaTypeImage))
	requested := intValue(valueAtPath(map[string]any(output), "meta", "requested_count"))
	if requested > 0 && generated != requested {
		return fmt.Errorf("镜头图片计划生成 %d 张，实际生成 %d 张", requested, generated)
	}
	sequence := canvasPowerImageSequenceForNode(node)
	if sequence.MinImages <= 0 || sequence.MaxImages < sequence.MinImages {
		return nil
	}
	if generated < sequence.MinImages || generated > sequence.MaxImages {
		switch canvasStoryboardShotImageMode(node.StoryboardItem) {
		case energonmodel.StoryboardShotImageFirstLast:
			return fmt.Errorf("镜头首尾帧必须生成 %d 张有序图片，实际生成 %d 张", sequence.MinImages, generated)
		case energonmodel.StoryboardShotImageReferences:
			return fmt.Errorf("镜头参考图组必须生成 %d～%d 张图片，实际生成 %d 张", sequence.MinImages, sequence.MaxImages, generated)
		default:
			return fmt.Errorf("镜头图片必须生成 1 张，实际生成 %d 张", generated)
		}
	}
	return nil
}

func (s WorkspaceService) runCanvasPowerRequest(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	run *teammodel.Run,
	node canvasRunNode,
	nodeRunID uint64,
	requestID string,
	input map[string]any,
	params map[string]any,
	references []energoninput.MediaReference,
	completed []botprotocol.Output,
) (map[string]any, error) {
	sequence := canvasPowerImageSequenceForNode(node)
	trackWorkspaceNodeChildRun(
		ctx,
		projectID,
		run.ID,
		nodeRunID,
		node.ID,
		0,
		requestID,
	)
	return s.project.RunCanvasPower(ctx, projectID, teamservice.CanvasPowerRunRequest{
		CanvasID:                      req.CanvasID,
		FlowID:                        node.FlowID,
		RequestID:                     requestID,
		AssetCateID:                   firstUint64(node.AssetCateID, req.AssetCateID),
		NodeKey:                       node.ID,
		NodeName:                      node.Title,
		Kind:                          node.Kind,
		PowerID:                       node.PowerID,
		PowerKey:                      node.PowerKey,
		SourceTargetID:                node.SelectedTarget,
		SourceRequirements:            node.SourceRequirements,
		AllowedSourceTargetIDs:        node.StoryboardVideoPlan.targets,
		ImageSequenceMode:             sequence.Mode,
		ImageSequenceMinImages:        sequence.MinImages,
		ImageSequenceMaxImages:        sequence.MaxImages,
		ImageSequenceFrames:           sequence.Frames,
		ImageSequenceFixedConstraints: sequence.FixedConstraints,
		Input:                         cloneInput(input),
		Params:                        cloneInput(params),
		MediaReferences:               references,
		PromptContent:                 node.PromptContent,
		PersistResult:                 canvasWritingOutputType(node.OutputType),
		OnRunCreated: func(childRunID uint64, childRequestID string) error {
			trackWorkspaceNodeChildRun(
				ctx,
				projectID,
				run.ID,
				nodeRunID,
				node.ID,
				childRunID,
				childRequestID,
			)
			if !workspaceRunCanceled(ctx, run.ID) {
				return nil
			}
			if _, err := s.project.team.StopProjectRun(
				context.WithoutCancel(ctx),
				projectID,
				childRunID,
				childRequestID,
			); err != nil {
				return context.Canceled
			}
			return nil
		},
		OnStream: func(payload map[string]any) {
			s.forwardWorkspaceNodeStream(
				ctx,
				run,
				node,
				nodeRunID,
				canvasPowerStreamPayload(completed, payload),
			)
		},
	})
}

func canvasPowerImageSequenceForNode(node canvasRunNode) canvasPowerImageSequence {
	if assetservice.NormalizeKind(node.Kind) != assetmodel.KindImage ||
		energonmodel.NormalizeOutputType(node.OutputType) != energonmodel.OutputTypeGeneral {
		return canvasPowerImageSequence{}
	}

	if canvasStoryboardItemType(node) == "shot_image" {
		switch canvasStoryboardShotImageMode(node.StoryboardItem) {
		case energonmodel.StoryboardShotImageFirstLast:
			frames := canvasStoryboardImageSequenceFrames(node.StoryboardItem)
			if len(frames) != energonmodel.StoryboardShotFramePairImages {
				return canvasPowerImageSequence{
					Mode:      botprotocol.ImageSequenceModeAuto,
					MinImages: energonmodel.StoryboardShotFramePairImages,
					MaxImages: energonmodel.StoryboardShotFramePairImages,
				}
			}
			return canvasPowerImageSequence{
				Mode:      botprotocol.ImageSequenceModeFrames,
				MinImages: energonmodel.StoryboardShotFramePairImages,
				MaxImages: energonmodel.StoryboardShotFramePairImages,
				Frames:    frames,
			}
		case energonmodel.StoryboardShotImageReferences:
			return canvasPowerImageSequence{
				Mode:             botprotocol.ImageSequenceModeReferences,
				MinImages:        energonmodel.StoryboardShotReferencesMinImages,
				MaxImages:        energonmodel.StoryboardShotReferencesMaxImages,
				FixedConstraints: append([]string(nil), node.ImageSequenceFixedConstraints...),
			}
		default:
			return canvasPowerImageSequence{
				Mode:      botprotocol.ImageSequenceModeSingle,
				MinImages: 1,
				MaxImages: 1,
			}
		}
	}
	if canvasStoryboardItemType(node) != "" {
		return canvasPowerImageSequence{
			Mode:      botprotocol.ImageSequenceModeSingle,
			MinImages: 1,
			MaxImages: 1,
		}
	}
	return canvasPowerImageSequence{Mode: botprotocol.ImageSequenceModeAuto}
}

func canvasStoryboardImageSequenceFrames(storyboardItem map[string]any) []map[string]any {
	values := sliceValue(firstPresent(
		storyboardItem["image_sequence_frames"],
		storyboardItem["imageSequenceFrames"],
	))
	result := make([]map[string]any, 0, len(values))
	for _, value := range values {
		if frame := mapValue(value); len(frame) > 0 {
			result = append(result, cloneInput(frame))
		}
	}
	return result
}

func canvasPowerStreamPayload(
	completed []botprotocol.Output,
	payload map[string]any,
) map[string]any {
	if len(completed) == 0 || payload == nil {
		return payload
	}
	rawOutput := mapValue(payload["output"])
	if len(botprotocol.ExtractPrimaryMediaURLs(rawOutput, botprotocol.MediaTypeVideo)) == 0 && canvasRunStatus(payload) != teammodel.RunStatusFail {
		return payload
	}
	current := botprotocol.ExtractOutput(rawOutput)
	outputs := make([]botprotocol.Output, 0, len(completed)+1)
	outputs = append(outputs, completed...)
	if len(current) > 0 {
		outputs = append(outputs, current)
	}
	merged := cloneInput(payload)
	merged["output"] = map[string]any(botprotocol.MergeStreamResult(outputs))
	return merged
}

func canvasPowerReferenceBatches(
	node canvasRunNode,
	references []energoninput.MediaReference,
) [][]energoninput.MediaReference {
	if !canvasShouldRunPerImage(node, references) {
		return [][]energoninput.MediaReference{references}
	}

	imageIndexes := make([]int, 0, len(references))
	firstImageIndex := -1
	for index, reference := range references {
		if canvasMediaReferenceKind(reference) == botprotocol.MediaTypeImage {
			if firstImageIndex < 0 {
				firstImageIndex = index
			}
			imageIndexes = append(imageIndexes, index)
		}
	}
	batches := make([][]energoninput.MediaReference, 0, len(imageIndexes))
	for _, selectedIndex := range imageIndexes {
		batch := make([]energoninput.MediaReference, 0, len(references)-len(imageIndexes)+1)
		for index, reference := range references {
			if canvasMediaReferenceKind(reference) == botprotocol.MediaTypeImage {
				if index == firstImageIndex {
					image := references[selectedIndex]
					if canvasFrameUsage(image.Usage) != "" {
						image.Usage = canvasMediaUsageFirstFrame
					}
					batch = append(batch, image)
				}
				continue
			}
			batch = append(batch, reference)
		}
		batches = append(batches, batch)
	}
	return batches
}

func canvasShouldRunPerImage(
	node canvasRunNode,
	references []energoninput.MediaReference,
) bool {
	if strings.ToLower(strings.TrimSpace(node.MultiImageMode)) != canvasMultiImageModePerImage ||
		assetservice.NormalizeKind(node.Kind) != assetmodel.KindVideo ||
		energonmodel.NormalizeOutputType(node.OutputType) != energonmodel.OutputTypeGeneral {
		return false
	}
	imageCount := 0
	for _, reference := range references {
		if canvasMediaReferenceKind(reference) != botprotocol.MediaTypeImage {
			continue
		}
		imageCount++
	}
	return imageCount > 0
}

func canvasMediaReferenceKind(reference energoninput.MediaReference) string {
	return strings.ToLower(strings.TrimSpace(reference.Kind))
}

func canvasFrameUsage(value string) string {
	normalized := strings.NewReplacer("_", "", "-", "", " ", "").Replace(
		strings.ToLower(strings.TrimSpace(value)),
	)
	switch normalized {
	case "first", "firstframe", "start", "startframe", "首帧":
		return "first"
	case "last", "lastframe", "end", "endframe", "尾帧":
		return "last"
	default:
		return ""
	}
}

func canvasIndexedChildRequestID(base string, index int) string {
	suffix := fmt.Sprintf("-image-%02d", index+1)
	if len(base)+len(suffix) <= 64 {
		return base + suffix
	}
	return base[:64-len(suffix)] + suffix
}

func canvasSuffixedRequestID(base, suffix string) string {
	if len(base)+len(suffix) <= 64 {
		return base + suffix
	}
	return base[:max(1, 64-len(suffix))] + suffix
}

func (s WorkspaceService) reviewAndCorrectCanvasStoryboardShotVideo(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	run *teammodel.Run,
	node canvasRunNode,
	nodeRunID uint64,
	requestID string,
	input map[string]any,
	params map[string]any,
	references []energoninput.MediaReference,
	result map[string]any,
) (map[string]any, error) {
	if canvasStoryboardItemType(node) != "shot" || canvasRunStatus(result) != teammodel.RunStatusSuccess {
		return result, nil
	}
	videoURLs := botprotocol.ExtractPrimaryMediaURLs(botprotocol.ExtractOutput(result), botprotocol.MediaTypeVideo)
	if len(videoURLs) == 0 {
		return result, nil
	}
	firstFrameURL, hasAudioRef := canvasShotReviewReferenceHints(references)
	plan := firstText(params["prompt"], input["prompt"], node.ComposerPrompt)
	billing := botprotocol.BillingContext{
		TeamID:    run.TeamID,
		ProjectID: run.ProjectID,
		Scene:     "storyboard_video_review",
	}
	gateway := energonservice.NewGatewayService()
	firstReport, reviewErr := gateway.ReviewStoryboardVideoWithReport(
		ctx,
		canvasSuffixedRequestID(requestID, "-rv1"),
		plan,
		firstFrameURL,
		videoURLs[0],
		hasAudioRef,
		billing,
	)
	if reviewErr != nil {
		return annotateCanvasVideoReviewMeta(result, canvasVideoReviewMeta("skipped", firstReport.Continuity, nil)), nil
	}
	if firstReport.Failure == nil {
		return annotateCanvasVideoReviewMeta(result, canvasVideoReviewMeta("pass", firstReport.Continuity, nil)), nil
	}
	failure := firstReport.Failure
	if workspaceRunCanceled(ctx, run.ID) {
		return result, nil
	}

	correction := fmt.Sprintf(
		"\n【画面纠偏重生成】上一版在约 %.1f 秒出现违背事实或连续性缺陷：%s。请严格以输入首帧（图1）的实际画面、人物姿态和道具状态为第 0 秒起点直接生成视频（若文字描述与图1存在细微差异，一律以图1实际可见画面为准，不要停下来反问或请求确认），全程一镜到底、保持本镜原定运镜或固定机位，不另切机位，修正上述缺陷，确保首帧锁定、物理常识真实、道具数量恒定且人物肢体五官自然。",
		failure.Seconds,
		failure.Evidence,
	)
	retryInput := cloneInput(input)
	if prompt := textValue(retryInput["prompt"]); prompt != "" {
		retryInput["prompt"] = prompt + correction
	}
	retryParams := cloneInput(params)
	if prompt := textValue(retryParams["prompt"]); prompt != "" {
		retryParams["prompt"] = prompt + correction
	} else {
		retryParams["prompt"] = plan + correction
	}

	var (
		retried  map[string]any
		retryErr error
	)
	for _, suffix := range []string{"-fix1", "-fix2"} {
		if workspaceRunCanceled(ctx, run.ID) {
			break
		}
		retried, retryErr = s.runCanvasPowerRequest(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			canvasSuffixedRequestID(requestID, suffix),
			retryInput,
			retryParams,
			references,
			nil,
		)
		if retryErr == nil && canvasRunStatus(retried) == teammodel.RunStatusSuccess {
			break
		}
	}
	if retryErr != nil || canvasRunStatus(retried) != teammodel.RunStatusSuccess || workspaceRunCanceled(ctx, run.ID) {
		return annotateCanvasVideoReviewMeta(result, canvasVideoReviewMeta("warning", firstReport.Continuity, map[string]any{
			"video_review_retried": true,
			"video_review_warning": failure.Error(),
		})), nil
	}
	retryVideoURLs := botprotocol.ExtractPrimaryMediaURLs(botprotocol.ExtractOutput(retried), botprotocol.MediaTypeVideo)
	if len(retryVideoURLs) == 0 {
		return annotateCanvasVideoReviewMeta(result, canvasVideoReviewMeta("warning", firstReport.Continuity, map[string]any{
			"video_review_retried": true,
			"video_review_warning": failure.Error(),
		})), nil
	}
	secondReport, secondErr := gateway.ReviewStoryboardVideoWithReport(
		ctx,
		canvasSuffixedRequestID(requestID, "-rv2"),
		plan,
		firstFrameURL,
		retryVideoURLs[0],
		hasAudioRef,
		billing,
	)
	if secondErr == nil && secondReport.Failure == nil {
		return annotateCanvasVideoReviewMeta(retried, canvasVideoReviewMeta("pass", secondReport.Continuity, map[string]any{
			"video_review_retried":        true,
			"video_review_previous_issue": failure.Error(),
		})), nil
	}
	if secondReport.Failure != nil {
		if canvasPreferRetriedShotAttempt(firstReport.Continuity, secondReport.Continuity) {
			return annotateCanvasVideoReviewMeta(retried, canvasVideoReviewMeta("warning", secondReport.Continuity, map[string]any{
				"video_review_retried":        true,
				"video_review_previous_issue": failure.Error(),
				"video_review_warning":        secondReport.Failure.Error(),
			})), nil
		}
		return annotateCanvasVideoReviewMeta(result, canvasVideoReviewMeta("warning", firstReport.Continuity, map[string]any{
			"video_review_retried":        true,
			"video_review_kept_original":  true,
			"video_review_warning":        failure.Error(),
			"video_review_retry_rejected": secondReport.Failure.Error(),
		})), nil
	}
	if !canvasPreferRetriedShotAttempt(firstReport.Continuity, secondReport.Continuity) {
		return annotateCanvasVideoReviewMeta(result, canvasVideoReviewMeta("warning", firstReport.Continuity, map[string]any{
			"video_review_retried":       true,
			"video_review_kept_original": true,
			"video_review_warning":       failure.Error(),
		})), nil
	}
	return annotateCanvasVideoReviewMeta(retried, canvasVideoReviewMeta("skipped", secondReport.Continuity, map[string]any{
		"video_review_retried":        true,
		"video_review_previous_issue": failure.Error(),
	})), nil
}

func canvasPreferRetriedShotAttempt(first, retried botprocessor.VideoContinuityMetrics) bool {
	if len(retried.HardCutTimes) != len(first.HardCutTimes) {
		return len(retried.HardCutTimes) < len(first.HardCutTimes)
	}
	if first.FirstFrameSSIM >= 0 && retried.FirstFrameSSIM >= 0 {
		if retried.FirstFrameSSIM+0.03 < first.FirstFrameSSIM {
			return false
		}
		if retried.FirstFrameSSIM > first.FirstFrameSSIM+0.03 {
			return true
		}
	}
	return true
}

func canvasVideoReviewMeta(status string, metrics botprocessor.VideoContinuityMetrics, extra map[string]any) map[string]any {
	meta := map[string]any{
		"video_review_status":    status,
		"video_review_hard_cuts": len(metrics.HardCutTimes),
	}
	if metrics.FirstFrameSSIM >= 0 {
		meta["video_review_first_frame_ssim"] = metrics.FirstFrameSSIM
	}
	for key, value := range extra {
		meta[key] = value
	}
	return meta
}

func canvasShotReviewReferenceHints(references []energoninput.MediaReference) (string, bool) {
	firstFrameURL := ""
	hasAudioRef := false
	for _, ref := range references {
		kind := canvasMediaReferenceKind(ref)
		if kind == botprotocol.MediaTypeAudio && strings.TrimSpace(ref.URL) != "" {
			hasAudioRef = true
		}
		if kind == botprotocol.MediaTypeImage && strings.TrimSpace(ref.URL) != "" {
			if canvasFrameUsage(ref.Usage) == "first" {
				firstFrameURL = strings.TrimSpace(ref.URL)
			} else if firstFrameURL == "" {
				firstFrameURL = strings.TrimSpace(ref.URL)
			}
		}
	}
	return firstFrameURL, hasAudioRef
}

func annotateCanvasVideoReviewMeta(result map[string]any, fields map[string]any) map[string]any {
	if result == nil || len(fields) == 0 {
		return result
	}
	copied := cloneInput(result)
	writeMeta := func(target map[string]any) {
		if target == nil {
			return
		}
		meta := cloneInput(mapValue(target["meta"]))
		if meta == nil {
			meta = map[string]any{}
		}
		for key, value := range fields {
			meta[key] = value
		}
		target["meta"] = meta
	}
	if out := mapValue(copied["output"]); out != nil {
		outCopy := cloneInput(out)
		writeMeta(outCopy)
		copied["output"] = outCopy
	}
	return copied
}

func isStoryboardVideoTextRejectionError(errText string) bool {
	trimmed := strings.TrimSpace(errText)
	if trimmed == "" {
		return false
	}
	for _, needle := range []string{
		"模型未生成媒体，仅返回文本",
		"未生成媒体",
		"仅返回文本",
		"首帧对不上",
	} {
		if strings.Contains(trimmed, needle) {
			return true
		}
	}
	return false
}

func (s WorkspaceService) recoverCanvasStoryboardShotTextRejection(
	ctx context.Context,
	projectID uint64,
	req CanvasRunRequest,
	run *teammodel.Run,
	node canvasRunNode,
	nodeRunID uint64,
	requestID string,
	input map[string]any,
	params map[string]any,
	references []energoninput.MediaReference,
	result map[string]any,
	runErr error,
) (map[string]any, error, bool) {
	if canvasStoryboardItemType(node) != "shot" || workspaceRunCanceled(ctx, run.ID) {
		return result, runErr, false
	}
	errText := ""
	if runErr != nil {
		errText = strings.TrimSpace(runErr.Error())
	} else if canvasRunStatus(result) != teammodel.RunStatusSuccess {
		errText = strings.TrimSpace(textValue(result["error"]))
	}
	if !isStoryboardVideoTextRejectionError(errText) {
		return result, runErr, false
	}
	firstFrameURL, _ := canvasShotReviewReferenceHints(references)
	originalPrompt := firstText(params["prompt"], input["prompt"], node.ComposerPrompt)
	billing := botprotocol.BillingContext{
		TeamID:    run.TeamID,
		ProjectID: run.ProjectID,
		Scene:     "storyboard_video_review",
	}
	adaptedPrompt, adaptErr := energonservice.NewGatewayService().AdaptStoryboardVideoPromptForFirstFrame(
		ctx,
		canvasSuffixedRequestID(requestID, "-adp1"),
		firstFrameURL,
		originalPrompt,
		errText,
		billing,
	)
	if adaptErr != nil || strings.TrimSpace(adaptedPrompt) == "" {
		adaptedPrompt = originalPrompt + "\n【重要执行指令】请严格以输入首帧（图1）实际可见的画面、人物站位、距离与手持道具状态为第 0 秒起点直接生成视频，若文字细节与图1存在冲突一律以图1为准，先自然完成收/放道具或走近等过渡动作再衔接后续互动，不要停下来反问或请求确认。"
	} else {
		adaptedPrompt = "严格以输入首帧（图1）实际可见画面为第 0 秒起点直接生成视频，不要反问或请求确认。\n" + strings.TrimSpace(adaptedPrompt)
	}
	retryInput := cloneInput(input)
	if textValue(retryInput["prompt"]) != "" {
		retryInput["prompt"] = adaptedPrompt
	}
	retryParams := cloneInput(params)
	retryParams["prompt"] = adaptedPrompt
	retried, retryErr := s.runCanvasPowerRequest(
		ctx,
		projectID,
		req,
		run,
		node,
		nodeRunID,
		canvasSuffixedRequestID(requestID, "-rec1"),
		retryInput,
		retryParams,
		references,
		nil,
	)
	if retryErr == nil && canvasRunStatus(retried) == teammodel.RunStatusSuccess {
		return annotateCanvasVideoReviewMeta(retried, map[string]any{
			"video_rejection_recovered": true,
			"video_rejection_reason":    errText,
		}), nil, true
	}
	return retried, retryErr, true
}
