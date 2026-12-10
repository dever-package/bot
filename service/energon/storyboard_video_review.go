package energon

import (
	"context"
	"fmt"
	"strings"

	botprocessor "github.com/dever-package/bot/service/energon/processor"
	botprotocol "github.com/dever-package/bot/service/energon/protocol"
)

const storyboardVideoReviewTool = "submit_shot_review"

type StoryboardVideoReviewFailure struct {
	Seconds  float64
	Evidence string
}

type StoryboardVideoReviewReport struct {
	Continuity botprocessor.VideoContinuityMetrics
	Failure    *StoryboardVideoReviewFailure
}

func (failure *StoryboardVideoReviewFailure) Error() string {
	return fmt.Sprintf("镜头连续性未通过（约 %.2f 秒）：%s", failure.Seconds, failure.Evidence)
}

const (
	storyboardFirstFrameHardFailSSIM = 0.40
	storyboardFirstFrameSuspectSSIM  = 0.72
	storyboardVideoReviewRole        = "你核验的是已生成的短剧镜头，不是分镜稿或参考图。按时点逐格检查所有实际画面，重点拦截明显违背现实物理/生活常识的诡异画面、首帧跳变、以及中途无故硬切：\n1. 物理与生活常识违背（直接 fail）：手/身体穿透障碍物或道具（穿模）；物件凭空多出一份或同一物品无剧情依据重复出现（例如桌面已经有一块怀表，人物又从口袋掏出同一块）；道具物理比例明显失真（例如处于同一深度的手持小物相对手掌、人脸或桌面异常放大，正常透视与裁切不算）；物件无故消失、悬空、自行滑行或形态畸变；人物无移动过程瞬移、隔空触碰数步外的物体；人物多手多指、多头、五官融化扭曲、无故换脸/变装/互换身份；物体或流体出现反重力/倒放；人物持物形态、物件开合状态或环境边界明显违背当前所处空间与现实生活常识；人物身体朝向与转身明显违背人体或空间常理（如无故背对互动目标、生硬拧身 180° 或强行扭头对镜头）。\n2. 首帧锁定与中途硬切（直接 fail）：若提供了第 1 张输入首帧目标图，视频第 1 格出现开场瞬间切景、大幅跳帧、人物站位或关键道具与首帧严重不符时判 fail；视频中途出现无过渡的硬切镜、景别突变或机位瞬移时判 fail。\n3. 表演容错原则：只要镜头保持物理自然、连贯、人物道具一致且核心剧情方向成立，不要因为轻微的自然小手势、视线/转身节奏稍慢或细微表演发挥而判 fail；只拦截真正破坏剧情理解或连续性的严重缺失（如完全未发生核心交互、非说话角色明显诡异张嘴）。\n只核验画面。pass 表示画面物理自然、连贯且无明显硬伤；fail 必须指出具体硬伤的页号、格号和可见证据；证据不足返回 unobservable。"
	storyboardVideoAdaptRole         = "你是电影分镜现场执行导演。视频生成模型因输入首帧（图1）与原分镜提示词存在站位、持物或空间距离冲突而拒绝生成。请仔细观察图1中人物的真实站位、朝向、手持物品及场景障碍，在不违背现实物理常识的前提下，把原提示词改写为一版可直接从图1第 0 秒平滑起拍、绝不触发冲突的本镜视频提示词：\n1. 严格以图1实际可见画面为第 0 秒起点，严禁人物瞬移、穿隔断或让手持道具凭空消失。\n2. 若图1人物离交互目标尚有距离或手中有物，先用前 1–2 秒自然完成收/放道具或走近动作，再自然衔接核心交互或对白；若本镜时长内无法全部走完，优先演顺畅当下可真实完成的衔接动作与台词。\n3. 保持原定运镜或固定机位、保留原定中文台词与自然原声要求（无字幕、无背景音乐）。\n4. 只输出可直接用于视频生成的新提示词正文，不要反问、解释或附加标题。"
)

func (s GatewayService) ReviewStoryboardVideo(ctx context.Context, requestID, plan, firstFrameURL, videoURL string, requireSpeech bool, billing botprotocol.BillingContext) error {
	report, err := s.ReviewStoryboardVideoWithReport(ctx, requestID, plan, firstFrameURL, videoURL, requireSpeech, billing)
	if err != nil {
		return err
	}
	if report.Failure != nil {
		return report.Failure
	}
	return nil
}

func (s GatewayService) ReviewStoryboardVideoWithReport(ctx context.Context, requestID, plan, firstFrameURL, videoURL string, requireSpeech bool, billing botprotocol.BillingContext) (StoryboardVideoReviewReport, error) {
	report := StoryboardVideoReviewReport{
		Continuity: botprocessor.VideoContinuityMetrics{FirstFrameSSIM: -1},
	}
	power, err := ResolveDefaultGeneralTextPower(ctx)
	if err != nil {
		return report, fmt.Errorf("无法核验镜头：%w", err)
	}
	inspection, err := botprocessor.InspectStoryboardVideo(ctx, videoURL, firstFrameURL, requestID, requireSpeech)
	if err != nil {
		return report, fmt.Errorf("无法完成镜头素材核验：%w", err)
	}
	report.Continuity = inspection.Continuity
	if len(inspection.Continuity.HardCutTimes) > 0 {
		cutAt := inspection.Continuity.HardCutTimes[0]
		report.Failure = &StoryboardVideoReviewFailure{
			Seconds:  cutAt,
			Evidence: fmt.Sprintf("视频在约 %.2f 秒发生中途硬切/景别突变，破坏一镜到底与机位锁定", cutAt),
		}
		return report, nil
	}
	if inspection.Continuity.FirstFrameSSIM >= 0 && inspection.Continuity.FirstFrameSSIM < storyboardFirstFrameHardFailSSIM {
		report.Failure = &StoryboardVideoReviewFailure{
			Seconds:  0,
			Evidence: fmt.Sprintf("视频第 0 秒首帧与输入首帧目标图严重偏离（SSIM=%.3f），出现开场跳帧或重绘构图", inspection.Continuity.FirstFrameSSIM),
		}
		return report, nil
	}
	sheets := inspection.Sheets
	images := make([]string, 0, len(sheets)+1)
	var prompt strings.Builder
	if firstFrameURL = strings.TrimSpace(firstFrameURL); firstFrameURL != "" {
		images = append(images, firstFrameURL)
		fmt.Fprintln(&prompt, "第 1 张图片是本镜输入首帧目标图（仅用于核对视频第 0 秒是否锁定人物、站位、道具与构图，不计入下面的页号）。")
	}
	fmt.Fprintln(&prompt, "下列图片是视频成品抽帧，不是目标图。每页按从左到右、从上到下每行三格读取；未列出时点的空格忽略。")
	for index, sheet := range sheets {
		images = append(images, sheet.URL)
		fmt.Fprintf(&prompt, "第 %d 页的各格时点（末格为实际尾帧）：", index+1)
		for frame, seconds := range sheet.SampleTimes {
			fmt.Fprintf(&prompt, " %d=%.2f秒", frame+1, seconds)
		}
		fmt.Fprintln(&prompt)
	}
	if hint := formatStoryboardFirstFrameSSIMHint(inspection.Continuity.FirstFrameSSIM); hint != "" {
		fmt.Fprintln(&prompt, hint)
	}
	fmt.Fprintln(&prompt, "用于对照的分镜计划（不是观察记录）：")
	prompt.WriteString(plan)
	schema := map[string]any{
		"type": "object",
		"properties": map[string]any{
			"status":   map[string]any{"type": "string", "enum": []string{"pass", "fail", "unobservable"}},
			"evidence": map[string]any{"type": "string", "description": "用中文写画面中实际看到的动作、物理/事实异常或无法观察的原因，不照抄分镜"},
			"sheet":    map[string]any{"type": "integer", "description": "失败所在视频抽帧页号（从 1 开始，不含输入首帧图），非失败填 0"},
			"frame":    map[string]any{"type": "integer", "description": "失败所在格，非失败填 0"},
		},
		"required":             []string{"status", "evidence", "sheet", "frame"},
		"additionalProperties": false,
	}
	result, err := s.Invoke(ctx, GatewayRequest{
		RequestID: requestID,
		Billing:   billing,
		Body: map[string]any{
			"power": power.Key,
			"set":   map[string]any{"role": storyboardVideoReviewRole},
			"input": map[string]any{"prompt": prompt.String(), "images": images},
			"options": map[string]any{
				"stream":              false,
				"tools":               []any{botprotocol.FunctionToolDefinition(storyboardVideoReviewTool, "提交真实画面的连续性核验结果。", schema, false)},
				"tool_choice":         botprotocol.ForcedFunctionToolChoice(storyboardVideoReviewTool),
				"parallel_tool_calls": false,
			},
		},
	}, InvokeOptions{})
	if err != nil {
		return report, fmt.Errorf("镜头核验调用失败：%w", err)
	}
	if err := validateStoryboardVideoReview(result.Output, sheets); err != nil {
		if failure, ok := err.(*StoryboardVideoReviewFailure); ok {
			report.Failure = failure
			return report, nil
		}
		return report, err
	}
	return report, nil
}

func validateStoryboardVideoReview(output botprotocol.Output, sheets []botprocessor.VideoReviewSheet) error {
	calls := botprotocol.ParseToolCalls(output["tool_calls"])
	if len(calls) != 1 || calls[0].Name != storyboardVideoReviewTool {
		return fmt.Errorf("镜头核验未返回有效的画面判定")
	}
	verdict, err := botprotocol.ToolCallArguments(calls[0])
	if err != nil {
		return fmt.Errorf("镜头核验判定格式无效：%w", err)
	}
	evidence := requiredString(verdict, "evidence")
	sheet, validSheet := integerValue(verdict["sheet"])
	frame, validFrame := integerValue(verdict["frame"])
	if evidence == "" || !validSheet || !validFrame {
		return fmt.Errorf("镜头核验缺少实际画面证据")
	}
	switch requiredString(verdict, "status") {
	case "pass":
		if sheet == 0 && frame == 0 {
			return nil
		}
	case "fail":
		if sheet > 0 && sheet <= len(sheets) && frame > 0 && frame <= len(sheets[sheet-1].SampleTimes) {
			return &StoryboardVideoReviewFailure{Seconds: sheets[sheet-1].SampleTimes[frame-1], Evidence: evidence}
		}
	case "unobservable":
		return fmt.Errorf("镜头无法完成连续性核验：%s", evidence)
	}
	return fmt.Errorf("镜头核验的结果与采样位置不符")
}

func formatStoryboardFirstFrameSSIMHint(ssim float64) string {
	if ssim < storyboardFirstFrameHardFailSSIM || ssim >= storyboardFirstFrameSuspectSSIM {
		return ""
	}
	return fmt.Sprintf("首帧核对提示：视频第 0 秒首帧与输入首帧目标图的像素相似度偏低（SSIM=%.3f），请重点比对第 1 张输入首帧目标图与视频第 1 格（0.00 秒），确认这属于正常的色彩/光影或轻微构图过渡，还是发生了开场换景、人物站位或关键道具突变；若开场构图与主体连贯，请继续按其余抽帧正常核验。", ssim)
}

func (s GatewayService) AdaptStoryboardVideoPromptForFirstFrame(
	ctx context.Context,
	requestID, firstFrameURL, originalPrompt, rejectionReason string,
	billing botprotocol.BillingContext,
) (string, error) {
	originalPrompt = strings.TrimSpace(originalPrompt)
	if originalPrompt == "" {
		return "", nil
	}
	power, err := ResolveDefaultGeneralTextPower(ctx)
	if err != nil {
		return "", err
	}
	var prompt strings.Builder
	fmt.Fprintln(&prompt, "视频生成模型拒绝生成并给出冲突说明：")
	fmt.Fprintln(&prompt, strings.TrimSpace(rejectionReason))
	fmt.Fprintln(&prompt, "\n原分镜视频提示词：")
	fmt.Fprintln(&prompt, originalPrompt)
	fmt.Fprintln(&prompt, "\n请严格结合图1真实画面，改写为可直接从图1第 0 秒平滑起拍的新视频提示词（只输出新提示词正文）：")
	inputBody := map[string]any{"prompt": prompt.String()}
	if trimmed := strings.TrimSpace(firstFrameURL); trimmed != "" {
		inputBody["images"] = []string{trimmed}
	}
	result, err := s.Invoke(ctx, GatewayRequest{
		RequestID: requestID,
		Billing:   billing,
		Body: map[string]any{
			"power":   power.Key,
			"set":     map[string]any{"role": storyboardVideoAdaptRole},
			"input":   inputBody,
			"options": map[string]any{"stream": false},
		},
	}, InvokeOptions{})
	if err != nil {
		return "", err
	}
	adapted := strings.TrimSpace(botprotocol.AsText(result.Output["text"]))
	if adapted == "" {
		return "", fmt.Errorf("未返回改写后的视频提示词")
	}
	return adapted, nil
}
