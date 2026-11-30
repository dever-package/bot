package input

import (
	"context"
	"fmt"
	"strings"

	botmodel "github.com/dever-package/bot/model/energon"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
)

func BuildMapped(
	ctx context.Context,
	repo Repository,
	req *botprotocol.ShemicRequest,
	target Target,
) (botprotocol.MappedInput, error) {
	// ComfyUI 节点直接接收文件 URL，不应用服务参数的内容编码配置。
	return buildMapped(ctx, repo, req, target, req.Protocol != botmodel.ProtocolComfyUI)
}

// Execution receipts keep file references; encode their content only when sending.
func BuildMappedReferences(ctx context.Context, repo Repository, req *botprotocol.ShemicRequest, target Target) (botprotocol.MappedInput, error) {
	return buildMapped(ctx, repo, req, target, false)
}

func buildMapped(
	ctx context.Context,
	repo Repository,
	req *botprotocol.ShemicRequest,
	target Target,
	formatFileValues bool,
) (botprotocol.MappedInput, error) {
	preserveNumbers := req.Protocol == botmodel.ProtocolComfyUI
	labels := inputParamLabels(ctx, repo, target.PowerID, target.ServiceID)
	params := repo.ParamMap(ctx)
	powerParams := BuildPowerParams(ctx, repo, target.PowerID, target.ServiceID)
	normalized := NormalizeParamInput(ctx, repo, target.PowerID, target.ServiceID, req.Input, params, preserveNumbers)
	normalized = ApplyPowerParamDefaults(normalized, powerParams, preserveNumbers)
	normalized = prepareMediaGenerationPromptInput(ctx, repo, req, target, normalized, params)
	if err := ValidatePowerParamValues(powerParams, normalized); err != nil {
		return botprotocol.NewMappedInput(normalized, labels), err
	}
	configuredParamIDs, activeParamIDs := powerParamActivation(powerParams, normalized)
	normalized = FilterInactivePowerParamValues(powerParams, normalized)
	serviceParams := repo.ServiceParamsByService(ctx, target.ServiceID)
	serviceParamIDs := ActiveServiceParamIDs(ctx, repo, target.ServiceID)
	providerInput := removeUnmappedConditionValues(
		powerParams,
		normalized,
		MappedServiceParamIDs(ctx, repo, target.ServiceID),
		ServiceParamConditionControllerIDs(serviceParams),
		params,
	)
	mapped := botprotocol.NewMappedInput(providerInput, labels)

	if err := validatePowerMainParams(ctx, repo, req, target.PowerID, normalized, params, serviceParamIDs, configuredParamIDs, activeParamIDs); err != nil {
		return mapped, err
	}
	if err := validatePowerAttachmentCounts(powerParams, normalized, params, configuredParamIDs, activeParamIDs); err != nil {
		return mapped, err
	}

	if len(serviceParams) == 0 {
		return mapped, nil
	}

	requiredServiceParamIDs := requiredServiceParamIDs(
		ctx,
		repo,
		target.PowerID,
		target.ServiceID,
		params,
		configuredParamIDs,
		activeParamIDs,
	)
	comboConsumedParamIDs := collectComboConsumedParamIDs(serviceParams)
	fileValueCache := map[string]serviceParamFileCacheEntry{}
	fileValues := map[int]any{}
	for _, serviceParam := range serviceParams {
		if !IsActive(serviceParam.Status) {
			continue
		}
		condition := EffectiveServiceParamCondition(serviceParam, serviceParams)
		if !ServiceParamConditionMatches(condition, normalized, params) {
			continue
		}
		if serviceParam.ParamRule == paramRuleFixedMap {
			if !fixedServiceParamIsActive(serviceParam, normalized, params, configuredParamIDs, activeParamIDs) {
				continue
			}
			fixedValue, err := fixedServiceParamValue(serviceParam, preserveNumbers)
			if err != nil {
				return mapped, err
			}
			mapped.Params = append(mapped.Params, botprotocol.MappedParam{
				ParamID:   0,
				ParamKey:  "",
				InputKey:  "",
				ParamName: strings.TrimSpace(serviceParam.Name),
				ParamType: "fixed",
				NativeKey: serviceParam.Key,
				ParamRule: serviceParam.ParamRule,
				Value:     fixedValue,
			})
			continue
		}

		param, ok := params[serviceParam.ParamID]
		if !ok {
			return mapped, fmt.Errorf("服务参数“%s”绑定的内部参数不存在", serviceParam.Key)
		}
		if !IsActive(param.Status) {
			return mapped, fmt.Errorf("服务参数“%s”绑定的内部参数“%s”已停用", serviceParam.Key, param.Name)
		}
		if configuredParamIDs[param.ID] && !activeParamIDs[param.ID] {
			continue
		}
		if NormalizeParamControlType(param.Type) == "description" {
			continue
		}

		if serviceParam.ParamRule == paramRuleComboMap {
			nativeValue, mappedOK, err := mapComboServiceParamValue(ctx, repo, serviceParam, normalized, params, serviceParams)
			if err != nil {
				return mapped, err
			}
			if !mappedOK {
				continue
			}
			mapped.Params = append(mapped.Params, botprotocol.MappedParam{
				ParamID:   param.ID,
				ParamKey:  strings.TrimSpace(param.Key),
				InputKey:  comboInputKey(serviceParam.Mapping, params, serviceParams),
				ParamName: ServiceParamDisplayName(serviceParam, param),
				ParamType: NormalizeParamControlType(param.Type),
				NativeKey: serviceParam.Key,
				ParamRule: serviceParam.ParamRule,
				Value:     nativeValue,
			})
			continue
		}

		if comboConsumedParamIDs[serviceParam.ParamID] {
			continue
		}

		inputKey, value, exists := resolveServiceParamInputValue(normalized, serviceParam, param, preserveNumbers)
		if condition.Value == botmodel.ReferenceModeTransition && params[condition.ParamID].Key == "referenceMode" &&
			(param.Key == "firstFrame" || param.Key == "lastFrame") && len(StringList(value)) != 1 {
			return mapped, fmt.Errorf("自然转场需要一张起始图和一张目标图，请检查“%s”", ServiceParamDisplayName(serviceParam, param))
		}
		if !exists {
			if requiredServiceParamIDs[serviceParam.ID] && ParamRequiresInput(param) {
				if allowsRuntimePromptlessContinuation(req, param) {
					continue
				}
				return mapped, fmt.Errorf("缺少必填参数“%s”", ServiceParamDisplayName(serviceParam, param))
			}
			continue
		}

		nativeValue, mappedOK, err := mapServiceParamValue(ctx, repo, serviceParam, param, value, preserveNumbers)
		if err != nil {
			return mapped, err
		}
		if !mappedOK {
			continue
		}
		if IsFileParamType(param.Type) && serviceParam.ParamRule != paramRuleObjectList {
			fileValues[len(mapped.Params)] = nativeValue
		}
		if formatFileValues && serviceParam.ParamRule != paramRuleObjectList {
			nativeValue, err = formatServiceParamFileValue(ctx, serviceParam, param, nativeValue, fileValueCache)
			if err != nil {
				return mapped, fmt.Errorf("服务参数“%s”文件转换失败: %w", ServiceParamDisplayName(serviceParam, param), err)
			}
		}

		fileValueFormat := ""
		if !formatFileValues && req.Protocol != botmodel.ProtocolComfyUI && IsFileParamType(param.Type) && serviceParam.ParamRule != paramRuleObjectList {
			fileValueFormat = serviceParam.FileValueFormat
		}
		mappedParamType := NormalizeParamControlType(param.Type)
		if serviceParam.ParamRule == paramRuleObjectList {
			mappedParamType = "object_list"
		}
		mapped.Params = append(mapped.Params, botprotocol.MappedParam{
			ParamID:         param.ID,
			ParamKey:        strings.TrimSpace(param.Key),
			InputKey:        inputKey,
			ParamName:       ServiceParamDisplayName(serviceParam, param),
			ParamType:       mappedParamType,
			NativeKey:       serviceParam.Key,
			ParamRule:       serviceParam.ParamRule,
			Value:           nativeValue,
			FileValueFormat: fileValueFormat,
		})
	}
	compileMappedMediaGenerationPrompt(&mapped, fileValues, target, req.MediaReferencePrompt)
	applyPromptMappedParams(&mapped)

	return mapped, nil
}

func validatePowerAttachmentCounts(
	powerParams []PowerParam,
	input map[string]any,
	params map[uint64]botmodel.Param,
	configuredParamIDs map[uint64]bool,
	activeParamIDs map[uint64]bool,
) error {
	activePowerParams := FilterActivePowerParams(powerParams, input)
	capacities := map[uint64]int{}
	for _, powerParam := range activePowerParams {
		if configuredParamIDs[powerParam.ParamID] && !activeParamIDs[powerParam.ParamID] {
			continue
		}
		param, ok := params[powerParam.ParamID]
		if !ok || !IsActive(param.Status) || !IsFileParamType(param.Type) {
			continue
		}
		capacity := powerParam.MaxFiles
		if NormalizeParamControlType(param.Type) == "file" {
			capacity = 1
		}
		if current, exists := capacities[param.ID]; !exists || capacity > current {
			capacities[param.ID] = capacity
		}
	}

	checked := map[uint64]struct{}{}
	for _, powerParam := range activePowerParams {
		if _, exists := checked[powerParam.ParamID]; exists {
			continue
		}
		checked[powerParam.ParamID] = struct{}{}
		if configuredParamIDs[powerParam.ParamID] && !activeParamIDs[powerParam.ParamID] {
			continue
		}
		param, ok := params[powerParam.ParamID]
		if !ok || !IsActive(param.Status) || !IsFileParamType(param.Type) {
			continue
		}
		_, value, exists := ResolveParamValue(input, param)
		if !exists {
			continue
		}
		count := len(StringList(value))
		capacity := capacities[param.ID]
		if count > 0 && capacity <= 0 {
			return fmt.Errorf("参数“%s”当前来源未配置可用的附件位置", param.Name)
		}
		if count > capacity {
			return fmt.Errorf("参数“%s”当前来源最多允许 %d 个文件，当前传入 %d 个", param.Name, capacity, count)
		}
	}
	return nil
}

func fixedServiceParamValue(serviceParam botmodel.ServiceParam, preserveNumbers ...bool) (any, error) {
	value, err := FixedValueByType(serviceParam.FixedValueType, serviceParam.Mapping, preserveNumbers...)
	if err != nil {
		return nil, fmt.Errorf("服务参数“%s”的%s", serviceParam.Key, err.Error())
	}
	return value, nil
}

func fixedServiceParamIsActive(
	serviceParam botmodel.ServiceParam,
	input map[string]any,
	params map[uint64]botmodel.Param,
	configuredParamIDs map[uint64]bool,
	activeParamIDs map[uint64]bool,
) bool {
	if serviceParam.ParamID == 0 {
		return true
	}
	if !configuredParamIDs[serviceParam.ParamID] || !activeParamIDs[serviceParam.ParamID] {
		return false
	}
	param, ok := params[serviceParam.ParamID]
	if !ok || !IsActive(param.Status) {
		return false
	}
	_, _, exists := ResolveParamValue(input, param)
	return exists
}

func validatePowerMainParams(
	ctx context.Context,
	repo Repository,
	req *botprotocol.ShemicRequest,
	powerID uint64,
	input map[string]any,
	params map[uint64]botmodel.Param,
	serviceParamIDs map[uint64]bool,
	configuredParamIDs map[uint64]bool,
	activeParamIDs map[uint64]bool,
) error {
	for _, powerParam := range ConfiguredPowerParams(ctx, repo, powerID) {
		if configuredParamIDs[powerParam.ParamID] && !activeParamIDs[powerParam.ParamID] {
			continue
		}
		if !ShowPowerParamForSource(powerParam, serviceParamIDs) || !PowerParamRequiresInput(powerParam) {
			continue
		}
		param, ok := params[powerParam.ParamID]
		if !ok || !IsActive(param.Status) || !ParamRequiresInput(param) {
			continue
		}
		if serviceParamIDs[param.ID] {
			continue
		}
		if _, _, exists := ResolveParamValue(input, param); !exists {
			if allowsRuntimePromptlessContinuation(req, param) {
				continue
			}
			return fmt.Errorf("缺少必填参数“%s”", param.Name)
		}
	}
	return nil
}

func allowsRuntimePromptlessContinuation(req *botprotocol.ShemicRequest, param botmodel.Param) bool {
	if req == nil || !IsPromptParam(param) {
		return false
	}
	if !strings.EqualFold(strings.TrimSpace(req.PromptOwner), botprotocol.PromptOwnerAgentRuntime) {
		return false
	}
	event, ok := req.Input["runtime_event"].(map[string]any)
	if !ok {
		return false
	}
	eventType := strings.ToLower(strings.TrimSpace(botprotocol.AsText(event["type"])))
	if eventType == "" {
		return false
	}
	if len(req.History) > 0 || eventType == "session_started" {
		return true
	}
	if eventType == "completion_review" {
		// 正文审核刻意不继承聊天历史；实际任务简报与候选正文就是本轮输入。
		brief, _ := event["document_brief"].(map[string]any)
		return strings.TrimSpace(botprotocol.AsText(brief["content_requirements"])) != "" &&
			strings.TrimSpace(botprotocol.AsText(event["candidate_text"])) != ""
	}
	// A document writer starts from a normalized runtime brief instead of a raw
	// chat prompt. Requiring that brief keeps other promptless events rejected.
	return eventType == "document_writer_started" &&
		strings.TrimSpace(botprotocol.AsText(event["content_requirements"])) != ""
}

func inputParamLabels(ctx context.Context, repo Repository, powerID uint64, serviceID uint64) map[string]string {
	labels := map[string]string{}
	params := repo.ParamMap(ctx)

	for _, powerParam := range ConfiguredPowerParams(ctx, repo, powerID) {
		if param, ok := params[powerParam.ParamID]; ok {
			addInputParamLabels(labels, param)
		}
	}
	for _, serviceParam := range repo.ServiceParamsByService(ctx, serviceID) {
		if !IsActive(serviceParam.Status) || !serviceParamAcceptsInput(serviceParam) {
			continue
		}
		if param, ok := params[serviceParam.ParamID]; ok {
			addServiceParamInputLabels(labels, serviceParam, param)
		}
	}
	return labels
}

func requiredServiceParamIDs(
	ctx context.Context,
	repo Repository,
	powerID uint64,
	serviceID uint64,
	params map[uint64]botmodel.Param,
	configuredParamIDs map[uint64]bool,
	activeParamIDs map[uint64]bool,
) map[uint64]bool {
	result := map[uint64]bool{}
	if serviceID == 0 {
		return result
	}

	serviceParamIDs := ActiveServiceParamIDs(ctx, repo, serviceID)
	powerParamsByParamID := map[uint64][]botmodel.PowerParam{}
	for _, powerParam := range ConfiguredPowerParams(ctx, repo, powerID) {
		if _, ok := params[powerParam.ParamID]; !ok {
			continue
		}
		powerParamsByParamID[powerParam.ParamID] = append(powerParamsByParamID[powerParam.ParamID], powerParam)
	}

	usedPowerParams := map[[2]uint64]struct{}{}
	for _, serviceParam := range repo.ServiceParamsByService(ctx, serviceID) {
		if !IsActive(serviceParam.Status) || !serviceParamAcceptsInput(serviceParam) {
			continue
		}
		if configuredParamIDs[serviceParam.ParamID] && !activeParamIDs[serviceParam.ParamID] {
			continue
		}
		param, ok := params[serviceParam.ParamID]
		if !ok || !IsActive(param.Status) {
			continue
		}
		powerParam, ok := PickPowerParam(powerParamsByParamID[param.ID], usedPowerParams)
		if !ok || !ShowPowerParamForSource(powerParam, serviceParamIDs) {
			continue
		}
		result[serviceParam.ID] = PowerParamRequiresInput(powerParam)
	}
	return result
}

func ActiveServiceParamIDs(ctx context.Context, repo Repository, serviceID uint64) map[uint64]bool {
	result := MappedServiceParamIDs(ctx, repo, serviceID)
	if serviceID == 0 {
		return result
	}
	serviceParams := activeServiceParams(ctx, repo, serviceID)
	if len(serviceParams) == 0 {
		return nil
	}
	for _, serviceParam := range serviceParams {
		if serviceParam.ActiveWhenParamID > 0 {
			result[serviceParam.ActiveWhenParamID] = true
		}
		if serviceParam.OptionGroupParamID > 0 {
			result[serviceParam.OptionGroupParamID] = true
		}
	}
	return result
}

func MappedServiceParamIDs(ctx context.Context, repo Repository, serviceID uint64) map[uint64]bool {
	if serviceID == 0 {
		return nil
	}
	result := map[uint64]bool{}
	for _, serviceParam := range repo.ServiceParamsByService(ctx, serviceID) {
		if !IsActive(serviceParam.Status) || !serviceParamAcceptsInput(serviceParam) {
			continue
		}
		if serviceParam.ParamID > 0 {
			result[serviceParam.ParamID] = true
		}
		if serviceParam.ParamRule == paramRuleComboMap {
			for _, paramID := range DecodeServiceParamComboMapping(serviceParam.Mapping).ParamIDs {
				if paramID > 0 {
					result[paramID] = true
				}
			}
		}
	}
	return result
}
