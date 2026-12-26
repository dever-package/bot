import { i as dt, b as ft, c as pt, n as I } from "./space-storyboard-material-BTkf6E2U.js";
import { w as mt, x as z } from "./react-Dn6t2o0C.js";
import { bl as q, aK as B, bm as G, bn as _t, bo as lt, bp as A, bq as gt, br as yt, C as ht, bs as St, bt as U, aS as It, aO as K, bu as bt, w as Y } from "./asset-preview-j73Kpvzx.js";
function H(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return;
  const e = t, n = S(e.started_at ?? e.startedAt);
  if (n == null)
    return;
  const r = S(e.finished_at ?? e.finishedAt);
  return {
    startedAt: n,
    ...r != null && r >= n ? { finishedAt: r } : {}
  };
}
function kt(t) {
  const e = Number(t);
  return Number.isFinite(e) && e > 0 ? Math.round(e) : void 0;
}
function ue({
  nodeRunTiming: t,
  runCreatedAt: e,
  currentStartedAt: n,
  now: r = Date.now()
}) {
  return S(t?.startedAt) ?? S(e) ?? S(n) ?? r;
}
function k(t) {
  const e = Math.max(0, Math.floor(t / 1e3)), n = e % 60, r = Math.floor(e / 60), i = r % 60, o = Math.floor(r / 60);
  return o > 0 ? `${o}:${R(i)}:${R(n)}` : `${R(r)}:${R(n)}`;
}
function de(t, e, n) {
  const r = k(t);
  if (!e)
    return {
      elapsed: `用时 ${r}`,
      estimate: "",
      tooltip: `本次运行总耗时 ${r}`
    };
  const i = kt(n);
  if (!i)
    return {
      elapsed: `已用 ${r}`,
      estimate: "剩余估算中",
      tooltip: `已运行 ${r}，暂无历史平均用时，无法估算剩余时间`
    };
  const o = t >= i ? `已超预计 ${k(t - i)}` : `剩余约 ${k(i - t)}`;
  return {
    elapsed: `已用 ${r}`,
    estimate: o,
    tooltip: `已运行 ${r}，历史平均约 ${k(i)}，${o}`
  };
}
function S(t) {
  if (typeof t == "number" && Number.isFinite(t) && t > 0)
    return t < 1e12 ? t * 1e3 : t;
  if (typeof t != "string" || !t.trim())
    return;
  const e = Date.parse(t);
  return Number.isFinite(e) ? e : void 0;
}
function R(t) {
  return String(t).padStart(2, "0");
}
function fe(t) {
  const e = Number(t.execution_id || 0);
  if (e > 0)
    return `execution:${e}`;
  const n = Number(t.run_id || 0);
  return n > 0 ? `run:${n}` : `request:${String(t.request_id || "")}`;
}
function pe(t) {
  const e = String(t.status || "").trim();
  return e ? dt(e) || ft(e) : !1;
}
function me(t) {
  if (!t)
    return "";
  const e = String(
    t.status || t.result?.status || ""
  ).trim();
  return e ? I(e) : "";
}
function Rt(t) {
  const e = String(t || "").trim();
  return !!e && pt(e);
}
function _e(t, e) {
  const n = t.target_node_ids || [];
  if (!Rt(t.status) || n.length === 0)
    return !1;
  const r = Number(t.canvas_id || 0), i = Number(t.asset_cate_id || 0), o = r ? [e[String(r)]].filter(Boolean) : Object.values(e).filter(
    (s) => !i || s.assetCateId === i
  );
  return o.length > 0 && o.every((s) => {
    const c = new Set(s.nodes.map((a) => a.id));
    return n.every((a) => !c.has(a));
  });
}
function le(t, e = {}) {
  const n = /* @__PURE__ */ new Set(), r = Number(e.canvasId || 0);
  for (const i of t) {
    if (i.execution_scope !== "storyboard_short_film") continue;
    const o = Number(i.canvas_id || 0);
    if (r > 0 && o > 0 && o !== r)
      continue;
    const s = String(i.start_node_id || "").trim();
    if (!(e.sourceNodeIds && (!s || !e.sourceNodeIds.has(s))))
      for (const c of i.node_results || []) {
        if (c.function_key !== "produce_short_film") continue;
        const a = Number(c.child_run_id || 0);
        a > 0 && n.add(a);
      }
  }
  return [...n];
}
function ge(t) {
  const e = t?.output && typeof t.output == "object" ? t.output : {}, n = t?.run && typeof t.run == "object" ? t.run : {};
  return {
    execution_id: Number(t?.execution_id || 0),
    canvas_id: Number(t?.canvas_id || 0),
    run_id: Number(t?.run_id || n.id || 0),
    request_id: String(t?.request_id || n.request_id || ""),
    asset_cate_id: Number(t?.asset_cate_id || 0),
    start_node_id: String(t?.start_node_id || ""),
    target_node_ids: Array.isArray(t?.target_node_ids) ? t.target_node_ids.filter(
      (r) => typeof r == "string" && !!r.trim()
    ) : [],
    execution_scope: String(
      t?.execution_scope || e.execution_scope || ""
    ),
    flow_run_id: Number(t?.flow_run_id || n.flow_run_id || 0),
    release_id: Number(t?.release_id || n.release_id || 0),
    status: I(t?.status || n.status),
    error: _(t?.error || n.error),
    executed: Number(t?.executed || t?.output?.executed || 0),
    total: Number(t?.total || t?.output?.total || 0),
    single_node: !!t?.single_node,
    created_at: String(t?.created_at || ""),
    updated_at: String(t?.updated_at || ""),
    title: String(t?.title || ""),
    output: t?.output || n.output,
    approvals: Array.isArray(t?.approvals) ? t.approvals : Array.isArray(t?.data?.approvals) ? t.data.approvals : [],
    interactions: Array.isArray(t?.interactions) ? t.interactions : Array.isArray(t?.data?.interactions) ? t.data.interactions : [],
    node_results: W(
      t?.node_results || e.node_results
    ),
    pending_node: E(
      t?.pending_node || e.pending_node
    ),
    execution_plan: At(t?.execution_plan),
    node_runs: Array.isArray(t?.node_runs) ? t.node_runs.map(vt).filter((r) => !!r) : []
  };
}
function E(t) {
  if (!t || typeof t != "object")
    return null;
  const e = String(t.node_key || "");
  return e ? {
    node_key: e,
    execution_id: Number(t.execution_id || 0),
    node_type: String(t.node_type || ""),
    function_key: String(t.function_key || ""),
    node_run_id: Number(t.node_run_id || 0),
    run_id: Number(t.run_id || 0),
    request_id: String(t.request_id || ""),
    flow_run_id: Number(t.flow_run_id || 0),
    release_id: Number(t.release_id || 0),
    child_run_id: Number(t.child_run_id || 0),
    child_request_id: String(t.child_request_id || ""),
    asset_id: Number(t.asset_id || 0),
    version_id: Number(t.version_id || 0),
    status: I(t.status || t.result?.status),
    error: _(t.error),
    output: t.output,
    asset: t.asset,
    version: t.version,
    result: t.result,
    approval: t.approval,
    interaction: t.interaction,
    persists_result: !!t.persists_result,
    agent_run_id: Number(t.agent_run_id || 0),
    runTiming: H(t.run_timing)
  } : null;
}
function W(t) {
  return Array.isArray(t) ? t.map(E).filter((e) => !!e) : [];
}
function ye(t, e = "") {
  if (!t || typeof t != "object")
    return null;
  const n = String(e || "").trim(), r = W(t.node_results), i = n ? r.find((o) => o.node_key === n) : r[0];
  return i || E(
    n && !String(t.node_key || "").trim() ? { ...t, node_key: n } : t
  );
}
function X(t) {
  return t ? Z(
    t.error,
    t.result?.error,
    t.output?.error
  ) : "";
}
function Nt(t) {
  if (!t)
    return "";
  const e = [...t.node_results || []].reverse().find((n) => I(
    n.status || n.result?.status
  ) === "fail");
  return Z(
    X(e),
    t.output?.error,
    t.error
  );
}
function he(t, e = "节点运行失败") {
  return J(
    X(t),
    e
  );
}
function Se(t, e = "画布运行失败") {
  return J(Nt(t), e);
}
function J(t, e = "运行失败") {
  const n = _(t);
  return n ? n.includes("InputImageSensitiveContentDetected") || n.includes("PrivacyInformation") ? "参考图片可能包含真人或隐私信息，请更换参考图后重试。" : n.includes("资产当前版本已变化") ? "引用的资产版本已变化，请刷新画布后重试。" : n.length > 500 ? `${n.slice(0, 497)}...` : n : e;
}
function wt(...t) {
  for (const e of t) {
    const n = _(e);
    if (n)
      return n;
  }
  return "";
}
const Q = /* @__PURE__ */ new Set([
  "画布运行失败",
  "节点运行失败",
  "节点执行失败",
  "运行失败",
  "执行出错"
]);
function Ie(t) {
  return Q.has(_(t));
}
function be(t) {
  const e = _(t);
  return e.includes("运行已取消") || e.includes("运行已停止");
}
function Z(...t) {
  let e = "";
  for (const n of t) {
    const r = _(n);
    if (r && (e ||= r, !Q.has(r)))
      return r;
  }
  return e;
}
function _(t) {
  if (typeof t == "string")
    return t.trim();
  if (t instanceof Error)
    return t.message.trim();
  if (!t || typeof t != "object" || Array.isArray(t))
    return "";
  const e = t, n = wt(e.error, e.message, e.msg);
  if (n)
    return n;
  const r = _(e.code), i = _(e.detail);
  return [r, i].filter(Boolean).join(": ");
}
function At(t) {
  if (!t || typeof t != "object")
    return null;
  const e = Array.isArray(t.nodes) ? t.nodes.map(Ct).filter((r) => !!r) : [], n = Array.isArray(t.edges) ? t.edges.map(xt).filter((r) => !!r) : [];
  return {
    nodes: e,
    edges: n,
    incoming: j(t.incoming),
    outgoing: j(t.outgoing),
    order: Array.isArray(t.order) ? t.order.map((r) => String(r || "")).filter(Boolean) : e.map((r) => r.id)
  };
}
function Ct(t) {
  const e = String(t?.id || "");
  return e ? {
    id: e,
    type: String(t?.type || ""),
    title: String(t?.title || ""),
    kind: String(t?.kind || ""),
    output_type: String(t?.output_type || ""),
    group_id: String(t?.group_id || ""),
    function_key: String(t?.function_key || ""),
    asset_cate_id: Number(t?.asset_cate_id || 0),
    persists_result: !!t?.persists_result,
    stops_flow: !!t?.stops_flow
  } : null;
}
function xt(t) {
  const e = String(t?.source || ""), n = String(t?.target || "");
  return !e || !n ? null : {
    id: String(t?.id || `${e}-${n}`),
    source: e,
    target: n
  };
}
function j(t) {
  const e = /* @__PURE__ */ new Map();
  if (!t || typeof t != "object" || Array.isArray(t))
    return e;
  for (const [n, r] of Object.entries(t)) {
    const i = Array.isArray(r) ? r.map((o) => String(o || "")).filter(Boolean) : [];
    e.set(String(n), i);
  }
  return e;
}
function vt(t) {
  const e = String(t?.node_key || ""), n = Number(t?.node_run_id || 0);
  return !e || n <= 0 ? null : {
    node_run_id: n,
    node_id: Number(t?.node_id || 0),
    node_key: e,
    node_type: String(t?.node_type || ""),
    status: I(t?.status),
    persists_result: !!t?.persists_result,
    runTiming: H(t?.run_timing)
  };
}
const N = "primary_text", Tt = /* @__PURE__ */ new Set([
  "prompt",
  "input",
  "textarea",
  "text",
  "string"
]), Bt = /* @__PURE__ */ new Set([
  "text",
  "llm",
  "rich",
  "richtext",
  "document"
]), y = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Pt(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t) {
    const i = String(r.key || "").trim(), o = String(r.type || "").trim().toLowerCase(), s = String(r.value_type || "string").trim().toLowerCase();
    !i || y.has(i) || e.has(i) || !Tt.has(o) || s === "number" || (e.add(i), n.push(i === r.key ? r : { ...r, key: i }));
  }
  return n;
}
function Et(t, e, n) {
  const r = n.trim(), i = g(e?.paramBindings);
  return Pt(t).filter(
    (o) => nt(i, o.key, r)
  );
}
function ke(t, e, n) {
  return nt(
    g(t?.paramBindings),
    e,
    n
  );
}
function Mt(t) {
  if (t.length !== 1)
    return;
  const e = t[0], n = String(e.key || "").trim();
  return n && !y.has(n) ? n : void 0;
}
function Ot(t) {
  const e = Mt(t);
  return e ? { kind: "automatic", targetParamKey: e } : t.length > 1 ? { kind: "choose", params: t } : { kind: "unavailable" };
}
function Re(t, e, n = !1) {
  const r = (e?.length || 0) + (n ? 1 : 0);
  if (t) {
    let i = r;
    (t.purpose === "storyboard_lyrics" && n || t.purpose !== "storyboard_lyrics" && t.targetParamKey && e?.some((s) => s.key === t.targetParamKey)) && (i -= 1);
    const o = !!(e && i > 0);
    return {
      label: t.label,
      interactive: o,
      showChevron: o,
      invalid: !1
    };
  }
  return e && r === 0 ? {
    label: "无效连接",
    interactive: !1,
    showChevron: !1,
    invalid: !0
  } : {
    label: "待绑定",
    interactive: !0,
    showChevron: !!(e && r > 1),
    invalid: !1
  };
}
function Ne(t, e, n) {
  const r = g(e?.paramBindings), i = new Set(
    Object.values(r || {}).map((a) => a.sourceNodeId)
  ), o = [
    ...new Set(t.map((a) => a.trim()).filter(Boolean))
  ].filter((a) => !i.has(a));
  if (o.length !== 1)
    return;
  const s = o[0], c = Ot(
    Et(n, e, s)
  );
  return c.kind === "automatic" ? { sourceNodeId: s, targetParamKey: c.targetParamKey } : void 0;
}
function $t(t) {
  return P(t.type) === "prompt" || P(t.key) === "prompt" ? "提示词" : String(t.name || "").trim() || "文本参数";
}
function we(t) {
  return !t || t.outputType === "setting" || t.outputType === "storyboard" ? !1 : t.type === "agent" ? !0 : t.type === "power" ? !mt(t.power, t.kind, t.outputType) && v(t.power?.kind, t.kind, t.outputType) : t.type === "asset" ? v(t.asset?.kind, t.kind, t.outputType) : v(t.kind, t.outputType);
}
function Ae(t) {
  return !!(t?.type === "power" && t.composerDraft?.storyboardWorkType === "mv" && z(t.power, t.kind, t.outputType));
}
function g(t) {
  const e = F(t), n = [];
  for (const [r, i] of Object.entries(e)) {
    const o = r.trim(), s = F(i), c = String(
      s.sourceNodeId ?? s.source_node_id ?? ""
    ).trim(), a = String(
      s.sourceOutput ?? s.source_output ?? N
    ).trim().toLowerCase();
    !o || y.has(o) || !c || a !== N || n.push([
      o,
      {
        sourceNodeId: c,
        sourceOutput: N
      }
    ]);
  }
  return n.length > 0 ? Object.fromEntries(n) : void 0;
}
function Ce(t) {
  const e = g(t);
  if (e)
    return Object.fromEntries(
      Object.entries(e).map(([n, r]) => [
        n,
        {
          source_node_id: r.sourceNodeId,
          source_output: r.sourceOutput
        }
      ])
    );
}
function Dt(t, e, n) {
  const r = e.trim(), i = n.trim();
  return !r || y.has(r) || !i ? t : {
    ...t,
    paramBindings: {
      ...g(t.paramBindings) || {},
      [r]: {
        sourceNodeId: i,
        sourceOutput: N
      }
    }
  };
}
function xe(t, e, n) {
  const r = e.trim();
  if (!r)
    return t;
  const i = n.trim();
  return !i || y.has(i) ? t : Dt(
    et(t, r),
    i,
    r
  );
}
function Kt(t, e, n = []) {
  const r = e.trim(), i = g(t?.paramBindings);
  if (!r || !i)
    return;
  const o = Object.entries(i).filter(([, a]) => a.sourceNodeId === r).map(([a]) => a).sort();
  if (o.length === 0)
    return;
  const s = new Map(
    n.map((a) => [a.key.trim(), $t(a)])
  ), c = o.map(
    (a) => s.get(a) || "文本参数"
  );
  return {
    targetParamKeys: o,
    targetParamKey: o.length === 1 ? o[0] : void 0,
    label: c.length === 1 ? c[0] : `${c[0]} +${c.length - 1}`
  };
}
function ve(t, e, n = []) {
  const r = e.trim();
  if (r && String(t?.storyboardLyricsSourceNodeId || "").trim() === r)
    return {
      purpose: "storyboard_lyrics",
      targetParamKeys: [],
      label: "歌词"
    };
  const i = Kt(t, r, n);
  return i ? { ...i, purpose: "param" } : void 0;
}
function Te(t, e) {
  const n = e.trim();
  if (!n)
    return t;
  const r = tt(t, n);
  return r.storyboardLyricsSourceNodeId === n ? r : { ...r, storyboardLyricsSourceNodeId: n };
}
function tt(t, e) {
  const n = e.trim(), r = g(t.paramBindings);
  if (!n || !r)
    return t;
  const i = Object.fromEntries(
    Object.entries(r).filter(
      ([, o]) => o.sourceNodeId !== n
    )
  );
  return Object.keys(i).length === Object.keys(r).length ? t : jt(t, i);
}
function et(t, e) {
  const n = e.trim();
  if (!n)
    return t;
  const r = tt(t, n);
  if (String(r.storyboardLyricsSourceNodeId || "").trim() !== n)
    return r;
  const { storyboardLyricsSourceNodeId: i, ...o } = r;
  return o;
}
function Be(t, e) {
  if (e.size === 0)
    return t;
  let n = !1;
  const r = t.map((i) => {
    let o = i.composerDraft;
    if (!o?.paramBindings && !o?.storyboardLyricsSourceNodeId)
      return i;
    for (const s of e)
      o = et(o, s);
    return o === i.composerDraft ? i : (n = !0, { ...i, composerDraft: o });
  });
  return n ? r : t;
}
function P(t) {
  return String(t || "").trim().toLowerCase();
}
function v(...t) {
  const e = t.map(P).find(Boolean) || "";
  return Bt.has(e);
}
function jt(t, e) {
  const { paramBindings: n, ...r } = t;
  return Object.keys(e).length > 0 ? { ...r, paramBindings: e } : r;
}
function nt(t, e, n) {
  const r = e.trim(), i = n.trim();
  if (!r || y.has(r) || !i)
    return !1;
  const o = t?.[r];
  return !o || o.sourceNodeId === i;
}
function F(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
const rt = [
  {
    key: "start",
    label: "开始",
    description: "启动连接的创作节点，直到保存或展示。",
    runsInBackend: !1,
    persistsResult: !1,
    showsResult: !1,
    stopsExecution: !1
  },
  {
    key: "import",
    label: "引用",
    description: "选择资产并引用到当前节点。",
    runsInBackend: !1,
    persistsResult: !1,
    showsResult: !0,
    stopsExecution: !1
  },
  {
    key: "save",
    label: "保存",
    description: "将上游结果保存为当前资产类型的资产。",
    runsInBackend: !0,
    persistsResult: !0,
    showsResult: !0,
    stopsExecution: !0
  },
  {
    key: "display",
    label: "展示",
    description: "展示上游节点的结果。",
    runsInBackend: !0,
    persistsResult: !1,
    showsResult: !0,
    stopsExecution: !0
  }
], Ft = new Map(
  rt.map((t) => [t.key, t])
), Pe = rt.map(({ key: t, label: e, description: n }) => ({
  key: t,
  label: e,
  description: n
}));
function it(t) {
  return Ft.get(
    String(t || "").trim()
  );
}
function Ee(t, e = "") {
  const n = Vt(t), r = h(n.key), i = it(
    r || Lt(e)
  );
  if (!i)
    return r ? {
      key: r,
      label: h(n.label),
      description: h(n.description)
    } : void 0;
  const o = h(n.label), s = h(n.description);
  return {
    key: i.key,
    label: i.key === "import" && o === "导入" ? i.label : o || i.label,
    description: i.key === "import" && s === "导入资产并连接到当前节点。" ? i.description : s || i.description
  };
}
function Me(t, e) {
  if (t.type !== "function")
    return !1;
  const n = it(t.functionOption?.key);
  return !!(n && (!e || n.key === e));
}
function Lt(t) {
  const e = t.trim();
  return e === "开始" ? "start" : e === "导入" || e === "引用" ? "import" : e === "展示" ? "display" : e.includes("保存") ? "save" : "";
}
function Vt(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function h(t) {
  return typeof t == "string" ? t.trim() : "";
}
function ot(t, e) {
  return `${t}:${e}`;
}
const zt = [
  "characters",
  "scenes",
  "props"
], Oe = [
  T("characters", "角色组", "character", 0),
  T("scenes", "场景组", "scene", 1),
  T("props", "道具组", "prop", 2),
  {
    key: "shot_images",
    title: "镜头参考图组",
    itemType: "shot_image",
    powerKind: "image",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: zt,
    layoutIndex: 0,
    enabled: q,
    items: Yt
  },
  {
    key: "shots",
    title: "镜头视频组",
    itemType: "shot",
    powerKind: "video",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: ["shot_images"],
    layoutIndex: 1,
    enabled: (t) => G(t) || t.production_plan.output_target === "shot_images" && t.shots.some((e) => e.match_previous || e.continue_previous && e.shot_image_mode === "first_last"),
    items: Ut
  },
  {
    key: "speech",
    title: "配音组",
    itemType: "speech",
    powerKind: "audio",
    outputType: "speech",
    direction: "downstream",
    layoutIndex: 2,
    enabled: B,
    items: Ht
  }
];
function qt(t) {
  return t?.continue_previous || t?.match_previous && t.handoff?.match_action;
}
function Gt(t, e) {
  const n = t.production_plan.voice_mode === "narration" && t.shots.some((o) => o.speech.some((s) => Object.keys(s.speech_settings || {}).length));
  if (t.work_type === "reading" || n || Object.keys(e.speech_settings || {}).length)
    return "master:line:" + e.id;
  if (e.kind === "narration" || t.production_plan.voice_mode === "narration")
    return "master:narration";
  const r = (e.character_id || "").trim();
  return r ? `master:char:${r}` : `master:offscreen:${(e.offscreen_speaker || "").trim() || e.id}`;
}
function Ut(t) {
  const e = gt(t), n = t.shots.map((i, o) => {
    const s = yt(i), { start: c, end: a } = ht(t.shots, o, t.chapter_boundary?.connection === "continue"), d = c && c.shotId !== i.id ? c.shotId : void 0, u = i.frame_plan?.mode === "first_last" ? "first_last" : i.shot_image_mode, f = c && !d ? [c] : [];
    u === "first_last" && f.push(a);
    const l = d ? [{ type: "shot", id: d }] : [], p = f.map(
      (m) => M(m.shotId, m.role)
    );
    return {
      type: "shot",
      visualContext: O(t, A(t, i)),
      id: i.id,
      title: "镜头 " + (i.order || o + 1),
      prompt: te(t, i, o),
      dependencyItems: l,
      referenceItems: p,
      externalReferences: re(t, i),
      paramValues: {
        aspectRatio: t.aspect_ratio,
        duration: s
      },
      shotId: i.id,
      shotImageMode: u,
      sharedStartShotId: d,
      shotDuration: s,
      requiredDurationValues: e,
      continuityAnchor: i.continuity_anchor
    };
  });
  if (t.production_plan.output_target !== "shot_images") return n;
  const r = /* @__PURE__ */ new Set();
  for (let i = t.shots.length - 1; i > 0; i--) {
    const o = t.shots[i];
    (o.match_previous || o.continue_previous && (o.shot_image_mode === "first_last" || r.has(o.id))) && r.add(t.shots[i - 1].id);
  }
  return n.filter((i) => r.has(i.id));
}
function M(t, e) {
  return { type: "shot_image", id: It(t, e) };
}
function Yt(t, e) {
  return t.shots.flatMap((n, r) => {
    const i = r === 0 && t.chapter_boundary?.connection === "continue", o = n.frame_plan?.connection ?? (n.continue_previous ? "continue" : n.match_previous ? "cut" : "new"), s = n.frame_plan?.previous_id || t.shots[r - 1]?.id, c = [];
    return o !== "continue" && !i && c.push("start"), (n.shot_image_mode === "first_last" || e?.requiredEndShotIds?.has(n.id)) && c.push("end"), c.map((a) => {
      const d = a === "end" ? "last_frame" : "first_frame", u = Jt(t, n, r, a, i), f = o === "cut" && a === "start" && u.cameraAnchorShotId || void 0;
      return {
        ...M(n.id, a),
        visualContext: O(t, A(t, n)),
        title: "镜头 " + (n.order || r + 1) + " " + lt[d],
        prompt: Zt(n, a, t.shots[r + 1]?.continue_previous === !0),
        dependencyItems: [
          ...u.dependencyItems,
          ...s && (o === "cut" && a === "start" || o === "continue" && a === "end") ? [{ type: "shot", id: s }] : []
        ],
        referenceItems: u.referenceItems,
        externalReferences: u.externalReferences,
        ...s && (o === "cut" && a === "start" || o === "continue" && a === "end") ? { sharedStartShotId: s } : {},
        ...f ? { cameraAnchorShotId: f } : {},
        paramValues: { aspectRatio: t.aspect_ratio },
        shotId: n.id,
        shotImageMode: d,
        frameRole: a,
        frameMediaItems: _t(d)
      };
    });
  });
}
function T(t, e, n, r) {
  return {
    key: t,
    title: e,
    itemType: n,
    powerKind: "image",
    outputType: "general",
    direction: "upstream",
    layoutIndex: r,
    enabled: (i, o) => q(i) && i.materials.some(L(n, o)),
    items: (i, o) => i.materials.filter(L(n, o)).map((s) => {
      const c = ee(
        i,
        s
      );
      return {
        type: n,
        id: s.id,
        title: s.name,
        prompt: Wt(s),
        visualContext: O(i, [s]),
        externalReferences: c
      };
    })
  };
}
function L(t, e) {
  return (n) => n.type === t && !e?.settingItemKeys?.has(
    ot(n.type, n.id)
  );
}
function Ht(t) {
  const e = /* @__PURE__ */ new Map(), n = [], r = t.narrator_voice.trim(), i = t.production_plan.voice_mode;
  for (const o of t.shots)
    for (const s of o.speech) {
      const c = s.text.trim();
      if (!c) continue;
      const a = Gt(t, s), d = s.kind === "narration" || i === "narration";
      let u = e.get(a);
      if (!u) {
        let f = "旁白配音母带", l = r, p, m;
        d || (p = (s.character_id || "").trim() || void 0, m = p ? t.materials.find(
          (D) => D.type === "character" && D.id === p
        ) : void 0, f = `${m?.name || s.offscreen_speaker || "角色"} 配音母带`, l = (m?.voice || "").trim() || r);
        const b = { ...t.speech_settings, ...m?.speech_settings, ...s.speech_settings }, C = t.work_type === "reading" ? "平稳阅读" : t.work_type === "drama" || t.work_type === "short" ? "情绪参考" : "自然口语", x = b.style || C;
        a.startsWith("master:line:") && (f += " · " + s.id), u = {
          id: a,
          instructions: [x, b.instructions?.trim()].filter(Boolean).join(`
`),
          rate: b.rate ?? 1,
          title: f,
          voice: l,
          kind: d ? "narration" : "dialogue",
          characterId: p,
          lines: []
        }, e.set(a, u), n.push(a);
      }
      u.lines.push({
        lineId: s.id,
        shotId: o.id,
        text: c,
        startTime: s.start_time,
        speakerMode: s.speaker_mode
      });
    }
  return n.map((o) => {
    const s = e.get(o), c = [];
    if (s.kind === "dialogue" && G(t)) {
      const a = /* @__PURE__ */ new Set();
      for (const d of s.lines)
        d.speakerMode === "offscreen" || !d.shotId || a.has(d.shotId) || (a.add(d.shotId), c.push({ type: "shot", id: d.shotId }));
    }
    return {
      type: "speech",
      id: s.id,
      title: s.title,
      prompt: s.lines.map((a) => a.text).join(`

`),
      ...c.length > 0 ? { dependencyItems: c } : {},
      paramValues: {
        speechMode: "单人配音",
        language: "中文",
        speed: "极速",
        instructions: s.instructions,
        rate: s.rate,
        ...s.voice ? { voice: s.voice } : {}
      },
      speechIds: s.lines.map((a) => a.lineId),
      masterLines: s.lines,
      ...s.characterId ? { characterId: s.characterId } : {},
      speechKind: s.kind
    };
  });
}
function O(t, e) {
  return JSON.stringify([
    t.visual_mode,
    t.style_prompt.trim(),
    e.map((n) => [n.id, n.type, n.name, n.prompt.trim()])
  ]);
}
function Wt(t) {
  return t.prompt.trim() || `${t.name}素材`;
}
function Xt(t) {
  return t.map((e) => ({
    type: e.type,
    id: e.id
  }));
}
function Jt(t, e, n, r, i) {
  const o = St(
    t.shots,
    n,
    r,
    t.materials
  ), s = !i && o.anchorID && o.anchorFrameRole ? M(o.anchorID, o.anchorFrameRole) : void 0, c = new Set(i ? e.material_ids : o.materialIDs), a = A(t, e).filter(
    (u) => c.has(u.id)
  ), d = Qt(
    t,
    i ? e.reference_keys : o.referenceKeys,
    i || o.includeGlobalReferences,
    a
  );
  return {
    cameraAnchorShotId: r === "start" && !i ? o.anchorID : "",
    dependencyItems: s ? [s] : [],
    referenceItems: [...s ? [s] : [], ...Xt(a)],
    externalReferences: d
  };
}
function Qt(t, e, n, r) {
  const i = new Set(
    r.flatMap((s) => s.reference_keys)
  );
  if (r.length)
    for (const s of w(t, "image"))
      i.add(s.key);
  const o = new Set(e);
  return $(
    t.references.filter(
      (s) => s.kind === "image" && !i.has(s.key) && (at.image.has(s.purpose) ? n : o.has(s.key))
    )
  );
}
function Zt(t, e, n) {
  const r = U(t, e);
  if (t.image_prompt !== void 0 && e === "start") return r;
  const i = e === "end" ? t.continuity_state.exit.trim() : t.continuity_state.entry.trim();
  return st([
    t.spatial_layout.trim() ? `空间关系：${t.spatial_layout.trim()}` : "",
    `${e === "end" ? "尾帧" : "首帧"}状态：${i}`,
    r ? "静态构图：" + r : "",
    e === "end" && t.camera_instruction ? "本段摄影安排：" + t.camera_instruction : "",
    e === "end" && n && t.handoff?.outgoing && t.handoff.outgoing !== i ? "共享接点：" + t.handoff.outgoing : "",
    e === "end" && n && t.handoff?.outgoing_motion ? "接点进行中的动作：" + t.handoff.outgoing_motion : ""
  ]);
}
function te(t, e, n) {
  const r = U(e, "video");
  if (e.image_prompt !== void 0) return r;
  const i = K(t, n - 1), o = K(t, n), s = e.continue_previous || e.handoff?.match_action ? t.shots[n - 1]?.handoff?.outgoing_motion : "", c = t.shots[n + 1], a = qt(c), d = a ? e.handoff?.outgoing_motion : "";
  return st([
    e.continue_previous ? "" : `画面内容：${e.description.trim()}`,
    r ? "镜内动作与声音：" + r : "",
    e.spatial_layout.trim() ? `空间关系：${e.spatial_layout.trim()}` : "",
    e.continue_previous ? "从上一段视频实际末帧接演" : `起始状态：${e.continuity_state.entry.trim()}`,
    !e.continue_previous && e.start_framing?.trim() ? `起始构图：${e.start_framing.trim()}` : "",
    `结束状态：${e.continuity_state.exit.trim()}`,
    e.end_framing?.trim() ? `结束构图：${e.end_framing.trim()}` : "",
    !e.continue_previous && e.handoff?.incoming && e.handoff.incoming !== e.continuity_state.entry ? "本段入点：" + e.handoff.incoming : "",
    a && e.handoff?.outgoing && e.handoff.outgoing !== e.continuity_state.exit ? "本段出点：" + e.handoff.outgoing : "",
    s ? "入点进行中的动作：" + s : "",
    d ? "出点进行中的动作：" + d : "",
    e.continue_previous && t.shots[n - 1]?.handoff?.camera_through ? "承接摄影路线：" + t.shots[n - 1].handoff.camera_through : "",
    c?.continue_previous && e.handoff?.camera_through ? "交给下一段的摄影路线：" + e.handoff.camera_through : "",
    e.handoff?.camera_path ? "连续经过的空间路线：" + e.handoff.camera_path : "",
    e.camera_instruction.trim() ? `运镜：${e.camera_instruction.trim()}` : "",
    e.handoff?.sound_cue ? "开场环境底声：" + e.handoff.sound_cue : "",
    i ? "开场前 " + i + " 毫秒只保留底声" : "",
    o ? "结束前 " + o + " 毫秒只延续底声" : "",
    ...bt(t) ? [
      "声音方式：视频原声",
      ...e.speech.filter((u) => u.text.trim()).map((u) => {
        const f = t.materials.find((x) => x.id === u.character_id), l = u.kind === "narration" ? "旁白" : f?.name || u.offscreen_speaker || u.character_id, p = u.kind === "narration" ? t.narrator_voice : f?.voice, m = /方言|口音|外语|粤语|粤普|广东话|四川话|川话|上海话|沪语|闽南|客家|东北话|北京话|京片子|陕西话|河南话|台湾腔|台湾话|台灣腔|港台腔|港腔|英语|英文|日语|法语|韩语|德语|俄语|腔调|译制腔|播音腔/.test([p, r, e.description].join(" ")), C = new RegExp("\\p{Script=Han}", "u").test(u.text) && !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(u.text) && !m ? "；中文对白必须使用地道中国大陆标准普通话，自然日常松弛口语发声，严禁台湾腔、港台腔、外国人口音或译制片播音腔；同一角色跨镜保持音色、年龄感与语速稳定" : "";
        return `${u.start_time}秒，${l}（${u.kind === "narration" || u.speaker_mode === "offscreen" ? "画外" : "出镜"}）：${u.text}${p ? `；声线：${p}` : ""}` + C;
      })
    ] : B(t) && t.production_plan.voice_mode === "dialogue" ? (() => {
      const u = e.speech.filter(
        (f) => f.text.trim() && f.kind === "dialogue" && f.speaker_mode !== "offscreen"
      );
      return u.length > 0 ? [
        "声音方式：角色对白音频驱动（画面一开始立刻自然开口说完整台词，不要提前沉默停顿，边说边做自然动作与表情，后期自动 ADR 替换原声）",
        ...u.map((f) => `${t.materials.find(
          (m) => m.id === f.character_id
        )?.name || f.offscreen_speaker || f.character_id}出镜清晰说出：「${f.text.trim()}」`)
      ] : ["声音方式：空镜/反应静音镜头（人物闭口不说话，仅做眼神与神态表演）"];
    })() : B(t) && t.production_plan.voice_mode === "narration" ? ["声音方式：全片旁白配音（画面角色全程闭口不说话、不对口型，只做肢体与表情表演）"] : []
  ]);
}
function st(t) {
  return t.filter(Boolean).join(`
`);
}
function ee(t, e) {
  return $([
    ...t.references.filter(
      (n) => n.kind === "image" && e.reference_keys.includes(n.key)
    ),
    ...e.type === "prop" ? [] : w(t, "image")
  ]);
}
const ne = {
  shot: 10,
  product: 20,
  brand_logo: 25,
  character: 30,
  prop: 40,
  scene: 50,
  visual_style: 60,
  brand_style: 70
};
function V(t) {
  return ne[t.purpose] ?? 80;
}
function re(t, e) {
  const n = t.references.filter(
    (s) => s.kind === "image" && e.reference_keys.includes(s.key)
  ).sort(
    (s, c) => V(s) - V(c)
  ), r = {
    character: 1,
    prop: 2,
    scene: 3
  }, o = [...A(t, e)].sort(
    (s, c) => (r[s.type] ?? 9) - (r[c.type] ?? 9)
  ).flatMap(
    (s) => t.references.filter(
      (c) => c.kind === "image" && s.reference_keys.includes(c.key)
    )
  );
  return $([
    ...n,
    ...o,
    ...w(t, "image"),
    ...t.references.filter(
      (s) => s.kind === "video" && e.reference_keys.includes(s.key)
    ),
    ...w(t, "video")
  ]);
}
const at = {
  image: /* @__PURE__ */ new Set([
    "visual_style",
    "brand_style"
  ]),
  video: /* @__PURE__ */ new Set([
    "visual_style",
    "motion_style",
    "performance",
    "brand_style"
  ])
};
function w(t, e) {
  const n = at[e];
  return t.references.filter(
    (r) => r.kind === e && n.has(r.purpose)
  );
}
function $(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  for (const r of t)
    n.has(r.asset_id) || (n.add(r.asset_id), e.push(r));
  return e;
}
function ie(t) {
  return Y(t)?.materials || [];
}
function ct(t, e) {
  return t.find((n) => n.id === e && n.type === "power" && n.outputType === "setting");
}
function ut(t, e, n) {
  let r;
  for (const i of e) {
    if ((i.logicalTo || i.to) !== n || i.executionMode === "manual") continue;
    const o = ct(t, i.logicalFrom || i.from);
    if (o) {
      if (r && r.id !== o.id) return;
      r = o;
    }
  }
  return r;
}
function $e(t, e, n, r, i) {
  return t.find((o) => z(o.power, o.kind, o.outputType) && o.composerDraft?.promptContent?.parts.some(
    (s) => s.type === "reference" && s.ref_type === "asset" && s.ref_id === r && s.ref_content_selection?.kind === "unit" && s.ref_content_selection.ids.length === 1 && s.ref_content_selection.ids[0] === i
  ) && ut(t, e, o.id)?.id === n);
}
function De(t, e, n) {
  const r = /* @__PURE__ */ new Map(), i = ut(t, e, n);
  if (!i) return r;
  for (const o of t) {
    const s = o.storyboardItem;
    s?.sourceNodeId === i.id && ["character", "scene", "prop"].includes(s.itemType) && r.set(ot(s.itemType, s.itemId), o);
  }
  return r;
}
function Ke(t, e) {
  const n = t.storyboardItem;
  if (!n || !["character", "scene", "prop"].includes(n.itemType) || !t.asset && !t.resultRef && t.resultOutput == null)
    return "";
  const r = ct(e, n.sourceNodeId);
  if (!r) return "";
  const i = ie(r).find(
    (c) => c.id === n.itemId
  );
  if (!i) return "此设定已移除；旧形象仍保留，请更新分镜引用";
  const o = t.asset?.version?.source?.story_setting;
  if (!o) return "此形象尚未绑定当前设定，请重新生成";
  if (o.name !== i.name || o.prompt !== i.prompt)
    return "设定已更新；当前显示旧形象，重新生成后用于后续制作";
  const s = Y(r);
  return o.visual_mode !== s.visual_mode || o.aspect_ratio !== s.aspect_ratio || o.style_prompt_input !== s.style_prompt ? "全片画风或画幅已更新；当前显示旧形象，请重新生成" : "";
}
export {
  Se as A,
  Ke as B,
  et as C,
  ve as D,
  Re as E,
  ke as F,
  xe as G,
  Te as H,
  Ne as I,
  Ot as J,
  ct as K,
  Be as L,
  _e as M,
  ue as N,
  he as O,
  ye as P,
  kt as Q,
  Ie as R,
  Oe as S,
  X as T,
  de as U,
  $t as a,
  Nt as b,
  Pe as c,
  fe as d,
  J as e,
  Ee as f,
  be as g,
  H as h,
  pe as i,
  k as j,
  Gt as k,
  De as l,
  ot as m,
  g as n,
  $e as o,
  Ce as p,
  Me as q,
  we as r,
  ut as s,
  Ae as t,
  Et as u,
  it as v,
  le as w,
  Rt as x,
  me as y,
  ge as z
};
