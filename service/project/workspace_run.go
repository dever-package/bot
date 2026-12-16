package project

import (
	"context"
	"errors"
	"fmt"
	"reflect"
	"sort"
	"strings"
	"time"

	assetmodel "github.com/dever-package/bot/model/asset"
	energonmodel "github.com/dever-package/bot/model/energon"
	teammodel "github.com/dever-package/bot/model/team"
	assetservice "github.com/dever-package/bot/service/asset"
	energoninput "github.com/dever-package/bot/service/energon/input"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	bottask "github.com/dever-package/bot/service/energon/task"
	"github.com/dever-package/bot/service/materiallibrary"
	teamservice "github.com/dever-package/bot/service/team"
	"github.com/dever-package/bot/service/worker"
)

type CanvasRunRequest struct {
	ProjectID          uint64
	CanvasID           uint64
	AssetCateID        uint64
	StartNodeID        string
	DisplayStartNodeID string
	RequestID          string
	SingleNode         bool
	TargetNodeIDs      []string
	ExecutionScope     string
	Canvas             map[string]any
	Input              map[string]any
}

type canvasRunNode struct {
	storyboardSheetFrame          string
	ID                            string
	Type                          string
	Title                         string
	StoryboardTitle               string
	GroupTitle                    string
	GroupOrigin                   string
	Kind                          string
	OutputType                    string
	GroupID                       string
	AssetCateID                   uint64
	FunctionKey                   string
	FlowID                        uint64
	PowerID                       uint64
	PowerKey                      string
	PowerKind                     string
	AgentID                       uint64
	RoleID                        uint64
	Asset                         map[string]any
	AssetID                       uint64
	AssetVersionID                uint64
	ComposerPrompt                string
	StoryboardPromptOverride      string
	PromptContent                 map[string]any
	MultiImageMode                string
	VideoComposition              map[string]any
	StoryboardItem                map[string]any
	StoryboardWorkType            string
	StoryboardMinShotDuration     int
	StoryboardRangeStartMS        any
	StoryboardRangeEndMS          any
	StoryboardLyricsSourceID      string
	StoryboardReferences          []canvasStoryboardReference
	StoryboardReferencesInput     any
	ImageSequenceFixedConstraints []string
	SelectedTarget                uint64
	ParamValues                   map[string]any
	ParamBindings                 map[string]canvasParamBinding
	SourceRequirements            map[string][]string
	StoryboardVideoPlan           canvasStoryboardVideoPlan
	PersistsResult                bool
}

type canvasRunEdge struct {
	ID          string
	From        string
	To          string
	LogicalFrom string
	LogicalTo   string
	Purpose     string
	MediaUsage  string
}

type canvasNodeResult struct {
	NodeKey string
	Payload map[string]any
}

func (s WorkspaceService) RunCanvas(ctx context.Context, req CanvasRunRequest) (map[string]any, error) {
	if req.ProjectID == 0 {
		return nil, fmt.Errorf("项目不能为空")
	}
	if strings.TrimSpace(req.StartNodeID) == "" {
		return nil, fmt.Errorf("开始节点不能为空")
	}
	project, err := requireProject(ctx, req.ProjectID)
	if err != nil {
		return nil, err
	}
	canvas, err := requireProjectCanvas(ctx, project.ID, req.CanvasID, req.AssetCateID)
	if err != nil {
		return nil, err
	}
	req.CanvasID = canvas.ID
	req.AssetCateID = canvas.AssetCateID
	requestID := strings.TrimSpace(req.RequestID)
	lockParts := []string{"canvas_execute", requestID}
	if req.SingleNode {
		lockParts = []string{
			"canvas_execute_node",
			fmt.Sprintf("%d", req.CanvasID),
			strings.TrimSpace(req.StartNodeID),
		}
	}
	if requestID != "" || req.SingleNode {
		return withWorkspaceAssetLock(ctx, project.ID, lockParts, func() (map[string]any, error) {
			return s.runCanvasWithProject(ctx, req, project.ID, project.TeamID, project.ReleaseID, requestID)
		})
	}
	return s.runCanvasWithProject(ctx, req, project.ID, project.TeamID, project.ReleaseID, requestID)
}

func (s WorkspaceService) runAssistantCanvas(
	ctx context.Context,
	req CanvasRunRequest,
	expectedRevision string,
) (map[string]any, error) {
	project, err := requireProject(ctx, req.ProjectID)
	if err != nil {
		return nil, err
	}
	return withWorkspaceAssetLock(ctx, project.ID, []string{
		"canvas",
		fmt.Sprintf("%d", req.CanvasID),
	}, func() (map[string]any, error) {
		canvasRow, readErr := requireProjectCanvas(ctx, project.ID, req.CanvasID, req.AssetCateID)
		if readErr != nil {
			return nil, readErr
		}
		current := canvasPayload(*canvasRow)
		if assistantCanvasRevision(current) != strings.TrimSpace(expectedRevision) {
			return nil, fmt.Errorf("画布已发生变化，请重新预览后确认")
		}
		req.ProjectID = project.ID
		req.CanvasID = canvasRow.ID
		req.AssetCateID = canvasRow.AssetCateID
		req.Canvas = current
		return s.RunCanvas(ctx, req)
	})
}

func (s WorkspaceService) runCanvasWithProject(ctx context.Context, req CanvasRunRequest, projectID uint64, teamID uint64, releaseID uint64, requestID string) (map[string]any, error) {
	if existing := findWorkspaceRunByRequestID(ctx, projectID, requestID); existing != nil {
		if execution := workspaceExecutionByRunID(ctx, existing.ID); execution != nil {
			return workspaceExecutionPayload(ctx, s.workspaceExecutionWithRunState(ctx, execution)), nil
		}
		return s.workspaceRunPayload(ctx, projectID, existing), nil
	}
	if req.SingleNode {
		if execution := s.activeSingleNodeExecution(ctx, projectID, req.CanvasID, req.StartNodeID); execution != nil {
			return workspaceExecutionPayload(ctx, execution), nil
		}
	}
	var err error
	req, err = s.prepareCanvasExecutionScope(ctx, projectID, req)
	if err != nil {
		return nil, err
	}
	nodes, edges, err := parseCanvasRunGraph(req.Canvas)
	if err != nil {
		return nil, err
	}
	nodesByID := canvasRunNodeMap(nodes)
	if err := validateCanvasGroups(nodesByID, edges); err != nil {
		return nil, err
	}
	if err := validateCanvasRunGraph(nodesByID, edges); err != nil {
		return nil, err
	}
	if err := validateCanvasTextParamConnections(nodesByID, edges); err != nil {
		return nil, err
	}
	startNode, ok := nodesByID[strings.TrimSpace(req.StartNodeID)]
	if !ok {
		return nil, fmt.Errorf("开始节点不存在")
	}
	if !req.SingleNode && !isCanvasStartNode(startNode) {
		return nil, fmt.Errorf("请选择开始节点运行")
	}
	req.TargetNodeIDs, err = normalizeCanvasGroupTargetNodeIDs(req, startNode, nodesByID)
	if err != nil {
		return nil, err
	}
	if err := validateReachableCanvasGroups(nodesByID, edges, req.StartNodeID, req.SingleNode); err != nil {
		return nil, err
	}
	req.Canvas, edges = prepareCanvasRunGraph(
		req.Canvas,
		nodesByID,
		edges,
		req.StartNodeID,
		req.SingleNode,
	)
	if err := validateCanvasRunGraph(nodesByID, edges); err != nil {
		return nil, err
	}
	plan := buildCanvasRunExecutionPlan(req.StartNodeID, nodesByID, edges, req.SingleNode)
	plan, err = selectCanvasGroupExecutionPlan(plan, req.TargetNodeIDs)
	if err != nil {
		return nil, err
	}
	plan, err = normalizeCanvasStoryboardExecutionPlan(plan)
	if err != nil {
		return nil, err
	}
	if req.SingleNode && startNode.Type == "group" && len(filterRunnableCanvasNodes(plan.Nodes)) == 0 {
		return nil, fmt.Errorf("分组内暂无可运行节点")
	}
	if !req.SingleNode && len(plan.Nodes) == 0 {
		return nil, fmt.Errorf("开始节点没有连接后续节点")
	}
	if !req.SingleNode || startNode.Type == "group" {
		if err := validateCanvasExecutionPlan(plan); err != nil {
			return nil, err
		}
	}
	if plan.Start.Type == "group" || isCanvasStoryboardScopedExecution(req.ExecutionScope) {
		if err := validateCanvasGroupExecutionDependencies(req, plan); err != nil {
			return nil, err
		}
	}
	run, err := createWorkspaceRun(ctx, projectID, teamID, releaseID, requestID, req, canvasRunPlan(plan))
	if err != nil {
		return nil, err
	}
	ctx = withWorkspaceExecutionLease(ctx, run)
	req.RequestID = run.RequestID
	flowRunID, nodeRuns, err := createWorkspaceCanvasRuns(ctx, projectID, teamID, run.ID, run.RequestID, req, plan)
	if err != nil {
		commitErr := finishWorkspaceRun(ctx, run.ID, teammodel.RunStatusFail, map[string]any{
			"run_id":     run.ID,
			"request_id": run.RequestID,
			"status":     teammodel.RunStatusFail,
			"error":      err.Error(),
		}, err.Error())
		if commitErr != nil {
			return nil, fmt.Errorf("%v；%w", err, commitErr)
		}
		return nil, err
	}
	executionID := createWorkspaceExecution(ctx, workspaceExecutionCreate{
		ProjectID:   projectID,
		CanvasID:    req.CanvasID,
		AssetCateID: req.AssetCateID,
		TeamID:      teamID,
		ReleaseID:   releaseID,
		RunID:       run.ID,
		FlowRunID:   flowRunID,
		RequestID:   run.RequestID,
		StartNodeID: canvasRunDisplayStartNodeID(req),
		SingleNode:  req.SingleNode || req.ExecutionScope == canvasExecutionScopeShortFilm,
		Status:      teammodel.RunStatusRunning,
		Input:       workspaceExecutionInput(req),
		Plan:        canvasRunPlan(plan),
		Total:       len(filterRunnableCanvasNodes(plan.Nodes)),
	})
	if executionID == 0 {
		err := fmt.Errorf("创建画布执行失败")
		commitErr := finishWorkspaceRun(ctx, run.ID, teammodel.RunStatusFail, map[string]any{
			"run_id":     run.ID,
			"request_id": run.RequestID,
			"status":     teammodel.RunStatusFail,
			"error":      err.Error(),
		}, err.Error())
		if commitErr != nil {
			return nil, fmt.Errorf("%v；%w", err, commitErr)
		}
		return nil, err
	}
	if worker.Active() {
		worker.Go(detachedWorkspaceContext(ctx), func(jobCtx context.Context) { s.executeCanvasRunAsync(jobCtx, req, run.ID, plan, flowRunID, nodeRuns) })
	} else {
		teammodel.NewRunModel().Update(ctx, map[string]any{"id": run.ID, "execution_owner": workspaceRunLockOwner}, map[string]any{"execution_expires_at": time.Now()})
	}
	if execution := workspaceExecutionByRunID(ctx, run.ID); execution != nil {
		return workspaceExecutionPayload(ctx, execution), nil
	}
	return s.workspaceRunPayload(ctx, projectID, run), nil
}

func (s WorkspaceService) executeCanvasRun(ctx context.Context, req CanvasRunRequest, run *teammodel.Run, plan canvasExecutionPlan, flowRunID uint64, nodeRuns map[string]uint64) (map[string]any, error) {
	runnableNodes := filterRunnableCanvasNodes(plan.Nodes)
	return s.executeCanvasRunnableNodes(ctx, req, run, plan, runnableNodes, flowRunID, nodeRuns, nil)
}

func (s WorkspaceService) executeCanvasRunAsync(ctx context.Context, req CanvasRunRequest, runID uint64, plan canvasExecutionPlan, flowRunID uint64, nodeRuns map[string]uint64) {
	leaseContext, stopLease, claimed := startWorkspaceRunLease(ctx, runID)
	if !claimed {
		return
	}
	defer stopLease()
	ctx = leaseContext

	run := teammodel.NewRunModel().Find(ctx, map[string]any{"id": runID})
	if run == nil {
		return
	}
	result, err := withWorkspaceRunLock(ctx, run.ProjectID, run.ID, func() (map[string]any, error) {
		return s.executeCanvasRun(ctx, req, run, plan, flowRunID, nodeRuns)
	})
	if err != nil {
		output := map[string]any{
			"run_id":     run.ID,
			"request_id": run.RequestID,
			"status":     teammodel.RunStatusFail,
			"error":      err.Error(),
		}
		if commitErr := finishWorkspaceRun(ctx, run.ID, teammodel.RunStatusFail, output, err.Error()); commitErr != nil {
			reportWorkspacePersistenceError(run.ID, commitErr)
			return
		}
		s.writeWorkspaceRunResult(ctx, run, output, err.Error(), 2)
		return
	}
	switch canvasRunStatus(result) {
	case teammodel.RunStatusRunning:
		s.watchWorkspaceRun(ctx, run.ID, 0)
	case teammodel.RunStatusWaiting:
		syncWorkspaceExecutionStatus(ctx, run.ID)
	}
}

func (s WorkspaceService) executeCanvasRunnableNodes(ctx context.Context, req CanvasRunRequest, run *teammodel.Run, plan canvasExecutionPlan, runnableNodes []canvasRunNode, flowRunID uint64, nodeRuns map[string]uint64, existingResults []canvasNodeResult) (map[string]any, error) {
	if plan.Start.Type == "group" || isCanvasStoryboardScopedExecution(req.ExecutionScope) {
		return s.executeCanvasGroupRunnableNodes(ctx, req, run, plan, runnableNodes, flowRunID, nodeRuns, existingResults)
	}
	if len(runnableNodes) == 0 {
		return s.finishCanvasRunnableNodes(ctx, req, run, plan, teammodel.RunStatusSuccess, nil, existingResults, flowRunID), nil
	}

	results := make([]canvasNodeResult, 0, len(existingResults)+len(runnableNodes))
	results = append(results, existingResults...)
	status := "success"
	var lastPayload map[string]any
	executedGroups := map[string]bool{}
	if len(results) > 0 {
		lastPayload = results[len(results)-1].Payload
	}
	for _, node := range runnableNodes {
		if node.GroupID != "" {
			if executedGroups[node.GroupID] {
				continue
			}
			executedGroups[node.GroupID] = true
			batch := s.executeCanvasGroupNodeBatch(
				ctx,
				req,
				run,
				plan,
				canvasRunnableNodesInGroup(runnableNodes, node.GroupID),
				flowRunID,
				nodeRuns,
				results,
			)
			results = batch.Results
			lastPayload = batch.LastPayload
			status = batch.Status
			if canvasRunShouldStop(status) {
				break
			}
			continue
		}
		execution := s.executeCanvasRunnableNode(ctx, req, run, plan, node, flowRunID, nodeRuns[node.ID], results)
		lastPayload = execution.Payload
		results = append(results, canvasNodeResult{
			NodeKey: node.ID,
			Payload: execution.Payload,
		})
		status = execution.Status
		if execution.Err != nil {
			break
		}
		if canvasRunShouldStop(status) {
			break
		}
	}
	return s.finishCanvasRunnableNodes(ctx, req, run, plan, status, lastPayload, results, flowRunID), nil
}

func (s WorkspaceService) finishCanvasRunnableNodes(
	ctx context.Context,
	req CanvasRunRequest,
	run *teammodel.Run,
	plan canvasExecutionPlan,
	status string,
	lastPayload map[string]any,
	results []canvasNodeResult,
	flowRunID uint64,
) map[string]any {
	if workspaceRunCanceled(ctx, run.ID) {
		status = teammodel.RunStatusCanceled
		lastPayload = map[string]any{
			"run_id":     run.ID,
			"request_id": run.RequestID,
			"status":     teammodel.RunStatusCanceled,
		}
	}
	summary := canvasRunSummary(req, status, run, lastPayload, results, canvasRunPlan(plan), flowRunID)
	if plan.Start.Type == "group" {
		summary["output"] = canvasGroupRunOutput(plan, results)
	}
	summary["node_runs"] = workspaceNodeRunPayloads(ctx, run.ID)
	errorText := textValue(valueAtPath(lastPayload, "error"))
	if err := finishWorkspaceRun(ctx, run.ID, status, summary, errorText); err != nil {
		reportWorkspacePersistenceError(run.ID, err)
		return map[string]any{"run_id": run.ID, "request_id": run.RequestID, "status": teammodel.RunStatusRunning}
	}
	resultStatus := 1
	if status == teammodel.RunStatusFail || status == teammodel.RunStatusCanceled {
		resultStatus = 2
	}
	if status != teammodel.RunStatusRunning && status != teammodel.RunStatusPending {
		s.writeWorkspaceRunResult(ctx, run, summary, errorText, resultStatus)
	}
	return summary
}

type canvasRunnableNodeResult struct {
	Node    canvasRunNode
	Payload map[string]any
	Status  string
	Err     error
}

func (s WorkspaceService) executeCanvasRunnableNode(
	ctx context.Context,
	req CanvasRunRequest,
	run *teammodel.Run,
	plan canvasExecutionPlan,
	node canvasRunNode,
	flowRunID uint64,
	nodeRunID uint64,
	results []canvasNodeResult,
) canvasRunnableNodeResult {
	if workspaceRunCanceled(ctx, run.ID) {
		return s.canceledCanvasRunnableNodeResult(ctx, req, run, node, nodeRunID)
	}
	inputContext, _, _ := canvasNodePreviousOutput(ctx, run.ProjectID, req, node.ID, results)
	// Store the shared image definition before submission so recovery uses the
	// same definition even if the story is edited while the model is running.
	var preparationErr error
	if node.Type == "power" && canvasStorySettingGroup(canvasStoryboardSourceNodeID(node), req.Canvas) != nil {
		node, preparationErr = prepareCanvasStoryboardProductionNode(ctx, run.ProjectID, req.Canvas, node)
	}
	childRequestID := canvasChildRequestID(run.RequestID, node.ID)
	if canvasStorySettingShareable(req, node) {
		childRequestID = ""
	}
	if err := recordWorkspaceNodeExecution(ctx, workspaceNodeExecution{
		ExecutionID:    workspaceExecutionIDByRunID(ctx, run.ID),
		ProjectID:      run.ProjectID,
		CanvasID:       req.CanvasID,
		AssetCateID:    firstUint64(node.AssetCateID, req.AssetCateID),
		RunID:          run.ID,
		FlowRunID:      flowRunID,
		NodeRunID:      nodeRunID,
		RequestID:      run.RequestID,
		NodeKey:        node.ID,
		NodeType:       node.Type,
		FunctionKey:    node.FunctionKey,
		ChildRequestID: childRequestID,
		Status:         teammodel.RunStatusRunning,
		NodeRunInput:   map[string]any{"input": req.Input, "node": canvasRunNodeInput(node), "previous_output": inputContext, "execution_plan": canvasRunPlan(plan), "workspace_run_id": run.ID},
		Input:          map[string]any{"input": req.Input, "node": canvasRunNodeInput(node), "previous_output": inputContext},
		StartedAt:      time.Now(),
	}); err != nil {
		payload := canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
			"status": teammodel.RunStatusFail,
			"error":  err.Error(),
		})
		reportWorkspacePersistenceError(run.ID, err)
		payload["status"] = teammodel.RunStatusRunning
		return canvasRunnableNodeResult{Node: node, Payload: payload, Status: teammodel.RunStatusRunning, Err: err}
	}
	trackWorkspaceNodeChildRun(
		ctx,
		run.ProjectID,
		run.ID,
		nodeRunID,
		node.ID,
		0,
		childRequestID,
	)
	s.writeWorkspaceNodeEvent(ctx, run, node, nodeRunID, "node_started", teammodel.RunStatusRunning, nil)
	if workspaceRunCanceled(ctx, run.ID) {
		return s.canceledCanvasRunnableNodeResult(ctx, req, run, node, nodeRunID)
	}
	var payload map[string]any
	runErr := preparationErr
	if runErr == nil {
		payload, runErr = s.runCanvasNode(ctx, run.ProjectID, req, run, node, nodeRunID, results)
	}
	if workspaceRunCanceled(ctx, run.ID) {
		return s.canceledCanvasRunnableNodeResult(ctx, req, run, node, nodeRunID)
	}
	if payload == nil {
		payload = map[string]any{}
	}
	var handoff *bottask.ExecutionHandoff
	if errors.As(runErr, &handoff) {
		payload["status"] = teammodel.RunStatusRunning
		return canvasRunnableNodeResult{Node: node, Payload: payload, Status: teammodel.RunStatusRunning, Err: runErr}
	}
	status := canvasRunStatus(payload)
	if runErr != nil {
		status = teammodel.RunStatusFail
		payload["error"] = runErr.Error()
		if recordErr := s.recordCanvasNodeRunResult(ctx, req, run, node, nodeRunID, status, payload, runErr); recordErr != nil {
			reportWorkspacePersistenceError(run.ID, recordErr)
			payload["status"] = teammodel.RunStatusRunning
			return canvasRunnableNodeResult{Node: node, Payload: payload, Status: teammodel.RunStatusRunning}
		}
		s.writeWorkspaceNodeEvent(ctx, run, node, nodeRunID, "node_finished", status, payload)
		return canvasRunnableNodeResult{Node: node, Payload: payload, Status: status, Err: runErr}
	}
	if recordErr := s.recordCanvasNodeRunResult(ctx, req, run, node, nodeRunID, status, payload, nil); recordErr != nil {
		reportWorkspacePersistenceError(run.ID, recordErr)
		payload["status"] = teammodel.RunStatusRunning
		return canvasRunnableNodeResult{Node: node, Payload: payload, Status: teammodel.RunStatusRunning}
	}
	if status == teammodel.RunStatusWaiting {
		s.writeWorkspaceNodeEvent(ctx, run, node, nodeRunID, "waiting", status, payload)
	} else if status != teammodel.RunStatusRunning && status != teammodel.RunStatusPending {
		s.writeWorkspaceNodeEvent(ctx, run, node, nodeRunID, "node_finished", status, payload)
	}
	return canvasRunnableNodeResult{Node: node, Payload: payload, Status: status}
}

func (s WorkspaceService) canceledCanvasRunnableNodeResult(
	ctx context.Context,
	req CanvasRunRequest,
	run *teammodel.Run,
	node canvasRunNode,
	nodeRunID uint64,
) canvasRunnableNodeResult {
	payload := canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
		"status": teammodel.RunStatusCanceled,
	})
	if err := s.recordCanvasNodeRunResult(ctx, req, run, node, nodeRunID, teammodel.RunStatusCanceled, payload, nil); err != nil {
		payload["record_error"] = err.Error()
		reportWorkspacePersistenceError(run.ID, err)
		return canvasRunnableNodeResult{
			Node: node, Payload: payload, Status: teammodel.RunStatusCanceled, Err: err,
		}
	}
	s.writeWorkspaceNodeEvent(ctx, run, node, nodeRunID, "node_finished", teammodel.RunStatusCanceled, payload)
	return canvasRunnableNodeResult{
		Node:    node,
		Payload: payload,
		Status:  teammodel.RunStatusCanceled,
	}
}

func (s WorkspaceService) recordCanvasNodeRunResult(ctx context.Context, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, status string, payload map[string]any, runErr error) error {
	executionStatus := status
	if runErr != nil {
		executionStatus = teammodel.RunStatusFail
	}
	storedPayload := compactWorkspaceNodePayload(node, payload)
	nodeRun := firstCanvasNodeResult(storedPayload)
	errorText := firstText(
		nodeRun["error"],
		valueAtPath(nodeRun, "result", "error"),
		storedPayload["error"],
		payload["error"],
	)
	if runErr != nil {
		errorText = runErr.Error()
	}
	if nodeRunID > 0 {
		nodeRun["node_run_id"] = nodeRunID
	}
	assetID, versionID := nodeExecutionAssetRefs(payload)
	approval := canvasPayloadApproval(payload)
	nodeExecution := workspaceNodeExecution{
		ExecutionID:    workspaceExecutionIDByRunID(ctx, run.ID),
		ProjectID:      run.ProjectID,
		CanvasID:       req.CanvasID,
		AssetCateID:    firstUint64(node.AssetCateID, req.AssetCateID),
		RunID:          run.ID,
		FlowRunID:      firstUint64(uint64Value(payload["flow_run_id"]), workspaceFlowRunID(ctx, run.ID)),
		NodeRunID:      nodeRunID,
		AgentRunID:     uint64Value(nodeRun["agent_run_id"]),
		RequestID:      run.RequestID,
		NodeKey:        node.ID,
		NodeType:       node.Type,
		FunctionKey:    node.FunctionKey,
		Status:         executionStatus,
		Input:          map[string]any{"input": req.Input, "node": canvasRunNodeInput(node)},
		Output:         storedPayload,
		Error:          errorText,
		AssetID:        assetID,
		VersionID:      versionID,
		ChildRunID:     uint64Value(firstPresent(payload["child_run_id"], nodeRun["child_run_id"])),
		ChildRequestID: firstText(payload["child_request_id"], nodeRun["child_request_id"]),
		ApprovalID:     uint64Value(firstPresent(valueAtPath(approval, "id"), payload["approval_id"], nodeRun["approval_id"], valueAtPath(nodeRun, "approval", "id"))),
	}
	if executionStatus != teammodel.RunStatusRunning && executionStatus != teammodel.RunStatusPending {
		nodeExecution.FinishedAt = time.Now()
	}
	if err := recordWorkspaceNodeExecution(ctx, nodeExecution); err != nil {
		return err
	}
	if node.Type == "agent" && node.AgentID > 0 && executionStatus == teammodel.RunStatusSuccess {
		appendWorkspaceAgentMemory(ctx, workspaceAgentMemoryEntry{
			ProjectID:   run.ProjectID,
			CanvasID:    req.CanvasID,
			AssetCateID: firstUint64(node.AssetCateID, req.AssetCateID),
			AgentID:     node.AgentID,
			NodeKey:     node.ID,
			Role:        "assistant",
			Content:     firstPresent(nodeRun["output"], payload["output"], payload),
			RunID:       run.ID,
			NodeRunID:   nodeRunID,
			AgentRunID:  uint64Value(nodeRun["agent_run_id"]),
		})
	}
	return nil
}

func compactWorkspaceNodePayload(node canvasRunNode, payload map[string]any) map[string]any {
	if node.Type != "flow" || payload == nil {
		return payload
	}
	nodeResult := firstCanvasNodeResult(payload)
	output := firstPresent(nodeResult["output"], payload["output"], valueAtPath(payload, "run", "output"))
	compactNodeResult := map[string]any{
		"node_key":         firstText(nodeResult["node_key"], node.ID),
		"node_type":        firstText(nodeResult["node_type"], node.Type),
		"function_key":     firstText(nodeResult["function_key"], node.FunctionKey),
		"node_run_id":      uint64Value(nodeResult["node_run_id"]),
		"run_id":           uint64Value(nodeResult["run_id"]),
		"request_id":       firstText(nodeResult["request_id"], payload["request_id"]),
		"flow_run_id":      firstUint64(uint64Value(nodeResult["flow_run_id"]), uint64Value(payload["flow_run_id"])),
		"release_id":       firstUint64(uint64Value(nodeResult["release_id"]), uint64Value(payload["release_id"])),
		"child_run_id":     firstUint64(uint64Value(nodeResult["child_run_id"]), uint64Value(payload["child_run_id"])),
		"child_request_id": firstText(nodeResult["child_request_id"], payload["child_request_id"]),
		"status":           firstText(nodeResult["status"], payload["status"]),
		"error":            firstText(nodeResult["error"], payload["error"]),
		"output":           output,
		"asset":            firstPresent(nodeResult["asset"], payload["asset"]),
		"version":          firstPresent(nodeResult["version"], payload["version"], valueAtPath(payload, "asset", "version")),
		"persists_result":  boolValue(firstPresent(nodeResult["persists_result"], mapValue(payload["asset"]) != nil || mapValue(payload["version"]) != nil)),
		"agent_run_id":     uint64Value(nodeResult["agent_run_id"]),
	}
	assignCanvasNodeResultAssetRefs(compactNodeResult, payload)
	if approval := canvasPayloadApproval(payload); approval != nil {
		compactNodeResult["approval"] = approval
	}
	if interaction := canvasPayloadInteraction(payload); interaction != nil {
		compactNodeResult["interaction"] = interaction
	}
	compact := map[string]any{
		"run_id":           uint64Value(payload["run_id"]),
		"request_id":       textValue(payload["request_id"]),
		"flow_run_id":      uint64Value(payload["flow_run_id"]),
		"release_id":       uint64Value(payload["release_id"]),
		"child_run_id":     firstUint64(uint64Value(payload["child_run_id"]), uint64Value(compactNodeResult["child_run_id"])),
		"child_request_id": firstText(payload["child_request_id"], compactNodeResult["child_request_id"]),
		"status":           firstText(payload["status"], compactNodeResult["status"]),
		"error":            firstText(payload["error"], compactNodeResult["error"]),
		"executed":         intValue(firstPresent(payload["executed"], 1)),
		"output":           output,
		"node_results":     []map[string]any{compactNodeResult},
	}
	if compact["status"] == teammodel.RunStatusWaiting {
		compact["pending_node"] = compactNodeResult
	}
	return compact
}

func (s WorkspaceService) runCanvasNode(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, results []canvasNodeResult) (map[string]any, error) {
	if node.FunctionKey == canvasFunctionProduceShortFilm && req.ExecutionScope == canvasExecutionScopeShortFilm {
		return s.runCanvasShortFilmProduction(ctx, req, run, node, nodeRunID, results)
	}
	previousOutput, mediaReferences, err := canvasNodePreviousOutput(ctx, projectID, req, node.ID, results)
	if err != nil {
		return nil, err
	}
	switch node.Type {
	case "asset":
		return canvasAssetRunPayload(ctx, projectID, req, run, node, nodeRunID), nil
	case "power":
		return s.runCanvasPowerNode(ctx, projectID, req, run, node, nodeRunID, previousOutput, mediaReferences, results)
	case "agent":
		return s.runCanvasAgentNode(ctx, projectID, req, run, node, nodeRunID, previousOutput, mediaReferences)
	case "flow":
		return s.runCanvasFlowNode(ctx, projectID, req, run, node, nodeRunID, previousOutput)
	case "function":
		return s.runCanvasFunctionNode(ctx, projectID, req, run, node, nodeRunID, previousOutput)
	default:
		return nil, fmt.Errorf("节点类型不支持执行")
	}
}

func (s WorkspaceService) runCanvasPowerNode(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, previousOutput any, mediaReferences []energoninput.MediaReference, results []canvasNodeResult) (map[string]any, error) {
	if node.PowerID == 0 && node.PowerKey == "" {
		return nil, fmt.Errorf("能力节点未配置能力")
	}
	node, err := normalizeCanvasStoryboardRunNode(node)
	if err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	node, err = prepareCanvasStoryboardProductionNode(ctx, projectID, req.Canvas, node)
	if err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	if ref := mapValue(node.StoryboardItem["bound_first_frame"]); canvasStoryboardItemType(node) == "shot_image" && ref != nil {
		asset, content, err := resolveCanvasReference(ctx, projectID, canvasPromptReference{ReferenceType: canvasReferenceTypeAsset, ReferenceID: uint64Value(ref["asset_id"]), VersionID: uint64Value(ref["version_id"])})
		if err != nil {
			return nil, err
		}
		if len(botprotocol.ExtractPrimaryMediaURLs(content, botprotocol.MediaTypeImage)) == 0 {
			return nil, fmt.Errorf("首帧资产缺少图片")
		}
		return canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{"status": "success", "output": content, "asset": asset}), nil
	}
	if err := validateCanvasChapterDependency(ctx, projectID, node, req.Canvas); err != nil {
		return nil, err
	}
	mediaReferences, continuation, err := prepareCanvasStoryboardContinuation(ctx, projectID, req, node, results, mediaReferences)
	if err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	mediaReferences, err = prepareCanvasStoryboardVideoReferences(node, mediaReferences)
	if err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	previousOutput = stripCanvasStoryboardDerivedContext(node, req.Canvas, previousOutput)
	input := mergeCanvasPromptInputWithReferences(req.Input, previousOutput, node.ComposerPrompt, mediaReferences)
	if continuation != nil {
		input["storyboard_continuation"] = continuation
	}
	if err := validateCanvasStorySettingReferences(ctx, projectID, node, req.Canvas, nil, results); err != nil {
		return nil, err
	}
	if err := applyCanvasStorySettingInput(ctx, projectID, input, node, req.Canvas); err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	applyCanvasSettingSourceInput(input, node, previousOutput)
	rewriteScreenplay := textValue(req.Input["_storyboard_action"]) == "screenplay" && textValue(req.Input["manual_node_id"]) == node.ID
	if err := applyCanvasScreenplayInput(ctx, projectID, input, node, req.Canvas, rewriteScreenplay); err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	if err := applyCanvasStoryboardVideoDurationOptions(ctx, input, node, req.Canvas); err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	if err := applyCanvasStoryboardReferenceInput(ctx, projectID, input, node); err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	if err := applyCanvasStoryboardLyricsSourceInput(ctx, projectID, req, input, node, previousOutput, results); err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	params := cloneInput(node.ParamValues)
	outputType := energonmodel.NormalizeOutputType(node.OutputType)
	if outputType == energonmodel.OutputTypeVideoCompose {
		compositionDraft := refreshCanvasVideoCompositionReferences(
			node,
			node.VideoComposition,
			results,
			req.Canvas,
		)
		composition, err := resolveCanvasVideoComposition(ctx, run.TeamID, compositionDraft)
		if err != nil {
			return nil, err
		}
		if canvasStoryboardSourceNodeID(node) != "" {
			composition["storyboard_voice_timing"] = true
		}
		params["composition"] = composition
		if len(sliceValue(params["videos"])) == 0 {
			params["videos"] = canvasVideoCompositionURLs(composition)
		}
	}
	if err := s.applyCanvasPowerParamBindings(
		ctx,
		projectID,
		req,
		node,
		previousOutput,
		results,
		params,
	); err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	mediaReferences, err = applyCanvasStoryboardDialogueVoiceReference(
		ctx,
		projectID,
		req,
		node,
		results,
		params,
		mediaReferences,
	)
	if err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	mediaReferences, err = applyCanvasStoryboardDialogueAudioInput(
		ctx,
		projectID,
		req,
		node,
		results,
		input,
		params,
		mediaReferences,
	)
	if err != nil {
		return nil, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	if canvasContextText(input["prompt"]) != "" && canvasContextText(params["prompt"]) == "" {
		delete(params, "prompt")
	}
	stage, err := s.runCanvasChapterScreenplay(ctx, projectID, req, run, node, nodeRunID, input, params, mediaReferences)
	// A new screenplay is a visible editing checkpoint. The next explicit run
	// reads this saved version and creates shots from the user's approved text.
	if err != nil || stage != nil {
		return canvasNodeRunPayload(req, run, node, nodeRunID, stage), err
	}
	if canvasStorySettingShareable(req, node) {
		owner, err := claimCanvasStorySettingAttempt(ctx, projectID, req, run, node, nodeRunID)
		if err != nil {
			return nil, err
		}
		if owner != nil {
			result, err := canvasSharedStorySettingResult(owner)
			return canvasNodeRunPayload(req, run, node, nodeRunID, result), err
		}
	}
	var result map[string]any
	if node.storyboardSheetFrame != "" {
		result = map[string]any{"status": teammodel.RunStatusSuccess, "output": map[string]any{"images": []string{node.storyboardSheetFrame}}}
	} else if shouldRunCanvasStoryboardPerLineEmotionSpeech(node, params) {
		result, err = s.runCanvasStoryboardEmotionDialogueSpeech(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			results,
			input,
			params,
			mediaReferences,
		)
	} else {
		result, err = s.runCanvasPowerRequests(
			ctx,
			projectID,
			req,
			run,
			node,
			nodeRunID,
			input,
			params,
			mediaReferences,
		)
	}
	if err != nil {
		if stage != nil {
			result = cloneInput(result)
			result["asset"], result["version"] = stage["asset"], stage["version"]
		}
		return canvasNodeRunPayload(req, run, node, nodeRunID, result), err
	}
	result, err = postprocessCanvasStoryboardMasterSpeech(ctx, req, node, result)
	if err != nil {
		return canvasNodeRunPayload(req, run, node, nodeRunID, result), err
	}
	result, err = s.saveWorkspaceCanvasMaterial(ctx, projectID, req, run, node, nodeRunID, result)
	return canvasNodeRunPayload(req, run, node, nodeRunID, result), err
}

func (s WorkspaceService) runCanvasAgentNode(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, previousOutput any, mediaReferences []energoninput.MediaReference) (map[string]any, error) {
	if node.AgentID == 0 {
		return nil, fmt.Errorf("智能体节点未配置智能体")
	}
	input := mergeCanvasChatInputWithReferences(req.Input, previousOutput, node.ComposerPrompt, mediaReferences)
	delete(input, "workspace_agent_history")
	applyCanvasAgentTurnInput(input, req.Input)
	if node.RoleID > 0 {
		input["role_id"] = node.RoleID
	}
	if len(mediaReferences) > 0 {
		input["text"] = energoninput.AppendMediaReferenceIndex(
			canvasContextText(input["text"]),
			mediaReferences,
		)
	}
	assetCateID := firstUint64(node.AssetCateID, req.AssetCateID)
	history := workspaceAgentHistory(ctx, projectID, req.CanvasID, node.ID, node.AgentID)
	result, err := s.project.RunCanvasAgent(ctx, projectID, CanvasAgentRunRequest{
		FlowID:          node.FlowID,
		CanvasID:        req.CanvasID,
		AssetCateID:     assetCateID,
		NodeKey:         node.ID,
		NodeName:        node.Title,
		RoleID:          node.RoleID,
		AgentID:         node.AgentID,
		RequestID:       canvasChildRequestID(req.RequestID, node.ID),
		Input:           input,
		MediaReferences: mediaReferences,
		History:         history,
		OnStream: func(payload map[string]any) {
			s.forwardWorkspaceNodeStream(ctx, run, node, nodeRunID, payload)
		},
	})
	if err != nil {
		return canvasNodeRunPayload(req, run, node, nodeRunID, result), err
	}
	agentRunID := uint64Value(result["run_id"])
	result["agent_run_id"] = agentRunID
	result, err = s.saveWorkspaceCanvasMaterial(ctx, projectID, req, run, node, nodeRunID, result)
	if err != nil {
		return canvasNodeRunPayload(req, run, node, nodeRunID, result), err
	}
	if canvasRunStatus(result) == teammodel.RunStatusCanceled {
		return canvasNodeRunPayload(req, run, node, nodeRunID, result), nil
	}
	appendWorkspaceAgentMemory(ctx, workspaceAgentMemoryEntry{
		ProjectID:   projectID,
		CanvasID:    req.CanvasID,
		AssetCateID: assetCateID,
		AgentID:     node.AgentID,
		NodeKey:     node.ID,
		Role:        "user",
		Content:     workspaceAgentUserInput(input),
		RunID:       run.ID,
		NodeRunID:   nodeRunID,
		AgentRunID:  agentRunID,
	})
	return canvasNodeRunPayload(req, run, node, nodeRunID, result), nil
}

func applyCanvasAgentTurnInput(input map[string]any, base map[string]any) {
	turn := mapValue(base["_agent_turn_input"])
	delete(input, "_agent_turn_input")
	if len(turn) == 0 {
		return
	}
	for key, value := range turn {
		input[key] = value
	}
	if content := mapValue(turn["content"]); content != nil {
		if response := mapValue(content["interaction_response"]); response != nil {
			input["interaction_response"] = response
		}
		delete(input, "content")
	}
}

func (s WorkspaceService) runCanvasFlowNode(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, previousOutput any) (map[string]any, error) {
	if node.FlowID == 0 {
		return nil, fmt.Errorf("流程节点未配置流程")
	}
	result, err := s.project.RunFlow(ctx, projectID, teamservice.RunRequest{
		FlowID:    node.FlowID,
		RequestID: canvasChildRequestID(req.RequestID, node.ID),
		Input:     mergeCanvasPromptInput(req.Input, previousOutput, node.ComposerPrompt),
		Mode:      "flow",
	})
	if err != nil {
		return canvasNodeRunPayload(req, run, node, nodeRunID, result), err
	}
	result = s.waitCanvasFlowNodeResult(ctx, projectID, req, run, node, nodeRunID, result)
	if canvasRunStatus(result) == teammodel.RunStatusSuccess {
		var saveErr error
		result, saveErr = s.saveWorkspaceCanvasMaterial(ctx, projectID, req, run, node, nodeRunID, result)
		if saveErr != nil {
			return canvasNodeRunPayload(req, run, node, nodeRunID, result), saveErr
		}
	}
	return canvasNodeRunPayload(req, run, node, nodeRunID, result), nil
}

func (s WorkspaceService) waitCanvasFlowNodeResult(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, started map[string]any) map[string]any {
	requestID := firstText(started["request_id"], canvasChildRequestID(req.RequestID, node.ID))
	runID := uint64Value(started["run_id"])
	if requestID == "" && runID == 0 {
		return started
	}
	status, err := s.project.WaitRunStatus(ctx, projectID, runID, requestID, time.Minute)
	if err != nil {
		return started
	}
	childRun := mapValue(status["run"])
	runStatus := textValue(childRun["status"])
	switch runStatus {
	case teammodel.RunStatusSuccess, teammodel.RunStatusFail, teammodel.RunStatusCanceled, teammodel.RunStatusWaiting:
		return s.canvasFlowStatusPayload(ctx, projectID, req, run, node, nodeRunID, status, runStatus)
	}
	return started
}

func (s WorkspaceService) canvasFlowStatusPayload(ctx context.Context, projectID uint64, req CanvasRunRequest, parentRun *teammodel.Run, node canvasRunNode, parentNodeRunID uint64, status map[string]any, runStatus string) map[string]any {
	run := mapValue(status["run"])
	nodeRun := latestWorkspaceChildNodeRun(status)
	output := firstPresent(valueAtPath(run, "output"), map[string]any{})
	asset, version := latestWorkspaceChildAsset(ctx, projectID, uint64Value(nodeRun["id"]))
	runID := uint64Value(run["id"])
	requestID := firstText(run["request_id"], canvasChildRequestID(req.RequestID, node.ID))
	releaseID := uint64Value(run["release_id"])
	nodeResult := map[string]any{
		"node_key":         node.ID,
		"node_type":        node.Type,
		"node_run_id":      firstUint64(parentNodeRunID, uint64Value(nodeRun["id"])),
		"run_id":           firstUint64(parentRunID(parentRun), runID),
		"child_run_id":     runID,
		"child_request_id": requestID,
		"request_id":       requestID,
		"release_id":       firstUint64(parentReleaseID(parentRun), releaseID),
		"status":           runStatus,
		"output":           output,
		"asset":            asset,
		"version":          version,
		"result": map[string]any{
			"output":       output,
			"status":       runStatus,
			"run_id":       runID,
			"child_run_id": runID,
			"request_id":   requestID,
			"release_id":   releaseID,
		},
		"persists_result": asset != nil || version != nil,
		"agent_run_id":    uint64Value(nodeRun["agent_run_id"]),
	}
	if approval := pendingWorkspaceApproval(status, uint64Value(nodeRun["id"])); approval != nil {
		nodeResult["approval"] = approval
		nodeResult["result"] = map[string]any{
			"output":       output,
			"status":       runStatus,
			"run_id":       runID,
			"child_run_id": runID,
			"request_id":   requestID,
			"release_id":   releaseID,
			"approval":     approval,
		}
	}
	if interaction := pendingWorkspaceInteraction(status, uint64Value(nodeRun["id"])); interaction != nil {
		nodeResult["interaction"] = interaction
		nodeResult["result"] = mergeMap(mapValue(nodeResult["result"]), map[string]any{
			"interaction": interaction,
		})
	}
	return map[string]any{
		"run_id":           firstUint64(parentRunID(parentRun), runID),
		"request_id":       firstText(parentRequestID(parentRun), requestID),
		"release_id":       firstUint64(parentReleaseID(parentRun), releaseID),
		"child_run_id":     uint64Value(run["id"]),
		"child_request_id": requestID,
		"status":           runStatus,
		"output":           output,
		"node_results":     []map[string]any{nodeResult},
	}
}

func (s WorkspaceService) runCanvasFunctionNode(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, previousOutput any) (map[string]any, error) {
	switch node.FunctionKey {
	case canvasFunctionDisplay:
		if previousOutput == nil {
			return nil, fmt.Errorf("展示节点没有可展示的上游结果")
		}
		return canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
			"status": "success",
			"output": previousOutput,
			"result": map[string]any{"output": previousOutput},
		}), nil
	case canvasFunctionSave:
		if previousOutput == nil {
			return nil, fmt.Errorf("保存节点没有可保存的上游结果")
		}
		if workspaceRunCanceled(ctx, run.ID) {
			return canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
				"status": teammodel.RunStatusCanceled,
			}), nil
		}
		assetCateID := firstUint64(node.AssetCateID, req.AssetCateID)
		if assetCateID == 0 {
			return canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
				"status": "success",
				"output": previousOutput,
				"result": map[string]any{"output": previousOutput},
			}), nil
		}
		result, err := s.project.SaveAsset(ctx, projectID, SaveAssetRequest{
			CanvasID:    req.CanvasID,
			AssetCateID: assetCateID,
			FlowID:      node.FlowID,
			RunID:       run.ID,
			NodeRunID:   nodeRunID,
			ReleaseID:   run.ReleaseID,
			RequestID:   run.RequestID,
			NodeKey:     node.ID,
			Source: map[string]any{
				"source_request_id": run.RequestID,
				"source_node_key":   node.ID,
				"source_node_type":  node.Type,
				"source_status":     "success",
			},
			Name:    workspaceCanvasAssetName(node),
			Kind:    firstText(node.Kind, assetmodel.KindRichText),
			Role:    assetmodel.RoleWork,
			Content: previousOutput,
		})
		if err != nil {
			return nil, err
		}
		asset := mapValue(result["asset"])
		return canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
			"status":  "success",
			"output":  firstPresent(valueAtPath(asset, "version", "content"), previousOutput),
			"asset":   asset,
			"version": mapValue(asset["version"]),
			"result": map[string]any{
				"output": firstPresent(valueAtPath(asset, "version", "content"), previousOutput),
				"asset":  asset,
			},
		}), nil
	default:
		return nil, fmt.Errorf("当前功能节点不支持自动执行")
	}
}

func parseCanvasRunGraph(canvas map[string]any) ([]canvasRunNode, []canvasRunEdge, error) {
	nodesRaw, _ := canvas["nodes"].([]any)
	edgesRaw, _ := canvas["edges"].([]any)
	nodes := make([]canvasRunNode, 0, len(nodesRaw))
	for _, raw := range nodesRaw {
		row := mapValue(raw)
		outputType := firstText(row["output_type"], valueAtPath(row, "power", "output_type"))
		storyboardWorkType := ""
		storyboardMinShotDuration := 0
		var storyboardReferencesInput any
		var err error
		if energonmodel.NormalizeOutputType(outputType) == energonmodel.OutputTypeStoryboard {
			storyboardWorkType = textValue(valueAtPath(row, "composer_draft", "storyboard_work_type"))
			storyboardReferencesInput = valueAtPath(row, "composer_draft", "storyboard_references")
			storyboardMinShotDuration, err = energonmodel.NormalizeStoryboardMinShotDuration(
				valueAtPath(row, "composer_draft", energonmodel.StoryboardMinShotDurationKey),
			)
			if err != nil {
				return nil, nil, fmt.Errorf("节点“%s”：%w", firstText(row["title"], row["id"]), err)
			}
		}
		storyboardItem := mapValue(firstPresent(row["storyboard_item"], row["storyboardItem"]))
		sourceRequirements, err := canvasStoryboardSourceRequirements(storyboardItem)
		if err != nil {
			return nil, nil, fmt.Errorf("节点“%s”：%w", firstText(row["title"], row["id"]), err)
		}
		multiImageMode, err := normalizeCanvasMultiImageMode(
			textValue(valueAtPath(row, "composer_draft", "multi_image_mode")),
		)
		if err != nil {
			return nil, nil, fmt.Errorf("节点“%s”：%w", firstText(row["title"], row["id"]), err)
		}
		paramBindings, err := parseCanvasParamBindings(
			valueAtPath(row, "composer_draft", "param_bindings"),
		)
		if err != nil {
			return nil, nil, fmt.Errorf(
				"节点“%s”的参数绑定无效：%w",
				firstText(row["title"], row["id"]),
				err,
			)
		}
		node := canvasRunNode{
			ID:                        textValue(row["id"]),
			Type:                      textValue(row["type"]),
			Title:                     textValue(row["title"]),
			Kind:                      textValue(row["kind"]),
			OutputType:                outputType,
			GroupID:                   textValue(row["group_id"]),
			GroupOrigin:               textValue(valueAtPath(row, "group", "origin")),
			AssetCateID:               uint64Value(row["asset_cate_id"]),
			FunctionKey:               textValue(valueAtPath(row, "function_option", "key")),
			FlowID:                    uint64Value(valueAtPath(row, "flow", "id")),
			PowerID:                   uint64Value(valueAtPath(row, "power", "id")),
			PowerKey:                  textValue(valueAtPath(row, "power", "key")),
			PowerKind:                 textValue(valueAtPath(row, "power", "kind")),
			AgentID:                   uint64Value(valueAtPath(row, "role", "agent_id")),
			RoleID:                    uint64Value(valueAtPath(row, "role", "id")),
			Asset:                     mapValue(row["asset"]),
			AssetID:                   uint64Value(valueAtPath(row, "asset", "id")),
			AssetVersionID:            uint64Value(valueAtPath(row, "asset", "version_id")),
			ComposerPrompt:            textValue(valueAtPath(row, "composer_draft", "prompt")),
			StoryboardPromptOverride:  textValue(valueAtPath(row, "composer_draft", "storyboard_prompt_override")),
			PromptContent:             mapValue(valueAtPath(row, "composer_draft", "prompt_content")),
			MultiImageMode:            multiImageMode,
			VideoComposition:          mapValue(valueAtPath(row, "composer_draft", "video_composition")),
			StoryboardItem:            storyboardItem,
			StoryboardWorkType:        storyboardWorkType,
			StoryboardMinShotDuration: storyboardMinShotDuration,
			StoryboardRangeStartMS:    valueAtPath(row, "composer_draft", energonmodel.StoryboardRangeStartMSKey),
			StoryboardRangeEndMS:      valueAtPath(row, "composer_draft", energonmodel.StoryboardRangeEndMSKey),
			StoryboardLyricsSourceID:  textValue(valueAtPath(row, "composer_draft", "storyboard_lyrics_source_node_id")),
			StoryboardReferencesInput: storyboardReferencesInput,
			SelectedTarget:            uint64Value(valueAtPath(row, "composer_draft", "selected_target_id")),
			ParamValues:               mapValue(valueAtPath(row, "composer_draft", "param_values")),
			ParamBindings:             paramBindings,
			SourceRequirements:        sourceRequirements,
		}
		if node.Type == "power" && node.PowerKind != "" {
			node.Kind = node.PowerKind
		}
		node.PersistsResult = canvasRunNodePersistsResult(node.Type, node.FunctionKey)
		if node.ID == "" || node.Type == "" {
			return nil, nil, fmt.Errorf("画布节点格式错误")
		}
		nodes = append(nodes, node)
	}
	enrichCanvasRunNodeContext(nodes)
	edges := make([]canvasRunEdge, 0, len(edgesRaw))
	for _, raw := range edgesRaw {
		row := mapValue(raw)
		if !canvasEdgeRuns(row) {
			continue
		}
		edge := canvasRunEdge{
			ID:          textValue(row["id"]),
			From:        textValue(firstPresent(row["from"], row["source"])),
			To:          textValue(firstPresent(row["to"], row["target"])),
			LogicalFrom: textValue(firstPresent(row["logical_from"], row["logicalFrom"])),
			LogicalTo:   textValue(firstPresent(row["logical_to"], row["logicalTo"])),
			Purpose:     canvasEdgePurposeValue(row),
			MediaUsage:  textValue(firstPresent(row["media_usage"], row["mediaUsage"])),
		}
		if edge.From != "" && edge.To != "" {
			edges = append(edges, edge)
		}
	}
	return nodes, edges, nil
}

func canvasStoryboardSourceRequirements(item map[string]any) (map[string][]string, error) {
	if textValue(firstPresent(item["item_type"], item["itemType"])) != "shot" {
		return nil, nil
	}
	raw, exists := item["required_duration_values"]
	if !exists {
		raw = item["requiredDurationValues"]
	}
	values := sliceValue(raw)
	if len(values) == 0 {
		return nil, nil
	}
	seconds := make([]int, 0, len(values))
	seen := make(map[int]struct{}, len(values))
	for _, value := range values {
		duration, ok := storyboardInteger(value)
		if !ok || duration < energonmodel.StoryboardAbsoluteMinShotDuration {
			return nil, fmt.Errorf("视频模型时长要求无效")
		}
		if _, exists := seen[duration]; exists {
			continue
		}
		seen[duration] = struct{}{}
		seconds = append(seconds, duration)
	}
	sort.Ints(seconds)
	required := make([]string, 0, len(seconds))
	for _, duration := range seconds {
		required = append(required, fmt.Sprint(duration))
	}
	return map[string][]string{energonmodel.ParamDurationKey: required}, nil
}

func enrichCanvasRunNodeContext(nodes []canvasRunNode) {
	nodesByID := canvasRunNodeMap(nodes)
	for index := range nodes {
		node := &nodes[index]
		if group := nodesByID[strings.TrimSpace(node.GroupID)]; group.ID != "" {
			node.GroupTitle = canvasRunNodeTitle(group)
		}
		sourceNodeID := firstText(
			node.StoryboardItem["source_node_id"],
			node.StoryboardItem["sourceNodeId"],
		)
		if storyboard := nodesByID[sourceNodeID]; storyboard.ID != "" {
			node.StoryboardTitle = canvasRunNodeTitle(storyboard)
		}
	}
}

func filterRunnableCanvasNodes(nodes []canvasRunNode) []canvasRunNode {
	result := make([]canvasRunNode, 0, len(nodes))
	for _, node := range nodes {
		if isRunnableCanvasNode(node) {
			result = append(result, node)
		}
	}
	return result
}

func previousCanvasOutput(ctx context.Context, projectID uint64, nodeID string, results []canvasNodeResult, canvas map[string]any) any {
	return previousCanvasOutputExcluding(ctx, projectID, nodeID, results, canvas, nil)
}

func previousCanvasOutputExcluding(
	ctx context.Context,
	projectID uint64,
	nodeID string,
	results []canvasNodeResult,
	canvas map[string]any,
	excludedUpstreamIDs map[string]bool,
) any {
	edges := upstreamCanvasEdges(nodeID, canvas)
	if len(edges) == 0 {
		if len(excludedUpstreamIDs) > 0 {
			return nil
		}
		return lastCanvasOutput(results, "")
	}
	outputs := make([]any, 0, len(edges))
	targetGroupID := textValue(canvasNodeByID(nodeID, canvas)["group_id"])
	groupSources := map[string][]map[string]any{}
	groupOrder := make([]string, 0)
	for _, edge := range edges {
		if edge.Purpose == canvasEdgePurposeStructure {
			continue
		}
		upstreamID := edge.From
		if excludedUpstreamIDs[upstreamID] {
			continue
		}
		upstreamNode := canvasNodeByID(upstreamID, canvas)
		if textValue(upstreamNode["type"]) == "group" {
			if output := canvasGroupPreviousOutput(ctx, projectID, upstreamID, results, canvas); output != nil {
				outputs = append(outputs, output)
			}
			continue
		}
		output := lastCanvasOutput(results, upstreamID)
		if output == nil {
			output = staticCanvasNodeOutput(ctx, projectID, upstreamID, canvas)
		}
		if output == nil {
			continue
		}
		upstreamGroupID := textValue(upstreamNode["group_id"])
		if upstreamGroupID != "" && upstreamGroupID != targetGroupID {
			if _, ok := groupSources[upstreamGroupID]; !ok {
				groupOrder = append(groupOrder, upstreamGroupID)
			}
			groupSources[upstreamGroupID] = append(
				groupSources[upstreamGroupID],
				canvasGroupOutputSource(upstreamNode, lastCanvasNodeResult(results, upstreamID), output),
			)
			continue
		}
		outputs = append(outputs, output)
	}
	for _, groupID := range groupOrder {
		outputs = append(outputs, map[string]any{
			"type":     "group_output",
			"group_id": groupID,
			"sources":  groupSources[groupID],
		})
	}
	if len(outputs) == 0 {
		return nil
	}
	if len(outputs) == 1 {
		return outputs[0]
	}
	return map[string]any{"sources": outputs}
}

func canvasNodePreviousOutput(ctx context.Context, projectID uint64, req CanvasRunRequest, nodeID string, results []canvasNodeResult) (any, []energoninput.MediaReference, error) {
	allowedSourceNodeIDs, referencesConfigured := canvasNodeReferenceSelection(nodeID, req.Canvas)
	referenceOutput, promptMediaReferences, err := canvasPromptReferenceOutput(ctx, projectID, nodeID, results, req.Canvas)
	if err != nil {
		return nil, nil, err
	}
	writingOutput, writingSourceIDs, err := canvasWritingEdgeOutput(ctx, projectID, nodeID, results, req.Canvas, allowedSourceNodeIDs, referencesConfigured)
	if err != nil {
		return nil, nil, err
	}
	referenceOutput = mergeCanvasContextOutputs(referenceOutput, writingOutput)
	connectedMediaReferences, err := canvasConnectedMediaReferences(
		ctx,
		projectID,
		nodeID,
		results,
		req.Canvas,
		allowedSourceNodeIDs,
		referencesConfigured,
	)
	if err != nil {
		return nil, nil, err
	}
	mediaReferences := mergeCanvasMediaReferences(promptMediaReferences, connectedMediaReferences)
	if req.SingleNode {
		if manualContext := manualCanvasInputContext(req.Input); manualContext != nil {
			manualContext = filterConfiguredCanvasContextSources(manualContext, allowedSourceNodeIDs, referencesConfigured)
			manualContext = excludeManualWritingSources(manualContext, writingSourceIDs)
			startNode := canvasNodeByID(req.StartNodeID, req.Canvas)
			excludedUpstreamIDs := manualCanvasContextNodeIDs(manualContext)
			for sourceID := range writingSourceIDs {
				excludedUpstreamIDs[sourceID] = true
			}
			if textValue(startNode["type"]) == "group" {
				excludedUpstreamIDs[req.StartNodeID] = true
			}
			previousOutput := previousCanvasOutputExcluding(
				ctx,
				projectID,
				nodeID,
				results,
				req.Canvas,
				excludedUpstreamIDs,
			)
			return mergeCanvasContextOutputs(
				manualContext,
				referenceOutput,
				filterConfiguredCanvasContextSources(previousOutput, allowedSourceNodeIDs, referencesConfigured),
			), mediaReferences, nil
		}
	}
	output := previousCanvasOutputExcluding(ctx, projectID, nodeID, results, req.Canvas, writingSourceIDs)
	output = filterConfiguredCanvasContextSources(output, allowedSourceNodeIDs, referencesConfigured)
	return mergeCanvasContextOutputs(referenceOutput, output), mediaReferences, nil
}

func canvasConnectedMediaReferences(
	ctx context.Context,
	projectID uint64,
	nodeID string,
	results []canvasNodeResult,
	canvas map[string]any,
	allowedSourceNodeIDs map[string]bool,
	referencesConfigured bool,
) ([]energoninput.MediaReference, error) {
	assetReferences, err := canvasConnectedAssetReferences(
		nodeID,
		results,
		canvas,
		allowedSourceNodeIDs,
		referencesConfigured,
	)
	if err != nil {
		return nil, err
	}
	if len(assetReferences) == 0 {
		return nil, nil
	}
	project, err := requireProject(ctx, projectID)
	if err != nil {
		return nil, err
	}
	assetIDs := make([]uint64, 0, len(assetReferences))
	for _, reference := range assetReferences {
		assetIDs = append(assetIDs, reference.ReferenceID)
	}
	resolved, err := assetservice.NewService().RequireCanvasCurrentReferences(ctx, project.TeamID, assetIDs)
	if err != nil {
		return nil, fmt.Errorf("读取连线参考素材失败: %w", err)
	}
	mediaReferences := make([]energoninput.MediaReference, 0, len(assetReferences))
	for _, reference := range assetReferences {
		if reference.MediaExcluded {
			continue
		}
		current, ok := resolved[reference.ReferenceID]
		if !ok {
			continue
		}
		if _, writing := assetservice.WritingDocument(current.Content); writing {
			continue
		}
		connectedReferences := energoninput.MediaReferencesFromContent(
			"asset",
			current.Asset.ID,
			current.Asset.Kind,
			current.Content,
			reference.Usage,
		)
		connectedReferences = filterCanvasConnectedMediaReferences(connectedReferences)
		connectedReferences, err = energoninput.SelectMediaReferences(
			connectedReferences,
			canvasMediaReferenceSelection(reference),
		)
		if err != nil {
			return nil, fmt.Errorf("连线参考素材“%s”：%w", firstText(current.Asset.Name, reference.Label), err)
		}
		if len(connectedReferences) == 0 {
			if canvasConnectedReferenceRequiresMedia(current.Asset.Kind, reference.Usage) {
				return nil, fmt.Errorf("连线参考素材“%s”没有可用的媒体内容", firstText(current.Asset.Name, reference.Label))
			}
			continue
		}
		for index := range connectedReferences {
			// A canvas edge is an explicit user reference. It must never be
			// silently discarded when the selected service cannot bind it.
			connectedReferences[index].Label = firstText(current.Asset.Name, reference.Label)
			connectedReferences[index].Required = true
		}
		mediaReferences = append(mediaReferences, connectedReferences...)
	}
	return mediaReferences, nil
}

func filterCanvasConnectedMediaReferences(references []energoninput.MediaReference) []energoninput.MediaReference {
	result := make([]energoninput.MediaReference, 0, len(references))
	for _, reference := range references {
		if !strings.EqualFold(strings.TrimSpace(reference.Kind), botprotocol.MediaTypeFile) ||
			botprotocol.IsMediaReferenceURL(reference.URL) {
			result = append(result, reference)
		}
	}
	return result
}

func canvasConnectedAssetReferences(
	nodeID string,
	results []canvasNodeResult,
	canvas map[string]any,
	allowedSourceNodeIDs map[string]bool,
	referencesConfigured bool,
) ([]canvasPromptReference, error) {
	result := make([]canvasPromptReference, 0)
	visitedSources := map[string]bool{}
	usedAssets := map[string]bool{}
	promptEdgeReferences := canvasPromptEdgeReferences(nodeID, canvas)
	groupMembers := canvasGroupMemberNodeIDs(canvas)
	var appendSource func(string, string, string) error
	appendSource = func(sourceNodeID string, usage string, originID string) error {
		usage = strings.TrimSpace(usage)
		visitKey := strings.Join([]string{sourceNodeID, usage, originID}, "\x00")
		if sourceNodeID == "" || visitedSources[visitKey] {
			return nil
		}
		visitedSources[visitKey] = true
		sourceNode := canvasNodeByID(sourceNodeID, canvas)
		if textValue(sourceNode["type"]) == "group" {
			if memberIDs := groupMembers[sourceNodeID]; len(memberIDs) > 0 {
				for _, memberID := range memberIDs {
					if err := appendSource(memberID, usage, originID); err != nil {
						return err
					}
				}
				return nil
			}
			for _, upstreamEdge := range upstreamCanvasEdges(sourceNodeID, canvas) {
				if !canvasRunEdgeCarriesMedia(upstreamEdge) {
					continue
				}
				nestedUsage := usage
				if nestedUsage == "" {
					nestedUsage = upstreamEdge.MediaUsage
				}
				if err := appendSource(upstreamEdge.From, nestedUsage, originID); err != nil {
					return err
				}
			}
			return nil
		}
		if !isCanvasMediaReferenceNode(sourceNode) {
			return nil
		}
		reference, ok := canvasNodeCurrentAssetReference(sourceNodeID, results, canvas)
		if !ok {
			if usage != "" {
				return fmt.Errorf("请先生成上游素材“%s”", firstText(sourceNode["title"], sourceNodeID))
			}
			return nil
		}
		if override, exists := promptEdgeReferences[canvasPromptEdgeReferenceKey(originID, reference.ReferenceID)]; exists {
			if override.Usage != "" {
				usage = override.Usage
			}
			reference.MediaURL = override.MediaURL
			reference.MediaIndex = override.MediaIndex
			reference.MediaItems = override.MediaItems
			reference.MediaExcluded = override.MediaExcluded
		}
		assetKey := fmt.Sprintf(
			"%d\x00%s\x00%s",
			reference.ReferenceID,
			usage,
			canvasMediaReferenceSelectionKey(reference),
		)
		if usedAssets[assetKey] {
			return nil
		}
		usedAssets[assetKey] = true
		reference.Usage = usage
		reference.Origin = "edge"
		reference.OriginID = originID
		result = append(result, reference)
		return nil
	}
	for _, upstreamEdge := range logicalUpstreamCanvasEdges(nodeID, canvas) {
		if !canvasRunEdgeCarriesMedia(upstreamEdge) {
			continue
		}
		if referencesConfigured && len(allowedSourceNodeIDs) > 0 && !allowedSourceNodeIDs[upstreamEdge.From] {
			continue
		}
		if err := appendSource(
			upstreamEdge.From,
			upstreamEdge.MediaUsage,
			upstreamEdge.ID,
		); err != nil {
			return nil, err
		}
	}
	return result, nil
}

func canvasPromptEdgeReferences(nodeID string, canvas map[string]any) map[string]canvasPromptReference {
	content := mapValue(valueAtPath(canvasNodeByID(nodeID, canvas), "composer_draft", "prompt_content"))
	references, err := canvasStructuredPromptReferences(content)
	if err != nil {
		return nil
	}
	result := map[string]canvasPromptReference{}
	for _, reference := range references {
		originID := strings.TrimSpace(reference.OriginID)
		if reference.ReferenceType != canvasReferenceTypeAsset ||
			!strings.EqualFold(strings.TrimSpace(reference.Origin), "edge") ||
			originID == "" || reference.ReferenceID == 0 {
			continue
		}
		result[canvasPromptEdgeReferenceKey(originID, reference.ReferenceID)] = reference
	}
	return result
}

func canvasPromptEdgeReferenceKey(originID string, assetID uint64) string {
	return fmt.Sprintf("%s\x00%d", strings.TrimSpace(originID), assetID)
}

func mergeCanvasMediaReferences(groups ...[]energoninput.MediaReference) []energoninput.MediaReference {
	result := make([]energoninput.MediaReference, 0)
	indexByKey := map[string]int{}
	for _, references := range groups {
		for _, reference := range references {
			key := strings.Join([]string{
				strings.ToLower(strings.TrimSpace(reference.Kind)),
				strings.TrimSpace(reference.URL),
				strings.ToLower(strings.TrimSpace(reference.Usage)),
			}, "\x00")
			if index, exists := indexByKey[key]; exists {
				result[index].Required = result[index].Required || reference.Required
				result[index].StrictUsage = result[index].StrictUsage || reference.StrictUsage
				if strings.TrimSpace(result[index].Label) == "" {
					result[index].Label = reference.Label
				}
				continue
			}
			indexByKey[key] = len(result)
			result = append(result, reference)
		}
	}
	return result
}

func canvasNodeReferenceSelection(nodeID string, canvas map[string]any) (map[string]bool, bool) {
	node := canvasNodeByID(nodeID, canvas)
	metadata := mapValue(firstPresent(node["storyboard_item"], node["storyboardItem"]))
	result := map[string]bool{}
	raw, configured := metadata["reference_node_ids"]
	if !configured {
		raw, configured = metadata["referenceNodeIds"]
	}
	for _, raw := range sliceValue(raw) {
		if sourceNodeID := textValue(raw); sourceNodeID != "" {
			result[sourceNodeID] = true
		}
	}
	return result, configured
}

func filterConfiguredCanvasContextSources(value any, allowedNodeIDs map[string]bool, configured bool) any {
	if !configured {
		return value
	}
	if len(allowedNodeIDs) == 0 {
		return value
	}
	return filterCanvasContextSources(value, allowedNodeIDs)
}

func filterCanvasContextSources(value any, allowedNodeIDs map[string]bool) any {
	if value == nil || len(allowedNodeIDs) == 0 {
		return value
	}
	filtered, keep := filterCanvasContextValue(value, allowedNodeIDs)
	if !keep {
		return nil
	}
	return filtered
}

func filterCanvasContextValue(value any, allowedNodeIDs map[string]bool) (any, bool) {
	if row := mapValue(value); row != nil {
		if nodeID := firstText(row["node_id"], row["nodeId"]); nodeID != "" {
			return row, allowedNodeIDs[nodeID]
		}
		if _, hasSources := row["sources"]; hasSources {
			filteredSources := make([]any, 0)
			for _, source := range sliceValue(row["sources"]) {
				filtered, keep := filterCanvasContextValue(source, allowedNodeIDs)
				if keep {
					filteredSources = append(filteredSources, filtered)
				}
			}
			if len(filteredSources) == 0 {
				return nil, false
			}
			filteredRow := cloneInput(row)
			filteredRow["sources"] = filteredSources
			return filteredRow, true
		}
		return row, true
	}
	if values := sliceValue(value); values != nil {
		filteredValues := make([]any, 0, len(values))
		for _, current := range values {
			filtered, keep := filterCanvasContextValue(current, allowedNodeIDs)
			if keep {
				filteredValues = append(filteredValues, filtered)
			}
		}
		return filteredValues, len(filteredValues) > 0
	}
	return value, true
}

func canvasPromptReferenceOutput(
	ctx context.Context,
	projectID uint64,
	nodeID string,
	results []canvasNodeResult,
	canvas map[string]any,
) (any, []energoninput.MediaReference, error) {
	node := canvasNodeByID(nodeID, canvas)
	content := mapValue(valueAtPath(node, "composer_draft", "prompt_content"))
	structured, err := canvasStructuredPromptReferences(content)
	if err != nil {
		return nil, nil, err
	}
	structured = canvasPromptBoundReferences(structured)
	storyboardReferences, err := canvasStoryboardSourceReferences(node, results, canvas)
	if err != nil {
		return nil, nil, err
	}
	structured = mergeCanvasPromptReferences(storyboardReferences, structured)
	if len(structured) == 0 {
		return nil, nil, nil
	}
	requireMediaBinding := canvasPowerRequiresMediaBinding(node)
	sources := make([]any, 0, len(structured))
	mediaReferences := make([]energoninput.MediaReference, 0, len(structured))
	for _, reference := range structured {
		if reference.ReferenceID > 0 {
			resolvedReference, output, err := resolveCanvasReference(ctx, projectID, reference)
			if err != nil {
				return nil, nil, err
			}
			kind := textValue(resolvedReference["kind"])
			required := reference.Required ||
				(reference.ReferenceType == canvasReferenceTypeAsset &&
					canvasExternalReferenceRequired(node, reference.ReferenceID)) ||
				(requireMediaBinding && isCanvasMediaKind(kind))
			resolvedMediaReferences := energoninput.MediaReferencesFromContent(
				reference.ReferenceType,
				reference.ReferenceID,
				kind,
				output,
				reference.Usage,
			)
			selection := canvasMediaReferenceSelection(reference)
			resolvedMediaReferences, err = energoninput.SelectMediaReferences(
				resolvedMediaReferences,
				selection,
			)
			if err != nil {
				return nil, nil, fmt.Errorf("参考素材“%s”：%w", firstText(resolvedReference["name"], reference.Label), err)
			}
			if len(resolvedMediaReferences) > 0 {
				for index := range resolvedMediaReferences {
					resolvedMediaReferences[index].Label = firstText(
						resolvedReference["name"],
						reference.Label,
						fmt.Sprintf("内容 %d", reference.ReferenceID),
					)
					resolvedMediaReferences[index].Required = required
				}
				mediaReferences = append(mediaReferences, resolvedMediaReferences...)
			} else if required {
				return nil, nil, fmt.Errorf("参考素材“%s”没有可用的媒体内容", firstText(resolvedReference["name"], reference.Label))
			}
			assetID := uint64(0)
			versionID := uint64(0)
			if reference.ReferenceType == canvasReferenceTypeAsset {
				assetID = reference.ReferenceID
				versionID = uint64Value(resolvedReference["version_id"])
			}
			source := newCanvasGroupOutputSource(
				fmt.Sprintf("%s:%d", reference.ReferenceType, reference.ReferenceID),
				firstText(resolvedReference["name"], reference.Label, fmt.Sprintf("内容 %d", reference.ReferenceID)),
				kind,
				"",
				assetID,
				versionID,
				energoninput.SelectedMediaReferenceContent(
					output,
					resolvedMediaReferences,
					selection,
				),
			)
			source["ref_type"] = reference.ReferenceType
			source["ref_id"] = reference.ReferenceID
			if reference.ContentSelection != nil {
				source["content_selection"] = reference.ContentSelection
			}
			sources = append(sources, source)
			continue
		}
	}
	if len(sources) == 0 {
		return nil, mediaReferences, nil
	}
	return map[string]any{
		"type":    "reference_output",
		"sources": sources,
	}, mediaReferences, nil
}

func canvasPowerRequiresMediaBinding(node map[string]any) bool {
	if textValue(node["type"]) != "power" {
		return false
	}
	switch strings.ToLower(strings.TrimSpace(firstText(
		valueAtPath(node, "power", "kind"),
		node["kind"],
	))) {
	case botprotocol.MediaTypeImage, botprotocol.MediaTypeVideo:
		return true
	default:
		return false
	}
}

func canvasStoryboardSourceReferences(node map[string]any, results []canvasNodeResult, canvas map[string]any) ([]canvasPromptReference, error) {
	metadata := mapValue(firstPresent(node["storyboard_item"], node["storyboardItem"]))
	itemType := firstText(metadata["item_type"], metadata["itemType"])
	if itemType != "shot_image" && itemType != "shot" && itemType != "character" {
		return nil, nil
	}

	result := []canvasPromptReference{}
	for _, sourceNodeID := range canvasStringList(firstPresent(
		metadata["reference_node_ids"],
		metadata["referenceNodeIds"],
	)) {
		sourceNode := canvasNodeByID(sourceNodeID, canvas)
		if sourceNode == nil {
			return nil, fmt.Errorf("分镜来源节点不存在: %s", sourceNodeID)
		}
		reference, ok := canvasNodeCurrentAssetReference(sourceNodeID, results, canvas)
		if !ok {
			return nil, fmt.Errorf(
				"分镜来源“%s”尚未生成",
				firstText(sourceNode["title"], sourceNodeID),
			)
		}
		sourceMetadata := mapValue(firstPresent(sourceNode["storyboard_item"], sourceNode["storyboardItem"]))
		reference.MediaIndex, reference.MediaItems = canvasStoryboardReferenceSelection(
			metadata,
			sourceMetadata,
		)
		if reference.MediaIndex <= 0 && len(reference.MediaItems) == 0 {
			reference.Usage = canvasStoryboardReferenceUsage(
				itemType,
				sourceMetadata,
			)
		}
		reference.Required = true
		reference.Origin = "storyboard"
		reference.OriginID = sourceNodeID
		result = append(result, reference)
	}
	return result, nil
}

const canvasMediaUsageFirstFrame = energoninput.MediaReferenceUsageFirstFrame
const canvasMediaUsageLastFrame = energoninput.MediaReferenceUsageLastFrame
const canvasMediaUsageReference = "images"

func canvasStoryboardReferenceUsage(targetItemType string, sourceMetadata map[string]any) string {
	if strings.TrimSpace(targetItemType) != "shot" ||
		firstText(sourceMetadata["item_type"], sourceMetadata["itemType"]) != "shot_image" {
		return ""
	}
	if canvasStoryboardShotImageMode(sourceMetadata) == energonmodel.StoryboardShotImageReferences {
		return canvasMediaUsageReference
	}
	if firstText(sourceMetadata["frame_role"], sourceMetadata["frameRole"]) == "end" {
		return canvasMediaUsageLastFrame
	}
	return canvasMediaUsageFirstFrame
}

func canvasStoryboardShotImageMode(metadata map[string]any) string {
	value := firstText(metadata["shot_image_mode"], metadata["shotImageMode"])
	if value == "" && len(canvasStoryboardFrameMediaItems(metadata)) > 1 {
		return energonmodel.StoryboardShotImageFirstLast
	}
	return energonmodel.NormalizeStoryboardShotImageMode(value)
}

func canvasStoryboardReferenceSelection(
	targetMetadata map[string]any,
	sourceMetadata map[string]any,
) (int, []energoninput.MediaReferenceSelectionItem) {
	if firstText(sourceMetadata["item_type"], sourceMetadata["itemType"]) != "shot_image" {
		return 0, nil
	}
	items := canvasStoryboardFrameMediaItems(sourceMetadata)
	if len(items) == 0 {
		return 0, nil
	}
	targetItemType := firstText(targetMetadata["item_type"], targetMetadata["itemType"])
	switch strings.TrimSpace(targetItemType) {
	case "shot":
		if canvasStoryboardShotImageMode(targetMetadata) == energonmodel.StoryboardShotImageReferences {
			for index := range items {
				items[index].Usage = canvasMediaUsageReference
			}
			return 0, items
		}
		if sharedID := firstText(targetMetadata["shared_end_shot_id"], targetMetadata["sharedEndShotId"]); sharedID != "" {
			if item, found := canvasStoryboardPreferredFrameItem(items, canvasMediaUsageFirstFrame); found {
				sourceShotID := firstText(sourceMetadata["shot_id"], sourceMetadata["shotId"], sourceMetadata["item_id"], sourceMetadata["itemId"])
				if sourceShotID == sharedID {
					item.Usage = canvasMediaUsageLastFrame
				}
				return 0, []energoninput.MediaReferenceSelectionItem{item}
			}
			return 0, nil
		}
		return 0, items
	case "shot_image":
		if item, found := canvasStoryboardPreferredFrameItem(
			items,
			canvasMediaUsageLastFrame,
			canvasMediaUsageFirstFrame,
		); found {
			return item.Index, nil
		}
	}
	return 0, nil
}

func canvasStoryboardPreferredFrameItem(
	items []energoninput.MediaReferenceSelectionItem,
	usages ...string,
) (energoninput.MediaReferenceSelectionItem, bool) {
	for _, usage := range usages {
		for _, item := range items {
			if item.Usage == usage {
				return item, true
			}
		}
	}
	return energoninput.MediaReferenceSelectionItem{}, false
}

func canvasStoryboardFrameMediaItems(
	metadata map[string]any,
) []energoninput.MediaReferenceSelectionItem {
	result := make([]energoninput.MediaReferenceSelectionItem, 0, 2)
	usedIndexes := map[int]bool{}
	usedUsages := map[string]bool{}
	for _, raw := range sliceValue(firstPresent(
		metadata["frame_media_items"],
		metadata["frameMediaItems"],
	)) {
		row := mapValue(raw)
		index := int(uint64Value(firstPresent(row["media_index"], row["mediaIndex"])))
		usage := canvasStoryboardFrameRoleUsage(firstText(row["frame_role"], row["frameRole"]))
		if index <= 0 || usage == "" || usedIndexes[index] || usedUsages[usage] {
			continue
		}
		usedIndexes[index] = true
		usedUsages[usage] = true
		result = append(result, energoninput.MediaReferenceSelectionItem{
			Index: index,
			Usage: usage,
		})
	}
	sort.SliceStable(result, func(left int, right int) bool {
		return result[left].Index < result[right].Index
	})
	return result
}

func canvasStoryboardFrameRoleUsage(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "start":
		return canvasMediaUsageFirstFrame
	case "end":
		return canvasMediaUsageLastFrame
	default:
		return ""
	}
}

func canvasNodeCurrentAssetReference(nodeID string, results []canvasNodeResult, canvas map[string]any) (canvasPromptReference, bool) {
	node := canvasNodeByID(nodeID, canvas)
	if node == nil {
		return canvasPromptReference{}, false
	}
	result := lastCanvasNodeResult(results, nodeID)
	resultRef := mapValue(firstPresent(node["result_ref"], node["resultRef"]))
	asset := mapValue(node["asset"])
	assetID := firstUint64(
		uint64Value(valueAtPath(result, "asset", "id")),
		uint64Value(valueAtPath(result, "result", "asset", "id")),
		uint64Value(resultRef["asset_id"]),
		uint64Value(resultRef["assetId"]),
		uint64Value(asset["id"]),
	)
	versionID := firstUint64(
		uint64Value(valueAtPath(result, "version", "id")),
		uint64Value(valueAtPath(result, "asset", "version", "id")),
		uint64Value(valueAtPath(result, "asset", "version_id")),
		uint64Value(valueAtPath(result, "result", "version", "id")),
		uint64Value(resultRef["version_id"]),
		uint64Value(resultRef["versionId"]),
		uint64Value(asset["version_id"]),
		uint64Value(asset["versionId"]),
		uint64Value(valueAtPath(asset, "version", "id")),
	)
	if assetID == 0 || versionID == 0 {
		return canvasPromptReference{}, false
	}
	return canvasPromptReference{
		ReferenceType: canvasReferenceTypeAsset,
		ReferenceID:   assetID,
		VersionID:     versionID,
		Label:         firstText(node["title"], nodeID),
		Kind: firstText(
			valueAtPath(result, "asset", "kind"),
			valueAtPath(result, "result", "asset", "kind"),
			asset["kind"],
			node["kind"],
		),
	}, true
}

func isCanvasMediaKind(kind string) bool {
	switch strings.ToLower(strings.TrimSpace(kind)) {
	case botprotocol.MediaTypeImage, botprotocol.MediaTypeVideo, botprotocol.MediaTypeAudio, botprotocol.MediaTypeFile:
		return true
	default:
		return false
	}
}

func isCanvasMediaReferenceNode(node map[string]any) bool {
	for _, kind := range []string{
		textValue(node["kind"]),
		textValue(valueAtPath(node, "asset", "kind")),
		textValue(valueAtPath(node, "power", "kind")),
	} {
		if isCanvasMediaKind(kind) || strings.EqualFold(strings.TrimSpace(kind), assetmodel.KindCollection) {
			return true
		}
	}
	return false
}

func canvasConnectedReferenceRequiresMedia(kind string, usage string) bool {
	if strings.TrimSpace(usage) != "" {
		return true
	}
	switch strings.ToLower(strings.TrimSpace(kind)) {
	case botprotocol.MediaTypeImage, botprotocol.MediaTypeVideo, botprotocol.MediaTypeAudio:
		return true
	default:
		return false
	}
}

func mergeCanvasPromptReferences(generated []canvasPromptReference, explicit []canvasPromptReference) []canvasPromptReference {
	if len(generated) == 0 {
		return explicit
	}
	if len(explicit) == 0 {
		return generated
	}
	result := make([]canvasPromptReference, 0, len(generated)+len(explicit))
	usedExplicit := make([]bool, len(explicit))
	for _, source := range generated {
		current := source
		for index, mention := range explicit {
			if mention.Origin == "storyboard" {
				if mention.OriginID == source.OriginID {
					usedExplicit[index] = true
				}
				continue
			}
			if !usedExplicit[index] && mention.ReferenceType == source.ReferenceType && mention.ReferenceID == source.ReferenceID && mention.VersionID == source.VersionID {
				current = mergeCanvasPromptReferenceValue(mention, source)
				usedExplicit[index] = true
				break
			}
		}
		result = append(result, current)
	}
	for index, reference := range explicit {
		if !usedExplicit[index] && reference.Origin != "storyboard" {
			result = append(result, reference)
		}
	}
	return result
}

func mergeCanvasPromptReferenceValue(explicit canvasPromptReference, generated canvasPromptReference) canvasPromptReference {
	if explicit.ContentSelection == nil || explicit.VersionID == 0 {
		explicit.VersionID = generated.VersionID
	}
	if explicit.Label == "" {
		explicit.Label = generated.Label
	}
	if explicit.Kind == "" {
		explicit.Kind = generated.Kind
	}
	if explicit.Usage == "" {
		explicit.Usage = generated.Usage
	}
	if explicit.MediaURL == "" && explicit.MediaIndex <= 0 && len(explicit.MediaItems) == 0 {
		if explicit.MediaExcluded {
			return explicit
		}
		explicit.MediaURL = generated.MediaURL
		explicit.MediaIndex = generated.MediaIndex
		explicit.MediaItems = generated.MediaItems
	}
	explicit.Required = explicit.Required || generated.Required
	return explicit
}

const canvasReferenceTypeAsset = "asset"

type canvasPromptReference struct {
	ReferenceType    string
	ReferenceID      uint64
	VersionID        uint64
	Label            string
	Kind             string
	Usage            string
	Origin           string
	OriginID         string
	MediaURL         string
	MediaIndex       int
	MediaItems       []energoninput.MediaReferenceSelectionItem
	MediaExcluded    bool
	ContentSelection *canvasContentSelection
	Required         bool
}

func canvasMediaReferenceSelection(reference canvasPromptReference) energoninput.MediaReferenceSelection {
	return energoninput.MediaReferenceSelection{
		URL:   reference.MediaURL,
		Index: reference.MediaIndex,
		Items: reference.MediaItems,
	}
}

func canvasMediaReferenceSelectionKey(reference canvasPromptReference) string {
	if reference.MediaExcluded {
		return "excluded"
	}
	parts := make([]string, 0, len(reference.MediaItems)+1)
	if reference.MediaURL != "" || reference.MediaIndex > 0 {
		parts = append(parts, fmt.Sprintf("%d:%s", reference.MediaIndex, reference.MediaURL))
	}
	for _, item := range reference.MediaItems {
		parts = append(parts, fmt.Sprintf("%d:%s:%s", item.Index, item.URL, item.Usage))
	}
	return strings.Join(parts, "\x1e")
}

func canvasPromptBoundReferences(references []canvasPromptReference) []canvasPromptReference {
	result := make([]canvasPromptReference, 0, len(references))
	for _, reference := range references {
		if reference.MediaExcluded {
			continue
		}
		if strings.EqualFold(strings.TrimSpace(reference.Origin), "edge") && reference.ContentSelection == nil {
			continue
		}
		result = append(result, reference)
	}
	return result
}

func canvasStructuredPromptReferences(content map[string]any) ([]canvasPromptReference, error) {
	if uint64Value(content["version"]) != 1 {
		return nil, nil
	}
	result := []canvasPromptReference{}
	used := map[string]bool{}
	for _, raw := range sliceValue(content["parts"]) {
		part := mapValue(raw)
		if textValue(part["type"]) != "reference" {
			continue
		}
		refType := textValue(part["ref_type"])
		if refType != canvasReferenceTypeAsset && refType != materiallibrary.ReferenceType {
			return nil, fmt.Errorf("项目提示词只支持引用已保存资产或官方素材")
		}
		if trigger := textValue(part["ref_trigger"]); trigger != "" && trigger != "@" {
			return nil, fmt.Errorf("项目素材引用必须使用 @ 触发符")
		}
		refID := uint64Value(part["ref_id"])
		if refID == 0 {
			return nil, fmt.Errorf("素材引用缺少素材标识")
		}
		usage := textValue(part["usage"])
		origin := textValue(part["ref_origin"])
		originID := textValue(part["ref_origin_id"])
		mediaURL := textValue(part["ref_media_url"])
		mediaIndex := int(uint64Value(part["ref_media_index"]))
		mediaItems := canvasMediaReferenceSelectionItems(part["ref_media_items"])
		mediaExcluded := false
		if value, exists := part["ref_media_excluded"]; exists {
			var valid bool
			mediaExcluded, valid = value.(bool)
			if !valid {
				return nil, fmt.Errorf("素材选择状态必须为布尔值")
			}
		}
		contentSelection, err := parseCanvasContentSelection(part["ref_content_selection"])
		if err != nil {
			return nil, err
		}
		if contentSelection != nil && (refType != canvasReferenceTypeAsset || uint64Value(part["ref_version_id"]) == 0) {
			return nil, fmt.Errorf("创作局部引用需要已保存资产和明确来源版本")
		}
		selectionVersion := uint64(0)
		if contentSelection != nil {
			selectionVersion = uint64Value(part["ref_version_id"])
		}
		reference := canvasPromptReference{
			ReferenceType:    refType,
			ReferenceID:      refID,
			VersionID:        uint64Value(part["ref_version_id"]),
			Label:            textValue(part["label"]),
			Usage:            usage,
			Origin:           origin,
			OriginID:         originID,
			MediaURL:         mediaURL,
			MediaIndex:       mediaIndex,
			MediaItems:       mediaItems,
			MediaExcluded:    mediaExcluded,
			ContentSelection: contentSelection,
		}
		key := fmt.Sprintf(
			"%s:%d:%s:%s:%s:%s:%s:%d",
			refType,
			refID,
			usage,
			origin,
			originID,
			canvasMediaReferenceSelectionKey(reference),
			canvasContentSelectionKey(contentSelection),
			selectionVersion,
		)
		if used[key] {
			continue
		}
		used[key] = true
		result = append(result, reference)
	}
	return result, nil
}

func canvasMediaReferenceSelectionItems(value any) []energoninput.MediaReferenceSelectionItem {
	items := make([]energoninput.MediaReferenceSelectionItem, 0)
	for _, raw := range sliceValue(value) {
		row := mapValue(raw)
		url := textValue(row["url"])
		index := int(uint64Value(row["index"]))
		if url == "" && index <= 0 {
			continue
		}
		items = append(items, energoninput.MediaReferenceSelectionItem{
			URL:   url,
			Index: index,
			Usage: textValue(row["usage"]),
		})
	}
	return items
}

func resolveCanvasReference(ctx context.Context, projectID uint64, reference canvasPromptReference) (map[string]any, any, error) {
	project, err := requireProject(ctx, projectID)
	if err != nil {
		return nil, nil, err
	}
	if reference.ReferenceType == materiallibrary.ReferenceType {
		material, err := materiallibrary.NewService().Require(ctx, project.TeamID, reference.ReferenceID)
		if err != nil {
			return nil, nil, err
		}
		return map[string]any{
			"id":         material.ID,
			"name":       material.Name,
			"kind":       material.AssetKind(),
			"version_id": uint64(0),
		}, material.PreviewContent(), nil
	}
	if reference.ReferenceType != canvasReferenceTypeAsset {
		return nil, nil, fmt.Errorf("不支持的素材引用类型: %s", reference.ReferenceType)
	}
	resolvedAssets, err := assetservice.NewService().RequireCanvasCurrentReferences(ctx, project.TeamID, []uint64{reference.ReferenceID})
	if err != nil {
		return nil, nil, err
	}
	resolved := resolvedAssets[reference.ReferenceID]
	if _, writing := assetservice.WritingDocument(resolved.Content); writing {
		return resolveCanvasWritingContent(ctx, resolved, reference)
	}
	if reference.ContentSelection != nil {
		return nil, nil, fmt.Errorf("引用资产不支持章节或场次选择")
	}
	if resolved.Asset.Kind == assetmodel.KindCollection {
		return nil, nil, fmt.Errorf("资产集合不能直接作为引用")
	}
	output := resolved.Content
	if output == nil {
		return nil, nil, fmt.Errorf("引用资产 %d 没有可用内容", reference.ReferenceID)
	}
	return assetservice.AssetToMap(resolved.Asset), output, nil
}

func manualCanvasContextNodeIDs(context any) map[string]bool {
	result := map[string]bool{}
	for _, raw := range sliceValue(valueAtPath(context, "sources")) {
		source := mapValue(raw)
		nodeID := firstText(source["node_id"], source["nodeId"])
		if nodeID != "" {
			result[nodeID] = true
		}
	}
	return result
}

func upstreamCanvasNodeIDs(nodeID string, canvas map[string]any) []string {
	edges := upstreamCanvasEdges(nodeID, canvas)
	result := make([]string, 0, len(edges))
	for _, edge := range edges {
		result = append(result, edge.From)
	}
	return result
}

func upstreamCanvasEdges(nodeID string, canvas map[string]any) []canvasRunEdge {
	return collectUpstreamCanvasEdges(nodeID, canvas, false)
}

func logicalUpstreamCanvasEdges(nodeID string, canvas map[string]any) []canvasRunEdge {
	return collectUpstreamCanvasEdges(nodeID, canvas, true)
}

func collectUpstreamCanvasEdges(nodeID string, canvas map[string]any, useLogicalEndpoints bool) []canvasRunEdge {
	edgesRaw, _ := canvas["edges"].([]any)
	result := make([]canvasRunEdge, 0)
	for _, raw := range edgesRaw {
		row := mapValue(raw)
		if !canvasEdgeRuns(row) {
			continue
		}
		from := firstText(row["from"], row["source"])
		to := firstText(row["to"], row["target"])
		if useLogicalEndpoints {
			from = firstText(row["logical_from"], row["logicalFrom"], from)
			to = firstText(row["logical_to"], row["logicalTo"], to)
		}
		if to != nodeID {
			continue
		}
		if from != "" {
			result = append(result, canvasRunEdge{
				ID:         textValue(row["id"]),
				From:       from,
				To:         to,
				Purpose:    canvasEdgePurposeValue(row),
				MediaUsage: textValue(firstPresent(row["media_usage"], row["mediaUsage"])),
			})
		}
	}
	return result
}

func canvasRunEdgeCarriesMedia(edge canvasRunEdge) bool {
	return edge.Purpose == canvasEdgePurposeMedia
}

func canvasEdgeRuns(edge map[string]any) bool {
	return strings.ToLower(textValue(firstPresent(edge["execution_mode"], edge["executionMode"]))) != "manual"
}

func lastCanvasOutput(results []canvasNodeResult, nodeID string) any {
	for index := len(results) - 1; index >= 0; index-- {
		result := results[index]
		if nodeID != "" && result.NodeKey != nodeID {
			continue
		}
		if output := firstPresent(result.Payload["output"], valueAtPath(result.Payload, "result", "output"), valueAtPath(result.Payload, "asset", "version", "content")); output != nil {
			return output
		}
	}
	return nil
}

func canvasReferencedNodeOutput(
	ctx context.Context,
	projectID uint64,
	nodeID string,
	previousOutput any,
	results []canvasNodeResult,
	canvas map[string]any,
) any {
	if output := lastCanvasOutput(results, nodeID); output != nil {
		return output
	}
	if output := canvasContextOutputsByNode(previousOutput)[nodeID]; output != nil {
		return output
	}
	return staticCanvasNodeOutput(ctx, projectID, nodeID, canvas)
}

func staticCanvasNodeOutput(ctx context.Context, projectID uint64, nodeID string, canvas map[string]any) any {
	node := canvasNodeByID(nodeID, canvas)
	if node == nil {
		return nil
	}
	for _, output := range []any{
		node["result_output"],
		valueAtPath(node, "result", "output"),
		valueAtPath(node, "result_ref", "output"),
	} {
		if output != nil {
			return output
		}
	}
	if output := canvasOutputFromResultRef(ctx, projectID, mapValue(node["result_ref"])); output != nil {
		return output
	}
	asset := hydrateCanvasAsset(ctx, projectID, mapValue(node["asset"]))
	if output := valueAtPath(asset, "version", "content"); output != nil {
		return output
	}
	return asset
}

func canvasNodeByID(nodeID string, canvas map[string]any) map[string]any {
	for _, raw := range sliceValue(canvas["nodes"]) {
		node := mapValue(raw)
		if node != nil && textValue(node["id"]) == nodeID {
			return node
		}
	}
	return nil
}

func hydrateCanvasAsset(ctx context.Context, projectID uint64, asset map[string]any) map[string]any {
	if asset == nil || valueAtPath(asset, "version", "content") != nil {
		return asset
	}
	assetID := uint64Value(asset["id"])
	if projectID == 0 || assetID == 0 {
		return asset
	}
	references := assetservice.NewService().CanvasReferences(
		ctx,
		projectID,
		0,
		0,
		[]uint64{assetID},
		nil,
	)
	if len(references) == 0 {
		return asset
	}
	return mergeMap(asset, references[0])
}

func canvasOutputFromResultRef(ctx context.Context, projectID uint64, ref map[string]any) any {
	if ref == nil {
		return nil
	}
	if assetID := uint64Value(ref["asset_id"]); assetID > 0 {
		asset := hydrateCanvasAsset(ctx, projectID, map[string]any{
			"id":         assetID,
			"version_id": uint64Value(ref["version_id"]),
		})
		if output := valueAtPath(asset, "version", "content"); output != nil {
			return output
		}
	}
	if nodeRunID := uint64Value(ref["node_run_id"]); nodeRunID > 0 {
		nodeRun := teammodel.NewNodeRunModel().Find(ctx, map[string]any{
			"id":         nodeRunID,
			"project_id": projectID,
		})
		if nodeRun != nil {
			output := jsonValue(nodeRun.Output, map[string]any{})
			return firstPresent(valueAtPath(output, "output"), output)
		}
	}
	if runID := uint64Value(ref["run_id"]); runID > 0 {
		run := teammodel.NewRunModel().Find(ctx, map[string]any{
			"id":         runID,
			"project_id": projectID,
		})
		if run != nil {
			output := jsonValue(run.Output, map[string]any{})
			return firstPresent(valueAtPath(output, "output"), output)
		}
	}
	if requestID := firstText(ref["request_id"]); requestID != "" {
		run := teammodel.NewRunModel().Find(ctx, map[string]any{
			"project_id": projectID,
			"request_id": requestID,
		})
		if run != nil {
			output := jsonValue(run.Output, map[string]any{})
			return firstPresent(valueAtPath(output, "output"), output)
		}
	}
	return nil
}

func mergeCanvasPromptInput(base map[string]any, previousOutput any, prompt string) map[string]any {
	return mergeCanvasInput(base, previousOutput, prompt, "prompt", true)
}

func mergeCanvasPromptInputWithReferences(
	base map[string]any,
	previousOutput any,
	prompt string,
	references []energoninput.MediaReference,
) map[string]any {
	return mergeCanvasInput(base, previousOutput, prompt, "prompt", len(references) == 0)
}

func mergeCanvasChatInputWithReferences(
	base map[string]any,
	previousOutput any,
	prompt string,
	references []energoninput.MediaReference,
) map[string]any {
	return mergeCanvasInput(base, previousOutput, prompt, "text", len(references) == 0)
}

func mergeCanvasInput(
	base map[string]any,
	previousOutput any,
	prompt string,
	promptKey string,
	mergePreviousMedia bool,
) map[string]any {
	input := cloneInput(base)
	manualContext := manualCanvasInputContext(input)
	delete(input, "_manual_input_context")
	delete(input, "manual_input_context")
	delete(input, "manual_node_id")
	delete(input, "start_node_id")
	delete(input, "startNodeId")
	delete(input, "node_id")
	delete(input, "nodeId")
	if previousOutput == nil {
		previousOutput = manualContext
	}
	if previousOutput != nil {
		input["previous_output"] = previousOutput
		if mergePreviousMedia {
			if mediaContext, keep := canvasExecutionMediaContext(previousOutput); keep {
				mergeCanvasContextMedia(input, mediaContext)
			}
		}
	}
	prompt = strings.TrimSpace(prompt)
	if prompt != "" {
		input[promptKey] = prompt
	} else if canvasContextText(input[promptKey]) == "" {
		if contextText := canvasContextText(previousOutput); contextText != "" {
			input[promptKey] = contextText
		}
	}
	return input
}

func canvasExecutionMediaContext(value any) (any, bool) {
	if row := mapValue(value); row != nil {
		if strings.EqualFold(textValue(row["type"]), "reference_output") {
			return nil, false
		}
		if _, hasSources := row["sources"]; hasSources {
			filtered := make([]any, 0)
			for _, source := range sliceValue(row["sources"]) {
				current, keep := canvasExecutionMediaContext(source)
				if keep {
					filtered = append(filtered, current)
				}
			}
			next := cloneInput(row)
			next["sources"] = filtered
			return next, len(filtered) > 0 || len(row) > 1
		}
		return row, true
	}
	if values := sliceValue(value); values != nil {
		filtered := make([]any, 0, len(values))
		for _, current := range values {
			next, keep := canvasExecutionMediaContext(current)
			if keep {
				filtered = append(filtered, next)
			}
		}
		return filtered, len(filtered) > 0
	}
	return value, value != nil
}

// Files use explicit asset resolution because text uploads also retain their
// original download URL inside the document context.
var canvasContextMediaFields = []struct {
	plural    string
	singular  string
	mediaType string
}{
	{plural: "images", singular: "image", mediaType: botprotocol.MediaTypeImage},
	{plural: "videos", singular: "video", mediaType: botprotocol.MediaTypeVideo},
	{plural: "audios", singular: "audio", mediaType: botprotocol.MediaTypeAudio},
}

func mergeCanvasContextMedia(input map[string]any, context any) {
	media := botprotocol.ExtractMediaOutput(context, "")
	for _, field := range canvasContextMediaFields {
		incoming := botprotocol.NormalizeMediaList(media[field.plural], field.mediaType)
		if len(incoming) == 0 {
			continue
		}
		if merged := mergeCanvasMediaURLs(input[field.plural], input[field.singular], incoming, field.mediaType); len(merged) > 0 {
			input[field.plural] = merged
		}
	}
}

func mergeCanvasMediaURLs(plural any, singular any, incoming []string, mediaType string) []string {
	result := botprotocol.NormalizeMediaList(plural, mediaType)
	seen := make(map[string]struct{}, len(result)+len(incoming))
	for _, value := range result {
		if value = strings.TrimSpace(value); value != "" {
			seen[value] = struct{}{}
		}
	}
	for _, value := range botprotocol.NormalizeMediaList(singular, mediaType) {
		if value = strings.TrimSpace(value); value != "" {
			seen[value] = struct{}{}
		}
	}
	for _, value := range incoming {
		value = strings.TrimSpace(value)
		if value == "" {
			continue
		}
		if _, exists := seen[value]; exists {
			continue
		}
		seen[value] = struct{}{}
		result = append(result, value)
	}
	return result
}

func stripCanvasStoryboardDerivedContext(node canvasRunNode, canvas map[string]any, previousOutput any) any {
	if energonmodel.NormalizeOutputType(node.OutputType) != energonmodel.OutputTypeStoryboard || previousOutput == nil || node.ID == "" {
		return previousOutput
	}
	derivedIDs := canvasStoryboardOwnDerivedNodeIDs(node.ID, canvas)
	if len(derivedIDs) == 0 {
		return previousOutput
	}
	return stripCanvasContextNodeIDs(previousOutput, derivedIDs)
}

func canvasStoryboardOwnDerivedNodeIDs(boardNodeID string, canvas map[string]any) map[string]bool {
	derived := map[string]bool{}
	for _, raw := range sliceValue(canvas["nodes"]) {
		row := mapValue(raw)
		if row == nil {
			continue
		}
		item := mapValue(firstPresent(row["storyboard_item"], row["storyboardItem"]))
		if item == nil {
			continue
		}
		ownerID := firstText(item["source_node_id"], item["sourceNodeId"])
		if ownerID != boardNodeID {
			continue
		}
		if id := textValue(row["id"]); id != "" {
			derived[id] = true
		}
		if groupID := firstText(row["group_id"], row["groupId"]); groupID != "" {
			derived[groupID] = true
		}
	}
	for _, edge := range upstreamCanvasEdges(boardNodeID, canvas) {
		if edge.Purpose != canvasEdgePurposeStructure {
			continue
		}
		source := canvasNodeByID(edge.From, canvas)
		if textValue(source["type"]) == "group" && textValue(mapValue(source["group"])["origin"]) == "script" {
			derived[edge.From] = true
		}
	}
	return derived
}

func stripCanvasContextNodeIDs(value any, excluded map[string]bool) any {
	row := mapValue(value)
	if row == nil {
		return value
	}
	sources := sliceValue(row["sources"])
	if len(sources) == 0 {
		return value
	}
	kept := make([]any, 0, len(sources))
	removed := false
	for _, item := range sources {
		sourceRow := mapValue(item)
		if sourceRow == nil {
			kept = append(kept, item)
			continue
		}
		sourceID := firstText(sourceRow["node_id"], sourceRow["nodeId"])
		if sourceID != "" && excluded[sourceID] {
			removed = true
			continue
		}
		if nested := sliceValue(sourceRow["sources"]); len(nested) > 0 {
			cleaned := stripCanvasContextNodeIDs(sourceRow, excluded)
			if cleaned == nil {
				removed = true
				continue
			}
			if !reflect.DeepEqual(cleaned, sourceRow) {
				removed = true
			}
			kept = append(kept, cleaned)
			continue
		}
		kept = append(kept, item)
	}
	if !removed {
		return value
	}
	next := cloneInput(row)
	if len(kept) == 0 {
		delete(next, "sources")
		if canvasContextText(next["text"]) == "" {
			return nil
		}
		return next
	}
	next["sources"] = kept
	return next
}

func manualCanvasInputContext(input map[string]any) any {
	if input == nil {
		return nil
	}
	context := firstPresent(input["_manual_input_context"], input["manual_input_context"])
	if context == nil {
		return nil
	}
	if row := mapValue(context); row != nil {
		if canvasContextText(row["text"]) != "" || len(sliceValue(row["sources"])) > 0 {
			return row
		}
		return nil
	}
	if text := canvasContextText(context); text != "" {
		return text
	}
	return nil
}

func canvasContextText(value any) string {
	switch current := value.(type) {
	case nil:
		return ""
	case string:
		return strings.TrimSpace(current)
	case map[string]any:
		for _, key := range []string{"text", "prompt", "description", "output", "content", "rich"} {
			if text := canvasContextText(current[key]); text != "" {
				return text
			}
		}
		if resultText := canvasContextText(valueAtPath(current, "result", "output")); resultText != "" {
			return resultText
		}
		if previewText := canvasContextText(valueAtPath(current, "preview", "text")); previewText != "" {
			return previewText
		}
		if sources := sliceValue(current["sources"]); len(sources) > 0 {
			parts := make([]string, 0, len(sources))
			for _, source := range sources {
				if text := canvasContextText(source); text != "" {
					parts = append(parts, text)
				}
			}
			return strings.TrimSpace(strings.Join(parts, "\n\n"))
		}
		return ""
	case []any:
		parts := make([]string, 0, len(current))
		for _, item := range current {
			if text := canvasContextText(item); text != "" {
				parts = append(parts, text)
			}
		}
		return strings.TrimSpace(strings.Join(parts, "\n\n"))
	default:
		return strings.TrimSpace(textValue(current))
	}
}

func (s WorkspaceService) saveWorkspaceCanvasMaterial(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, payload map[string]any) (map[string]any, error) {
	if payload == nil {
		payload = map[string]any{}
	}
	if workspaceRunCanceled(ctx, run.ID) {
		payload["status"] = teammodel.RunStatusCanceled
		return payload, nil
	}
	if canvasRunStatus(payload) != teammodel.RunStatusSuccess {
		return payload, nil
	}
	var err error
	node, err = normalizeCanvasStoryboardRunNode(node)
	if err != nil {
		return payload, fmt.Errorf("节点“%s”：%w", canvasRunNodeTitle(node), err)
	}
	payload, err = attachCanvasStoryboardReferences(ctx, projectID, payload, node)
	if err != nil {
		return payload, err
	}
	output := firstPresent(payload["output"], valueAtPath(payload, "result", "output"), valueAtPath(payload, "asset", "version", "content"))
	if req.ExecutionScope == canvasExecutionScopeShortFilm && node.ID == req.DisplayStartNodeID {
		document, ok := storyboardDocument(output)
		if !ok {
			return payload, fmt.Errorf("短片尚未生成可制作的分镜")
		}
		plan := cloneInput(mapValue(document["production_plan"]))
		plan["output_target"] = "final_video"
		if err := confirmStoryboardDocument(document, plan); err != nil {
			return payload, fmt.Errorf("短片分镜校验失败：%w", err)
		}
		output = document
		payload["output"] = document
	}
	if _, writing := workspaceWritingResultDocument(output); writing {
		return attachWorkspaceWritingMaterial(ctx, run, req.CanvasID, node, payload, output)
	}
	if !assetservice.HasContent(output) {
		return payload, nil
	}
	if saved, handled, err := s.saveWorkspaceStoryboardGridMaterial(ctx, projectID, req, run, node, nodeRunID, payload, output); handled {
		return saved, err
	}
	assetContent := workspaceCanvasAssetContent(payload, output)
	assetCateID := firstUint64(node.AssetCateID, req.AssetCateID)
	definition, err := canvasStorySettingResultDefinition(ctx, projectID, run.ID, node, req.Canvas)
	if err != nil {
		return payload, err
	}
	// Shared images belong to the existing story; its manuscript is not a generated collection.
	collectionID := uint64Value(mapValue(definition)["work_asset_id"])
	collectionSourceNodeKey, collectionName := workspaceCanvasCollection(node, output)
	if collectionID == 0 && collectionSourceNodeKey != "" {
		collection, err := s.project.asset.EnsureProjectCollection(ctx, assetservice.EnsureProjectCollectionRequest{
			ProjectID:     projectID,
			CanvasID:      req.CanvasID,
			BodyID:        run.BodyID,
			TeamID:        run.TeamID,
			AssetCateID:   assetCateID,
			RunID:         run.ID,
			NodeRunID:     nodeRunID,
			ReleaseID:     run.ReleaseID,
			SourceNodeKey: collectionSourceNodeKey,
			Name:          collectionName,
		})
		if err != nil {
			return payload, err
		}
		collectionID = collection.ID
	}
	source := map[string]any{
		"source_request_id": firstText(payload["request_id"], canvasChildRequestID(run.RequestID, node.ID)),
		"source_run_id":     uint64Value(payload["run_id"]),
		"source_node_key":   node.ID,
		"source_node_type":  node.Type,
		"source_status":     canvasRunStatus(payload),
	}
	if collectionID > 0 {
		source["collection_id"] = collectionID
		source["collection_source_node_key"] = collectionSourceNodeKey
	}
	if prompt := strings.TrimSpace(node.ComposerPrompt); prompt != "" {
		source["prompt"] = prompt
	}
	if definition != nil {
		source["story_setting"] = definition
	}
	requestID := firstText(req.RequestID, run.RequestID)
	if definition != nil {
		requestID = textValue(source["source_request_id"])
	}
	result, err := s.project.SaveAsset(ctx, projectID, SaveAssetRequest{
		CanvasID:     req.CanvasID,
		AssetCateID:  assetCateID,
		CollectionID: collectionID,
		FlowID:       node.FlowID,
		RunID:        run.ID,
		NodeRunID:    nodeRunID,
		ReleaseID:    run.ReleaseID,
		RequestID:    requestID,
		NodeKey:      node.ID,
		Source:       source,
		Name:         workspaceCanvasAssetName(node),
		Kind:         firstText(node.Kind, node.PowerKind, assetmodel.KindRichText),
		Role:         assetmodel.RoleMaterial,
		Content:      assetContent,
	})
	if err != nil {
		return payload, err
	}
	asset := mapValue(result["asset"])
	if asset != nil {
		payload["asset"] = asset
		payload["version"] = mapValue(asset["version"])
		// The asset stores a display document; downstream nodes need the original
		// runtime protocol so media and agent interaction fields are not flattened.
		payload["output"] = output
	}
	return payload, nil
}

func workspaceCanvasAssetContent(payload map[string]any, fallback any) any {
	var content any
	if found := firstPresent(
		valueAtPath(payload, "asset", "version", "content"),
		valueAtPath(payload, "version", "content"),
	); found != nil {
		content = found
	} else {
		for _, value := range sliceValue(payload["node_results"]) {
			result := mapValue(value)
			if found := firstPresent(
				valueAtPath(result, "asset", "version", "content"),
				valueAtPath(result, "version", "content"),
			); found != nil {
				content = found
				break
			}
		}
	}
	if content == nil {
		return fallback
	}
	if sliced := mapValue(mapValue(fallback)["sliced_lines"]); len(sliced) > 0 {
		if contentMap := mapValue(content); contentMap != nil {
			cloned := cloneInput(contentMap)
			cloned["sliced_lines"] = sliced
			return cloned
		}
	}
	return content
}

func workspaceCanvasCollection(node canvasRunNode, output any) (string, string) {
	sourceNodeKey := firstText(
		node.StoryboardItem["source_node_id"],
		node.StoryboardItem["sourceNodeId"],
	)
	if sourceNodeKey != "" {
		return sourceNodeKey, ""
	}
	if energonmodel.NormalizeOutputType(node.OutputType) != energonmodel.OutputTypeStoryboard {
		return "", ""
	}
	sourceNodeKey = strings.TrimSpace(node.ID)
	name := ""
	if document, found := storyboardDocument(output); found {
		name = storyboardText(document["title"])
	}
	if name == "" {
		name = canvasRunNodeTitle(node)
	}
	return sourceNodeKey, name
}

func workspaceCanvasAssetName(node canvasRunNode) string {
	nodeTitle := canvasRunNodeTitle(node)
	if nodeTitle == "" {
		nodeTitle = "画布结果"
	}
	if strings.TrimSpace(node.StoryboardTitle) == "" {
		return truncateWorkspaceAssetName(nodeTitle)
	}
	parts := make([]string, 0, 3)
	for _, part := range []string{node.StoryboardTitle, node.GroupTitle, nodeTitle} {
		part = strings.TrimSpace(part)
		if part == "" || (len(parts) > 0 && parts[len(parts)-1] == part) {
			continue
		}
		parts = append(parts, part)
	}
	return truncateWorkspaceAssetName(strings.Join(parts, " · "))
}

func truncateWorkspaceAssetName(name string) string {
	const maxLen = 128
	runes := []rune(name)
	if len(runes) <= maxLen {
		return name
	}
	return string(runes[:maxLen])
}

func canvasAssetRunPayload(ctx context.Context, projectID uint64, req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64) map[string]any {
	asset := hydrateCanvasAsset(ctx, projectID, node.Asset)
	output := firstPresent(valueAtPath(asset, "version", "content"), asset)
	return canvasNodeRunPayload(req, run, node, nodeRunID, map[string]any{
		"status": "success",
		"output": output,
		"asset":  asset,
		"result": map[string]any{"output": output},
	})
}

func canvasNodeRunPayload(req CanvasRunRequest, run *teammodel.Run, node canvasRunNode, nodeRunID uint64, payload map[string]any) map[string]any {
	if payload == nil {
		payload = map[string]any{}
	}
	output := firstPresent(payload["output"], valueAtPath(payload, "result", "output"), valueAtPath(payload, "asset", "version", "content"), payload)
	status := canvasRunStatus(payload)
	childNodeResult := firstCanvasNodeResult(payload)
	payloadRunID := uint64Value(payload["run_id"])
	parentID := parentRunID(run)
	childRunID := uint64Value(firstPresent(payload["child_run_id"], childNodeResult["child_run_id"], valueAtPath(childNodeResult, "result", "child_run_id")))
	_, writing := workspaceWritingResultDocument(output)
	if childRunID == 0 && (node.Type == "flow" || canvasWritingOutputType(node.OutputType) || writing) && payloadRunID > 0 && payloadRunID != parentID {
		childRunID = payloadRunID
	}
	childRequestID := firstText(payload["child_request_id"], childNodeResult["child_request_id"], valueAtPath(childNodeResult, "result", "child_request_id"))
	if childRequestID == "" && childRunID > 0 {
		childRequestID = firstText(payload["request_id"], valueAtPath(childNodeResult, "result", "request_id"))
	}
	runID := payloadRunID
	requestID := firstText(payload["request_id"], req.RequestID)
	releaseID := uint64Value(firstPresent(payload["release_id"], valueAtPath(payload, "version", "release_id")))
	if run != nil {
		runID = firstUint64(run.ID, runID)
		requestID = firstText(run.RequestID, requestID)
		releaseID = firstUint64(run.ReleaseID, releaseID)
	}
	nodeResult := map[string]any{
		"node_key":         node.ID,
		"node_type":        node.Type,
		"function_key":     node.FunctionKey,
		"node_run_id":      firstUint64(nodeRunID, uint64Value(firstPresent(payload["node_run_id"], childNodeResult["node_run_id"], valueAtPath(payload, "version", "node_run_id")))),
		"run_id":           runID,
		"flow_run_id":      uint64Value(payload["flow_run_id"]),
		"child_run_id":     childRunID,
		"child_request_id": childRequestID,
		"request_id":       requestID,
		"release_id":       releaseID,
		"status":           status,
		"output":           output,
		"asset":            firstPresent(payload["asset"], childNodeResult["asset"]),
		"version":          firstPresent(payload["version"], valueAtPath(payload, "asset", "version"), childNodeResult["version"]),
		"result":           mergeMap(payload, map[string]any{"output": output}),
		"persists_result":  node.PersistsResult || mapValue(firstPresent(payload["asset"], childNodeResult["asset"])) != nil || mapValue(firstPresent(payload["version"], childNodeResult["version"])) != nil,
		"agent_run_id":     uint64Value(firstPresent(payload["agent_run_id"], childNodeResult["agent_run_id"])),
	}
	assignCanvasNodeResultAssetRefs(nodeResult, payload)
	if approval := canvasPayloadApproval(payload); approval != nil {
		nodeResult["approval"] = approval
	}
	if interaction := canvasPayloadInteraction(payload); interaction != nil {
		nodeResult["interaction"] = interaction
	}
	result := map[string]any{
		"run_id":           runID,
		"request_id":       requestID,
		"flow_run_id":      uint64Value(payload["flow_run_id"]),
		"release_id":       releaseID,
		"child_run_id":     childRunID,
		"child_request_id": childRequestID,
		"status":           status,
		"executed":         1,
		"output":           payload,
		"node_results":     []map[string]any{nodeResult},
	}
	if status == teammodel.RunStatusWaiting {
		result["pending_node"] = nodeResult
	}
	return result
}

func canvasRunSummary(req CanvasRunRequest, status string, run *teammodel.Run, last map[string]any, results []canvasNodeResult, plan map[string]any, flowRunID uint64) map[string]any {
	nodeResults := make([]any, 0, len(results))
	var pendingNode any
	for _, result := range results {
		currentNodeResult := firstCanvasNodeResult(result.Payload)
		payload := compactWorkspaceNodePayload(canvasRunNode{
			ID:   result.NodeKey,
			Type: textValue(currentNodeResult["node_type"]),
		}, result.Payload)
		for _, item := range sliceValue(payload["node_results"]) {
			nodeResults = append(nodeResults, item)
			if pendingNode == nil {
				row := mapValue(item)
				if row != nil && textValue(row["status"]) == teammodel.RunStatusWaiting {
					pendingNode = row
				}
			}
		}
	}
	if last == nil {
		last = map[string]any{}
	}
	runID := uint64Value(last["run_id"])
	requestID := firstText(last["request_id"], req.RequestID)
	releaseID := uint64Value(last["release_id"])
	if run != nil {
		runID = firstUint64(runID, run.ID)
		requestID = firstText(requestID, run.RequestID)
		releaseID = firstUint64(releaseID, run.ReleaseID)
	}
	summary := map[string]any{
		"run_id":         runID,
		"request_id":     requestID,
		"flow_run_id":    firstUint64(flowRunID, uint64Value(last["flow_run_id"])),
		"release_id":     releaseID,
		"status":         firstText(status, "success"),
		"executed":       len(nodeResults),
		"output":         canvasRunResultOutput(last),
		"node_results":   nodeResults,
		"execution_plan": plan,
	}
	if pendingNode != nil {
		summary["pending_node"] = pendingNode
	}
	return summary
}

func canvasRunResultOutput(payload map[string]any) any {
	if payload == nil {
		return map[string]any{}
	}
	nodeResult := firstCanvasNodeResult(payload)
	return firstPresent(nodeResult["output"], payload["output"], payload)
}

func canvasPayloadApproval(payload map[string]any) map[string]any {
	if approval := mapValue(payload["approval"]); approval != nil {
		return approval
	}
	if approval := mapValue(valueAtPath(payload, "result", "approval")); approval != nil {
		return approval
	}
	childNodeResult := firstCanvasNodeResult(payload)
	if approval := mapValue(childNodeResult["approval"]); approval != nil {
		return approval
	}
	if approval := mapValue(valueAtPath(childNodeResult, "result", "approval")); approval != nil {
		return approval
	}
	if approvalID := firstUint64(
		uint64Value(payload["approval_id"]),
		uint64Value(valueAtPath(payload, "result", "approval_id")),
		uint64Value(childNodeResult["approval_id"]),
		uint64Value(valueAtPath(childNodeResult, "result", "approval_id")),
	); approvalID > 0 {
		return map[string]any{"id": approvalID}
	}
	return nil
}

func canvasPayloadInteraction(payload map[string]any) map[string]any {
	return nestedCanvasPayloadMap(payload, "interaction", 0)
}

func nestedCanvasPayloadMap(payload map[string]any, key string, depth int) map[string]any {
	if payload == nil || depth > 6 {
		return nil
	}
	if value := mapValue(payload[key]); value != nil {
		return value
	}
	for _, containerKey := range []string{"result", "pending_node"} {
		if value := nestedCanvasPayloadMap(mapValue(payload[containerKey]), key, depth+1); value != nil {
			return value
		}
	}
	for _, raw := range sliceValue(payload["node_results"]) {
		if value := nestedCanvasPayloadMap(mapValue(raw), key, depth+1); value != nil {
			return value
		}
	}
	return nil
}

func canvasRunStatus(payload map[string]any) string {
	status := textValue(payload["status"])
	if status == "" {
		return "success"
	}
	switch status {
	case "running", "pending", "waiting", "success", "fail", "canceled":
		return status
	case "cancelled":
		return "canceled"
	}
	return status
}

func canvasRunShouldStop(status string) bool {
	switch status {
	case "fail", "canceled", "running", "pending", "waiting":
		return true
	default:
		return false
	}
}

func canvasContextOutputsByNode(value any) map[string]any {
	result := map[string]any{}
	collectCanvasContextOutputs(value, result)
	return result
}

func collectCanvasContextOutputs(value any, result map[string]any) {
	if row := mapValue(value); row != nil {
		if nodeID := firstText(row["node_id"], row["nodeId"]); nodeID != "" {
			result[nodeID] = firstPresent(row["output"], row)
		}
		for _, source := range sliceValue(row["sources"]) {
			collectCanvasContextOutputs(source, result)
		}
		return
	}
	for _, current := range sliceValue(value) {
		collectCanvasContextOutputs(current, result)
	}
}

func canvasMediaURLs(value any, mediaType string) []string {
	media := botprotocol.ExtractMediaOutput(value, mediaType)
	return botprotocol.NormalizeMediaList(media[mediaType+"s"], mediaType)
}
