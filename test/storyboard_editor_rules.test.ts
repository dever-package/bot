import assert from "node:assert/strict";
import test from "node:test";

import {
  applyGeneratedStoryboardShot,
  cloneStoryboardShot,
  storyboardShotDraftIssues,
} from "../front/src/nodes/body-work/space/space-storyboard-shot-edit.ts";
import {
  createStoryboardShot,
  moveStoryboardSpeechStart,
  DEFAULT_STORYBOARD_PRODUCTION_PLAN,
  normalizeStoryboardOrder,
  STORYBOARD_VERSION,
  type StoryboardDocument,
  type StoryboardShot,
} from "../front/src/nodes/body-work/space/space-storyboard.ts";
import type { CanvasReferenceContent } from "../front/src/nodes/body-work/space/types.ts";
import { storyboardStreamPreview } from "../front/src/nodes/body-work/space/space-storyboard-preview.ts";
import { storyboardEditorPosition } from "../front/src/nodes/body-work/space/space-storyboard-editor-position.ts";

const shot = {
  ...createStoryboardShot(0),
  description: "人物在门口站定",
  video_prompt: "人物伸手推门",
  beat: "人物推开门",
  spatial_layout: "人物位于门前",
  start_framing: "中景，正面，人物在门前",
  end_framing: "中景，正面，人物推门",
  camera_instruction: "中景，固定",
  continuity_state: { entry: "人物在门前", exit: "门打开" },
};
const storyboard: StoryboardDocument = {
  type: "storyboard",
  version: STORYBOARD_VERSION,
  work_type: "short",
  workflow: { status: "draft", confirmed_at: "" },
  production_plan: DEFAULT_STORYBOARD_PRODUCTION_PLAN,
  title: "开门",
  summary: "人物推开门",
  target_duration: shot.duration,
  target_shot_count: 1,
  narrator_voice: "",
  storyline: { setup: "门前", development: "推门", payoff: "门打开" },
  style_prompt: "自然光写实",
  visual_mode: "photoreal",
  aspect_ratio: "16:9",
  references: [],
  materials: [],
  shots: [shot],
};

test("shot edits preserve continuity facts and a time jump does not reuse the previous frame", () => {
  const facts = [{ material_id: "actor", before: "站在站台", after: "", action: "" }];
  const next = normalizeStoryboardOrder({
    ...storyboard,
    shots: [shot, {
      ...createStoryboardShot(1),
      match_previous: true,
      continuity_state: { entry: "站台", exit: "站台", time_jump: "十分钟后", facts },
    }],
  });
  assert.deepEqual(next.shots[1].continuity_state, { entry: "站台", exit: "站台", time_jump: "十分钟后", facts });
  assert.equal(next.shots[1].match_previous, false);
});

test("a detached shot draft can change without mutating saved speech or continuity", () => {
  const original = {
    ...shot,
    speech: [
      {
        id: "speech-1",
        kind: "narration",
        text: "开门",
        start_time: 0,
        subtitle_enabled: false,
        subtitle_text: "",
      },
    ] as StoryboardShot["speech"],
  };
  const draft = cloneStoryboardShot(original);
  draft.continuity_state.exit = "门关闭";
  draft.speech[0].text = "关门";
  assert.equal(original.continuity_state.exit, "门打开");
  assert.equal(original.speech[0].text, "开门");
});
test("an invalid AI revision preserves the current draft", () => {
  const snapshot = JSON.stringify(shot);
  assert.throws(
    () =>
      applyGeneratedStoryboardShot(storyboard, shot, {
        shot: { ...shot, id: "wrong-shot" },
        materials: [],
      }),
    /标识/,
  );
  assert.throws(
    () =>
      applyGeneratedStoryboardShot(storyboard, shot, {
        shot: { ...shot, description: "" },
        materials: [],
      }),
    /镜头描述/,
  );
  assert.equal(JSON.stringify(shot), snapshot);
});
test("creative estimates and continuity wording do not block an edited shot", () => {
  const speech = { id: "voice", kind: "narration", text: "一千五百多年前，人们就在山西大同的山崖上雕刻佛像。".repeat(4), start_time: 0, subtitle_enabled: false, subtitle_text: "" } as StoryboardShot["speech"][number];
  const board = { ...storyboard, title: "", summary: "", target_duration: 60, target_shot_count: 12, narrator_voice: "narrator", shots: [{ ...shot, speech: [speech] }] };
  assert.deepEqual(storyboardShotDraftIssues(board, board.shots[0], []), []);
  assert.equal(applyGeneratedStoryboardShot(board, board.shots[0], { shot: board.shots[0], materials: [] }).shot.speech[0].text, speech.text);
});

test("temporary invalid durations block saving before normalization", () => {
  for (const duration of [0, 1, NaN]) {
    assert.ok(
      storyboardShotDraftIssues(storyboard, { ...shot, duration }, []).some(
        (issue) => issue.message.includes("时长"),
      ),
    );
  }
  assert.deepEqual(
    storyboardShotDraftIssues(storyboard, { ...shot, duration: 10 }, []),
    [],
  );
});
test("AI revisions retain references only while their bound field text stays the same", () => {
  const content: CanvasReferenceContent = {
    version: 1,
    parts: [{ type: "text", text: shot.description }],
  };
  const draft = { ...shot, reference_contents: { description: content } };
  const unchanged = applyGeneratedStoryboardShot(storyboard, draft, {
    shot,
    materials: [],
  });
  assert.equal(unchanged.shot.reference_contents?.description, content);
  const changed = applyGeneratedStoryboardShot(storyboard, draft, {
    shot: { ...shot, description: "门已经打开，人物站在门前" },
    materials: [],
  });
  assert.equal(changed.shot.reference_contents?.description, undefined);
  assert.equal(draft.description, shot.description);
});

test("streamed shots are readable without manufacturing a final document", () => {
  const preview = storyboardStreamPreview({
    event: "status",
    meta: {
      storyboard_preview: {
        type: "storyboard",
        shots: [shot],
        aspect_ratio: "9:16",
      },
    },
  });
  assert.equal(preview?.shots[0].beat, shot.beat);
  assert.equal(preview?.aspect_ratio, "9:16");
  assert.equal("workflow" in preview!, false);
  assert.equal("production_plan" in preview!, false);
  assert.equal("continuity_state" in preview!.shots[0], false);
  assert.deepEqual(preview?.materials, []);
  assert.equal(
    storyboardStreamPreview({
      meta: {
        storyboard_preview: {
          type: "storyboard",
          shots: [{ id: "incomplete" }],
        },
      },
    })?.shots.length,
    0,
  );
});

test("editor keeps a reachable viewport inset without flipping on content resize", () => {
  const anchor = { left: 970, top: 680, width: 160, height: 120 };
  const viewport = { width: 1200, height: 800 };
  const position = storyboardEditorPosition(anchor, { width: 640, height: 260 }, viewport);
  assert.deepEqual(position, { left: 864, top: 544, maxHeight: 240 });
  assert.deepEqual(
    storyboardEditorPosition(anchor, { width: 640, height: 700 }, viewport),
    position,
  );
  assert.ok(position.left - 320 >= 16);
  assert.ok(position.left + 320 <= 1184);
  assert.ok(position.top + position.maxHeight <= 784);
});

test("editor remains reachable on a narrow viewport", () => {
  const position = storyboardEditorPosition(
    { left: 300, top: 450, width: 180, height: 100 },
    { width: 640, height: 700 },
    { width: 360, height: 600 },
  );
  assert.deepEqual(position, { left: 180, top: 344, maxHeight: 240 });
});

test("语音开始时间平移可选结束时间，编辑校验与保存范围一致", () => {
  const line = {
    id: "line",
    kind: "narration" as const,
    text: "已经关上门了。",
    start_time: 1,
    end_time: 2,
    subtitle_enabled: false,
    subtitle_text: "",
  };
  assert.deepEqual(moveStoryboardSpeechStart(line, 2.5, 5), { start_time: 2.5, end_time: 3.5 });
  assert.deepEqual(moveStoryboardSpeechStart(line, 4.5, 5), { start_time: 4.5, end_time: 5 });
  assert.deepEqual(moveStoryboardSpeechStart(line, 5, 5), { start_time: 5, end_time: undefined });
  assert.deepEqual(moveStoryboardSpeechStart({ ...line, end_time: undefined }, 3, 5), { start_time: 3 });
  for (const [end, invalid] of [[4, true], [5.01, true], [5, false], [undefined, false]] as const) {
    const edited = { ...shot, duration: 5, speech: [{ ...line, start_time: 4.5, end_time: end }] };
    const issues = storyboardShotDraftIssues(storyboard, edited, storyboard.materials);
    assert.equal(issues.some(issue => issue.message.includes("语音结束时间")), invalid);
  }
});
