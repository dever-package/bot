import { Y as y, am as p, aw as J, ax as Z, T as B, U as Se, o as Q, ay as Te, az as Re, aA as O, aB as xe, aC as we, aD as Ne, aE as Ce, aF as ee, a2 as ve, X as U, V as Ae } from "./asset-audio-preview-DmB65uGl.js";
import { g as Me, h as Be, y as Pe, j as N, l as Ee, m as te } from "./space-assistant-layout-B9KyeCM0.js";
import { s as ne } from "./space-content-view-DLhCQ9mT.js";
function At(e, t) {
  return (e?.outputType === "setting" || e?.outputType === "storyboard") && t?.outputType === "storyboard" ? "structure" : "media";
}
const Oe = "story-compose-";
function $e(e) {
  return e.purpose ? e.purpose : e.id.startsWith("script-item-edge-") || e.id.startsWith("script-compose-edge-") || e.id.startsWith(Oe) ? "dependency" : e.id.startsWith("script-edge-") ? "structure" : "media";
}
function Mt(e) {
  return $e(e) === "media";
}
function Bt(e, t, n) {
  const r = new Map(n.map((i) => [i.id, i])), o = new Set(e.map((i) => i.id));
  return [
    ...e.flatMap((i) => {
      if (!t.has(i.id))
        return [i];
      const s = r.get(i.id);
      return s ? [s] : [];
    }),
    ...n.filter((i) => !o.has(i.id))
  ];
}
const De = [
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
function Pt(e) {
  const t = Math.round(e * 10) / 10;
  return Number.isInteger(t) ? t.toString() : t.toFixed(1);
}
function Et() {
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
function Ot(e) {
  const t = y(e);
  if (Number(t.version || 0) !== 3)
    return;
  const n = Array.isArray(t.clips) ? t.clips.map(G).filter(Boolean) : [], r = y(t.settings), o = Array.isArray(t.audioTracks ?? t.audio_tracks) ? (t.audioTracks ?? t.audio_tracks).map(q).filter(Boolean) : [], i = y(t.storyboardBaseline);
  return {
    version: 3,
    ...Array.isArray(i.clips) && Array.isArray(i.audioTracks) ? {
      storyboardBaseline: {
        clips: i.clips.map(G).filter(Boolean),
        audioTracks: i.audioTracks.map(q).filter(Boolean)
      }
    } : {},
    clips: n,
    audioTracks: o,
    settings: {
      resolution: d(r.resolution) || "auto",
      fps: I(r.fps, 0, 120, 0)
    }
  };
}
function $t(e) {
  const t = e.clips.reduce(
    (r, o) => r + Math.max(0, o.duration),
    0
  ), n = e.clips.reduce((r, o, i) => i >= e.clips.length - 1 || o.transitionToNext.type === "none" ? r : r + o.transitionToNext.durationMs / 1e3, 0);
  return Math.max(0, t - n);
}
function Dt(e) {
  const t = e.clips.flatMap(
    (r, o) => re(r).map(
      (i) => `${r.title || `镜头 ${o + 1}`}：${i}`
    )
  ), n = e.audioTracks.flatMap(
    (r, o) => r.audio ? [] : [`全片声音 ${o + 1}：缺少音频素材`]
  );
  return [...t, ...n];
}
function re(e) {
  const t = [];
  e.visualVideo || t.push("缺少镜头视频素材");
  for (const n of e.speechTracks)
    n.audio || t.push(`语音“${n.text}”缺少音频素材`);
  for (const n of e.subtitleTracks)
    n.speechId && !e.speechTracks.some((r) => r.id === n.speechId) && t.push(`字幕“${n.text}”未找到对应语音`);
  return [...new Set(t)];
}
function Ve(e) {
  return e ? `${e.assetId}:${e.versionId}` : "";
}
function Vt(e) {
  return e ? [
    Ve(e),
    Number(e.mediaIndex || 0),
    e.mediaUrl || ""
  ].join(":") : "";
}
function G(e) {
  const t = y(e), n = d(t.id);
  if (!n)
    return null;
  const r = P(
    t.visualVideo ?? t.visual_video
  ), o = P(
    t.originalAudioSource ?? t.original_audio_source
  ), i = y(
    t.transitionToNext ?? t.transition_to_next
  ), s = Array.isArray(t.speechTracks ?? t.speech_tracks) ? (t.speechTracks ?? t.speech_tracks).map(ze).filter(Boolean) : [], a = Array.isArray(
    t.subtitleTracks ?? t.subtitle_tracks
  ) ? (t.subtitleTracks ?? t.subtitle_tracks).map(Ke).filter(Boolean) : [], c = Le(i.type), f = Math.round(I(i.soundLeadMs ?? i.sound_lead_ms, 0, 900, 0)), u = d(t.sourceEdgeId ?? t.source_edge_id), m = {
    id: n,
    title: d(t.title) || r?.label || "镜头",
    ...u ? { sourceEdgeId: u } : {},
    ...p(t.sourceStart ?? t.source_start) > 0 ? { sourceStart: p(t.sourceStart ?? t.source_start) } : {},
    ...r ? { visualVideo: r } : {},
    ...o ? { originalAudioSource: o } : {},
    duration: Fe(t.duration),
    originalVolume: I(
      t.originalVolume ?? t.original_volume,
      0,
      1,
      1
    ),
    ...k(t.adrAlign ?? t.adr_align) ? { adrAlign: !0 } : {},
    speechTracks: s,
    subtitleTracks: a,
    useOriginalVideo: k(
      t.useOriginalVideo ?? t.use_original_video
    ),
    blockingIssues: [],
    transitionToNext: {
      type: c,
      ...c === "none" && k(i.carryRoomTone ?? i.carry_room_tone) ? { carryRoomTone: !0, ...k(i.reactionCut ?? i.reaction_cut) ? { reactionCut: !0 } : {} } : {},
      ...c === "none" && k(i.seamlessContinuation ?? i.seamless_continuation) ? { seamlessContinuation: !0 } : {},
      ...c === "none" && k(i.matchAmbientLevel ?? i.match_ambient_level) ? { matchAmbientLevel: !0 } : {},
      ...c === "none" && f >= 100 ? { soundLeadMs: f } : {},
      durationMs: c === "none" ? 0 : I(
        i.durationMs ?? i.duration_ms,
        100,
        5e3,
        500
      )
    }
  };
  return m.blockingIssues = re(m), m;
}
function Ke(e) {
  const t = y(e), n = d(t.id), r = d(t.text);
  if (!n || !r)
    return null;
  const o = d(t.source) === "speech" ? "speech" : "caption", i = d(t.speechId ?? t.speech_id), s = p(t.endTime ?? t.end_time);
  return {
    id: n,
    text: r,
    startTime: Math.max(0, p(t.startTime ?? t.start_time)),
    ...s > 0 ? { endTime: s } : {},
    ...i ? { speechId: i } : {},
    source: o
  };
}
function ze(e) {
  const t = y(e), n = d(t.id);
  if (!n)
    return null;
  const r = P(t.audio), o = d(t.kind) === "narration" ? "narration" : "dialogue", i = d(t.characterId ?? t.character_id), s = d(t.speechMasterId ?? t.speech_master_id), a = k(t.preNormalized ?? t.pre_normalized);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, p(t.startTime ?? t.start_time)),
    sourceStart: Math.max(0, p(t.sourceStart ?? t.source_start)),
    fit: ie(t.fit, "trim"),
    kind: o,
    ...i ? { characterId: i } : {},
    ...s ? { speechMasterId: s } : {},
    ...a ? { preNormalized: !0 } : {},
    text: d(t.text),
    volume: I(t.volume, 0, 1, 1)
  };
}
function q(e) {
  const t = y(e), n = d(t.id);
  if (!n)
    return null;
  const r = P(t.audio), o = d(t.kind) === "narration" ? "narration" : "music", i = d(t.speechMasterId ?? t.speech_master_id);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, p(t.startTime ?? t.start_time)),
    sourceStart: Math.max(0, p(t.sourceStart ?? t.source_start)),
    kind: o,
    ...i ? { speechMasterId: i } : {},
    volume: I(t.volume, 0, 1, o === "music" ? 0.35 : 1),
    fit: ie(t.fit, o === "music" ? "trim" : "strict"),
    loop: o === "music" && k(t.loop),
    fadeOut: I(
      t.fadeOut ?? t.fade_out,
      0,
      10,
      o === "music" ? 1 : 0
    )
  };
}
function ie(e, t) {
  return d(e) === "strict" ? "strict" : d(e) === "trim" ? "trim" : t;
}
function Fe(e) {
  return Math.max(0, p(e));
}
function P(e) {
  const t = y(e), n = p(t.assetId ?? t.asset_id), r = p(t.versionId ?? t.version_id);
  if (!n || !r)
    return;
  const o = je(
    t.mediaItems ?? t.media_items ?? t.refMediaItems ?? t.ref_media_items
  );
  return {
    assetId: n,
    versionId: r,
    label: d(t.label),
    ...p(t.mediaIndex ?? t.media_index) > 0 ? { mediaIndex: p(t.mediaIndex ?? t.media_index) } : {},
    ...d(t.mediaUrl ?? t.media_url) ? { mediaUrl: d(t.mediaUrl ?? t.media_url) } : {},
    ...d(t.slicedLineId ?? t.sliced_line_id) ? { slicedLineId: d(t.slicedLineId ?? t.sliced_line_id) } : {},
    ...d(
      t.mediaThumbnail ?? t.media_thumbnail ?? t.thumbnail ?? t.poster
    ) ? {
      mediaThumbnail: d(
        t.mediaThumbnail ?? t.media_thumbnail ?? t.thumbnail ?? t.poster
      )
    } : {},
    ...o.length ? { mediaItems: o } : {}
  };
}
function je(e) {
  if (!Array.isArray(e))
    return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    const o = y(r), i = d(o.url), s = p(o.index);
    if (!i && s <= 0)
      continue;
    const a = s > 0 ? `index:${s}` : `url:${i}`;
    n.has(a) || (n.add(a), t.push({
      url: i,
      index: s > 0 ? s : 0,
      ...d(o.usage) ? { usage: d(o.usage) } : {}
    }));
  }
  return t;
}
function Le(e) {
  const t = d(e);
  return De.some(
    (n) => n.options.some((r) => r.key === t)
  ) ? t : "none";
}
function d(e) {
  return String(e ?? "").trim();
}
function I(e, t, n, r) {
  const o = Number(e);
  return Number.isFinite(o) ? Math.min(n, Math.max(t, o)) : r;
}
function k(e) {
  return e === !0 || e === 1 || e === "1" || e === "true";
}
function oe(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return;
  const t = e, n = w(t.started_at ?? t.startedAt);
  if (n == null)
    return;
  const r = w(t.finished_at ?? t.finishedAt);
  return {
    startedAt: n,
    ...r != null && r >= n ? { finishedAt: r } : {}
  };
}
function Ue(e) {
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? Math.round(t) : void 0;
}
function Kt({
  nodeRunTiming: e,
  runCreatedAt: t,
  currentStartedAt: n,
  now: r = Date.now()
}) {
  return w(e?.startedAt) ?? w(t) ?? w(n) ?? r;
}
function v(e) {
  const t = Math.max(0, Math.floor(e / 1e3)), n = t % 60, r = Math.floor(t / 60), o = r % 60, i = Math.floor(r / 60);
  return i > 0 ? `${i}:${A(o)}:${A(n)}` : `${A(r)}:${A(n)}`;
}
function zt(e, t, n) {
  const r = v(e);
  if (!t)
    return {
      elapsed: `用时 ${r}`,
      estimate: "",
      tooltip: `本次运行总耗时 ${r}`
    };
  const o = Ue(n);
  if (!o)
    return {
      elapsed: `已用 ${r}`,
      estimate: "剩余估算中",
      tooltip: `已运行 ${r}，暂无历史平均用时，无法估算剩余时间`
    };
  const i = e >= o ? `已超预计 ${v(e - o)}` : `剩余约 ${v(o - e)}`;
  return {
    elapsed: `已用 ${r}`,
    estimate: i,
    tooltip: `已运行 ${r}，历史平均约 ${v(o)}，${i}`
  };
}
function w(e) {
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
function Ft(e) {
  const t = Number(e.execution_id || 0);
  if (t > 0)
    return `execution:${t}`;
  const n = Number(e.run_id || 0);
  return n > 0 ? `run:${n}` : `request:${String(e.request_id || "")}`;
}
function jt(e) {
  const t = String(e.status || "").trim();
  return t ? Me(t) || Be(t) : !1;
}
function Lt(e) {
  if (!e)
    return "";
  const t = String(
    e.status || e.result?.status || ""
  ).trim();
  return t ? N(t) : "";
}
function Ge(e) {
  const t = String(e || "").trim();
  return !!t && Pe(t);
}
function Ut(e, t) {
  const n = e.target_node_ids || [];
  if (!Ge(e.status) || n.length === 0)
    return !1;
  const r = Number(e.canvas_id || 0), o = Number(e.asset_cate_id || 0), i = r ? [t[String(r)]].filter(Boolean) : Object.values(t).filter(
    (s) => !o || s.assetCateId === o
  );
  return i.length > 0 && i.every((s) => {
    const a = new Set(s.nodes.map((c) => c.id));
    return n.every((c) => !a.has(c));
  });
}
function Gt(e) {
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
    status: N(e?.status || n.status),
    error: g(e?.error || n.error),
    executed: Number(e?.executed || e?.output?.executed || 0),
    total: Number(e?.total || e?.output?.total || 0),
    single_node: !!e?.single_node,
    created_at: String(e?.created_at || ""),
    updated_at: String(e?.updated_at || ""),
    title: String(e?.title || ""),
    output: e?.output || n.output,
    approvals: Array.isArray(e?.approvals) ? e.approvals : Array.isArray(e?.data?.approvals) ? e.data.approvals : [],
    interactions: Array.isArray(e?.interactions) ? e.interactions : Array.isArray(e?.data?.interactions) ? e.data.interactions : [],
    node_results: se(
      e?.node_results || t.node_results
    ),
    pending_node: z(
      e?.pending_node || t.pending_node
    ),
    execution_plan: We(e?.execution_plan),
    node_runs: Array.isArray(e?.node_runs) ? e.node_runs.map(Je).filter((r) => !!r) : []
  };
}
function z(e) {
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
    status: N(e.status || e.result?.status),
    error: g(e.error),
    output: e.output,
    asset: e.asset,
    version: e.version,
    result: e.result,
    approval: e.approval,
    interaction: e.interaction,
    persists_result: !!e.persists_result,
    agent_run_id: Number(e.agent_run_id || 0),
    runTiming: oe(e.run_timing)
  } : null;
}
function se(e) {
  return Array.isArray(e) ? e.map(z).filter((t) => !!t) : [];
}
function qt(e, t = "") {
  if (!e || typeof e != "object")
    return null;
  const n = String(t || "").trim(), r = se(e.node_results), o = n ? r.find((i) => i.node_key === n) : r[0];
  return o || z(
    n && !String(e.node_key || "").trim() ? { ...e, node_key: n } : e
  );
}
function ae(e) {
  return e ? de(
    e.error,
    e.result?.error,
    e.output?.error
  ) : "";
}
function qe(e) {
  if (!e)
    return "";
  const t = [...e.node_results || []].reverse().find((n) => N(
    n.status || n.result?.status
  ) === "fail");
  return de(
    ae(t),
    e.output?.error,
    e.error
  );
}
function Yt(e, t = "节点运行失败") {
  return ce(
    ae(e),
    t
  );
}
function Wt(e, t = "画布运行失败") {
  return ce(qe(e), t);
}
function ce(e, t = "运行失败") {
  const n = g(e);
  return n ? n.includes("InputImageSensitiveContentDetected") || n.includes("PrivacyInformation") ? "参考图片可能包含真人或隐私信息，请更换参考图后重试。" : n.includes("资产当前版本已变化") ? "引用的资产版本已变化，请刷新画布后重试。" : n.length > 500 ? `${n.slice(0, 497)}...` : n : t;
}
function Ye(...e) {
  for (const t of e) {
    const n = g(t);
    if (n)
      return n;
  }
  return "";
}
const ue = /* @__PURE__ */ new Set([
  "画布运行失败",
  "节点运行失败",
  "节点执行失败",
  "运行失败",
  "执行出错"
]);
function Xt(e) {
  return ue.has(g(e));
}
function Ht(e) {
  const t = g(e);
  return t.includes("运行已取消") || t.includes("运行已停止");
}
function de(...e) {
  let t = "";
  for (const n of e) {
    const r = g(n);
    if (r && (t ||= r, !ue.has(r)))
      return r;
  }
  return t;
}
function g(e) {
  if (typeof e == "string")
    return e.trim();
  if (e instanceof Error)
    return e.message.trim();
  if (!e || typeof e != "object" || Array.isArray(e))
    return "";
  const t = e, n = Ye(t.error, t.message, t.msg);
  if (n)
    return n;
  const r = g(t.code), o = g(t.detail);
  return [r, o].filter(Boolean).join(": ");
}
function We(e) {
  if (!e || typeof e != "object")
    return null;
  const t = Array.isArray(e.nodes) ? e.nodes.map(Xe).filter((r) => !!r) : [], n = Array.isArray(e.edges) ? e.edges.map(He).filter((r) => !!r) : [];
  return {
    nodes: t,
    edges: n,
    incoming: Y(e.incoming),
    outgoing: Y(e.outgoing),
    order: Array.isArray(e.order) ? e.order.map((r) => String(r || "")).filter(Boolean) : t.map((r) => r.id)
  };
}
function Xe(e) {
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
function Y(e) {
  const t = /* @__PURE__ */ new Map();
  if (!e || typeof e != "object" || Array.isArray(e))
    return t;
  for (const [n, r] of Object.entries(e)) {
    const o = Array.isArray(r) ? r.map((i) => String(i || "")).filter(Boolean) : [];
    t.set(String(n), o);
  }
  return t;
}
function Je(e) {
  const t = String(e?.node_key || ""), n = Number(e?.node_run_id || 0);
  return !t || n <= 0 ? null : {
    node_run_id: n,
    node_id: Number(e?.node_id || 0),
    node_key: t,
    node_type: String(e?.node_type || ""),
    status: N(e?.status),
    persists_result: !!e?.persists_result,
    runTiming: oe(e?.run_timing)
  };
}
const M = "primary_text", Ze = /* @__PURE__ */ new Set([
  "prompt",
  "input",
  "textarea",
  "text",
  "string"
]), Qe = /* @__PURE__ */ new Set([
  "text",
  "llm",
  "rich",
  "richtext",
  "document"
]), R = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function et(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const r of e) {
    const o = String(r.key || "").trim(), i = String(r.type || "").trim().toLowerCase(), s = String(r.value_type || "string").trim().toLowerCase();
    !o || R.has(o) || t.has(o) || !Ze.has(i) || s === "number" || (t.add(o), n.push(o === r.key ? r : { ...r, key: o }));
  }
  return n;
}
function tt(e, t, n) {
  const r = n.trim(), o = S(t?.paramBindings);
  return et(e).filter(
    (i) => pe(o, i.key, r)
  );
}
function Jt(e, t, n) {
  return pe(
    S(e?.paramBindings),
    t,
    n
  );
}
function nt(e) {
  if (e.length !== 1)
    return;
  const t = e[0], n = String(t.key || "").trim();
  return n && !R.has(n) ? n : void 0;
}
function rt(e) {
  const t = nt(e);
  return t ? { kind: "automatic", targetParamKey: t } : e.length > 1 ? { kind: "choose", params: e } : { kind: "unavailable" };
}
function Zt(e, t, n = !1) {
  const r = (t?.length || 0) + (n ? 1 : 0);
  if (e) {
    let o = r;
    (e.purpose === "storyboard_lyrics" && n || e.purpose !== "storyboard_lyrics" && e.targetParamKey && t?.some((s) => s.key === e.targetParamKey)) && (o -= 1);
    const i = !!(t && o > 0);
    return {
      label: e.label,
      interactive: i,
      showChevron: i,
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
function Qt(e, t, n) {
  const r = S(t?.paramBindings), o = new Set(
    Object.values(r || {}).map((c) => c.sourceNodeId)
  ), i = [
    ...new Set(e.map((c) => c.trim()).filter(Boolean))
  ].filter((c) => !o.has(c));
  if (i.length !== 1)
    return;
  const s = i[0], a = rt(
    tt(n, t, s)
  );
  return a.kind === "automatic" ? { sourceNodeId: s, targetParamKey: a.targetParamKey } : void 0;
}
function it(e) {
  return K(e.type) === "prompt" || K(e.key) === "prompt" ? "提示词" : String(e.name || "").trim() || "文本参数";
}
function en(e) {
  return !e || e.outputType === "setting" || e.outputType === "storyboard" ? !1 : e.type === "agent" ? !0 : e.type === "power" ? !Ee(e.power, e.kind, e.outputType) && D(e.power?.kind, e.kind, e.outputType) : e.type === "asset" ? D(e.asset?.kind, e.kind, e.outputType) : D(e.kind, e.outputType);
}
function tn(e) {
  return !!(e?.type === "power" && e.composerDraft?.storyboardWorkType === "mv" && te(e.power, e.kind, e.outputType));
}
function S(e) {
  const t = W(e), n = [];
  for (const [r, o] of Object.entries(t)) {
    const i = r.trim(), s = W(o), a = String(
      s.sourceNodeId ?? s.source_node_id ?? ""
    ).trim(), c = String(
      s.sourceOutput ?? s.source_output ?? M
    ).trim().toLowerCase();
    !i || R.has(i) || !a || c !== M || n.push([
      i,
      {
        sourceNodeId: a,
        sourceOutput: M
      }
    ]);
  }
  return n.length > 0 ? Object.fromEntries(n) : void 0;
}
function nn(e) {
  const t = S(e);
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
function ot(e, t, n) {
  const r = t.trim(), o = n.trim();
  return !r || R.has(r) || !o ? e : {
    ...e,
    paramBindings: {
      ...S(e.paramBindings) || {},
      [r]: {
        sourceNodeId: o,
        sourceOutput: M
      }
    }
  };
}
function rn(e, t, n) {
  const r = t.trim();
  if (!r)
    return e;
  const o = n.trim();
  return !o || R.has(o) ? e : ot(
    fe(e, r),
    o,
    r
  );
}
function st(e, t, n = []) {
  const r = t.trim(), o = S(e?.paramBindings);
  if (!r || !o)
    return;
  const i = Object.entries(o).filter(([, c]) => c.sourceNodeId === r).map(([c]) => c).sort();
  if (i.length === 0)
    return;
  const s = new Map(
    n.map((c) => [c.key.trim(), it(c)])
  ), a = i.map(
    (c) => s.get(c) || "文本参数"
  );
  return {
    targetParamKeys: i,
    targetParamKey: i.length === 1 ? i[0] : void 0,
    label: a.length === 1 ? a[0] : `${a[0]} +${a.length - 1}`
  };
}
function on(e, t, n = []) {
  const r = t.trim();
  if (r && String(e?.storyboardLyricsSourceNodeId || "").trim() === r)
    return {
      purpose: "storyboard_lyrics",
      targetParamKeys: [],
      label: "歌词"
    };
  const o = st(e, r, n);
  return o ? { ...o, purpose: "param" } : void 0;
}
function sn(e, t) {
  const n = t.trim();
  if (!n)
    return e;
  const r = me(e, n);
  return r.storyboardLyricsSourceNodeId === n ? r : { ...r, storyboardLyricsSourceNodeId: n };
}
function me(e, t) {
  const n = t.trim(), r = S(e.paramBindings);
  if (!n || !r)
    return e;
  const o = Object.fromEntries(
    Object.entries(r).filter(
      ([, i]) => i.sourceNodeId !== n
    )
  );
  return Object.keys(o).length === Object.keys(r).length ? e : at(e, o);
}
function fe(e, t) {
  const n = t.trim();
  if (!n)
    return e;
  const r = me(e, n);
  if (String(r.storyboardLyricsSourceNodeId || "").trim() !== n)
    return r;
  const { storyboardLyricsSourceNodeId: o, ...i } = r;
  return i;
}
function an(e, t) {
  if (t.size === 0)
    return e;
  let n = !1;
  const r = e.map((o) => {
    let i = o.composerDraft;
    if (!i?.paramBindings && !i?.storyboardLyricsSourceNodeId)
      return o;
    for (const s of t)
      i = fe(i, s);
    return i === o.composerDraft ? o : (n = !0, { ...o, composerDraft: i });
  });
  return n ? r : e;
}
function K(e) {
  return String(e || "").trim().toLowerCase();
}
function D(...e) {
  const t = e.map(K).find(Boolean) || "";
  return Qe.has(t);
}
function at(e, t) {
  const { paramBindings: n, ...r } = e;
  return Object.keys(t).length > 0 ? { ...r, paramBindings: t } : r;
}
function pe(e, t, n) {
  const r = t.trim(), o = n.trim();
  if (!r || R.has(r) || !o)
    return !1;
  const i = e?.[r];
  return !i || i.sourceNodeId === o;
}
function W(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
const le = [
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
], ct = new Map(
  le.map((e) => [e.key, e])
), cn = le.map(({ key: e, label: t, description: n }) => ({
  key: e,
  label: t,
  description: n
}));
function _e(e) {
  return ct.get(
    String(e || "").trim()
  );
}
function un(e, t = "") {
  const n = dt(e), r = x(n.key), o = _e(
    r || ut(t)
  );
  if (!o)
    return r ? {
      key: r,
      label: x(n.label),
      description: x(n.description)
    } : void 0;
  const i = x(n.label), s = x(n.description);
  return {
    key: o.key,
    label: o.key === "import" && i === "导入" ? o.label : i || o.label,
    description: o.key === "import" && s === "导入资产并连接到当前节点。" ? o.description : s || o.description
  };
}
function dn(e, t) {
  if (e.type !== "function")
    return !1;
  const n = _e(e.functionOption?.key);
  return !!(n && (!t || n.key === t));
}
function ut(e) {
  const t = e.trim();
  return t === "开始" ? "start" : t === "导入" || t === "引用" ? "import" : t === "展示" ? "display" : t.includes("保存") ? "save" : "";
}
function dt(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function x(e) {
  return typeof e == "string" ? e.trim() : "";
}
function ye(e, t) {
  return `${e}:${t}`;
}
const mt = [
  "characters",
  "scenes",
  "props"
], mn = [
  V("characters", "角色组", "character", 0),
  V("scenes", "场景组", "scene", 1),
  V("props", "道具组", "prop", 2),
  {
    key: "shot_images",
    title: "镜头参考图组",
    itemType: "shot_image",
    powerKind: "image",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: mt,
    layoutIndex: 0,
    enabled: J,
    items: lt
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
    enabled: Z,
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
    items: _t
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
    enabled: Se,
    items: yt
  }
];
function ft(e) {
  return e?.continue_previous || e?.match_previous && e.handoff?.match_action;
}
function ge(e, t) {
  if (t.kind === "narration" || e.production_plan.voice_mode === "narration")
    return "master:narration";
  const n = (t.character_id || "").trim();
  return n ? `master:char:${n}` : `master:offscreen:${(t.offscreen_speaker || "").trim() || t.id}`;
}
function pt(e) {
  const t = xe(e), n = e.production_plan.voice_mode, r = B(e) && n === "dialogue";
  return e.shots.map((o, i) => {
    const s = we(o), { start: a, end: c } = Q(e.shots, i, e.chapter_boundary?.connection === "continue"), f = a && a.shotId !== o.id ? a.shotId : void 0, u = e.shots[i + 1], m = u?.match_previous && u.handoff?.match_action ? "first_last" : o.shot_image_mode, _ = a && !f ? [a] : [];
    m === "first_last" && _.push(c);
    const l = f ? [{ type: "shot", id: f }] : [], h = _.map(
      (T) => F(T.shotId, T.role)
    );
    let C, b;
    if (r) {
      const T = o.speech.find(
        ($) => $.kind === "dialogue" && $.speaker_mode !== "offscreen" && !!$.text.trim()
      );
      T && (C = T.id, b = ge(
        e,
        T
      ), l.push({ type: "speech", id: b }));
    }
    return {
      type: "shot",
      visualContext: j(e, O(e, o)),
      id: o.id,
      title: "镜头 " + (o.order || i + 1),
      prompt: St(e, o, i),
      dependencyItems: l,
      referenceItems: h,
      externalReferences: xt(e, o),
      paramValues: {
        aspectRatio: e.aspect_ratio,
        duration: s
      },
      shotId: o.id,
      shotImageMode: m,
      sharedStartShotId: f,
      shotDuration: s,
      requiredDurationValues: t,
      continuityAnchor: o.continuity_anchor,
      ...C ? { speechLineId: C } : {},
      ...b ? { speechMasterItemId: b } : {}
    };
  });
}
function F(e, t) {
  return { type: "shot_image", id: ve(e, t) };
}
function lt(e, t) {
  const n = e.shots.flatMap((i, s) => {
    const a = s === 0 && e.chapter_boundary?.connection === "continue", { start: c } = Q(e.shots, s, a);
    return (c?.shotId === i.id ? ["start", "end"] : ["end"]).map((u) => {
      const m = u === "end" ? "last_frame" : "first_frame", _ = kt(e, i, s, u, a);
      return {
        ...F(i.id, u),
        visualContext: j(e, O(e, i)),
        title: "镜头 " + (i.order || s + 1) + " " + Re[m],
        prompt: It(i, u, e.shots[s + 1]?.continue_previous === !0),
        ..._,
        paramValues: { aspectRatio: e.aspect_ratio },
        shotId: i.id,
        shotImageMode: m,
        frameRole: u,
        frameMediaItems: Te(m)
      };
    });
  });
  if (!Z(e)) return n;
  const r = new Set(e.shots.filter(
    (i, s) => i.shot_image_mode === "first_last" || e.shots[s + 1]?.match_previous && e.shots[s + 1]?.handoff?.match_action
  ).map((i) => i.id)), o = new Set(n.filter(
    (i) => i.frameRole === "start" || r.has(i.shotId) || !!t?.requiredEndShotIds?.has(i.shotId)
  ).map((i) => i.id));
  for (const i of [...n].reverse())
    if (o.has(i.id))
      for (const s of i.dependencyItems) o.add(s.id);
  return n.filter((i) => o.has(i.id));
}
function V(e, t, n, r) {
  return {
    key: e,
    title: t,
    itemType: n,
    powerKind: "image",
    outputType: "general",
    direction: "upstream",
    layoutIndex: r,
    enabled: (o, i) => J(o) && o.materials.some(X(n, i)),
    items: (o, i) => o.materials.filter(X(n, i)).map((s) => {
      const a = Tt(
        o,
        s
      );
      return {
        type: n,
        id: s.id,
        title: s.name,
        prompt: gt(s),
        visualContext: j(o, [s]),
        externalReferences: a
      };
    })
  };
}
function X(e, t) {
  return (n) => n.type === e && !t?.settingItemKeys?.has(
    ye(n.type, n.id)
  );
}
function _t(e) {
  const t = /* @__PURE__ */ new Map(), n = [], r = e.narrator_voice.trim(), o = e.production_plan.voice_mode;
  for (const i of e.shots)
    for (const s of i.speech) {
      const a = s.text.trim();
      if (!a) continue;
      const c = ge(e, s), f = c === "master:narration" || o === "narration";
      let u = t.get(c);
      if (!u) {
        let m = "旁白配音母带", _ = r, l;
        if (!f) {
          l = (s.character_id || "").trim() || void 0;
          const h = l ? e.materials.find(
            (b) => b.type === "character" && b.id === l
          ) : void 0;
          m = `${h?.name || s.offscreen_speaker || "角色"} 配音母带`, _ = (h?.voice || "").trim() || r;
        }
        u = {
          id: c,
          title: m,
          voice: _,
          kind: f ? "narration" : "dialogue",
          characterId: l,
          lines: []
        }, t.set(c, u), n.push(c);
      }
      u.lines.push({
        lineId: s.id,
        shotId: i.id,
        text: a,
        startTime: s.start_time,
        speakerMode: s.speaker_mode
      });
    }
  return n.map((i) => {
    const s = t.get(i);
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
function yt(e) {
  return e.shots.flatMap((t, n) => {
    const r = Ne(t);
    return r.length ? [
      {
        type: "subtitle",
        id: t.id,
        title: `镜头 ${t.order || n + 1} 字幕`,
        prompt: r.map((o) => o.text).join(" / "),
        localOutput: {
          type: "storyboard_subtitles",
          shot_id: t.id,
          tracks: r
        },
        shotId: t.id,
        shotDuration: t.duration
      }
    ] : [];
  });
}
function j(e, t) {
  return JSON.stringify([
    e.visual_mode,
    e.style_prompt.trim(),
    t.map((n) => [n.id, n.type, n.name, n.prompt.trim()])
  ]);
}
function gt(e) {
  return e.prompt.trim() || `${e.name}素材`;
}
function ht(e) {
  return e.map((t) => ({
    type: t.type,
    id: t.id
  }));
}
function kt(e, t, n, r, o) {
  const i = Ce(
    e.shots,
    n,
    r,
    e.materials
  ), s = !o && i.anchorID && i.anchorFrameRole ? F(i.anchorID, i.anchorFrameRole) : void 0, a = new Set(o ? t.material_ids : i.materialIDs), c = O(e, t).filter(
    (u) => a.has(u.id)
  ), f = bt(
    e,
    o ? t.reference_keys : i.referenceKeys,
    o || i.includeGlobalReferences,
    c
  );
  return {
    dependencyItems: s ? [s] : [],
    referenceItems: [...s ? [s] : [], ...ht(c)],
    externalReferences: f
  };
}
function bt(e, t, n, r) {
  const o = new Set(
    r.flatMap((s) => s.reference_keys)
  );
  if (r.length)
    for (const s of E(e, "image"))
      o.add(s.key);
  const i = new Set(t);
  return L(
    e.references.filter(
      (s) => s.kind === "image" && !o.has(s.key) && (ke.image.has(s.purpose) ? n : i.has(s.key))
    )
  );
}
function It(e, t, n) {
  const r = ee(e, t), o = t === "end" ? e.continuity_state.exit.trim() : e.continuity_state.entry.trim();
  return he([
    e.spatial_layout.trim() ? `空间关系：${e.spatial_layout.trim()}` : "",
    `${t === "end" ? "尾帧" : "首帧"}状态：${o}`,
    r ? "静态构图：" + r : "",
    t === "end" && e.camera_instruction ? "本段摄影安排：" + e.camera_instruction : "",
    t === "end" && n && e.handoff?.outgoing && e.handoff.outgoing !== o ? "共享接点：" + e.handoff.outgoing : "",
    t === "end" && n && e.handoff?.outgoing_motion ? "接点进行中的动作：" + e.handoff.outgoing_motion : ""
  ]);
}
function St(e, t, n) {
  const r = ee(t, "video"), o = U(e, n - 1), i = U(e, n), s = t.continue_previous || t.handoff?.match_action ? e.shots[n - 1]?.handoff?.outgoing_motion : "", a = e.shots[n + 1], c = ft(a), f = c ? t.handoff?.outgoing_motion : "";
  return he([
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
    f ? "出点进行中的动作：" + f : "",
    t.continue_previous && e.shots[n - 1]?.handoff?.camera_through ? "承接摄影路线：" + e.shots[n - 1].handoff.camera_through : "",
    a?.continue_previous && t.handoff?.camera_through ? "交给下一段的摄影路线：" + t.handoff.camera_through : "",
    t.handoff?.camera_path ? "连续经过的空间路线：" + t.handoff.camera_path : "",
    t.camera_instruction.trim() ? `运镜：${t.camera_instruction.trim()}` : "",
    t.handoff?.sound_cue ? "开场环境底声：" + t.handoff.sound_cue : "",
    o ? "开场前 " + o + " 毫秒只保留底声" : "",
    i ? "结束前 " + i + " 毫秒只延续底声" : "",
    ...Ae(e) ? [
      "声音方式：视频原声",
      ...t.speech.filter((u) => u.text.trim()).map((u) => {
        const m = e.materials.find((h) => h.id === u.character_id), _ = u.kind === "narration" ? "旁白" : m?.name || u.offscreen_speaker || u.character_id, l = u.kind === "narration" ? e.narrator_voice : m?.voice;
        return `${u.start_time}秒，${_}（${u.kind === "narration" || u.speaker_mode === "offscreen" ? "画外" : "出镜"}）：${u.text}${l ? `；声线：${l}` : ""}`;
      })
    ] : B(e) && e.production_plan.voice_mode === "dialogue" ? (() => {
      const u = t.speech.filter(
        (m) => m.text.trim() && m.kind === "dialogue" && m.speaker_mode !== "offscreen"
      );
      return u.length > 0 ? [
        "声音方式：角色对白音频驱动（画面一开始立刻自然开口说完整台词，不要提前沉默停顿，边说边做自然动作与表情，后期自动 ADR 替换原声）",
        ...u.map((m) => `${e.materials.find(
          (h) => h.id === m.character_id
        )?.name || m.offscreen_speaker || m.character_id}出镜清晰说出：「${m.text.trim()}」`)
      ] : ["声音方式：空镜/反应静音镜头（人物闭口不说话，仅做眼神与神态表演）"];
    })() : B(e) && e.production_plan.voice_mode === "narration" ? ["声音方式：全片旁白配音（画面角色全程闭口不说话、不对口型，只做肢体与表情表演）"] : []
  ]);
}
function he(e) {
  return e.filter(Boolean).join(`
`);
}
function Tt(e, t) {
  return L([
    ...e.references.filter(
      (n) => n.kind === "image" && t.reference_keys.includes(n.key)
    ),
    ...E(e, "image")
  ]);
}
const Rt = {
  shot: 10,
  product: 20,
  brand_logo: 25,
  character: 30,
  prop: 40,
  scene: 50,
  visual_style: 60,
  brand_style: 70
};
function H(e) {
  return Rt[e.purpose] ?? 80;
}
function xt(e, t) {
  const n = e.references.filter(
    (s) => s.kind === "image" && t.reference_keys.includes(s.key)
  ).sort(
    (s, a) => H(s) - H(a)
  ), r = {
    character: 1,
    prop: 2,
    scene: 3
  }, i = [...O(e, t)].sort(
    (s, a) => (r[s.type] ?? 9) - (r[a.type] ?? 9)
  ).flatMap(
    (s) => e.references.filter(
      (a) => a.kind === "image" && s.reference_keys.includes(a.key)
    )
  );
  return L([
    ...n,
    ...i,
    ...E(e, "image"),
    ...e.references.filter(
      (s) => s.kind === "video" && t.reference_keys.includes(s.key)
    ),
    ...E(e, "video")
  ]);
}
const ke = {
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
  const n = ke[t];
  return e.references.filter(
    (r) => r.kind === t && n.has(r.purpose)
  );
}
function L(e) {
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e)
    n.has(r.asset_id) || (n.add(r.asset_id), t.push(r));
  return t;
}
function wt(e) {
  return ne(e)?.materials || [];
}
function be(e, t) {
  return e.find((n) => n.id === t && n.type === "power" && n.outputType === "setting");
}
function Ie(e, t, n) {
  let r;
  for (const o of t) {
    if ((o.logicalTo || o.to) !== n || o.executionMode === "manual") continue;
    const i = be(e, o.logicalFrom || o.from);
    if (i) {
      if (r && r.id !== i.id) return;
      r = i;
    }
  }
  return r;
}
function fn(e, t, n, r, o) {
  return e.find((i) => te(i.power, i.kind, i.outputType) && i.composerDraft?.promptContent?.parts.some(
    (s) => s.type === "reference" && s.ref_type === "asset" && s.ref_id === r && s.ref_content_selection?.kind === "unit" && s.ref_content_selection.ids.length === 1 && s.ref_content_selection.ids[0] === o
  ) && Ie(e, t, i.id)?.id === n);
}
function pn(e, t, n) {
  const r = /* @__PURE__ */ new Map(), o = Ie(e, t, n);
  if (!o) return r;
  for (const i of e) {
    const s = i.storyboardItem;
    s?.sourceNodeId === o.id && ["character", "scene", "prop"].includes(s.itemType) && r.set(ye(s.itemType, s.itemId), i);
  }
  return r;
}
function ln(e, t) {
  const n = e.storyboardItem;
  if (!n || !["character", "scene", "prop"].includes(n.itemType) || !e.asset && !e.resultRef && e.resultOutput == null)
    return "";
  const r = be(t, n.sourceNodeId);
  if (!r) return "";
  const o = wt(r).find(
    (a) => a.id === n.itemId
  );
  if (!o) return "此设定已移除；旧形象仍保留，请更新分镜引用";
  const i = e.asset?.version?.source?.story_setting;
  if (!i) return "此形象尚未绑定当前设定，请重新生成";
  if (i.name !== o.name || i.prompt !== o.prompt)
    return "设定已更新；当前显示旧形象，重新生成后用于后续制作";
  const s = ne(r);
  return i.visual_mode !== s.visual_mode || i.aspect_ratio !== s.aspect_ratio || i.style_prompt_input !== s.style_prompt ? "全片画风或画幅已更新；当前显示旧形象，请重新生成" : "";
}
export {
  Ue as $,
  tt as A,
  _e as B,
  Ge as C,
  Ht as D,
  Lt as E,
  Gt as F,
  Wt as G,
  ln as H,
  $e as I,
  fe as J,
  on as K,
  Zt as L,
  Jt as M,
  rn as N,
  sn as O,
  Qt as P,
  rt as Q,
  Bt as R,
  mn as S,
  be as T,
  an as U,
  De as V,
  Ut as W,
  Kt as X,
  Yt as Y,
  qt as Z,
  oe as _,
  it as a,
  S as a0,
  un as a1,
  nn as a2,
  Xt as a3,
  ae as a4,
  zt as a5,
  qe as b,
  cn as c,
  Ft as d,
  ce as e,
  Et as f,
  Pt as g,
  $t as h,
  jt as i,
  Dt as j,
  Ve as k,
  Mt as l,
  v as m,
  Ot as n,
  re as o,
  ge as p,
  pn as q,
  ye as r,
  Ie as s,
  fn as t,
  Oe as u,
  Vt as v,
  At as w,
  dn as x,
  en as y,
  tn as z
};
