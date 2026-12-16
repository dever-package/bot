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
