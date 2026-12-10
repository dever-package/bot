import { at as _, aj as f, au as Z, T as B, av as Ie, aw as be, ax as Te, ay as O, az as Re, aA as ve, o as xe, aB as Ce, aC as Q, $ as we, W as G, U as Ne } from "./asset-audio-preview-Yb9NJ4pb.js";
import { g as Ae, h as Me, y as Be, j as w, l as Pe, m as ee } from "./space-assistant-layout-B9KyeCM0.js";
import { s as te } from "./space-content-view-BTouzMhP.js";
function wt(e, t) {
  return (e?.outputType === "setting" || e?.outputType === "storyboard") && t?.outputType === "storyboard" ? "structure" : "media";
}
const Ee = "story-compose-";
function Oe(e) {
  return e.purpose ? e.purpose : e.id.startsWith("script-item-edge-") || e.id.startsWith("script-compose-edge-") || e.id.startsWith(Ee) ? "dependency" : e.id.startsWith("script-edge-") ? "structure" : "media";
}
function Nt(e) {
  return Oe(e) === "media";
}
function At(e, t, n) {
  const r = new Map(n.map((o) => [o.id, o])), i = new Set(e.map((o) => o.id));
  return [
    ...e.flatMap((o) => {
      if (!t.has(o.id))
        return [o];
      const s = r.get(o.id);
      return s ? [s] : [];
    }),
    ...n.filter((o) => !i.has(o.id))
  ];
}
const $e = [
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
function Mt(e) {
  const t = Math.round(e * 10) / 10;
  return Number.isInteger(t) ? t.toString() : t.toFixed(1);
}
function Bt() {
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
function Pt(e) {
  const t = _(e);
  if (Number(t.version || 0) !== 3)
    return;
  const n = Array.isArray(t.clips) ? t.clips.map(q).filter(Boolean) : [], r = _(t.settings), i = Array.isArray(t.audioTracks ?? t.audio_tracks) ? (t.audioTracks ?? t.audio_tracks).map(Y).filter(Boolean) : [], o = _(t.storyboardBaseline);
  return {
    version: 3,
    ...Array.isArray(o.clips) && Array.isArray(o.audioTracks) ? {
      storyboardBaseline: {
        clips: o.clips.map(q).filter(Boolean),
        audioTracks: o.audioTracks.map(Y).filter(Boolean)
      }
    } : {},
    clips: n,
    audioTracks: i,
    settings: {
      resolution: d(r.resolution) || "auto",
      fps: I(r.fps, 0, 120, 0)
    }
  };
}
function Et(e) {
  const t = e.clips.reduce(
    (r, i) => r + Math.max(0, i.duration),
    0
  ), n = e.clips.reduce((r, i, o) => o >= e.clips.length - 1 || i.transitionToNext.type === "none" ? r : r + i.transitionToNext.durationMs / 1e3, 0);
  return Math.max(0, t - n);
}
function Ot(e) {
  const t = e.clips.flatMap(
    (r, i) => ne(r).map(
      (o) => `${r.title || `镜头 ${i + 1}`}：${o}`
    )
  ), n = e.audioTracks.flatMap(
    (r, i) => r.audio ? [] : [`全片声音 ${i + 1}：缺少音频素材`]
  );
  return [...t, ...n];
}
function ne(e) {
  const t = [];
  e.visualVideo || t.push("缺少镜头视频素材");
  for (const n of e.speechTracks)
    n.audio || t.push(`语音“${n.text}”缺少音频素材`);
  for (const n of e.subtitleTracks)
    n.speechId && !e.speechTracks.some((r) => r.id === n.speechId) && t.push(`字幕“${n.text}”未找到对应语音`);
  return [...new Set(t)];
}
function De(e) {
  return e ? `${e.assetId}:${e.versionId}` : "";
}
function $t(e) {
  return e ? [
    De(e),
    Number(e.mediaIndex || 0),
    e.mediaUrl || ""
  ].join(":") : "";
}
function q(e) {
  const t = _(e), n = d(t.id);
  if (!n)
    return null;
  const r = P(
    t.visualVideo ?? t.visual_video
  ), i = P(
    t.originalAudioSource ?? t.original_audio_source
  ), o = _(
    t.transitionToNext ?? t.transition_to_next
  ), s = Array.isArray(t.speechTracks ?? t.speech_tracks) ? (t.speechTracks ?? t.speech_tracks).map(Ke).filter(Boolean) : [], a = Array.isArray(
    t.subtitleTracks ?? t.subtitle_tracks
  ) ? (t.subtitleTracks ?? t.subtitle_tracks).map(Ve).filter(Boolean) : [], c = Fe(o.type), p = Math.round(I(o.soundLeadMs ?? o.sound_lead_ms, 0, 900, 0)), u = d(t.sourceEdgeId ?? t.source_edge_id), m = {
    id: n,
    title: d(t.title) || r?.label || "镜头",
    ...u ? { sourceEdgeId: u } : {},
    ...f(t.sourceStart ?? t.source_start) > 0 ? { sourceStart: f(t.sourceStart ?? t.source_start) } : {},
    ...r ? { visualVideo: r } : {},
    ...i ? { originalAudioSource: i } : {},
    duration: ze(t.duration),
    originalVolume: I(
      t.originalVolume ?? t.original_volume,
      0,
      1,
      1
    ),
    ...y(t.adrAlign ?? t.adr_align) ? { adrAlign: !0 } : {},
    speechTracks: s,
    subtitleTracks: a,
    useOriginalVideo: y(
      t.useOriginalVideo ?? t.use_original_video
    ),
    blockingIssues: [],
    transitionToNext: {
      type: c,
      ...c === "none" && y(o.carryRoomTone ?? o.carry_room_tone) ? { carryRoomTone: !0, ...y(o.reactionCut ?? o.reaction_cut) ? { reactionCut: !0 } : {} } : {},
      ...c === "none" && y(o.matchColor ?? o.match_color) ? { matchColor: !0 } : {},
      ...c === "none" && y(o.seamlessContinuation ?? o.seamless_continuation) ? { seamlessContinuation: !0 } : {},
      ...c === "none" && y(o.matchAmbientLevel ?? o.match_ambient_level) ? { matchAmbientLevel: !0 } : {},
      ...c === "none" && p >= 100 ? { soundLeadMs: p } : {},
      durationMs: c === "none" ? 0 : I(
        o.durationMs ?? o.duration_ms,
        100,
        5e3,
        500
      )
    }
  };
  return m.blockingIssues = ne(m), m;
}
function Ve(e) {
  const t = _(e), n = d(t.id), r = d(t.text);
  if (!n || !r)
    return null;
  const i = d(t.source) === "speech" ? "speech" : "caption", o = d(t.speechId ?? t.speech_id), s = f(t.endTime ?? t.end_time);
  return {
    id: n,
    text: r,
    startTime: Math.max(0, f(t.startTime ?? t.start_time)),
    ...s > 0 ? { endTime: s } : {},
    ...o ? { speechId: o } : {},
    source: i
  };
}
function Ke(e) {
  const t = _(e), n = d(t.id);
  if (!n)
    return null;
  const r = P(t.audio), i = d(t.kind) === "narration" ? "narration" : "dialogue", o = d(t.characterId ?? t.character_id), s = d(t.speechMasterId ?? t.speech_master_id), a = y(t.preNormalized ?? t.pre_normalized);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, f(t.startTime ?? t.start_time)),
    sourceStart: Math.max(0, f(t.sourceStart ?? t.source_start)),
    fit: re(t.fit, "trim"),
    kind: i,
    ...o ? { characterId: o } : {},
    ...s ? { speechMasterId: s } : {},
    ...a ? { preNormalized: !0 } : {},
    text: d(t.text),
    volume: I(t.volume, 0, 1, 1)
  };
}
function Y(e) {
  const t = _(e), n = d(t.id);
  if (!n)
    return null;
  const r = P(t.audio), i = d(t.kind) === "narration" ? "narration" : "music", o = d(t.speechMasterId ?? t.speech_master_id);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, f(t.startTime ?? t.start_time)),
    sourceStart: Math.max(0, f(t.sourceStart ?? t.source_start)),
    kind: i,
    ...o ? { speechMasterId: o } : {},
    volume: I(t.volume, 0, 1, i === "music" ? 0.35 : 1),
    fit: re(t.fit, i === "music" ? "trim" : "strict"),
    loop: i === "music" && y(t.loop),
    fadeOut: I(
      t.fadeOut ?? t.fade_out,
      0,
      10,
      i === "music" ? 1 : 0
    )
  };
}
function re(e, t) {
  return d(e) === "strict" ? "strict" : d(e) === "trim" ? "trim" : t;
}
function ze(e) {
  return Math.max(0, f(e));
}
function P(e) {
  const t = _(e), n = f(t.assetId ?? t.asset_id), r = f(t.versionId ?? t.version_id);
  if (!n || !r)
    return;
  const i = je(
    t.mediaItems ?? t.media_items ?? t.refMediaItems ?? t.ref_media_items
  );
  return {
    assetId: n,
    versionId: r,
    label: d(t.label),
    ...f(t.mediaIndex ?? t.media_index) > 0 ? { mediaIndex: f(t.mediaIndex ?? t.media_index) } : {},
    ...d(t.mediaUrl ?? t.media_url) ? { mediaUrl: d(t.mediaUrl ?? t.media_url) } : {},
    ...d(t.slicedLineId ?? t.sliced_line_id) ? { slicedLineId: d(t.slicedLineId ?? t.sliced_line_id) } : {},
    ...d(
      t.mediaThumbnail ?? t.media_thumbnail ?? t.thumbnail ?? t.poster
    ) ? {
      mediaThumbnail: d(
        t.mediaThumbnail ?? t.media_thumbnail ?? t.thumbnail ?? t.poster
      )
    } : {},
    ...i.length ? { mediaItems: i } : {}
  };
}
function je(e) {
  if (!Array.isArray(e))
    return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    const i = _(r), o = d(i.url), s = f(i.index);
    if (!o && s <= 0)
      continue;
    const a = s > 0 ? `index:${s}` : `url:${o}`;
    n.has(a) || (n.add(a), t.push({
      url: o,
      index: s > 0 ? s : 0,
      ...d(i.usage) ? { usage: d(i.usage) } : {}
    }));
  }
  return t;
}
function Fe(e) {
  const t = d(e);
  return $e.some(
    (n) => n.options.some((r) => r.key === t)
  ) ? t : "none";
}
function d(e) {
  return String(e ?? "").trim();
}
function I(e, t, n, r) {
  const i = Number(e);
  return Number.isFinite(i) ? Math.min(n, Math.max(t, i)) : r;
}
function y(e) {
  return e === !0 || e === 1 || e === "1" || e === "true";
}
function ie(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return;
  const t = e, n = C(t.started_at ?? t.startedAt);
  if (n == null)
    return;
  const r = C(t.finished_at ?? t.finishedAt);
  return {
    startedAt: n,
    ...r != null && r >= n ? { finishedAt: r } : {}
  };
}
function Le(e) {
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? Math.round(t) : void 0;
}
function Dt({
  nodeRunTiming: e,
  runCreatedAt: t,
  currentStartedAt: n,
  now: r = Date.now()
}) {
  return C(e?.startedAt) ?? C(t) ?? C(n) ?? r;
}
function N(e) {
  const t = Math.max(0, Math.floor(e / 1e3)), n = t % 60, r = Math.floor(t / 60), i = r % 60, o = Math.floor(r / 60);
  return o > 0 ? `${o}:${A(i)}:${A(n)}` : `${A(r)}:${A(n)}`;
}
function Vt(e, t, n) {
  const r = N(e);
  if (!t)
    return {
      elapsed: `用时 ${r}`,
      estimate: "",
      tooltip: `本次运行总耗时 ${r}`
    };
  const i = Le(n);
  if (!i)
    return {
      elapsed: `已用 ${r}`,
      estimate: "剩余估算中",
      tooltip: `已运行 ${r}，暂无历史平均用时，无法估算剩余时间`
    };
  const o = e >= i ? `已超预计 ${N(e - i)}` : `剩余约 ${N(i - e)}`;
  return {
    elapsed: `已用 ${r}`,
    estimate: o,
    tooltip: `已运行 ${r}，历史平均约 ${N(i)}，${o}`
  };
}
function C(e) {
  if (typeof e == "number" && Number.isFinite(e) && e > 0)
    return e < 1e12 ? e * 1e3 : e;
  if (typeof e != "string" || !e.trim())
    return;
  const t = Date.parse(e);
  return Number.isFinite(t) ? t : void 0;
}
function A(e) {
  return String(e).padStart(2, "0");
}
function Kt(e) {
  const t = Number(e.execution_id || 0);
  if (t > 0)
    return `execution:${t}`;
  const n = Number(e.run_id || 0);
  return n > 0 ? `run:${n}` : `request:${String(e.request_id || "")}`;
}
function zt(e) {
  const t = String(e.status || "").trim();
  return t ? Ae(t) || Me(t) : !1;
}
function jt(e) {
  if (!e)
    return "";
  const t = String(
    e.status || e.result?.status || ""
  ).trim();
  return t ? w(t) : "";
}
function Ue(e) {
  const t = String(e || "").trim();
  return !!t && Be(t);
}
function Ft(e, t) {
  const n = e.target_node_ids || [];
  if (!Ue(e.status) || n.length === 0)
    return !1;
  const r = Number(e.canvas_id || 0), i = Number(e.asset_cate_id || 0), o = r ? [t[String(r)]].filter(Boolean) : Object.values(t).filter(
    (s) => !i || s.assetCateId === i
  );
  return o.length > 0 && o.every((s) => {
    const a = new Set(s.nodes.map((c) => c.id));
    return n.every((c) => !a.has(c));
  });
}
function Lt(e) {
  const t = e?.output && typeof e.output == "object" ? e.output : {}, n = e?.run && typeof e.run == "object" ? e.run : {};
  return {
    execution_id: Number(e?.execution_id || 0),
    canvas_id: Number(e?.canvas_id || 0),
    run_id: Number(e?.run_id || n.id || 0),
    request_id: String(e?.request_id || n.request_id || ""),
    asset_cate_id: Number(e?.asset_cate_id || 0),
    start_node_id: String(e?.start_node_id || ""),
    target_node_ids: Array.isArray(e?.target_node_ids) ? e.target_node_ids.filter(
      (r) => typeof r == "string" && !!r.trim()
    ) : [],
    execution_scope: String(
      e?.execution_scope || t.execution_scope || ""
    ),
    flow_run_id: Number(e?.flow_run_id || n.flow_run_id || 0),
    release_id: Number(e?.release_id || n.release_id || 0),
    status: w(e?.status || n.status),
    error: h(e?.error || n.error),
    executed: Number(e?.executed || e?.output?.executed || 0),
    total: Number(e?.total || e?.output?.total || 0),
    single_node: !!e?.single_node,
    created_at: String(e?.created_at || ""),
    updated_at: String(e?.updated_at || ""),
    title: String(e?.title || ""),
    output: e?.output || n.output,
    approvals: Array.isArray(e?.approvals) ? e.approvals : Array.isArray(e?.data?.approvals) ? e.data.approvals : [],
    interactions: Array.isArray(e?.interactions) ? e.interactions : Array.isArray(e?.data?.interactions) ? e.data.interactions : [],
    node_results: oe(
      e?.node_results || t.node_results
    ),
    pending_node: j(
      e?.pending_node || t.pending_node
    ),
    execution_plan: Ye(e?.execution_plan),
    node_runs: Array.isArray(e?.node_runs) ? e.node_runs.map(Xe).filter((r) => !!r) : []
  };
}
function j(e) {
  if (!e || typeof e != "object")
    return null;
  const t = String(e.node_key || "");
  return t ? {
    node_key: t,
    execution_id: Number(e.execution_id || 0),
    node_type: String(e.node_type || ""),
    function_key: String(e.function_key || ""),
    node_run_id: Number(e.node_run_id || 0),
    run_id: Number(e.run_id || 0),
    request_id: String(e.request_id || ""),
    flow_run_id: Number(e.flow_run_id || 0),
    release_id: Number(e.release_id || 0),
    child_run_id: Number(e.child_run_id || 0),
    child_request_id: String(e.child_request_id || ""),
    asset_id: Number(e.asset_id || 0),
    version_id: Number(e.version_id || 0),
    status: w(e.status || e.result?.status),
    error: h(e.error),
    output: e.output,
    asset: e.asset,
    version: e.version,
    result: e.result,
    approval: e.approval,
    interaction: e.interaction,
    persists_result: !!e.persists_result,
    agent_run_id: Number(e.agent_run_id || 0),
    runTiming: ie(e.run_timing)
  } : null;
}
function oe(e) {
  return Array.isArray(e) ? e.map(j).filter((t) => !!t) : [];
}
function Ut(e, t = "") {
  if (!e || typeof e != "object")
    return null;
  const n = String(t || "").trim(), r = oe(e.node_results), i = n ? r.find((o) => o.node_key === n) : r[0];
  return i || j(
    n && !String(e.node_key || "").trim() ? { ...e, node_key: n } : e
  );
}
function se(e) {
  return e ? ue(
    e.error,
    e.result?.error,
    e.output?.error
  ) : "";
}
function Ge(e) {
  if (!e)
    return "";
  const t = [...e.node_results || []].reverse().find((n) => w(
    n.status || n.result?.status
  ) === "fail");
  return ue(
    se(t),
    e.output?.error,
    e.error
  );
}
function Gt(e, t = "节点运行失败") {
  return ae(
    se(e),
    t
  );
}
function qt(e, t = "画布运行失败") {
  return ae(Ge(e), t);
}
function ae(e, t = "运行失败") {
  const n = h(e);
  return n ? n.includes("InputImageSensitiveContentDetected") || n.includes("PrivacyInformation") ? "参考图片可能包含真人或隐私信息，请更换参考图后重试。" : n.includes("资产当前版本已变化") ? "引用的资产版本已变化，请刷新画布后重试。" : n.length > 500 ? `${n.slice(0, 497)}...` : n : t;
}
function qe(...e) {
  for (const t of e) {
    const n = h(t);
    if (n)
      return n;
  }
  return "";
}
const ce = /* @__PURE__ */ new Set([
  "画布运行失败",
  "节点运行失败",
  "节点执行失败",
  "运行失败",
  "执行出错"
]);
function Yt(e) {
  return ce.has(h(e));
}
function Wt(e) {
  const t = h(e);
  return t.includes("运行已取消") || t.includes("运行已停止");
}
function ue(...e) {
  let t = "";
  for (const n of e) {
    const r = h(n);
    if (r && (t ||= r, !ce.has(r)))
      return r;
  }
  return t;
}
function h(e) {
  if (typeof e == "string")
    return e.trim();
  if (e instanceof Error)
    return e.message.trim();
  if (!e || typeof e != "object" || Array.isArray(e))
    return "";
  const t = e, n = qe(t.error, t.message, t.msg);
  if (n)
    return n;
  const r = h(t.code), i = h(t.detail);
  return [r, i].filter(Boolean).join(": ");
}
function Ye(e) {
  if (!e || typeof e != "object")
    return null;
  const t = Array.isArray(e.nodes) ? e.nodes.map(We).filter((r) => !!r) : [], n = Array.isArray(e.edges) ? e.edges.map(He).filter((r) => !!r) : [];
  return {
    nodes: t,
    edges: n,
    incoming: W(e.incoming),
    outgoing: W(e.outgoing),
    order: Array.isArray(e.order) ? e.order.map((r) => String(r || "")).filter(Boolean) : t.map((r) => r.id)
  };
}
function We(e) {
  const t = String(e?.id || "");
  return t ? {
    id: t,
    type: String(e?.type || ""),
    title: String(e?.title || ""),
    kind: String(e?.kind || ""),
    output_type: String(e?.output_type || ""),
    group_id: String(e?.group_id || ""),
    function_key: String(e?.function_key || ""),
    asset_cate_id: Number(e?.asset_cate_id || 0),
    persists_result: !!e?.persists_result,
    stops_flow: !!e?.stops_flow
  } : null;
}
function He(e) {
  const t = String(e?.source || ""), n = String(e?.target || "");
  return !t || !n ? null : {
    id: String(e?.id || `${t}-${n}`),
    source: t,
    target: n
  };
}
function W(e) {
  const t = /* @__PURE__ */ new Map();
  if (!e || typeof e != "object" || Array.isArray(e))
    return t;
  for (const [n, r] of Object.entries(e)) {
    const i = Array.isArray(r) ? r.map((o) => String(o || "")).filter(Boolean) : [];
    t.set(String(n), i);
  }
  return t;
}
function Xe(e) {
  const t = String(e?.node_key || ""), n = Number(e?.node_run_id || 0);
  return !t || n <= 0 ? null : {
    node_run_id: n,
    node_id: Number(e?.node_id || 0),
    node_key: t,
    node_type: String(e?.node_type || ""),
    status: w(e?.status),
    persists_result: !!e?.persists_result,
    runTiming: ie(e?.run_timing)
  };
}
const M = "primary_text", Je = /* @__PURE__ */ new Set([
  "prompt",
  "input",
  "textarea",
  "text",
  "string"
]), Ze = /* @__PURE__ */ new Set([
  "text",
  "llm",
  "rich",
  "richtext",
  "document"
]), v = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function Qe(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const i = String(r.key || "").trim(), o = String(r.type || "").trim().toLowerCase(), s = String(r.value_type || "string").trim().toLowerCase();
    !i || v.has(i) || t.has(i) || !Je.has(o) || s === "number" || (t.add(i), n.push(i === r.key ? r : { ...r, key: i }));
  }
  return n;
}
function et(e, t, n) {
  const r = n.trim(), i = b(t?.paramBindings);
  return Qe(e).filter(
    (o) => pe(i, o.key, r)
  );
}
function Ht(e, t, n) {
  return pe(
    b(e?.paramBindings),
    t,
    n
  );
}
function tt(e) {
  if (e.length !== 1)
    return;
  const t = e[0], n = String(t.key || "").trim();
  return n && !v.has(n) ? n : void 0;
}
function nt(e) {
  const t = tt(e);
  return t ? { kind: "automatic", targetParamKey: t } : e.length > 1 ? { kind: "choose", params: e } : { kind: "unavailable" };
}
function Xt(e, t, n = !1) {
  const r = (t?.length || 0) + (n ? 1 : 0);
  if (e) {
    let i = r;
    (e.purpose === "storyboard_lyrics" && n || e.purpose !== "storyboard_lyrics" && e.targetParamKey && t?.some((s) => s.key === e.targetParamKey)) && (i -= 1);
    const o = !!(t && i > 0);
    return {
      label: e.label,
      interactive: o,
      showChevron: o,
      invalid: !1
    };
  }
  return t && r === 0 ? {
    label: "无效连接",
    interactive: !1,
    showChevron: !1,
    invalid: !0
  } : {
    label: "待绑定",
    interactive: !0,
    showChevron: !!(t && r > 1),
    invalid: !1
  };
}
function Jt(e, t, n) {
  const r = b(t?.paramBindings), i = new Set(
    Object.values(r || {}).map((c) => c.sourceNodeId)
  ), o = [
    ...new Set(e.map((c) => c.trim()).filter(Boolean))
  ].filter((c) => !i.has(c));
  if (o.length !== 1)
    return;
  const s = o[0], a = nt(
    et(n, t, s)
  );
  return a.kind === "automatic" ? { sourceNodeId: s, targetParamKey: a.targetParamKey } : void 0;
}
function rt(e) {
  return z(e.type) === "prompt" || z(e.key) === "prompt" ? "提示词" : String(e.name || "").trim() || "文本参数";
}
function Zt(e) {
  return !e || e.outputType === "setting" || e.outputType === "storyboard" ? !1 : e.type === "agent" ? !0 : e.type === "power" ? !Pe(e.power, e.kind, e.outputType) && V(e.power?.kind, e.kind, e.outputType) : e.type === "asset" ? V(e.asset?.kind, e.kind, e.outputType) : V(e.kind, e.outputType);
}
function Qt(e) {
  return !!(e?.type === "power" && e.composerDraft?.storyboardWorkType === "mv" && ee(e.power, e.kind, e.outputType));
}
function b(e) {
  const t = H(e), n = [];
  for (const [r, i] of Object.entries(t)) {
    const o = r.trim(), s = H(i), a = String(
      s.sourceNodeId ?? s.source_node_id ?? ""
    ).trim(), c = String(
      s.sourceOutput ?? s.source_output ?? M
    ).trim().toLowerCase();
    !o || v.has(o) || !a || c !== M || n.push([
      o,
      {
        sourceNodeId: a,
        sourceOutput: M
      }
    ]);
  }
  return n.length > 0 ? Object.fromEntries(n) : void 0;
}
function en(e) {
  const t = b(e);
  if (t)
    return Object.fromEntries(
      Object.entries(t).map(([n, r]) => [
        n,
        {
          source_node_id: r.sourceNodeId,
          source_output: r.sourceOutput
        }
      ])
    );
}
function it(e, t, n) {
  const r = t.trim(), i = n.trim();
  return !r || v.has(r) || !i ? e : {
    ...e,
    paramBindings: {
      ...b(e.paramBindings) || {},
      [r]: {
        sourceNodeId: i,
        sourceOutput: M
      }
    }
  };
}
function tn(e, t, n) {
  const r = t.trim();
  if (!r)
    return e;
  const i = n.trim();
  return !i || v.has(i) ? e : it(
    me(e, r),
    i,
    r
  );
}
function ot(e, t, n = []) {
  const r = t.trim(), i = b(e?.paramBindings);
  if (!r || !i)
    return;
  const o = Object.entries(i).filter(([, c]) => c.sourceNodeId === r).map(([c]) => c).sort();
  if (o.length === 0)
    return;
  const s = new Map(
    n.map((c) => [c.key.trim(), rt(c)])
  ), a = o.map(
    (c) => s.get(c) || "文本参数"
  );
  return {
    targetParamKeys: o,
    targetParamKey: o.length === 1 ? o[0] : void 0,
    label: a.length === 1 ? a[0] : `${a[0]} +${a.length - 1}`
  };
}
function nn(e, t, n = []) {
  const r = t.trim();
  if (r && String(e?.storyboardLyricsSourceNodeId || "").trim() === r)
    return {
      purpose: "storyboard_lyrics",
      targetParamKeys: [],
      label: "歌词"
    };
  const i = ot(e, r, n);
  return i ? { ...i, purpose: "param" } : void 0;
}
function rn(e, t) {
  const n = t.trim();
  if (!n)
    return e;
  const r = de(e, n);
  return r.storyboardLyricsSourceNodeId === n ? r : { ...r, storyboardLyricsSourceNodeId: n };
}
function de(e, t) {
  const n = t.trim(), r = b(e.paramBindings);
  if (!n || !r)
    return e;
  const i = Object.fromEntries(
    Object.entries(r).filter(
      ([, o]) => o.sourceNodeId !== n
    )
  );
  return Object.keys(i).length === Object.keys(r).length ? e : st(e, i);
}
function me(e, t) {
  const n = t.trim();
  if (!n)
    return e;
  const r = de(e, n);
  if (String(r.storyboardLyricsSourceNodeId || "").trim() !== n)
    return r;
  const { storyboardLyricsSourceNodeId: i, ...o } = r;
  return o;
}
function on(e, t) {
  if (t.size === 0)
    return e;
  let n = !1;
  const r = e.map((i) => {
    let o = i.composerDraft;
    if (!o?.paramBindings && !o?.storyboardLyricsSourceNodeId)
      return i;
    for (const s of t)
      o = me(o, s);
    return o === i.composerDraft ? i : (n = !0, { ...i, composerDraft: o });
  });
  return n ? r : e;
}
function z(e) {
  return String(e || "").trim().toLowerCase();
}
function V(...e) {
  const t = e.map(z).find(Boolean) || "";
  return Ze.has(t);
}
function st(e, t) {
  const { paramBindings: n, ...r } = e;
  return Object.keys(t).length > 0 ? { ...r, paramBindings: t } : r;
}
function pe(e, t, n) {
  const r = t.trim(), i = n.trim();
  if (!r || v.has(r) || !i)
    return !1;
  const o = e?.[r];
  return !o || o.sourceNodeId === i;
}
function H(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const fe = [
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
], at = new Map(
  fe.map((e) => [e.key, e])
), sn = fe.map(({ key: e, label: t, description: n }) => ({
  key: e,
  label: t,
  description: n
}));
function le(e) {
  return at.get(
    String(e || "").trim()
  );
}
function an(e, t = "") {
  const n = ut(e), r = x(n.key), i = le(
    r || ct(t)
  );
  if (!i)
    return r ? {
      key: r,
      label: x(n.label),
      description: x(n.description)
    } : void 0;
  const o = x(n.label), s = x(n.description);
  return {
    key: i.key,
    label: i.key === "import" && o === "导入" ? i.label : o || i.label,
    description: i.key === "import" && s === "导入资产并连接到当前节点。" ? i.description : s || i.description
  };
}
function cn(e, t) {
  if (e.type !== "function")
    return !1;
  const n = le(e.functionOption?.key);
  return !!(n && (!t || n.key === t));
}
function ct(e) {
  const t = e.trim();
  return t === "开始" ? "start" : t === "导入" || t === "引用" ? "import" : t === "展示" ? "display" : t.includes("保存") ? "save" : "";
}
function ut(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function x(e) {
  return typeof e == "string" ? e.trim() : "";
}
function _e(e, t) {
  return `${e}:${t}`;
}
const dt = [
  "characters",
  "scenes",
  "props"
], un = [
  K("characters", "角色组", "character", 0),
  K("scenes", "场景组", "scene", 1),
  K("props", "道具组", "prop", 2),
  {
    key: "shot_images",
    title: "镜头参考图组",
    itemType: "shot_image",
    powerKind: "image",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: dt,
    layoutIndex: 0,
    enabled: Z,
    items: ft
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
    enabled: (e) => Ie(e) || e.production_plan.output_target === "shot_images" && e.shots.some((t) => t.match_previous || t.continue_previous && t.shot_image_mode === "first_last"),
    items: pt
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
    items: lt
  }
];
function mt(e) {
  return e?.continue_previous || e?.match_previous && e.handoff?.match_action;
}
function ge(e, t) {
  if (t.kind === "narration" || e.production_plan.voice_mode === "narration")
    return "master:narration";
  const n = (t.character_id || "").trim();
  return n ? `master:char:${n}` : `master:offscreen:${(t.offscreen_speaker || "").trim() || t.id}`;
}
function pt(e) {
  const t = Re(e), n = e.production_plan.voice_mode, r = B(e) && n === "dialogue", i = e.shots.map((s, a) => {
    const c = ve(s), { start: p, end: u } = xe(e.shots, a, e.chapter_boundary?.connection === "continue"), m = p && p.shotId !== s.id ? p.shotId : void 0, k = s.frame_plan?.mode === "first_last" ? "first_last" : s.shot_image_mode, l = p && !m ? [p] : [];
    k === "first_last" && l.push(u);
    const g = m ? [{ type: "shot", id: m }] : [], $ = l.map(
      (R) => F(R.shotId, R.role)
    );
    let S, T;
    if (r) {
      const R = s.speech.find(
        (D) => D.kind === "dialogue" && D.speaker_mode !== "offscreen" && !!D.text.trim()
      );
      R && (S = R.id, T = ge(
        e,
        R
      ), g.push({ type: "speech", id: T }));
    }
    return {
      type: "shot",
      visualContext: L(e, O(e, s)),
      id: s.id,
      title: "镜头 " + (s.order || a + 1),
      prompt: St(e, s, a),
      dependencyItems: g,
      referenceItems: $,
      externalReferences: Tt(e, s),
      paramValues: {
        aspectRatio: e.aspect_ratio,
        duration: c
      },
      shotId: s.id,
      shotImageMode: k,
      sharedStartShotId: m,
      shotDuration: c,
      requiredDurationValues: t,
      continuityAnchor: s.continuity_anchor,
      ...S ? { speechLineId: S } : {},
      ...T ? { speechMasterItemId: T } : {}
    };
  });
  if (e.production_plan.output_target !== "shot_images") return i;
  const o = /* @__PURE__ */ new Set();
  for (let s = e.shots.length - 1; s > 0; s--) {
    const a = e.shots[s];
    (a.match_previous || a.continue_previous && (a.shot_image_mode === "first_last" || o.has(a.id))) && o.add(e.shots[s - 1].id);
  }
  return i.filter((s) => o.has(s.id));
}
function F(e, t) {
  return { type: "shot_image", id: we(e, t) };
}
function ft(e, t) {
  return e.shots.flatMap((n, r) => {
    const i = r === 0 && e.chapter_boundary?.connection === "continue", o = n.frame_plan?.connection ?? (n.continue_previous ? "continue" : n.match_previous ? "cut" : "new"), s = n.frame_plan?.previous_id || e.shots[r - 1]?.id, a = [];
    return o !== "continue" && !i && a.push("start"), (n.shot_image_mode === "first_last" || t?.requiredEndShotIds?.has(n.id)) && a.push("end"), a.map((c) => {
      const p = c === "end" ? "last_frame" : "first_frame", u = yt(e, n, r, c, i);
      return {
        ...F(n.id, c),
        visualContext: L(e, O(e, n)),
        title: "镜头 " + (n.order || r + 1) + " " + Te[p],
        prompt: kt(n, c, e.shots[r + 1]?.continue_previous === !0),
        ...u,
        ...s && (o === "cut" && c === "start" || o === "continue" && c === "end") ? { sharedStartShotId: s, dependencyItems: [{ type: "shot", id: s }] } : {},
        paramValues: { aspectRatio: e.aspect_ratio },
        shotId: n.id,
        shotImageMode: p,
        frameRole: c,
        frameMediaItems: be(p)
      };
    });
  });
}
function K(e, t, n, r) {
  return {
    key: e,
    title: t,
    itemType: n,
    powerKind: "image",
    outputType: "general",
    direction: "upstream",
    layoutIndex: r,
    enabled: (i, o) => Z(i) && i.materials.some(X(n, o)),
    items: (i, o) => i.materials.filter(X(n, o)).map((s) => {
      const a = It(
        i,
        s
      );
      return {
        type: n,
        id: s.id,
        title: s.name,
        prompt: _t(s),
        visualContext: L(i, [s]),
        externalReferences: a
      };
    })
  };
}
function X(e, t) {
  return (n) => n.type === e && !t?.settingItemKeys?.has(
    _e(n.type, n.id)
  );
}
function lt(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = e.narrator_voice.trim(), i = e.production_plan.voice_mode;
  for (const o of e.shots)
    for (const s of o.speech) {
      const a = s.text.trim();
      if (!a) continue;
      const c = ge(e, s), p = c === "master:narration" || i === "narration";
      let u = t.get(c);
      if (!u) {
        let m = "旁白配音母带", k = r, l;
        if (!p) {
          l = (s.character_id || "").trim() || void 0;
          const g = l ? e.materials.find(
            (S) => S.type === "character" && S.id === l
          ) : void 0;
          m = `${g?.name || s.offscreen_speaker || "角色"} 配音母带`, k = (g?.voice || "").trim() || r;
        }
        u = {
          id: c,
          title: m,
          voice: k,
          kind: p ? "narration" : "dialogue",
          characterId: l,
          lines: []
        }, t.set(c, u), n.push(c);
      }
      u.lines.push({
        lineId: s.id,
        shotId: o.id,
        text: a,
        startTime: s.start_time,
        speakerMode: s.speaker_mode
      });
    }
  return n.map((o) => {
    const s = t.get(o);
    return {
      type: "speech",
      id: s.id,
      title: s.title,
      prompt: s.lines.map((a) => a.text).join(`

`),
      paramValues: {
        speechMode: "单人配音",
        language: "中文",
        speed: "标准",
        ...s.voice ? { voice: s.voice } : {}
      },
      speechIds: s.lines.map((a) => a.lineId),
      masterLines: s.lines,
      ...s.characterId ? { characterId: s.characterId } : {},
      speechKind: s.kind
    };
  });
}
function L(e, t) {
  return JSON.stringify([
    e.visual_mode,
    e.style_prompt.trim(),
    t.map((n) => [n.id, n.type, n.name, n.prompt.trim()])
  ]);
}
function _t(e) {
  return e.prompt.trim() || `${e.name}素材`;
}
function gt(e) {
  return e.map((t) => ({
    type: t.type,
    id: t.id
  }));
}
function yt(e, t, n, r, i) {
  const o = Ce(
    e.shots,
    n,
    r,
    e.materials
  ), s = !i && o.anchorID && o.anchorFrameRole ? F(o.anchorID, o.anchorFrameRole) : void 0, a = new Set(i ? t.material_ids : o.materialIDs), c = O(e, t).filter(
    (u) => a.has(u.id)
  ), p = ht(
    e,
    i ? t.reference_keys : o.referenceKeys,
    i || o.includeGlobalReferences,
    c
  );
  return {
    dependencyItems: s ? [s] : [],
    referenceItems: [...s ? [s] : [], ...gt(c)],
    externalReferences: p
  };
}
function ht(e, t, n, r) {
  const i = new Set(
    r.flatMap((s) => s.reference_keys)
  );
  if (r.length)
    for (const s of E(e, "image"))
      i.add(s.key);
  const o = new Set(t);
  return U(
    e.references.filter(
      (s) => s.kind === "image" && !i.has(s.key) && (he.image.has(s.purpose) ? n : o.has(s.key))
    )
  );
}
function kt(e, t, n) {
  const r = Q(e, t), i = t === "end" ? e.continuity_state.exit.trim() : e.continuity_state.entry.trim();
  return ye([
    e.spatial_layout.trim() ? `空间关系：${e.spatial_layout.trim()}` : "",
    `${t === "end" ? "尾帧" : "首帧"}状态：${i}`,
    r ? "静态构图：" + r : "",
    t === "end" && e.camera_instruction ? "本段摄影安排：" + e.camera_instruction : "",
    t === "end" && n && e.handoff?.outgoing && e.handoff.outgoing !== i ? "共享接点：" + e.handoff.outgoing : "",
    t === "end" && n && e.handoff?.outgoing_motion ? "接点进行中的动作：" + e.handoff.outgoing_motion : ""
  ]);
}
function St(e, t, n) {
  const r = Q(t, "video"), i = G(e, n - 1), o = G(e, n), s = t.continue_previous || t.handoff?.match_action ? e.shots[n - 1]?.handoff?.outgoing_motion : "", a = e.shots[n + 1], c = mt(a), p = c ? t.handoff?.outgoing_motion : "";
  return ye([
    t.continue_previous ? "" : `画面内容：${t.description.trim()}`,
    r ? "镜内动作与声音：" + r : "",
    t.spatial_layout.trim() ? `空间关系：${t.spatial_layout.trim()}` : "",
    t.continue_previous ? "从上一段视频实际末帧接演" : `起始状态：${t.continuity_state.entry.trim()}`,
    !t.continue_previous && t.start_framing?.trim() ? `起始构图：${t.start_framing.trim()}` : "",
    `结束状态：${t.continuity_state.exit.trim()}`,
    t.end_framing?.trim() ? `结束构图：${t.end_framing.trim()}` : "",
    !t.continue_previous && t.handoff?.incoming && t.handoff.incoming !== t.continuity_state.entry ? "本段入点：" + t.handoff.incoming : "",
    c && t.handoff?.outgoing && t.handoff.outgoing !== t.continuity_state.exit ? "本段出点：" + t.handoff.outgoing : "",
    s ? "入点进行中的动作：" + s : "",
    p ? "出点进行中的动作：" + p : "",
    t.continue_previous && e.shots[n - 1]?.handoff?.camera_through ? "承接摄影路线：" + e.shots[n - 1].handoff.camera_through : "",
    a?.continue_previous && t.handoff?.camera_through ? "交给下一段的摄影路线：" + t.handoff.camera_through : "",
    t.handoff?.camera_path ? "连续经过的空间路线：" + t.handoff.camera_path : "",
    t.camera_instruction.trim() ? `运镜：${t.camera_instruction.trim()}` : "",
    t.handoff?.sound_cue ? "开场环境底声：" + t.handoff.sound_cue : "",
    i ? "开场前 " + i + " 毫秒只保留底声" : "",
    o ? "结束前 " + o + " 毫秒只延续底声" : "",
    ...Ne(e) ? [
      "声音方式：视频原声",
      ...t.speech.filter((u) => u.text.trim()).map((u) => {
        const m = e.materials.find((T) => T.id === u.character_id), k = u.kind === "narration" ? "旁白" : m?.name || u.offscreen_speaker || u.character_id, l = u.kind === "narration" ? e.narrator_voice : m?.voice, g = /方言|口音|外语|粤语|粤普|广东话|四川话|川话|上海话|沪语|闽南|客家|东北话|北京话|京片子|陕西话|河南话|台湾腔|台湾话|台灣腔|港台腔|港腔|英语|英文|日语|法语|韩语|德语|俄语|腔调|译制腔|播音腔/.test([l, r, t.description].join(" ")), S = new RegExp("\\p{Script=Han}", "u").test(u.text) && !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(u.text) && !g ? "；中文对白必须使用地道中国大陆标准普通话，自然日常松弛口语发声，严禁台湾腔、港台腔、外国人口音或译制片播音腔；同一角色跨镜保持音色、年龄感与语速稳定" : "";
        return `${u.start_time}秒，${k}（${u.kind === "narration" || u.speaker_mode === "offscreen" ? "画外" : "出镜"}）：${u.text}${l ? `；声线：${l}` : ""}` + S;
      })
    ] : B(e) && e.production_plan.voice_mode === "dialogue" ? (() => {
      const u = t.speech.filter(
        (m) => m.text.trim() && m.kind === "dialogue" && m.speaker_mode !== "offscreen"
      );
      return u.length > 0 ? [
        "声音方式：角色对白音频驱动（画面一开始立刻自然开口说完整台词，不要提前沉默停顿，边说边做自然动作与表情，后期自动 ADR 替换原声）",
        ...u.map((m) => `${e.materials.find(
          (g) => g.id === m.character_id
        )?.name || m.offscreen_speaker || m.character_id}出镜清晰说出：「${m.text.trim()}」`)
      ] : ["声音方式：空镜/反应静音镜头（人物闭口不说话，仅做眼神与神态表演）"];
    })() : B(e) && e.production_plan.voice_mode === "narration" ? ["声音方式：全片旁白配音（画面角色全程闭口不说话、不对口型，只做肢体与表情表演）"] : []
  ]);
}
function ye(e) {
  return e.filter(Boolean).join(`
`);
}
function It(e, t) {
  return U([
    ...e.references.filter(
      (n) => n.kind === "image" && t.reference_keys.includes(n.key)
    ),
    ...t.type === "prop" ? [] : E(e, "image")
  ]);
}
const bt = {
  shot: 10,
  product: 20,
  brand_logo: 25,
  character: 30,
  prop: 40,
  scene: 50,
  visual_style: 60,
  brand_style: 70
};
function J(e) {
  return bt[e.purpose] ?? 80;
}
function Tt(e, t) {
  const n = e.references.filter(
    (s) => s.kind === "image" && t.reference_keys.includes(s.key)
  ).sort(
    (s, a) => J(s) - J(a)
  ), r = {
    character: 1,
    prop: 2,
    scene: 3
  }, o = [...O(e, t)].sort(
    (s, a) => (r[s.type] ?? 9) - (r[a.type] ?? 9)
  ).flatMap(
    (s) => e.references.filter(
      (a) => a.kind === "image" && s.reference_keys.includes(a.key)
    )
  );
  return U([
    ...n,
    ...o,
    ...E(e, "image"),
    ...e.references.filter(
      (s) => s.kind === "video" && t.reference_keys.includes(s.key)
    ),
    ...E(e, "video")
  ]);
}
const he = {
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
function E(e, t) {
  const n = he[t];
  return e.references.filter(
    (r) => r.kind === t && n.has(r.purpose)
  );
}
function U(e) {
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e)
    n.has(r.asset_id) || (n.add(r.asset_id), t.push(r));
  return t;
}
function Rt(e) {
  return te(e)?.materials || [];
}
function ke(e, t) {
  return e.find((n) => n.id === t && n.type === "power" && n.outputType === "setting");
}
function Se(e, t, n) {
  let r;
  for (const i of t) {
    if ((i.logicalTo || i.to) !== n || i.executionMode === "manual") continue;
    const o = ke(e, i.logicalFrom || i.from);
    if (o) {
      if (r && r.id !== o.id) return;
      r = o;
    }
  }
  return r;
}
function dn(e, t, n, r, i) {
  return e.find((o) => ee(o.power, o.kind, o.outputType) && o.composerDraft?.promptContent?.parts.some(
    (s) => s.type === "reference" && s.ref_type === "asset" && s.ref_id === r && s.ref_content_selection?.kind === "unit" && s.ref_content_selection.ids.length === 1 && s.ref_content_selection.ids[0] === i
  ) && Se(e, t, o.id)?.id === n);
}
function mn(e, t, n) {
  const r = /* @__PURE__ */ new Map(), i = Se(e, t, n);
  if (!i) return r;
  for (const o of e) {
    const s = o.storyboardItem;
    s?.sourceNodeId === i.id && ["character", "scene", "prop"].includes(s.itemType) && r.set(_e(s.itemType, s.itemId), o);
  }
  return r;
}
function pn(e, t) {
  const n = e.storyboardItem;
  if (!n || !["character", "scene", "prop"].includes(n.itemType) || !e.asset && !e.resultRef && e.resultOutput == null)
    return "";
  const r = ke(t, n.sourceNodeId);
  if (!r) return "";
  const i = Rt(r).find(
    (a) => a.id === n.itemId
  );
  if (!i) return "此设定已移除；旧形象仍保留，请更新分镜引用";
  const o = e.asset?.version?.source?.story_setting;
  if (!o) return "此形象尚未绑定当前设定，请重新生成";
  if (o.name !== i.name || o.prompt !== i.prompt)
    return "设定已更新；当前显示旧形象，重新生成后用于后续制作";
  const s = te(r);
  return o.visual_mode !== s.visual_mode || o.aspect_ratio !== s.aspect_ratio || o.style_prompt_input !== s.style_prompt ? "全片画风或画幅已更新；当前显示旧形象，请重新生成" : "";
}
export {
  Le as $,
  et as A,
  le as B,
  Ue as C,
  Wt as D,
  jt as E,
  Lt as F,
  qt as G,
  pn as H,
  Oe as I,
  me as J,
  nn as K,
  Xt as L,
  Ht as M,
  tn as N,
  rn as O,
  Jt as P,
  nt as Q,
  At as R,
  un as S,
  ke as T,
  on as U,
  $e as V,
  Ft as W,
  Dt as X,
  Gt as Y,
  Ut as Z,
  ie as _,
  rt as a,
  b as a0,
  an as a1,
  en as a2,
  Yt as a3,
  se as a4,
  Vt as a5,
  Ge as b,
  sn as c,
  Kt as d,
  ae as e,
  Bt as f,
  Mt as g,
  Et as h,
  zt as i,
  Ot as j,
  De as k,
  Nt as l,
  N as m,
  Pt as n,
  ne as o,
  ge as p,
  mn as q,
  _e as r,
  Se as s,
  dn as t,
  Ee as u,
  $t as v,
  wt as w,
  cn as x,
  Zt as y,
  Qt as z
};
