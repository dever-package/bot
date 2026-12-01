import { Z as l, al as f, av as F, q as L, u as _t, v as yt, z as U, aw as gt, ax as ht, ay as A, az as kt, aA as bt, Y as St, aB as It, aC as Tt, aD as q, a2 as wt, aE as O, X as xt } from "./asset-audio-preview-C4yBsidb.js";
import { g as Rt, h as Nt, y as Ct, j as S, l as At, m as G } from "./space-assistant-layout-B9KyeCM0.js";
import { s as Y } from "./space-content-view-D2FDRyiW.js";
function Re(t, e) {
  return (t?.outputType === "setting" || t?.outputType === "storyboard") && e?.outputType === "storyboard" ? "structure" : "media";
}
const vt = "story-compose-";
function Bt(t) {
  return t.purpose ? t.purpose : t.id.startsWith("script-item-edge-") || t.id.startsWith("script-compose-edge-") || t.id.startsWith(vt) ? "dependency" : t.id.startsWith("script-edge-") ? "structure" : "media";
}
function Ne(t) {
  return Bt(t) === "media";
}
function Ce(t, e, n) {
  const r = new Map(n.map((o) => [o.id, o])), i = new Set(t.map((o) => o.id));
  return [
    ...t.flatMap((o) => {
      if (!e.has(o.id))
        return [o];
      const s = r.get(o.id);
      return s ? [s] : [];
    }),
    ...n.filter((o) => !i.has(o.id))
  ];
}
const Mt = [
  {
    name: "基础",
    options: [
      { key: "none", name: "无转场" },
      { key: "fade", name: "淡化" },
      { key: "crossfade", name: "交叉溶解" },
      { key: "fadeblack", name: "黑场淡化" },
      { key: "fadewhite", name: "白场淡化" }
    ]
  },
  {
    name: "擦除",
    options: [
      { key: "wipeleft", name: "向左擦除" },
      { key: "wiperight", name: "向右擦除" },
      { key: "wipeup", name: "向上擦除" },
      { key: "wipedown", name: "向下擦除" }
    ]
  },
  {
    name: "滑动",
    options: [
      { key: "slideleft", name: "向左滑动" },
      { key: "slideright", name: "向右滑动" },
      { key: "slideup", name: "向上滑动" },
      { key: "slidedown", name: "向下滑动" }
    ]
  },
  {
    name: "平滑",
    options: [
      { key: "smoothleft", name: "向左平滑" },
      { key: "smoothright", name: "向右平滑" },
      { key: "smoothup", name: "向上平滑" },
      { key: "smoothdown", name: "向下平滑" }
    ]
  },
  {
    name: "镜头",
    options: [
      { key: "zoomin", name: "放大切换" },
      { key: "circleopen", name: "圆形展开" },
      { key: "circleclose", name: "圆形收拢" }
    ]
  },
  {
    name: "覆盖",
    options: [
      { key: "coverleft", name: "向左覆盖" },
      { key: "coverright", name: "向右覆盖" },
      { key: "coverup", name: "向上覆盖" },
      { key: "coverdown", name: "向下覆盖" }
    ]
  },
  {
    name: "揭示",
    options: [
      { key: "revealleft", name: "向左揭示" },
      { key: "revealright", name: "向右揭示" },
      { key: "revealup", name: "向上揭示" },
      { key: "revealdown", name: "向下揭示" }
    ]
  }
];
function Ae(t) {
  const e = Math.round(t * 10) / 10;
  return Number.isInteger(e) ? e.toString() : e.toFixed(1);
}
function ve() {
  return {
    version: 3,
    clips: [],
    audioTracks: [],
    settings: {
      resolution: "auto",
      fps: 0
    }
  };
}
function Be(t) {
  const e = l(t);
  if (Number(e.version || 0) !== 3)
    return;
  const n = Array.isArray(e.clips) ? e.clips.map(D).filter(Boolean) : [], r = l(e.settings), i = Array.isArray(e.audioTracks ?? e.audio_tracks) ? (e.audioTracks ?? e.audio_tracks).map(V).filter(Boolean) : [], o = l(e.storyboardBaseline);
  return {
    version: 3,
    ...Array.isArray(o.clips) && Array.isArray(o.audioTracks) ? {
      storyboardBaseline: {
        clips: o.clips.map(D).filter(Boolean),
        audioTracks: o.audioTracks.map(V).filter(Boolean)
      }
    } : {},
    clips: n,
    audioTracks: i,
    settings: {
      resolution: c(r.resolution) || "auto",
      fps: y(r.fps, 0, 120, 0)
    }
  };
}
function Me(t) {
  const e = t.clips.reduce(
    (r, i) => r + Math.max(0, i.duration),
    0
  ), n = t.clips.reduce((r, i, o) => o >= t.clips.length - 1 || i.transitionToNext.type === "none" ? r : r + i.transitionToNext.durationMs / 1e3, 0);
  return Math.max(0, e - n);
}
function Pe(t) {
  const e = t.clips.flatMap(
    (r, i) => W(r).map(
      (o) => `${r.title || `镜头 ${i + 1}`}：${o}`
    )
  ), n = t.audioTracks.flatMap(
    (r, i) => r.audio ? [] : [`全片声音 ${i + 1}：缺少音频素材`]
  );
  return [...e, ...n];
}
function W(t) {
  const e = [];
  t.visualVideo || e.push("缺少镜头视频素材");
  for (const n of t.speechTracks)
    n.audio || e.push(`语音“${n.text}”缺少音频素材`);
  for (const n of t.subtitleTracks)
    n.speechId && !t.speechTracks.some((r) => r.id === n.speechId) && e.push(`字幕“${n.text}”未找到对应语音`);
  return [...new Set(e)];
}
function Pt(t) {
  return t ? `${t.assetId}:${t.versionId}` : "";
}
function $e(t) {
  return t ? [
    Pt(t),
    Number(t.mediaIndex || 0),
    t.mediaUrl || ""
  ].join(":") : "";
}
function D(t) {
  const e = l(t), n = c(e.id);
  if (!n)
    return null;
  const r = x(
    e.visualVideo ?? e.visual_video
  ), i = x(
    e.originalAudioSource ?? e.original_audio_source
  ), o = l(
    e.transitionToNext ?? e.transition_to_next
  ), s = Array.isArray(e.speechTracks ?? e.speech_tracks) ? (e.speechTracks ?? e.speech_tracks).map(Et).filter(Boolean) : [], a = Array.isArray(
    e.subtitleTracks ?? e.subtitle_tracks
  ) ? (e.subtitleTracks ?? e.subtitle_tracks).map($t).filter(Boolean) : [], u = Vt(o.type), m = Math.round(y(o.soundLeadMs ?? o.sound_lead_ms, 0, 900, 0)), d = c(e.sourceEdgeId ?? e.source_edge_id), p = {
    id: n,
    title: c(e.title) || r?.label || "镜头",
    ...d ? { sourceEdgeId: d } : {},
    ...r ? { visualVideo: r } : {},
    ...i ? { originalAudioSource: i } : {},
    duration: Ot(e.duration),
    originalVolume: y(
      e.originalVolume ?? e.original_volume,
      0,
      1,
      1
    ),
    speechTracks: s,
    subtitleTracks: a,
    useOriginalVideo: H(
      e.useOriginalVideo ?? e.use_original_video
    ),
    blockingIssues: [],
    transitionToNext: {
      type: u,
      ...u === "none" && m >= 100 ? { soundLeadMs: m } : {},
      durationMs: u === "none" ? 0 : y(
        o.durationMs ?? o.duration_ms,
        100,
        5e3,
        500
      )
    }
  };
  return p.blockingIssues = W(p), p;
}
function $t(t) {
  const e = l(t), n = c(e.id), r = c(e.text);
  if (!n || !r)
    return null;
  const i = c(e.source) === "speech" ? "speech" : "caption", o = c(e.speechId ?? e.speech_id), s = f(e.endTime ?? e.end_time);
  return {
    id: n,
    text: r,
    startTime: Math.max(0, f(e.startTime ?? e.start_time)),
    ...s > 0 ? { endTime: s } : {},
    ...o ? { speechId: o } : {},
    source: i
  };
}
function Et(t) {
  const e = l(t), n = c(e.id);
  if (!n)
    return null;
  const r = x(e.audio), i = c(e.kind) === "narration" ? "narration" : "dialogue", o = c(e.characterId ?? e.character_id);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, f(e.startTime ?? e.start_time)),
    sourceStart: Math.max(0, f(e.sourceStart ?? e.source_start)),
    fit: X(e.fit, "trim"),
    kind: i,
    ...o ? { characterId: o } : {},
    text: c(e.text),
    volume: y(e.volume, 0, 1, 1)
  };
}
function V(t) {
  const e = l(t), n = c(e.id);
  if (!n)
    return null;
  const r = x(e.audio), i = c(e.kind) === "narration" ? "narration" : "music";
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, f(e.startTime ?? e.start_time)),
    sourceStart: Math.max(0, f(e.sourceStart ?? e.source_start)),
    kind: i,
    volume: y(e.volume, 0, 1, i === "music" ? 0.35 : 1),
    fit: X(e.fit, i === "music" ? "trim" : "strict"),
    loop: i === "music" && H(e.loop),
    fadeOut: y(
      e.fadeOut ?? e.fade_out,
      0,
      10,
      i === "music" ? 1 : 0
    )
  };
}
function X(t, e) {
  return c(t) === "strict" ? "strict" : c(t) === "trim" ? "trim" : e;
}
function Ot(t) {
  return Math.max(0, f(t));
}
function x(t) {
  const e = l(t), n = f(e.assetId ?? e.asset_id), r = f(e.versionId ?? e.version_id);
  if (!n || !r)
    return;
  const i = Dt(
    e.mediaItems ?? e.media_items ?? e.refMediaItems ?? e.ref_media_items
  );
  return {
    assetId: n,
    versionId: r,
    label: c(e.label),
    ...f(e.mediaIndex ?? e.media_index) > 0 ? { mediaIndex: f(e.mediaIndex ?? e.media_index) } : {},
    ...c(e.mediaUrl ?? e.media_url) ? { mediaUrl: c(e.mediaUrl ?? e.media_url) } : {},
    ...c(
      e.mediaThumbnail ?? e.media_thumbnail ?? e.thumbnail ?? e.poster
    ) ? {
      mediaThumbnail: c(
        e.mediaThumbnail ?? e.media_thumbnail ?? e.thumbnail ?? e.poster
      )
    } : {},
    ...i.length ? { mediaItems: i } : {}
  };
}
function Dt(t) {
  if (!Array.isArray(t))
    return [];
  const e = [], n = /* @__PURE__ */ new Set();
  for (const r of t) {
    const i = l(r), o = c(i.url), s = f(i.index);
    if (!o && s <= 0)
      continue;
    const a = s > 0 ? `index:${s}` : `url:${o}`;
    n.has(a) || (n.add(a), e.push({
      url: o,
      index: s > 0 ? s : 0,
      ...c(i.usage) ? { usage: c(i.usage) } : {}
    }));
  }
  return e;
}
function Vt(t) {
  const e = c(t);
  return Mt.some(
    (n) => n.options.some((r) => r.key === e)
  ) ? e : "none";
}
function c(t) {
  return String(t ?? "").trim();
}
function y(t, e, n, r) {
  const i = Number(t);
  return Number.isFinite(i) ? Math.min(n, Math.max(e, i)) : r;
}
function H(t) {
  return t === !0 || t === 1 || t === "1" || t === "true";
}
function Z(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return;
  const e = t, n = b(e.started_at ?? e.startedAt);
  if (n == null)
    return;
  const r = b(e.finished_at ?? e.finishedAt);
  return {
    startedAt: n,
    ...r != null && r >= n ? { finishedAt: r } : {}
  };
}
function Kt(t) {
  const e = Number(t);
  return Number.isFinite(e) && e > 0 ? Math.round(e) : void 0;
}
function Ee({
  nodeRunTiming: t,
  runCreatedAt: e,
  currentStartedAt: n,
  now: r = Date.now()
}) {
  return b(t?.startedAt) ?? b(e) ?? b(n) ?? r;
}
function I(t) {
  const e = Math.max(0, Math.floor(t / 1e3)), n = e % 60, r = Math.floor(e / 60), i = r % 60, o = Math.floor(r / 60);
  return o > 0 ? `${o}:${T(i)}:${T(n)}` : `${T(r)}:${T(n)}`;
}
function Oe(t, e, n) {
  const r = I(t);
  if (!e)
    return {
      elapsed: `用时 ${r}`,
      estimate: "",
      tooltip: `本次运行总耗时 ${r}`
    };
  const i = Kt(n);
  if (!i)
    return {
      elapsed: `已用 ${r}`,
      estimate: "剩余估算中",
      tooltip: `已运行 ${r}，暂无历史平均用时，无法估算剩余时间`
    };
  const o = t >= i ? `已超预计 ${I(t - i)}` : `剩余约 ${I(i - t)}`;
  return {
    elapsed: `已用 ${r}`,
    estimate: o,
    tooltip: `已运行 ${r}，历史平均约 ${I(i)}，${o}`
  };
}
function b(t) {
  if (typeof t == "number" && Number.isFinite(t) && t > 0)
    return t < 1e12 ? t * 1e3 : t;
  if (typeof t != "string" || !t.trim())
    return;
  const e = Date.parse(t);
  return Number.isFinite(e) ? e : void 0;
}
function T(t) {
  return String(t).padStart(2, "0");
}
function De(t) {
  const e = Number(t.execution_id || 0);
  if (e > 0)
    return `execution:${e}`;
  const n = Number(t.run_id || 0);
  return n > 0 ? `run:${n}` : `request:${String(t.request_id || "")}`;
}
function Ve(t) {
  const e = String(t.status || "").trim();
  return e ? Rt(e) || Nt(e) : !1;
}
function Ke(t) {
  if (!t)
    return "";
  const e = String(
    t.status || t.result?.status || ""
  ).trim();
  return e ? S(e) : "";
}
function zt(t) {
  const e = String(t || "").trim();
  return !!e && Ct(e);
}
function ze(t, e) {
  const n = t.target_node_ids || [];
  if (!zt(t.status) || n.length === 0)
    return !1;
  const r = Number(t.canvas_id || 0), i = Number(t.asset_cate_id || 0), o = r ? [e[String(r)]].filter(Boolean) : Object.values(e).filter(
    (s) => !i || s.assetCateId === i
  );
  return o.length > 0 && o.every((s) => {
    const a = new Set(s.nodes.map((u) => u.id));
    return n.every((u) => !a.has(u));
  });
}
function je(t) {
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
    status: S(t?.status || n.status),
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
    node_results: J(
      t?.node_results || e.node_results
    ),
    pending_node: v(
      t?.pending_node || e.pending_node
    ),
    execution_plan: Lt(t?.execution_plan),
    node_runs: Array.isArray(t?.node_runs) ? t.node_runs.map(Gt).filter((r) => !!r) : []
  };
}
function v(t) {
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
    status: S(t.status || t.result?.status),
    error: _(t.error),
    output: t.output,
    asset: t.asset,
    version: t.version,
    result: t.result,
    approval: t.approval,
    interaction: t.interaction,
    persists_result: !!t.persists_result,
    agent_run_id: Number(t.agent_run_id || 0),
    runTiming: Z(t.run_timing)
  } : null;
}
function J(t) {
  return Array.isArray(t) ? t.map(v).filter((e) => !!e) : [];
}
function Fe(t, e = "") {
  if (!t || typeof t != "object")
    return null;
  const n = String(e || "").trim(), r = J(t.node_results), i = n ? r.find((o) => o.node_key === n) : r[0];
  return i || v(
    n && !String(t.node_key || "").trim() ? { ...t, node_key: n } : t
  );
}
function Q(t) {
  return t ? nt(
    t.error,
    t.result?.error,
    t.output?.error
  ) : "";
}
function jt(t) {
  if (!t)
    return "";
  const e = [...t.node_results || []].reverse().find((n) => S(
    n.status || n.result?.status
  ) === "fail");
  return nt(
    Q(e),
    t.output?.error,
    t.error
  );
}
function Le(t, e = "节点运行失败") {
  return tt(
    Q(t),
    e
  );
}
function Ue(t, e = "画布运行失败") {
  return tt(jt(t), e);
}
function tt(t, e = "运行失败") {
  const n = _(t);
  return n ? n.includes("InputImageSensitiveContentDetected") || n.includes("PrivacyInformation") ? "参考图片可能包含真人或隐私信息，请更换参考图后重试。" : n.includes("资产当前版本已变化") ? "引用的资产版本已变化，请刷新画布后重试。" : n.length > 500 ? `${n.slice(0, 497)}...` : n : e;
}
function Ft(...t) {
  for (const e of t) {
    const n = _(e);
    if (n)
      return n;
  }
  return "";
}
const et = /* @__PURE__ */ new Set([
  "画布运行失败",
  "节点运行失败",
  "节点执行失败",
  "运行失败",
  "执行出错"
]);
function qe(t) {
  return et.has(_(t));
}
function Ge(t) {
  const e = _(t);
  return e.includes("运行已取消") || e.includes("运行已停止");
}
function nt(...t) {
  let e = "";
  for (const n of t) {
    const r = _(n);
    if (r && (e ||= r, !et.has(r)))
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
  const e = t, n = Ft(e.error, e.message, e.msg);
  if (n)
    return n;
  const r = _(e.code), i = _(e.detail);
  return [r, i].filter(Boolean).join(": ");
}
function Lt(t) {
  if (!t || typeof t != "object")
    return null;
  const e = Array.isArray(t.nodes) ? t.nodes.map(Ut).filter((r) => !!r) : [], n = Array.isArray(t.edges) ? t.edges.map(qt).filter((r) => !!r) : [];
  return {
    nodes: e,
    edges: n,
    incoming: K(t.incoming),
    outgoing: K(t.outgoing),
    order: Array.isArray(t.order) ? t.order.map((r) => String(r || "")).filter(Boolean) : e.map((r) => r.id)
  };
}
function Ut(t) {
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
function qt(t) {
  const e = String(t?.source || ""), n = String(t?.target || "");
  return !e || !n ? null : {
    id: String(t?.id || `${e}-${n}`),
    source: e,
    target: n
  };
}
function K(t) {
  const e = /* @__PURE__ */ new Map();
  if (!t || typeof t != "object" || Array.isArray(t))
    return e;
  for (const [n, r] of Object.entries(t)) {
    const i = Array.isArray(r) ? r.map((o) => String(o || "")).filter(Boolean) : [];
    e.set(String(n), i);
  }
  return e;
}
function Gt(t) {
  const e = String(t?.node_key || ""), n = Number(t?.node_run_id || 0);
  return !e || n <= 0 ? null : {
    node_run_id: n,
    node_id: Number(t?.node_id || 0),
    node_key: e,
    node_type: String(t?.node_type || ""),
    status: S(t?.status),
    persists_result: !!t?.persists_result,
    runTiming: Z(t?.run_timing)
  };
}
const w = "primary_text", Yt = /* @__PURE__ */ new Set([
  "prompt",
  "input",
  "textarea",
  "text",
  "string"
]), Wt = /* @__PURE__ */ new Set([
  "text",
  "llm",
  "rich",
  "richtext",
  "document"
]), h = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Xt(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t) {
    const i = String(r.key || "").trim(), o = String(r.type || "").trim().toLowerCase(), s = String(r.value_type || "string").trim().toLowerCase();
    !i || h.has(i) || e.has(i) || !Yt.has(o) || s === "number" || (e.add(i), n.push(i === r.key ? r : { ...r, key: i }));
  }
  return n;
}
function Ht(t, e, n) {
  const r = n.trim(), i = g(e?.paramBindings);
  return Xt(t).filter(
    (o) => ot(i, o.key, r)
  );
}
function Ye(t, e, n) {
  return ot(
    g(t?.paramBindings),
    e,
    n
  );
}
function Zt(t) {
  if (t.length !== 1)
    return;
  const e = t[0], n = String(e.key || "").trim();
  return n && !h.has(n) ? n : void 0;
}
function Jt(t) {
  const e = Zt(t);
  return e ? { kind: "automatic", targetParamKey: e } : t.length > 1 ? { kind: "choose", params: t } : { kind: "unavailable" };
}
function We(t, e, n = !1) {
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
function Xe(t, e, n) {
  const r = g(e?.paramBindings), i = new Set(
    Object.values(r || {}).map((u) => u.sourceNodeId)
  ), o = [
    ...new Set(t.map((u) => u.trim()).filter(Boolean))
  ].filter((u) => !i.has(u));
  if (o.length !== 1)
    return;
  const s = o[0], a = Jt(
    Ht(n, e, s)
  );
  return a.kind === "automatic" ? { sourceNodeId: s, targetParamKey: a.targetParamKey } : void 0;
}
function Qt(t) {
  return C(t.type) === "prompt" || C(t.key) === "prompt" ? "提示词" : String(t.name || "").trim() || "文本参数";
}
function He(t) {
  return !t || t.outputType === "setting" || t.outputType === "storyboard" ? !1 : t.type === "agent" ? !0 : t.type === "power" ? !At(t.power, t.kind, t.outputType) && R(t.power?.kind, t.kind, t.outputType) : t.type === "asset" ? R(t.asset?.kind, t.kind, t.outputType) : R(t.kind, t.outputType);
}
function Ze(t) {
  return !!(t?.type === "power" && t.composerDraft?.storyboardWorkType === "mv" && G(t.power, t.kind, t.outputType));
}
function g(t) {
  const e = z(t), n = [];
  for (const [r, i] of Object.entries(e)) {
    const o = r.trim(), s = z(i), a = String(
      s.sourceNodeId ?? s.source_node_id ?? ""
    ).trim(), u = String(
      s.sourceOutput ?? s.source_output ?? w
    ).trim().toLowerCase();
    !o || h.has(o) || !a || u !== w || n.push([
      o,
      {
        sourceNodeId: a,
        sourceOutput: w
      }
    ]);
  }
  return n.length > 0 ? Object.fromEntries(n) : void 0;
}
function Je(t) {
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
function te(t, e, n) {
  const r = e.trim(), i = n.trim();
  return !r || h.has(r) || !i ? t : {
    ...t,
    paramBindings: {
      ...g(t.paramBindings) || {},
      [r]: {
        sourceNodeId: i,
        sourceOutput: w
      }
    }
  };
}
function Qe(t, e, n) {
  const r = e.trim();
  if (!r)
    return t;
  const i = n.trim();
  return !i || h.has(i) ? t : te(
    it(t, r),
    i,
    r
  );
}
function ee(t, e, n = []) {
  const r = e.trim(), i = g(t?.paramBindings);
  if (!r || !i)
    return;
  const o = Object.entries(i).filter(([, u]) => u.sourceNodeId === r).map(([u]) => u).sort();
  if (o.length === 0)
    return;
  const s = new Map(
    n.map((u) => [u.key.trim(), Qt(u)])
  ), a = o.map(
    (u) => s.get(u) || "文本参数"
  );
  return {
    targetParamKeys: o,
    targetParamKey: o.length === 1 ? o[0] : void 0,
    label: a.length === 1 ? a[0] : `${a[0]} +${a.length - 1}`
  };
}
function tn(t, e, n = []) {
  const r = e.trim();
  if (r && String(t?.storyboardLyricsSourceNodeId || "").trim() === r)
    return {
      purpose: "storyboard_lyrics",
      targetParamKeys: [],
      label: "歌词"
    };
  const i = ee(t, r, n);
  return i ? { ...i, purpose: "param" } : void 0;
}
function en(t, e) {
  const n = e.trim();
  if (!n)
    return t;
  const r = rt(t, n);
  return r.storyboardLyricsSourceNodeId === n ? r : { ...r, storyboardLyricsSourceNodeId: n };
}
function rt(t, e) {
  const n = e.trim(), r = g(t.paramBindings);
  if (!n || !r)
    return t;
  const i = Object.fromEntries(
    Object.entries(r).filter(
      ([, o]) => o.sourceNodeId !== n
    )
  );
  return Object.keys(i).length === Object.keys(r).length ? t : ne(t, i);
}
function it(t, e) {
  const n = e.trim();
  if (!n)
    return t;
  const r = rt(t, n);
  if (String(r.storyboardLyricsSourceNodeId || "").trim() !== n)
    return r;
  const { storyboardLyricsSourceNodeId: i, ...o } = r;
  return o;
}
function nn(t, e) {
  if (e.size === 0)
    return t;
  let n = !1;
  const r = t.map((i) => {
    let o = i.composerDraft;
    if (!o?.paramBindings && !o?.storyboardLyricsSourceNodeId)
      return i;
    for (const s of e)
      o = it(o, s);
    return o === i.composerDraft ? i : (n = !0, { ...i, composerDraft: o });
  });
  return n ? r : t;
}
function C(t) {
  return String(t || "").trim().toLowerCase();
}
function R(...t) {
  const e = t.map(C).find(Boolean) || "";
  return Wt.has(e);
}
function ne(t, e) {
  const { paramBindings: n, ...r } = t;
  return Object.keys(e).length > 0 ? { ...r, paramBindings: e } : r;
}
function ot(t, e, n) {
  const r = e.trim(), i = n.trim();
  if (!r || h.has(r) || !i)
    return !1;
  const o = t?.[r];
  return !o || o.sourceNodeId === i;
}
function z(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
const st = [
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
], re = new Map(
  st.map((t) => [t.key, t])
), rn = st.map(({ key: t, label: e, description: n }) => ({
  key: t,
  label: e,
  description: n
}));
function at(t) {
  return re.get(
    String(t || "").trim()
  );
}
function on(t, e = "") {
  const n = oe(t), r = k(n.key), i = at(
    r || ie(e)
  );
  if (!i)
    return r ? {
      key: r,
      label: k(n.label),
      description: k(n.description)
    } : void 0;
  const o = k(n.label), s = k(n.description);
  return {
    key: i.key,
    label: i.key === "import" && o === "导入" ? i.label : o || i.label,
    description: i.key === "import" && s === "导入资产并连接到当前节点。" ? i.description : s || i.description
  };
}
function sn(t, e) {
  if (t.type !== "function")
    return !1;
  const n = at(t.functionOption?.key);
  return !!(n && (!e || n.key === e));
}
function ie(t) {
  const e = t.trim();
  return e === "开始" ? "start" : e === "导入" || e === "引用" ? "import" : e === "展示" ? "display" : e.includes("保存") ? "save" : "";
}
function oe(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function k(t) {
  return typeof t == "string" ? t.trim() : "";
}
function ut(t, e) {
  return `${t}:${e}`;
}
const se = [
  "characters",
  "scenes",
  "props"
], an = [
  N("characters", "角色组", "character", 0),
  N("scenes", "场景组", "scene", 1),
  N("props", "道具组", "prop", 2),
  {
    key: "shot_images",
    title: "镜头参考图组",
    itemType: "shot_image",
    powerKind: "image",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: se,
    layoutIndex: 0,
    enabled: F,
    items: ce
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
    enabled: L,
    items: ue
  },
  {
    key: "speech",
    title: "配音组",
    itemType: "speech",
    powerKind: "audio",
    outputType: "speech",
    direction: "downstream",
    layoutIndex: 2,
    enabled: _t,
    items: de
  },
  {
    key: "subtitles",
    title: "字幕组",
    itemType: "subtitle",
    powerKind: "text",
    outputType: "general",
    local: !0,
    direction: "downstream",
    layoutIndex: 3,
    enabled: yt,
    items: fe
  }
];
function ae(t) {
  return t?.continue_previous || t?.match_previous && t.handoff?.match_action;
}
function ue(t) {
  const e = kt(t);
  return t.shots.map((n, r) => {
    const i = bt(n), { start: o, end: s } = U(t.shots, r, t.chapter_boundary?.connection === "continue"), a = o && o.shotId !== n.id ? o.shotId : void 0, u = t.shots[r + 1], m = u?.match_previous && u.handoff?.match_action ? "first_last" : n.shot_image_mode, d = o && !a ? [o] : [];
    return m === "first_last" && d.push(s), {
      type: "shot",
      visualContext: M(t, A(t, n)),
      id: n.id,
      title: "镜头 " + (n.order || r + 1),
      prompt: ke(t, n, r),
      dependencyItems: a ? [{ type: "shot", id: a }] : [],
      referenceItems: d.map((p) => B(p.shotId, p.role)),
      externalReferences: Se(t, n),
      paramValues: {
        aspectRatio: t.aspect_ratio,
        duration: i
      },
      shotId: n.id,
      shotImageMode: m,
      sharedStartShotId: a,
      shotDuration: i,
      requiredDurationValues: e,
      continuityAnchor: n.continuity_anchor
    };
  });
}
function B(t, e) {
  return { type: "shot_image", id: wt(t, e) };
}
function ce(t) {
  const e = t.shots.flatMap((i, o) => {
    const s = o === 0 && t.chapter_boundary?.connection === "continue", { start: a } = U(t.shots, o, s);
    return (a?.shotId === i.id ? ["start", "end"] : ["end"]).map((m) => {
      const d = m === "end" ? "last_frame" : "first_frame", p = ye(t, i, o, m, s);
      return {
        ...B(i.id, m),
        visualContext: M(t, A(t, i)),
        title: "镜头 " + (i.order || o + 1) + " " + ht[d],
        prompt: he(i, m, t.shots[o + 1]?.continue_previous === !0),
        ...p,
        paramValues: { aspectRatio: t.aspect_ratio },
        shotId: i.id,
        shotImageMode: d,
        frameRole: m,
        frameMediaItems: gt(d)
      };
    });
  });
  if (!L(t)) return e;
  const n = new Set(t.shots.filter(
    (i, o) => i.shot_image_mode === "first_last" || t.shots[o + 1]?.match_previous && t.shots[o + 1]?.handoff?.match_action
  ).map((i) => i.id)), r = new Set(e.filter(
    (i) => i.frameRole === "start" || n.has(i.shotId)
  ).map((i) => i.id));
  for (const i of [...e].reverse())
    if (r.has(i.id))
      for (const o of i.dependencyItems) r.add(o.id);
  return e.map((i) => r.has(i.id) ? i : { ...i, optional: !0 });
}
function N(t, e, n, r) {
  return {
    key: t,
    title: e,
    itemType: n,
    powerKind: "image",
    outputType: "general",
    direction: "upstream",
    layoutIndex: r,
    enabled: (i, o) => F(i) && i.materials.some(j(n, o)),
    items: (i, o) => i.materials.filter(j(n, o)).map((s) => {
      const a = be(
        i,
        s
      );
      return {
        type: n,
        id: s.id,
        title: s.name,
        prompt: le(s),
        visualContext: M(i, [s]),
        externalReferences: a
      };
    })
  };
}
function j(t, e) {
  return (n) => n.type === t && !e?.settingItemKeys?.has(
    ut(n.type, n.id)
  );
}
function de(t) {
  const e = t.narrator_voice.trim();
  return [...St(t).map(({ speech: r, shotId: i }, o) => ({
    type: "speech",
    id: r.id,
    title: `旁白 ${o + 1}`,
    prompt: r.text.trim(),
    ...e ? { paramValues: { voice: e } } : {},
    shotId: i,
    speechId: r.id,
    speechKind: "narration",
    startTime: r.start_time
  })), ...t.shots.flatMap(
    (r, i) => r.speech.filter((o) => o.kind === "dialogue" && o.text.trim()).map((o, s) => {
      const a = me(t, o);
      return {
        type: "speech",
        id: o.id,
        title: pe(
          t,
          o,
          r.order || i + 1,
          s
        ),
        prompt: o.text.trim(),
        ...a ? { paramValues: { voice: a } } : {},
        shotId: r.id,
        speechId: o.id,
        characterId: o.character_id,
        speechKind: o.kind,
        speakerMode: o.speaker_mode,
        startTime: o.start_time,
        shotDuration: r.duration
      };
    })
  )];
}
function me(t, e) {
  return e.kind === "narration" ? t.narrator_voice.trim() : (t.materials.find(
    (n) => n.type === "character" && n.id === e.character_id
  )?.voice || "").trim();
}
function fe(t) {
  return t.shots.flatMap((e, n) => {
    const r = It(e);
    return r.length ? [
      {
        type: "subtitle",
        id: e.id,
        title: `镜头 ${e.order || n + 1} 字幕`,
        prompt: r.map((i) => i.text).join(" / "),
        localOutput: {
          type: "storyboard_subtitles",
          shot_id: e.id,
          tracks: r
        },
        shotId: e.id,
        shotDuration: e.duration
      }
    ] : [];
  });
}
function pe(t, e, n, r) {
  if (e.kind === "narration")
    return `镜头 ${n} 旁白 ${r + 1}`;
  const i = t.materials.find(
    (o) => o.type === "character" && o.id === e.character_id
  );
  return `镜头 ${n} ${i?.name || e.offscreen_speaker || "角色"}配音`;
}
function M(t, e) {
  return JSON.stringify([
    t.visual_mode,
    t.style_prompt.trim(),
    e.map((n) => [n.id, n.type, n.name, n.prompt.trim()])
  ]);
}
function le(t) {
  return t.prompt.trim() || `${t.name}素材`;
}
function _e(t) {
  return t.map((e) => ({
    type: e.type,
    id: e.id
  }));
}
function ye(t, e, n, r, i) {
  const o = Tt(
    t.shots,
    n,
    r,
    t.materials
  ), s = !i && o.anchorID && o.anchorFrameRole ? B(o.anchorID, o.anchorFrameRole) : void 0, a = new Set(i ? e.material_ids : o.materialIDs), u = A(t, e).filter(
    (d) => a.has(d.id)
  ), m = ge(
    t,
    i ? e.reference_keys : o.referenceKeys,
    i || o.includeGlobalReferences,
    u
  );
  return {
    dependencyItems: s ? [s] : [],
    referenceItems: [...s ? [s] : [], ..._e(u)],
    externalReferences: m
  };
}
function ge(t, e, n, r) {
  const i = new Set(
    r.flatMap((s) => s.reference_keys)
  );
  if (r.length)
    for (const s of P(t, "image"))
      i.add(s.key);
  const o = new Set(e);
  return $(
    t.references.filter(
      (s) => s.kind === "image" && !i.has(s.key) && (dt.image.has(s.purpose) ? n : o.has(s.key))
    )
  );
}
function he(t, e, n) {
  const r = q(t, e), i = e === "end" ? t.continuity_state.exit.trim() : t.continuity_state.entry.trim();
  return ct([
    t.spatial_layout.trim() ? `空间关系：${t.spatial_layout.trim()}` : "",
    `${e === "end" ? "尾帧" : "首帧"}状态：${i}`,
    r ? "静态构图：" + r : "",
    e === "end" && t.camera_instruction ? "本段摄影安排：" + t.camera_instruction : "",
    e === "end" && n && t.handoff?.outgoing && t.handoff.outgoing !== i ? "共享接点：" + t.handoff.outgoing : "",
    e === "end" && n && t.handoff?.outgoing_motion ? "接点进行中的动作：" + t.handoff.outgoing_motion : ""
  ]);
}
function ke(t, e, n) {
  const r = q(e, "video"), i = O(t, n - 1), o = O(t, n), s = e.continue_previous || e.handoff?.match_action ? t.shots[n - 1]?.handoff?.outgoing_motion : "", a = t.shots[n + 1], u = ae(a), m = u ? e.handoff?.outgoing_motion : "";
  return ct([
    e.continue_previous ? "" : `画面内容：${e.description.trim()}`,
    r ? "镜内动作与声音：" + r : "",
    e.spatial_layout.trim() ? `空间关系：${e.spatial_layout.trim()}` : "",
    e.continue_previous ? "从上一段视频实际末帧接演" : `起始状态：${e.continuity_state.entry.trim()}`,
    !e.continue_previous && e.start_framing?.trim() ? `起始构图：${e.start_framing.trim()}` : "",
    `结束状态：${e.continuity_state.exit.trim()}`,
    e.end_framing?.trim() ? `结束构图：${e.end_framing.trim()}` : "",
    !e.continue_previous && e.handoff?.incoming && e.handoff.incoming !== e.continuity_state.entry ? "本段入点：" + e.handoff.incoming : "",
    u && e.handoff?.outgoing && e.handoff.outgoing !== e.continuity_state.exit ? "本段出点：" + e.handoff.outgoing : "",
    s ? "入点进行中的动作：" + s : "",
    m ? "出点进行中的动作：" + m : "",
    e.continue_previous && t.shots[n - 1]?.handoff?.camera_through ? "承接摄影路线：" + t.shots[n - 1].handoff.camera_through : "",
    a?.continue_previous && e.handoff?.camera_through ? "交给下一段的摄影路线：" + e.handoff.camera_through : "",
    e.handoff?.camera_path ? "连续经过的空间路线：" + e.handoff.camera_path : "",
    e.camera_instruction.trim() ? `运镜：${e.camera_instruction.trim()}` : "",
    e.handoff?.sound_cue ? "开场环境底声：" + e.handoff.sound_cue : "",
    i ? "开场前 " + i + " 毫秒只保留底声" : "",
    o ? "结束前 " + o + " 毫秒只延续底声" : "",
    ...xt(t) ? [
      "声音方式：视频原声",
      ...e.speech.filter((d) => d.text.trim()).map((d) => {
        const p = t.materials.find((lt) => lt.id === d.character_id), pt = d.kind === "narration" ? "旁白" : p?.name || d.offscreen_speaker || d.character_id, E = d.kind === "narration" ? t.narrator_voice : p?.voice;
        return `${d.start_time}秒，${pt}（${d.kind === "narration" || d.speaker_mode === "offscreen" ? "画外" : "出镜"}）：${d.text}${E ? `；声线：${E}` : ""}`;
      })
    ] : []
  ]);
}
function ct(t) {
  return t.filter(Boolean).join(`
`);
}
function be(t, e) {
  return $([
    ...t.references.filter(
      (n) => n.kind === "image" && e.reference_keys.includes(n.key)
    ),
    ...P(t, "image")
  ]);
}
function Se(t, e) {
  return $([
    ...t.references.filter(
      (n) => n.kind === "video" && e.reference_keys.includes(n.key)
    ),
    ...P(t, "video")
  ]);
}
const dt = {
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
function P(t, e) {
  const n = dt[e];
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
function Ie(t) {
  return Y(t)?.materials || [];
}
function mt(t, e) {
  return t.find((n) => n.id === e && n.type === "power" && n.outputType === "setting");
}
function ft(t, e, n) {
  let r;
  for (const i of e) {
    if ((i.logicalTo || i.to) !== n || i.executionMode === "manual") continue;
    const o = mt(t, i.logicalFrom || i.from);
    if (o) {
      if (r && r.id !== o.id) return;
      r = o;
    }
  }
  return r;
}
function un(t, e, n, r, i) {
  return t.find((o) => G(o.power, o.kind, o.outputType) && o.composerDraft?.promptContent?.parts.some(
    (s) => s.type === "reference" && s.ref_type === "asset" && s.ref_id === r && s.ref_content_selection?.kind === "unit" && s.ref_content_selection.ids.length === 1 && s.ref_content_selection.ids[0] === i
  ) && ft(t, e, o.id)?.id === n);
}
function cn(t, e, n) {
  const r = /* @__PURE__ */ new Map(), i = ft(t, e, n);
  if (!i) return r;
  for (const o of t) {
    const s = o.storyboardItem;
    s?.sourceNodeId === i.id && ["character", "scene", "prop"].includes(s.itemType) && r.set(ut(s.itemType, s.itemId), o);
  }
  return r;
}
function dn(t, e) {
  const n = t.storyboardItem;
  if (!n || !["character", "scene", "prop"].includes(n.itemType) || !t.asset && !t.resultRef && t.resultOutput == null)
    return "";
  const r = mt(e, n.sourceNodeId);
  if (!r) return "";
  const i = Ie(r).find(
    (a) => a.id === n.itemId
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
  g as $,
  at as A,
  zt as B,
  Ge as C,
  Ke as D,
  je as E,
  Ue as F,
  Bt as G,
  it as H,
  dn as I,
  tn as J,
  We as K,
  Ye as L,
  Qe as M,
  en as N,
  Xe as O,
  Jt as P,
  Ce as Q,
  mt as R,
  an as S,
  nn as T,
  ze as U,
  Mt as V,
  Ee as W,
  Le as X,
  Fe as Y,
  Z,
  Kt as _,
  Qt as a,
  on as a0,
  Je as a1,
  qe as a2,
  Q as a3,
  Oe as a4,
  jt as b,
  rn as c,
  De as d,
  tt as e,
  ve as f,
  Ae as g,
  Me as h,
  Ve as i,
  Pe as j,
  Pt as k,
  Ne as l,
  I as m,
  Be as n,
  W as o,
  cn as p,
  ut as q,
  un as r,
  ft as s,
  vt as t,
  Re as u,
  $e as v,
  sn as w,
  He as x,
  Ze as y,
  Ht as z
};
