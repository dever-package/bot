package energon

import botmodel "github.com/dever-package/bot/model/energon"

var storyboardProfiles = map[string]string{
	botmodel.StoryboardWorkTypeShort: "短片以电影感连续叙事呈现人物、动作和反应。同场连续叙事默认全程 continue_previous=true，尽量做到同场零硬切。以推进、侧移、慢摇或移焦改变关注点，各段从上一段视频实际末帧接演。模型支持时优先合并成更少的 8–10 秒完整长段；默认 allow_camera_cuts=false；仅真实换场、跳时、用户或已确认剧本明确要求切镜，或外配对白必须换出镜发言人时才切镜。反打须显著改变机位角度或景别，保持视线与动作连续。外配对白遵守换发言人的口型限制。允许双人同框，原声可在同镜摇移中切换发言人。",
	botmodel.StoryboardWorkTypeDrama: "短剧围绕人物目标、强冲突与可见反转组织场戏，多集章节承接上一集结尾。先用定场镜建立人物位置，再用单人或过肩（OTS）正反打拍发言、静默反应镜拍听者；外配对白每镜最多一名清晰出镜说话人。native 使用视频模型原声发言；dialogue 按角色制作本集对白母带，支持音频驱动的模型配合口型与 ADR。跨集保持角色脸型、服化道与音色稳定。",
	botmodel.StoryboardWorkTypeMV:    "MV 按主音轨组织画面：有歌词时遵循歌词顺序和段落内容，无歌词时跟随节奏、音色和段落变化。镜头可跨越多句歌词；换歌词不等于换机位，优先在动作完成、乐句停顿或音乐段落变化处切换。使用输入中已有的歌词时间码规划时长，没有节拍时间数据时不虚构精确拍点。演唱者与画面角色分别理解，女声或男声描述的是歌曲演唱者，不指定画面主角，也不要求主角张嘴。默认用人物行动、关系变化或意象构成有开场、发展和落点的视觉故事；歌词里的唱、说等表达可以转成故事动作，不据此安排出镜演唱。仅当用户明确要求或表演参考明确指定出镜演唱、演奏或舞蹈时才安排表演。允许非因果蒙太奇，transition 写清声音、动作、色彩、构图或意象上的连接；同一时空的故事动作遵守通用连续性规则，不为换歌词重置人物、道具或光线。MV 只使用主音轨，所有镜头的 speech 和 captions 必须使用空数组，不生成额外旁白、对白、配音或字幕。",
	botmodel.StoryboardWorkTypeAd:    "广告片围绕用户已经提供的商品或服务事实、使用场景、目标受众和行动目标组织镜头。卖点要通过使用动作、前后变化或真实信息呈现，不得编造价格、优惠、参数、功效、资质、销量、口碑或法律承诺。",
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
