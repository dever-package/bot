package project

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	bottask "github.com/dever-package/bot/service/energon/task"
	"reflect"
	"slices"
	"strings"
	"time"

	teammodel "github.com/dever-package/bot/model/team"
	energoninput "github.com/dever-package/bot/service/energon/input"
	"github.com/dever-package/bot/service/energon/processor"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	teamservice "github.com/dever-package/bot/service/team"
)

type storyboardSheetKey struct {
	source, scene, aspect, power string
	powerID, target, flow        uint64
	segment                      int
}
type storyboardSheetMember struct {
	node  canvasRunNode
	order int
}
type storyboardSheetBatch struct {
	key     storyboardSheetKey
	members []storyboardSheetMember
}

func storyboardSheetBatches(canvas map[string]any, nodes []canvasRunNode) []storyboardSheetBatch {
	groups := map[storyboardSheetKey][]storyboardSheetMember{}
	documents := map[string]map[string]any{}
	var keys []storyboardSheetKey
	for _, node := range nodes {
		if canvasStoryboardItemType(node) != "shot_image" || firstText(node.StoryboardItem["frame_role"], node.StoryboardItem["frameRole"]) != "start" || len(node.ParamBindings) > 0 {
			continue
		}
		sourceID := canvasStoryboardSourceNodeID(node)
		doc, cached := documents[sourceID]
		if !cached {
			source := canvasNodeByID(sourceID, canvas)
			doc, _ = storyboardDocument(firstPresent(valueAtPath(source, "asset", "version", "content"), source["result_output"], source["resultOutput"], valueAtPath(source, "result", "output"), valueAtPath(source, "result_ref", "output")))
			documents[sourceID] = doc
		}
		if doc == nil {
			continue
		}
		shotID := firstText(node.StoryboardItem["shot_id"], node.StoryboardItem["shotId"])
		segment := 0
		for order, raw := range sliceValue(doc["shots"]) {
			shot := mapValue(raw)
			if textValue(valueAtPath(shot, "continuity_state", "time_jump")) != "" {
				segment++
			}
			if textValue(shot["id"]) != shotID {
				continue
			}
			if shot["keyframe_mode"] == "ref_image" || shot["first_frame"] != nil || shot["reference_image"] != nil || boolValue(shot["continue_previous"]) || boolValue(shot["match_previous"]) {
				break
			}
			var scenes []string
			ids := canvasStringList(shot["material_ids"])
			for _, raw := range sliceValue(doc["materials"]) {
				m := mapValue(raw)
				id := textValue(m["id"])
				if m["type"] == "scene" && slices.Contains(ids, id) {
					scenes = append(scenes, id)
				}
			}
			if len(scenes) == 0 {
				break
			}
			slices.Sort(scenes)
			key := storyboardSheetKey{sourceID, strings.Join(scenes, "\x00"), firstText(doc["aspect_ratio"], node.ParamValues["aspectRatio"]), node.PowerKey, node.PowerID, node.SelectedTarget, node.FlowID, segment}
			if groups[key] == nil {
				keys = append(keys, key)
			}
			groups[key] = append(groups[key], storyboardSheetMember{node, order})
			break
		}
	}
	var batches []storyboardSheetBatch
	for _, key := range keys {
		members := groups[key]
		slices.SortStableFunc(members, func(a, b storyboardSheetMember) int { return a.order - b.order })
		for len(members) >= 2 {
			n := min(4, len(members))
			if len(members) == 5 {
				n = 3
			}
			batches = append(batches, storyboardSheetBatch{key, members[:n]})
			members = members[n:]
		}
	}
	return batches
}

// A planned start-frame reference inside the sheet is supplied by the shared
// rendering. Asset commits and single-image fallback still obey the original DAG.
func (b storyboardSheetBatch) ready(req CanvasRunRequest, plan canvasExecutionPlan, pending map[string]bool, status map[string]string, tracked map[string]canvasRunNode) bool {
	members := map[string]bool{}
	for _, m := range b.members {
		if !pending[m.node.ID] {
			return false
		}
		members[m.node.ID] = true
	}
	for _, m := range b.members {
		for _, id := range canvasRunnableNodeDependencyIDs(req, plan, m.node) {
			if _, ok := tracked[id]; ok && !members[id] && status[id] != teammodel.RunStatusSuccess {
				return false
			}
		}
	}
	return true
}

// Only a complete set of cropped images can replace individual requests.
func (b storyboardSheetBatch) collect(frames map[string]string, render func(storyboardSheetBatch) ([]string, error)) error {
	urls, err := render(b)
	if err != nil {
		return err
	}
	if len(urls) != len(b.members) || slices.Contains(urls, "") {
		return fmt.Errorf("宫格裁切缺少首帧")
	}
	for i, m := range b.members {
		frames[m.node.ID] = urls[i]
	}
	return nil
}

func (s WorkspaceService) renderStoryboardSheet(ctx context.Context, req CanvasRunRequest, run *teammodel.Run, b storyboardSheetBatch, results []canvasNodeResult) ([]string, error) {
	layout, err := processor.StoryboardSheetLayout(len(b.members), b.key.aspect)
	if err != nil {
		return nil, err
	}
	first := b.members[0].node
	options, err := s.project.CanvasRuntimePowerParams(ctx, run.ProjectID, first.FlowID, first.PowerID, first.PowerKey, first.SelectedTarget)
	if err != nil {
		return nil, err
	}
	var prompt strings.Builder
	fmt.Fprintf(&prompt, "绘制严格等分对齐的 %d 行 × %d 列电影分镜联系表。无白边、无边框线、无文字、编号、字幕或水印。逐格独立构图，同场同一时间、光源方向、曝光和色温一致，保持人物脸型服装与道具真实物理尺度。", layout.Rows, layout.Columns)
	positions := []string{"左上", "右上", "左下", "右下"}
	if layout.Columns == 1 {
		positions = []string{"上", "下"}
	} else if layout.Rows == 1 {
		positions = []string{"左", "右"}
	}
	var refs []energoninput.MediaReference
	priorities := map[uint64]int{}
	var ids []string
	var params map[string]any
	for i, m := range b.members {
		node, err := prepareCanvasStoryboardProductionNode(ctx, run.ProjectID, req.Canvas, m.node)
		if err != nil {
			return nil, err
		}
		if err := validateCanvasStorySettingReferences(ctx, run.ProjectID, node, req.Canvas, nil, results); err != nil {
			return nil, err
		}
		_, r, err := canvasNodePreviousOutput(ctx, run.ProjectID, req, node.ID, results)
		if err != nil {
			return nil, err
		}
		for _, id := range canvasStoryboardSourceIDs(node) {
			source := canvasNodeByID(id, req.Canvas)
			item := mapValue(firstPresent(source["storyboard_item"], source["storyboardItem"]))
			kind := firstText(item["item_type"], item["itemType"])
			if ref, ok := canvasNodeCurrentAssetReference(id, results, req.Canvas); ok {
				switch kind {
				case "scene":
					priorities[ref.ReferenceID] = -3
				case "character":
					priorities[ref.ReferenceID] = -2
				case "prop":
					priorities[ref.ReferenceID] = -1
				}
			}
		}
		refs = append(refs, r...)
		p := cloneInput(node.ParamValues)
		delete(p, "prompt")
		if i == 0 {
			params = p
		} else if !reflect.DeepEqual(p, params) {
			return nil, fmt.Errorf("首帧模型参数不同")
		}
		fmt.Fprintf(&prompt, "\n%s格（镜头 %d）：%s", positions[i], m.order+1, node.ComposerPrompt)
		ids = append(ids, node.ID)
	}
	if len(ids) == 3 {
		prompt.WriteString("\n右下格纯黑留白。")
	}
	slices.SortStableFunc(refs, func(a, b energoninput.MediaReference) int {
		return priorities[a.ReferenceID] - priorities[b.ReferenceID]
	})
	seen := map[string]bool{}
	refs = slices.DeleteFunc(refs, func(r energoninput.MediaReference) bool {
		if seen[r.URL] {
			return true
		}
		seen[r.URL] = true
		return false
	})
	for _, p := range options {
		for _, o := range p.Options {
			if strings.EqualFold(o.Value, "2k") {
				params[p.Key] = o.Value
				break
			}
		}
		if energoninput.MediaParamSupports(p, "image") && p.MaxFiles > 0 && len(refs) > p.MaxFiles {
			refs = refs[:p.MaxFiles]
		}
	}
	params["aspectRatio"] = layout.Aspect
	params["prompt"] = prompt.String()
	hash := sha256.Sum256([]byte(strings.Join(ids, "\x00")))
	sheetID := fmt.Sprintf("sheet-%x", hash[:10])
	requestID := canvasChildRequestID(req.RequestID, sheetID)
	result, err := s.project.RunCanvasPower(ctx, run.ProjectID, teamservice.CanvasPowerRunRequest{
		CanvasID: req.CanvasID, FlowID: first.FlowID, RequestID: requestID,
		AssetCateID: firstUint64(first.AssetCateID, req.AssetCateID), NodeKey: sheetID, NodeName: "同场分镜首帧",
		Kind: first.Kind, PowerID: first.PowerID, PowerKey: first.PowerKey, SourceTargetID: first.SelectedTarget,
		SourceRequirements: first.SourceRequirements, Params: params, MediaReferences: refs,
	})
	var handoff *bottask.ExecutionHandoff
	for errors.As(err, &handoff) || (err == nil && canvasRunStatus(result) == teammodel.RunStatusRunning) {
		if ctx.Err() != nil {
			return nil, ctx.Err()
		}
		if workspaceRunCanceled(ctx, run.ID) {
			return nil, context.Canceled
		}
		status, waitErr := s.project.WaitRunStatus(ctx, run.ProjectID, uint64Value(result["run_id"]), requestID, time.Minute)
		if waitErr != nil {
			return nil, waitErr
		}
		result = mapValue(status["run"])
		err = nil
	}
	if err != nil {
		return nil, err
	}
	urls := botprotocol.ExtractPrimaryMediaURLs(botprotocol.ExtractOutput(result), "image")
	if canvasRunStatus(result) != teammodel.RunStatusSuccess || len(urls) != 1 {
		return nil, fmt.Errorf("分镜宫格未返回单张图片")
	}
	return layout.ImportFrames(ctx, urls[0], len(ids))
}
