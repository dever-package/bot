package team

import (
	"context"
	"fmt"
	"slices"
	"strings"

	assetmodel "github.com/dever-package/bot/model/asset"
	energonmodel "github.com/dever-package/bot/model/energon"
	teammodel "github.com/dever-package/bot/model/team"
	assetservice "github.com/dever-package/bot/service/asset"
	energonservice "github.com/dever-package/bot/service/energon"
	energoninput "github.com/dever-package/bot/service/energon/input"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
	"github.com/dever-package/bot/service/stream"
	"github.com/dever-package/bot/service/worker"
)

func (s Service) TeamList(ctx context.Context) (map[string]any, error) {
	rows, _ := s.teamListRows(ctx)
	return map[string]any{"items": rows}, nil
}

func (s Service) teamListRows(ctx context.Context) ([]map[string]any, map[uint64]teammodel.TeamRelease) {
	teams := s.repo.ListEnabledTeams(ctx)
	releases := s.repo.CurrentTeamReleases(ctx, teams)
	rows := make([]map[string]any, 0, len(teams))
	for _, team := range teams {
		release, exists := releases[team.ID]
		if !exists {
			continue
		}
		projectEnabled := releaseProjectEnabled(&release)
		rows = append(rows, map[string]any{
			"id":              team.ID,
			"name":            team.Name,
			"description":     strings.TrimSpace(team.Description),
			"publish_status":  normalizeTeamPublishStatus(team.PublishStatus),
			"release_id":      release.ID,
			"version":         release.Version,
			"project_enabled": projectEnabled,
			"can_create":      projectEnabled,
			"created_at":      team.CreatedAt,
		})
	}
	return rows, releases
}

func releaseProjectEnabled(release *teammodel.TeamRelease) bool {
	if release == nil {
		return false
	}
	graph, err := runtimeGraphFromRelease(*release)
	if err != nil {
		return false
	}
	return graph.Team.ProjectEnabled != teammodel.StatusDisabled
}

func (s Service) TeamDetail(ctx context.Context, teamID uint64, releaseID uint64) (map[string]any, error) {
	release, graph, err := s.runtimeGraphByRelease(ctx, teamID, releaseID)
	if err != nil {
		return nil, err
	}
	return teamDetailPayload(release, graph), nil
}

// TeamDetailForRelease 复用项目已校验的绑定；详情始终来自完整发布图。
func (s Service) TeamDetailForRelease(ctx context.Context, team teammodel.Team, release teammodel.TeamRelease) (map[string]any, error) {
	if err := validateReleaseBinding(team, release); err != nil {
		return nil, err
	}
	graph, err := runtimeGraphFromRelease(release)
	if err != nil {
		return nil, err
	}
	return teamDetailPayload(&release, graph), nil
}

func teamDetailPayload(release *teammodel.TeamRelease, graph runtimeGraph) map[string]any {
	payload := teamRuntimePayload(release, graph)
	nodeEdgesByFlow := map[string]any{}
	for _, flow := range graph.Flows {
		nodeEdgesByFlow[flow.Key] = flowNodeEdgePayloads(
			graph.NodesByFlowID[flow.ID],
			graph.NodeEdgesByFlowID[flow.ID],
		)
	}
	payload["type"] = payload["team"]
	payload["team_powers"] = teamPowerPayloads(graph.TeamPowers)
	payload["flow_edges"] = flowEdgePayloads(graph.Flows, graph.FlowEdges)
	payload["node_edges_by_flow"] = nodeEdgesByFlow
	return payload
}

// WorkspaceCanvasBootstrap returns only the release catalog required by the
// project canvas. General team, agent and knowledge options remain lazy-loaded
// through their existing endpoints.
func (s Service) WorkspaceCanvasBootstrap(ctx context.Context, teamID uint64, releaseID uint64) (map[string]any, error) {
	if teamID == 0 {
		return map[string]any{
			"team":            map[string]any{},
			"release":         map[string]any{},
			"asset_cates":     []GraphAssetCate{},
			"flows":           []CanvasFlowOption{},
			"assistant":       unavailableCanvasAssistantPayload(canvasAssistantReasonMissing),
			"assistant_flows": []CanvasFlowOption{},
		}, nil
	}
	release, graph, err := s.workspaceCanvasGraphByRelease(ctx, teamID, releaseID)
	if err != nil {
		return nil, err
	}
	return s.workspaceCanvasBootstrapPayload(ctx, release, graph), nil
}

// WorkspaceCanvasBootstrapForRelease reuses the current binding already loaded
// by the project service. It keeps live team validation separate from the
// published graph, whose names and options remain pinned to the release.
func (s Service) WorkspaceCanvasBootstrapForRelease(ctx context.Context, team teammodel.Team, release teammodel.TeamRelease) (map[string]any, error) {
	if err := validateReleaseBinding(team, release); err != nil {
		return nil, err
	}
	graph, err := workspaceCanvasGraphFromRelease(release)
	if err != nil {
		return nil, err
	}
	return s.workspaceCanvasBootstrapPayload(ctx, &release, graph), nil
}

func (s Service) workspaceCanvasBootstrapPayload(ctx context.Context, release *teammodel.TeamRelease, graph runtimeGraph) map[string]any {
	payload := workspaceCanvasPayload(release, graph)
	payload["assistant"] = s.canvasAssistantPayload(ctx, release.ID, graph)
	payload["assistant_flows"] = assistantCallableFlowOptions(graph)
	return payload
}

func workspaceCanvasPayload(release *teammodel.TeamRelease, graph runtimeGraph) map[string]any {
	return map[string]any{
		"team": map[string]any{
			"id":              graph.Team.ID,
			"name":            graph.Team.Name,
			"description":     strings.TrimSpace(graph.Team.Description),
			"project_enabled": graph.Team.ProjectEnabled == teammodel.StatusEnabled,
		},
		"release": map[string]any{
			"id":         release.ID,
			"team_id":    release.TeamID,
			"version":    release.Version,
			"status":     release.Status,
			"created_at": release.CreatedAt,
		},
		"asset_cates": assetCatePayloads(graph.AssetCates),
		"flows":       canvasFlowOptions(graph),
	}
}

func canvasFlowOptions(graph runtimeGraph) []CanvasFlowOption {
	flows := flowPayloads(graph.Flows)
	result := make([]CanvasFlowOption, 0, len(flows))
	for _, flow := range flows {
		result = append(result, CanvasFlowOption{
			GraphFlow:          flow,
			OutputAssetCateIDs: canvasFlowOutputAssetCateIDs(graph.NodesByFlowID[flow.ID]),
		})
	}
	return result
}

func canvasFlowOutputAssetCateIDs(nodes []teammodel.FlowNode) []uint64 {
	result := make([]uint64, 0, len(nodes))
	seen := make(map[uint64]struct{}, len(nodes))
	for _, node := range nodes {
		if !strings.EqualFold(strings.TrimSpace(node.Type), "save") {
			continue
		}
		assetCateID := firstUint64(node.AssetCateID, uint64Value(jsonMap(node.Config)["asset_cate_id"]))
		if assetCateID == 0 {
			continue
		}
		if _, exists := seen[assetCateID]; exists {
			continue
		}
		seen[assetCateID] = struct{}{}
		result = append(result, assetCateID)
	}
	return result
}

func teamRuntimePayload(release *teammodel.TeamRelease, graph runtimeGraph) map[string]any {
	nodesByFlow := map[string]any{}
	for _, flow := range graph.Flows {
		nodesByFlow[flow.Key] = flowNodePayloads(graph.NodesByFlowID[flow.ID])
	}
	teamPayload := map[string]any{
		"id":              graph.Team.ID,
		"name":            graph.Team.Name,
		"description":     strings.TrimSpace(graph.Team.Description),
		"project_enabled": graph.Team.ProjectEnabled == teammodel.StatusEnabled,
	}
	return map[string]any{
		"team": teamPayload,
		"release": map[string]any{
			"id":         release.ID,
			"team_id":    release.TeamID,
			"version":    release.Version,
			"status":     release.Status,
			"created_at": release.CreatedAt,
		},
		"asset_cates":   assetCatePayloads(graph.AssetCates),
		"roles":         rolePayloads(graph.Roles),
		"flows":         flowPayloads(graph.Flows),
		"nodes_by_flow": nodesByFlow,
	}
}

func (s Service) RuntimeGraph(ctx context.Context, teamID uint64, releaseID uint64) (map[string]any, error) {
	return s.TeamDetail(ctx, teamID, releaseID)
}

func (s Service) CanvasConfig(ctx context.Context, releaseID uint64, flowID uint64) (map[string]any, error) {
	return s.canvasConfig(ctx, releaseID, flowID, true)
}

func (s Service) CanvasCatalog(ctx context.Context, releaseID uint64, flowID uint64) (map[string]any, error) {
	return s.canvasConfig(ctx, releaseID, flowID, false)
}

// CanvasCatalogForRelease 复用项目入口已读取的发布绑定。
func (s Service) CanvasCatalogForRelease(ctx context.Context, team teammodel.Team, release teammodel.TeamRelease, flowID uint64) (map[string]any, error) {
	if err := validateReleaseBinding(team, release); err != nil {
		return nil, err
	}
	graph, err := runtimeGraphFromRelease(release)
	if err != nil {
		return nil, err
	}
	return s.canvasConfigForGraph(ctx, release.ID, graph, flowID, false)
}

func (s Service) canvasConfig(ctx context.Context, releaseID uint64, flowID uint64, includeGeneralOptions bool) (map[string]any, error) {
	if releaseID == 0 {
		powers := s.repo.ListPowers(ctx)
		result := map[string]any{
			"release_id":   0,
			"flow":         map[string]any{},
			"flows":        []CanvasFlowOption{},
			"roles":        []GraphRole{},
			"powers":       powers,
			"power_cates":  s.repo.ListPowerCates(ctx),
			"power_kinds":  powerKindOptions(powers),
			"output_types": energonmodel.OutputTypeSpecs(),
		}
		if includeGeneralOptions {
			s.addCanvasGeneralOptions(ctx, result)
		}
		return result, nil
	}
	release, graph, err := s.runtimeGraphByRelease(ctx, 0, releaseID)
	if err != nil {
		return nil, err
	}
	return s.canvasConfigForGraph(ctx, release.ID, graph, flowID, includeGeneralOptions)
}

func (s Service) canvasConfigForGraph(ctx context.Context, releaseID uint64, graph runtimeGraph, flowID uint64, includeGeneralOptions bool) (map[string]any, error) {
	flow := teammodel.Flow{}
	if flowID > 0 {
		flow = graph.findFlow(flowID)
		if flow.ID == 0 {
			return nil, fmt.Errorf("发布版本中不存在当前工作流")
		}
	}
	powers := s.teamPowerOptions(ctx, graph.TeamPowers)
	result := map[string]any{
		"release_id":       releaseID,
		"flow":             singleFlowPayload(flow),
		"flows":            canvasFlowOptions(graph),
		"default_agent_id": uint64Value(jsonMap(flow.Config)["default_agent_id"]),
		"roles":            rolePayloads(graph.Roles),
		"powers":           powers,
		"power_cates":      s.repo.ListPowerCates(ctx),
		"power_kinds":      powerKindOptions(powers),
		"output_types":     energonmodel.OutputTypeSpecs(),
	}
	if includeGeneralOptions {
		s.addCanvasGeneralOptions(ctx, result)
	}
	return result, nil
}

func (s Service) addCanvasGeneralOptions(ctx context.Context, result map[string]any) {
	result["teams"] = s.publishedTeamOptions(ctx)
	result["agents"] = s.repo.ListAgents(ctx)
	result["agent_cates"] = s.repo.ListAgentCates(ctx)
	result["knowledge_cates"] = s.repo.ListKnowledgeCates(ctx)
	result["knowledge_bases"] = s.repo.ListKnowledgeBases(ctx)
}

// ValidateCanvasAgent ensures a canvas node uses the agent assigned to a role
// in the current team release snapshot.
func (s Service) ValidateCanvasAgent(ctx context.Context, releaseID uint64, roleID uint64, agentID uint64) error {
	if releaseID == 0 {
		return fmt.Errorf("当前项目未绑定已发布团队")
	}
	if roleID == 0 {
		return fmt.Errorf("智能体节点未配置团队角色")
	}
	if agentID == 0 {
		return fmt.Errorf("智能体节点未配置智能体")
	}
	_, graph, err := s.runtimeGraphByRelease(ctx, 0, releaseID)
	if err != nil {
		return err
	}
	for _, role := range graph.Roles {
		if role.ID != roleID || role.Status != teammodel.StatusEnabled {
			continue
		}
		if role.AgentID != agentID {
			return fmt.Errorf("智能体与当前团队角色不匹配")
		}
		return nil
	}
	return fmt.Errorf("当前团队发布版本中不存在该角色")
}

func (s Service) CanvasPowerForm(ctx context.Context, releaseID uint64, flowID uint64, powerID uint64, powerKey string, targetID uint64) (map[string]any, error) {
	power, flow, err := s.canvasPowerScope(ctx, releaseID, flowID, powerID, powerKey)
	if err != nil {
		return nil, err
	}
	return s.canvasPowerForm(ctx, releaseID, power, flow, targetID)
}

// CanvasPowerFormForRelease 复用绑定，能力与来源仍按本次请求读取。
func (s Service) CanvasPowerFormForRelease(ctx context.Context, team teammodel.Team, release teammodel.TeamRelease, flowID uint64, powerID uint64, powerKey string, targetID uint64) (map[string]any, error) {
	power, flow, err := s.canvasPowerScopeForRelease(ctx, team, release, flowID, powerID, powerKey)
	if err != nil {
		return nil, err
	}
	return s.canvasPowerForm(ctx, release.ID, power, flow, targetID)
}

func (s Service) canvasPowerForm(ctx context.Context, releaseID uint64, power PowerOption, flow teammodel.Flow, targetID uint64) (map[string]any, error) {
	form, err := s.gateway.PowerParamConfig(ctx, power.Key, targetID)
	if err != nil {
		return nil, err
	}
	result := map[string]any{
		"release_id":         releaseID,
		"flow":               singleFlowPayload(flow),
		"power":              power,
		"source_rule":        form.SourceRule,
		"selected_target_id": form.SelectedTargetID,
		"sources":            form.Sources,
		"params":             form.Params,
		"primary_param_key":  primaryPowerParamKey(form.Params),
	}
	if energonmodel.NormalizeOutputType(power.OutputType) == energonmodel.OutputTypeStoryboard {
		result["storyboard_work_types"] = energonmodel.StoryboardWorkTypeSpecs()
		result["storyboard_reference_purposes"] = energonmodel.StoryboardReferencePurposeSpecs()
		result["storyboard_min_shot_durations"] = energonmodel.StoryboardShotDurationSpecs()
	}
	return result, nil
}

func (s Service) CanvasRuntimePowerParams(ctx context.Context, releaseID uint64, flowID uint64, powerID uint64, powerKey string, targetID uint64) ([]energoninput.PowerParam, error) {
	power, _, err := s.canvasPowerScope(ctx, releaseID, flowID, powerID, powerKey)
	if err != nil {
		return nil, err
	}
	return s.canvasRuntimePowerParams(ctx, power, targetID)
}

// CanvasRuntimePowerParamsForRelease 保留运行时来源规则，复用发布绑定。
func (s Service) CanvasRuntimePowerParamsForRelease(ctx context.Context, team teammodel.Team, release teammodel.TeamRelease, flowID uint64, powerID uint64, powerKey string, targetID uint64) ([]energoninput.PowerParam, error) {
	power, _, err := s.canvasPowerScopeForRelease(ctx, team, release, flowID, powerID, powerKey)
	if err != nil {
		return nil, err
	}
	return s.canvasRuntimePowerParams(ctx, power, targetID)
}

func (s Service) canvasRuntimePowerParams(ctx context.Context, power PowerOption, targetID uint64) ([]energoninput.PowerParam, error) {
	form, err := s.gateway.RuntimePowerParamConfig(ctx, power.Key, targetID)
	if err != nil {
		return nil, err
	}
	return form.Params, nil
}

func (s Service) canvasPowerScope(ctx context.Context, releaseID uint64, flowID uint64, powerID uint64, powerKey string) (PowerOption, teammodel.Flow, error) {
	power, ok := s.repo.FindPowerOption(ctx, powerID, powerKey)
	if !ok {
		return PowerOption{}, teammodel.Flow{}, fmt.Errorf("能力不存在")
	}
	flow := teammodel.Flow{}
	if releaseID > 0 {
		_, graph, err := s.runtimeGraphByRelease(ctx, 0, releaseID)
		if err != nil {
			return PowerOption{}, teammodel.Flow{}, err
		}
		flow, err = canvasPowerFlow(graph, flowID, power.ID)
		if err != nil {
			return PowerOption{}, teammodel.Flow{}, err
		}
	}
	return power, flow, nil
}

func (s Service) canvasPowerScopeForRelease(ctx context.Context, team teammodel.Team, release teammodel.TeamRelease, flowID uint64, powerID uint64, powerKey string) (PowerOption, teammodel.Flow, error) {
	power, ok := s.repo.FindPowerOption(ctx, powerID, powerKey)
	if !ok {
		return PowerOption{}, teammodel.Flow{}, fmt.Errorf("能力不存在")
	}
	if err := validateReleaseBinding(team, release); err != nil {
		return PowerOption{}, teammodel.Flow{}, err
	}
	graph, err := runtimeGraphFromRelease(release)
	if err != nil {
		return PowerOption{}, teammodel.Flow{}, err
	}
	flow, err := canvasPowerFlow(graph, flowID, power.ID)
	return power, flow, err
}

func canvasPowerFlow(graph runtimeGraph, flowID uint64, powerID uint64) (teammodel.Flow, error) {
	if !powerAllowedByScope(graph.TeamPowers, powerID) {
		return teammodel.Flow{}, fmt.Errorf("当前团队不允许使用该能力")
	}
	if flowID == 0 {
		return teammodel.Flow{}, nil
	}
	flow := graph.findFlow(flowID)
	if flow.ID == 0 {
		return teammodel.Flow{}, fmt.Errorf("发布版本中不存在当前工作流")
	}
	return flow, nil
}

type preparedCanvasPower struct {
	request      CanvasPowerRunRequest
	workspaceRun bool
	releaseID    uint64
	teamID       uint64
	flow         teammodel.Flow
	power        PowerOption
}

func (s Service) prepareCanvasPower(ctx context.Context, req CanvasPowerRunRequest) (preparedCanvasPower, error) {
	ctx = energonservice.WithPowerRequestCache(ctx)
	workspaceRun := req.ProjectID == 0
	if req.ProjectID == 0 && req.BodyID == 0 {
		return preparedCanvasPower{}, fmt.Errorf("项目或团队工作区不能为空")
	}
	var releaseID uint64
	var teamID uint64
	flow := teammodel.Flow{}
	teamPowers := []teammodel.TeamPower{}
	if req.TeamID > 0 || req.ReleaseID > 0 {
		release, graph, err := s.runtimeGraphByRelease(ctx, req.TeamID, req.ReleaseID)
		if err != nil {
			return preparedCanvasPower{}, err
		}
		releaseID = release.ID
		teamID = graph.Team.ID
		teamPowers = graph.TeamPowers
		if req.FlowID > 0 {
			flow = graph.findFlow(req.FlowID)
			if flow.ID == 0 {
				return preparedCanvasPower{}, fmt.Errorf("发布版本中不存在当前工作流")
			}
		}
	}
	if workspaceRun {
		if req.TeamPowerID == 0 {
			return preparedCanvasPower{}, fmt.Errorf("团队能力不能为空")
		}
		matched := false
		for _, teamPower := range teamPowers {
			if teamPower.ID != req.TeamPowerID || teamPower.Status != teammodel.StatusEnabled {
				continue
			}
			req.PowerID = teamPower.PowerID
			req.PowerKey = ""
			matched = true
			break
		}
		if !matched {
			return preparedCanvasPower{}, fmt.Errorf("当前团队发布版本中不存在该能力")
		}
	}
	power, ok := s.repo.FindPowerOption(ctx, req.PowerID, req.PowerKey)
	if !ok {
		return preparedCanvasPower{}, fmt.Errorf("能力不存在")
	}
	if !powerAllowedByScope(teamPowers, power.ID) {
		return preparedCanvasPower{}, fmt.Errorf("当前团队不允许使用该能力")
	}
	form, err := s.canvasPowerRuntimeParamConfig(ctx, power.Key, req)
	if err != nil {
		return preparedCanvasPower{}, err
	}
	req.SourceTargetID = form.SelectedTargetID
	req.Params, req.SourceTargetID, req.AllowedSourceTargetIDs, err = s.prepareCanvasPowerParamValues(ctx, power, req, form)
	if err != nil {
		return preparedCanvasPower{}, err
	}
	return preparedCanvasPower{
		request:      req,
		workspaceRun: workspaceRun,
		releaseID:    releaseID,
		teamID:       teamID,
		flow:         flow,
		power:        power,
	}, nil
}

func (s Service) canvasPowerRuntimeParamConfig(
	ctx context.Context,
	powerKey string,
	req CanvasPowerRunRequest,
) (energonservice.PowerParamConfig, error) {
	if len(req.SourceRequirements) == 0 && len(req.AllowedSourceTargetIDs) == 0 {
		return s.gateway.RuntimePowerParamConfig(ctx, powerKey, req.SourceTargetID)
	}
	sources, err := s.gateway.CompatiblePowerSourcesForOptions(
		ctx,
		powerKey,
		req.SourceRequirements,
	)
	if err != nil {
		return energonservice.PowerParamConfig{}, err
	}
	if len(req.AllowedSourceTargetIDs) > 0 {
		sources = slices.DeleteFunc(sources, func(source energonservice.PowerSource) bool {
			return !slices.Contains(req.AllowedSourceTargetIDs, source.TargetID)
		})
		if len(sources) == 0 {
			return energonservice.PowerParamConfig{}, fmt.Errorf("当前分镜首尾帧计划没有可用的视频来源")
		}
	}
	if len(sources) == 0 {
		return energonservice.PowerParamConfig{}, fmt.Errorf(
			"没有%s的可用模型",
			canvasPowerSourceRequirementLabel(req.SourceRequirements),
		)
	}
	if req.SourceTargetID == 0 {
		return energonservice.PowerParamConfig{
			SelectedTargetID: 0,
			Sources:          sources,
		}, nil
	}
	targetID := compatibleCanvasPowerTargetID(sources, req.SourceTargetID)
	if targetID == 0 {
		return energonservice.PowerParamConfig{}, fmt.Errorf(
			"当前所选模型不满足时长要求：需要%s",
			canvasPowerSourceRequirementLabel(req.SourceRequirements),
		)
	}
	return s.gateway.PowerTargetParamConfig(ctx, powerKey, targetID)
}

func compatibleCanvasPowerTargetID(sources []energonservice.PowerSource, requested uint64) uint64 {
	for _, source := range sources {
		if source.TargetID == requested || source.ID == requested {
			return source.TargetID
		}
	}
	return 0
}

func canvasPowerSourceRequirementLabel(requirements map[string][]string) string {
	if values := requirements[energonmodel.ParamDurationKey]; len(values) > 0 {
		return "同时支持 " + strings.Join(values, "、") + " 秒"
	}
	return "满足当前参数要求"
}

type canvasPowerParamCandidate struct {
	values     map[string]any
	boundCount int
	targetID   uint64
}

func (s Service) prepareCanvasPowerParamValues(
	ctx context.Context,
	power PowerOption,
	req CanvasPowerRunRequest,
	form energonservice.PowerParamConfig,
) (map[string]any, uint64, []uint64, error) {
	if form.SelectedTargetID > 0 {
		values, err := bindCanvasPowerParamValues(req.Params, form.Params, req.MediaReferences)
		if err != nil {
			return nil, form.SelectedTargetID, nil, err
		}
		return energonservice.ApplyPowerParamDefaults(values, form.Params), form.SelectedTargetID, nil, nil
	}
	if len(req.MediaReferences) == 0 && len(req.SourceRequirements) == 0 && len(req.AllowedSourceTargetIDs) == 0 {
		// 自动来源的合并表单只用于绑定；默认值由 gateway 按实际来源补齐。
		values, err := bindCanvasPowerParamValues(req.Params, form.Params, nil)
		return values, 0, nil, err
	}

	bestIndex := -1
	completeIndex := -1
	candidates := make([]canvasPowerParamCandidate, 0, len(form.Sources))
	reasons := make([]string, 0, len(form.Sources))
	for _, source := range form.Sources {
		targetForm, err := s.gateway.PowerTargetParamConfig(ctx, power.Key, source.TargetID)
		if err != nil {
			reasons = append(reasons, canvasPowerSourceFailure(source.Name, err))
			continue
		}
		bound, err := energoninput.BindMediaReferences(
			canvasPowerReferenceParamValues(req.Params, targetForm.Params, req.MediaReferences),
			targetForm.Params,
			req.MediaReferences,
		)
		if err != nil {
			reasons = append(reasons, canvasPowerSourceFailure(source.Name, err))
			continue
		}
		values := energonservice.ApplyPowerParamDefaults(bound.Values, targetForm.Params)
		constraints := canvasPowerConstraints(req)
		constraints.SourceTargetID = source.TargetID
		candidateRequest := req
		candidateRequest.Params = values
		if err := s.gateway.ValidatePowerTarget(ctx, energonservice.GatewayRequest{
			Method: "POST",
			Path:   "/bot/admin/energon/request",
			Body: canvasPowerGatewayBody(
				power,
				canvasPowerRunInput(candidateRequest),
				constraints,
			),
		}, source.TargetID); err != nil {
			reasons = append(reasons, canvasPowerSourceFailure(source.Name, err))
			continue
		}
		candidate := canvasPowerParamCandidate{
			values:     values,
			boundCount: len(bound.Bound),
			targetID:   source.TargetID,
		}
		candidates = append(candidates, candidate)
		candidateIndex := len(candidates) - 1
		if completeIndex < 0 && candidate.boundCount == len(req.MediaReferences) {
			completeIndex = candidateIndex
		}
		if bestIndex < 0 || candidate.boundCount > candidates[bestIndex].boundCount {
			bestIndex = candidateIndex
		}
	}
	selectedIndex := completeIndex
	if selectedIndex < 0 {
		selectedIndex = bestIndex
	}
	if selectedIndex >= 0 {
		selected := candidates[selectedIndex]
		allowedTargetIDs := canvasPowerAllowedSourceTargetIDs(req, candidates)
		return selected.values, 0, allowedTargetIDs, nil
	}
	if len(reasons) > 0 {
		return nil, 0, nil, fmt.Errorf("当前素材没有兼容的能力来源：%s", strings.Join(reasons, "；"))
	}
	values, err := bindCanvasPowerParamValues(req.Params, form.Params, req.MediaReferences)
	return values, 0, nil, err
}

func canvasPowerAllowedSourceTargetIDs(req CanvasPowerRunRequest, candidates []canvasPowerParamCandidate) []uint64 {
	if len(req.SourceRequirements) == 0 && len(req.AllowedSourceTargetIDs) == 0 {
		return nil
	}
	allowed := make([]uint64, 0, len(candidates))
	for _, candidate := range candidates {
		allowed = append(allowed, candidate.targetID)
	}
	return allowed
}

func bindCanvasPowerParamValues(
	values map[string]any,
	params []energonservice.PowerParam,
	references []energoninput.MediaReference,
) (map[string]any, error) {
	bound, err := energoninput.BindMediaReferences(
		canvasPowerReferenceParamValues(values, params, references),
		params,
		references,
	)
	if err != nil {
		return nil, err
	}
	return bound.Values, nil
}

// Canvas media references are the source of truth for media parameters. Clear
// matching saved values before binding so a per-image child request cannot
// retain media selected for another child request.
func canvasPowerReferenceParamValues(
	values map[string]any,
	params []energonservice.PowerParam,
	references []energoninput.MediaReference,
) map[string]any {
	if len(references) == 0 {
		return values
	}
	kinds := make(map[string]bool, len(references))
	for _, reference := range references {
		kind := strings.ToLower(strings.TrimSpace(reference.Kind))
		if kind != "" {
			kinds[kind] = true
		}
	}
	result := make(map[string]any, len(values))
	for key, value := range values {
		result[key] = value
	}
	for _, param := range params {
		for kind := range kinds {
			if energoninput.MediaParamSupports(param, kind) {
				delete(result, strings.TrimSpace(param.Key))
				break
			}
		}
	}
	return result
}

func canvasPowerSourceFailure(sourceName string, err error) string {
	name := strings.TrimSpace(sourceName)
	if name == "" {
		name = "未命名来源"
	}
	return name + "：" + err.Error()
}

func (s Service) RunCanvasPower(ctx context.Context, req CanvasPowerRunRequest) (result map[string]any, resultErr error) {
	defer func() {
		if recovered := recover(); recovered != nil {
			resultErr = runtimePanicError(recovered)
		}
	}()
	prepared, err := s.prepareCanvasPower(ctx, req)
	if err != nil {
		return nil, err
	}
	execution := newCanvasPowerExecution(prepared)
	executionContext, err := s.startCanvasPowerExecution(ctx, execution, prepared.releaseID, prepared.teamID)
	if err != nil {
		return nil, err
	}
	defer execution.releaseRunLease()
	if execution.canceled {
		return map[string]any{
			"run_id":     execution.run.ID,
			"request_id": execution.requestID,
			"status":     teammodel.RunStatusCanceled,
		}, nil
	}

	if isWritingPower(execution.power) {
		return s.runInitialWriting(executionContext, execution)
	}
	if err := s.notifyCanvasPowerCreated(executionContext, execution); err != nil {
		return nil, err
	}
	if !worker.Active() {
		return execution.result(teammodel.RunStatusRunning, nil), nil
	}

	onStream := s.canvasPowerStream(executionContext, execution.requestID, execution.request.OnStream)
	output, runErr := s.executePower(
		executionContext,
		execution.requestID,
		execution.power,
		execution.input,
		canvasPowerConstraints(execution.request),
		execution.request.Billing,
		onStream,
	)
	return s.completeCanvasPowerExecution(executionContext, execution, output, runErr)
}

func canvasPowerRunInput(req CanvasPowerRunRequest) map[string]any {
	input := mergeMaps(req.Input, req.Params)
	// Never append the visual reference index block onto speech/audio prompts, or TTS
	// models will speak "参考素材索引（顺序与本次媒体输入一致）..." out loud.
	if len(req.MediaReferences) > 0 &&
		!strings.EqualFold(strings.TrimSpace(req.Kind), "audio") &&
		!strings.EqualFold(strings.TrimSpace(req.PowerKey), "tts") {
		input["prompt"] = energoninput.AppendMediaReferenceIndex(
			textValue(input["prompt"]),
			req.MediaReferences,
		)
	}
	return input
}

func powerOutputValue(raw any, kind string) map[string]any {
	if raw == nil {
		return map[string]any{}
	}
	switch raw.(type) {
	case map[string]any, botprotocol.Output:
		return mapValue(raw)
	}
	if row := mapValue(raw); len(row) > 0 {
		return row
	}
	if values, ok := raw.([]any); ok {
		list := stringSlice(values)
		if len(list) > 0 {
			return map[string]any{powerOutputListKey(kind): list}
		}
	}
	if text := textValue(raw); text != "" {
		return map[string]any{powerOutputScalarKey(kind): text}
	}
	return map[string]any{}
}

func powerOutputScalarKey(kind string) string {
	switch assetservice.NormalizeKind(kind) {
	case "image":
		return "image"
	case "video":
		return "video"
	case "audio":
		return "audio"
	case "file":
		return "file"
	default:
		return "text"
	}
}

func (s Service) saveCanvasPowerResult(
	ctx context.Context,
	run teammodel.Run,
	metadata map[string]any,
	nodeRunID uint64,
	requestID string,
	content map[string]any,
) (*assetmodel.Asset, *assetmodel.Version, error) {
	if !boolValue(metadata["persist_result"]) {
		return nil, nil, nil
	}
	var asset *assetmodel.Asset
	var version *assetmodel.Version
	err := withRunExecutionCommit(ctx, run.ID, func(tx context.Context) error {
		var err error
		asset, version, err = s.asset.SaveVersionInTransaction(tx, assetservice.SaveVersionRequest{
			ProjectID:   run.ProjectID,
			CanvasID:    uint64Value(metadata["canvas_id"]),
			BodyID:      run.BodyID,
			TeamID:      run.TeamID,
			FlowID:      uint64Value(metadata["flow_id"]),
			AssetCateID: uint64Value(metadata["asset_cate_id"]),
			RunID:       run.ID,
			NodeRunID:   nodeRunID,
			ReleaseID:   run.ReleaseID,
			RequestID:   requestID,
			NodeKey:     firstText(metadata["node_key"]),
			Name:        firstText(metadata["node_name"]),
			Kind:        firstText(metadata["kind"]),
			Role:        assetmodel.RoleMaterial,
			Content:     content,
		})
		return err
	})
	return asset, version, err
}

func powerOutputListKey(kind string) string {
	switch assetservice.NormalizeKind(kind) {
	case "image":
		return "images"
	case "video":
		return "videos"
	case "audio":
		return "audios"
	case "file":
		return "files"
	default:
		return "texts"
	}
}

func primaryPowerParamKey(params []energonservice.PowerParam) string {
	for _, param := range params {
		if !energoninput.IsPromptParamType(param.Type) {
			continue
		}
		if key := strings.TrimSpace(param.Key); key != "" {
			return key
		}
	}
	return ""
}

func resolveSourceTargetID(explicit uint64, input map[string]any) uint64 {
	if explicit > 0 {
		return explicit
	}
	for _, key := range []string{"source_target_id", "sourceTargetId", "power_target_id", "powerTargetId"} {
		if id := uint64Value(input[key]); id > 0 {
			return id
		}
	}
	return 0
}

func singleFlowPayload(flow teammodel.Flow) GraphFlow {
	if flow.ID == 0 {
		return GraphFlow{}
	}
	rows := flowPayloads([]teammodel.Flow{flow})
	if len(rows) == 0 {
		return GraphFlow{}
	}
	return rows[0]
}

func (s Service) publishedTeamOptions(ctx context.Context) []TeamOption {
	teams := s.repo.ListEnabledTeams(ctx)
	releases := s.repo.CurrentTeamReleases(ctx, teams)
	result := make([]TeamOption, 0, len(teams))
	for _, team := range teams {
		release, exists := releases[team.ID]
		if !exists {
			continue
		}
		graph, err := runtimeGraphFromRelease(release)
		if err != nil {
			continue
		}
		result = append(result, TeamOption{
			ID:        team.ID,
			CateID:    team.CateID,
			ReleaseID: release.ID,
			Name:      team.Name,
			Flows:     flowPayloads(graph.Flows),
			Roles:     rolePayloads(graph.Roles),
		})
	}
	return result
}

func mergeMaps(items ...map[string]any) map[string]any {
	result := map[string]any{}
	for _, item := range items {
		for key, value := range item {
			result[key] = value
		}
	}
	return result
}

func (s Service) canvasPowerStream(ctx context.Context, requestID string, notify func(map[string]any)) func(map[string]any) {
	return func(payload map[string]any) {
		_, _ = s.streams.WritePayload(ctx, requestID, stream.NormalizePayload(stream.FeaturePower, payload))
		if notify != nil {
			notify(payload)
		}
	}
}
