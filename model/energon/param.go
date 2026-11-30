package energon

import (
	"time"

	"github.com/shemic/dever/orm"

	bodymodel "github.com/dever-package/bot/model/body"
)

type Param struct {
	ID           uint64    `dorm:"primaryKey;autoIncrement;comment:参数ID"`
	Name         string    `dorm:"type:varchar(128);not null;comment:参数名"`
	Key          string    `dorm:"type:varchar(128);not null;comment:参数标识"`
	Icon         string    `dorm:"type:varchar(64);not null;default:'';comment:图标"`
	Type         string    `dorm:"type:varchar(32);not null;comment:类型"`
	PreviewType  string    `dorm:"type:varchar(32);not null;default:none;comment:预览类型"`
	Usage        int16     `dorm:"type:smallint;not null;default:1;comment:用途"`
	ValueType    string    `dorm:"type:varchar(32);not null;default:string;comment:值类型"`
	CateID       uint64    `dorm:"type:bigint;not null;default:0;comment:参数分类"`
	UploadRuleID uint64    `dorm:"type:bigint;not null;default:0;comment:上传规则"`
	MaxFiles     int       `dorm:"type:int;not null;default:5;comment:最多文件数"`
	DefaultValue string    `dorm:"type:text;not null;comment:默认值"`
	Status       int16     `dorm:"type:smallint;not null;default:1;comment:状态"`
	Sort         int       `dorm:"type:int;not null;default:100;comment:排序"`
	CreatedAt    time.Time `dorm:"comment:创建时间"`
}

type ParamIndex struct {
	CateKey    struct{} `unique:"cate_id,key"`
	CateStatus struct{} `index:"cate_id,status,sort"`
}

const (
	ParamTypeGroup              = "group"
	ParamDurationKey            = "duration"
	ParamPromptID        uint64 = 1
	ParamImageID         uint64 = 2
	ParamImagesID        uint64 = 17
	ParamFirstFrameID    uint64 = 18
	ParamLastFrameID     uint64 = 19
	ParamReferenceModeID uint64 = 20

	paramAudioID       uint64 = 3
	paramVideoID       uint64 = 4
	paramFileID        uint64 = 5
	paramResolutionID  uint64 = 6
	paramAspectRatioID uint64 = 7
	paramSwitchID      uint64 = 8
	paramWatermarkID   uint64 = 9
	paramTestID        uint64 = 10
	paramDurationID    uint64 = 11
	paramVideosID      uint64 = 12
	paramSubtitlesID   uint64 = 13
	paramFPSID         uint64 = 14
	paramVoiceID       uint64 = 15
	paramSoundID       uint64 = 16
)

const (
	ParamSortPrompt        = 10
	ParamSortReferenceMode = 19
	ParamSortImage         = 20
	ParamSortFirstFrame    = 21
	ParamSortLastFrame     = 22
	ParamSortImages        = 30
	ParamSortAudio         = 40
	ParamSortVideo         = 50
	ParamSortFile          = 60
	ParamSortResolution    = 70
	ParamSortAspectRatio   = 80
	ParamSortSwitch        = 90
	ParamSortDefault       = 100
	ParamSortWatermark     = ParamSortDefault
	ParamSortTest          = 110
	ParamSortDuration      = 120
	ParamSortVoice         = 130
	ParamSortSound         = 140
	ParamSortVideos        = 150
	ParamSortSubtitles     = 160
	ParamSortFPS           = 170

	ReferenceModeFrames     = "frames"
	ReferenceModeReferences = "references"
	ReferenceModeTransition = "transition"
)

type builtinParamSortSpec struct {
	ID   uint64
	Key  string
	Sort int
}

var builtinParamSortSpecs = []builtinParamSortSpec{
	{ID: ParamPromptID, Key: "prompt", Sort: ParamSortPrompt},
	{ID: ParamReferenceModeID, Key: "referenceMode", Sort: ParamSortReferenceMode},
	{ID: ParamImageID, Key: "image", Sort: ParamSortImage},
	{ID: ParamFirstFrameID, Key: "firstFrame", Sort: ParamSortFirstFrame},
	{ID: ParamLastFrameID, Key: "lastFrame", Sort: ParamSortLastFrame},
	{ID: ParamImagesID, Key: "images", Sort: ParamSortImages},
	{ID: paramAudioID, Key: "audio", Sort: ParamSortAudio},
	{ID: paramVideoID, Key: "video", Sort: ParamSortVideo},
	{ID: paramFileID, Key: "file", Sort: ParamSortFile},
	{ID: paramResolutionID, Key: "resolution", Sort: ParamSortResolution},
	{ID: paramAspectRatioID, Key: "aspectRatio", Sort: ParamSortAspectRatio},
	{ID: paramSwitchID, Key: "switch", Sort: ParamSortSwitch},
	{ID: paramWatermarkID, Key: "watermark", Sort: ParamSortWatermark},
	{ID: paramTestID, Key: "test", Sort: ParamSortTest},
	{ID: paramDurationID, Key: ParamDurationKey, Sort: ParamSortDuration},
	{ID: paramVoiceID, Key: "voice", Sort: ParamSortVoice},
	{ID: paramSoundID, Key: "sound", Sort: ParamSortSound},
	{ID: paramVideosID, Key: "videos", Sort: ParamSortVideos},
	{ID: paramSubtitlesID, Key: "subtitles", Sort: ParamSortSubtitles},
	{ID: paramFPSID, Key: "fps", Sort: ParamSortFPS},
}

func BuiltinParamSortByID(paramID uint64) int {
	for _, spec := range builtinParamSortSpecs {
		if spec.ID == paramID {
			return spec.Sort
		}
	}
	return ParamSortDefault
}

func BuiltinParamSortByKey(key string) (int, bool) {
	for _, spec := range builtinParamSortSpecs {
		if spec.Key == key {
			return spec.Sort, true
		}
	}
	return 0, false
}

var (
	paramSeed = []map[string]any{
		{
			"id":             ParamPromptID,
			"name":           "提示词",
			"key":            "prompt",
			"type":           "prompt",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortPrompt,
		},
		{
			"id":             ParamReferenceModeID,
			"name":           "参考方式",
			"key":            "referenceMode",
			"type":           "option",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  ReferenceModeFrames,
			"status":         1,
			"sort":           ParamSortReferenceMode,
		},
		{
			"id":             ParamImageID,
			"name":           "添加图片",
			"key":            "image",
			"type":           "file",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleImageID,
			"max_files":      1,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortImage,
		},
		{
			"id":             ParamFirstFrameID,
			"name":           "首帧",
			"key":            "firstFrame",
			"type":           "file",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleImageID,
			"max_files":      1,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortFirstFrame,
		},
		{
			"id":             ParamLastFrameID,
			"name":           "尾帧",
			"key":            "lastFrame",
			"type":           "file",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleImageID,
			"max_files":      1,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortLastFrame,
		},
		{
			"id":             ParamImagesID,
			"name":           "添加多图",
			"key":            "images",
			"type":           "files",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleImageID,
			"max_files":      9,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortImages,
		},
		{
			"id":             paramAudioID,
			"name":           "添加音频",
			"key":            "audio",
			"type":           "file",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleAudioID,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortAudio,
		},
		{
			"id":             paramVideoID,
			"name":           "添加视频",
			"key":            "video",
			"type":           "file",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleVideoID,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortVideo,
		},
		{
			"id":             paramFileID,
			"name":           "添加文件",
			"key":            "file",
			"type":           "file",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleAttachmentID,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortFile,
		},
		{
			"id":             paramResolutionID,
			"name":           "分辨率",
			"key":            "resolution",
			"type":           "option",
			"usage":          2,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortResolution,
		},
		{
			"id":             paramAspectRatioID,
			"name":           "比例",
			"key":            "aspectRatio",
			"type":           "option",
			"usage":          2,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortAspectRatio,
		},
		{
			"id":             paramSwitchID,
			"name":           "开关",
			"key":            "switch",
			"type":           "switch",
			"usage":          2,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortSwitch,
		},
		{
			"id":             paramWatermarkID,
			"name":           "水印",
			"key":            "watermark",
			"type":           "hidden",
			"usage":          2,
			"value_type":     "number",
			"cate_id":        paramCateSpecialID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "false",
			"status":         1,
			"sort":           ParamSortWatermark,
		},
		{
			"id":             paramTestID,
			"name":           "测试",
			"key":            "test",
			"type":           "textarea",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateSpecialID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortTest,
		},
		{
			"id":             paramDurationID,
			"name":           "时长",
			"key":            ParamDurationKey,
			"type":           "option",
			"usage":          2,
			"value_type":     "number",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "4",
			"status":         1,
			"sort":           ParamSortDuration,
		},
		{
			"id":             paramVideosID,
			"name":           "视频片段",
			"key":            "videos",
			"type":           "files",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleVideoID,
			"max_files":      50,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortVideos,
		},
		{
			"id":             paramSubtitlesID,
			"name":           "字幕文件",
			"key":            "subtitles",
			"type":           "file",
			"usage":          2,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": bodymodel.BuiltinUploadRuleAttachmentID,
			"max_files":      1,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortSubtitles,
		},
		{
			"id":             paramFPSID,
			"name":           "帧率",
			"key":            "fps",
			"type":           "input",
			"usage":          2,
			"value_type":     "number",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "25",
			"status":         1,
			"sort":           ParamSortFPS,
		},
		{
			"id":             paramVoiceID,
			"name":           "音色",
			"key":            "voice",
			"icon":           "lucide-volume1",
			"type":           "option",
			"usage":          2,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "",
			"status":         1,
			"sort":           ParamSortVoice,
		},
		{
			"id":             paramSoundID,
			"name":           "声音",
			"key":            "sound",
			"type":           "switch",
			"usage":          1,
			"value_type":     "string",
			"cate_id":        paramCateCommonID,
			"upload_rule_id": 0,
			"max_files":      0,
			"default_value":  "true",
			"status":         1,
			"sort":           ParamSortSound,
		},
	}

	paramTypeOptions = []map[string]any{
		{"id": "prompt", "value": "提示词"},
		{"id": "input", "value": "单行输入"},
		{"id": "textarea", "value": "多行输入"},
		{"id": "switch", "value": "开关选项"},
		{"id": "option", "value": "单项选择"},
		{"id": "multi_option", "value": "多项选择"},
		{"id": ParamTypeGroup, "value": "参数组"},
		{"id": "file", "value": "单文件"},
		{"id": "files", "value": "多文件"},
		{"id": "hidden", "value": "隐藏框"},
		{"id": "description", "value": "说明描述"},
	}

	paramUsageOptions = []map[string]any{
		{"id": 1, "value": "主要参数"},
		{"id": 2, "value": "工具栏参数"},
	}

	paramPreviewTypeOptions = []map[string]any{
		{"id": "none", "value": "无预览"},
		{"id": "image", "value": "图片"},
		{"id": "audio", "value": "音频"},
		{"id": "video", "value": "视频"},
	}

	paramValueTypeOptions = []map[string]any{
		{"id": "string", "value": "字符串"},
		{"id": "number", "value": "数字"},
	}

	paramCateRelation = orm.Relation{
		Field:      "cate_id",
		Option:     "bot.energon.NewParamCateModel",
		OptionKeys: []string{"name"},
	}

	paramUploadRuleRelation = orm.Relation{
		Field:      "upload_rule_id",
		Option:     "front.NewUploadRuleModel",
		OptionKeys: []string{"name"},
	}

	paramOptionRelation = orm.Relation{
		Field:      "options",
		Through:    "bot.energon.NewParamOptionModel",
		OwnerField: "param_id",
		Order:      "sort asc, id asc",
	}

	paramMemberRelation = orm.Relation{
		Field:      "members",
		Through:    "bot.energon.NewParamGroupMemberModel",
		OwnerField: "group_id",
		Order:      "sort asc, id asc",
	}
)

func NewParamModel() *orm.Model[Param] {
	return orm.LoadModel[Param]("参数", "bot_energon_param", orm.ModelConfig{
		Index:    ParamIndex{},
		Seeds:    paramSeed,
		Order:    "sort asc,id asc",
		Database: "default",
		Options: map[string]any{
			"type":         paramTypeOptions,
			"preview_type": paramPreviewTypeOptions,
			"usage":        paramUsageOptions,
			"value_type":   paramValueTypeOptions,
			"status":       statusOptions,
		},
		Relations: []orm.Relation{
			paramCateRelation,
			paramUploadRuleRelation,
			paramOptionRelation,
			paramMemberRelation,
		},
	})
}
