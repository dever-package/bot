import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loader } from "./writing_test_loader.mjs";
const load = loader({ "@dever/front-plugin": { getCompatModule: () => ({}) } });
const model = (name) =>
  load(
    fileURLToPath(
      new URL(
        "../front/src/nodes/body-work/space/" + name + ".ts",
        import.meta.url,
      ),
    ),
  );
const { normalizeVideoComposition } = model("space-video-compose");
const { storyboardVideoComposition } = model("space-storyboard-composition");
const {
  defaultStoryboardVoiceModeForWorkType,
  createStoryboardShot,
  parseStoryboardOutput,
} = model("space-storyboard");
const wire = (value) => JSON.parse(JSON.stringify(value));
test("composition reads camelCase once and serializes broadcast fields in backend spelling", () => {
  const result = normalizeVideoComposition({
    version: 3,
    settings: { targetResolution: "1080p", qualityPreset: "broadcast" },
    broadcastAudio: false,
    preserveAmbience: true,
    sfxCues: [{ type: "tick", timeSec: 0, volume: 0 }],
    packaging: { template: "none", props: { custom: ["原样"] } },
    clips: [{ id: "s", flashIn: false, colorGrade: "cool" }],
  });
  assert.equal(result.broadcast_audio, false);
  assert.equal(result.preserve_ambience, true);
  assert.equal(result.settings.target_resolution, "1080p");
  assert.equal(result.settings.quality_preset, "broadcast");
  assert.equal(result.clips[0].flash_in, false);
  assert.equal(result.clips[0].color_grade, "cool");
  assert.deepEqual(wire(result.sfx_cues), [
    { type: "tick", time_sec: 0, volume: 0 },
  ]);
  assert.deepEqual(wire(normalizeVideoComposition(wire(result))), wire(result));
});
test("storyboard preserves audio-first edits through parsing, draft creation and refresh", () => {
  for (const [key, voice] of Object.entries({
    short_video: "narration",
    promo: "narration",
    mashup: "narration",
    mv: "off",
    drama: "native",
    short: "native",
  }))
    assert.equal(defaultStoryboardVoiceModeForWorkType(key), voice);
  const first = {
    ...createStoryboardShot(0),
    duration: 5,
    description: "厨房",
    beat: "开场",
    keyframe_mode: "ref_image",
    first_frame: "photo",
    reference_image: "photo",
    edit: {
      color_grade: "cool",
      flash_in: true,
      transition_type: "fade",
      transition_duration_ms: 200,
      ambience_gain: 0.35,
    },
    transition_type: "fade",
    transition_duration_ms: 200,
    start_sec: 0,
    end_sec: 4.5,
    duration_sec: 4.5,
  };
  const second = {
    ...createStoryboardShot(1),
    description: "出餐",
    beat: "结尾",
    duration: 5,
  };
  const raw = {
    type: "storyboard",
    version: 9,
    workflow: { status: "draft" },
    title: "餐桌",
    summary: "一餐",
    storyline: { setup: "备餐", development: "烹饪", payoff: "出餐" },
    narrator_voice: "",
    materials: [],
    references: [],
    shots: [first, second],
    style_prompt: "实拍",
    visual_mode: "photoreal",
    work_type: "promo",
    drive_mode: "audio_first",
    aspect_ratio: "16:9",
    target_duration: 10,
    target_shot_count: 2,
    narration_script: [{ act: "一", text: "开饭", emotion: "暖", voice: "" }],
    sfx_cues: [{ type: "tick", time_sec: 1, volume: 0.4 }],
    packaging: {
      template: "variety_promo",
      props: { watermark: { text: "原版" }, cards: [1] },
    },
  };
  const storyboard = parseStoryboardOutput(raw);
  assert.ok(storyboard);
  for (const key of ["drive_mode", "narration_script", "packaging", "sfx_cues"])
    assert.deepEqual(wire(storyboard[key]), raw[key]);
  for (const key of [
    "edit",
    "transition_type",
    "transition_duration_ms",
    "keyframe_mode",
    "first_frame",
    "reference_image",
    "duration_sec",
    "start_sec",
    "end_sec",
  ])
    assert.deepEqual(wire(storyboard.shots[0][key]), first[key]);
  const input = { storyboard, sourceNodeId: "board", nodes: [] };
  const draft = storyboardVideoComposition(input);
  assert.equal(draft.clips[0].color_grade, "cool");
  assert.equal(draft.clips[0].transitionToNext.type, "fade");
  assert.equal(draft.clips[0].duration, 4.7);
  assert.equal(draft.broadcast_audio, true);
  assert.equal(draft.settings.target_resolution, "1080p");
  assert.deepEqual(wire(draft.packaging), raw.packaging);
  draft.clips[0].flash_in = false;
  draft.broadcast_audio = false;
  draft.packaging = { template: "none", props: {} };
  draft.sfx_cues = [];
  const refreshed = storyboardVideoComposition({ ...input, current: draft });
  assert.equal(refreshed.clips[0].flash_in, false);
  assert.equal(refreshed.broadcast_audio, false);
  assert.equal(refreshed.packaging.template, "none");
  assert.equal(refreshed.sfx_cues.length, 0);
});

test("speech plan inherits speaker settings and keeps narration overrides in line order", () => {
  const { STORYBOARD_DERIVED_GROUP_SPECS } = model("space-storyboard-derived-specs");
  const spec = STORYBOARD_DERIVED_GROUP_SPECS.find((item) => item.key === "speech");
  const board = {
    work_type: "drama",
    production_plan: { voice_mode: "dialogue" },
    narrator_voice: "知性讲解",
    speech_settings: { style: "自然口语", rate: 0.95 },
    materials: [{ id: "a", type: "character", voice: "温柔姐姐", speech_settings: { style: "情绪参考" } }],
    shots: [{ id: "shot", speech: ["先说。", "轻声。", "再见。"].map((text, index) => ({
      id: "line" + index, text, kind: "dialogue", character_id: "a",
      ...(index === 1 ? { speech_settings: { instructions: "耳语" } } : {}),
    })) }],
  };
  const items = spec.items(board);
  assert.equal(items.length, 2);
  assert.equal(items[1].paramValues.instructions, "情绪参考\n耳语");
  assert.equal(items[1].paramValues.voice, "温柔姐姐");
  assert.equal(items[1].paramValues.rate, 0.95);
  board.production_plan.voice_mode = "narration";
  assert.deepEqual(wire(spec.items(board).map((item) => item.prompt)), ["先说。", "轻声。", "再见。"]);
});

test("drama dialogue defaults to 情绪参考 and schedules speech masters after shot videos", () => {
  const { STORYBOARD_DERIVED_GROUP_SPECS } = model("space-storyboard-derived-specs");
  const speechSpec = STORYBOARD_DERIVED_GROUP_SPECS.find((item) => item.key === "speech");
  const shotSpec = STORYBOARD_DERIVED_GROUP_SPECS.find((item) => item.key === "shots");
  const board = {
    work_type: "drama",
    aspect_ratio: "16:9",
    visual_mode: "photoreal",
    style_prompt: "",
    production_plan: { voice_mode: "dialogue", output_target: "final_video" },
    narrator_voice: "",
    references: [],
    materials: [{ id: "zq", type: "character", name: "周强", prompt: "38岁男性", voice: "沉稳大叔" }],
    shots: [{
      id: "shot1",
      order: 1,
      duration: 6,
      shot_image_mode: "first_frame",
      material_ids: ["zq"],
      reference_keys: [],
      beat: "递单",
      description: "递单",
      video_prompt: "周强递单说话",
      camera_instruction: "",
      spatial_layout: "",
      start_framing: "",
      end_framing: "",
      transition: "",
      continuity_state: { entry: "", exit: "" },
      handoff: { incoming: "", outgoing: "" },
      speech: [{ id: "d1", text: "你先垫上。", kind: "dialogue", character_id: "zq", speaker_mode: "visible" }],
    }],
  };
  const speechItems = speechSpec.items(board);
  assert.equal(speechItems.length, 1);
  assert.equal(speechItems[0].paramValues.instructions, "情绪参考");
  assert.deepEqual(wire(speechItems[0].dependencyItems), [{ type: "shot", id: "shot1" }]);
  const shotItems = shotSpec.items(board);
  assert.equal(shotItems.length, 1);
  assert.deepEqual(wire(shotItems[0].dependencyItems), []);
});

test("returning camera_setup_id attaches dual anchors (camera anchor start frame + previous shot video)", () => {
  const { STORYBOARD_DERIVED_GROUP_SPECS } = model("space-storyboard-derived-specs");
  const shotImageSpec = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shot_images");
  const board = {
    type: "storyboard",
    version: 1,
    work_type: "drama",
    title: "同机位锁帧测试",
    summary: "",
    target_duration: 14,
    target_shot_count: 3,
    narrator_voice: "",
    storyline: "",
    style_prompt: "清晨写实",
    visual_mode: "photoreal",
    aspect_ratio: "16:9",
    production_plan: { output_target: "final_video", shot_visual_strategy: "auto", voice_mode: "dialogue", subtitle_mode: "off" },
    references: [],
    materials: [
      { id: "c1", type: "character", name: "陈叔", prompt: "围裙大叔", reference_keys: [] },
      { id: "c2", type: "character", name: "小雨", prompt: "开衫女孩", reference_keys: [] },
      { id: "s1", type: "scene", name: "早餐店", prompt: "清晨木桌", reference_keys: [] },
    ],
    shots: [
      {
        id: "shot1", order: 1, duration: 5, shot_image_mode: "first_frame", camera_setup_id: "cam_two_shot",
        match_previous: false, continue_previous: false, material_ids: ["c1", "c2", "s1"], reference_keys: [],
        description: "双人中景", video_prompt: "递豆浆", camera_instruction: "固定双人中景", spatial_layout: "",
        start_framing: "双人中景", end_framing: "双人中景", transition: "", continuity_state: { entry: "", exit: "" },
        handoff: { incoming: "", outgoing: "" }, speech: [],
      },
      {
        id: "shot2", order: 2, duration: 4, shot_image_mode: "first_frame", camera_setup_id: "cam_ots_yu",
        match_previous: true, continue_previous: false, material_ids: ["c1", "c2", "s1"], reference_keys: [],
        description: "过肩近景", video_prompt: "微笑道谢", camera_instruction: "过肩固定", spatial_layout: "",
        start_framing: "过肩近景", end_framing: "过肩近景", transition: "", continuity_state: { entry: "", exit: "" },
        handoff: { incoming: "", outgoing: "" }, speech: [],
      },
      {
        id: "shot3", order: 3, duration: 5, shot_image_mode: "first_frame", camera_setup_id: "cam_two_shot",
        match_previous: true, continue_previous: false, material_ids: ["c1", "c2", "s1"], reference_keys: [],
        description: "回到双人中景", video_prompt: "笑着摆手", camera_instruction: "固定双人中景", spatial_layout: "",
        start_framing: "回到双人中景", end_framing: "回到双人中景", transition: "", continuity_state: { entry: "", exit: "" },
        handoff: { incoming: "", outgoing: "" }, speech: [],
      },
    ],
  };
  const images = shotImageSpec.items(board);
  assert.equal(images.length, 3);
  assert.equal(images[1].sharedStartShotId, "shot1");
  assert.equal(images[1].cameraAnchorShotId, undefined);
  assert.equal(images[2].sharedStartShotId, "shot2");
  assert.equal(images[2].cameraAnchorShotId, "shot1");
  assert.deepEqual(wire(images[2].dependencyItems), [
    { type: "shot_image", id: "start:shot1" },
    { type: "shot", id: "shot2" },
  ]);
  assert.equal(images[2].referenceItems[0].id, "start:shot1");
});

test("shot_images group runs ready opening frames first while keeping video-dependent frames gated", () => {
  const {
    canvasGroupRunTargetNodeIds,
    storyboardGroupRunBlockedReason,
    storyboardRunBlockedReason,
  } = model("space-group-runtime");

  const setting = {
    id: "char-1",
    type: "power",
    title: "陈叔",
    power: { id: 7 },
    storyboardItem: { sourceNodeId: "sb", itemType: "character", itemId: "c1" },
  };
  const s1Start = {
    id: "s1-start",
    type: "power",
    title: "镜头 1 首帧",
    power: { id: 7 },
    storyboardItem: {
      sourceNodeId: "sb",
      itemType: "shot_image",
      itemId: "start:s1",
      shotId: "s1",
      frameRole: "start",
      dependencyNodeIds: ["char-1"],
      referenceNodeIds: ["char-1"],
    },
  };
  const s1Video = {
    id: "s1-video",
    type: "power",
    title: "镜头 1",
    power: { id: 42 },
    storyboardItem: {
      sourceNodeId: "sb",
      itemType: "shot",
      itemId: "s1",
      dependencyNodeIds: ["s1-start"],
      referenceNodeIds: ["s1-start"],
    },
  };
  const s2Start = {
    id: "s2-start",
    type: "power",
    title: "镜头 2 首帧",
    power: { id: 7 },
    storyboardItem: {
      sourceNodeId: "sb",
      itemType: "shot_image",
      itemId: "start:s2",
      shotId: "s2",
      frameRole: "start",
      dependencyNodeIds: ["s1-video", "char-1"],
      referenceNodeIds: ["char-1"],
    },
  };
  const s2Video = {
    id: "s2-video",
    type: "power",
    title: "镜头 2",
    power: { id: 42 },
    storyboardItem: {
      sourceNodeId: "sb",
      itemType: "shot",
      itemId: "s2",
      dependencyNodeIds: ["s2-start"],
      referenceNodeIds: ["s2-start"],
    },
  };
  const shotImagesGroup = {
    id: "group-shot-images",
    type: "group",
    title: "镜头参考图组",
    group: { origin: "script", syncKey: "shot_images" },
  };
  const shotsGroup = {
    id: "group-shots",
    type: "group",
    title: "镜头视频组",
    group: { origin: "script", syncKey: "shots" },
  };
  const nodesByID = new Map(
    [setting, s1Start, s1Video, s2Start, s2Video, shotImagesGroup, shotsGroup].map((n) => [n.id, n]),
  );
  const frameMembers = [s1Start, s2Start];
  const videoMembers = [s1Video, s2Video];

  // 1. Before settings exist: shot_images group is blocked on setting.
  const noResults = () => false;
  assert.equal(
    storyboardGroupRunBlockedReason({ group: shotImagesGroup, members: frameMembers, nodesByID, hasResult: noResults }),
    "请先生成前置素材“陈叔”",
  );

  // 2. Settings done, no videos yet: shot_images group is unblocked and targets ONLY s1-start.
  const settingsDone = (n) => n.id === "char-1";
  assert.equal(
    storyboardGroupRunBlockedReason({ group: shotImagesGroup, members: frameMembers, nodesByID, hasResult: settingsDone }),
    "",
  );
  assert.deepEqual(
    canvasGroupRunTargetNodeIds({ members: frameMembers, hasResult: settingsDone, nodesByID, syncKey: "shot_images" }),
    ["s1-start"],
  );
  assert.equal(
    storyboardRunBlockedReason({ targets: [s2Start], nodesByID, hasResult: settingsDone }),
    "等待“镜头 1”视频生成",
  );
  // One-click shot video group stays unblocked and auto-cascades missing start frames.
  assert.equal(
    storyboardGroupRunBlockedReason({ group: shotsGroup, members: videoMembers, nodesByID, hasResult: settingsDone }),
    "",
  );

  // 3. s1-start done, s1-video not yet done: shot_images group clearly waits on 镜头 1 video.
  const s1StartDone = (n) => n.id === "char-1" || n.id === "s1-start";
  assert.equal(
    storyboardGroupRunBlockedReason({ group: shotImagesGroup, members: frameMembers, nodesByID, hasResult: s1StartDone }),
    "等待“镜头 1”视频生成",
  );
  assert.equal(
    storyboardGroupRunBlockedReason({ group: shotsGroup, members: videoMembers, nodesByID, hasResult: s1StartDone }),
    "",
  );

  // 4. s1-video done: s2-start becomes ready in shot_images group.
  const s1VideoDone = (n) => n.id === "char-1" || n.id === "s1-start" || n.id === "s1-video";
  assert.equal(
    storyboardGroupRunBlockedReason({ group: shotImagesGroup, members: frameMembers, nodesByID, hasResult: s1VideoDone }),
    "",
  );
  assert.deepEqual(
    canvasGroupRunTargetNodeIds({ members: frameMembers, hasResult: s1VideoDone, nodesByID, syncKey: "shot_images" }),
    ["s2-start"],
  );
});
