package energon

import (
	"context"
	"fmt"
	"strings"

	botmodel "github.com/dever-package/bot/model/energon"
	botinput "github.com/dever-package/bot/service/energon/input"
	uploadrepo "github.com/dever-package/front/service/upload/repository"
)

type PowerParam = botinput.PowerParam
type PowerParamOption = botinput.PowerParamOption
type PowerParamConfig = botinput.PowerParamConfig
type PowerSource = botinput.PowerSource

type powerParamConfigMode uint8

const (
	powerParamConfigForm powerParamConfigMode = iota
	powerParamConfigRuntime
	powerParamConfigTarget
)

func (s GatewayService) PowerParams(ctx context.Context, powerKey string) ([]PowerParam, error) {
	config, err := s.PowerParamConfig(ctx, powerKey, 0)
	if err != nil {
		return nil, err
	}
	return config.Params, nil
}

// AvailablePowerSources returns source choices without building the power's
// parameter form. Callers that only render a model/source selector should use
// this path to avoid loading unrelated parameter mappings and upload rules.
func (s GatewayService) AvailablePowerSources(ctx context.Context, powerKey string) ([]PowerSource, error) {
	ctx = withRepoRequestCache(ctx)
	powerKey = strings.TrimSpace(powerKey)
	if powerKey == "" {
		return nil, fmt.Errorf("能力不能为空")
	}
	power, ok := s.repo.PowerByName(ctx, powerKey)
	if !ok || !isActive(power.Status) {
		return nil, fmt.Errorf("未匹配到能力: %s", powerKey)
	}
	sources, _ := s.powerSources(ctx, power, 0)
	return sources, nil
}

func NormalizePowerParamInput(input map[string]any, params []PowerParam) map[string]any {
	return botinput.NormalizePowerParamInput(input, params)
}

func ApplyPowerParamDefaults(values map[string]any, params []PowerParam) map[string]any {
	return botinput.ApplyPowerParamDefaults(values, params)
}

func PreparePowerParamInput(input map[string]any, params []PowerParam) (map[string]any, []string) {
	values := ApplyPowerParamDefaults(NormalizePowerParamInput(input, params), params)
	activeParams := botinput.FilterActivePowerParams(params, values)
	values = botinput.FilterInactivePowerParamValues(params, values)
	missing := make([]string, 0)
	for _, param := range activeParams {
		if !param.Required || !botinput.IsMissing(values[param.Key]) {
			continue
		}
		name := strings.TrimSpace(param.Name)
		if name == "" {
			name = strings.TrimSpace(param.Key)
		}
		missing = append(missing, name)
	}
	return values, missing
}

func (s GatewayService) PowerParamConfig(ctx context.Context, powerKey string, targetID uint64) (PowerParamConfig, error) {
	return s.powerParamConfig(ctx, powerKey, targetID, powerParamConfigForm)
}

// RuntimePowerParamConfig returns the parameter contract used by callers that
// cannot expose a source picker. Without an explicit target, all active source
// parameters are merged and the gateway selects a compatible source at run time.
func (s GatewayService) RuntimePowerParamConfig(ctx context.Context, powerKey string, targetID uint64) (PowerParamConfig, error) {
	return s.powerParamConfig(ctx, powerKey, targetID, powerParamConfigRuntime)
}

// PowerTargetParamConfig returns the exact parameter contract for one power
// target. It is used by headless callers to evaluate automatic source
// candidates without merging source-specific media parameters together.
func (s GatewayService) PowerTargetParamConfig(ctx context.Context, powerKey string, targetID uint64) (PowerParamConfig, error) {
	return s.powerParamConfig(ctx, powerKey, targetID, powerParamConfigTarget)
}

func (s GatewayService) powerParamConfig(
	ctx context.Context,
	powerKey string,
	targetID uint64,
	mode powerParamConfigMode,
) (PowerParamConfig, error) {
	ctx = withRepoRequestCache(ctx)
	powerKey = strings.TrimSpace(powerKey)
	if powerKey == "" {
		return PowerParamConfig{}, fmt.Errorf("能力不能为空")
	}

	power, ok := s.repo.PowerByName(ctx, powerKey)
	if !ok {
		return PowerParamConfig{}, fmt.Errorf("未匹配到能力: %s", powerKey)
	}

	requestedTargetID := targetID
	sourceRule := normalizePowerSourceRule(int(power.SourceRule))
	if mode != powerParamConfigTarget && sourceRule != powerSourceRulePick {
		targetID = 0
	}
	sources, selectedTargetID := s.powerSources(ctx, power, targetID)
	selectedTargetID, mergeSources, err := resolvePowerParamSelection(
		sourceRule,
		requestedTargetID,
		selectedTargetID,
		mode,
	)
	if err != nil {
		return PowerParamConfig{}, err
	}
	optionSources := sources
	if mode != powerParamConfigForm && !mergeSources {
		optionSources = nil
		for _, source := range sources {
			if source.TargetID == selectedTargetID {
				optionSources = append(optionSources, source)
				break
			}
		}
	}
	s.preloadPowerParamOptions(ctx, power.ID, optionSources)
	if mode == powerParamConfigForm {
		sources = s.hydratePowerSourceSupportedOptions(ctx, sources)
	}
	params := []PowerParam{}
	if !mergeSources {
		serviceID := powerSourceServiceID(sources, selectedTargetID)
		params = botinput.BuildPowerParams(ctx, s.repo, power.ID, serviceID)
	} else {
		selectedTargetID = 0
		params = botinput.BuildPowerParamsForServices(ctx, s.repo, power.ID, powerSourceServiceIDs(sources))
	}
	params = hydratePowerParamAcceptedKinds(ctx, params)
	return PowerParamConfig{
		SourceRule:       sourceRule,
		SelectedTargetID: selectedTargetID,
		Sources:          sources,
		Params:           params,
	}, nil
}

// CompatiblePowerSourcesForOptions returns sources whose explicit service
// mappings cover every canonical option value in the request.
func (s GatewayService) CompatiblePowerSourcesForOptions(
	ctx context.Context,
	powerKey string,
	requirements map[string][]string,
) ([]PowerSource, error) {
	ctx = withRepoRequestCache(ctx)
	sources, err := s.AvailablePowerSources(ctx, powerKey)
	if err != nil {
		return nil, err
	}
	s.preloadPowerParamOptions(ctx, 0, sources)
	result := make([]PowerSource, 0, len(sources))
	for _, source := range s.hydratePowerSourceSupportedOptions(ctx, sources) {
		if powerSourceSupportsOptionRequirements(source, requirements) {
			result = append(result, source)
		}
	}
	return result, nil
}

func (s GatewayService) hydratePowerSourceSupportedOptions(
	ctx context.Context,
	sources []PowerSource,
) []PowerSource {
	result := append([]PowerSource(nil), sources...)
	for index := range result {
		result[index].SupportedOptions = botinput.BuildSupportedOptionsForService(
			ctx,
			s.repo,
			result[index].ServiceID,
		)
	}
	return result
}

func (s GatewayService) preloadPowerParamOptions(ctx context.Context, powerID uint64, sources []PowerSource) {
	paramIDs := make([]uint64, 0)
	if powerID > 0 {
		params := s.repo.ParamMap(ctx)
		for _, powerParam := range botinput.ConfiguredPowerParams(ctx, s.repo, powerID) {
			param, exists := params[powerParam.ParamID]
			if exists && botinput.IsActive(param.Status) && botinput.IsOptionParamType(param.Type) {
				paramIDs = append(paramIDs, param.ID)
			}
		}
	}
	for _, serviceID := range powerSourceServiceIDs(sources) {
		paramIDs = append(paramIDs, botinput.SupportedOptionParamIDs(ctx, s.repo, serviceID)...)
	}
	s.repo.PreloadParamOptions(ctx, paramIDs)
}

func powerSourceSupportsOptionRequirements(
	source PowerSource,
	requirements map[string][]string,
) bool {
	for key, values := range requirements {
		if !botinput.SupportsAllOptionValues(source.SupportedOptions, key, values) {
			return false
		}
	}
	return true
}

func resolvePowerParamSelection(
	sourceRule int16,
	requestedTargetID uint64,
	resolvedTargetID uint64,
	mode powerParamConfigMode,
) (uint64, bool, error) {
	if mode == powerParamConfigTarget {
		if requestedTargetID == 0 || resolvedTargetID != requestedTargetID {
			return 0, false, fmt.Errorf("指定来源不存在或不可用: %d", requestedTargetID)
		}
		return requestedTargetID, false, nil
	}
	if sourceRule != powerSourceRulePick {
		return 0, true, nil
	}
	if requestedTargetID > 0 {
		if resolvedTargetID != requestedTargetID && mode != powerParamConfigForm {
			return 0, false, fmt.Errorf("指定来源不存在或不可用: %d", requestedTargetID)
		}
		return requestedTargetID, false, nil
	}
	if mode == powerParamConfigRuntime {
		return 0, true, nil
	}
	return resolvedTargetID, false, nil
}

func hydratePowerParamAcceptedKinds(ctx context.Context, params []PowerParam) []PowerParam {
	ctx = withRepoRequestCache(ctx)
	result := append([]PowerParam(nil), params...)
	for index := range result {
		param := result[index]
		controlType := botinput.NormalizeParamControlType(param.Type)
		if (controlType != "file" && controlType != "files") || param.UploadRuleID == 0 {
			continue
		}
		kinds := cachedRepoValue(ctx, "upload-rule-kinds:"+repoID(param.UploadRuleID), func() []string {
			rule, err := uploadrepo.FindUploadRule(ctx, param.UploadRuleID)
			if err != nil {
				return nil
			}
			return uploadRuleAcceptedKinds(rule.Accept)
		})
		result[index].AcceptedKinds = append([]string(nil), kinds...)
	}
	return result
}

func uploadRuleAcceptedKinds(accept string) []string {
	tokens := uploadrepo.SplitAccept(accept)
	if len(tokens) == 0 {
		return []string{"image", "video", "audio", "file"}
	}
	result := make([]string, 0, 4)
	seen := map[string]struct{}{}
	appendKind := func(kind string) {
		if _, exists := seen[kind]; exists {
			return
		}
		seen[kind] = struct{}{}
		result = append(result, kind)
	}
	for _, token := range tokens {
		switch {
		case token == "*" || token == "*/*":
			return []string{"image", "video", "audio", "file"}
		case strings.HasPrefix(token, "image/"):
			appendKind("image")
		case strings.HasPrefix(token, "video/"):
			appendKind("video")
		case strings.HasPrefix(token, "audio/"):
			appendKind("audio")
		default:
			appendKind("file")
		}
	}
	return result
}

func powerSourceServiceIDs(sources []PowerSource) []uint64 {
	serviceIDs := make([]uint64, 0, len(sources))
	for _, source := range sources {
		if source.ServiceID > 0 {
			serviceIDs = append(serviceIDs, source.ServiceID)
		}
	}
	return serviceIDs
}

func powerSourceServiceID(sources []PowerSource, targetID uint64) uint64 {
	for _, source := range sources {
		if source.TargetID == targetID {
			return source.ServiceID
		}
	}
	return 0
}

func (s GatewayService) powerSources(ctx context.Context, power botmodel.Power, selectedTargetID uint64) ([]PowerSource, uint64) {
	targets := cachedRepoValue(ctx, "available-targets:power:"+repoID(power.ID), func() []availablePowerTarget {
		return s.availablePowerTargets(ctx, []uint64{power.ID})[power.ID]
	})
	sources := make([]PowerSource, 0, len(targets))
	firstTargetID := uint64(0)
	selectedExists := false

	for _, available := range targets {
		target := available.Target
		service := available.Service
		provider := available.Provider
		source := PowerSource{
			ID:             target.ID,
			TargetID:       target.ID,
			ServiceID:      service.ID,
			ServiceName:    service.Name,
			VideoAudioMode: service.VideoAudioMode,
			ProviderID:     provider.ID,
			ProviderName:   provider.Name,
			Name:           powerSourceName(provider.Name, service.Name),
			Sort:           target.Sort,
		}
		sources = append(sources, source)
		if firstTargetID == 0 {
			firstTargetID = target.ID
		}
		if selectedTargetID > 0 && selectedTargetID == target.ID {
			selectedExists = true
		}
	}

	if selectedTargetID > 0 && selectedExists {
		return sources, selectedTargetID
	}
	return sources, firstTargetID
}

func powerSourceName(providerName string, serviceName string) string {
	serviceName = strings.TrimSpace(serviceName)
	providerName = strings.TrimSpace(providerName)
	if providerName == "" {
		return serviceName
	}
	if serviceName == "" || serviceName == providerName {
		return providerName
	}
	return providerName + " / " + serviceName
}
