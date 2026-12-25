package energon

import botmodel "github.com/dever-package/bot/model/energon"

var storyboardProfiles = map[string]string{
	botmodel.StoryboardWorkTypeShort:      "短片尽量全程一镜到底，让人物的反应自然引出下一步行动；连通空间靠跟拍穿门或推拉摇移自然穿场，情绪段落缓推中近景，仅跨时空大换场用同向运镜动势衔接。",
	botmodel.StoryboardWorkTypeDrama:      "短剧围绕人物目标安排回应和转折。同场尽量一镜到底，靠跟拍、环绕与推拉切换视线焦点和情绪，不用硬切正反打；换场优先用穿门或前景遮挡运镜过渡，跨时间或地点跳场时用同向运镜动势衔接。跨集延续造型、音色与上集落点。",
	botmodel.StoryboardWorkTypeMV:         "MV 按主音轨组织画面：有歌词时遵循歌词顺序和段落内容，无歌词时跟随节奏、音色和段落变化。默认按单一顺时故事主线规划，60–90 秒控制在 2–3 个大场景（30 秒内 1–2 个），每段至少连续 3–5 镜保持长镜头一镜到底随乐句缓缓推拉、跟走或环绕，不为单句歌词另起新场景（仅用户明确要求蒙太奇混剪时例外）。段落或副歌换场景优先在乐句停顿处借前景遮挡、人物转身遮镜头、光斑虚化或仰摇天空做运镜过渡，实在跨时空大换场再新起首帧并延续运镜方向。使用输入中已有的歌词时间码规划时长，没有节拍时间数据时不虚构精确拍点。演唱者与画面角色分别理解，女声或男声描述的是歌曲演唱者，不指定画面主角，也不要求主角张嘴。默认用人物行动、关系变化或意象构成有开场、发展和落点的视觉故事；歌词里的唱、说等表达可以转成故事动作，不据此安排出镜演唱。仅当用户明确要求或表演参考明确指定出镜演唱、演奏或舞蹈时才安排表演。MV 只使用主音轨，所有镜头的 speech 和 captions 必须使用空数组，不生成额外旁白、对白、配音或字幕。",
	botmodel.StoryboardWorkTypeShortVideo: "短视频从具体动作或有吸引力的细节直接入题，默认尽量整条一镜到底，通过拉远、跟拍或绕过主体自然展开过程与结果；需要痛点与解决对比或切换 1–2 个主空间时，优先用前景遮挡横移或推拉运镜穿场，不随口播句无故硬切。主体避开字幕和交互安全区，文字交给包装层，不编造价格、联系方式或服务承诺。",
	botmodel.StoryboardWorkTypePromo:      "商业宣传片与综艺展示采用强开场、悬念前呼后应；尽量用滑轨、穿越感跟拍一镜到底串起卖点，从宏观开场推入产品与操作细节，借穿窗、擦过前景遮挡或主体边缘自然滑入下一个使用场景（30–60 秒控制在 2–4 个空间段落，不每镜硬切重建）；仅跨城市或跨日夜大换场时用同向运镜动势衔接。围绕用户已经提供的商品或服务事实、使用场景、目标受众和行动目标组织镜头。拍清实际操作、使用者的反应与可见结果，卖点须有事实依据，不得编造价格、优惠、参数、功效、资质、销量、口碑或法律承诺。",
	botmodel.StoryboardWorkTypeReading:    "阅读以用户原文为准，逐段保留原句、标点与顺序，不改写、不加开场白。使用 narration 旁白，按语义和自然段分镜；默认控制在 1–2 个安静统一空间或意象环境，尽量以缓慢流动的一镜到底（极缓推镜、横移或微幅漂移）串联全片，换意象时优先借缓摇、穿窗或掠过光影自然延续，仅跨章节大转景才新起静景并保持统一影调和光线，允许静景留白，不安排人物对嘴。",
	botmodel.StoryboardWorkTypeMashup:     "混剪支持“真人实拍口播（A-roll）+ 实拍/AI 空镜（B-roll）插切”与“多源实拍/AI 素材 + 旁白/BGM 快剪”两种模式。优先复用用户上传的实拍视频与原图（keyframe_mode=ref_image 或直接选用参考素材），仅在缺少过渡空镜或氛围画面时生成 AI B-roll；在允许时长内按动作方向、运镜惯性、视线或声音选切点，让切换自然顺滑，主讲原声或整段旁白不断、B-roll 无缝压画切换，同场景素材保持色调和光线统一，主体避开字幕和交互安全区，文字交给包装层。",
}

func (contract storyboardGenerationContract) defaultVoiceMode() string {
	if !botmodel.StoryboardUsesAudioFirst(contract.WorkType) {
		switch contract.VideoAudioMode {
		case botmodel.VideoAudioModeNative:
			return botmodel.StoryboardVoiceModeNative
		case botmodel.VideoAudioModeExternalTTS, botmodel.VideoAudioModeSilent:
			return botmodel.StoryboardVoiceModeDialogue
		}
	}
	return botmodel.DefaultStoryboardVoiceModeForWorkType(contract.WorkType)
}

func storyboardVoiceModeRule(contract storyboardGenerationContract) string {
	dialogue := ""
	if contract.WorkType != botmodel.StoryboardWorkTypeMV {
		dialogue = "外配或跨镜锁音色时每镜最多一名出镜发言人且不超过10秒，拍清口型。"
	}
	if contract.VideoAudioMode == botmodel.VideoAudioModeSilent && !botmodel.StoryboardUsesAudioFirst(contract.WorkType) {
		return "视频来源生成无声画面。有角色台词时用 dialogue，纯旁白用 narration，无台词用 off。遵循用户或共用设定指定的配音方式。" + dialogue
	}
	return "本作品默认 production_plan.voice_mode=" + contract.defaultVoiceMode() + "；遵循用户或共用设定指定的配音方式。native 保留视频原声，dialogue 使用角色母带驱动口型，narration 为旁白，off 为无配音。" + dialogue
}
