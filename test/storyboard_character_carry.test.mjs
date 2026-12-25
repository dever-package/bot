import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import {readFileSync} from "node:fs";
import path from "node:path";
import test from "node:test";
import { loader } from "./writing_test_loader.mjs";

const root = new URL("../front/src/nodes/body-work/space/", import.meta.url).pathname;
const load = loader({ "@dever/front-plugin": { getCompatModule() { return {}; } }, __globals: { crypto: webcrypto, structuredClone, window: { appRuntime: {}, location: { host: "test.local", hostname: "test.local", protocol: "http:" }, localStorage: { getItem() { return null; } } } } });
const { createStoryboardShot, parseStoryboardOutput, normalizeStoryboardOrder, reconcileStoryboardContinuity } = load(path.join(root, "space-storyboard.ts"));
const { applyStoryboardShotEdit } = load(path.join(root, "space-storyboard-shot-edit.ts"));
const { storyboardVideoComposition } = load(path.join(root, "space-storyboard-composition.ts"));
const { STORYBOARD_DERIVED_GROUP_SPECS } = load(path.join(root, "space-storyboard-derived-specs.ts"));
const { STORYBOARD_FRAME_PLAN_VERSION, storyboardFrameReferencePlan } = load(path.join(root, "space-storyboard-frame-plan.ts"));
const { invalidateStoryboardFrameResults } = load(path.join(root, "space-storyboard-result-invalidation.ts"));
const { storyboardFrames } = load(path.join(root, "space-storyboard-media.ts"));

function storyboard(shots, outputTarget = "final_video", suppliedMaterials) {
  const materials = [
    { id: "girl", type: "character", name: "女孩", prompt: "米色风衣", reference_keys: [], voice: "" },
    { id: "owner", type: "character", name: "老周", prompt: "深色毛衣", reference_keys: [], voice: "" },
    { id: "shop", type: "scene", name: "书店", prompt: "旧书店", reference_keys: [], voice: "" },
    { id: "street", type: "scene", name: "街道", prompt: "清晨街道", reference_keys: [], voice: "" },
    { id: "book", type: "prop", name: "书", prompt: "蓝色封面", reference_keys: [], voice: "" },
  ];
  return parseStoryboardOutput({
    type: "storyboard", version: 9, title: "测试", summary: "测试", target_shot_count: shots.length,
    target_duration: shots.length * 4, narrator_voice: "", visual_mode: "photoreal", style_prompt: "写实",
    aspect_ratio: "16:9", storyline: { setup: "a", development: "b", payoff: "c" }, references: [],
    // 派生条目只读镜头结构，草稿状态免去与本测试无关的确认校验。
    workflow: { status: "draft" }, production_plan: { output_target: outputTarget },
    materials: suppliedMaterials ?? materials,
    shots: shots.map((shot, index) => ({
      ...createStoryboardShot(index), beat: "动作", description: "画面", duration: 4,
      continuity_state: { entry: "站着", exit: "站着" }, match_previous: false, continue_previous: false, ...shot,
    })),
  });
}

const plain = (value) => JSON.parse(JSON.stringify(value ?? null));
const shotImages = (document) =>
  STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shot_images")
    .items(document, { framePlanVersion: STORYBOARD_FRAME_PLAN_VERSION });

test("同机位续拍只传已规划的摄影路线，先给视频节点人物节拍", () => {
  const items = (route) => STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(storyboard([
    { id: "one", video_prompt: "0–2 秒：店主递书；2–4 秒：客人接住", camera_instruction: route || "固定机位", handoff: { camera_through: route }, material_ids: ["owner", "book", "shop"] },
    { id: "two", continue_previous: true, material_ids: ["owner", "book", "shop"] },
  ]));
  const fixed = items("")[0].prompt;
  assert.match(fixed, /镜内动作与声音：0–2 秒：店主递书；2–4 秒：客人接住/);
  assert.ok(fixed.indexOf("镜内动作与声音：") < fixed.indexOf("运镜：固定机位"));
  assert.doesNotMatch(fixed, /接下一段运镜|交给下一段的摄影路线/);
  const moving = items("沿柜台跟到收银处");
  assert.match(moving[0].prompt, /交给下一段的摄影路线：沿柜台跟到收银处/);
  assert.match(moving[1].prompt, /承接摄影路线：沿柜台跟到收银处/);
});

test("共享姿态在每份派生提示词内只写一次", () => {
  const pose = "拳套停在两人之间";
  const document = storyboard([
    { id: "one", shot_image_mode: "first_last", continuity_state: { entry: "对练站定", exit: pose }, handoff: { outgoing: pose } },
    { id: "two", continue_previous: true, continuity_state: { entry: pose, exit: "放下拳套" }, handoff: { incoming: pose } },
  ]);
  const end = shotImages(document).find(frame => frame.shotId === "one" && frame.frameRole === "end");
  const videos = STORYBOARD_DERIVED_GROUP_SPECS.find(spec => spec.key === "shots").items(document);
  for (const item of [end, videos[0]]) assert.equal(item.prompt.split(pose).length - 1, 1);
  assert.equal(videos[1].prompt.split(pose).length - 1, 0);
  assert.match(videos[1].prompt, /上一段视频实际末帧/);
});

test("共享尾图随切点动作变化，独立首图不变", () => {
  const planned = (motion) => shotImages(storyboard([
    { id: "one", shot_image_mode:"first_last", material_ids: ["girl", "shop"], handoff: { outgoing_motion: motion } },
    { id: "two", material_ids: ["girl", "shop"], continue_previous: true },
  ], "shot_images")).filter((frame) => frame.shotId === "one");
  const before = planned("笔尖贴纸停住");
  const after = planned("笔尖贴纸向右划");
  assert.deepEqual(after.filter((frame, index) => frame.prompt !== before[index].prompt).map((frame) => frame.frameRole), ["end"]);
});

test("改动切点动作只解除相邻两镜与合成的旧结果绑定", () => {
  const materialIDs = ["owner", "book", "shop"];
  const derivedVideos = (motion) => {
    const document = storyboard([
      { id: "s1", duration: 5, material_ids: materialIDs, handoff: { outgoing_motion: motion } },
      { id: "s2", duration: 5, material_ids: materialIDs, match_previous: true, handoff: { match_action: true } },
      { id: "s3", duration: 5, material_ids: materialIDs },
    ]);
    return [...STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(document)
      .map((item) => ({ id: item.id, storyboardItem: { sourceNodeId: "board", itemType: item.type, itemId: item.id, generatedPrompt: item.prompt }, resultRef: { asset_id: 10, version_id: 20 } })),
    { id: "compose", storyboardItem: { sourceNodeId: "board", itemType: "video_compose" }, resultRef: { asset_id: 30, version_id: 40 } }];
  };
  const before = derivedVideos("右手慢慢向左翻开半页");
  const after = derivedVideos("右手快速向左翻开半页");
  assert.match(after[0].storyboardItem.generatedPrompt, /出点进行中的动作：右手快速/);
  assert.match(after[1].storyboardItem.generatedPrompt, /入点进行中的动作：右手快速/);
  assert.equal(invalidateStoryboardFrameResults(before, after, "board"), true);
  assert.deepEqual(after.filter((node) => node.resultRef.status === "invalidated").map((node) => node.id), ["s1", "s2", "compose"]);
});

test("分镜保存和普通编辑保留第一镜供下一镜承接的出点", () => {
  const document = storyboard([{
    handoff: {
      incoming: "无上游镜头",
      outgoing: "右手开始合书",
      sound_cue: "窗外细雨",
      sound_lead_ms: 500,
    },
  }, { continue_previous: true }]);
  const expected = {
    incoming: "",
    outgoing: "右手开始合书",
    sound_cue: "窗外细雨",
    sound_lead_ms: 0,
  };
  assert.deepEqual(plain(document.shots[0].handoff), expected);
  const edited = structuredClone(document);
  edited.shots[0].beat = "准备合上书本";
  const saved = normalizeStoryboardOrder(reconcileStoryboardContinuity(document, edited));
  assert.deepEqual(plain(saved.shots[0].handoff), expected);
});

test("同一次运镜保留规划预览，视频逐段依赖实际视频末帧", () => {
  const shots = ["s1", "s2", "s3"].map((id, index) => ({ id, duration: 5, material_ids: ["owner", "shop"], continue_previous: index > 0, ...(index === 2 ? { shot_image_mode: "first_last" } : {}) }));
  for (const target of ["shot_images", "final_video"]) {
    const document = storyboard(shots, target);
    const images = shotImages(document);
    const ids=["start:s1","end:s3"];
    assert.deepEqual(plain(images.map(item=>item.id)),ids);
    assert.deepEqual(plain(images[1].dependencyItems),[{type:"shot",id:"s2"}]);
    if(target==="shot_images")continue;
    const videos = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(document);
    assert.deepEqual(plain(videos.map((item) => item.shotImageMode)), ["first_frame", "first_frame", "first_last"]);
    assert.deepEqual(plain(videos.map((item) => item.paramValues.duration)), [5, 5, 5]);
    assert.deepEqual(plain(videos.map((item) => item.dependencyItems)), [[], [{ type: "shot", id: "s1" }], [{ type: "shot", id: "s2" }]]);
    assert.deepEqual(plain(videos.map((item) => item.referenceItems.map((source) => source.id))), [["start:s1"], [], ["end:s3"]]);
    assert.ok(images.every((item) => !item.optional));

    const separate = storyboard([shots[0], { ...shots[1], continue_previous: false }, shots[2]], target);
    const separated = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(separate);
    assert.equal(separated[0].shotImageMode, "first_frame");
    assert.deepEqual(plain(separated[0].referenceItems.map((source) => source.id)), ["start:s1"]);
  }
});

test("重做接点图只失效用图者，重做视频不强制重跑下一镜", () => {
  const item = (itemType, referenceNodeIds = [], dependencyNodeIds = []) => ({ sourceNodeId: "board", itemType, referenceNodeIds, dependencyNodeIds });
  const node = (id, itemType, references, dependencies) => ({ id, storyboardItem: item(itemType, references, dependencies), resultRef: { asset_id: 1, version_id: 1 } });
  const before = [
    node("a", "shot_image"), node("b", "shot_image", ["a"], ["a"]), node("c", "shot_image", ["b"], ["b"]), node("d", "shot_image", ["c"], ["c"]),
    node("v1", "shot", ["a", "b"]), node("v2", "shot", ["b"]), node("v3", "shot", ["c", "d"]),
    node("compose", "video_compose", ["v1", "v2", "v3"]),
  ];
  const after = structuredClone(before);
  after[1].resultRef.version_id = 2;
  assert.equal(invalidateStoryboardFrameResults(before, after, "board", before), true);
  assert.deepEqual(after.filter((node) => node.resultRef.status === "invalidated").map((node) => node.id), ["v1", "v2", "compose"]);
  assert.equal(after[1].resultRef.version_id, 2);
  assert.equal(after[2].resultRef.version_id, 1);
  assert.equal(after[6].resultRef.version_id, 1);
  const redone = structuredClone(before);
  redone[4].resultRef.version_id = 2;
  assert.equal(invalidateStoryboardFrameResults(before, redone, "board", before), true);
  assert.deepEqual(redone.filter((node) => node.resultRef.status === "invalidated").map((node) => node.id), ["compose"]);
  const chain = structuredClone(before);
  chain[5].storyboardItem.dependencyNodeIds = ["v1"];
  const chainAfter = structuredClone(chain);
  chainAfter[4].resultRef.version_id = 2;
  assert.equal(invalidateStoryboardFrameResults(chain, chainAfter, "board", chain), true);
  assert.deepEqual(chainAfter.filter((node) => node.resultRef.status === "invalidated").map((node) => node.id), ["v2", "compose"]);
  assert.equal(chainAfter[6].resultRef.version_id, 1, "独立切镜不受续拍链影响");
});

test("同场换机位取上一段规划图，独立空镜和换场另生首图", () => {
  const document = storyboard([
    { id: "s1", material_ids: ["owner", "shop"] },
    { id: "s2", material_ids: ["owner", "shop"], continue_previous: true },
    { id: "s3", material_ids: ["owner", "shop"], match_previous: true, start_framing: "手部特写" },
    { id: "s4", material_ids: ["shop"], description: "无人环境空镜" },
    { id: "s5", material_ids: ["street"], description: "街道空镜" },
  ]);
  const images = shotImages(document);
  const cut = images.find((item) => item.id === "start:s3");
  assert.deepEqual(plain(cut.dependencyItems), [{ type: "shot", id: "s2" }]);
  assert.deepEqual(plain(cut.referenceItems), [{ type: "character", id: "owner" }, { type: "scene", id: "shop" }]);
  assert.ok(images.every((item) => !item.optional));
  assert.deepEqual(plain(images.map((item) => item.id)), ["start:s1", "start:s3", "start:s4", "start:s5"]);
  for (const [id, scene] of [["s4", "shop"], ["s5", "street"]]) {
    const image = images.find((item) => item.id === "start:" + id);
    assert.deepEqual(plain(image.dependencyItems), []);
    assert.deepEqual(plain(image.referenceItems), [{ type: "scene", id: scene }]);
  }
  const videos = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(document);
  assert.equal(videos[1].sharedStartShotId, "s1");
  assert.equal(videos[1].shotImageMode, "first_frame");
  assert.deepEqual(plain(videos[1].referenceItems.map((source) => source.id)), []);
  assert.equal(videos[2].sharedStartShotId, undefined);
  for (const index of [2, 3, 4]) {
    const id = "s" + (index + 1);
    assert.deepEqual(plain(videos[index].referenceItems), [{ type: "shot_image", id: "start:" + id }]);
  }
});

test("同一摄影路线换景别或穿过门口时，保存后仍共用接点图", () => {
  const cameraPath = "跟着人物穿过店门，镜头继续向右移动，街道在门框外展开";
  const document = storyboard([
    { id: "room", material_ids: ["owner", "shop"], end_framing: "人物与门框的中景" },
    { id: "detail", material_ids: ["owner", "shop"], continue_previous: true, end_framing: "侧面近景，手打开门" },
    { id: "street", material_ids: ["owner", "street"], continue_previous: true, end_framing: "街上跟拍中景",
      handoff: { camera_path: cameraPath, incoming: "向右跟住开门并迈步的人", sound_lead_ms: 800, sound_cue: "从门外传来的车流" } },
  ]);
  const draft = structuredClone(document);
  draft.shots[1].camera_instruction = "保持运动方向，稍向人物手部靠近";
  draft.shots[2].beat = "跟着人物走到街上";
  const saved = normalizeStoryboardOrder(reconcileStoryboardContinuity(document, draft));
  assert.equal(saved.shots[2].handoff.camera_path, cameraPath);
  assert.equal(saved.shots[2].handoff.sound_lead_ms, 800);
  assert.equal(saved.shots[2].start_framing, "侧面近景，手打开门");
  assert.equal(saved.shots[2].end_framing, "街上跟拍中景");
  assert.deepEqual(plain(shotImages(saved).map((item) => item.id)), ["start:room"]);
  assert.deepEqual(plain(shotImages({ ...saved, production_plan: { ...saved.production_plan, output_target: "shot_images" } }).map((item) => item.id)), ["start:room"]);
  const videos = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(saved);
  assert.deepEqual(plain(videos.slice(1).map((item) => item.referenceItems.map((ref) => ref.id))), [[], []]);
  assert.deepEqual(plain(videos.map((item) => item.dependencyItems)), [[], [{ type: "shot", id: "room" }], [{ type: "shot", id: "detail" }]]);
  const reordered = { ...saved, shots: [saved.shots[0], saved.shots[2], saved.shots[1]] };
  const moved = normalizeStoryboardOrder(reconcileStoryboardContinuity(saved, reordered));
  assert.equal(moved.shots[1].continue_previous, false);
  assert.equal(moved.shots[1].handoff?.camera_path, undefined);
});

test("动作接点的换机位首图使用紧邻尾图并保留新构图", () => {
  const sameScene = ["owner", "shop", "book"];
  const document = storyboard([
    { id: "s1", material_ids: sameScene },
    { id: "s2", material_ids: sameScene, continue_previous: true, continuity_state: { entry: "站着", exit: "右手压住书页" } },
    { id: "s3", material_ids: sameScene, match_previous: true, handoff: { match_action: true }, start_framing: "手部特写", camera_instruction: "沿书页推近" },
    { id: "s4", material_ids: ["street"], handoff: { match_action: true } },
  ]);
  const normalized = normalizeStoryboardOrder(document);
  const images = shotImages(normalized);
  const clips = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(normalized);
  assert.equal(clips[1].shotImageMode, "first_frame");
  assert.deepEqual(plain(clips[1].referenceItems), []);
  assert.equal(clips[2].shotImageMode, "first_frame");
  const cutImage = images.find((item) => item.id === "start:s3");
  assert.deepEqual(plain(cutImage.dependencyItems), [{ type: "shot", id: "s2" }]);
  assert.match(cutImage.prompt, /右手压住书页/);
  assert.match(cutImage.prompt, /手部特写/);
  assert.doesNotMatch(cutImage.prompt, /沿书页推近/);
  assert.deepEqual(plain(images.find((item) => item.id === "start:s4").dependencyItems), []);
  const reordered = { ...document, shots: [document.shots[0], document.shots[2], document.shots[1], document.shots[3]] };
  const edited = normalizeStoryboardOrder(reconcileStoryboardContinuity(document, reordered));
  assert.equal(edited.shots[1].handoff?.match_action, undefined);
});

test("换场按本镜设定创建首帧，已出镜人物只继承自己的设定", () => {
  const document = storyboard([
    { id: "s1", material_ids: ["girl", "owner", "shop"] },
    { id: "s2", material_ids: ["girl", "owner", "shop"], continue_previous: true },
    { id: "s3", material_ids: ["owner", "shop"], continue_previous: true },
    { id: "s4", material_ids: ["girl", "street"] },
  ]);
  const items = shotImages(document);
  const first = items.find((item) => item.id === "start:s1");
  assert.equal(first.continuityAnchor, undefined, "第一镜没有可沿用的画面");
  assert.deepEqual(plain(first.dependencyItems), []);
  const scene = items.find((item) => item.id === "start:s4");
  assert.deepEqual(plain(scene.dependencyItems), []);
  assert.deepEqual(plain(scene.referenceItems), [{ type: "character", id: "girl" }, { type: "scene", id: "street" }]);
});

test("没有共同人物的换场独立生成，仅制作参考图也能保持共同人物外观", () => {
  const noShared = shotImages(storyboard([
    { id: "s1", material_ids: ["owner", "shop"] },
    { id: "s2", material_ids: ["girl", "street"] },
  ])).find((item) => item.id === "start:s2");
  assert.equal(noShared.continuityAnchor, undefined);
  assert.deepEqual(plain(noShared.dependencyItems), []);
  const imagesOnly = shotImages(storyboard([
    { id: "s1", material_ids: ["girl", "shop"] },
    { id: "s2", material_ids: ["girl", "street"] },
  ], "shot_images")).find((item) => item.id === "start:s2");
  assert.deepEqual(plain(imagesOnly.dependencyItems), []);
  assert.deepEqual(plain(imagesOnly.referenceItems), [{ type: "character", id: "girl" }, { type: "scene", id: "street" }]);
});

test("页面恢复补齐上游镜头结果时，同批次已生成的换场首帧不失效", () => {
  const item = (type, id, extra = {}) => ({ sourceNodeId: "board", itemType: type, itemId: id, generatedPrompt: id, ...extra });
  const shot3 = (ref) => ({ id: "v3", type: "power", storyboardItem: item("shot", "s3"), resultRef: ref });
  const frame4 = { id: "i4", type: "power", storyboardItem: item("shot_image", "s4", { dependencyNodeIds: ["v3"], referenceNodeIds: ["v3"], continuityAnchor: "沿用人物外观：女孩" }), resultRef: { run_id: 7, asset_id: 41, version_id: 51 } };
  const previous = [shot3({ run_id: 7 }), frame4];
  const nodes = [shot3({ run_id: 7, asset_id: 31, version_id: 32 }), { ...frame4 }];
  assert.equal(invalidateStoryboardFrameResults(previous, nodes, "board", previous), false);
  assert.equal(nodes[1].resultRef.version_id, 51);
  // 上游真正换了新版本（另一批次之后重做），下游首帧仍要失效。
  const redone = [shot3({ run_id: 8, asset_id: 31, version_id: 33 }), { ...frame4 }];
  const before = [shot3({ run_id: 7, asset_id: 31, version_id: 32 }), frame4];
  assert.equal(invalidateStoryboardFrameResults(before, redone, "board", before), true);
  assert.equal(redone[1].resultRef.status, "invalidated");
});

test("换场编辑重算当前与下一镜，不覆盖新写的起始状态", () => {
  const document = storyboard([
    { id: "s1", material_ids: ["owner", "shop"], end_framing: "书架中景" },
    { id: "s2", material_ids: ["owner", "shop"], continue_previous: true },
    { id: "s3", material_ids: ["owner", "shop"], continue_previous: true },
  ]);
  const next = plain(document);
  Object.assign(next.shots[1], { material_ids: ["owner", "street"], description: "老周在街上等车", continuity_state: { entry: "街边晨光中站立", exit: "公交车到站" }, start_framing: "站台全景" });
  const edited = normalizeStoryboardOrder(reconcileStoryboardContinuity(document, next));
  assert.equal(edited.shots[1].continuity_state.entry, "街边晨光中站立");
  assert.equal(edited.shots[1].start_framing, "站台全景");
  assert.ok(edited.shots.slice(1).every((shot) => !shot.continue_previous && !shot.match_previous));
  const frame = shotImages(edited).find((item) => item.id === "start:s2");
  assert.deepEqual(plain(frame.dependencyItems), []);
  assert.deepEqual(plain(frame.referenceItems), [{ type: "character", id: "owner" }, { type: "scene", id: "street" }]);
});

test("只替换场景时清除已断开的首帧继承，保留显式编辑和本镜结束状态", () => {
  const document = storyboard([
    { id: "s1", material_ids: ["owner", "shop"], end_framing: "书架中景", continuity_state: { entry: "站在书架旁", exit: "书店暖灯下靠着书架" } },
    { id: "s2", material_ids: ["owner", "shop"], continue_previous: true, continuity_state: { entry: "站着", exit: "低头打开书" } },
    { id: "s3", material_ids: ["owner", "shop"], continue_previous: true },
  ]);
  const reassign = (patch) => {
    const next = applyStoryboardShotEdit(document, {
      ...document.shots[1], material_ids: ["owner", "street"], ...patch,
    }, document.materials);
    return normalizeStoryboardOrder(reconcileStoryboardContinuity(document, next));
  };
  const moved = reassign({});
  assert.equal(moved.shots[1].continuity_state.entry, "");
  assert.equal(moved.shots[1].start_framing, "");
  assert.equal(moved.shots[1].continuity_state.exit, "低头打开书");
  assert.equal(moved.shots[2].continuity_state.entry, "");
  assert.ok(parseStoryboardOutput({ ...moved, workflow: { status: "confirmed", confirmed_at: "" } }));
  const edited = reassign({ start_framing: "街道路口中景", end_framing: "站台远景" });
  assert.equal(edited.shots[0].end_framing, "书架中景");
  assert.equal(edited.shots[1].start_framing, "街道路口中景");
  assert.notEqual(edited.shots[2].start_framing, "站台远景");
});

test("同场跨剧本片段换机位可以引用此前相同出镜主体", () => {
  const document = storyboard([
    { id: "s1", scene_index: 1, material_ids: ["owner", "shop"] },
    { id: "s2", scene_index: 2, material_ids: ["owner", "shop"], match_previous: true, start_framing: "脸部近景" },
  ]);
  assert.deepEqual(plain(shotImages(document).find((item) => item.id === "start:s2").dependencyItems), [{ type: "shot", id: "s1" }]);
});

test("插入镜之后的换机位仍以人物最近一次出镜的尾帧为底图", () => {
  const document = storyboard([
    { id: "s1", material_ids: ["owner", "shop"] },
    { id: "s2", material_ids: ["shop"], description: "无人细节特写" },
    { id: "s3", material_ids: ["owner", "shop"], match_previous: true },
  ]);
  const cut = shotImages(document).find((item) => item.id === "start:s3");
  assert.deepEqual(plain(cut.dependencyItems[0]), { type: "shot", id: "s2" });
});

test("换机位保留当前特写状态，插入镜不覆盖回到人物时的状态", () => {
  const document = storyboard([
    { id: "s1", material_ids: ["owner", "book", "shop"], continuity_state: { entry: "老周站立", exit: "老周右手压书页" } },
    { id: "s2", material_ids: ["book", "shop"], match_previous: true, start_framing: "书页特写", continuity_state: { entry: "书页边缘压住", exit: "书页翻开" } },
    { id: "s3", material_ids: ["owner", "shop"], match_previous: true, start_framing: "老周面部近景", continuity_state: { entry: "老周低头看书", exit: "老周抬眼" } },
  ]);
  assert.ok(document, "匹配镜头的起始状态无需逐字等于上一整段结束状态");
  const normalized = normalizeStoryboardOrder(document);
  assert.equal(normalized.shots[1].continuity_state.entry, "书页边缘压住");
  assert.equal(normalized.shots[2].continuity_state.entry, "老周低头看书");
  assert.equal(normalized.shots[1].continue_previous, false);
  assert.equal(normalized.shots[1].start_framing, "书页特写");
  const images = shotImages(normalized);
  assert.deepEqual(plain(images.find((item) => item.id === "start:s2").dependencyItems[0]), { type: "shot", id: "s1" }, "无人道具特写可以匹配同一道具");
  assert.deepEqual(plain(images.find((item) => item.id === "start:s3").dependencyItems[0]), { type: "shot", id: "s2" }, "返回人物继承最近实拍状态");
});

test("匹配参考不跨越剧本场次，也不借用其他地点的道具状态", () => {
  const shots = [
    { id: "s1", scene_index: 1, material_ids: ["book", "shop"] },
    { id: "s2", scene_index: 2, material_ids: ["book", "street"] },
    { id: "s3", scene_index: 3, material_ids: ["book", "shop"], match_previous: false },
  ];
  const image = shotImages(storyboard(shots)).find((item) => item.id === "start:s3");
  assert.deepEqual(plain(image.dependencyItems), []);
  assert.deepEqual(plain(image.referenceItems), [{ type: "prop", id: "book" }, { type: "scene", id: "shop" }]);
});

test("旁白单次整段生成母带并按各自入点映射，原视频静音避免混音", () => {
  const document = storyboard([1, 2, 3].map((index) => ({
    id: "s" + index,
    material_ids: ["owner", "shop"],
    speech: [{ id: "n" + index, kind: "narration", text: "第" + index + "句。", start_time: index === 1 ? 0.5 : 0, subtitle_enabled: false, subtitle_text: "" }],
  })));
  document.production_plan.voice_mode = "narration";
  document.narrator_voice = "固定女声";
  const spec = STORYBOARD_DERIVED_GROUP_SPECS.find((item) => item.key === "speech");
  const speech = spec.items(document);
  assert.deepEqual(plain(speech.map((item) => [item.id, item.prompt, item.paramValues.voice])), [
    ["master:narration", "第1句。\n\n第2句。\n\n第3句。", "固定女声"],
  ]);
  const nodes = speech.map((item, index) => ({ id: item.id, storyboardItem: { sourceNodeId: "board", itemType: "speech", itemId: item.id }, resultRef: { asset_id: 30 + index, version_id: 31 } }));
  const input = { storyboard: document, sourceNodeId: "board", nodes };
  const composition = storyboardVideoComposition(input);
  assert.ok(composition.clips.every((clip) => clip.originalVolume === 0 && !clip.speechTracks.length && !clip.subtitleTracks.length));
  assert.deepEqual(plain(composition.audioTracks.map((track) => [track.audio.assetId, track.audio.slicedLineId, track.startTime, track.fit])), [[30, "n1", 0.5, "strict"], [30, "n2", 4, "strict"], [30, "n3", 8, "strict"]]);
  composition.clips[1].originalVolume = 0.7;
  assert.equal(storyboardVideoComposition({ ...input, current: composition }).clips[1].originalVolume, 0.7);
  document.production_plan.voice_mode = "off";
  const ambient = storyboardVideoComposition(input);
  assert.equal(ambient.audioTracks.length, 0);
  assert.ok(ambient.clips.every((clip) => clip.originalVolume === 1));
});

test("接点有同期台词就不用环境声渐接，也不叠加独立配音", () => {
  const document = storyboard([
    { id: "s1", material_ids: ["owner", "shop"], start_framing: "全景", speech: [{ id: "d1", kind: "dialogue", character_id: "owner", speaker_mode: "visible", text: "这里保留着旧书。", start_time: 0.3, subtitle_enabled: false, subtitle_text: "" }] },
    { id: "s2", material_ids: ["owner", "shop"], match_previous: true, start_framing: "侧面中景", transition_type: "none", handoff: { sound_cue: "窗外风声", sound_lead_ms: 200 }, speech: [{ id: "d2", kind: "dialogue", character_id: "owner", speaker_mode: "visible", text: "每一本都有来历。", start_time: 0.2, subtitle_enabled: false, subtitle_text: "" }] },
  ]);
  document.production_plan.voice_mode = "native";
  document.production_plan.subtitle_mode = "off";
  const parsed = parseStoryboardOutput(plain(document));
  assert.equal(parsed.production_plan.voice_mode, "native");
  const voiceSpec = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "speech");
  assert.equal(voiceSpec.enabled(parsed), false);
  const videos = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(parsed);
  assert.deepEqual(plain(videos.map((item) => item.id)), ["s1", "s2"]);
  assert.ok(videos[1].prompt.includes("侧面中景"));
  assert.ok(videos[1].prompt.includes("每一本都有来历。"));
  document.shots[1].speech[0].text = "这些书都来自读者。";
  const edited = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(document);
  assert.equal(edited[0].prompt, videos[0].prompt);
  assert.notEqual(edited[1].prompt, videos[1].prompt);
  const nodes = [1, 2].map((i) => ({ id: "v" + i, storyboardItem: { sourceNodeId: "board", itemType: "shot", itemId: "s" + i }, resultRef: { asset_id: 20 + i, version_id: 30 + i } }));
  nodes.push({ id: "old-voice", storyboardItem: { sourceNodeId: "board", itemType: "speech", itemId: "d1" }, resultRef: { asset_id: 50, version_id: 51 } });
  const composition = storyboardVideoComposition({ storyboard: parsed, sourceNodeId: "board", nodes });
  assert.deepEqual(plain(composition.clips.map((clip) => clip.visualVideo.assetId)), [21, 22]);
  assert.ok(composition.clips.every((clip) => clip.originalVolume === 1 && !clip.speechTracks.length && !clip.subtitleTracks.length));
  assert.equal(composition.audioTracks.length, 0);
  assert.deepEqual(plain(composition.clips[0].transitionToNext), { type: "none", durationMs: 0, matchColor: true, carryRoomTone: true, matchAmbientLevel: true });
  composition.clips[0].transitionToNext = { type: "crossfade", durationMs: 700 };
  const refreshed = storyboardVideoComposition({ storyboard: parsed, sourceNodeId: "board", nodes, current: composition });
  assert.deepEqual(plain(refreshed.clips[0].transitionToNext), { type: "crossfade", durationMs: 700 });
});

test("同场五秒续拍保留原声音轨，不自动添加重叠或改动台词", () => {
  const document = storyboard([
    { id: "s1", duration: 5, material_ids: ["owner", "shop"] },
    { id: "s2", duration: 5, material_ids: ["owner", "shop"], continue_previous: true,
      handoff: { sound_cue: "窗外风声", sound_lead_ms: 200 },
      speech: [{ id: "d2", kind: "dialogue", character_id: "owner", speaker_mode: "visible", text: "你看。", start_time: 0.4, subtitle_enabled: false, subtitle_text: "" }] },
  ]);
  document.production_plan.voice_mode = "native";
  document.production_plan.subtitle_mode = "off";
  const input = { storyboard: document, sourceNodeId: "board", nodes: [] };
  const composition = storyboardVideoComposition(input);
  assert.deepEqual(plain(composition.clips.map((clip) => clip.duration)), [5, 5]);
  assert.deepEqual(plain(composition.clips[0].transitionToNext), { type: "none", durationMs: 0, matchColor: true, carryRoomTone: true, matchAmbientLevel: true, seamlessContinuation: true });
  assert.ok(composition.clips.every((clip) => clip.originalVolume === 1 && !clip.speechTracks.length && !clip.subtitleTracks.length));
  const items = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items;
  assert.ok(!items(document)[0].prompt.includes("结束前 200 毫秒只延续底声"));
  document.shots[1].speech[0].start_time = 0.1;
  assert.deepEqual(plain(storyboardVideoComposition(input).clips[0].transitionToNext), { type: "none", durationMs: 0, matchColor: true, carryRoomTone: true, matchAmbientLevel: true, seamlessContinuation: true });
  assert.ok(!items(document)[0].prompt.includes("结束前 200 毫秒只延续底声"));
});

test("改服装或场景光线只让真正使用该素材的画面待更新", () => {
  const before = storyboard([
    { id: "s1", material_ids: ["owner", "shop"] },
    { id: "s2", material_ids: ["girl", "street"] },
  ]);
  const visuals = (document) => ["characters", "scenes", "shot_images", "shots"].flatMap((key) =>
    STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === key).items(document).map((item) => ({
      id: item.type + ":" + item.id,
      storyboardItem: { sourceNodeId: "board", itemType: item.type, itemId: item.id,
        generatedPrompt: item.prompt, generatedInputs: { visualContext: item.visualContext },
        referenceNodeIds: item.referenceItems?.map((source) => source.type + ":" + source.id) },
      resultRef: { asset_id: 10, version_id: 20 },
    })));
  for (const [materialId, prompt] of [["owner", "改穿蓝色外套"], ["shop", "清冷窗光的书店"]]) {
    const edited = plain(before);
    edited.materials.find((material) => material.id === materialId).prompt = prompt;
    const previous = visuals(before), next = visuals(edited);
    assert.equal(invalidateStoryboardFrameResults(previous, next, "board"), true);
    assert.ok(next.find((node) => node.id.endsWith(":" + materialId)).resultRef.status === "invalidated");
    assert.ok(next.filter((node) => node.id.endsWith(":s1")).every((node) => node.resultRef.status === "invalidated"));
    assert.ok(next.filter((node) => node.id.endsWith(":s2")).every((node) => node.resultRef.version_id === 20));
  }
});

test("重做旁白或调整声线只解除旧配音与合成绑定，保留所有镜头", () => {
  const item = (itemType) => ({ sourceNodeId: "board", itemType, itemId: itemType, generatedPrompt: "原文" });
  const previous = [
    { id: "voice", storyboardItem: item("speech"), composerDraft: { paramValues: { voice: "女声" } }, resultRef: { asset_id: 10, version_id: 11 } },
    { id: "video", storyboardItem: item("shot"), resultRef: { asset_id: 20, version_id: 21 } },
    { id: "compose", storyboardItem: item("video_compose"), resultRef: { asset_id: 30, version_id: 31 } },
  ];
  const changed = plain(previous);
  changed[0].composerDraft.paramValues.voice = "男声";
  assert.equal(invalidateStoryboardFrameResults(previous, changed, "board"), true);
  assert.equal(changed[0].resultRef.status, "invalidated");
  assert.equal(changed[1].resultRef.version_id, 21);
  assert.equal(changed[2].resultRef.status, "invalidated");
  const redone = plain(previous);
  redone[0].resultRef.version_id = 12;
  assert.equal(invalidateStoryboardFrameResults(previous, redone, "board", previous), true);
  assert.equal(redone[0].resultRef.version_id, 12);
  assert.equal(redone[1].resultRef.version_id, 21);
  assert.equal(redone[2].resultRef.status, "invalidated");
});

test("发送制作请求保留跨章共享首图引用，不在执行快照中移除规划端点", async () => {
  let sent;
  const api = loader({
    "@dever/front-plugin": {
      getCompatModule() { return {}; },
      joinSiteApi: (value) => value,
      async request(_url, _method, body) { sent = body; return { code: 0, data: {} }; },
    },
    __globals: { crypto: webcrypto, structuredClone, window: { appRuntime: {} } },
  })(path.join(root, "space-api.ts"));
  const video = {
    id: "video", type: "power", kind: "video", title: "镜头", power: { id: 3, key: "video", kind: "video" },
    position: { x: 0, y: 0 },
    storyboardItem: { sourceNodeId: "board", itemType: "shot", itemId: "s1", continuityAnchor: "继续动作", dependencyNodeIds: ["previous-image"], referenceNodeIds: ["previous-image", "current-image"], sharedStartShotId: "last" },
  };
  await api.runSpaceCanvas({ projectId: 4, canvasId: 1, assetCateId: 0, startNodeId: "video", canvas: { id: 1, name: "测试", nodes: [video], edges: [], viewport: { x: 0, y: 0, zoom: 1 } } });
  assert.deepEqual(plain(sent.canvas.nodes[0].storyboard_item.reference_node_ids), ["previous-image", "current-image"]);
  assert.deepEqual(plain(video.storyboardItem.referenceNodeIds), ["previous-image", "current-image"], "执行不得改写当前画布");
});

test("镜头视频节点按优先级透传上传参考图并去重，同时保留参考视频", () => {
  const base = storyboard([
    { id: "s1", material_ids: ["owner", "book", "shop"] },
  ]);
  const doc = parseStoryboardOutput({
    ...base,
    shots: base.shots.map((shot) => ({
      ...shot,
      reference_keys: ["ref-style", "ref-shot", "ref-product", "ref-logo", "ref-video"],
    })),
    materials: base.materials.map((m) =>
      m.id === "owner" ? { ...m, reference_keys: ["ref-char", "ref-product"] }
        : m.id === "book" ? { ...m, reference_keys: ["ref-prop"] }
        : m.id === "shop" ? { ...m, reference_keys: ["ref-scene"] }
        : m,
    ),
    references: [
      { key: "ref-style", asset_id: 101, kind: "image", purpose: "visual_style", label: "风格", notes: "" },
      { key: "ref-brand", asset_id: 102, kind: "image", purpose: "brand_style", label: "品牌风格", notes: "" },
      { key: "ref-scene", asset_id: 103, kind: "image", purpose: "scene", label: "场景", notes: "" },
      { key: "ref-prop", asset_id: 104, kind: "image", purpose: "prop", label: "道具", notes: "" },
      { key: "ref-char", asset_id: 105, kind: "image", purpose: "character", label: "角色", notes: "" },
      { key: "ref-logo", asset_id: 106, kind: "image", purpose: "brand_logo", label: "Logo", notes: "" },
      { key: "ref-product", asset_id: 107, kind: "image", purpose: "product", label: "产品", notes: "" },
      { key: "ref-shot", asset_id: 108, kind: "image", purpose: "shot", label: "镜头构图", notes: "" },
      { key: "ref-video", asset_id: 109, kind: "video", purpose: "motion_style", label: "参考动作", notes: "" },
    ],
  });
  const videos = STORYBOARD_DERIVED_GROUP_SPECS.find((spec) => spec.key === "shots").items(doc);
  assert.deepEqual(
    plain(videos[0].externalReferences.map((ref) => ref.key)),
    ["ref-shot", "ref-product", "ref-logo", "ref-style", "ref-char", "ref-prop", "ref-scene", "ref-brand", "ref-video"],
  );
});

test("隐藏镜头参考图未生成时，设定已就绪不拦截镜头视频，设定缺失提示可见设定名", () => {
  const { storyboardRunBlockedReason } = load(path.join(root, "space-group-runtime.ts"));
  const actor = { id: "actor-1", title: "老周", storyboardItem: { sourceNodeId: "board", itemType: "character", itemId: "owner" } };
  const frame = { id: "frame-1", title: "镜头 1 首帧", storyboardItem: { sourceNodeId: "board", itemType: "shot_image", itemId: "start:s1", referenceNodeIds: ["actor-1"] } };
  const shot = { id: "shot-1", title: "镜头 1", storyboardItem: { sourceNodeId: "board", itemType: "shot", itemId: "s1", referenceNodeIds: ["frame-1"] } };
  const nodesByID = new Map([[actor.id, actor], [frame.id, frame], [shot.id, shot]]);
  assert.equal(
    storyboardRunBlockedReason({ targets: [shot], nodesByID, hasResult: (node) => node.id === actor.id }),
    "",
  );
  assert.equal(
    storyboardRunBlockedReason({ targets: [shot], nodesByID, hasResult: () => false }),
    "请先生成前置素材“老周”",
  );
});


test("外部配音限制随可见发言人校验，原声长镜头可换人", () => {
  const { storyboardValidationIssues } = load(path.join(root, "space-storyboard-validation.ts"));
  const line = (id, actor) => ({id, character_id: actor, kind: "dialogue", speaker_mode: "visible", text: "说话", start_time: 0});
  const doc = storyboard([{id: "a", material_ids: ["girl", "owner"]}, {id: "b", material_ids: ["girl", "owner"]}]);
  doc.shots[0].duration = 12;
  doc.shots[0].speech = [line("l1", "girl")];
  doc.shots[1].continue_previous = true;
  doc.shots[1].speech = [line("l2", "owner"), line("l3", "girl")];
  const issues = () => storyboardValidationIssues(doc).map(issue => issue.message).join(" ");
  doc.production_plan.voice_mode = "dialogue";
  assert.match(issues(), /超过 10 秒/);
  assert.match(issues(), /只能绑定一名/);
  assert.doesNotMatch(issues(), /续拍不能切换/);
  doc.production_plan.voice_mode = "native";
  assert.doesNotMatch(issues(), /超过 10 秒|只能绑定一名|续拍不能切换/);
});


test("原声反应切与声音提前只用于可用的相邻镜头，刷新保留手工切点", () => {
  const doc = storyboard([{id:"one",material_ids:["owner","shop"]},{id:"two",material_ids:["owner","shop"],match_previous:true}]);
  doc.production_plan.voice_mode="native";
  doc.production_plan.subtitle_mode="off";
  const [previous, next] = doc.shots;
  previous.speech = [{ kind: "dialogue", text: "请坐。", start_time: 0 }];
  next.handoff = { sound_cue: "雨声", sound_lead_ms: 0 };
  const project=current=>storyboardVideoComposition({storyboard:doc,sourceNodeId:"board",nodes:[],current});
  const reaction=project(); assert.equal(reaction.clips[0].transitionToNext.reactionCut,true);
  previous.speech = [];
  next.handoff.sound_lead_ms = 300;
  const lead=project(reaction);assert.equal(lead.clips[0].transitionToNext.soundLeadMs,300);
  assert.equal(lead.clips[0].transitionToNext.carryRoomTone,true);
  const hard={type:"none",durationMs:0};
  lead.clips[0].transitionToNext=hard;assert.deepEqual(plain(project(lead).clips[0].transitionToNext),hard);
  for(const flag of ["match_action","continue_previous"]) {
    if(flag==="match_action") next.handoff.match_action=true; else next.continue_previous=true;
    assert.deepEqual(plain(project().clips[0].transitionToNext),{...hard,matchColor:true,carryRoomTone:true,matchAmbientLevel:true,...(flag==="continue_previous"?{seamlessContinuation:true}:{})});
    next.handoff.match_action=false;next.continue_previous=false;
  }
  const subtitled=project();subtitled.clips[1].subtitleTracks.push({id:"manual",source:"caption",text:"雨",startTime:0,endTime:1});
  assert.equal(project(subtitled).clips[0].transitionToNext.soundLeadMs,300);
  doc.production_plan.voice_mode="dialogue";assert.deepEqual(plain(project().clips[0].transitionToNext),{...hard,matchColor:true});
});

test("同场原声对白默认带反应切，保留下一镜的起音空间", () => {
  const doc = storyboard([
    { id: "one", material_ids: ["owner", "shop"] },
    { id: "two", material_ids: ["owner", "shop"], match_previous: true },
  ]);
  doc.production_plan.voice_mode = "native";
  const [previous, next] = doc.shots;
  const cut = () => storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes: [] }).clips[0].transitionToNext;
  const line = { kind: "dialogue", text: "好。", start_time: 0.4 };
  assert.equal(cut().reactionCut, undefined);
  previous.speech = [line];
  assert.equal(cut().reactionCut, true);
  next.speech = [line];
  assert.equal(cut().reactionCut, true);
  next.speech = [{ ...line, start_time: 0.399 }];
  assert.equal(cut().reactionCut, undefined);
  next.speech = [];
  next.handoff = { reaction_cut: true, sound_cue: "", sound_lead_ms: 0 };
  previous.speech = [];
  assert.equal(cut().reactionCut, undefined);
  previous.speech = [line];
  next.handoff = { sound_cue: "细雨", sound_lead_ms: 300 };
  assert.equal(cut().reactionCut, undefined);
  next.handoff.sound_lead_ms = 0;
  next.continuity_state.time_jump = "次日";
  assert.equal(cut().reactionCut, undefined);
});

test("短片和短剧按类型解码配音，旧短片保留显式对白", () => {
  const base = storyboard([{ material_ids: ["owner"], speech: [{ id: "line", kind: "dialogue", character_id: "owner", speaker_mode: "visible", text: "请进", start_time: 0, subtitle_enabled: false, subtitle_text: "" }] }]);
  const { storyboardConfirmationProductionPlan } = load(path.join(root, "space-storyboard.ts"));
  for (const [work_type, expected] of [["short", "native"], ["drama", "native"], ["promo", "narration"], ["short_video","narration"], ["reading","narration"], ["mashup","narration"], ["mv", "off"]]) {
    const decoded = parseStoryboardOutput({ ...base, work_type, production_plan: {} });
    assert.equal(decoded.work_type, work_type);
    assert.equal(decoded.production_plan.voice_mode, expected);
  }
  const saved = parseStoryboardOutput({ ...base, work_type: "short", production_plan: { voice_mode: "dialogue" } });
  assert.equal(storyboardConfirmationProductionPlan(saved).voice_mode, "dialogue");
});

test("分镜按配音方案派生本集配音且默认关闭字幕", () => {
  const doc = storyboard([{speech: [{id:"n",kind:"narration",text:"开场",start_time:0,subtitle_enabled:true,subtitle_text:"开场"}]}]);
  const spec = STORYBOARD_DERIVED_GROUP_SPECS.find(group => group.key === "speech");
  assert.ok(!STORYBOARD_DERIVED_GROUP_SPECS.some(group => group.key === "subtitles"));
  for(const mode of ["native", "off", "dialogue", "narration"]) {
    doc.production_plan.voice_mode=mode;
    assert.equal(spec.enabled(doc),mode === "dialogue" || mode === "narration");
    assert.equal(storyboardVideoComposition({storyboard:doc,sourceNodeId:"board",nodes:[]}).clips[0].subtitleTracks.length,0);
  }
});

test("中文原声使用大陆普通话，尊重角色方言与外语台词", () => {
  const doc = storyboard([{ id: "line", material_ids: ["owner", "shop"], speech: [{ id: "s", kind: "dialogue", character_id: "owner", speaker_mode: "visible", text: "你来了。", start_time: 0, subtitle_enabled: false, subtitle_text: "" }] }]);
  doc.production_plan.voice_mode = "native";
  const prompt = () => STORYBOARD_DERIVED_GROUP_SPECS.find(spec => spec.key === "shots").items(doc)[0].prompt;
  assert.match(prompt(), /中国大陆标准普通话/);
  doc.materials.find(material => material.id === "owner").voice = "粤语";
  assert.doesNotMatch(prompt(), /中国大陆标准普通话/);
  doc.materials.find(material => material.id === "owner").voice = "";
  doc.shots[0].speech[0].text = "Hello!";
  assert.doesNotMatch(prompt(), /中国大陆标准普通话/);
});

test("修表铺三镜用前镜视频，随身表只在入场后出现",()=>{
 const fixture=JSON.parse(readFileSync(new URL("./storyboard_watch_shop.json",import.meta.url),"utf8"));const doc=storyboard(fixture.shots,"final_video",fixture.materials.map(m=>({prompt:"",voice:"",reference_keys:[],...m})));
 const frames=shotImages(doc);assert.deepEqual(plain(frames.map(f=>f.id)),["start:s1","start:s3"]);assert.deepEqual(plain(frames[1].dependencyItems),[{type:"shot",id:"s2"}]);assert.ok(frames.every(f=>!f.referenceItems.some(r=>r.type==="prop")));
});

test("MV 关闭字幕时不注入 mv_lyrics 包装，手动覆盖与开启字幕仍保留", () => {
  const doc = storyboard([{ id: "s1", duration: 5 }]);
  doc.work_type = "mv";
  doc.production_plan.voice_mode = "off";
  doc.production_plan.subtitle_mode = "off";
  doc.packaging = { template: "mv_lyrics", props: { subtitles: [{ from: 0, to: 5, text: "错字" }] } };
  const clean = storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes: [] });
  assert.equal(clean.packaging?.template, "none");

  const manual = storyboardVideoComposition({
    storyboard: doc,
    sourceNodeId: "board",
    nodes: [],
    current: { ...clean, packaging: { template: "mv_lyrics", props: {} } },
  });
  assert.equal(manual.packaging?.template, "mv_lyrics");

  doc.production_plan.subtitle_mode = "auto";
  delete doc.packaging;
  const withLyrics = storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes: [] });
  assert.equal(withLyrics.packaging?.template, "mv_lyrics");
});

test("音频先行作品同场衔接开启色彩匹配与无缝续接，跨场景换场默认柔切，混剪保留硬切", () => {
  const materials = [
    { id: "hero", type: "character", name: "主角", prompt: "", voice: "", reference_keys: [] },
    { id: "room", type: "scene", name: "客厅", prompt: "", voice: "", reference_keys: [] },
    { id: "coast", type: "scene", name: "海滨", prompt: "", voice: "", reference_keys: [] },
  ];
  const doc = storyboard([
    { id: "s1", duration: 5, duration_sec: 5, material_ids: ["hero", "room"] },
    { id: "s2", duration: 5, duration_sec: 5, material_ids: ["hero", "room"], continue_previous: true },
    { id: "s3", duration: 5, duration_sec: 5, material_ids: ["hero", "coast"] },
  ], "final_video", materials);
  doc.work_type = "mv";
  doc.timeline_duration_ms = 15000;
  doc.production_plan.voice_mode = "off";
  doc.production_plan.subtitle_mode = "off";
  const mvComp = storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes: [] });
  assert.deepEqual(plain(mvComp.clips[0].transitionToNext), {
    type: "none",
    durationMs: 0,
    matchColor: true,
    seamlessContinuation: true,
  });
  assert.deepEqual(plain(mvComp.clips[1].transitionToNext), {
    type: "crossfade",
    durationMs: 350,
  });
  assert.equal(mvComp.clips[1].duration, 5.35);
  const netDuration = mvComp.clips.reduce((sum, clip, idx) =>
    sum + clip.duration - (idx < mvComp.clips.length - 1 && clip.transitionToNext.type !== "none" ? clip.transitionToNext.durationMs / 1000 : 0), 0);
  assert.equal(Math.round(netDuration * 1000), 15000);

  doc.work_type = "reading";
  const readingComp = storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes: [] });
  assert.deepEqual(plain(readingComp.clips[1].transitionToNext), {
    type: "crossfade",
    durationMs: 350,
  });

  for (const directType of ["short_video", "promo", "mashup"]) {
    doc.work_type = directType;
    const directComp = storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes: [] });
    assert.deepEqual(plain(directComp.clips[1].transitionToNext), {
      type: "none",
      durationMs: 0,
    });
  }
});

test("无配音短片合成默认保留原片环境音与无缝环境声过渡，MV 仍静音原片", () => {
  const doc = storyboard([
    { id: "s1", duration: 5, material_ids: ["owner", "shop"] },
    { id: "s2", duration: 5, material_ids: ["owner", "shop"], continue_previous: true },
  ], "final_video");
  doc.work_type = "short";
  doc.production_plan.voice_mode = "off";
  doc.production_plan.subtitle_mode = "off";
  const nodes = [
    { id: "v1", storyboardItem: { sourceNodeId: "board", itemType: "shot", itemId: "s1" }, resultRef: { asset_id: 101, version_id: 201 } },
    { id: "v2", storyboardItem: { sourceNodeId: "board", itemType: "shot", itemId: "s2" }, resultRef: { asset_id: 102, version_id: 202 } },
  ];
  const shortComp = storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes });
  assert.ok(shortComp.clips.every((clip) => clip.originalVolume === 1));
  assert.equal(shortComp.clips[0].transitionToNext.seamlessContinuation, true);
  assert.equal(shortComp.clips[0].transitionToNext.carryRoomTone, true);
  assert.equal(shortComp.clips[0].transitionToNext.matchAmbientLevel, true);

  doc.work_type = "mv";
  const mvComp = storyboardVideoComposition({ storyboard: doc, sourceNodeId: "board", nodes });
  assert.ok(mvComp.clips.every((clip) => clip.originalVolume === 0));
});

test("导演词原样进入首帧与视频节点", () => {
  const doc = storyboard([{ id: "first", material_ids: ["owner", "shop"], image_prompt: "窗边逆光", video_prompt: "转身望向门口", shot_image_mode: "first_frame" }]);
  assert.equal(doc.shots[0].start_framing, "窗边逆光");
  assert.equal(shotImages(doc)[0].prompt, "窗边逆光");
  assert.equal(STORYBOARD_DERIVED_GROUP_SPECS.find(spec => spec.key === "shots").items(doc)[0].prompt, "转身望向门口");
});

test("opening references exclude later entrances, including on return to a camera", () => {
  const materials = [
    { id: "room", type: "scene" }, { id: "visitor", type: "character" },
    { id: "host", type: "character" }, { id: "gift", type: "prop" },
  ];
  const first = { id: "a", camera_setup_id: "cam1", material_ids: ["room", "visitor", "host", "gift"], entering_material_ids: ["host", "gift"] };
  const next = { ...first, id: "b", camera_setup_id: "cam2", material_ids: ["room", "visitor"] };
  const back = { ...first, id: "c", match_previous: true };
  const opening = (shots) => storyboardFrameReferencePlan(shots, shots.length - 1, "start", materials);
  assert.deepEqual([...opening([first]).materialIDs], ["room", "visitor"]);
  assert.equal(opening([first, next, back]).anchorID, "a");
  assert.deepEqual([...opening([first, next, back]).materialIDs], ["room", "visitor"]);
  const confirmed = { ...back, frame_plan: { start_material_ids: ["room", "visitor"], camera_anchor_shot_id: "a" } };
  assert.deepEqual([...opening([first, next, confirmed]).materialIDs], ["room", "visitor"]);
  assert.deepEqual([...storyboardFrameReferencePlan([first], 0, "end", materials).materialIDs], ["host", "gift"]);
});
