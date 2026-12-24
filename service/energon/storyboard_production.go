package energon

import (
	"fmt"
	"maps"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"unicode"

	botmodel "github.com/dever-package/bot/model/energon"
)

type StoryboardProductionPromptRequest struct {
	ItemType       string
	ItemID         string
	ShotImageMode  string
	ReferenceMode  string
	FrameRole      string
	EditablePrompt string
	// PreviousSceneFrame marks a new-scene opening that receives a planned
	// frame where its characters appeared, to keep their look across scenes.
	PreviousSceneFrame bool
	// NativeAudio keeps authored speech inside the video request. The separate
	// storyboard dubbing workflow leaves this false; the production plan owns it.
	NativeAudio bool
}

type StoryboardProductionPrompt struct {
	Prompt                        string
	StartFramePrompt              string
	EndFramePrompt                string
	AspectRatio                   string
	Duration                      int
	ReferenceMode                 string
	ImageSequenceFixedConstraints []string
}

// BuildStoryboardProductionPrompt projects a confirmed storyboard item into
// the final prompt used by image, video and speech powers. It deliberately depends on
// structured storyboard fields instead of topic-specific keyword inference.
func BuildStoryboardProductionPrompt(
	document map[string]any,
	request StoryboardProductionPromptRequest,
) (StoryboardProductionPrompt, error) {
	itemType := strings.ToLower(strings.TrimSpace(request.ItemType))
	itemID := strings.TrimSpace(request.ItemID)
	editablePrompt := strings.TrimSpace(request.EditablePrompt)
	if itemID == "" {
		return StoryboardProductionPrompt{}, fmt.Errorf("分镜制作条目缺少 item_id")
	}
	context := storyboardProductionContextFromDocument(document)
	switch itemType {
	case "speech":
		return storyboardSpeechProductionPrompt(document, itemID, editablePrompt)
	case "character", "scene", "prop":
		material, found := storyboardProductionItem(document["materials"], itemID)
		if !found {
			return StoryboardProductionPrompt{}, fmt.Errorf("分镜素材不存在: %s", itemID)
		}
		if requiredString(material, "type") != itemType {
			return StoryboardProductionPrompt{}, fmt.Errorf("分镜素材类型与制作节点不一致")
		}
		// A generated scene plate and its first frame must look from the same side.
		// Keep shared settings and explicit material edits independent of the board.
		if itemType == "scene" && editablePrompt == "" && len(storyboardStringItems(material["reference_keys"])) == 0 {
			shots, _ := storyboardValueItems(document["shots"])
			for _, raw := range shots {
				shot := raw.(map[string]any)
				if shot["continue_previous"] == true || !slices.Contains(storyboardStringItems(shot["material_ids"]), itemID) || slices.Contains(storyboardStringItems(shot["entering_material_ids"]), itemID) {
					continue
				}
				if stage := requiredString(shot, "spatial_layout"); stage != "" && strings.HasPrefix(requiredString(shot, "image_prompt"), stage) {
					editablePrompt = storyboardProductionClause("起拍现场的无人空景，保留实体初态", stage)
				}
				break
			}
		}
		return StoryboardProductionPrompt{
			Prompt:      storyboardMaterialProductionPrompt(context, material, editablePrompt),
			AspectRatio: context.aspectRatio,
		}, nil
	case "shot_image", "shot":
		shot, found := storyboardProductionItem(document["shots"], itemID)
		if !found {
			return StoryboardProductionPrompt{}, fmt.Errorf("分镜镜头不存在: %s", itemID)
		}
		if boundary, ok := document["chapter_boundary"].(map[string]any); ok {
			shots, _ := storyboardValueItems(document["shots"])
			if len(shots) > 0 && requiredString(shots[0].(map[string]any), "id") == itemID {
				connection := requiredString(boundary, "connection")
				boundaryShot := make(map[string]any, len(shot))
				for key, value := range shot {
					boundaryShot[key] = value
				}
				boundaryShot["continue_previous"] = connection == "continue"
				boundaryShot["match_previous"] = connection == "match"
				shot = boundaryShot
			}
		}
		mode := firstStoryboardText(request.ShotImageMode, requiredString(shot, "shot_image_mode"))
		if itemType == "shot" && mode == "" {
			mode = botmodel.StoryboardShotImageFirstFrame
		}
		mode = botmodel.NormalizeStoryboardShotImageMode(mode)
		points := storyboardProductionCutPoints(shot)
		shots, _ := storyboardValueItems(document["shots"])
		for index, raw := range shots {
			if requiredString(raw.(map[string]any), "id") != itemID {
				continue
			}
			if index > 0 && itemType == "shot_image" && shot["match_previous"] == true {
				points.previousExit = requiredString(mapField(shots[index-1].(map[string]any), "continuity_state"), "exit")
			}
			if index > 0 && itemType == "shot" {
				previous := shots[index-1].(map[string]any)
				points.previousExit = requiredString(mapField(previous, "continuity_state"), "exit")
				previousHandoff := mapField(previous, "handoff")
				points.incomingMotion = requiredString(previousHandoff, "outgoing_motion")
				points.incomingCamera = requiredString(previousHandoff, "camera_through")
				if shot["continue_previous"] == true {
					seenPrev := map[string]bool{}
					for prevIdx := index - 1; prevIdx >= 0; prevIdx-- {
						prevShot := shots[prevIdx].(map[string]any)
						for _, mid := range storyboardStringItems(prevShot["material_ids"]) {
							if !seenPrev[mid] {
								seenPrev[mid] = true
								points.previousMaterials = append(points.previousMaterials, mid)
							}
						}
						if prevShot["continue_previous"] != true {
							break
						}
					}
				}
			}
			if index+1 < len(shots) {
				next := shots[index+1].(map[string]any)
				points.nextContinues = storyboardVideoSharesEnd(shots, index)
				points.nextMatches = storyboardProductionCutPoints(next).matchAction
			}
			break
		}
		if itemType == "shot_image" {
			framePlan, err := PlanStoryboardVideoFrames(document, itemID)
			if err != nil {
				return StoryboardProductionPrompt{}, err
			}
			opening := maps.Clone(shot)
			opening["material_ids"] = framePlan.StartMaterialIDs
			var fixedConstraints []string
			if mode == botmodel.StoryboardShotImageReferences {
				fixedConstraints = []string{
					storyboardProductionVisualStyle(context),
					storyboardProductionMaterialClause(context, opening, false, nil),
				}
				if spatialLayout := storyboardProductionClause("空间关系与真实尺度", requiredString(shot, "spatial_layout")); spatialLayout != "" {
					fixedConstraints = append(fixedConstraints, spatialLayout)
				}
			}
			if framePlan.Connection == "cut" && points.previousExit != "" {
				opening["continuity_state"] = map[string]any{"entry": points.previousExit}
			}
			hasCameraAnchor := framePlan.Connection == "cut" && framePlan.CameraAnchorShotID != ""
			startPrompt := storyboardShotImageProductionPrompt(context, opening, "start", mode, editablePrompt, hasCameraAnchor)
			var hiddenProps []string
			for _, id := range storyboardStringItems(shot["opening_hidden_props"]) {
				if material := context.materials[id]; requiredString(material, "type") == "prop" {
					hiddenProps = append(hiddenProps, requiredString(material, "name"))
				}
			}
			if len(hiddenProps) > 0 {
				startPrompt = storyboardProductionJoin("开场尚未显露："+strings.Join(hiddenProps, "、")+"。等镜内人物带入或取出时才入画，首帧不预摆这些物件。", startPrompt)
			}
			if framePlan.Connection == "cut" {
				if hasCameraAnchor {
					startPrompt = storyboardProductionJoin("双锚点：图1锁同机位角度、透视、固定陈设与光色；图2按上一镜真实末帧承接站位、神情、视线、动作进度与持物手，道具仅留在当前归属处。", startPrompt)
				} else {
					startPrompt = storyboardProductionJoin("参考图分工：图1是上一镜真实末帧，承接神情、动作进度、持物手、比例、轴线与光色。", startPrompt)
				}
			}
			if request.PreviousSceneFrame && shot["match_previous"] != true && shot["continue_previous"] != true {
				startPrompt = storyboardProductionJoin(storyboardPreviousSceneFrameRule(context, opening), startPrompt)
			}
			endPrompt := storyboardShotImageProductionPrompt(context, shot, "end", mode, editablePrompt, false)
			if points.nextContinues && mode != botmodel.StoryboardShotImageReferences {
				endPrompt = storyboardProductionJoin(
					"同一次拍摄的中途接点。按结束状态画此刻：已完成的操作只保留结果；有进行中的动作才画它的进度，不画拖影。",
					points.outgoingMotion,
					storyboardProductionClause("接点瞬间", points.outgoing), endPrompt,
				)
			}
			prompt := startPrompt
			switch strings.ToLower(strings.TrimSpace(request.FrameRole)) {
			case "end":
				prompt = endPrompt
			case "":
				if mode == botmodel.StoryboardShotImageLastFrame {
					prompt = endPrompt
				} else if mode == botmodel.StoryboardShotImageFirstLast {
					prompt = strings.Join([]string{
						"按顺序生成两张独立关键帧，不得合并为拼图或交换顺序。",
						"首帧：" + startPrompt,
						"尾帧：" + endPrompt,
					}, "\n")
				}
			}
			return StoryboardProductionPrompt{
				Prompt:                        prompt,
				StartFramePrompt:              startPrompt,
				EndFramePrompt:                endPrompt,
				AspectRatio:                   context.aspectRatio,
				ImageSequenceFixedConstraints: fixedConstraints,
			}, nil
		}
		duration := storyboardProductionCaptureDuration(shot)
		referenceMode := storyboardVideoReferenceMode(mode)
		if request.ReferenceMode != "" {
			referenceMode = request.ReferenceMode
		}
		return StoryboardProductionPrompt{
			Prompt:        storyboardShotVideoProductionPrompt(context, shot, mode, referenceMode, editablePrompt, request.NativeAudio && context.workType != botmodel.StoryboardWorkTypeMV, points),
			AspectRatio:   context.aspectRatio,
			Duration:      duration,
			ReferenceMode: referenceMode,
		}, nil
	default:
		return StoryboardProductionPrompt{}, fmt.Errorf("分镜制作条目类型不支持: %s", itemType)
	}
}

type StoryboardVideoFramePlan struct {
	Mode               string   `json:"mode"`
	Continuous         bool     `json:"continuous"`
	Connection         string   `json:"connection"`
	PreviousID         string   `json:"previous_id"`
	CameraAnchorShotID string   `json:"camera_anchor_shot_id,omitempty"`
	StartMaterialIDs   []string `json:"start_material_ids"`
}

// PlanStoryboardVideoFrames derives shared endpoint roles from the confirmed scene.
// Provider transport does not change the authored action or camera continuity.
func PlanStoryboardVideoFrames(document map[string]any, shotID string) (StoryboardVideoFramePlan, error) {
	shots, _ := storyboardValueItems(document["shots"])
	for index, raw := range shots {
		shot := raw.(map[string]any)
		if requiredString(shot, "id") != shotID {
			continue
		}
		plan := StoryboardVideoFramePlan{
			Mode: botmodel.NormalizeStoryboardVideoFrameMode(requiredString(shot, "shot_image_mode")),
			Continuous: shot["continue_previous"] == true || storyboardVideoSharesEnd(shots, index) ||
				index == 0 && requiredString(mapField(document, "chapter_boundary"), "connection") == "continue",
		}
		independent := storyboardRequiresIndependentShots(requiredString(document, "work_type"))
		if independent {
			plan.Continuous = false
		}
		plan.Connection = "new"
		plan.StartMaterialIDs = []string{}
		hidden := append(storyboardStringItems(shot["opening_hidden_props"]), storyboardStringItems(shot["entering_material_ids"])...)
		var previous []string
		if !independent && index > 0 && requiredString(mapField(shot, "continuity_state"), "time_jump") == "" {
			switch {
			case shot["continue_previous"] == true:
				plan.Connection = "continue"
			case shot["match_previous"] == true:
				plan.Connection = "cut"
			}
			if plan.Connection != "new" {
				prev := shots[index-1].(map[string]any)
				plan.PreviousID = requiredString(prev, "id")
				previous = storyboardStringItems(prev["material_ids"])
			}
			if plan.Connection == "cut" {
				plan.CameraAnchorShotID = storyboardCameraAnchorShotID(document, shots, index)
			}
		}
		for _, id := range storyboardStringItems(shot["material_ids"]) {
			if slices.Contains(hidden, id) {
				continue
			}
			if plan.Connection == "cut" && slices.Contains(previous, id) {
				m, _ := storyboardProductionItem(document["materials"], id)
				if requiredString(m, "type") == "prop" && !slices.Contains(storyboardStringItems(shot["detail_prop_ids"]), id) {
					continue
				}
			}
			plan.StartMaterialIDs = append(plan.StartMaterialIDs, id)
		}
		return plan, nil
	}
	return StoryboardVideoFramePlan{}, fmt.Errorf("分镜镜头不存在: %s", shotID)
}

func storyboardCameraAnchorShotID(document map[string]any, shots []any, index int) string {
	shot, _ := shots[index].(map[string]any)
	setupID := strings.TrimSpace(requiredString(shot, "camera_setup_id"))
	if setupID == "" || index <= 1 {
		return ""
	}
	prevID := requiredString(shots[index-1].(map[string]any), "id")
	sceneIDs := storyboardShotSceneMaterialIDs(document, shot)
	for i := index - 1; i >= 0; i-- {
		candidate, _ := shots[i].(map[string]any)
		if len(sceneIDs) > 0 {
			candidateScenes := storyboardShotSceneMaterialIDs(document, candidate)
			if len(candidateScenes) > 0 && !storyboardStringSlicesOverlap(sceneIDs, candidateScenes) {
				break
			}
		}
		candidateID := requiredString(candidate, "id")
		if candidate["continue_previous"] != true &&
			candidateID != prevID &&
			strings.TrimSpace(requiredString(candidate, "camera_setup_id")) == setupID {
			return candidateID
		}
		if requiredString(mapField(candidate, "continuity_state"), "time_jump") != "" {
			break
		}
	}
	return ""
}

func storyboardShotSceneMaterialIDs(document, shot map[string]any) []string {
	var ids []string
	for _, id := range storyboardStringItems(shot["material_ids"]) {
		if m, ok := storyboardProductionItem(document["materials"], id); ok && requiredString(m, "type") == "scene" {
			ids = append(ids, id)
		}
	}
	return ids
}

func storyboardStringSlicesOverlap(a, b []string) bool {
	for _, item := range a {
		if slices.Contains(b, item) {
			return true
		}
	}
	return false
}

func storyboardVideoSharesEnd(shots []any, index int) bool {
	return index+1 < len(shots) && shots[index+1].(map[string]any)["continue_previous"] == true
}

func storyboardSpeechProductionPrompt(document map[string]any, itemID, editablePrompt string) (StoryboardProductionPrompt, error) {
	if strings.HasPrefix(itemID, "master:") {
		masters, err := PlanStoryboardSpeech(document)
		if err != nil {
			return StoryboardProductionPrompt{}, err
		}
		for _, master := range masters {
			if master.ID == itemID {
				return StoryboardProductionPrompt{Prompt: firstStoryboardText(editablePrompt, master.Prompt)}, nil
			}
		}
		return StoryboardProductionPrompt{}, fmt.Errorf("分镜配音母带不存在: %s", itemID)
	}
	shots, _ := storyboardValueItems(document["shots"])
	for _, rawShot := range shots {
		shot := rawShot.(map[string]any)
		speech, _ := storyboardValueItems(shot["speech"])
		for _, rawSpeech := range speech {
			line := rawSpeech.(map[string]any)
			if requiredString(line, "id") == itemID {
				return StoryboardProductionPrompt{Prompt: firstStoryboardText(editablePrompt, requiredString(line, "text"))}, nil
			}
		}
	}
	return StoryboardProductionPrompt{}, fmt.Errorf("分镜配音不存在: %s", itemID)
}

type storyboardProductionContext struct {
	workType      string
	nativeMusic   bool
	visualMode    string
	stylePrompt   string
	aspectRatio   string
	narratorVoice string
	voiceMode     string
	materials     map[string]map[string]any
	references    map[string]map[string]any
}

func storyboardHasSoundtrack(references any) bool {
	items, _ := storyboardValueItems(references)
	for _, item := range items {
		reference, _ := item.(map[string]any)
		if reference["purpose"] == botmodel.StoryboardReferencePurposeSoundtrack {
			return true
		}
	}
	return false
}

// 多段作品的音乐只在整片合成时铺设，避免各段独立起拍。
func StoryboardUsesNativeMusic(document map[string]any) bool {
	shots, _ := storyboardValueItems(document["shots"])
	if len(shots) != 1 || document["work_type"] == botmodel.StoryboardWorkTypeMV || document["work_type"] == botmodel.StoryboardWorkTypeReading ||
		mapField(document, "production_plan")["voice_mode"] != botmodel.StoryboardVoiceModeNative {
		return false
	}
	shot, _ := shots[0].(map[string]any)
	return StoryboardHasInternalCut(shot) && len(storyboardSpeechItems(shot["speech"])) == 0 && !storyboardHasSoundtrack(document["references"])
}

func storyboardProductionContextFromDocument(document map[string]any) storyboardProductionContext {
	visualMode := botmodel.NormalizeStoryboardVisualMode(requiredString(document, "visual_mode"))
	if !botmodel.IsStoryboardVisualMode(visualMode) {
		visualMode = botmodel.StoryboardVisualModePhotoreal
	}
	aspectRatio := normalizeStoryboardAspectRatio(requiredString(document, "aspect_ratio"))
	materials := make(map[string]map[string]any)
	if items, ok := storyboardValueItems(document["materials"]); ok {
		for _, item := range items {
			material, _ := item.(map[string]any)
			if id := requiredString(material, "id"); id != "" {
				materials[id] = material
			}
		}
	}
	references := make(map[string]map[string]any)
	if items, ok := storyboardValueItems(document["references"]); ok {
		for _, item := range items {
			reference, _ := item.(map[string]any)
			if key := requiredString(reference, "key"); key != "" {
				references[key] = reference
			}
		}
	}
	return storyboardProductionContext{
		workType:      requiredString(document, "work_type"),
		nativeMusic:   StoryboardUsesNativeMusic(document),
		visualMode:    visualMode,
		stylePrompt:   requiredString(document, "style_prompt"),
		aspectRatio:   aspectRatio,
		narratorVoice: requiredString(document, "narrator_voice"),
		voiceMode:     strings.ToLower(requiredString(mapField(document, "production_plan"), "voice_mode")),
		materials:     materials,
		references:    references,
	}
}

func storyboardProductionItem(value any, id string) (map[string]any, bool) {
	items, ok := storyboardValueItems(value)
	if !ok {
		return nil, false
	}
	for _, item := range items {
		row, _ := item.(map[string]any)
		if requiredString(row, "id") == id {
			return row, true
		}
	}
	return nil, false
}

func storyboardMaterialProductionPrompt(
	context storyboardProductionContext,
	material map[string]any,
	editablePrompt string,
) string {
	materialType := requiredString(material, "type")
	name := requiredString(material, "name")
	style := storyboardProductionVisualStyle(context)
	if materialType == "prop" {
		isolated := context
		isolated.stylePrompt = ""
		style = storyboardProductionVisualStyle(isolated)
	}
	parts := []string{
		fmt.Sprintf("生成%s“%s”的独立素材参考图", storyboardProductionMaterialLabel(materialType), name),
		style,
		storyboardProductionClause("视觉描述", firstStoryboardText(editablePrompt, requiredString(material, "prompt"))),
		storyboardProductionReferenceClause(context, storyboardStringItems(material["reference_keys"])),
		storyboardMaterialProductionRule(materialType, context.visualMode),
		storyboardProductionPhysicalRule(),
		"只表现当前素材，不添加无关主体、文字、水印或界面元素",
	}
	return storyboardProductionJoin(parts...)
}

// The new-scene opening is edited from a planned frame where its
// characters appeared, so the audience sees the same people after the cut.
func storyboardPreviousSceneFrameRule(context storyboardProductionContext, shot map[string]any) string {
	names := []string{}
	for _, id := range storyboardStringItems(shot["material_ids"]) {
		if material := context.materials[id]; requiredString(material, "type") == "character" {
			names = append(names, requiredString(material, "name"))
		}
	}
	if len(names) == 0 {
		return ""
	}
	people := strings.Join(names, "、")
	return fmt.Sprintf("本镜换场，从上一场规划画面改出：所附参考图是%[1]s上一次出镜的规划尾帧。以它为底图编辑，画面中必须出现%[1]s，与参考画面是同一个人：脸型、五官、发型、体型和服装保持一致，同一人物必须是同一个人。环境、时间、天气与光照按本镜场景设定和场景参考建立，不继承人物参考画面的环境光；按本镜静态构图重新取景并摆放人物姿态，不保留参考画面的背景和机位；分镜明确写了换装时才改变服装。参考画面里人物手中的伞、书等物件不带入本镜，本镜只出现本镜素材列出的道具。人物的正脸或侧脸清晰可见，不要只拍背影", people)
}

func storyboardMaterialProductionRule(materialType, visualMode string) string {
	switch materialType {
	case "character":
		if visualMode == botmodel.StoryboardVisualModePhotoreal {
			return "像在符合设定的环境中随手拍到的一帧实拍视频，背景可辨但不抢主体。优先保持指定造型和参考身份，非人角色按原有形态。真人默认近正面或四分之三侧面半身，五官、发型和服装清楚可辨，肩颈放松，自然平和的中性表情或眉眼嘴角细微的不对称变化。保留年龄感、皮肤纹理、零散发丝和衣料自然褶皱，脸侧受现场光和环境反光影响。避免美颜磨皮和证件照式摆拍，不加剧情动作或额外道具"
		}
		return "保持同一主体的身份、解剖结构、外观特征和各视角比例一致；采用便于后续镜头复用的人物设定构图：简洁背景，正面或四分之三侧面全身或半身，脸部五官、发型和服装清楚可见；面部保持自然平和的中性表情，不带焦急、惊恐、大笑或哭泣等单镜剧情情绪；不放进剧情场景，不撑伞、不戴遮脸的帽子或口罩，手中不拿剧情道具"
	case "scene":
		rule := "清楚呈现环境边界、空间层次、固定结构、通行关系和主要光线；只按当前场景描述建立固定结构与陈设，不自行增加装饰性物件；地面与固定结构使用一致的透视和空间尺度，物件有明确承载面与相符的接触阴影；不加入无关主体"
		if visualMode == botmodel.StoryboardVisualModePhotoreal {
			rule += "。按现场光源保留明暗差和材质反光，在已有表面呈现符合用途与新旧程度的使用痕迹"
		}
		return rule
	case "prop":
		return "纯中性灰或浅灰棚拍背景，均匀中性布光，单件物品独立展示；排除剧情环境与家具，遵循现实尺寸、相对手掌或人体比例，保留材质、轮廓和各部件比例"
	default:
		return "保持素材结构、外观和比例稳定"
	}
}

func storyboardPropScale(context storyboardProductionContext, shot map[string]any) string {
	if !storyboardProductionHasMaterial(context, shot, "prop") && len(storyboardStringItems(shot["reference_keys"])) == 0 {
		return ""
	}
	return "道具参考图仅用于外观、材质与细节参考，参考图的画面占比不代表对象间真实大小；手持或摆放时必须严格遵循现实中与人手、五官、桌面的物理比例，严禁为了看清表盘、文字或图案而把小物件画大。"
}

func storyboardShotImageProductionPrompt(
	context storyboardProductionContext,
	shot map[string]any,
	frameRole string,
	mode string,
	editablePrompt string,
	hasCameraAnchor bool,
) string {
	isEnd := frameRole == "end"
	if image, ok := shot["image_prompt"].(string); ok {
		overrideKey := "start"
		authored := image
		if isEnd {
			overrideKey = "end"
			authored = requiredString(shot, "end_framing")
		}
		override := firstStoryboardText(editablePrompt, requiredString(mapField(shot, "prompt_overrides"), overrideKey))
		if prompt := firstStoryboardText(override, authored); prompt != "" || !isEnd {
			if !isEnd && override == "" && shot["continue_previous"] != true && storyboardProductionHasMaterial(context, shot, "scene") {
				prompt = storyboardProductionJoin(prompt, "场景图只定布局、陈设与光源，按本镜机位重新取景，保留可见的空间边界")
			}
			if !isEnd && override == "" && context.visualMode == botmodel.StoryboardVisualModePhotoreal && shot["continue_previous"] != true && storyboardProductionHasMaterial(context, shot, "character") {
				prompt = storyboardProductionJoin(prompt, "角色图仅定外观，神情姿态按本帧。视线、受光和接触阴影融入当前场景，像现场连续拍摄中的一帧")
			}
			if !isEnd && !hasCameraAnchor && shot["match_previous"] != true && shot["continue_previous"] != true && len(storyboardStringItems(shot["material_ids"])) == 0 && len(storyboardStringItems(shot["reference_keys"])) == 0 && context.stylePrompt != "" && !strings.Contains(prompt, context.stylePrompt) {
				prompt = storyboardProductionJoin(prompt, context.stylePrompt)
			}
			if !strings.Contains(prompt, context.aspectRatio) {
				prompt = storyboardProductionJoin(prompt, "画幅："+context.aspectRatio)
			}
			if !strings.Contains(prompt, "字幕") && !strings.Contains(prompt, "水印") {
				prompt = storyboardProductionJoin(prompt, "单幅无字幕水印")
			}
			return prompt
		}
	}
	hasCharacters := storyboardProductionHasMaterial(context, shot, "character")
	state := requiredString(mapField(shot, "continuity_state"), "entry")
	frameLabel := "首帧"
	stateLabel := "起始状态"
	if isEnd {
		state = requiredString(mapField(shot, "continuity_state"), "exit")
		frameLabel = "尾帧"
		stateLabel = "结束状态"
	}
	framingField := "start_framing"
	if isEnd {
		framingField = "end_framing"
	}
	framing := requiredString(shot, framingField)
	if override := requiredString(mapField(shot, "prompt_overrides"), frameRole); override != "" {
		framing = override
		editablePrompt = ""
	}
	parts := []string{
		frameLabel + "：" + framing, storyboardProductionClause(stateLabel, state), storyboardPropScale(context, shot),
	}
	locked, planned := shot["camera_locked"].(bool)
	if isEnd {
		parts = append(parts, "图1是本段开场，沿用人物、布景、照明和物件尺寸，按本帧构图重画当前站位与手部接触。")
		switch {
		case locked:
			parts = append(parts, "摄影机不动，保留底图的画幅边界、透视与固定景物的位置，仅体现人物在景内变化。")
		case planned:
			parts = append(parts, "相对开场图按尾帧景别与机位位移重新取景，背景随视差自然变化，保持同侧空间关系。")
		}
	}
	if editablePrompt != "" {
		parts = append(parts, "本帧补充画面要求（保持上述分镜状态与取景）："+editablePrompt)
	}
	if !isEnd && shot["match_previous"] == true && !hasCameraAnchor {
		parts = append(parts, "按新机位取景，延续曝光与视线轴线")
	}
	parts = append(parts, storyboardProductionMaterialClause(context, shot, hasCameraAnchor, nil))
	if layout := requiredString(shot, "spatial_layout"); !hasCameraAnchor && layout != "" && !strings.Contains(framing, layout) && !strings.Contains(state, layout) {
		parts = append(parts, storyboardProductionClause("空间关系与真实尺度", layout))
	}
	parts = append(parts,
		storyboardProductionReferenceClause(context, storyboardStringItems(shot["reference_keys"])),
		fmt.Sprintf("画幅：%s", context.aspectRatio),
		storyboardProductionVisualStyle(context), "单幅无字幕水印",
	)
	if storyboardProductionHasMaterial(context, shot, "prop") {
		parts = append(parts, "道具按当前数量与尺度呈现")
	}
	if hasCharacters {
		parts = append(parts, "角色图仅定外观，神情姿态按本帧")
		if !isEnd && storyboardSingleLockedDialogue(context, shot) {
			parts = append(parts, "单人发言定帧：仅保留唯一说话角色的清晰正脸或四分之三侧面中近景（过肩时前景边缘仅留虚化肩背），闭嘴自然神情、视线朝向画外听者。")
		}
	}
	if mode == botmodel.StoryboardShotImageReferences {
		parts[0] = "并列视觉参考图：" + framing
	}
	return storyboardProductionJoin(parts...) + "。"
}

type storyboardCutPoints struct {
	previousMaterials []string
	previousExit      string
	matchAction       bool
	incomingMotion    string
	incomingCamera    string
	outgoing          string
	outgoingMotion    string
	sound             string
	nextContinues     bool
	nextMatches       bool
}

func storyboardProductionCutPoints(shot map[string]any) storyboardCutPoints {
	handoff := mapField(shot, "handoff")
	state := mapField(shot, "continuity_state")
	outgoing := requiredString(handoff, "outgoing")
	if outgoing == requiredString(state, "exit") {
		outgoing = ""
	}
	return storyboardCutPoints{
		matchAction:    shot["match_previous"] == true && handoff["match_action"] == true,
		outgoing:       outgoing,
		outgoingMotion: requiredString(handoff, "outgoing_motion"),
		sound:          requiredString(handoff, "sound_cue"),
	}
}

func storyboardShotVideoProductionPrompt(
	context storyboardProductionContext,
	shot map[string]any,
	mode, referenceMode string,
	editablePrompt string,
	nativeAudio bool,
	points storyboardCutPoints,
) string {
	if _, direct := shot["image_prompt"].(string); direct {
		override := firstStoryboardText(editablePrompt, requiredString(mapField(shot, "prompt_overrides"), "video"))
		prompt := firstStoryboardText(override, requiredString(shot, "video_prompt"))
		parts := []string{}
		// Continue from the actual frame without replaying the previous planned exit.
		if shot["continue_previous"] == true && !strings.Contains(prompt, "末帧") {
			parts = append(parts, "首帧取自上一段末帧，从画面中的实际位置和姿态接演")
		}
		path := requiredString(shot, "camera_instruction")
		if path != "" && override == "" {
			if !strings.Contains(prompt, path) {
				parts = append(parts, path)
			}
		} else if shot["continue_previous"] == true && !StoryboardHasInternalCut(shot) {
			parts = append(parts, "保持空间连续，随视角变化自然显露沿途景物")
		}
		var speech []string
		if nativeAudio {
			prompt, speech = directNativeSpeech(context, shot, prompt)
		}
		parts = append(parts, prompt)
		switch shot["internal_cut"] {
		case storyboardTransform:
			parts = append(parts, "仅在完全遮挡时隐藏硬切，揭晓后落到尾帧造型，禁止渐变融化")
		case storyboardBeatCut:
			parts = append(parts, "按动作重拍切换机位，保持主体一致")
		default:
			if !strings.Contains(prompt, "一镜到底") && !strings.Contains(prompt, "不切镜") {
				parts = append(parts, "单镜连贯不切镜")
			}
			if points.nextContinues {
				parts = append(parts, "不因分段减速收尾")
			}
		}
		if nativeAudio {
			parts = append(parts, speech...)
			if context.nativeMusic {
				parts = append(parts, "生成契合画面氛围的节奏纯音乐，动作与切点对齐重拍")
			} else if !strings.Contains(prompt, "无配乐") {
				parts = append(parts, "无配乐")
			}
		} else {
			switch context.voiceMode {
			case botmodel.StoryboardVoiceModeDialogue:
				parts = append(parts, storyboardDialogueAudioDrivenPrompt(context, shot))
			case botmodel.StoryboardVoiceModeNarration:
				parts = append(parts, storyboardNarrationSilentPrompt())
			default:
				parts = append(parts, "无对白、旁白与配乐")
			}
		}
		if !strings.Contains(prompt, "字幕") {
			parts = append(parts, "无字幕")
		}
		duration := storyboardProductionDurationClause(shot)
		if !strings.Contains(strings.ReplaceAll(prompt, " ", ""), strings.ReplaceAll(duration, " ", "")) {
			parts = append(parts, duration)
		}
		return storyboardProductionJoin(parts...)
	}
	continues := shot["continue_previous"] == true
	hasStart := storyboardProductionHasStartFrame(shot, mode)
	framesBound := hasStart && referenceMode != botmodel.ReferenceModeReferences
	if framesBound {
		context.stylePrompt = ""
	}
	inputRule := strings.TrimSuffix(storyboardProductionVideoInputRule(shot, mode, referenceMode), "。") + "，一镜到底"
	action := requiredString(shot, "video_prompt")
	if override := requiredString(mapField(shot, "prompt_overrides"), "video"); override != "" && editablePrompt == "" {
		action = override
	}
	if !nativeAudio && hasStart && !continues && !points.matchAction && !points.nextContinues && !points.nextMatches && storyboardSingleLockedDialogue(context, shot) {
		return storyboardProductionJoin(
			inputRule,
			storyboardProductionVisualStyle(context),
			storyboardProductionClause("运镜", requiredString(shot, "camera_instruction")),
			firstStoryboardText(editablePrompt, action),
			storyboardProductionClause("结束状态", requiredString(mapField(shot, "continuity_state"), "exit")),
			storyboardProductionClause("现场声", points.sound),
			storyboardPropScale(context, shot),
			storyboardDialogueAudioDrivenPrompt(context, shot),
			"不生成字幕或水印",
			storyboardProductionDurationClause(shot),
		)
	}
	parts := []string{}
	if points.matchAction {
		parts = append(parts, "从本镜首帧承接姿态、视线与持物，自然延续动作。")
	}
	parts = append(parts, inputRule)
	state := mapField(shot, "continuity_state")
	entry := requiredString(state, "entry")
	if !framesBound {
		parts = append(parts, storyboardProductionClause("空间关系", requiredString(shot, "spatial_layout")))
		if !continues && (!hasStart || editablePrompt == "" && !points.matchAction) {
			videoEntry := entry
			if hasStart {
				videoEntry = stripStoryboardSceneCutPrefix(videoEntry)
			}
			parts = append(parts, storyboardProductionClause("起拍状态", videoEntry))
		}
		if editablePrompt == "" && !points.matchAction && !continues && mode != botmodel.StoryboardShotImageFirstLast {
			parts = append(parts, storyboardProductionClause("画面内容", requiredString(shot, "description")))
		}
	}
	if shot["camera_locked"] == true {
		parts = append(parts, "摄影机固定，景别与构图保持稳定，单镜连贯不切机位")
	}
	if shot["camera_locked"] == true || editablePrompt == "" || storyboardShotHasVisibleDialogue(shot) {
		parts = append(parts, storyboardProductionClause("运镜", requiredString(shot, "camera_instruction")))
	}
	parts = append(parts, storyboardContinuityActions(state))
	parts = append(parts, storyboardEditableProductionParts(editablePrompt, storyboardProductionClause("镜内动作与声音", action))...)
	if editablePrompt == "" && storyboardProductionHasMaterial(context, shot, "character") {
		parts = append(parts, storyboardPerformanceRemainder(action, shot))
	}
	if continues || points.matchAction {
		parts = append(parts, storyboardProductionClause("续接运动", points.incomingMotion))
	}
	end := firstStoryboardText(points.outgoing, requiredString(state, "exit"))
	if points.nextContinues {
		parts = append(parts,
			storyboardProductionClause("接点状态", end),
			storyboardProductionClause("穿过接点的运动", points.outgoingMotion),
			storyboardProductionClause("跨段摄影路线", requiredString(mapField(shot, "handoff"), "camera_through")),
			"接点为拍摄中途，动作与运镜按原方向和速度自然延续，不停顿。",
		)
	} else if end != entry {
		parts = append(parts, storyboardProductionClause("结束状态", end))
	}
	if points.nextMatches && !points.nextContinues && points.outgoingMotion != "" {
		parts = append(parts, storyboardProductionClause("下一机位接走的动作", points.outgoingMotion))
	}
	if continues {
		parts = append(parts, storyboardProductionClause("入段摄影路线", points.incomingCamera), storyboardProductionClause("连续经过的空间路线", requiredString(mapField(shot, "handoff"), "camera_path")))
	}
	parts = append(parts, storyboardProductionClause("连续性锚点", requiredString(shot, "continuity_anchor")))

	// 保持风格一致，同时避免把首帧图里已画好的长段外观描述重复塞给视频模型。
	parts = append(parts, storyboardProductionVisualStyle(context))
	parts = append(parts,
		storyboardProductionMaterialClause(context, shot, framesBound, points.previousMaterials, action, end, editablePrompt),
		storyboardProductionReferenceClause(context, storyboardStringItems(shot["reference_keys"])),
	)
	parts = append(parts, storyboardPropScale(context, shot))
	if referenceMode == botmodel.ReferenceModeReferences || referenceMode == botmodel.ReferenceModeTransition {
		if !continues {
			parts = append(parts, storyboardProductionClause("开场构图", requiredString(shot, "start_framing")))
		}
		if mode == botmodel.StoryboardShotImageFirstLast {
			parts = append(parts, storyboardProductionClause("接点构图", requiredString(shot, "end_framing")))
		}
	}
	if nativeAudio && context.workType != botmodel.StoryboardWorkTypeMV {
		parts = append(parts, storyboardNativeAudioPrompt(context, shot, editablePrompt))
	} else if context.voiceMode == botmodel.StoryboardVoiceModeDialogue && context.workType != botmodel.StoryboardWorkTypeMV {
		parts = append(parts, storyboardDialogueAudioDrivenPrompt(context, shot))
	} else if context.voiceMode == botmodel.StoryboardVoiceModeNarration && context.workType != botmodel.StoryboardWorkTypeMV {
		parts = append(parts, storyboardNarrationSilentPrompt())
	} else {
		parts = append(parts, "不生成可辨识对白、旁白或背景音乐，仅保留明确安排的表演声。")
	}
	if points.sound != "" {
		parts = append(parts, storyboardProductionClause("现场声", points.sound))
	}
	if context.workType == botmodel.StoryboardWorkTypeMV {
		parts = append(parts, "歌曲由后期主音轨承载；画面角色仅在明确安排出镜演唱时才开口。")
	}
	parts = append(parts, "不生成字幕、台词文字、水印或界面元素。", storyboardProductionDurationClause(shot))
	return storyboardProductionJoin(parts...)
}

var storyboardAccent = regexp.MustCompile("普通话|方言|口音|外语|粤语|粤普|广东话|四川话|川话|上海话|沪语|闽南|客家|东北话|北京话|京片子|陕西话|河南话|台湾腔|台湾话|台灣腔|港台腔|港腔|英语|英文|日语|法语|韩语|德语|俄语|腔调|译制腔|播音腔")

func storyboardChineseSpeech(text string) bool {
	return strings.IndexFunc(text, func(r rune) bool { return unicode.Is(unicode.Han, r) }) >= 0 && strings.IndexFunc(text, func(r rune) bool { return unicode.In(r, unicode.Hiragana, unicode.Katakana, unicode.Hangul) }) < 0
}

func storyboardNativeAudioPrompt(context storyboardProductionContext, shot map[string]any, editablePrompt string) string {
	parts := []string{"原声含动作与环境声，无配乐。"}
	if requiredString(mapField(shot, "handoff"), "sound_cue") != "" {
		parts[0] = "原声按指定现场声，无配乐。"
	}
	voices := map[string]bool{}
	chinese, offscreen := false, false
	accent := storyboardAccent.MatchString(strings.Join([]string{editablePrompt, requiredString(shot, "video_prompt"), requiredString(shot, "description"), requiredString(mapField(shot, "prompt_overrides"), "video")}, " "))
	lines, _ := storyboardValueItems(shot["speech"])
	for _, raw := range lines {
		line, _ := raw.(map[string]any)
		text := requiredString(line, "text")
		if text == "" {
			continue
		}
		speaker, mode, key := "旁白", "画外", "narration"
		voice := context.narratorVoice
		if requiredString(line, "kind") == "dialogue" {
			id := requiredString(line, "character_id")
			speaker = firstStoryboardText(storyboardOffscreenSpeaker(line), requiredString(context.materials[id], "name"), id)
			voice = requiredString(context.materials[id], "voice")
			key = "dialogue:" + id
			mode = "画内"
			if requiredString(line, "speaker_mode") == "offscreen" {
				mode = "画外"
			}
		}
		offscreen = offscreen || mode == "画外"
		if voice != "" && !voices[key] {
			voices[key] = true
			if mode == "画内" {
				parts = append(parts, "台词起点随表演自然衔接，"+speaker+"（出镜对白，声线："+voice+"）")
			} else {
				parts = append(parts, speaker+"声线："+voice)
			}
			accent = accent || storyboardAccent.MatchString(voice)
		}
		chinese = chinese || storyboardChineseSpeech(text)
		timing := ""
		if line["start_time"] != nil {
			timing = formatStoryboardSeconds(line["start_time"])
			if end, ok := numberValue(line["end_time"]); ok && end > 0 {
				timing += "–" + formatStoryboardSeconds(end)
			}
			timing += "秒 "
		}
		parts = append(parts, fmt.Sprintf("%s%s（%s）：%q", timing, speaker, mode, text))
	}
	if len(parts) == 1 {
		parts = append(parts, "本镜没有台词或旁白，不做说话口型。")
	} else {
		if chinese && !accent {
			parts[0] += "中文用自然普通话。"
		}
		parts[0] += "按原词说完。"
		if offscreen {
			parts[0] += "画外音不对口型。"
		}
	}
	return strings.Join(parts, "\n")
}

func storyboardShotHasVisibleDialogue(shot map[string]any) bool {
	speech, _ := storyboardValueItems(shot["speech"])
	for _, raw := range speech {
		line, _ := raw.(map[string]any)
		if requiredString(line, "text") == "" || requiredString(line, "kind") == "narration" || requiredString(line, "speaker_mode") == "offscreen" {
			continue
		}
		return true
	}
	return false
}

func storyboardSingleLockedDialogue(context storyboardProductionContext, shot map[string]any) bool {
	if context.voiceMode != botmodel.StoryboardVoiceModeDialogue || shot["camera_locked"] != true || !storyboardShotHasVisibleDialogue(shot) {
		return false
	}
	count := 0
	for _, id := range storyboardStringItems(shot["material_ids"]) {
		if requiredString(context.materials[id], "type") == "character" {
			count++
		}
	}
	return count == 1
}

func storyboardDialogueAudioDrivenPrompt(context storyboardProductionContext, shot map[string]any) string {
	speech, _ := storyboardValueItems(shot["speech"])
	var visibleLines []string
	chinese := false
	for _, raw := range speech {
		line, _ := raw.(map[string]any)
		text := requiredString(line, "text")
		if text == "" || requiredString(line, "kind") == "narration" || requiredString(line, "speaker_mode") == "offscreen" {
			continue
		}
		chinese = chinese || storyboardChineseSpeech(text)
		actor := context.materials[requiredString(line, "character_id")]
		speaker := firstStoryboardText(requiredString(actor, "name"), requiredString(line, "offscreen_speaker"), requiredString(line, "character_id"))
		visibleLines = append(visibleLines, fmt.Sprintf("只有%s一人自然开口说出：「%s」，说完自然闭嘴，配合神情、眼神与顺手肢体反应", speaker, text))
	}
	if len(visibleLines) == 0 {
		return storyboardNarrationSilentPrompt()
	}
	if chinese && !storyboardAccent.MatchString(requiredString(shot, "video_prompt")) {
		visibleLines = append(visibleLines, "中文台词用地道中国大陆标准普通话，自然日常口语，无港台或外国口音。")
	}
	ending := "同框其他角色全程闭嘴倾听，保持自然呼吸、视线跟随与轻微反应，不开口说话。"
	if storyboardSingleLockedDialogue(context, shot) {
		ending = "单人正反打发言，不出现第二人正脸或抢话。"
	}
	return strings.Join(append(visibleLines, ending), "\n")
}

func storyboardNarrationSilentPrompt() string {
	return "完全静默表演，严禁开口说话、严禁张嘴做说话口型，人物保持闭嘴自然神情与肢体表演，不生成可辨识人声、对白、旁白或背景音乐。"
}

// stripStoryboardSceneCutPrefix removes transition wording such as "场景转至..."
// from a first-frame video entry description so video models do not cut away from frame 0.
func stripStoryboardSceneCutPrefix(entry string) string {
	text := strings.TrimSpace(entry)
	if text == "" {
		return ""
	}
	clauses := strings.FieldsFunc(text, func(r rune) bool {
		return r == '；' || r == ';'
	})
	kept := make([]string, 0, len(clauses))
	for index, raw := range clauses {
		clause := strings.TrimSpace(raw)
		if clause == "" {
			continue
		}
		if index == 0 && (strings.Contains(clause, "场景转至") ||
			strings.Contains(clause, "场景切至") ||
			strings.Contains(clause, "画面转至") ||
			strings.Contains(clause, "画面切至") ||
			strings.Contains(clause, "镜头切至") ||
			strings.Contains(clause, "镜头转至")) {
			continue
		}
		kept = append(kept, clause)
	}
	if len(kept) == 0 {
		return text
	}
	return strings.Join(kept, "；")
}

func formatStoryboardSeconds(value any) string {
	if seconds, ok := numberValue(value); ok {
		rounded := float64(int64(seconds*100+0.5)) / 100
		if seconds < 0 {
			rounded = float64(int64(seconds*100-0.5)) / 100
		}
		return strconv.FormatFloat(rounded, 'f', -1, 64)
	}
	return fmt.Sprintf("%v", value)
}

func storyboardEditableProductionParts(editablePrompt string, generatedParts ...string) []string {
	if editablePrompt = strings.TrimSpace(editablePrompt); editablePrompt != "" {
		return []string{"本镜补充要求：" + editablePrompt}
	}
	return generatedParts
}

func storyboardProductionHasMaterial(context storyboardProductionContext, shot map[string]any, kind string) bool {
	for _, id := range storyboardStringItems(shot["material_ids"]) {
		if requiredString(context.materials[id], "type") == kind {
			return true
		}
	}
	return false
}

func storyboardProductionHasStartFrame(shot map[string]any, mode string) bool {
	if shot["continue_previous"] == true {
		return true
	}
	if mode == botmodel.StoryboardShotImageReferences {
		mode = requiredString(shot, "shot_image_mode")
	}
	switch mode {
	case botmodel.StoryboardShotImageFirstFrame, botmodel.StoryboardShotImageFirstLast, botmodel.StoryboardShotImageNextFirst:
		return true
	default:
		return false
	}
}

func storyboardPerformanceRemainder(action string, shot map[string]any) string {
	last := action[strings.LastIndexByte(action, '\n')+1:]
	interval, _, timed := strings.Cut(last, " 秒：")
	_, end, ranged := strings.Cut(interval, "–")
	if !timed || !ranged {
		return ""
	}
	endTime, err := strconv.ParseFloat(end, 64)
	duration, _ := integerValue(shot["duration"])
	if err != nil || !(endTime > 0 && endTime < float64(duration)) {
		return ""
	}
	return storyboardPerformanceLine(endTime, float64(duration), "延续最后一拍的反应。")
}

func storyboardProductionMaterialClause(context storyboardProductionContext, shot map[string]any, boundEndpoints bool, previousMaterials []string, activeContext ...string) string {
	continues := boundEndpoints && shot["continue_previous"] == true
	activeHaystack := strings.Join(activeContext, "\n")
	descriptions := make([]string, 0)
	for _, id := range storyboardStringItems(shot["material_ids"]) {
		material := context.materials[id]
		if material == nil {
			continue
		}
		matType := requiredString(material, "type")
		if boundEndpoints && matType == "scene" {
			continue
		}
		name := requiredString(material, "name")
		if continues && matType == "prop" && slices.Contains(previousMaterials, id) && strings.TrimSpace(activeHaystack) != "" && !storyboardPropActiveInShot(name, activeHaystack) {
			continue
		}
		label := fmt.Sprintf("%s“%s”", storyboardProductionMaterialLabel(matType), name)
		if prompt := requiredString(material, "prompt"); prompt != "" && !boundEndpoints {
			label += "：" + prompt
		}
		descriptions = append(descriptions, label)
	}
	if boundEndpoints {
		return storyboardProductionClause("出镜主体", strings.Join(descriptions, "；"))
	}
	if len(descriptions) == 0 {
		return "主体以本镜构图为准，不得从其他镜头擅自带入主体"
	}
	return "本镜素材设定：" + strings.Join(descriptions, "；")
}

func storyboardPropActiveInShot(propName, haystack string) bool {
	target := strings.TrimSpace(propName)
	if target == "" {
		return false
	}
	if strings.Contains(haystack, target) {
		return true
	}
	runes := []rune(target)
	if len(runes) >= 3 && strings.Contains(haystack, string(runes[len(runes)-2:])) {
		return true
	}
	return false
}

func storyboardProductionReferenceClause(context storyboardProductionContext, keys []string) string {
	labels := make([]string, 0, len(keys))
	for _, key := range keys {
		reference := context.references[key]
		if reference == nil {
			continue
		}
		label := firstStoryboardText(requiredString(reference, "label"), key)
		purpose := requiredString(reference, "purpose")
		if spec, found := botmodel.FindStoryboardReferencePurposeSpec(purpose); found {
			label += "（" + spec.Name + "）"
		}
		labels = append(labels, label)
	}
	if len(labels) == 0 {
		return ""
	}
	return "明确参考：" + strings.Join(labels, "、") + "；各参考对象保持独立，不融合或互换对象特征"
}

func storyboardProductionVisualStyle(context storyboardProductionContext) string {
	if context.visualMode == "" {
		return storyboardProductionClause("统一视觉风格", context.stylePrompt)
	}
	visualType := "写实影像"
	if context.visualMode == botmodel.StoryboardVisualModeStylized {
		visualType = "风格化影像"
	}
	return storyboardProductionJoin("画面类型："+visualType, storyboardProductionClause("统一视觉风格", context.stylePrompt))
}

func storyboardProductionPhysicalRule() string {
	return "按素材设定与镜头关系保持主体、环境和物件的相对尺度稳定，保留明确尺寸与幻想设定；空间层次、透视、遮挡、接触点、支撑关系和重力合理；景深与裁切改变画面占比，不改变实体大小"
}

func storyboardProductionContinuityRule() string {
	return "参考图按用途使用：角色与道具图保持身份、外观、结构和材质，场景图保持环境布局与光线；独立素材图的裁切、留白和画面占比不代表对象间真实大小；镜头参考图延续当前状态未改变的空间关系，尺度与当前明确的素材和空间设定冲突时以文字设定为准，保留外观并校正比例及接触关系，不沿用失衡比例；不融合或互换对象特征"
}

func storyboardProductionVideoInputRule(shot map[string]any, mode, referenceMode string) string {
	if mode == botmodel.StoryboardShotImageReferences {
		mode = requiredString(shot, "shot_image_mode")
	}
	pair := mode == botmodel.StoryboardShotImageFirstLast || mode == botmodel.StoryboardShotImageNextFirst
	if referenceMode == botmodel.ReferenceModeReferences {
		if pair {
			if shot["continue_previous"] == true {
				return "第一张是上一段视频实际末帧，参考其当前姿态与构图接演；第二张参考本段结束状态，其余图片只参考外观。"
			}
			return "第一张参考本镜起始状态，第二张参考本镜结束状态；其余图片只参考外观，不把图片变成轮播。"
		}
		switch mode {
		case botmodel.StoryboardShotImageFirstFrame:
			if shot["continue_previous"] == true {
				return "第一张是上一段视频实际末帧，严格承接其当前姿态、机位与构图沿原动作接演；其余图片仅参考角色、道具、产品与外观细节，没有固定尾图。"
			}
			return "第一张图片参考本镜起始画面，严格按其构图与人物状态起拍；其余图片仅参考角色、道具、产品与外观细节，按已排动作接演。"
		case botmodel.StoryboardShotImageLastFrame:
			return "输入图片参考本镜结束状态，按节拍演到该状态。"
		default:
			return "输入图片是并列视觉参考，不代表时间顺序；按本段动作表演。"
		}
	}
	if referenceMode == botmodel.ReferenceModeTransition {
		if shot["continue_previous"] == true {
			return "firstFrame 是上一段视频实际末帧的起始参考，lastFrame 只提示段末目标；沿原动作接演，不停下来对图。"
		}
		return "firstFrame 是开场，lastFrame 只提示段末接点；按本段表演连续发展，不停下来对图。"
	}
	if pair {
		if shot["continue_previous"] == true {
			return "firstFrame 是上一段视频实际末帧，lastFrame 是段末目标；两帧之间沿原动作接演。"
		}
		return "firstFrame 是开场，lastFrame 是段末接点；两帧之间只演本段动作。"
	}
	if mode == botmodel.StoryboardShotImageLastFrame {
		return "输入图片作为尾帧，按节拍演到该状态。"
	}
	if mode == botmodel.StoryboardShotImageNone {
		return "不假定存在镜头图片，按已排场景与动作拍摄。"
	}
	if shot["continue_previous"] == true {
		return "输入首帧取自上一段视频实际末帧，承接当前姿态、道具与构图，继续本段动作。"
	}
	return "输入图片作为首帧，沿用外观、光线和物件位置。"
}

func storyboardVideoReferenceMode(mode string) string {
	if mode == botmodel.StoryboardShotImageReferences {
		return botmodel.ReferenceModeReferences
	}
	if mode == botmodel.StoryboardShotImageNone {
		return ""
	}
	return botmodel.ReferenceModeFrames
}

func storyboardProductionDurationClause(shot map[string]any) string {
	duration := storyboardProductionCaptureDuration(shot)
	if duration <= 0 {
		return ""
	}
	return fmt.Sprintf("时长：%d 秒", duration)
}

func storyboardProductionCaptureDuration(shot map[string]any) int {
	duration, _ := integerValue(shot["duration"])
	capture, _ := integerValue(shot["capture_duration"])
	return max(capture, duration)
}

func storyboardProductionMaterialLabel(materialType string) string {
	switch materialType {
	case "character":
		return "角色"
	case "scene":
		return "场景"
	case "prop":
		return "道具"
	default:
		return "素材"
	}
}

func storyboardProductionClause(label string, value string) string {
	value = strings.TrimSpace(value)
	if value == "" {
		return ""
	}
	return label + "：" + value
}

func storyboardProductionJoin(parts ...string) string {
	var result strings.Builder
	separator := ""
	seen := make(map[string]bool, len(parts))
	for _, part := range parts {
		part = strings.TrimSpace(strings.TrimRight(part, "。！？!?；;，,：:"))
		if part != "" && !seen[part] {
			seen[part] = true
			result.WriteString(separator)
			result.WriteString(part)
			separator = "。"
			if strings.HasSuffix(part, `"`) || strings.HasSuffix(part, "”") {
				separator = "\n"
			}
		}
	}
	return result.String()
}

func mapField(row map[string]any, key string) map[string]any {
	value, _ := row[key].(map[string]any)
	return value
}

func directNativeSpeech(context storyboardProductionContext, shot map[string]any, prompt string) (string, []string) {
	var parts, voices []string
	cursor := 0
	spoken, chinese, accent := false, false, storyboardAccent.MatchString(prompt)
	for _, raw := range storyboardSpeechItems(shot["speech"]) {
		line, ok := raw.(map[string]any)
		if !ok {
			continue
		}
		text := requiredString(line, "text")
		if text == "" {
			continue
		}
		spoken = true
		chinese = chinese || storyboardChineseSpeech(text)
		name, voice := "旁白", context.narratorVoice
		if line["kind"] == "dialogue" {
			m := context.materials[requiredString(line, "character_id")]
			name = firstStoryboardText(storyboardOffscreenSpeaker(line), requiredString(m, "name"), "旁白")
			voice = requiredString(m, "voice")
		}
		if voice != "" {
			accent = accent || storyboardAccent.MatchString(voice)
			label := name + "（" + voice + "）"
			if !strings.Contains(prompt, voice) && !slices.Contains(voices, label) {
				voices = append(voices, label)
			}
		}
		if offset := strings.Index(prompt[cursor:], text); offset >= 0 {
			// 漏写的前句必须在已有的回应之前，不能补到整段动作之后。
			if len(parts) > 0 {
				insert := strings.Join(parts, "\n") + "\n"
				if cursor > 0 {
					insert = "\n" + insert
				}
				prompt = prompt[:cursor] + insert + prompt[cursor:]
				cursor += len(insert)
				parts = nil
			}
			cursor += offset + len(text)
			cursor = len(prompt) - len(strings.TrimLeft(prompt[cursor:], "”’」』\"。！？!?"))
		} else if !strings.Contains(prompt[:cursor], text) {
			if line["speaker_mode"] == "offscreen" && name != "旁白" {
				name += "（画外）"
			}
			parts = append(parts, name+"：“"+text+"”")
		}
	}
	if !spoken && !strings.Contains(prompt, "无台词") && !strings.Contains(prompt, "没有台词") && !strings.Contains(prompt, "无对白") && !strings.Contains(prompt, "静音") {
		parts = append(parts, "本镜没有台词或旁白，不做说话口型")
	}
	if len(voices) > 0 {
		parts = append(parts, "声线："+strings.Join(voices, "；"))
	}
	if spoken {
		if chinese && !accent {
			parts = append(parts, "中文台词用地道中国大陆标准普通话，自然日常口语，无港台或外国口音")
		}
		if !strings.Contains(prompt, "闭嘴") && !strings.Contains(prompt, "不说话") {
			charCount := 0
			for _, id := range storyboardStringItems(shot["material_ids"]) {
				if m := context.materials[id]; requiredString(m, "type") == "character" {
					charCount++
				}
			}
			if charCount > 1 {
				parts = append(parts, "仅发言人开口，说完自然闭嘴，听者不说话")
			} else {
				parts = append(parts, "说完自然闭嘴")
			}
		}
	}
	return prompt, parts
}
