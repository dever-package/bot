import { W as l, ak as f, au as U, av as G, R as q, T as gt, o as Y, aw as ht, ax as kt, ay as A, az as bt, aA as St, V as It, aB as Tt, aC as Rt, aD as W, a0 as xt, aE as D, U as wt } from "./asset-audio-preview-eD63e1sE.js";
import { g as Nt, h as Ct, y as At, j as I, l as vt, m as X } from "./space-assistant-layout-B9KyeCM0.js";
import { s as H } from "./space-content-view-QIkyjVNU.js";
function Ce(t, e) {
  return (t?.outputType === "setting" || t?.outputType === "storyboard") && e?.outputType === "storyboard" ? "structure" : "media";
}
const Bt = "story-compose-";
function Mt(t) {
  return t.purpose ? t.purpose : t.id.startsWith("script-item-edge-") || t.id.startsWith("script-compose-edge-") || t.id.startsWith(Bt) ? "dependency" : t.id.startsWith("script-edge-") ? "structure" : "media";
}
function Ae(t) {
  return Mt(t) === "media";
}
function ve(t, e, n) {
  const r = new Map(n.map((i) => [i.id, i])), o = new Set(t.map((i) => i.id));
  return [
    ...t.flatMap((i) => {
      if (!e.has(i.id))
        return [i];
      const s = r.get(i.id);
      return s ? [s] : [];
    }),
    ...n.filter((i) => !o.has(i.id))
  ];
}
const Pt = [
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
function Be(t) {
  const e = Math.round(t * 10) / 10;
  return Number.isInteger(e) ? e.toString() : e.toFixed(1);
}
function Me() {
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
function Pe(t) {
  const e = l(t);
  if (Number(e.version || 0) !== 3)
    return;
  const n = Array.isArray(e.clips) ? e.clips.map(V).filter(Boolean) : [], r = l(e.settings), o = Array.isArray(e.audioTracks ?? e.audio_tracks) ? (e.audioTracks ?? e.audio_tracks).map(K).filter(Boolean) : [], i = l(e.storyboardBaseline);
  return {
    version: 3,
    ...Array.isArray(i.clips) && Array.isArray(i.audioTracks) ? {
      storyboardBaseline: {
        clips: i.clips.map(V).filter(Boolean),
        audioTracks: i.audioTracks.map(K).filter(Boolean)
      }
    } : {},
    clips: n,
    audioTracks: o,
    settings: {
      resolution: d(r.resolution) || "auto",
      fps: y(r.fps, 0, 120, 0)
    }
  };
}
function Ee(t) {
  const e = t.clips.reduce(
    (r, o) => r + Math.max(0, o.duration),
    0
  ), n = t.clips.reduce((r, o, i) => i >= t.clips.length - 1 || o.transitionToNext.type === "none" ? r : r + o.transitionToNext.durationMs / 1e3, 0);
  return Math.max(0, e - n);
}
function $e(t) {
  const e = t.clips.flatMap(
    (r, o) => J(r).map(
      (i) => `${r.title || `镜头 ${o + 1}`}：${i}`
    )
  ), n = t.audioTracks.flatMap(
    (r, o) => r.audio ? [] : [`全片声音 ${o + 1}：缺少音频素材`]
  );
  return [...e, ...n];
}
function J(t) {
  const e = [];
  t.visualVideo || e.push("缺少镜头视频素材");
  for (const n of t.speechTracks)
    n.audio || e.push(`语音“${n.text}”缺少音频素材`);
  for (const n of t.subtitleTracks)
    n.speechId && !t.speechTracks.some((r) => r.id === n.speechId) && e.push(`字幕“${n.text}”未找到对应语音`);
  return [...new Set(e)];
}
function Et(t) {
  return t ? `${t.assetId}:${t.versionId}` : "";
}
function Oe(t) {
  return t ? [
    Et(t),
    Number(t.mediaIndex || 0),
    t.mediaUrl || ""
  ].join(":") : "";
}
function V(t) {
  const e = l(t), n = d(e.id);
  if (!n)
    return null;
  const r = N(
    e.visualVideo ?? e.visual_video
  ), o = N(
    e.originalAudioSource ?? e.original_audio_source
  ), i = l(
    e.transitionToNext ?? e.transition_to_next
  ), s = Array.isArray(e.speechTracks ?? e.speech_tracks) ? (e.speechTracks ?? e.speech_tracks).map(Ot).filter(Boolean) : [], a = Array.isArray(
    e.subtitleTracks ?? e.subtitle_tracks
  ) ? (e.subtitleTracks ?? e.subtitle_tracks).map($t).filter(Boolean) : [], c = Kt(i.type), p = Math.round(y(i.soundLeadMs ?? i.sound_lead_ms, 0, 900, 0)), u = d(e.sourceEdgeId ?? e.source_edge_id), m = {
    id: n,
    title: d(e.title) || r?.label || "镜头",
    ...u ? { sourceEdgeId: u } : {},
    ...r ? { visualVideo: r } : {},
    ...o ? { originalAudioSource: o } : {},
    duration: Dt(e.duration),
    originalVolume: y(
      e.originalVolume ?? e.original_volume,
      0,
      1,
      1
    ),
    speechTracks: s,
    subtitleTracks: a,
    useOriginalVideo: Q(
      e.useOriginalVideo ?? e.use_original_video
    ),
    blockingIssues: [],
    transitionToNext: {
      type: c,
      ...c === "none" && p >= 100 ? { soundLeadMs: p } : {},
      durationMs: c === "none" ? 0 : y(
        i.durationMs ?? i.duration_ms,
        100,
        5e3,
        500
      )
    }
  };
  return m.blockingIssues = J(m), m;
}
function $t(t) {
  const e = l(t), n = d(e.id), r = d(e.text);
  if (!n || !r)
    return null;
  const o = d(e.source) === "speech" ? "speech" : "caption", i = d(e.speechId ?? e.speech_id), s = f(e.endTime ?? e.end_time);
  return {
    id: n,
    text: r,
    startTime: Math.max(0, f(e.startTime ?? e.start_time)),
    ...s > 0 ? { endTime: s } : {},
    ...i ? { speechId: i } : {},
    source: o
  };
}
function Ot(t) {
  const e = l(t), n = d(e.id);
  if (!n)
    return null;
  const r = N(e.audio), o = d(e.kind) === "narration" ? "narration" : "dialogue", i = d(e.characterId ?? e.character_id);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, f(e.startTime ?? e.start_time)),
    sourceStart: Math.max(0, f(e.sourceStart ?? e.source_start)),
    fit: Z(e.fit, "trim"),
    kind: o,
    ...i ? { characterId: i } : {},
    text: d(e.text),
    volume: y(e.volume, 0, 1, 1)
  };
}
function K(t) {
  const e = l(t), n = d(e.id);
  if (!n)
    return null;
  const r = N(e.audio), o = d(e.kind) === "narration" ? "narration" : "music";
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, f(e.startTime ?? e.start_time)),
    sourceStart: Math.max(0, f(e.sourceStart ?? e.source_start)),
    kind: o,
    volume: y(e.volume, 0, 1, o === "music" ? 0.35 : 1),
    fit: Z(e.fit, o === "music" ? "trim" : "strict"),
    loop: o === "music" && Q(e.loop),
    fadeOut: y(
      e.fadeOut ?? e.fade_out,
      0,
      10,
      o === "music" ? 1 : 0
    )
  };
}
function Z(t, e) {
  return d(t) === "strict" ? "strict" : d(t) === "trim" ? "trim" : e;
}
function Dt(t) {
  return Math.max(0, f(t));
}
function N(t) {
  const e = l(t), n = f(e.assetId ?? e.asset_id), r = f(e.versionId ?? e.version_id);
  if (!n || !r)
    return;
  const o = Vt(
    e.mediaItems ?? e.media_items ?? e.refMediaItems ?? e.ref_media_items
  );
  return {
    assetId: n,
    versionId: r,
    label: d(e.label),
    ...f(e.mediaIndex ?? e.media_index) > 0 ? { mediaIndex: f(e.mediaIndex ?? e.media_index) } : {},
    ...d(e.mediaUrl ?? e.media_url) ? { mediaUrl: d(e.mediaUrl ?? e.media_url) } : {},
    ...d(
      e.mediaThumbnail ?? e.media_thumbnail ?? e.thumbnail ?? e.poster
    ) ? {
      mediaThumbnail: d(
        e.mediaThumbnail ?? e.media_thumbnail ?? e.thumbnail ?? e.poster
      )
    } : {},
    ...o.length ? { mediaItems: o } : {}
  };
}
function Vt(t) {
  if (!Array.isArray(t))
    return [];
  const e = [], n = /* @__PURE__ */ new Set();
  for (const r of t) {
    const o = l(r), i = d(o.url), s = f(o.index);
    if (!i && s <= 0)
      continue;
    const a = s > 0 ? `index:${s}` : `url:${i}`;
    n.has(a) || (n.add(a), e.push({
      url: i,
      index: s > 0 ? s : 0,
      ...d(o.usage) ? { usage: d(o.usage) } : {}
    }));
  }
  return e;
}
function Kt(t) {
  const e = d(t);
  return Pt.some(
    (n) => n.options.some((r) => r.key === e)
  ) ? e : "none";
}
function d(t) {
  return String(t ?? "").trim();
}
function y(t, e, n, r) {
  const o = Number(t);
  return Number.isFinite(o) ? Math.min(n, Math.max(e, o)) : r;
}
function Q(t) {
  return t === !0 || t === 1 || t === "1" || t === "true";
}
function tt(t) {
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
function Ft(t) {
  const e = Number(t);
  return Number.isFinite(e) && e > 0 ? Math.round(e) : void 0;
}
function De({
  nodeRunTiming: t,
  runCreatedAt: e,
  currentStartedAt: n,
  now: r = Date.now()
}) {
  return S(t?.startedAt) ?? S(e) ?? S(n) ?? r;
}
function R(t) {
  const e = Math.max(0, Math.floor(t / 1e3)), n = e % 60, r = Math.floor(e / 60), o = r % 60, i = Math.floor(r / 60);
  return i > 0 ? `${i}:${x(o)}:${x(n)}` : `${x(r)}:${x(n)}`;
}
function Ve(t, e, n) {
  const r = R(t);
  if (!e)
    return {
      elapsed: `用时 ${r}`,
      estimate: "",
      tooltip: `本次运行总耗时 ${r}`
    };
  const o = Ft(n);
  if (!o)
    return {
      elapsed: `已用 ${r}`,
      estimate: "剩余估算中",
      tooltip: `已运行 ${r}，暂无历史平均用时，无法估算剩余时间`
    };
  const i = t >= o ? `已超预计 ${R(t - o)}` : `剩余约 ${R(o - t)}`;
  return {
    elapsed: `已用 ${r}`,
    estimate: i,
    tooltip: `已运行 ${r}，历史平均约 ${R(o)}，${i}`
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
function x(t) {
  return String(t).padStart(2, "0");
}
function Ke(t) {
  const e = Number(t.execution_id || 0);
  if (e > 0)
    return `execution:${e}`;
  const n = Number(t.run_id || 0);
  return n > 0 ? `run:${n}` : `request:${String(t.request_id || "")}`;
}
function Fe(t) {
  const e = String(t.status || "").trim();
  return e ? Nt(e) || Ct(e) : !1;
}
function je(t) {
  if (!t)
    return "";
  const e = String(
    t.status || t.result?.status || ""
  ).trim();
  return e ? I(e) : "";
}
function jt(t) {
  const e = String(t || "").trim();
  return !!e && At(e);
}
function ze(t, e) {
  const n = t.target_node_ids || [];
  if (!jt(t.status) || n.length === 0)
    return !1;
  const r = Number(t.canvas_id || 0), o = Number(t.asset_cate_id || 0), i = r ? [e[String(r)]].filter(Boolean) : Object.values(e).filter(
    (s) => !o || s.assetCateId === o
  );
  return i.length > 0 && i.every((s) => {
    const a = new Set(s.nodes.map((c) => c.id));
    return n.every((c) => !a.has(c));
  });
}
function Le(t) {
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
    node_results: et(
      t?.node_results || e.node_results
    ),
    pending_node: P(
      t?.pending_node || e.pending_node
    ),
    execution_plan: Ut(t?.execution_plan),
    node_runs: Array.isArray(t?.node_runs) ? t.node_runs.map(Yt).filter((r) => !!r) : []
  };
}
function P(t) {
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
    runTiming: tt(t.run_timing)
  } : null;
}
function et(t) {
  return Array.isArray(t) ? t.map(P).filter((e) => !!e) : [];
}
function Ue(t, e = "") {
  if (!t || typeof t != "object")
    return null;
  const n = String(e || "").trim(), r = et(t.node_results), o = n ? r.find((i) => i.node_key === n) : r[0];
  return o || P(
    n && !String(t.node_key || "").trim() ? { ...t, node_key: n } : t
  );
}
function nt(t) {
  return t ? ot(
    t.error,
    t.result?.error,
    t.output?.error
  ) : "";
}
function zt(t) {
  if (!t)
    return "";
  const e = [...t.node_results || []].reverse().find((n) => I(
    n.status || n.result?.status
  ) === "fail");
  return ot(
    nt(e),
    t.output?.error,
    t.error
  );
}
function Ge(t, e = "节点运行失败") {
  return rt(
    nt(t),
    e
  );
}
function qe(t, e = "画布运行失败") {
  return rt(zt(t), e);
}
function rt(t, e = "运行失败") {
  const n = _(t);
  return n ? n.includes("InputImageSensitiveContentDetected") || n.includes("PrivacyInformation") ? "参考图片可能包含真人或隐私信息，请更换参考图后重试。" : n.includes("资产当前版本已变化") ? "引用的资产版本已变化，请刷新画布后重试。" : n.length > 500 ? `${n.slice(0, 497)}...` : n : e;
}
function Lt(...t) {
  for (const e of t) {
    const n = _(e);
    if (n)
      return n;
  }
  return "";
}
const it = /* @__PURE__ */ new Set([
  "画布运行失败",
  "节点运行失败",
  "节点执行失败",
  "运行失败",
  "执行出错"
]);
function Ye(t) {
  return it.has(_(t));
}
function We(t) {
  const e = _(t);
  return e.includes("运行已取消") || e.includes("运行已停止");
}
function ot(...t) {
  let e = "";
  for (const n of t) {
    const r = _(n);
    if (r && (e ||= r, !it.has(r)))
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
  const e = t, n = Lt(e.error, e.message, e.msg);
  if (n)
    return n;
  const r = _(e.code), o = _(e.detail);
  return [r, o].filter(Boolean).join(": ");
}
function Ut(t) {
  if (!t || typeof t != "object")
    return null;
  const e = Array.isArray(t.nodes) ? t.nodes.map(Gt).filter((r) => !!r) : [], n = Array.isArray(t.edges) ? t.edges.map(qt).filter((r) => !!r) : [];
  return {
    nodes: e,
    edges: n,
    incoming: F(t.incoming),
    outgoing: F(t.outgoing),
    order: Array.isArray(t.order) ? t.order.map((r) => String(r || "")).filter(Boolean) : e.map((r) => r.id)
  };
}
function Gt(t) {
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
function F(t) {
  const e = /* @__PURE__ */ new Map();
  if (!t || typeof t != "object" || Array.isArray(t))
    return e;
  for (const [n, r] of Object.entries(t)) {
    const o = Array.isArray(r) ? r.map((i) => String(i || "")).filter(Boolean) : [];
    e.set(String(n), o);
  }
  return e;
}
function Yt(t) {
  const e = String(t?.node_key || ""), n = Number(t?.node_run_id || 0);
  return !e || n <= 0 ? null : {
    node_run_id: n,
    node_id: Number(t?.node_id || 0),
    node_key: e,
    node_type: String(t?.node_type || ""),
    status: I(t?.status),
    persists_result: !!t?.persists_result,
    runTiming: tt(t?.run_timing)
  };
}
const w = "primary_text", Wt = /* @__PURE__ */ new Set([
  "prompt",
  "input",
  "textarea",
  "text",
  "string"
]), Xt = /* @__PURE__ */ new Set([
  "text",
  "llm",
  "rich",
  "richtext",
  "document"
]), h = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Ht(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const r of t) {
    const o = String(r.key || "").trim(), i = String(r.type || "").trim().toLowerCase(), s = String(r.value_type || "string").trim().toLowerCase();
    !o || h.has(o) || e.has(o) || !Wt.has(i) || s === "number" || (e.add(o), n.push(o === r.key ? r : { ...r, key: o }));
  }
  return n;
}
function Jt(t, e, n) {
  const r = n.trim(), o = g(e?.paramBindings);
  return Ht(t).filter(
    (i) => ct(o, i.key, r)
  );
}
function Xe(t, e, n) {
  return ct(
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
function Qt(t) {
  const e = Zt(t);
  return e ? { kind: "automatic", targetParamKey: e } : t.length > 1 ? { kind: "choose", params: t } : { kind: "unavailable" };
}
function He(t, e, n = !1) {
  const r = (e?.length || 0) + (n ? 1 : 0);
  if (t) {
    let o = r;
    (t.purpose === "storyboard_lyrics" && n || t.purpose !== "storyboard_lyrics" && t.targetParamKey && e?.some((s) => s.key === t.targetParamKey)) && (o -= 1);
    const i = !!(e && o > 0);
    return {
      label: t.label,
      interactive: i,
      showChevron: i,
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
function Je(t, e, n) {
  const r = g(e?.paramBindings), o = new Set(
    Object.values(r || {}).map((c) => c.sourceNodeId)
  ), i = [
    ...new Set(t.map((c) => c.trim()).filter(Boolean))
  ].filter((c) => !o.has(c));
  if (i.length !== 1)
    return;
  const s = i[0], a = Qt(
    Jt(n, e, s)
  );
  return a.kind === "automatic" ? { sourceNodeId: s, targetParamKey: a.targetParamKey } : void 0;
}
function te(t) {
  return M(t.type) === "prompt" || M(t.key) === "prompt" ? "提示词" : String(t.name || "").trim() || "文本参数";
}
function Ze(t) {
  return !t || t.outputType === "setting" || t.outputType === "storyboard" ? !1 : t.type === "agent" ? !0 : t.type === "power" ? !vt(t.power, t.kind, t.outputType) && v(t.power?.kind, t.kind, t.outputType) : t.type === "asset" ? v(t.asset?.kind, t.kind, t.outputType) : v(t.kind, t.outputType);
}
function Qe(t) {
  return !!(t?.type === "power" && t.composerDraft?.storyboardWorkType === "mv" && X(t.power, t.kind, t.outputType));
}
function g(t) {
  const e = j(t), n = [];
  for (const [r, o] of Object.entries(e)) {
    const i = r.trim(), s = j(o), a = String(
      s.sourceNodeId ?? s.source_node_id ?? ""
    ).trim(), c = String(
      s.sourceOutput ?? s.source_output ?? w
    ).trim().toLowerCase();
    !i || h.has(i) || !a || c !== w || n.push([
      i,
      {
        sourceNodeId: a,
        sourceOutput: w
      }
    ]);
  }
  return n.length > 0 ? Object.fromEntries(n) : void 0;
}
function tn(t) {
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
function ee(t, e, n) {
  const r = e.trim(), o = n.trim();
  return !r || h.has(r) || !o ? t : {
    ...t,
    paramBindings: {
      ...g(t.paramBindings) || {},
      [r]: {
        sourceNodeId: o,
        sourceOutput: w
      }
    }
  };
}
function en(t, e, n) {
  const r = e.trim();
  if (!r)
    return t;
  const o = n.trim();
  return !o || h.has(o) ? t : ee(
    at(t, r),
    o,
    r
  );
}
function ne(t, e, n = []) {
  const r = e.trim(), o = g(t?.paramBindings);
  if (!r || !o)
    return;
  const i = Object.entries(o).filter(([, c]) => c.sourceNodeId === r).map(([c]) => c).sort();
  if (i.length === 0)
    return;
  const s = new Map(
    n.map((c) => [c.key.trim(), te(c)])
  ), a = i.map(
    (c) => s.get(c) || "文本参数"
  );
  return {
    targetParamKeys: i,
    targetParamKey: i.length === 1 ? i[0] : void 0,
    label: a.length === 1 ? a[0] : `${a[0]} +${a.length - 1}`
  };
}
function nn(t, e, n = []) {
  const r = e.trim();
  if (r && String(t?.storyboardLyricsSourceNodeId || "").trim() === r)
    return {
      purpose: "storyboard_lyrics",
      targetParamKeys: [],
      label: "歌词"
    };
  const o = ne(t, r, n);
  return o ? { ...o, purpose: "param" } : void 0;
}
function rn(t, e) {
  const n = e.trim();
  if (!n)
    return t;
  const r = st(t, n);
  return r.storyboardLyricsSourceNodeId === n ? r : { ...r, storyboardLyricsSourceNodeId: n };
}
function st(t, e) {
  const n = e.trim(), r = g(t.paramBindings);
  if (!n || !r)
    return t;
  const o = Object.fromEntries(
    Object.entries(r).filter(
      ([, i]) => i.sourceNodeId !== n
    )
  );
  return Object.keys(o).length === Object.keys(r).length ? t : re(t, o);
}
function at(t, e) {
  const n = e.trim();
  if (!n)
    return t;
  const r = st(t, n);
  if (String(r.storyboardLyricsSourceNodeId || "").trim() !== n)
    return r;
  const { storyboardLyricsSourceNodeId: o, ...i } = r;
  return i;
}
function on(t, e) {
  if (e.size === 0)
    return t;
  let n = !1;
  const r = t.map((o) => {
    let i = o.composerDraft;
    if (!i?.paramBindings && !i?.storyboardLyricsSourceNodeId)
      return o;
    for (const s of e)
      i = at(i, s);
    return i === o.composerDraft ? o : (n = !0, { ...o, composerDraft: i });
  });
  return n ? r : t;
}
function M(t) {
  return String(t || "").trim().toLowerCase();
}
function v(...t) {
  const e = t.map(M).find(Boolean) || "";
  return Xt.has(e);
}
function re(t, e) {
  const { paramBindings: n, ...r } = t;
  return Object.keys(e).length > 0 ? { ...r, paramBindings: e } : r;
}
function ct(t, e, n) {
  const r = e.trim(), o = n.trim();
  if (!r || h.has(r) || !o)
    return !1;
  const i = t?.[r];
  return !i || i.sourceNodeId === o;
}
function j(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
const ut = [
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
], ie = new Map(
  ut.map((t) => [t.key, t])
), sn = ut.map(({ key: t, label: e, description: n }) => ({
  key: t,
  label: e,
  description: n
}));
function dt(t) {
  return ie.get(
    String(t || "").trim()
  );
}
function an(t, e = "") {
  const n = se(t), r = b(n.key), o = dt(
    r || oe(e)
  );
  if (!o)
    return r ? {
      key: r,
      label: b(n.label),
      description: b(n.description)
    } : void 0;
  const i = b(n.label), s = b(n.description);
  return {
    key: o.key,
    label: o.key === "import" && i === "导入" ? o.label : i || o.label,
    description: o.key === "import" && s === "导入资产并连接到当前节点。" ? o.description : s || o.description
  };
}
function cn(t, e) {
  if (t.type !== "function")
    return !1;
  const n = dt(t.functionOption?.key);
  return !!(n && (!e || n.key === e));
}
function oe(t) {
  const e = t.trim();
  return e === "开始" ? "start" : e === "导入" || e === "引用" ? "import" : e === "展示" ? "display" : e.includes("保存") ? "save" : "";
}
function se(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function b(t) {
  return typeof t == "string" ? t.trim() : "";
}
function mt(t, e) {
  return `${t}:${e}`;
}
const ae = [
  "characters",
  "scenes",
  "props"
], un = [
  B("characters", "角色组", "character", 0),
  B("scenes", "场景组", "scene", 1),
  B("props", "道具组", "prop", 2),
  {
    key: "shot_images",
    title: "镜头参考图组",
    itemType: "shot_image",
    powerKind: "image",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: ae,
    layoutIndex: 0,
    enabled: U,
    items: de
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
    enabled: G,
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
    enabled: q,
    items: me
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
    enabled: gt,
    items: pe
  }
];
function ce(t) {
  return t?.continue_previous || t?.match_previous && t.handoff?.match_action;
}
function ue(t) {
  const e = bt(t);
  return t.shots.map((n, r) => {
    const o = St(n), { start: i, end: s } = Y(t.shots, r, t.chapter_boundary?.connection === "continue"), a = i && i.shotId !== n.id ? i.shotId : void 0, c = t.shots[r + 1], p = c?.match_previous && c.handoff?.match_action ? "first_last" : n.shot_image_mode, u = i && !a ? [i] : [];
    return p === "first_last" && u.push(s), {
      type: "shot",
      visualContext: $(t, A(t, n)),
      id: n.id,
      title: "镜头 " + (n.order || r + 1),
      prompt: be(t, n, r),
      dependencyItems: a ? [{ type: "shot", id: a }] : [],
      referenceItems: u.map((m) => E(m.shotId, m.role)),
      externalReferences: Te(t, n),
      paramValues: {
        aspectRatio: t.aspect_ratio,
        duration: o
      },
      shotId: n.id,
      shotImageMode: p,
      sharedStartShotId: a,
      shotDuration: o,
      requiredDurationValues: e,
      continuityAnchor: n.continuity_anchor
    };
  });
}
function E(t, e) {
  return { type: "shot_image", id: xt(t, e) };
}
function de(t, e) {
  const n = t.shots.flatMap((i, s) => {
    const a = s === 0 && t.chapter_boundary?.connection === "continue", { start: c } = Y(t.shots, s, a);
    return (c?.shotId === i.id ? ["start", "end"] : ["end"]).map((u) => {
      const m = u === "end" ? "last_frame" : "first_frame", k = ge(t, i, s, u, a);
      return {
        ...E(i.id, u),
        visualContext: $(t, A(t, i)),
        title: "镜头 " + (i.order || s + 1) + " " + kt[m],
        prompt: ke(i, u, t.shots[s + 1]?.continue_previous === !0),
        ...k,
        paramValues: { aspectRatio: t.aspect_ratio },
        shotId: i.id,
        shotImageMode: m,
        frameRole: u,
        frameMediaItems: ht(m)
      };
    });
  });
  if (!G(t)) return n;
  const r = new Set(t.shots.filter(
    (i, s) => i.shot_image_mode === "first_last" || t.shots[s + 1]?.match_previous && t.shots[s + 1]?.handoff?.match_action
  ).map((i) => i.id)), o = new Set(n.filter(
    (i) => i.frameRole === "start" || r.has(i.shotId) || !!e?.requiredEndShotIds?.has(i.shotId)
  ).map((i) => i.id));
  for (const i of [...n].reverse())
    if (o.has(i.id))
      for (const s of i.dependencyItems) o.add(s.id);
  return n.filter((i) => o.has(i.id));
}
function B(t, e, n, r) {
  return {
    key: t,
    title: e,
    itemType: n,
    powerKind: "image",
    outputType: "general",
    direction: "upstream",
    layoutIndex: r,
    enabled: (o, i) => U(o) && o.materials.some(z(n, i)),
    items: (o, i) => o.materials.filter(z(n, i)).map((s) => {
      const a = Se(
        o,
        s
      );
      return {
        type: n,
        id: s.id,
        title: s.name,
        prompt: _e(s),
        visualContext: $(o, [s]),
        externalReferences: a
      };
    })
  };
}
function z(t, e) {
  return (n) => n.type === t && !e?.settingItemKeys?.has(
    mt(n.type, n.id)
  );
}
function me(t) {
  const e = t.narrator_voice.trim();
  return [...It(t).map(({ speech: r, shotId: o }, i) => ({
    type: "speech",
    id: r.id,
    title: `旁白 ${i + 1}`,
    prompt: r.text.trim(),
    ...e ? { paramValues: { voice: e } } : {},
    shotId: o,
    speechId: r.id,
    speechKind: "narration",
    startTime: r.start_time
  })), ...t.shots.flatMap(
    (r, o) => r.speech.filter((i) => i.kind === "dialogue" && i.text.trim()).map((i, s) => {
      const a = fe(t, i);
      return {
        type: "speech",
        id: i.id,
        title: le(
          t,
          i,
          r.order || o + 1,
          s
        ),
        prompt: i.text.trim(),
        ...a ? { paramValues: { voice: a } } : {},
        shotId: r.id,
        speechId: i.id,
        characterId: i.character_id,
        speechKind: i.kind,
        speakerMode: i.speaker_mode,
        startTime: i.start_time,
        shotDuration: r.duration
      };
    })
  )];
}
function fe(t, e) {
  return e.kind === "narration" ? t.narrator_voice.trim() : (t.materials.find(
    (n) => n.type === "character" && n.id === e.character_id
  )?.voice || "").trim();
}
function pe(t) {
  return t.shots.flatMap((e, n) => {
    const r = Tt(e);
    return r.length ? [
      {
        type: "subtitle",
        id: e.id,
        title: `镜头 ${e.order || n + 1} 字幕`,
        prompt: r.map((o) => o.text).join(" / "),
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
function le(t, e, n, r) {
  if (e.kind === "narration")
    return `镜头 ${n} 旁白 ${r + 1}`;
  const o = t.materials.find(
    (i) => i.type === "character" && i.id === e.character_id
  );
  return `镜头 ${n} ${o?.name || e.offscreen_speaker || "角色"}配音`;
}
function $(t, e) {
  return JSON.stringify([
    t.visual_mode,
    t.style_prompt.trim(),
    e.map((n) => [n.id, n.type, n.name, n.prompt.trim()])
  ]);
}
function _e(t) {
  return t.prompt.trim() || `${t.name}素材`;
}
function ye(t) {
  return t.map((e) => ({
    type: e.type,
    id: e.id
  }));
}
function ge(t, e, n, r, o) {
  const i = Rt(
    t.shots,
    n,
    r,
    t.materials
  ), s = !o && i.anchorID && i.anchorFrameRole ? E(i.anchorID, i.anchorFrameRole) : void 0, a = new Set(o ? e.material_ids : i.materialIDs), c = A(t, e).filter(
    (u) => a.has(u.id)
  ), p = he(
    t,
    o ? e.reference_keys : i.referenceKeys,
    o || i.includeGlobalReferences,
    c
  );
  return {
    dependencyItems: s ? [s] : [],
    referenceItems: [...s ? [s] : [], ...ye(c)],
    externalReferences: p
  };
}
function he(t, e, n, r) {
  const o = new Set(
    r.flatMap((s) => s.reference_keys)
  );
  if (r.length)
    for (const s of C(t, "image"))
      o.add(s.key);
  const i = new Set(e);
  return O(
    t.references.filter(
      (s) => s.kind === "image" && !o.has(s.key) && (pt.image.has(s.purpose) ? n : i.has(s.key))
    )
  );
}
function ke(t, e, n) {
  const r = W(t, e), o = e === "end" ? t.continuity_state.exit.trim() : t.continuity_state.entry.trim();
  return ft([
    t.spatial_layout.trim() ? `空间关系：${t.spatial_layout.trim()}` : "",
    `${e === "end" ? "尾帧" : "首帧"}状态：${o}`,
    r ? "静态构图：" + r : "",
    e === "end" && t.camera_instruction ? "本段摄影安排：" + t.camera_instruction : "",
    e === "end" && n && t.handoff?.outgoing && t.handoff.outgoing !== o ? "共享接点：" + t.handoff.outgoing : "",
    e === "end" && n && t.handoff?.outgoing_motion ? "接点进行中的动作：" + t.handoff.outgoing_motion : ""
  ]);
}
function be(t, e, n) {
  const r = W(e, "video"), o = D(t, n - 1), i = D(t, n), s = e.continue_previous || e.handoff?.match_action ? t.shots[n - 1]?.handoff?.outgoing_motion : "", a = t.shots[n + 1], c = ce(a), p = c ? e.handoff?.outgoing_motion : "";
  return ft([
    e.continue_previous ? "" : `画面内容：${e.description.trim()}`,
    r ? "镜内动作与声音：" + r : "",
    e.spatial_layout.trim() ? `空间关系：${e.spatial_layout.trim()}` : "",
    e.continue_previous ? "从上一段视频实际末帧接演" : `起始状态：${e.continuity_state.entry.trim()}`,
    !e.continue_previous && e.start_framing?.trim() ? `起始构图：${e.start_framing.trim()}` : "",
    `结束状态：${e.continuity_state.exit.trim()}`,
    e.end_framing?.trim() ? `结束构图：${e.end_framing.trim()}` : "",
    !e.continue_previous && e.handoff?.incoming && e.handoff.incoming !== e.continuity_state.entry ? "本段入点：" + e.handoff.incoming : "",
    c && e.handoff?.outgoing && e.handoff.outgoing !== e.continuity_state.exit ? "本段出点：" + e.handoff.outgoing : "",
    s ? "入点进行中的动作：" + s : "",
    p ? "出点进行中的动作：" + p : "",
    e.continue_previous && t.shots[n - 1]?.handoff?.camera_through ? "承接摄影路线：" + t.shots[n - 1].handoff.camera_through : "",
    a?.continue_previous && e.handoff?.camera_through ? "交给下一段的摄影路线：" + e.handoff.camera_through : "",
    e.handoff?.camera_path ? "连续经过的空间路线：" + e.handoff.camera_path : "",
    e.camera_instruction.trim() ? `运镜：${e.camera_instruction.trim()}` : "",
    e.handoff?.sound_cue ? "开场环境底声：" + e.handoff.sound_cue : "",
    o ? "开场前 " + o + " 毫秒只保留底声" : "",
    i ? "结束前 " + i + " 毫秒只延续底声" : "",
    ...wt(t) ? [
      "声音方式：视频原声",
      ...e.speech.filter((u) => u.text.trim()).map((u) => {
        const m = t.materials.find((yt) => yt.id === u.character_id), k = u.kind === "narration" ? "旁白" : m?.name || u.offscreen_speaker || u.character_id, T = u.kind === "narration" ? t.narrator_voice : m?.voice;
        return `${u.start_time}秒，${k}（${u.kind === "narration" || u.speaker_mode === "offscreen" ? "画外" : "出镜"}）：${u.text}${T ? `；声线：${T}` : ""}`;
      })
    ] : q(t) ? [
      "声音方式：独立配音（仅保留环境底声与动作音效，严禁生成人声对白）",
      ...e.speech.filter((u) => u.text.trim() && u.kind === "dialogue" && u.speaker_mode !== "offscreen").map((u) => {
        const k = t.materials.find((T) => T.id === u.character_id)?.name || u.offscreen_speaker || u.character_id;
        return `${u.start_time}秒，${k}自然做无声说话口型（不发人声）`;
      })
    ] : []
  ]);
}
function ft(t) {
  return t.filter(Boolean).join(`
`);
}
function Se(t, e) {
  return O([
    ...t.references.filter(
      (n) => n.kind === "image" && e.reference_keys.includes(n.key)
    ),
    ...C(t, "image")
  ]);
}
const Ie = {
  shot: 10,
  product: 20,
  brand_logo: 25,
  character: 30,
  prop: 40,
  scene: 50,
  visual_style: 60,
  brand_style: 70
};
function L(t) {
  return Ie[t.purpose] ?? 80;
}
function Te(t, e) {
  const n = t.references.filter(
    (s) => s.kind === "image" && e.reference_keys.includes(s.key)
  ).sort(
    (s, a) => L(s) - L(a)
  ), r = {
    character: 1,
    prop: 2,
    scene: 3
  }, i = [...A(t, e)].sort(
    (s, a) => (r[s.type] ?? 9) - (r[a.type] ?? 9)
  ).flatMap(
    (s) => t.references.filter(
      (a) => a.kind === "image" && s.reference_keys.includes(a.key)
    )
  );
  return O([
    ...n,
    ...i,
    ...C(t, "image"),
    ...t.references.filter(
      (s) => s.kind === "video" && e.reference_keys.includes(s.key)
    ),
    ...C(t, "video")
  ]);
}
const pt = {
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
function C(t, e) {
  const n = pt[e];
  return t.references.filter(
    (r) => r.kind === e && n.has(r.purpose)
  );
}
function O(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  for (const r of t)
    n.has(r.asset_id) || (n.add(r.asset_id), e.push(r));
  return e;
}
function Re(t) {
  return H(t)?.materials || [];
}
function lt(t, e) {
  return t.find((n) => n.id === e && n.type === "power" && n.outputType === "setting");
}
function _t(t, e, n) {
  let r;
  for (const o of e) {
    if ((o.logicalTo || o.to) !== n || o.executionMode === "manual") continue;
    const i = lt(t, o.logicalFrom || o.from);
    if (i) {
      if (r && r.id !== i.id) return;
      r = i;
    }
  }
  return r;
}
function dn(t, e, n, r, o) {
  return t.find((i) => X(i.power, i.kind, i.outputType) && i.composerDraft?.promptContent?.parts.some(
    (s) => s.type === "reference" && s.ref_type === "asset" && s.ref_id === r && s.ref_content_selection?.kind === "unit" && s.ref_content_selection.ids.length === 1 && s.ref_content_selection.ids[0] === o
  ) && _t(t, e, i.id)?.id === n);
}
function mn(t, e, n) {
  const r = /* @__PURE__ */ new Map(), o = _t(t, e, n);
  if (!o) return r;
  for (const i of t) {
    const s = i.storyboardItem;
    s?.sourceNodeId === o.id && ["character", "scene", "prop"].includes(s.itemType) && r.set(mt(s.itemType, s.itemId), i);
  }
  return r;
}
function fn(t, e) {
  const n = t.storyboardItem;
  if (!n || !["character", "scene", "prop"].includes(n.itemType) || !t.asset && !t.resultRef && t.resultOutput == null)
    return "";
  const r = lt(e, n.sourceNodeId);
  if (!r) return "";
  const o = Re(r).find(
    (a) => a.id === n.itemId
  );
  if (!o) return "此设定已移除；旧形象仍保留，请更新分镜引用";
  const i = t.asset?.version?.source?.story_setting;
  if (!i) return "此形象尚未绑定当前设定，请重新生成";
  if (i.name !== o.name || i.prompt !== o.prompt)
    return "设定已更新；当前显示旧形象，重新生成后用于后续制作";
  const s = H(r);
  return i.visual_mode !== s.visual_mode || i.aspect_ratio !== s.aspect_ratio || i.style_prompt_input !== s.style_prompt ? "全片画风或画幅已更新；当前显示旧形象，请重新生成" : "";
}
export {
  g as $,
  dt as A,
  jt as B,
  We as C,
  je as D,
  Le as E,
  qe as F,
  fn as G,
  Mt as H,
  at as I,
  nn as J,
  He as K,
  Xe as L,
  en as M,
  rn as N,
  Je as O,
  Qt as P,
  ve as Q,
  lt as R,
  un as S,
  on as T,
  ze as U,
  Pt as V,
  De as W,
  Ge as X,
  Ue as Y,
  tt as Z,
  Ft as _,
  te as a,
  an as a0,
  tn as a1,
  Ye as a2,
  nt as a3,
  Ve as a4,
  zt as b,
  sn as c,
  Ke as d,
  rt as e,
  Me as f,
  Be as g,
  Ee as h,
  Fe as i,
  $e as j,
  Et as k,
  Ae as l,
  R as m,
  Pe as n,
  J as o,
  mn as p,
  mt as q,
  dn as r,
  _t as s,
  Bt as t,
  Ce as u,
  Oe as v,
  cn as w,
  Ze as x,
  Qe as y,
  Jt as z
};
