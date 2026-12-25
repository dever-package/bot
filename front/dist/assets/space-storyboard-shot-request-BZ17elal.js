import { s as w } from "./asset-upload-progress-DhzCB_GE.js";
import { s as E, p as j, n as y, r as I, g as u, h as D } from "./asset-preview-Xg__JkW4.js";
import { f as R, c as q, s as h, a as O } from "./space-api-MdETvCR4.js";
const C = [
  "description",
  "spatial_layout",
  "start_framing",
  "end_framing",
  "camera_instruction",
  "video_prompt"
];
function F(e, t, s, r) {
  const o = { ...e.reference_contents || {} };
  return delete o[t], {
    [t]: s,
    ...t === "start_framing" && e.image_prompt !== void 0 ? { image_prompt: s } : {},
    reference_contents: o
  };
}
function K(e, t, s) {
  const r = s.trim(), o = { ...e.prompt_overrides };
  return r && r !== E(e, t) ? o[t] = r : delete o[t], { ...e, prompt_overrides: Object.keys(o).length ? o : void 0 };
}
function V(e) {
  return {
    ...e,
    material_ids: [...e.material_ids],
    continuity_state: { ...e.continuity_state },
    speech: e.speech.map((t) => ({ ...t })),
    captions: e.captions.map((t) => ({ ...t })),
    reference_contents: { ...e.reference_contents || {} }
  };
}
function N(e, t) {
  const s = { ...t.reference_contents };
  for (const r of C)
    e[r] === t[r] && e.reference_contents?.[r] && (s[r] = e.reference_contents[r]);
  return { ...t, prompt_overrides: e.prompt_overrides, reference_contents: s };
}
await window.DeverFront?.ensureCompat?.(["@/lib/request"]);
const _ = window.DeverFront?.sdk?.getCompatModule("@/lib/request");
if (!_ || Object.keys(_).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/lib/request");
const l = _.joinSiteApi, b = _.request;
async function k(e, t, s) {
  const r = w(await b(l("project/preview_storyboard_video_prompt"), "post", {
    project_id: e.projectId,
    asset_id: e.assetId,
    version_id: e.versionId,
    shot_id: t,
    power_id: s?.power?.id,
    power_key: s?.power?.key,
    source_target_id: s?.composerDraft?.selectedTargetId,
    params: s?.composerDraft?.paramValues,
    storyboard_prompt_override: s?.composerDraft?.storyboardPromptOverride
  }), "读取制作提示词失败");
  if (typeof r.prompt != "string" || !r.prompt) throw new Error("没有返回制作提示词");
  return r.prompt;
}
async function A(e) {
  const t = e.shotId ? e.storyboard.shots.findIndex((a) => a.id === e.shotId) : e.storyboard.shots.length;
  if (t < 0)
    throw new Error("目标镜头不存在");
  const s = async (a = 0) => w(await b(
    l("project/generate_storyboard_shot"),
    "post",
    {
      project_id: e.projectId,
      run_id: a,
      asset_id: e.assetId,
      version_id: e.versionId,
      flow_id: e.flowId,
      canvas_id: e.canvasId,
      asset_cate_id: e.assetCateId,
      request_id: e.requestId,
      node_key: e.nodeKey,
      node_name: e.nodeName,
      power_id: e.powerId,
      power_key: e.powerKey,
      source_target_id: e.sourceTargetId,
      params: e.params,
      storyboard: e.storyboard,
      shot_id: e.shotId,
      instruction: e.instruction
    }
  ), "生成镜头失败");
  let r = await s();
  if (r.status === "running" || r.status === "pending") {
    const a = Number(r.run_id), i = String(r.request_id || "");
    if (!a || !i) throw new Error("镜头生成任务没有返回运行编号");
    for (; ; ) {
      const d = await O({ projectId: e.projectId, runId: a, requestId: i }), n = u(d) && u(d.run) ? d.run : null;
      if (!n) throw new Error("找不到镜头生成任务");
      if (n.status !== "running" && n.status !== "pending") break;
      await new Promise((c) => window.setTimeout(c, 2500));
    }
    r = await s(a);
  }
  const o = D(r, t);
  if (!o || (e.shotId ? o.shot.id !== e.shotId : e.storyboard.shots.some((a) => a.id === o.shot.id)))
    throw new Error("生成镜头结果格式无效");
  return o;
}
async function v(e) {
  const { projectId: t, canvasId: s, node: r, asset: o, storyboard: a, shotId: i, instruction: d } = e, n = o.version;
  if (!n?.id || n.id !== o.version_id)
    throw new Error("当前分镜尚未保存，不能生成镜头");
  const c = await A({
    projectId: t,
    canvasId: s,
    assetId: o.id,
    versionId: n.id,
    flowId: Number(r.flow?.id || o.flow_id || 0),
    assetCateId: Number(r.assetCateId || o.asset_cate_id || 0),
    requestId: "storyboard-shot-" + crypto.randomUUID(),
    nodeKey: r.id,
    nodeName: r.title,
    powerId: Number(r.power?.id || 0),
    powerKey: String(r.power?.key || "").trim(),
    sourceTargetId: Number(r.composerDraft?.selectedTargetId || 0),
    params: r.composerDraft?.paramValues || {},
    storyboard: a,
    shotId: i,
    instruction: d
  }), m = a.shots.find((p) => p.id === i), f = m ? N(m, c.shot) : c.shot, S = m ? a.shots.map((p) => p.id === i ? f : p) : [...a.shots, f], g = { ...a, materials: c.materials, shots: S };
  return h({
    projectId: t,
    assetId: o.id,
    versionId: n.id,
    expectedUpdatedAt: n.updated_at || n.created_at || "",
    content: y(I(a, g))
  });
}
async function P(e) {
  const { node: t, projectId: s, canvasId: r, edit: o } = e, a = t.resultRef?.asset_id || t.asset?.id, i = t.resultRef?.version_id || t.asset?.version_id;
  if (!a || !i) throw new Error("当前分镜尚未保存");
  const { asset: d } = await R({ projectId: s, assetId: a, currentOnly: !0 });
  if (d.version_id !== i) throw new Error("分镜版本已更新，请刷新画布后再试");
  if (o.mode === "revision")
    return q({
      projectId: s,
      assetId: a,
      versionId: i,
      nodeKey: t.id,
      expectedCurrentVersionId: d.version_id,
      requestId: "storyboard-revision-" + crypto.randomUUID()
    });
  const n = j(d.version?.content);
  if (!n) throw new Error("未找到已保存的分镜脚本");
  if (o.mode === "save") {
    if (JSON.stringify(n) !== JSON.stringify(o.previous))
      throw new Error("分镜已有新改动，请刷新后重新微调");
    return h({
      projectId: s,
      assetId: a,
      versionId: i,
      expectedUpdatedAt: d.version?.updated_at || d.version?.created_at || "",
      content: y(I(n, o.storyboard))
    });
  }
  return v({ projectId: s, canvasId: r, node: t, asset: d, storyboard: n, shotId: o.shotId, instruction: o.instruction });
}
const M = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  editCanvasStoryboardScript: P,
  editSpaceStoryboardShot: v,
  fetchStoryboardVideoPrompt: k
}, Symbol.toStringTag, { value: "Module" }));
export {
  C as S,
  M as a,
  V as c,
  k as f,
  F as s,
  K as w
};
