package energon

import botmodel "github.com/dever-package/bot/model/energon"

var storyboardProfiles = map[string]string{
	botmodel.StoryboardWorkTypeShort:      "短片以电影感连续叙事呈现人物、动作和反应。同场连续叙事默认全程 continue_previous=true，尽量做到同场零硬切。以推进、侧移、慢摇或移焦改变关注点，各段从上一段视频实际末帧接演。同场默认每段 5 秒，以真实末帧续拍，不截断台词；默认 allow_camera_cuts=false；仅真实换场、跳时、用户或已确认剧本明确要求切镜，或外配对白必须换出镜发言人时才切镜。反打须显著改变机位角度或景别，保持视线与动作连续。外配对白遵守换发言人的口型限制。允许双人同框，原声可在同镜摇移中切换发言人。",
	botmodel.StoryboardWorkTypeDrama:      "角色原声对白完整说完再切反打。短剧围绕人物目标、强冲突与可见反转组织场戏，多集章节承接上一集结尾。先用定场镜建立人物位置，再用单人或过肩（OTS）正反打拍发言、静默反应镜拍听者；外配对白每镜最多一名清晰出镜说话人。native 使用视频模型原声发言；dialogue 按角色制作本集对白母带，支持音频驱动的模型配合口型与 ADR。跨集保持角色脸型、服化道与音色稳定。",
	botmodel.StoryboardWorkTypeMV:         "MV 按主音轨组织画面：有歌词时遵循歌词顺序和段落内容，无歌词时跟随节奏、音色和段落变化。默认按单一顺时故事主线规划，60–90 秒控制在 2–3 个大场景（30 秒内 1–2 个），每场至少连续 3–5 镜成组演完一个完整情绪段落，不为单句歌词另起新场景（仅用户明确要求蒙太奇混剪时例外）。镜头可跨越多句歌词；换歌词不等于换机位，优先在动作完成、乐句停顿或音乐段落变化处切换。使用输入中已有的歌词时间码规划时长，没有节拍时间数据时不虚构精确拍点。演唱者与画面角色分别理解，女声或男声描述的是歌曲演唱者，不指定画面主角，也不要求主角张嘴。默认用人物行动、关系变化或意象构成有开场、发展和落点的视觉故事；歌词里的唱、说等表达可以转成故事动作，不据此安排出镜演唱。仅当用户明确要求或表演参考明确指定出镜演唱、演奏或舞蹈时才安排表演。同场相邻镜头优先 continue_previous=true 续拍或 match_previous=true 换机位，不为换歌词重置人物、道具、布局或光线；仅真正换场或跳时才同时为 false。MV 只使用主音轨，所有镜头的 speech 和 captions 必须使用空数组，不生成额外旁白、对白、配音或字幕。",
	botmodel.StoryboardWorkTypeShortVideo: "小红书与信息流短视频先以具体痛点开场，再用可见变化形成治愈反差。默认控制在 1–2 个主场景（如痛点现场到解决对比），同一场景内相邻镜头按因果用 continue_previous 续拍或 match_previous 换机位保持空间与主体连贯，不随口播句无故跳场。主体避开字幕和交互安全区，文字交给包装层，不编造价格、联系方式或服务承诺。",
	botmodel.StoryboardWorkTypePromo:      "商业宣传片与综艺快剪采用强开场、悬念前呼后应；按“幕/场景块”分组组织镜头（30–60 秒控制在 2–4 个场景块，每块 2–4 镜连贯展示同一卖点或动作进展），不每镜一换地。同场景块内相邻镜头优先用 continue_previous 续拍或 match_previous 换机位保持布景、主体与光线一致；仅跨场景块切换时重新建景。围绕用户已经提供的商品或服务事实、使用场景、目标受众和行动目标组织镜头。卖点要通过使用动作、前后变化或真实信息呈现，不得编造价格、优惠、参数、功效、资质、销量、口碑或法律承诺。",
	botmodel.StoryboardWorkTypeReading:    "阅读以用户原文为准，逐段保留原句、标点与顺序，不改写、不加开场白。使用 narration 旁白，按语义和自然段分镜；默认控制在 1–2 个安静统一空间或意象环境，全片影调和光线保持一致，同空间相邻镜用 continue_previous 或 match_previous 衔接，优先复用插图或环境空镜，不安排人物对嘴。",
	botmodel.StoryboardWorkTypeMashup:     "混剪支持“真人实拍口播（A-roll）+ 实拍/AI 空镜（B-roll）插切”与“多源实拍/AI 素材 + 旁白/BGM 快剪”两种模式。优先复用用户上传的实拍视频与原图（keyframe_mode=ref_image 或直接选用参考素材），仅在缺少过渡空镜或氛围画面时生成 AI B-roll；单镜控制在 2–5 秒保持紧凑节奏，主讲原声或整段旁白不断、B-roll 无缝压画切换，同场景素材保持色调和光线统一，主体避开字幕和交互安全区，文字交给包装层。",
}

func (contract storyboardGenerationContract) defaultVoiceMode() string {
	if botmodel.StoryboardUsesSceneTimeline(contract.WorkType) {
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
	if contract.VideoAudioMode == botmodel.VideoAudioModeSilent && botmodel.StoryboardUsesSceneTimeline(contract.WorkType) {
		return "视频来源生成无声画面。有角色台词时用 dialogue，纯旁白用 narration，无台词用 off。遵循用户或共用设定指定的配音方式。"
	}
	return "本作品默认 production_plan.voice_mode=" + contract.defaultVoiceMode() + "；遵循用户或共用设定指定的配音方式。native 保留视频原声，dialogue 使用角色母带驱动口型，narration 为旁白，off 为无配音。"
}
