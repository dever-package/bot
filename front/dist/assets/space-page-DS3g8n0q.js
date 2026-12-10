import { a as U, j as f, F as Yt, u as Wf } from "./preloadable-B1T3VoY7.js";
import { a9 as Ba, aa as Oo, x as Qn, y as Cr, ab as yn, z as Hf, ac as tu, ad as Dt, n as qc, k as as, ae as Jf, af as nu, ag as ou, B as za, D as Gc, l as ru, ah as Wc, ai as Hc, aj as su, ak as Yf, al as Xf, am as Zf, an as ji, ao as Qf, ap as ep, aq as tp, ar as Jc, as as np, at as Hr, au as cr, av as Yc, aw as Ua, ax as Xc, ay as op, az as iu, C as rp, E as Qr, h as sp, i as au, aA as ip, aB as ap, aC as cp, aD as Ki, aE as Zc, aF as ai, s as qi, aG as dp, aH as Qc, aI as up, aJ as lp, aK as fp, aL as pp, aM as mp, aN as ed, aO as Gi, aP as gp, aQ as yp, J as fa, aR as hp, aS as td, aT as wp, aU as vp, aV as bp, aW as Np, aX as Ip, aY as Sp, aZ as Cp } from "./writing-reference-mXrn3lhI.js";
import { m as _r, l as La, q as cu, j as _p, s as Rp, t as kp, S as du, u as Wi, e as uu, v as lu, r as to, c as xp, w as Tp } from "./space-assistant-layout-B9KyeCM0.js";
import { p as Nt, m as Ii, R as fu, T as pu, U as mu, V as Mp, W as Ap, X as ci, Y as cs, Z as Dp, _ as gu, $ as Pp, a0 as Ep, a1 as Op, a2 as pa, a3 as nd, a as $a, a4 as Fe, a5 as Et, i as Fp, a6 as yu, a7 as Bp, a8 as vs, a9 as Ro, aa as bs, e as je, j as zp, ab as Ns, ac as hu, f as Up, ad as ma, ae as Lp, af as $p, ag as ko, ah as Vp, x as jp, G as Va, d as di, ai as wu } from "./asset-audio-preview-DGbUE9x_.js";
import { n as Kp, o as vu, v as od, p as qp, q as ja, S as ui, r as Gp, t as Ka, u as Wp, f as Hp, s as Jp, l as bu, w as Nu, x as sn, y as fr, z as Qs, A as Yp, B as Is, i as Tn, c as Xp, C as Mn, D as Hi, E as Rr, F as Fo, d as bt, G as Iu, H as pr, I as Xn, J as rd, K as Ji, L as Zp, M as Qp, N as Su, O as Cu, P as em, Q as tm, R as nm, T as _u, U as om, W as rm, X as qa, Y as sm, Z as im, _ as am, $ as cm } from "./space-story-setting-reference-CLHR5nds.js";
import { o as dm, s as Bo, c as hr, C as wr, b as Ss, P as li, i as um, d as Ru, e as lm } from "./space-content-view-BD2bWZ4p.js";
import { e as sd, h as Ga, q as dr, t as fm, v as pm, w as id, m as ga, s as mm, x as gm, S as ym, C as Ae, y as hm, z as wm, B as vm, D as bm, A as ad, E as Nm, F as Im, G as ku, H as Sm, I as Cm, J as _m, W as Rm, K as km, L as ds, M as xm, O as xu, p as Tm, P as Mm, Q as Am, R as Dm, T as Pm, U as Em, a as Om, V as Fm, X as Bm, Y as zm, b as Um, Z as Lm, u as $m, c as Vm } from "./node-detail-header-DmuxaUNM.js";
import { i as Pt, c as Wa, S as xo, o as Tu } from "./space-node-runtime-Bo-qaabW.js";
import { j as jm, c as Km, C as qm, a as Gm, r as Wm, k as Hm, l as Jm } from "./writing-run-labels-CIiDdckU.js";
import { b as ee, a as W, d as le, h as F, u as ce, l as us, S as De, r as Ha, p as Ym, o as Mu } from "./file-kind-X0KKJPkQ.js";
import { N as Xm, n as Zm, g as Qm, B as cd, E as eg, a as tg, b as ng, i as og, M as rg, c as sg, P as Je, H as ig } from "./interaction-8dGjNTNl.js";
import { k as Ja, q as Au, s as dd, ag, h as cg, m as dg, aX as ug, aY as Du, ad as lg, au as Pu, P as Eu, L as ya, c as fg, aZ as pg, r as zo, j as Ya, i as mg, C as Xa, b as Za, a_ as gg, X as Ou, A as yg, z as hg, ah as wg, a$ as vg, b0 as bg, aU as Ng, b1 as Ig, l as Sg, W as Cg, a6 as ud, a7 as ld, a5 as _g, b2 as Rg, e as Fu, x as Bu } from "./vendor-icons-uzUOeKcu.js";
import { t as kg, r as ei } from "./asset-upload-progress-DID-32U3.js";
import { u as xg } from "./project-dialogs-Be_GnZ1e.js";
import { O as Qa, a as Tg, Q as zu, A as Mg, B as Ag, R as Dg, D as Pg, C as Uu, T as Eg } from "./space-media-references-DA1I-5gt.js";
import { P as Og } from "./power-icon-DophPJyV.js";
import { B as yt, x as Cs, y as To, s as Ot, z as Hs, C as Fg } from "./asset-preview-CQng4JE5.js";
import { n as Bg, i as zg } from "./text-content-save-actions-Cnn55YV2.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./space-page-C7syFRMd.css", import.meta.url).href]);
function Ug(e) {
  const t = e.resultRef?.asset_id ?? e.asset?.id, n = e.resultRef?.version_id ?? e.asset?.version?.id ?? e.asset?.version_id, s = [e.asset?.version, ...e.asset?.versions || []].find(
    (r) => r && r.id === n && r.asset_id === t
  );
  return s ? sd(e, s, {
    includeNodeResult: !1
  }) : sd({
    ...e,
    asset: void 0,
    result: void 0,
    resultOutput: e.resultOutput
  });
}
const fd = 160, pd = 72, md = 72, fi = 72, ls = 24, fs = 24, ps = 40, Mo = 2, pi = { width: 180, height: 180 }, Lg = "storyboard-derived-layout-v7";
function Lu(e) {
  const t = e.groups.map((N) => ({
    ...N,
    size: jg(N)
  })), n = /* @__PURE__ */ new Map(), o = [...t].sort(Js), s = Kg(
    "workspace",
    o
  ), r = t.filter((N) => N.direction === "upstream").sort(Js), i = t.filter(
    (N) => N.direction === "downstream" && N.powerKind !== "audio"
  ).sort(Js), c = t.filter(
    (N) => N.direction === "downstream" && N.powerKind === "audio"
  ).sort(Js), a = i.reduce(
    (N, S) => Math.max(N, S.size.height),
    0
  ), u = i.length ? e.sourceNode.y - a - md : e.sourceNode.y, l = e.sourceNode.x - fd;
  let y = u;
  for (const N of r)
    n.set(N.key, {
      bounds: {
        x: l - N.size.width,
        y,
        width: N.size.width,
        height: N.size.height
      },
      layoutKey: `${s}:${N.key}`
    }), y += N.size.height + md;
  let v = e.sourceNode.x;
  for (const N of i)
    n.set(N.key, {
      bounds: {
        x: v,
        y: u,
        width: N.size.width,
        height: N.size.height
      },
      layoutKey: `${s}:${N.key}`
    }), v += N.size.width + pd;
  let I = e.sourceNode.x + e.sourceNode.width + fd;
  for (const N of c)
    n.set(N.key, {
      bounds: {
        x: I,
        y: e.sourceNode.y,
        width: N.size.width,
        height: N.size.height
      },
      layoutKey: `${s}:${N.key}`
    }), I += N.size.width + pd;
  return n;
}
function $g(e, t, n) {
  const o = t.filter((c) => c.groupId === e.id), s = n.kind === "audio", r = s ? n.width : Math.max(pi.width, n.width), i = s ? n.height : Math.max(pi.height, n.height);
  for (let c = 0; c < o.length + 100; c += 1) {
    const a = c % Mo, u = Math.floor(c / Mo), l = {
      x: e.x + ls + a * (r + fs),
      y: e.y + fi + u * (i + ps)
    };
    if (o.every(
      (y) => !qg(
        { ...l, width: n.width, height: n.height },
        y
      )
    ))
      return l;
  }
  return {
    x: e.x + ls,
    y: e.y + fi
  };
}
function $u(e, t) {
  const n = t.some((r) => r.kind === "audio"), o = {
    width: Math.max(
      n ? 0 : pi.width,
      ...t.map((r) => r.width)
    ),
    height: Math.max(
      n ? 0 : pi.height,
      ...t.map((r) => r.height)
    )
  }, s = /* @__PURE__ */ new Map();
  return t.forEach((r, i) => {
    const c = i % Mo, a = Math.floor(i / Mo);
    s.set(r.id, {
      x: e.x + ls + c * (o.width + fs),
      y: e.y + fi + a * (o.height + ps)
    });
  }), {
    ...Vu(t.length, o),
    positions: s
  };
}
function Vg(e) {
  return Ba(e || void 0);
}
function jg(e) {
  const t = Vg(
    e.power || { kind: e.powerKind, outputType: "" }
  );
  return Vu(e.itemCount, t);
}
function Vu(e, t) {
  const n = Math.max(1, Math.ceil(e / Mo));
  return {
    width: ls * 2 + t.width * Mo + fs * (Mo - 1),
    height: fi + ls + n * t.height + (n - 1) * ps
  };
}
function Kg(e, t) {
  return [
    Lg,
    e,
    ...t.map(
      (n) => `${n.key}:${n.itemCount}:${n.size.width}x${n.size.height}`
    )
  ].join("|");
}
function Js(e, t) {
  return e.layoutIndex - t.layoutIndex || e.key.localeCompare(t.key);
}
function qg(e, t) {
  return !(e.x + e.width + fs <= t.x || t.x + t.width + fs <= e.x || e.y + e.height + ps <= t.y || t.y + t.height + ps <= e.y);
}
const ju = "storyboard-soundtrack";
function Gg(e) {
  let t = !1;
  const n = e.map((o) => {
    if (o.storyboardItem?.itemType !== "video_compose" || !o.composerDraft?.videoComposition?.storyboardBaseline)
      return o;
    const s = o.storyboardItem.sourceNodeId, r = e.find((a) => a.id === s);
    if (!r) return o;
    const i = Nt([
      r.asset?.version?.content,
      r.resultOutput
    ]);
    if (!i || !Ii(i)) return o;
    const c = Ku({
      storyboard: i,
      sourceNodeId: s,
      nodes: e,
      current: o.composerDraft.videoComposition
    });
    return JSON.stringify(c) === JSON.stringify(o.composerDraft.videoComposition) ? o : (t = !0, {
      ...o,
      composerDraft: { ...o.composerDraft, videoComposition: c }
    });
  });
  return t ? n : e;
}
function Ku(e) {
  const t = new Map(
    (e.current?.clips || []).map((y) => [y.id, y])
  ), n = e.storyboard.shots.map(
    (y, v) => Qg({
      ...e,
      shot: y,
      index: v,
      current: t.get(y.id)
    })
  ), o = Kp({
    version: 3,
    clips: Zg(
      n,
      e.storyboard.timeline_duration_ms
    ),
    audioTracks: [
      ...Jg(e.storyboard),
      ...Yg(e.storyboard, e.sourceNodeId, e.nodes)
    ],
    settings: e.current?.settings || { resolution: "auto", fps: 0 }
  }), s = e.current?.storyboardBaseline, r = fu(e.storyboard), i = mi(
    o.clips,
    s?.clips || [],
    e.current?.clips || [],
    (y, v, I) => Hg(y, v, I, r)
  ), c = mi(
    o.audioTracks,
    s?.audioTracks || [],
    e.current?.audioTracks || [],
    (y, v, I) => ti(y, v, I, [
      "audio",
      "startTime",
      "sourceStart",
      "kind",
      "volume",
      "fit",
      "loop",
      "fadeOut"
    ])
  ), a = new Map(e.storyboard.shots.map((y, v) => [y.id, v])), u = new Map(s?.clips.map((y) => [y.id, y])), l = new Map(o.clips.map((y) => [y.id, y]));
  return i.forEach((y, v) => {
    const I = l.get(y.id);
    if (!I) return;
    const N = t.get(y.id), S = u.get(y.id), x = Wg(e.storyboard, a.get(y.id), y, i[v + 1], c.some((D) => D.kind !== "music")), M = N && S && JSON.stringify(N.transitionToNext) !== JSON.stringify(S.transitionToNext);
    I.transitionToNext = x, y.transitionToNext = M ? N.transitionToNext : x;
  }), {
    ...o,
    clips: r ? i.map((y) => ({
      ...y,
      originalVolume: 0,
      speechTracks: [],
      subtitleTracks: []
    })) : i,
    audioTracks: r ? c.filter((y) => y.id === ju).map((y) => ({ ...y, volume: 1, kind: "music" })) : c,
    storyboardBaseline: {
      clips: o.clips.map(qu),
      audioTracks: o.audioTracks
    }
  };
}
function Wg(e, t, n, o, s) {
  const r = { type: "none", durationMs: 0 }, i = e.shots[t + 1];
  if (!o || o.id !== i?.id || ((i.continue_previous || i.match_previous) && !i.continuity_state?.time_jump && (r.matchColor = !0), i.continue_previous && (r.seamlessContinuation = !0), !mu(e) || s || !i.match_previous && !i.continue_previous || i.continuity_state?.time_jump) || [n, o].some((c) => c.duration < 1 || c.sourceStart || c.originalVolume <= 0 || c.adrAlign || c.speechTracks.length || od(c.visualVideo) !== od(c.originalAudioSource))) return r;
  if (r.carryRoomTone = !0, !i.continue_previous && !i.handoff?.match_action) {
    const c = e.shots[t].speech.some((l) => l.kind === "dialogue" && l.text.trim()), a = i.speech.every((l) => !l.text.trim() || l.start_time >= 0.4);
    if (!i.handoff?.sound_lead_ms && a && c)
      return { ...r, reactionCut: !0 };
    const u = Ap(e, t);
    if (i.handoff?.sound_cue && u >= 100 && u <= 900) return { ...r, soundLeadMs: u };
  }
  return { ...r, matchAmbientLevel: !0 };
}
function Hg(e, t, n, o) {
  const s = ti(e, t, n, [
    "title",
    "visualVideo",
    "originalAudioSource",
    "sourceStart",
    "duration",
    "originalVolume",
    "useOriginalVideo"
  ]);
  return s.speechTracks = o ? [] : mi(
    e.speechTracks,
    t?.speechTracks || [],
    n.speechTracks,
    (r, i, c) => ti(r, i, c, [
      "audio",
      "startTime",
      "sourceStart",
      "fit",
      "kind",
      "characterId",
      "text",
      "volume"
    ])
  ), s.subtitleTracks = mi(e.subtitleTracks, t?.subtitleTracks || [], n.subtitleTracks, (r, i, c) => ti(r, i, c, ["text", "startTime", "endTime", "source", "speechId"])), qu(s);
}
function qu(e) {
  const t = {
    ...e,
    subtitleTracks: ey(
      e.subtitleTracks,
      e.speechTracks,
      e.duration
    )
  };
  return {
    ...t,
    blockingIssues: vu(t)
  };
}
function ti(e, t, n, o) {
  if (!t) return e;
  const s = { ...e };
  for (const r of o)
    JSON.stringify(n[r]) !== JSON.stringify(t[r]) && (s[r] = n[r]);
  return s;
}
function mi(e, t, n, o) {
  const s = new Map(t.map((u) => [u.id, u])), r = new Map(n.map((u) => [u.id, u])), i = new Set(e.map((u) => u.id)), c = e.flatMap((u) => {
    const l = s.get(u.id), y = r.get(u.id);
    return l && !y ? [] : [o(u, l, y || u)];
  }), a = n.filter(
    (u) => !s.has(u.id) && !i.has(u.id)
  );
  return dm(
    [...c, ...a],
    n.map((u) => u.id),
    (u) => u.id
  );
}
function Jg(e) {
  const t = e.references.find(
    (s) => s.purpose === "soundtrack"
  );
  if (!t) return [];
  const n = Number(t.asset_id || 0), o = Number(t.version_id || 0);
  return [
    {
      id: ju,
      ...n > 0 && o > 0 ? {
        audio: { assetId: n, versionId: o, label: t.label || "主音轨" }
      } : {},
      startTime: 0,
      sourceStart: (e.storyboard_range_start_ms || 0) / 1e3,
      kind: "music",
      volume: fu(e) ? 1 : 0.35,
      fit: "trim",
      loop: !1,
      fadeOut: Xg(e) ? 0 : 1
    }
  ];
}
function Yg(e, t, n) {
  if (!pu(e)) return [];
  const o = e.production_plan.voice_mode, s = ms(
    n,
    t,
    "speech",
    "master:narration"
  ), r = gs(s);
  return (o === "narration" ? (() => {
    let c = 0;
    const a = [];
    for (const u of e.shots) {
      for (const l of u.speech)
        l.text.trim() && a.push({
          speech: l,
          startTime: c + l.start_time
        });
      c += u.duration;
    }
    return a;
  })() : Mp(e)).map(({ speech: c, startTime: a }) => {
    const u = gs(
      ms(n, t, "speech", c.id)
    ), l = r ? { ...r, slicedLineId: c.id } : u;
    return {
      id: c.id,
      ...l ? { audio: l } : {},
      speechMasterId: "master:narration",
      startTime: a,
      sourceStart: 0,
      kind: "narration",
      volume: 1,
      fit: "strict",
      loop: !1,
      fadeOut: 0
    };
  });
}
function Xg(e) {
  const t = e.storyboard_range_start_ms, n = e.storyboard_range_end_ms, o = e.storyboard_soundtrack_duration_ms;
  return t != null && n != null && o != null && (t > 0 || n < o);
}
function Zg(e, t) {
  if (!t || t <= 0 || e.length === 0)
    return e;
  const n = Math.round(
    e.reduce((a, u) => a + u.duration, 0) * 1e3
  ), o = e.reduce((a, u, l) => a + (l < e.length - 1 && u.transitionToNext.type !== "none" ? u.transitionToNext.durationMs : 0), 0), s = n - o - t;
  if (s <= 0)
    return e;
  const r = e.length - 1, i = e[r], c = i.duration - s / 1e3;
  return c <= 0 ? e : [...e.slice(0, r), { ...i, duration: c }];
}
function Qg(e) {
  const t = ms(
    e.nodes,
    e.sourceNodeId,
    "shot",
    e.shot.id
  ), n = gs(t), o = !!e.current?.useOriginalVideo, s = pu(e.storyboard), r = e.storyboard.production_plan.voice_mode, i = s && r === "dialogue" ? e.shot.speech.filter((v) => v.kind === "dialogue" && v.text.trim()).map(
    (v) => ty(
      e.storyboard,
      e.nodes,
      e.sourceNodeId,
      v
    )
  ) : [], c = s && r === "dialogue" && e.shot.speech.some(
    (v) => v.kind === "dialogue" && v.speaker_mode !== "offscreen" && !!v.text.trim()
  ), a = n, u = mu(e.storyboard), l = {
    type: "none",
    durationMs: 0
  }, y = {
    id: e.shot.id,
    title: `镜头 ${e.shot.order || e.index + 1}`,
    ...a ? { visualVideo: a } : {},
    ...n ? { originalAudioSource: n } : {},
    duration: e.shot.duration,
    originalVolume: u ? 1 : 0,
    ...c ? { adrAlign: !0 } : {},
    speechTracks: i,
    subtitleTracks: [],
    useOriginalVideo: o,
    blockingIssues: [],
    transitionToNext: l
  };
  return {
    ...y,
    blockingIssues: vu(y)
  };
}
function ey(e, t, n) {
  return e.map((o) => {
    if (!o.speechId || t.some((c) => c.id === o.speechId))
      return o;
    const { speechId: s, ...r } = o, i = Math.min(
      n,
      ...e.filter((c) => c.startTime > o.startTime).map((c) => c.startTime)
    );
    return { ...r, endTime: o.endTime ?? i };
  });
}
function ty(e, t, n, o) {
  const s = qp(e, o), r = ms(
    t,
    n,
    "speech",
    s
  ), i = ms(
    t,
    n,
    "speech",
    o.id
  ), c = gs(r), a = c ? { ...c, slicedLineId: o.id } : gs(i);
  return {
    id: o.id,
    ...a ? { audio: a } : {},
    speechMasterId: s,
    preNormalized: !0,
    startTime: o.start_time,
    sourceStart: 0,
    fit: "strict",
    kind: o.kind,
    ...o.character_id ? { characterId: o.character_id } : {},
    text: o.text,
    volume: 1
  };
}
function ms(e, t, n, o) {
  return e.find(
    (s) => s.storyboardItem?.sourceNodeId === t && s.storyboardItem.itemType === n && s.storyboardItem.itemId === o
  );
}
function gs(e) {
  const t = Number(e?.resultRef?.asset_id || 0), n = Number(e?.resultRef?.version_id || 0), o = t && n ? t : Number(e?.asset?.id || 0), s = t && n ? n : Number(e?.asset?.version_id || e?.asset?.version?.id || 0);
  if (!(!o || !s))
    return {
      assetId: o,
      versionId: s,
      label: e?.title || "素材"
    };
}
const Gu = "invalidated";
function ec(e) {
  const t = e?.asset || e?.data?.asset, n = e?.version || t?.version || e?.data?.version, o = {};
  return Io(o, "execution_id", e?.execution_id), Io(o, "run_id", e?.run_id || n?.run_id), Yi(o, "request_id", e?.request_id), Io(o, "flow_run_id", e?.flow_run_id), Io(
    o,
    "node_run_id",
    e?.node_run_id || n?.node_run_id
  ), Io(o, "asset_id", e?.asset_id || t?.id), Io(
    o,
    "version_id",
    e?.version_id || n?.id || t?.version_id
  ), Io(
    o,
    "release_id",
    e?.release_id || n?.release_id
  ), Yi(o, "role", e?.role || t?.role), Yi(o, "status", e?.status), Object.keys(o).length > 0 && (o.updated_at = (/* @__PURE__ */ new Date()).toISOString()), Object.keys(o).length > 0 ? o : void 0;
}
function ny(e, t, n, o = !0) {
  const s = o || e?.resultRef?.status === Gu || gd(e, n), r = e?.resultRef;
  if (r) {
    const i = Number(t.execution_id || 0), c = Number(r.execution_id || 0);
    if (i > 0 && c > 0 && c >= i)
      return c > i || s;
    const a = Number(t.run_id || 0), u = Number(r.run_id || 0);
    if (a > 0 && u > 0 && u >= a)
      return u > a || s;
    const l = Number(n?.node_run_id || 0), y = Number(r.node_run_id || 0);
    if (l > 0 && y > 0 && y >= l)
      return y > l || s;
    const v = String(n?.request_id || t.request_id || "");
    if (v && r.request_id === v)
      return s;
  }
  return gd(e, n);
}
function gd(e, t) {
  if (String(t?.status || "").trim().toLowerCase() !== "success")
    return !1;
  const n = Number(
    e?.asset?.id || e?.resultRef?.asset_id || 0
  ), o = Number(
    e?.asset?.version_id || e?.asset?.version?.id || e?.resultRef?.version_id || 0
  ), s = Number(t?.asset_id || 0), r = Number(t?.version_id || 0);
  return n > 0 && n === s && o > 0 && r > 0 && o !== r;
}
function oy(e) {
  const t = e?.resultRef;
  if (!e || !t)
    return null;
  const n = Number(t.asset_id || 0), o = String(t.node_run_id ? e.nodeId : "").trim();
  return {
    sourceRunId: Number(t.run_id || 0),
    sourceNodeRunId: Number(t.node_run_id || 0),
    sourceAssetId: n,
    sourceVersionId: Number(t.version_id || 0),
    sourceReleaseId: Number(t.release_id || 0),
    sourceRequestId: String(t.request_id || ""),
    sourceNodeKey: o,
    sourceNodeType: String(e.type || ""),
    sourceStatus: String(t.status || ""),
    sourceKey: o || (n > 0 ? `asset:${n}` : "") || ""
  };
}
function Io(e, t, n) {
  const o = Number(n || 0);
  o > 0 && (e[t] = o);
}
function Yi(e, t, n) {
  typeof n == "string" && n.trim() && (e[t] = n.trim());
}
function yd(e) {
  const t = e.storyboardItem, { prompt: n, ...o } = e.composerDraft?.paramValues || {}, s = [
    o,
    e.composerDraft?.selectedTargetId,
    t.shotImageMode,
    t.sharedEndShotId || "",
    t.sharedStartShotId || "",
    t.referenceNodeIds || [],
    t.dependencyNodeIds || [],
    t.externalReferenceAssetIds || [],
    t.generatedInputs?.visualContext || "",
    (e.composerDraft?.promptContent?.parts || []).flatMap(
      (r) => r.type === "reference" && !(r.ref_origin === "storyboard" && r.ref_origin_id) ? [[r.ref_type, r.ref_id, r.ref_version_id, r.usage, r.ref_media_index, r.ref_media_url, r.ref_media_items, r.ref_media_excluded]] : []
    ),
    t.generatedPrompt,
    t.continuityAnchor || "",
    t.itemType === "shot" && t.shotDuration || 0,
    // 只比较手动改写；打开参数面板把生成提示词写回草稿不算改动。
    Ga(e.composerDraft, t).trim()
  ];
  return t.itemType === "shot_image" ? [
    ...s,
    t.frameMediaItems || [],
    t.imageSequenceFrames || []
  ] : s;
}
function hd(e) {
  const t = e.resultRef?.asset_id || e.asset?.id, n = e.resultRef?.version_id || e.asset?.version_id || e.asset?.version?.id;
  return JSON.stringify(t && n ? [t, n] : [
    e.asset?.version?.content,
    e.resultOutput
  ]);
}
function ry(e) {
  const t = e.resultRef?.asset_id || e.asset?.id, n = e.resultRef?.version_id || e.asset?.version_id || e.asset?.version?.id;
  return t && n ? `${t}:${n}` : "";
}
function Xi(e) {
  const t = e?.resultRef;
  return t?.execution_id ? `execution:${t.execution_id}` : t?.run_id ? `run:${t.run_id}` : "";
}
function ha(e, t, n, o) {
  const s = new Map(t.map((y) => [y.id, y])), r = /* @__PURE__ */ new Set(), i = (y) => y.storyboardItem?.sourceNodeId === n;
  for (const y of e) {
    if (!i(y)) continue;
    const v = y.storyboardItem.itemType;
    if (!["character", "scene", "prop", "shot_image", "shot", "speech", "subtitle"].includes(v)) continue;
    const I = s.get(y.id);
    (!I || JSON.stringify(yd(y)) !== JSON.stringify(yd(I))) && r.add(y.id);
  }
  const c = /* @__PURE__ */ new Map();
  for (const y of [...e, ...t]) {
    const v = y.storyboardItem;
    if (v)
      for (const I of [
        ...v.referenceNodeIds || [],
        ...v.dependencyNodeIds || []
      ]) {
        const N = c.get(I) || /* @__PURE__ */ new Set();
        N.add(y.id), c.set(I, N);
      }
  }
  const a = t.filter(
    (y) => y.storyboardItem?.itemType === "video_compose"
  );
  for (const y of [...e, ...t]) {
    if (!["shot", "speech", "subtitle"].includes(y.storyboardItem?.itemType || "")) continue;
    const v = c.get(y.id) || /* @__PURE__ */ new Set();
    a.filter(
      (I) => I.storyboardItem.sourceNodeId === y.storyboardItem.sourceNodeId
    ).forEach((I) => v.add(I.id)), c.set(y.id, v);
  }
  const u = (y, v = "") => {
    const I = [...y], N = new Set(I);
    for (let S = 0; S < I.length; S += 1)
      for (const x of c.get(I[S]) || [])
        N.has(x) || s.get(I[S])?.storyboardItem?.itemType === "shot_image" && s.get(x)?.storyboardItem?.itemType === "shot_image" || (N.add(x), !(v && Xi(s.get(x)) === v) && (r.add(x), I.push(x)));
  };
  u(r);
  for (const y of o || []) {
    if (!y.storyboardItem) continue;
    const v = s.get(y.id);
    if (!v || hd(y) === hd(v)) continue;
    const I = Xi(v), N = !ry(y) || I !== Xi(y) ? I : "";
    u([v.id], N);
  }
  let l = !1;
  return t.forEach((y, v) => {
    if (!r.has(y.id)) return;
    const I = Wu(y);
    I !== y && (t[v] = I, l = !0);
  }), l;
}
function Wu(e) {
  if (!e.asset && !e.resultRef && e.resultOutput == null) return e;
  const t = { ...e };
  if (delete t.asset, e.resultRef) {
    const { asset_id: n, version_id: o, ...s } = e.resultRef;
    t.resultRef = { ...s, status: Gu };
  }
  return delete t.resultOutput, delete t.resultView, t;
}
function sy(e, t) {
  return e ? t ? "materialize" : "defer-materialize" : "refresh";
}
function iy(e, t, n, o) {
  return !t || wa(e, t) !== wa(n, o);
}
function wa(e, t) {
  return JSON.stringify([
    e.id,
    Number(e.resultRef?.asset_id || e.asset?.id || 0),
    Number(
      e.resultRef?.version_id || e.asset?.version_id || e.asset?.version?.id || 0
    ),
    t.workflow.status,
    t.workflow.confirmed_at,
    t.production_plan,
    t.materials.map((n) => [n.type, n.id]),
    t.shots.map((n) => [
      n.id,
      n.shot_image_mode,
      n.shared_end_shot_id,
      n.material_ids,
      n.continue_previous,
      n.match_previous,
      n.continuity_state,
      n.start_framing,
      n.end_framing
    ])
  ]);
}
function Hu(e) {
  return !!e.storyboardItem && !!Ga(e.composerDraft, e.storyboardItem).trim();
}
function ay(e, t) {
  const n = String(e.composerDraft?.prompt || "");
  if (!Hu(e))
    return null;
  const o = new Set(e.storyboardItem?.referenceNodeIds || []), s = e.storyboardItem ? {
    type: e.storyboardItem.itemType,
    continuityAnchor: e.storyboardItem.continuityAnchor,
    sharedEndShotId: e.storyboardItem.sharedEndShotId,
    sharedStartShotId: e.storyboardItem.sharedStartShotId,
    shotId: e.storyboardItem.shotId
  } : void 0, r = t.filter((v) => o.has(v.id)).map((v) => Zu(v, s, e.storyboardItem?.sourceNodeId)).filter((v) => !!v), i = new Set(
    e.storyboardItem?.externalReferenceAssetIds || []
  ), c = Qn(
    e.composerDraft?.promptContent
  ).filter((v) => i.has(v.refId)), a = t.find(
    (v) => v.id === e.storyboardItem?.sourceNodeId
  ), l = ((a ? Nt([
    a.asset?.version?.content,
    a.resultOutput
  ]) : null)?.references || []).filter((v) => i.has(v.asset_id)).map(Qu), y = [
    ...r,
    ...c,
    ...l
  ];
  return {
    ...e.composerDraft || {},
    prompt: "",
    storyboardPromptOverride: void 0,
    promptContent: y.length ? Cr("", y) : void 0,
    paramValues: nl(
      e.composerDraft?.paramValues,
      n,
      ""
    )
  };
}
function An(e, t, n) {
  const o = Id(n);
  return e.find(
    (s) => Number(s.id || 0) > 0 && String(s.kind || "").trim().toLowerCase() === t && Id(s.outputType) === o
  ) || null;
}
function wd(e) {
  return Ju(e, "materialize");
}
function Zi(e) {
  return Ju(e, "refresh");
}
function Ju(e, t) {
  let n = e.canvas;
  const o = e.sourceNodeIds ? new Set(e.sourceNodeIds) : null;
  for (const s of e.canvas.nodes) {
    if (t === "materialize" && s.id !== e.sourceNodeId || t === "refresh" && o?.has(s.id) === !1)
      continue;
    if (s.type === "power" && s.outputType === "setting") {
      n = dl({ canvas: n, settingNode: s, assetCate: e.assetCate, powers: e.powers });
      continue;
    }
    if (s.type !== "power" || !_r(
      s.power,
      s.kind,
      s.outputType
    ))
      continue;
    const r = Nt([
      s.asset?.version?.content,
      s.resultOutput
    ]);
    if (!r || !Ii(r))
      continue;
    const i = n.nodes.find((y) => y.id === s.id) || s;
    if (t === "refresh" && (i.storyboardFramePlanVersion || 0) >= ci) {
      n = bd({
        canvas: n,
        previousNodes: e.previousNodes,
        storyboardNode: i,
        storyboard: r,
        assetCate: e.assetCate,
        powers: e.powers,
        framePlanVersion: cs(
          i.storyboardFramePlanVersion
        )
      });
      continue;
    }
    const c = cy(
      i,
      r
    ), a = cs(
      i.storyboardFramePlanVersion
    ) || 0, u = i.storyboardMaterializedSignature !== c || a < ci, l = Dp(
      i.storyboardFramePlanVersion,
      u
    );
    n = u ? uy({
      canvas: n,
      storyboardNode: i,
      storyboard: r,
      assetCate: e.assetCate,
      powers: e.powers,
      framePlanVersion: l
    }) : bd({
      canvas: n,
      storyboardNode: i,
      storyboard: r,
      assetCate: e.assetCate,
      powers: e.powers,
      framePlanVersion: l
    }), n = dy(
      n,
      i.id,
      c,
      l
    );
  }
  return Si({ canvas: n, assetCate: e.assetCate, powers: e.powers });
}
function vd(e, t) {
  if (e?.outputType === "setting") {
    const r = Bo({ ...e, ...t });
    return !!(r && e.storyboardMaterializedSignature !== Pe(JSON.stringify(r)));
  }
  if (!e || e.type !== "power" || !_r(e.power, e.kind, e.outputType))
    return !1;
  const n = { ...e, ...t }, o = Nt([
    n.asset?.version?.content,
    n.resultOutput
  ]);
  if (!o || !Ii(o))
    return !1;
  const s = Nt([
    e.asset?.version?.content,
    e.resultOutput
  ]);
  return (e.storyboardFramePlanVersion || 0) < ci || iy(
    e,
    s,
    n,
    o
  );
}
function cy(e, t) {
  return Pe(wa(e, t));
}
function dy(e, t, n, o) {
  const s = e.nodes.findIndex(
    (c) => c.id === t
  ), r = cs(o);
  if (s < 0 || e.nodes[s].storyboardMaterializedSignature === n && cs(
    e.nodes[s].storyboardFramePlanVersion
  ) === r)
    return e;
  const i = [...e.nodes];
  return i[s] = {
    ...i[s],
    storyboardMaterializedSignature: n,
    storyboardFramePlanVersion: r
  }, { ...e, nodes: i };
}
function bd(e) {
  const t = [...e.canvas.nodes], n = /* @__PURE__ */ new Map();
  t.forEach((a, u) => {
    const l = a.storyboardItem;
    l?.sourceNodeId === e.storyboardNode.id && n.set(
      vr(l.sourceNodeId, l.itemType, l.itemId),
      u
    );
  });
  let o = !1;
  const s = ja(
    t,
    e.canvas.edges,
    e.storyboardNode.id
  ), r = {
    framePlanVersion: e.framePlanVersion,
    settingItemKeys: new Set(s.keys()),
    requiredEndShotIds: Yu(
      t,
      e.storyboardNode.id
    )
  }, i = ui.filter(
    (a) => a.enabled(e.storyboard, r)
  );
  for (const a of i) {
    const u = a.local ? null : An(e.powers, a.powerKind, a.outputType);
    for (const l of a.items(e.storyboard, r)) {
      const y = n.get(
        vr(
          e.storyboardNode.id,
          l.type,
          l.id
        )
      ) ?? -1;
      if (y < 0)
        continue;
      const v = Xu(
        l,
        t,
        e.storyboardNode.id,
        s,
        e.storyboard
      ), I = t[y], N = nc(
        I,
        I.groupId || "",
        v,
        a,
        u,
        { preserveStructure: !0, nodes: t }
      );
      N !== I && (t[y] = N, o = !0);
    }
    (a.itemType === "shot_image" || a.itemType === "shot") && (o = ha(
      e.canvas.nodes,
      t,
      e.storyboardNode.id,
      e.previousNodes
    ) || o);
  }
  if (gu(e.storyboard)) {
    const a = al({
      nodes: t,
      storyboardNode: e.storyboardNode,
      storyboard: e.storyboard,
      assetCate: e.assetCate,
      power: An(e.powers, "video", "video_compose"),
      nextNodeNo: e.canvas.nextNodeNo,
      createMissing: !1,
      preservePosition: !0
    });
    o = o || !!a?.changed;
  }
  if (!o) return e.canvas;
  const c = il(e.canvas.edges, t, e.storyboardNode.id, s);
  return { ...e.canvas, nodes: t, edges: c };
}
function uy(e) {
  const t = cs(e.framePlanVersion) || ci, n = [...e.canvas.nodes], o = /* @__PURE__ */ new Set(), s = new Set(
    ui.map((x) => x.itemType)
  );
  s.add("subtitle");
  const r = ja(
    n,
    e.canvas.edges,
    e.storyboardNode.id
  ), i = {
    framePlanVersion: t,
    settingItemKeys: new Set(r.keys()),
    requiredEndShotIds: Yu(
      n,
      e.storyboardNode.id
    )
  }, c = ui.filter(
    (x) => x.enabled(e.storyboard, i)
  ), a = gu(
    e.storyboard
  );
  s.add("video_compose"), a && o.add(
    vr(
      e.storyboardNode.id,
      "video_compose",
      "composition"
    )
  );
  const u = c.map((x) => ({
    spec: x,
    items: x.items(e.storyboard, i),
    power: x.local ? null : An(e.powers, x.powerKind, x.outputType)
  }));
  for (const { items: x } of u)
    for (const M of x)
      o.add(
        vr(e.storyboardNode.id, M.type, M.id)
      );
  let l = !1;
  for (let x = n.length - 1; x >= 0; x -= 1) {
    const M = n[x].storyboardItem;
    !M || M.sourceNodeId !== e.storyboardNode.id || !s.has(M.itemType) || o.has(
      vr(
        M.sourceNodeId,
        M.itemType,
        M.itemId
      )
    ) || (n.splice(x, 1), l = !0);
  }
  const y = Lu({
    sourceNode: e.storyboardNode,
    groups: u.map(({ spec: x, items: M, power: D }) => ({
      key: x.key,
      layoutIndex: x.layoutIndex,
      itemCount: M.length,
      power: D,
      powerKind: x.powerKind,
      direction: x.direction
    }))
  });
  let v = Oo(n, e.canvas.nextNodeNo);
  l = l || v !== e.canvas.nextNodeNo;
  for (const { spec: x, items: M, power: D } of u) {
    const $ = y.get(x.key);
    if (!$)
      continue;
    const P = el({
      nodes: n,
      storyboardNode: e.storyboardNode,
      spec: x,
      layout: $,
      assetCate: e.assetCate
    });
    l = l || P.changed;
    for (const we of M) {
      const j = Xu(
        we,
        n,
        e.storyboardNode.id,
        r,
        e.storyboard
      ), X = n.findIndex(
        (G) => Ir(
          G,
          e.storyboardNode.id,
          j.type,
          j.id
        )
      );
      if (X >= 0) {
        const G = n[X], fe = nc(
          G,
          P.node.id,
          j,
          x,
          D,
          { nodes: n }
        );
        fe !== G && (n[X] = fe, l = !0);
        continue;
      }
      const L = tl({
        nodes: n,
        group: P.node,
        storyboardNode: e.storyboardNode,
        item: j,
        assetCate: e.assetCate,
        spec: x,
        power: D
      });
      L.nodeNo = v++, n.push(L), l = !0;
    }
    (x.itemType === "shot_image" || x.itemType === "shot") && (l = ha(
      e.canvas.nodes,
      n,
      e.storyboardNode.id
    ) || l);
    const V = M.map(
      (we) => n.find(
        (j) => j.groupId === P.node.id && Ir(
          j,
          e.storyboardNode.id,
          we.type,
          we.id
        )
      )
    ).filter((we) => !!we), Y = $u(
      P.node,
      V
    );
    for (const we of V) {
      const j = Y.positions.get(we.id);
      if (!j || we.x === j.x && we.y === j.y)
        continue;
      const X = n.indexOf(we);
      n[X] = { ...we, ...j }, l = !0;
    }
    const re = n.findIndex((we) => we.id === P.node.id), E = n[re];
    (E.width !== Y.width || E.height !== Y.height) && (n[re] = {
      ...E,
      width: Y.width,
      height: Y.height
    }, l = !0);
  }
  const I = new Set(c.map((x) => x.key));
  for (let x = n.length - 1; x >= 0; x -= 1) {
    const M = n[x];
    M.type !== "group" || M.group?.origin !== "script" || M.group.sourceNodeId !== e.storyboardNode.id || !M.group.syncKey || I.has(
      M.group.syncKey
    ) || (n.splice(x, 1), l = !0);
  }
  l = ha(
    e.canvas.nodes,
    n,
    e.storyboardNode.id
  ) || l;
  const N = a ? al({
    nodes: n,
    storyboardNode: e.storyboardNode,
    storyboard: e.storyboard,
    assetCate: e.assetCate,
    power: An(e.powers, "video", "video_compose"),
    nextNodeNo: v
  }) : null;
  N && (v = N.nextNodeNo, l = l || N.changed);
  let S = vy(
    e.canvas.edges,
    n,
    e.storyboardNode.id,
    c
  );
  return S = il(
    S,
    n,
    e.storyboardNode.id,
    r
  ), S = N ? by(
    S,
    n,
    e.storyboardNode.id,
    N.node.id,
    c
  ) : Ny(S, e.storyboardNode.id), S !== e.canvas.edges && (l = !0), Si({
    canvas: l ? { ...e.canvas, nextNodeNo: v, nodes: n, edges: S } : e.canvas,
    assetCate: e.assetCate,
    powers: e.powers
  });
}
function Yu(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (o.id === t) continue;
    const r = Nt([
      o.asset?.version?.content,
      o.resultOutput
    ])?.chapter_boundary;
    r?.node_id === t && r.shot_id && n.add(r.shot_id);
  }
  return n;
}
function Xu(e, t, n, o, s) {
  const r = s.chapter_boundary, i = s.shots[0], c = r && e.shotId === i?.id && (r.connection === "continue" ? e.type === "shot" || e.type === "shot_image" && e.frameRole === "end" : e.type === "shot_image" && e.frameRole === "start");
  c && e.type === "shot" && (e = { ...e, sharedStartShotId: r.shot_id });
  const a = (P) => (P || []).map(
    (V) => t.find(
      (Y) => Ir(Y, n, V.type, V.id)
    ) || o.get(Gp(V.type, V.id))
  ).filter((V) => !!V), u = (e.dependencyItems || []).map(
    (P) => a([P])[0]?.id || "script-item-" + Pe([n, P.type, P.id].join("\0"))
  ), l = a(e.referenceItems), y = l.map((P) => P.id);
  if (c && r) {
    const P = e.type === "shot" && r.connection === "continue", V = Pp(r.shot_id, "end"), Y = t.find(
      (E) => Ir(E, r.node_id, P ? "shot" : "shot_image", P ? r.shot_id : V)
    ), re = Y?.id || "script-item-" + Pe([r.node_id, P ? "shot" : "shot_image", P ? r.shot_id : V].join("\0"));
    u.unshift(re), P || (y.unshift(re), Y && l.unshift(Y));
  }
  const v = e.speechMasterItemId ? a([{ type: "speech", id: e.speechMasterItemId }])[0]?.id || "script-item-" + Pe([n, "speech", e.speechMasterItemId].join("\0")) : e.speechNodeId, I = e.externalReferences || [], N = {
    ...e,
    dependencyNodeIds: u,
    referenceNodeIds: y,
    ...v ? { speechNodeId: v } : {}
  };
  if (!["character", "scene", "prop", "shot_image", "shot"].includes(e.type))
    return N;
  const S = ly(
    e.prompt,
    l,
    I
  ), x = S === e.prompt ? N : { ...N, prompt: S }, M = I.map(
    Qu
  );
  if (M.push(
    ...l.map((P) => Zu(P, e, n)).filter((P) => !!P)
  ), !M.length)
    return x;
  const D = Cr(
    S,
    M
  ), $ = Hf(D);
  return tu(D) ? { ...N, prompt: $, promptContent: D } : { ...x, prompt: $ };
}
function ly(e, t, n = []) {
  const o = [], s = /* @__PURE__ */ new Set();
  for (const r of n) {
    const i = qc(r.label), c = i ? `@${i}` : "";
    !c || s.has(c) || e.includes(c) || (s.add(c), o.push(c));
  }
  for (const r of t) {
    const i = qc(r.title), c = i ? `@${i}` : "";
    !c || s.has(c) || e.includes(c) || (s.add(c), o.push(c));
  }
  return [o.join(" "), e].filter(Boolean).join(" ").trim();
}
function Zu(e, t, n) {
  const o = Number(e.resultRef?.asset_id || e.asset?.id || 0), s = Number(
    e.resultRef?.version_id || e.asset?.version_id || e.asset?.version?.id || 0
  );
  if (!o || !s)
    return null;
  const r = Ep(
    e.storyboardItem?.frameMediaItems
  ), i = Op(
    e.storyboardItem?.shotImageMode
  ), c = fy(
    e.storyboardItem?.itemType,
    t,
    r,
    e.storyboardItem?.shotId || e.storyboardItem?.itemId,
    e.storyboardItem?.sourceNodeId !== n
  );
  return {
    refType: "asset",
    refId: o,
    versionId: s,
    label: e.title,
    origin: "storyboard",
    originID: e.id,
    ...c,
    ...!c.mediaIndex && !c.mediaItems ? {
      usage: t?.type === "shot" && e.storyboardItem?.itemType === "shot_image" ? i === "references" ? "reference" : pa(e.storyboardItem.frameRole) : void 0
    } : {}
  };
}
function fy(e, t, n, o, s = !1) {
  if (e !== "shot_image" || !n.length)
    return {};
  if (t?.type === "shot" && t.sharedEndShotId) {
    const r = n.find((i) => i.frameRole === "start");
    return {
      mediaItems: r ? [
        {
          url: "",
          index: r.mediaIndex,
          usage: o === t.sharedEndShotId ? "lastFrame" : "firstFrame"
        }
      ] : []
    };
  }
  if (t?.type === "shot") {
    if (t.sharedStartShotId) {
      const r = o === t.sharedStartShotId && (s || o !== t.shotId);
      return {
        mediaItems: (r ? n.filter((c) => c.frameRole === "end") : n).map((c) => ({
          url: "",
          index: c.mediaIndex,
          usage: r ? "firstFrame" : pa(c.frameRole)
        }))
      };
    }
    return {
      mediaItems: n.map((r) => ({
        url: "",
        index: r.mediaIndex,
        usage: pa(r.frameRole)
      }))
    };
  }
  if (t?.type === "shot_image") {
    const r = nd(n, "end") || nd(n, "start");
    return r ? { mediaIndex: r } : {};
  }
  return {};
}
function Qu(e) {
  return {
    refType: "asset",
    refId: e.asset_id,
    versionId: e.version_id,
    label: e.label
  };
}
function el(e) {
  const t = tc(
    e.nodes,
    e.storyboardNode.id,
    e.spec.key
  );
  if (t) {
    const s = t.title !== e.spec.title;
    if (t.group?.layoutKey === e.layout.layoutKey && !s)
      return { node: t, changed: !1 };
    if (t.group?.layoutKey === e.layout.layoutKey) {
      const a = { ...t, title: e.spec.title };
      return e.nodes[e.nodes.indexOf(t)] = a, { node: a, changed: !0 };
    }
    const r = e.layout.bounds.x - t.x, i = e.layout.bounds.y - t.y;
    let c = t;
    for (const [a, u] of e.nodes.entries()) {
      if (u.id !== t.id && u.groupId !== t.id)
        continue;
      const l = {
        ...u,
        x: u.x + r,
        y: u.y + i,
        ...u.id === t.id ? {
          title: e.spec.title,
          width: e.layout.bounds.width,
          height: e.layout.bounds.height,
          group: {
            ...u.group || {},
            layoutKey: e.layout.layoutKey
          }
        } : {}
      };
      e.nodes[a] = l, u.id === t.id && (c = l);
    }
    return { node: c, changed: !0 };
  }
  const n = e.layout.bounds, o = yn("group", e.assetCate, e.nodes.length, {
    x: n.x,
    y: n.y
  });
  return o.id = rc(
    e.nodes,
    `script-group-${Pe(e.storyboardNode.id)}-${e.spec.key}`
  ), o.title = e.spec.title, o.width = n.width, o.height = n.height, o.group = {
    origin: "script",
    sourceNodeId: e.storyboardNode.id,
    syncKey: e.spec.key,
    layoutKey: e.layout.layoutKey
  }, e.nodes.push(o), { node: o, changed: !0 };
}
function tc(e, t, n) {
  return e.find(
    (o) => o.type === "group" && o.group?.origin === "script" && o.group.sourceNodeId === t && o.group.syncKey === n
  );
}
function tl(e) {
  const t = yn(
    "power",
    e.assetCate,
    e.nodes.length,
    { x: e.group.x, y: e.group.y },
    e.power ? { power: e.power } : void 0
  );
  t.id = rc(
    e.nodes,
    `script-item-${Pe(
      vr(
        e.storyboardNode.id,
        e.item.type,
        e.item.id
      )
    )}`
  ), t.title = e.item.title, t.description = e.item.prompt, t.kind = e.spec.powerKind, t.outputType = e.spec.outputType, e.power || Object.assign(
    t,
    Ba({
      kind: e.spec.powerKind,
      outputType: e.spec.outputType
    })
  ), !e.power && !e.spec.local && (t.subtitle = `未配置${Iy(e.spec)}能力`, t.description = `${t.subtitle}。配置并启用能力后可运行此条目。`), e.spec.local && (t.subtitle = "本地字幕轨", t.description = e.item.prompt || "当前镜头字幕轨", t.resultOutput = e.item.localOutput), t.groupId = e.group.id, t.composerDraft = {
    prompt: "",
    promptContent: ol(
      "",
      void 0,
      e.item.promptContent
    ),
    paramValues: e.item.paramValues
  }, t.storyboardItem = rl(
    e.storyboardNode.id,
    e.item
  );
  const n = $g(
    e.group,
    e.nodes,
    t
  );
  return t.x = n.x, t.y = n.y, t;
}
function nc(e, t, n, o, s, r = {}) {
  const i = e.storyboardItem;
  if (!i)
    return e;
  const c = String(e.composerDraft?.prompt || ""), a = Ga(e.composerDraft, i), u = a !== c, l = py(
    e.composerDraft?.paramValues,
    c,
    a,
    n.paramValues,
    n.type === "speech" ? i.generatedInputs?.voice : void 0,
    n.type === "speech"
  ), y = l !== e.composerDraft?.paramValues, v = r.nodes || [], I = yy(
    e,
    v
  ), N = ol(
    a,
    I,
    n.promptContent,
    hy(
      e,
      n,
      v,
      I
    ),
    v
  ), S = JSON.stringify(e.composerDraft?.promptContent || null) !== JSON.stringify(N || null), x = rl(i.sourceNodeId, n), M = r.preserveStructure && e.titleMode === "manual" ? e.title : n.title, D = e.title !== M, $ = i.generatedPrompt !== n.prompt, P = r.preserveStructure ? e.groupId || "" : t, V = !e.power && !!s, Y = e.kind !== o.powerKind, re = e.outputType !== o.outputType, E = o.local && JSON.stringify(e.resultOutput || null) !== JSON.stringify(n.localOutput || null);
  return (e.groupId || "") === P && !u && !y && !S && !D && !V && !Y && !re && !E && sl(i, x) ? e : {
    ...e,
    title: M,
    kind: o.powerKind,
    outputType: o.outputType,
    ...V ? {
      power: s || void 0,
      subtitle: s?.output?.name || s?.name || e.subtitle
    } : {},
    description: $ || V ? n.prompt : e.description,
    ...o.local ? { resultOutput: n.localOutput } : {},
    groupId: P,
    composerDraft: u || y || S ? {
      ...e.composerDraft || {},
      prompt: a,
      promptContent: N,
      paramValues: l
    } : e.composerDraft,
    storyboardItem: x
  };
}
function nl(e, t, n) {
  if (!e || !t || t === n)
    return e;
  let o;
  for (const [s, r] of Object.entries(e))
    r === t && (o ||= { ...e }, o[s] = n);
  return o || e;
}
function py(e, t, n, o, s, r = !1) {
  let i = nl(
    e,
    t,
    n
  );
  for (const [c, a] of Object.entries(o || {}))
    r && c === "voice" && String(e?.voice || "") !== String(s || "") || i?.[c] !== a && (i = { ...i || {}, [c]: a });
  return r && !o?.voice && s && e?.voice === s && (i = { ...i || {} }, delete i.voice), i;
}
function ol(e, t, n, o, s = []) {
  const r = Qn(n), i = Qn(o);
  if (!r.length && !i.length)
    return t;
  const c = new Map(
    i.map((v) => [
      Jr(v),
      v
    ])
  ), a = new Map(
    r.map((v) => [
      Jr(v),
      v
    ])
  ), u = Qn(t), l = new Set(u.map(Jr)), y = u.flatMap((v) => {
    const I = Jr(v), N = c.get(I);
    if (!N)
      return [v];
    const S = a.get(I);
    return S ? [
      my(v, N, S, s)
    ] : wy(v, N) ? [] : [v];
  });
  for (const v of r) {
    const I = Jr(v);
    !l.has(I) && !c.has(I) && !u.some(
      (N) => N.refType === v.refType && N.refId === v.refId
    ) && y.push(v);
  }
  return Cr(e, y);
}
function Jr(e) {
  return JSON.stringify([
    e.refType,
    e.origin === "storyboard" && e.originID ? null : e.refId,
    e.origin || "",
    e.originID || ""
  ]);
}
function my(e, t, n, o) {
  if (e.refId !== t.refId && e.refId !== n.refId)
    return e;
  let s = n;
  for (const r of [
    "usage",
    "purpose",
    "mediaURL",
    "mediaIndex",
    "mediaItems",
    "contentSelection"
  ])
    JSON.stringify(e[r] ?? null) !== JSON.stringify(t[r] ?? null) && (s = { ...s, [r]: e[r] });
  return e.contentSelection ? { ...s, versionId: e.versionId } : gy(e, s, o);
}
function gy(e, t, n) {
  if (e.refId === t.refId && e.versionId === t.versionId || !t.mediaURL && !t.mediaIndex && !t.mediaItems?.length)
    return t;
  const o = n.find((a) => a.id === t.originID), s = o?.kind, r = o && (s === "image" || s === "video" || s === "audio") ? $a(Ug(o), s) : [], i = (a, u) => {
    const l = u && u > 0 ? u - 1 : r.indexOf(a || "");
    return r[l] ? { url: r[l], index: l + 1 } : null;
  };
  if (t.mediaItems?.length) {
    const a = t.mediaItems.map((u) => {
      const l = i(u.url, u.index);
      return l ? { ...u, ...l } : null;
    });
    return a.every((u) => u !== null) ? {
      ...t,
      mediaURL: void 0,
      mediaIndex: void 0,
      mediaItems: a,
      mediaCount: r.length
    } : e;
  }
  const c = i(t.mediaURL, t.mediaIndex);
  return c ? {
    ...t,
    mediaURL: c.url,
    mediaIndex: c.index,
    mediaCount: r.length
  } : e;
}
function yy(e, t) {
  if (e.storyboardItem?.generatedInputs)
    return e.composerDraft?.promptContent;
  const n = new Set(e.storyboardItem?.referenceNodeIds || []), o = Qn(
    e.composerDraft?.promptContent
  );
  let s = !1;
  const r = o.map((i) => {
    if (i.originID)
      return i;
    const c = t.find(
      (a) => n.has(a.id) && Number(a.resultRef?.asset_id || a.asset?.id || 0) === i.refId
    );
    return c ? (s = !0, { ...i, origin: "storyboard", originID: c.id }) : i;
  });
  return s ? Cr(
    String(e.composerDraft?.prompt || ""),
    r
  ) : e.composerDraft?.promptContent;
}
function hy(e, t, n, o) {
  const s = e.storyboardItem;
  if (s?.generatedInputs)
    return s.generatedInputs.referenceContent;
  const r = new Set(s?.referenceNodeIds || []), i = /* @__PURE__ */ new Set([
    ...s?.externalReferenceAssetIds || [],
    ...n.filter((l) => r.has(l.id)).map(
      (l) => Number(l.resultRef?.asset_id || l.asset?.id || 0)
    )
  ]), c = new Set(
    Qn(t.promptContent).map(
      (l) => l.refId
    )
  ), a = new Set(s?.externalReferenceAssetIds || []), u = Qn(o).filter(
    (l) => i.has(l.refId) && !c.has(l.refId)
  ).map(
    (l) => a.has(l.refId) ? {
      ...l,
      usage: void 0,
      purpose: void 0,
      mediaURL: void 0,
      mediaIndex: void 0,
      mediaItems: void 0,
      contentSelection: void 0
    } : l
  );
  return u.length ? Cr("", u) : void 0;
}
function wy(e, t) {
  const n = (o) => [
    o.refId,
    o.contentSelection ? o.versionId || 0 : null,
    o.mediaURL || "",
    o.mediaIndex || 0,
    o.mediaItems || [],
    o.contentSelection || null,
    o.usage || "",
    o.purpose || ""
  ];
  return JSON.stringify(n(e)) === JSON.stringify(n(t));
}
function rl(e, t) {
  return {
    sourceNodeId: e,
    itemType: t.type,
    itemId: t.id,
    generatedPrompt: t.prompt,
    generatedInputs: {
      referenceContent: tu(t.promptContent) ? Cr(
        "",
        Qn(t.promptContent)
      ) : void 0,
      visualContext: t.visualContext,
      voice: t.type === "speech" ? String(t.paramValues?.voice || "") : void 0
    },
    dependencyNodeIds: t.dependencyNodeIds,
    referenceNodeIds: t.referenceNodeIds,
    externalReferenceAssetIds: (t.externalReferences || []).map(
      (n) => n.asset_id
    ),
    shotId: t.shotId,
    shotImageMode: t.shotImageMode,
    frameRole: t.frameRole,
    frameMediaItems: t.frameMediaItems,
    imageSequenceFrames: t.imageSequenceFrames,
    speechId: t.speechId,
    speechIds: t.speechIds,
    speechLineId: t.speechLineId,
    speechNodeId: t.speechNodeId,
    masterLines: t.masterLines,
    characterId: t.characterId,
    speechKind: t.speechKind,
    speakerMode: t.speakerMode,
    startTime: t.startTime,
    shotDuration: t.shotDuration,
    requiredDurationValues: t.requiredDurationValues,
    continuityAnchor: t.continuityAnchor,
    sharedEndShotId: t.sharedEndShotId,
    sharedStartShotId: t.sharedStartShotId,
    optional: t.optional
  };
}
function sl(e, t) {
  return e.sourceNodeId === t.sourceNodeId && e.itemType === t.itemType && e.itemId === t.itemId && e.generatedPrompt === t.generatedPrompt && JSON.stringify(e.generatedInputs || null) === JSON.stringify(t.generatedInputs || null) && So(e.dependencyNodeIds, t.dependencyNodeIds) && So(e.referenceNodeIds, t.referenceNodeIds) && So(
    e.externalReferenceAssetIds,
    t.externalReferenceAssetIds
  ) && e.shotId === t.shotId && e.shotImageMode === t.shotImageMode && e.frameRole === t.frameRole && So(e.frameMediaItems, t.frameMediaItems) && So(e.imageSequenceFrames, t.imageSequenceFrames) && e.speechId === t.speechId && So(e.speechIds, t.speechIds) && e.speechLineId === t.speechLineId && e.speechNodeId === t.speechNodeId && JSON.stringify(e.masterLines || null) === JSON.stringify(t.masterLines || null) && e.characterId === t.characterId && e.speechKind === t.speechKind && e.speakerMode === t.speakerMode && e.startTime === t.startTime && e.shotDuration === t.shotDuration && So(e.requiredDurationValues, t.requiredDurationValues) && e.continuityAnchor === t.continuityAnchor && e.sharedEndShotId === t.sharedEndShotId && e.sharedStartShotId === t.sharedStartShotId && !!e.optional == !!t.optional;
}
function Ir(e, t, n, o) {
  const s = e.storyboardItem;
  return !!(s && s.sourceNodeId === t && s.itemType === n && s.itemId === o);
}
function vy(e, t, n, o) {
  const s = o.map((a) => ({
    spec: a,
    group: t.find(
      (u) => u.type === "group" && u.group?.origin === "script" && u.group.sourceNodeId === n && u.group.syncKey === a.key
    )
  })).filter(
    (a) => !!a.group
  ), r = `script-edge-${Pe(n)}-`, i = e.filter((a) => !a.id.startsWith(r));
  for (const { spec: a, group: u } of s) {
    const l = a.direction === "upstream", y = (a.sourceGroupKeys || []).map((I) => tc(t, n, I)).filter((I) => !!I), v = l ? [u] : y.length ? y : [t.find((I) => I.id === n)].filter(
      (I) => !!I
    );
    for (const I of v) {
      const N = I.id, S = l ? n : u.id;
      i.push({
        id: sc(i, `${r}${a.key}-${Pe(N)}`),
        from: N,
        to: S,
        logicalFrom: N,
        logicalTo: S,
        purpose: "structure",
        executionMode: l ? void 0 : "manual"
      });
    }
  }
  const c = Dt(t, i);
  return oc(e, c) ? e : c;
}
function il(e, t, n, o) {
  const s = `script-item-edge-${Pe(n)}-`, r = e.filter((u) => !u.id.startsWith(s)), i = t.filter(
    (u) => u.storyboardItem?.sourceNodeId === n && (!!u.groupId || u.storyboardItem.itemType === "video_compose")
  ), c = new Map(
    [...o.values(), ...i].map((u) => [u.id, u])
  );
  for (const u of i)
    for (const l of u.storyboardItem?.dependencyNodeIds || []) {
      const y = c.get(l);
      !y || y.id === u.id || r.push({
        id: sc(
          r,
          `${s}${Pe(y.id)}-${Pe(u.id)}`
        ),
        from: y.id,
        to: u.id,
        logicalFrom: y.id,
        logicalTo: u.id,
        purpose: "dependency",
        executionMode: y.groupId && y.groupId === u.groupId ? void 0 : "manual"
      });
    }
  const a = Dt(t, r);
  return oc(e, a) ? e : a;
}
function al(e) {
  const t = e.nodes.find(
    (i) => Ir(
      i,
      e.storyboardNode.id,
      "video_compose",
      "composition"
    )
  ), n = Ku({
    storyboard: e.storyboard,
    sourceNodeId: e.storyboardNode.id,
    nodes: e.nodes,
    current: t?.composerDraft?.videoComposition
  }), o = {
    sourceNodeId: e.storyboardNode.id,
    itemType: "video_compose",
    itemId: "composition",
    generatedPrompt: ""
  };
  if (t) {
    const i = e.preservePosition ? { x: t.x, y: t.y } : Nd(e.nodes, e.storyboardNode), c = !t.power && !!e.power, a = JSON.stringify(t.composerDraft?.videoComposition || null) !== JSON.stringify(n), u = t.x !== i.x || t.y !== i.y;
    if (!c && !a && !u && t.kind === "video" && t.outputType === "video_compose" && sl(t.storyboardItem, o))
      return {
        node: t,
        changed: !1,
        nextNodeNo: e.nextNodeNo
      };
    const l = {
      ...t,
      x: i.x,
      y: i.y,
      kind: "video",
      outputType: "video_compose",
      ...c ? {
        power: e.power || void 0,
        subtitle: e.power?.output?.name || e.power?.name || "视频合成",
        description: "按镜头顺序合成画面、原声和配音。"
      } : {},
      composerDraft: {
        ...t.composerDraft || {},
        videoComposition: n
      },
      storyboardItem: o
    }, y = t.composerDraft?.videoComposition, I = y && JSON.stringify([y.clips, y.audioTracks, y.settings]) !== JSON.stringify([n.clips, n.audioTracks, n.settings]) ? Wu(l) : l;
    return e.nodes[e.nodes.indexOf(t)] = I, {
      node: I,
      changed: !0,
      nextNodeNo: e.nextNodeNo
    };
  }
  if (e.createMissing === !1)
    return null;
  const s = Nd(
    e.nodes,
    e.storyboardNode
  ), r = yn(
    "power",
    e.assetCate,
    e.nodes.length,
    s,
    e.power ? { power: e.power } : void 0
  );
  return r.id = rc(
    e.nodes,
    `script-compose-${Pe(e.storyboardNode.id)}`
  ), r.nodeNo = e.nextNodeNo, r.title = "视频合成", r.kind = "video", r.outputType = "video_compose", r.description = "按镜头顺序合成画面、原声和配音。", e.power || (r.subtitle = "未配置视频合成能力", r.description = "未配置视频合成能力。配置并启用后可生成最终视频。"), r.composerDraft = { videoComposition: n }, r.storyboardItem = o, e.nodes.push(r), {
    node: r,
    changed: !0,
    nextNodeNo: e.nextNodeNo + 1
  };
}
function Nd(e, t) {
  const n = e.filter(
    (r) => r.type === "group" && r.group?.origin === "script" && r.group.sourceNodeId === t.id
  ), o = n.reduce(
    (r, i) => Math.max(r, i.x + i.width),
    t.x + t.width + 160
  ), s = n.reduce(
    (r, i) => Math.min(r, i.y),
    t.y
  );
  return { x: o + 72, y: s };
}
function by(e, t, n, o, s) {
  const i = ["shots", "speech"].filter(
    (l) => s.some((y) => y.key === l)
  ).map((l) => tc(t, n, l)).filter((l) => !!l), c = `script-compose-edge-${Pe(n)}-`, a = e.filter((l) => !l.id.startsWith(c));
  for (const l of i.length ? i : t.filter((y) => y.id === n))
    a.push({
      id: sc(a, `${c}${Pe(l.id)}`),
      from: l.id,
      to: o,
      logicalFrom: l.id,
      logicalTo: o,
      purpose: "dependency",
      executionMode: "manual"
    });
  const u = Dt(t, a);
  return oc(e, u) ? e : u;
}
function Ny(e, t) {
  const n = `script-compose-edge-${Pe(t)}-`, o = e.filter((s) => !s.id.startsWith(n));
  return o.length === e.length ? e : o;
}
function oc(e, t) {
  if (e.length !== t.length)
    return !1;
  const n = new Map(t.map((o) => [o.id, o]));
  return e.every((o) => {
    const s = n.get(o.id);
    return !!(s && o.from === s.from && o.to === s.to && (o.logicalFrom || "") === (s.logicalFrom || "") && (o.logicalTo || "") === (s.logicalTo || "") && (o.purpose || "") === (s.purpose || "") && (o.executionMode || "auto") === (s.executionMode || "auto") && (o.mediaUsage || "") === (s.mediaUsage || ""));
  });
}
function vr(e, t, n) {
  return `${e}\0${t}\0${n}`;
}
function rc(e, t) {
  return cl(new Set(e.map((n) => n.id)), t);
}
function sc(e, t) {
  return cl(new Set(e.map((n) => n.id)), t);
}
function cl(e, t) {
  if (!e.has(t))
    return t;
  let n = 2;
  for (; e.has(`${t}-${n}`); )
    n += 1;
  return `${t}-${n}`;
}
function Pe(e) {
  let t = 2166136261;
  for (const n of e)
    t ^= n.codePointAt(0) || 0, t = Math.imul(t, 16777619);
  return (t >>> 0).toString(36);
}
function Id(e) {
  return String(e || "general").trim().toLowerCase() || "general";
}
function Iy(e) {
  return e.outputType === "speech" ? "语音合成" : e.powerKind === "image" ? "图片" : "视频";
}
function So(e, t) {
  return JSON.stringify(e || []) === JSON.stringify(t || []);
}
function kr(e) {
  return La(e.power, e.kind, e.outputType) && as(e, e.resultOutput)?.document || null;
}
function _s(e, t) {
  const n = new Set(e.edges.filter(
    (o) => (o.logicalFrom || o.from) === t && o.executionMode !== "manual"
  ).map((o) => o.logicalTo || o.to));
  return e.nodes.filter((o) => o.type === "power" && o.outputType === "setting" && n.has(o.id));
}
function Sy(e) {
  const t = e.canvas.nodes.find((l) => l.id === e.storyNodeId);
  if (!t || !kr(t) || !Number(t.resultRef?.asset_id || t.asset?.id) || !Number(t.resultRef?.version_id || t.asset?.version_id || t.asset?.version?.id))
    throw new Error("请先保存故事大纲");
  const n = An(e.powers, "text", "setting");
  if (!n) throw new Error("请先在后台配置设定能力");
  const o = e.style.trim();
  if (!o) throw new Error("请填写视觉风格");
  const s = _s(e.canvas, t.id), r = o + " · 设定";
  if (s.some((l) => l.title === r)) throw new Error("已有同名视觉设定，请选择已有设定或填写不同风格");
  const i = `按「${o}」画风生成本版本的角色、场景和道具设定，保留故事原有的实体名称与身份。`, c = s.reduce((l, y) => Math.max(l, y.y + y.height + 96), t.y + t.height + 96), a = yn(
    "power",
    e.assetCate,
    e.canvas.nodes.length,
    { x: t.x, y: c },
    { power: n }
  );
  return a.nodeNo = Oo(e.canvas.nodes, e.canvas.nextNodeNo), a.title = r, a.titleMode = "manual", a.composerDraft = {
    prompt: i,
    promptContent: { version: 1, parts: [
      { type: "text", text: i },
      { type: "reference", ref_type: "asset", ref_id: Number(t.resultRef?.asset_id || t.asset?.id), ref_version_id: Number(t.resultRef?.version_id || t.asset?.version_id || t.asset?.version?.id), label: t.title }
    ] }
  }, { canvas: {
    ...e.canvas,
    nextNodeNo: a.nodeNo + 1,
    nodes: [...e.canvas.nodes, a],
    edges: [...e.canvas.edges, { id: crypto.randomUUID(), from: t.id, to: a.id, purpose: "media" }]
  }, node: a };
}
function dl(e) {
  const t = Bo(e.settingNode);
  if (!t) return e.canvas;
  const n = Pe(JSON.stringify(t));
  if (e.settingNode.storyboardMaterializedSignature === n) return e.canvas;
  const o = e.settingNode, s = e.canvas.nodes.filter((l) => !l.storyboardItem || l.storyboardItem.sourceNodeId !== o.id || t.materials.some((y) => y.id === l.storyboardItem.itemId && y.type === l.storyboardItem.itemType)), r = ui.filter((l) => ["character", "scene", "prop"].includes(l.itemType)), i = An(e.powers, "image", "general"), c = Lu({ sourceNode: o, groups: r.map((l) => ({ key: l.key, layoutIndex: l.layoutIndex, direction: l.direction, powerKind: l.powerKind, power: i, itemCount: t.materials.filter((y) => y.type === l.itemType).length })) });
  let a = Oo(s, e.canvas.nextNodeNo);
  for (const l of r) {
    const y = c.get(l.key), v = el({ nodes: s, storyboardNode: o, spec: l, layout: y, assetCate: e.assetCate }).node;
    for (const S of t.materials.filter((x) => x.type === l.itemType)) {
      const x = { id: S.id, type: S.type, title: S.name, prompt: S.prompt }, M = s.findIndex((P) => Ir(P, o.id, x.type, x.id)), D = M >= 0 ? nc(s[M], v.id, x, l, i, { nodes: s }) : tl({ nodes: s, group: v, storyboardNode: o, item: x, assetCate: e.assetCate, spec: l, power: i }), $ = { ...D, title: S.name, storyboardItem: { ...D.storyboardItem, generatedInputs: { ...D.storyboardItem.generatedInputs, voice: S.voice } } };
      M >= 0 ? s[M] = $ : ($.nodeNo = a++, s.push($));
    }
    const I = s.filter((S) => S.groupId === v.id), N = $u(v, I);
    for (const S of I) s[s.indexOf(S)] = { ...S, ...N.positions.get(S.id) };
  }
  s[s.findIndex((l) => l.id === o.id)] = { ...o, storyboardMaterializedSignature: n };
  const u = e.canvas.edges.filter((l) => s.some((y) => y.id === l.from) && s.some((y) => y.id === l.to));
  return { ...e.canvas, nextNodeNo: a, nodes: s, edges: Dt(s, u) };
}
function Si(e) {
  let t = e.canvas;
  const n = e.canvas.nodes.flatMap((o) => {
    const s = kr(o);
    return s ? _s(e.canvas, o.id).map((r) => ({ story: o, work: s, setting: r })) : [];
  });
  for (const { story: o, work: s, setting: r } of n) {
    const i = Number(o.asset?.id || o.resultRef?.asset_id), c = s.units.flatMap((V) => {
      const Y = Ka(t.nodes, t.edges, r.id, i, V.id);
      if (!Y) return [];
      const re = t.nodes.find(
        (E) => E.storyboardItem?.sourceNodeId === Y.id && E.storyboardItem.itemType === "video_compose"
      );
      return [{ unit: V, board: Y, composition: re }];
    }), a = Wp + Pe(o.id) + "-" + Pe(r.id), u = t.nodes.find((V) => V.id === a);
    if (!u && c.length < 2) continue;
    const l = An(e.powers, "video", "video_compose"), y = u || yn(
      "power",
      e.assetCate,
      Oo(t.nodes, t.nextNodeNo),
      { x: Math.max(...c.map(({ board: V }) => V.x + V.width)) + 360, y: r.y },
      l ? { power: l } : void 0
    ), v = u?.composerDraft?.videoComposition || Hp(), I = a + "-chapter-", N = (V) => V.sourceEdgeId?.startsWith(I), S = t.edges.filter((V) => !V.id.startsWith(I));
    let x = !!u && JSON.stringify(v.clips.filter(N).map((V) => V.id)) !== JSON.stringify(c.map(({ unit: V }) => V.id));
    const M = c.map(({ unit: V, board: Y, composition: re }) => {
      const E = I + Pe(V.id);
      re && S.push({ id: E, from: re.id, to: a, purpose: "dependency" });
      const we = Number(re?.resultRef?.asset_id || re?.asset?.id || 0), j = Number(re?.resultRef?.version_id || re?.asset?.version_id || 0), X = we && j ? { assetId: we, versionId: j, label: V.title } : void 0, L = Nt([Y.asset?.version?.content, Y.resultOutput]), G = v.clips.find((me) => me.id === V.id), fe = L?.target_duration || G?.duration || 0;
      return u && G?.duration !== fe && (x = !0), u && JSON.stringify(G?.visualVideo) !== JSON.stringify(X) && (!u.resultRef?.execution_id || u.resultRef.execution_id !== re?.resultRef?.execution_id) && (x = !0), {
        ...G,
        id: V.id,
        title: V.title,
        sourceEdgeId: E,
        visualVideo: X,
        originalAudioSource: G?.originalAudioSource && JSON.stringify(G.originalAudioSource) !== JSON.stringify(G.visualVideo) ? G.originalAudioSource : X,
        duration: fe,
        originalVolume: G?.originalVolume ?? 1,
        speechTracks: G?.speechTracks || [],
        subtitleTracks: G?.subtitleTracks || [],
        useOriginalVideo: G?.useOriginalVideo ?? !0,
        blockingIssues: X ? [] : ["等待本章视频生成"],
        transitionToNext: G?.transitionToNext || { type: "none", durationMs: 0 }
      };
    }), D = [];
    let $ = 0;
    for (const V of v.clips)
      N(V) ? $ < M.length && D.push(M[$++]) : D.push(V);
    D.push(...M.slice($));
    const P = {
      ...y,
      id: a,
      title: u?.title || `全片合成 · ${r.title.replace(/ · 设定$/, "")}`,
      kind: "video",
      outputType: "video_compose",
      description: "按正文章序合成当前视觉版本。",
      composerDraft: { ...y.composerDraft, videoComposition: { ...v, clips: D } }
    };
    x && (delete P.asset, delete P.resultRef, delete P.resultOutput, delete P.resultView), !(u && JSON.stringify(u) === JSON.stringify(P) && JSON.stringify(t.edges) === JSON.stringify(S)) && (t = {
      ...t,
      nodes: u ? t.nodes.map((V) => V.id === a ? P : V) : [...t.nodes, P],
      edges: S,
      nextNodeNo: Oo([...t.nodes, P], t.nextNodeNo)
    });
  }
  return t;
}
function Cy(e) {
  const t = e.canvas.nodes.find(
    (N) => N.id === e.storyNodeId
  ), n = t && kr(t), o = Number(t?.asset?.id || t?.resultRef?.asset_id || 0), s = Number(
    t?.asset?.version_id || t?.asset?.version?.id || t?.resultRef?.version_id || 0
  );
  if (!t || !n || !o || !s)
    throw new Error("请先保存故事作品");
  const r = An(e.powers, "text", "storyboard");
  if (!r) throw new Error("请先配置分镜脚本能力");
  const i = n.units.filter(
    (N) => e.unitIds.includes(N.id)
  );
  if (!i.length || i.length !== new Set(e.unitIds).size || i.some((N) => !N.asset_id || !N.version_id || !N.has_body))
    throw new Error("请选择已生成正文的章节");
  const c = _s(e.canvas, t.id).find((N) => N.id === e.settingId);
  if (!c || !Bo(c))
    throw new Error("请选择已生成的视觉设定；无需先生成设定图片");
  const a = dl({ ...e, settingNode: c }), u = [...a.nodes], l = [...a.edges], y = (N) => Ka(u, l, c.id, o, N);
  let v = Oo(u, a.nextNodeNo);
  for (const N of i) {
    let S = y(N.id);
    S || (S = yn(
      "power",
      e.assetCate,
      v,
      {
        x: t.x + (t.width || 420) + 360,
        y: c.y + n.units.indexOf(N) * 460
      },
      { power: r }
    ), S.id = `chapter-${S.id}`, S.nodeNo = v++, S.title = `${N.title} · ${c.title.replace(/ · 设定$/, "")}`, S.titleMode = "manual", S.composerDraft = {
      prompt: "将本章正文改编为场景剧本，再按剧本生成分镜。",
      promptContent: {
        version: 1,
        parts: [
          {
            type: "text",
            text: "将本章正文改编为场景剧本，再按剧本生成分镜。"
          },
          {
            type: "reference",
            ref_type: "asset",
            ref_id: o,
            ref_version_id: s,
            label: N.title,
            ref_content_selection: { kind: "unit", ids: [N.id] }
          }
        ]
      }
    }, u.push(S));
    const x = u.indexOf(S);
    u[x] = {
      ...S,
      composerDraft: {
        ...S.composerDraft,
        promptContent: {
          version: 1,
          parts: S.composerDraft.promptContent.parts.map(
            (M) => M.type === "reference" && M.ref_type === "asset" && M.ref_id === o ? { ...M, ref_version_id: s } : M
          )
        }
      }
    };
    for (const M of [t.id, c.id]) {
      const D = `chapter-source-${Pe(M)}-${Pe(S.id)}`;
      l.some(($) => $.id === D || ($.logicalFrom || $.from) === M && ($.logicalTo || $.to) === S.id && $.executionMode !== "manual" && $.purpose === "structure") || l.push({ id: D, from: M, to: S.id, purpose: "structure" });
    }
  }
  const I = new Set(i.map((N) => y(N.id).id));
  for (let N = l.length - 1; N >= 0; N--) {
    const S = l[N];
    S.id.startsWith("chapter-next-") && I.has(S.logicalTo || S.to) && l.splice(N, 1);
  }
  for (let N = 1; N < n.units.length; N++) {
    if (!e.unitIds.includes(n.units[N].id)) continue;
    const S = n.units.slice(N - 1, N + 1).map((D) => y(D.id)), x = S[0] && Nt([S[0].asset?.version?.content, S[0].resultOutput]);
    if (!S[0] || !S[1] || !x?.shots.length || x.workflow.status !== "confirmed") continue;
    const M = `chapter-next-${Pe(S[0].id)}-${Pe(S[1].id)}`;
    l.some((D) => D.id === M) || l.push({
      id: M,
      from: S[0].id,
      to: S[1].id,
      purpose: "structure"
    });
  }
  return Si({
    ...e,
    canvas: { ...a, nodes: u, edges: l, nextNodeNo: v }
  });
}
function _y(e, t, n) {
  if (!_r(e.power, e.kind, e.outputType)) return "";
  const o = Nt([
    e.asset?.version?.content,
    e.resultOutput
  ]), s = o?.screenplay?.source;
  if (!o || !s) return "";
  const r = t.find(
    (l) => Number(l.asset?.id || l.resultRef?.asset_id) === s.work_asset_id
  ), i = r && kr(r);
  if (!r || !i) return "";
  const c = i.units.find((l) => l.id === s.unit_id);
  if (!c) return "来源章节已移除，已有分镜和视频保留";
  if (c.asset_id !== s.asset_id || c.version_id !== s.version_id)
    return "章节正文已更新，重做剧本后再制作；已有结果保留";
  const a = Jp(t, n, e.id), u = a && Bo(a);
  return u && (o.visual_mode !== u.visual_mode || o.aspect_ratio !== u.aspect_ratio || o.style_prompt !== u.style_prompt) ? "全片画风或画幅已更新，请重做剧本后再制作" : "";
}
async function Ry(e) {
  let t;
  if ("settingId" in e) {
    const n = e.settingId;
    if (t = _s(e.canvas, e.storyNodeId).find((o) => o.id === n), !t) throw new Error("这套设定不属于当前故事");
  } else {
    const n = Sy(e);
    t = n.node, e.updateCanvas(n.canvas);
  }
  if (Bo(t) || e.isRunning(t.id)) {
    e.openNode(t);
    return;
  }
  await e.runNode(t);
}
async function ky(e) {
  const t = Cy(e), n = t.nodes.find((c) => c.id === e.storyNodeId), o = Number(n.asset?.id || n.resultRef?.asset_id), s = new Set(e.unitIds), r = kr(n).units.filter((c) => s.has(c.id)).map((c) => Ka(t.nodes, t.edges, e.settingId, o, c.id));
  t !== e.canvas && e.updateCanvas(t);
  let i;
  for (const c of r)
    Nt([c.asset?.version?.content, c.resultOutput]) || e.isRunning(c.id) ? i ||= c : await e.runNode(c);
  r.length === 1 && i && e.openNode(i);
}
const Sd = 520, xy = 8e3;
function Cd(e) {
  return {
    baseline: e.loadedBaseline ?? "",
    revision: 0,
    savedRevision: 0,
    retryCount: 0
  };
}
function Ty({
  projectId: e,
  enabled: t,
  canvases: n,
  setCanvases: o,
  onError: s
}) {
  const r = ee(n), i = ee(/* @__PURE__ */ new Map()), c = ee(/* @__PURE__ */ new Map()), a = ee({}), u = ee(0), l = ee(null), [y, v] = W(0), [I, N] = W({});
  le(() => {
    r.current = n;
  }, [n]);
  const S = F((j) => {
    const X = a.current[j];
    X != null && (window.clearTimeout(X), delete a.current[j]);
  }, []), x = F(
    (j, X = Sd) => {
      const L = i.current.get(j);
      if (!t || !e || !L || L.conflict || typeof window > "u")
        return;
      S(j);
      const G = u.current;
      a.current[j] = window.setTimeout(() => {
        delete a.current[j], l.current?.(j, G)?.catch(() => {
        });
      }, X);
    },
    [S, t, e]
  ), M = F(
    async (j, X, L) => {
      const G = i.current.get(j);
      if (!G || X !== u.current || !t || !e)
        return;
      const fe = () => X === u.current && i.current.get(j) === G;
      if (G.conflict)
        throw G.conflict;
      for (; c.current.has(j); )
        if (await c.current.get(j), !fe())
          return;
      const me = L?.revision ?? G.revision;
      if (me <= G.savedRevision)
        return;
      const ve = L?.canvas || r.current[j];
      if (!ve)
        return;
      const pe = (async () => {
        N((be) => ({ ...be, [j]: "saving" }));
        try {
          const be = await Jf({
            projectId: e,
            canvasId: ve.id,
            assetCateId: ve.assetCateId,
            canvas: ve,
            baseline: G.baseline
          });
          if (!fe())
            return;
          G.baseline = be.baseline, G.savedRevision = me, G.retryCount = 0, G.revision === me ? (o((de) => {
            const ze = de[j], Ne = be.updatedAt || ze?.updatedAt;
            return !fe() || !ze || ze.updatedAt === Ne ? de : {
              ...de,
              [j]: { ...ze, updatedAt: Ne }
            };
          }), N((de) => ({
            ...de,
            [j]: "saved"
          }))) : N((de) => ({
            ...de,
            [j]: "dirty"
          }));
        } catch (be) {
          if (!fe())
            return;
          throw be instanceof Error && "code" in be && be.code === 409 ? (G.conflict = be, S(j), N((Be) => ({ ...Be, [j]: "dirty" })), s(be), be) : (G.retryCount += 1, N((Be) => ({ ...Be, [j]: "error" })), G.retryCount === 1 && s(be), x(
            j,
            Math.min(xy, Sd * 2 ** G.retryCount)
          ), be);
        } finally {
          fe() && !G.conflict && G.revision > G.savedRevision && G.retryCount === 0 && x(j);
        }
      })();
      c.current.set(j, pe);
      try {
        await pe;
      } finally {
        c.current.get(j) === pe && c.current.delete(j);
      }
    },
    [S, t, s, e, x, o]
  );
  l.current = M;
  const D = F(
    async (j) => {
      const X = String(j.id), L = i.current.get(X);
      if (!L || !t || !e)
        throw new Error("画布尚未就绪，无法开始运行");
      if (L.conflict)
        throw s(L.conflict), L.conflict;
      const G = u.current, fe = ++L.revision;
      if (L.retryCount = 0, S(X), N((me) => ({ ...me, [X]: "dirty" })), await M(X, G, { canvas: j, revision: fe }), G !== u.current || i.current.get(X) !== L)
        throw new Error("画布状态已更新，请重新运行");
    },
    [S, t, s, e, M]
  ), $ = F((j) => {
    const X = String(j), L = i.current.get(X);
    L && (L.revision += 1, L.retryCount = 0, N((G) => ({ ...G, [X]: "dirty" })), L.conflict || v((G) => G + 1));
  }, []), P = F((j) => {
    const X = i.current.get(j);
    return X != null && (c.current.has(j) || X.revision > X.savedRevision);
  }, []), V = F(
    (j) => j == null ? [...i.current.keys()].some(P) : P(String(j)),
    [P]
  ), Y = F(async () => {
    const j = u.current;
    for (; ; ) {
      const X = [...i.current.keys()].filter(P);
      if (!X.length) return;
      if (await Promise.all(
        X.map(async (L) => {
          S(L), await M(L, j);
        })
      ), j !== u.current)
        throw new Error("画布状态已更新，请重试");
    }
  }, [S, P, M]), re = F(
    (j) => {
      u.current += 1, r.current = j;
      for (const L of Object.keys(a.current))
        S(L);
      i.current.clear();
      const X = {};
      for (const [L, G] of Object.entries(j))
        i.current.set(L, Cd(G)), X[L] = "saved";
      N(X);
    },
    [S]
  ), E = F(
    (j) => {
      const X = String(j.id);
      i.current.has(X) && (j.loadedBaseline == null || r.current[X] === j) || (S(X), r.current = { ...r.current, [X]: j }, i.current.set(X, Cd(j)), N((L) => ({ ...L, [X]: "saved" })));
    },
    [S]
  ), we = F(
    (j) => {
      const X = String(j);
      S(X), i.current.delete(X), N((L) => {
        if (!Object.prototype.hasOwnProperty.call(L, X))
          return L;
        const G = { ...L };
        return delete G[X], G;
      });
    },
    [S]
  );
  return le(() => {
    for (const [j, X] of i.current)
      X.revision > X.savedRevision && x(j);
  }, [x, y]), le(
    () => () => {
      u.current += 1;
      for (const j of Object.values(a.current))
        window.clearTimeout(j);
      a.current = {};
    },
    []
  ), {
    markCanvasDirty: $,
    flushCanvasSave: D,
    flushPendingCanvasSaves: Y,
    hasPendingCanvasSaves: V,
    adoptCanvasSnapshot: E,
    forgetCanvasSnapshot: we,
    resetCanvasAutosave: re,
    canvasSaveStatus: I
  };
}
function My() {
  const e = /* @__PURE__ */ new Map(), t = (n, o, s) => JSON.stringify([n, o, s]);
  return {
    subscribe(n, o, s, r) {
      const i = t(n, o, s), c = e.get(i) || /* @__PURE__ */ new Set();
      return c.add(r), e.set(i, c), () => {
        c.delete(r), c.size === 0 && e.delete(i);
      };
    },
    publish(n, o) {
      const s = t(
        n,
        Number(o.canvas_id || 0),
        String(o.request_id || "")
      );
      for (const r of e.get(s) || []) r(o);
    },
    clear() {
      e.clear();
    }
  };
}
const Ay = 6e4, Dy = 60;
class Py {
  scopeKey = "";
  catalogs = /* @__PURE__ */ new Map();
  powerForms = /* @__PURE__ */ new Map();
  setScope(t, n) {
    const o = Ey(t, n);
    this.scopeKey !== o && (this.scopeKey = o, this.catalogs.clear(), this.powerForms.clear());
  }
  loadCatalog(t, n, o, s = !1) {
    this.setScope(t, n);
    const r = this.scopeKey, i = this.catalogs.get(r) || { loadedAt: 0 };
    if (!s && i.value && Date.now() - i.loadedAt < Ay)
      return Promise.resolve(i.value);
    if (i.inFlight)
      return i.inFlight;
    const c = o().then((a) => (this.scopeKey === r && this.catalogs.set(r, { value: a, loadedAt: Date.now() }), a)).catch((a) => {
      throw this.scopeKey === r && this.catalogs.set(r, {
        value: i.value,
        loadedAt: i.loadedAt
      }), a;
    });
    return this.catalogs.set(r, { ...i, inFlight: c }), c;
  }
  loadPowerForm(t, n) {
    this.setScope(t.projectId, t.releaseId);
    const o = this.scopeKey, s = Oy(t), r = this.powerForms.get(s);
    if (r?.value)
      return this.touchPowerForm(s, r), Promise.resolve(r.value);
    if (r?.inFlight)
      return r.inFlight;
    const i = n().then((c) => (this.scopeKey === o && (this.touchPowerForm(s, { value: c }), this.trimPowerForms()), c)).catch((c) => {
      throw this.scopeKey === o && this.powerForms.delete(s), c;
    });
    return this.touchPowerForm(s, { inFlight: i }), this.trimPowerForms(), i;
  }
  touchPowerForm(t, n) {
    this.powerForms.delete(t), this.powerForms.set(t, n);
  }
  trimPowerForms() {
    for (; this.powerForms.size > Dy; ) {
      const t = this.powerForms.keys().next().value;
      if (!t)
        return;
      this.powerForms.delete(t);
    }
  }
}
function Ey(e, t) {
  return `${e || 0}:${t || 0}`;
}
function Oy(e) {
  return [
    e.projectId || 0,
    e.releaseId || 0,
    e.flowId || 0,
    e.powerId || 0,
    e.powerKey || "",
    e.targetId || 0
  ].join(":");
}
function ul(e) {
  if (e.kind === "media" && e.options.length === 1)
    return { kind: "media", key: e.options[0].key };
  if (e.kind === "text" && e.params.length === 1 && !e.lyricsAvailable)
    return { kind: "text", key: e.params[0].key };
  if (e.kind === "text" && e.params.length === 0 && e.lyricsAvailable)
    return { kind: "lyrics" };
}
function ll(e, t, n, o) {
  const s = {
    projectId: t,
    releaseId: n,
    flowId: Number(o.flow?.id || 0),
    powerId: Number(o.power?.id || 0),
    powerKey: o.power?.key || "",
    targetId: Number(o.composerDraft?.selectedTargetId || 0)
  };
  return e.loadPowerForm(s, () => ru(s));
}
function fl(e, t) {
  return Uu(t, zu(t, za(e.composerDraft)));
}
function va(e, t, n) {
  return Yp(fl(e, t), e.composerDraft, n);
}
function pl(e, t, n) {
  return t.flatMap((o) => !bu(o) || (o.logicalTo || o.to) !== n ? [] : nu(e, o.logicalFrom || o.from).filter(Qa).map((s) => ({ edge: o, source: s })));
}
function br({ source: e, target: t, nodes: n, edges: o, items: s, params: r, referenceOnly: i = !1 }) {
  if (!e || !t || !ou(e, t))
    return { kind: "invalid", reason: "无法连接这两个节点，请检查节点和分组位置" };
  const c = o.filter((v) => (v.logicalTo || v.to) === t.id);
  if (Nu(e, t) === "structure") {
    const v = e.outputType === "storyboard";
    return c.some((I) => {
      const N = I.logicalFrom || I.from;
      return N !== e.id && n.some((S) => S.id === N && S.outputType === e.outputType);
    }) ? { kind: "invalid", reason: v ? "一个分镜只能接续一个前章分镜" : "一个分镜只能引用一份共用设定" } : { kind: "direct", description: v ? "接续前章分镜" : "复用角色、场景、道具" };
  }
  if (t.type === "group" || sn(e, "start") && (t.type === "power" || t.type === "agent" || t.type === "flow"))
    return { kind: "direct" };
  if (e.outputType === "setting" || e.outputType === "storyboard")
    return { kind: "invalid", reason: "此节点输出的是结构化内容，不能当作普通文本或媒体引用" };
  const u = (e.type === "group" ? nu(n, e.id) : [e]).filter(Qa), l = fr(e), y = La(e.power, e.kind, e.outputType);
  if (sn(t, "display") || sn(t, "save")) {
    if (c.some((v) => (v.logicalFrom || v.from) !== e.id))
      return { kind: "invalid", reason: "此功能节点只能接收一个上游结果" };
    if (l || y || u.length || e.type === "group") return { kind: "direct" };
  }
  if (t.type === "agent" && t.role?.agent_id && (l || y || !i && u.length))
    return { kind: "direct" };
  if (!i && t.type === "flow" && (l || y)) return { kind: "direct" };
  if (t.type === "power" && t.power) {
    if (t.outputType === "video_compose")
      return u.length && u.every((v) => Tg(v) === "video") ? { kind: "direct", description: "用作视频片段" } : { kind: "invalid", reason: "视频合成只接收连线导入的视频片段" };
    if (t.outputType === "setting" && y)
      return { kind: "direct", description: "提取作品中的设定" };
    if (!i && y) return { kind: "direct" };
    if (u.length) {
      if (!r) return { kind: "form" };
      const v = za(t.composerDraft), I = pl(n, o, t.id), N = zu(r, v), S = Mg(
        r,
        N,
        [...I.map((P) => P.source), ...u]
      ), x = Ag({
        node: t,
        content: v.promptContent,
        items: s,
        connections: I,
        params: r,
        values: S,
        requestedMode: v.multiImageMode,
        additionalSources: u
      });
      if (x.error) return { kind: "invalid", reason: x.error };
      const M = x.active ? x.mode : void 0, D = Dg(
        I,
        Pg(Uu(r, S)),
        u,
        v.promptContent,
        s,
        M
      );
      if (D.error) return { kind: "invalid", reason: D.error };
      const $ = { ...v, paramValues: S, multiImageMode: M ?? v.multiImageMode };
      return {
        kind: "media",
        options: D.options.map((P) => ({ key: P.key, name: P.label })),
        draft: (S !== N || M) && Gc($) !== Gc(v) ? $ : void 0
      };
    }
    if (l) {
      if (!r) return { kind: "form" };
      const v = va(t, r, e.id), I = Qs(t);
      return v.length || I ? { kind: "text", params: v, lyricsAvailable: I } : { kind: "invalid", reason: "下游没有空闲且生效的文本参数" };
    }
  }
  return !i && (e.type === "group" || sn(e, "import")) ? { kind: "direct" } : { kind: "invalid", reason: "下游没有能接收该节点结果的输入" };
}
function Fy(e, t = []) {
  return [...new Set([e, ...t].filter(Boolean))];
}
function By(e, t) {
  return String(t || "").trim() ? "" : String(e || "").trim();
}
function zy(e, t) {
  const n = new Set(t);
  return e.map(
    (o) => n.has(o.id) && o.runError ? { ...o, runError: "" } : o
  );
}
function Uy(e, t, n) {
  const o = new Map(t.map((a) => [a.id, a])), s = Ly(n), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  for (const a of t)
    a.groupId && i.set(a.groupId, [
      ...i.get(a.groupId) || [],
      a.id
    ]);
  const c = (a) => {
    for (const u of s.get(a) || []) {
      if (r.has(u))
        continue;
      r.add(u);
      const l = o.get(u);
      if (l?.type === "group")
        for (const y of i.get(l.id) || [])
          r.has(y) || (r.add(y), c(y));
      (!l || !ml(l)) && c(u);
    }
  };
  return c(e), [...r];
}
function ml(e) {
  return !!(e.type === "function" && Is(e.functionOption?.key)?.stopsExecution);
}
function ic(e) {
  return e.type === "power" ? !!(Number(e.power?.id || 0) > 0 || e.power?.key) : ["asset", "agent", "flow"].includes(e.type) ? !0 : !!(e.type === "function" && Is(e.functionOption?.key)?.runsInBackend);
}
function Ly(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.from || !n.to || n.executionMode === "manual")
      continue;
    const o = n.logicalFrom || n.from, s = n.logicalTo || n.to;
    t.set(o, [
      ...t.get(o) || [],
      s
    ]);
  }
  return t;
}
function $y({
  members: e,
  hasResult: t
}) {
  const n = e.filter(ic), o = n.filter(
    (s) => !t(s)
  );
  return (o.length > 0 ? o : n).map(
    (s) => s.id
  );
}
function gl({
  targets: e,
  nodesByID: t,
  hasResult: n
}) {
  const o = new Set(e.map((r) => r.id)), s = (r, i, c) => {
    const a = r.storyboardItem;
    if (!a)
      return "";
    const u = /* @__PURE__ */ new Set([
      ...a.dependencyNodeIds || [],
      ...a.referenceNodeIds || []
    ]);
    for (const l of u) {
      if (o.has(l) || c.has(l))
        continue;
      const y = t.get(l);
      if (!y)
        return "前置素材节点不存在，请重新同步分镜脚本";
      if (n(y))
        continue;
      if (i && y.storyboardItem?.itemType === "shot_image" && y.storyboardItem.sourceNodeId === a.sourceNodeId) {
        c.add(l);
        const I = s(y, !0, c);
        if (I)
          return I;
        continue;
      }
      return `请先生成前置素材“${y.title || "未命名素材"}”`;
    }
    return "";
  };
  for (const r of e) {
    const i = s(
      r,
      r.storyboardItem?.itemType === "shot",
      /* @__PURE__ */ new Set([r.id])
    );
    if (i)
      return i;
  }
  return "";
}
function ac({
  members: e,
  runningNodes: t,
  groupState: n,
  hasResult: o
}) {
  const s = e.filter(ic), r = s.map((u) => t[u.id]).filter((u) => !!u), c = n?.status === "running" || n?.status === "waiting" ? s.filter((u) => {
    const l = t[u.id];
    return l?.status === "success" || !l && o(u);
  }).length : s.filter((u) => {
    const l = t[u.id];
    return l?.status === "success" ? !0 : l ? !1 : o(u);
  }).length, a = r.filter(
    (u) => u.status === "error"
  ).length;
  return {
    memberCount: e.length,
    runnableCount: s.length,
    completedCount: c,
    failedCount: a,
    status: Vy(n, r, a)
  };
}
function Vy(e, t, n) {
  return t.some((o) => o.status === "running") ? "running" : e?.status === "waiting" || t.some((o) => o.status === "waiting") ? "waiting" : e?.status === "error" || n > 0 ? "error" : e?.status === "running" ? "running" : "idle";
}
function jy({
  point: e,
  canShowDetail: t,
  canCopy: n = !0,
  canDelete: o = !0,
  canEditStructure: s = !1,
  canResetStoryboardPrompt: r = !1,
  onClose: i,
  onCopy: c,
  onDelete: a,
  onDetail: u,
  onEditStructure: l,
  onResetStoryboardPrompt: y,
  onRestoreAutoSize: v
}) {
  return /* @__PURE__ */ U(Yt, { children: [
    /* @__PURE__ */ f("div", { className: "ws-node-action-backdrop", onMouseDown: i }),
    /* @__PURE__ */ U(
      "section",
      {
        className: "ws-node-action-menu",
        style: { left: e.x, top: e.y },
        onMouseDown: (I) => I.stopPropagation(),
        children: [
          t ? /* @__PURE__ */ U("button", { type: "button", onClick: u, children: [
            /* @__PURE__ */ f(Ja, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "详情" })
          ] }) : null,
          s && l ? /* @__PURE__ */ U("button", { type: "button", onClick: l, children: [
            /* @__PURE__ */ f(Au, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "编辑分镜" })
          ] }) : null,
          r && y ? /* @__PURE__ */ U("button", { type: "button", onClick: y, children: [
            /* @__PURE__ */ f(dd, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "恢复脚本提示词" })
          ] }) : null,
          v ? /* @__PURE__ */ U("button", { type: "button", onClick: v, children: [
            /* @__PURE__ */ f(dd, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "恢复自动尺寸" })
          ] }) : null,
          n ? /* @__PURE__ */ U("button", { type: "button", onClick: c, children: [
            /* @__PURE__ */ f(ag, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "复制" })
          ] }) : null,
          o ? /* @__PURE__ */ U("button", { type: "button", className: "is-danger", onClick: a, children: [
            /* @__PURE__ */ f(cg, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "删除" })
          ] }) : null
        ]
      }
    )
  ] });
}
function Ky({
  canvasCount: e,
  activeCanvasName: t,
  canvasManagerOpen: n,
  showViewTools: o,
  showMiniMap: s,
  snapToGrid: r,
  zoom: i,
  onToggleMiniMap: c,
  onToggleSnap: a,
  onReset: u,
  onZoomIn: l,
  onZoomOut: y,
  onZoomChange: v,
  onOpenCanvasManager: I
}) {
  const N = `画布管理 · ${t || "第一幕"}${e > 1 ? `（${e}）` : ""}`;
  return /* @__PURE__ */ U("div", { className: "ws-view-controls nodrag nopan", children: [
    /* @__PURE__ */ f(yt, { label: N, children: /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        className: n ? "is-active" : "",
        "aria-label": "画布管理",
        "aria-expanded": n,
        onClick: I,
        children: /* @__PURE__ */ f(dg, { size: 16 })
      }
    ) }),
    o ? /* @__PURE__ */ U(Yt, { children: [
      /* @__PURE__ */ f("span", { className: "ws-view-controls-divider", "aria-hidden": "true" }),
      /* @__PURE__ */ f(yt, { label: s ? "隐藏小地图" : "显示小地图", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: s ? "is-active" : "",
          onClick: c,
          "aria-label": s ? "隐藏小地图" : "显示小地图",
          children: /* @__PURE__ */ f(ug, { size: 16 })
        }
      ) }),
      /* @__PURE__ */ f(yt, { label: r ? "关闭网格吸附" : "开启网格吸附", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: r ? "is-active" : "",
          onClick: a,
          "aria-label": r ? "关闭网格吸附" : "开启网格吸附",
          children: /* @__PURE__ */ f(Du, { size: 16 })
        }
      ) }),
      /* @__PURE__ */ f(yt, { label: "重置视图", children: /* @__PURE__ */ f("button", { type: "button", onClick: u, "aria-label": "重置视图", children: /* @__PURE__ */ f(lg, { size: 15 }) }) }),
      /* @__PURE__ */ U("div", { className: "ws-view-zoom", children: [
        /* @__PURE__ */ f(yt, { label: "缩小", children: /* @__PURE__ */ f("button", { type: "button", onClick: y, "aria-label": "缩小", children: /* @__PURE__ */ f(Pu, { size: 15 }) }) }),
        /* @__PURE__ */ f(
          "input",
          {
            type: "range",
            min: "0.35",
            max: "1.45",
            step: "0.01",
            value: Math.max(0.35, Math.min(1.45, i)),
            onChange: (S) => v(Number(S.target.value)),
            "aria-label": "画布缩放"
          }
        ),
        /* @__PURE__ */ f(yt, { label: "放大", children: /* @__PURE__ */ f("button", { type: "button", onClick: l, "aria-label": "放大", children: /* @__PURE__ */ f(Eu, { size: 15 }) }) })
      ] })
    ] }) : null
  ] });
}
const qy = [
  "position",
  "measured",
  "width",
  "height",
  "dragging",
  "resizing"
];
function yl(e, t) {
  return e && t?.interactionId === e ? t : null;
}
function hl(e, t, n) {
  const o = yl(t, n);
  if (!o)
    return e;
  const s = new Map(o.baseNodes.map((c) => [c.id, c])), r = new Map(o.nodes.map((c) => [c.id, c])), i = e.map((c) => {
    const a = s.get(c.id), u = r.get(c.id);
    if (!a || !u)
      return c;
    if (c === a)
      return u;
    let l = c;
    for (const y of qy)
      u[y] === a[y] || u[y] === c[y] || (l === c && (l = { ...c }), Object.assign(l, { [y]: u[y] }));
    return l;
  });
  return i.every((c, a) => c === e[a]) ? e : i.length === o.nodes.length && i.every((c, a) => c === o.nodes[a]) ? o.nodes : i;
}
function Gy(e, t, n, o) {
  if (!n)
    return e;
  const s = hl(
    t,
    n,
    e
  );
  return {
    interactionId: n,
    baseNodes: t,
    nodes: typeof o == "function" ? o(s) : o
  };
}
function Wy(e, t) {
  const [n, o] = W(null), s = ce(
    () => hl(e, t, n),
    [e, t, n]
  );
  le(() => {
    o(
      (i) => yl(t, i)
    );
  }, [t]);
  const r = F(
    (i) => {
      o(
        (c) => Gy(c, e, t, i)
      );
    },
    [e, t]
  );
  return { flowNodes: s, setFlowNodes: r };
}
function Hy(e, t) {
  const n = ee([]);
  return ce(() => {
    const o = Jy(
      e,
      n.current,
      t
    );
    return n.current = o, o;
  }, [t, e]);
}
function Jy(e, t, n) {
  const o = new Map(t.map((r) => [r.id, r])), s = e.map((r) => {
    const i = o.get(r.id);
    return i && n(i, r) ? i : r;
  });
  return t.length === s.length && s.every((r, i) => r === t[i]) ? t : s;
}
function Yy(e) {
  return (...t) => e.current(...t);
}
function Xy(e, t) {
  return t && cc(t.source, e) ? t.value : e;
}
function _d(e, t, n) {
  return {
    source: t && cc(t.source, e) ? t.source : e,
    value: n
  };
}
function cc(e, t) {
  return e?.width === t.width && e?.height === t.height && Number(e?.offsetX || 0) === Number(t.offsetX || 0) && Number(e?.offsetY || 0) === Number(t.offsetY || 0);
}
const wl = [
  {
    position: "top-left",
    className: "is-top-left",
    horizontalDirection: -1,
    verticalDirection: -1,
    top: !0,
    left: !0
  },
  {
    position: "top-right",
    className: "is-top-right",
    horizontalDirection: 1,
    verticalDirection: -1,
    top: !0,
    left: !1
  },
  {
    position: "bottom-left",
    className: "is-bottom-left",
    horizontalDirection: -1,
    verticalDirection: 1,
    top: !1,
    left: !0
  },
  {
    position: "bottom-right",
    className: "is-bottom-right",
    horizontalDirection: 1,
    verticalDirection: 1,
    top: !1,
    left: !1
  }
], gi = 140, dc = 100, ts = 720, Rd = { width: 280, height: 64 };
function Zy(e, t, n, o) {
  const s = bl(n);
  return oh(o, s) ? e : e.map(
    (r) => r.id === t ? { ...r, ...s, sizeMode: "manual" } : r
  );
}
function Qy(e, t, n) {
  const o = ys(n), s = e.find((r) => r.id === t);
  return !s || cc(s.resultView, o) ? e : e.map(
    (r) => r.id === t ? { ...r, resultView: o } : r
  );
}
function eh({
  node: e,
  enabled: t,
  resizable: n,
  onResizeStart: o,
  onResizeEnd: s
}) {
  if (!t || !n || !s)
    return null;
  const r = e.type === "group", i = e.type === "power" && cu(e.power, e.kind);
  return /* @__PURE__ */ f(Yt, { children: wl.map((c) => /* @__PURE__ */ f(
    Xm,
    {
      position: c.position,
      className: `ws-resize-control ws-node-resize-control ${c.className} nodrag nopan`,
      minWidth: r ? Hc.width : i ? Rd.width : gi,
      minHeight: r ? Hc.height : i ? Rd.height : dc,
      maxWidth: r ? Wc.width : ts,
      maxHeight: r ? Wc.height : ts,
      keepAspectRatio: !r && !i,
      onResizeStart: () => o?.(e.id),
      onResizeEnd: (a, u) => s(e.id, bl(u))
    },
    c.position
  )) });
}
function th({
  value: e,
  enabled: t,
  onResizeStart: n,
  onResize: o,
  onResizeEnd: s
}) {
  const r = ee(null);
  if (!t)
    return null;
  const i = (u, l) => {
    if (u.button !== 0)
      return;
    u.preventDefault(), u.stopPropagation();
    const y = ys(e), v = u.currentTarget.parentElement?.getBoundingClientRect().width || y.width;
    r.current = {
      pointerId: u.pointerId,
      startX: u.clientX,
      startY: u.clientY,
      startView: y,
      currentView: y,
      corner: l,
      scale: Math.max(0.01, v / y.width)
    }, u.currentTarget.setPointerCapture(u.pointerId), n?.();
  }, c = (u) => {
    const l = r.current;
    if (!l || l.pointerId !== u.pointerId)
      return;
    u.preventDefault(), u.stopPropagation();
    const y = nh(
      l.startView,
      l.corner,
      (u.clientX - l.startX) / l.scale,
      (u.clientY - l.startY) / l.scale
    );
    l.currentView = y, o(y);
  }, a = (u) => {
    const l = r.current;
    !l || l.pointerId !== u.pointerId || (u.preventDefault(), u.stopPropagation(), r.current = null, u.currentTarget.hasPointerCapture(u.pointerId) && u.currentTarget.releasePointerCapture(u.pointerId), s(ys(l.currentView)));
  };
  return /* @__PURE__ */ f(Yt, { children: wl.map((u) => /* @__PURE__ */ f(
    "div",
    {
      className: `ws-resize-control ws-floating-resize-control ${u.className} nodrag nopan nowheel`,
      onPointerDown: (l) => i(l, u),
      onPointerMove: c,
      onPointerUp: a,
      onPointerCancel: a,
      onClick: (l) => {
        l.preventDefault(), l.stopPropagation();
      }
    },
    u.position
  )) });
}
function nh(e, t, n, o) {
  const s = e.width / e.height, r = e.width + t.horizontalDirection * n, i = (e.height + t.verticalDirection * o) * s, c = vl(
    Math.abs(r - e.width) >= Math.abs(i - e.width) ? r : i,
    s
  ), a = c / s, u = Number(e.offsetX || 0), l = Number(e.offsetY || 0);
  return ys({
    width: c,
    height: a,
    offsetX: t.left ? u + e.width - c : u,
    offsetY: t.top ? l + (e.height - a) / 2 : l + (a - e.height) / 2
  });
}
function vl(e, t) {
  const n = Math.max(gi, dc * t), o = Math.min(ts, ts * t);
  return n > o ? Math.min(ts, Math.max(gi, e)) : Math.min(o, Math.max(n, e));
}
function ys(e) {
  const t = kd(e.width, gi), n = kd(e.height, dc), o = t / n, s = vl(t, o);
  return {
    width: Math.round(s),
    height: Math.round(s / o),
    offsetX: Math.round(xd(e.offsetX, 0)),
    offsetY: Math.round(xd(e.offsetY, 0))
  };
}
function kd(e, t) {
  const n = Number(e);
  return Number.isFinite(n) && n > 0 ? n : t;
}
function xd(e, t) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function bl(e) {
  return {
    x: Math.round(e.x),
    y: Math.round(e.y),
    width: Math.round(e.width),
    height: Math.round(e.height)
  };
}
function oh(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function rh() {
  const e = /* @__PURE__ */ new Map();
  let t;
  function n(o, s, r, i) {
    let c = e.get(o);
    c || (c = /* @__PURE__ */ new Map(), e.set(o, c));
    const a = c.get(s);
    if (a && a.dependencies.length === r.length && r.every(
      (l, y) => Object.is(l, a.dependencies[y])
    ))
      return a.value;
    const u = i();
    return c.set(s, { dependencies: r, value: u }), u;
  }
  return {
    reuse: n,
    retain(o) {
      if (o !== t) {
        t = o;
        for (const s of e.values())
          for (const r of s.keys())
            o.has(r) || s.delete(r);
      }
    }
  };
}
function sh() {
  let e;
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  return {
    update(o, s) {
      const r = new Map(
        o.map((a) => [
          a.id,
          sn(a, "start") ? "start" : ml(a) ? "stop" : "other"
        ])
      ), i = e;
      if (i && r.size === i.semantics.size && [...r].every(
        ([a, u]) => i.semantics.get(a) === u
      ) && s.length === i.edges.length && s.every((a, u) => {
        const l = i.edges[u];
        return a.id === l.id && a.from === l.from && a.to === l.to;
      }))
        return;
      const c = /* @__PURE__ */ new Map();
      for (const a of s) {
        const u = c.get(a.from) || [];
        u.push({ id: a.id, to: a.to }), c.set(a.from, u);
      }
      e = {
        semantics: r,
        edges: s.map(({ id: a, from: u, to: l }) => ({ id: a, from: u, to: l })),
        outgoing: c
      }, t.clear();
    },
    get(o) {
      if (!e || e.semantics.get(o) !== "start") return n;
      const s = t.get(o);
      if (s)
        return t.delete(o), t.set(o, s), s;
      const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set([o]), c = [...e.outgoing.get(o) || []];
      for (let a = 0; a < c.length; a += 1) {
        const u = c[a];
        r.has(u.id) || (r.add(u.id), !i.has(u.to) && (i.add(u.to), e.semantics.get(u.to) !== "stop" && c.push(...e.outgoing.get(u.to) || [])));
      }
      return t.size >= 2 && t.delete(t.keys().next().value), t.set(o, r), r;
    }
  };
}
const Nl = "反馈已被新的运行替换";
function ih(e) {
  return e instanceof Error && e.message === Nl;
}
function Ao(e) {
  return (Array.isArray(e?.feedbackRequests) ? e.feedbackRequests : []).filter((n) => n && n.id);
}
function ah(e, t) {
  const n = Number(t.approval?.id || 0);
  return {
    id: `${e.id}:${n || Date.now()}:${Math.random().toString(36).slice(2, 7)}`,
    nodeId: e.id,
    title: t.title || e.title || "补充信息",
    description: t.description || "",
    prompt: t,
    status: "pending",
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function ch(e, t, n) {
  return e.map(
    (o) => o.id === t ? {
      ...o,
      values: n,
      prompt: {
        ...o.prompt,
        values: n
      },
      status: "submitted",
      submittedAt: (/* @__PURE__ */ new Date()).toISOString()
    } : o
  );
}
function dh(e, t, n) {
  if (!e)
    return !1;
  const o = t.find((r) => r.id === e.node.id) || e.node, s = Ao(o).find(
    (r) => r.id === e.recordId
  );
  return s ? !(s.status === "pending" && n?.nodeId === e.node.id && n.recordId === e.recordId) : !1;
}
function uh(e) {
  const t = e?.run || e?.data?.run || e || {}, n = Array.isArray(e?.approvals) ? e.approvals : Array.isArray(e?.data?.approvals) ? e.data.approvals : [], o = Array.isArray(e?.interactions) ? e.interactions : Array.isArray(e?.data?.interactions) ? e.data.interactions : [];
  return {
    runId: Number(t?.id || e?.run_id || 0),
    requestId: String(t?.request_id || e?.request_id || ""),
    status: _p(t?.status || e?.status || "running"),
    output: Et(t?.output, e?.output, e?.data?.output),
    error: String(t?.error || e?.error || ""),
    approvals: n.map(mh).filter(Boolean),
    interactions: o.map(fh).filter(Boolean),
    raw: e
  };
}
function lh(e) {
  const t = e.interactions.find(
    (r) => !!(r.interaction?.id && r.interaction?.type)
  );
  if (t)
    return Il(t);
  const n = e.approvals.find(gh);
  if (!n?.id)
    return null;
  const o = yh(n), s = uc(o);
  return {
    approval: n,
    title: Fe(o.title, n.title, "补充信息"),
    description: Fe(
      o.description,
      "补充信息后继续执行流程。"
    ),
    fields: s,
    values: lc(o, s)
  };
}
function Il(e) {
  const t = e.interaction, n = uc(t);
  return {
    approval: {
      id: 0,
      title: String(t.title || ""),
      status: "pending",
      decision: "pending",
      content: {}
    },
    interaction: e,
    title: Fe(t.title, "补充信息"),
    description: Fe(
      t.description,
      "补充信息后继续执行流程。"
    ),
    fields: n,
    values: lc(t, n)
  };
}
function fh(e) {
  const t = Zm(e);
  return {
    runId: t.runId,
    nodeRunId: t.nodeRunId,
    interaction: t.interaction
  };
}
function uc(e) {
  return (Array.isArray(e.fields) ? e.fields : Array.isArray(e.params) ? e.params : []).map((n, o) => hh(n, o)).filter((n) => !!n.key);
}
function lc(e, t) {
  const n = Eg(t), o = e.values && typeof e.values == "object" ? e.values : {}, s = {
    ...n,
    ...o
  }, r = Number(
    e.source_target_id || e.sourceTargetId || 0
  );
  return r > 0 && (s.source_target_id = r), s;
}
function ph(e, t) {
  const n = wh(e);
  if (!n)
    return null;
  const o = uc(n);
  return {
    approval: {
      id: 0,
      title: t,
      status: "pending",
      decision: "pending",
      content: { kind: "agent_interaction", interaction: n }
    },
    title: Fe(n.title, t, "补充信息"),
    description: Fe(
      n.description,
      "补充信息后继续执行智能体。"
    ),
    fields: o,
    values: lc(n, o)
  };
}
function mh(e) {
  const t = e?.content && typeof e.content == "object" ? e.content : {};
  return {
    id: Number(e?.id || e?.approval_id || 0),
    title: String(e?.title || ""),
    status: String(e?.status || ""),
    decision: String(e?.decision || ""),
    content: t
  };
}
function gh(e) {
  return e.status === "pending" || e.decision === "pending";
}
function yh(e) {
  const t = e.content || {}, n = t.interaction;
  return n && typeof n == "object" ? n : t;
}
function hh(e, t) {
  const n = Array.isArray(e?.options) ? e.options : [];
  return {
    id: Number(e?.id || t + 1),
    power_param_id: Number(e?.power_param_id || e?.powerParamId || 0),
    name: String(e?.name || e?.label || e?.title || e?.key || ""),
    key: String(e?.key || e?.name || `field_${t + 1}`),
    icon: String(e?.icon || ""),
    type: String(e?.type || "input"),
    preview_type: String(e?.preview_type || e?.previewType || "none"),
    usage: Number(e?.usage || 1),
    value_type: e?.value_type || e?.valueType || "string",
    default_value: String(e?.default_value ?? e?.defaultValue ?? ""),
    active_when_key: String(
      e?.active_when_key ?? e?.activeWhenKey ?? ""
    ),
    active_when_value: String(
      e?.active_when_value ?? e?.activeWhenValue ?? ""
    ),
    upload_rule_id: Number(
      e?.upload_rule_id || e?.uploadRuleId || 0
    ),
    max_files: Number(e?.max_files ?? e?.maxFiles ?? 0),
    max_items: Number(e?.max_items || 0),
    option_filter_key: String(e?.option_filter_key || ""),
    accepted_kinds: Td(
      e?.accepted_kinds ?? e?.acceptedKinds
    ),
    asset_kinds: Td(
      e?.asset_kinds ?? e?.assetKinds
    ),
    required: !!e?.required,
    sort: Number(e?.sort || t + 1),
    options: n.map((o, s) => ({
      id: Number(o?.id || s + 1),
      name: String(o?.name || o?.label || o?.value || ""),
      group: String(o?.group || ""),
      value: String(
        o?.value || o?.id || o?.label || o?.name || ""
      ),
      native_value: String(o?.native_value || o?.nativeValue || ""),
      preview_url: String(o?.preview_url || o?.previewUrl || ""),
      sort: Number(o?.sort || s + 1)
    }))
  };
}
function Td(e) {
  return Array.isArray(e) ? e.map((t) => String(t || "").trim()).filter(Boolean) : [];
}
function wh(e) {
  const t = Qi(
    e?.output,
    e?.data?.output,
    e?.content,
    e
  );
  if (!t)
    return null;
  if (!String(t.event || "").toLowerCase().includes("interaction")) {
    const o = Qi(e?.interaction);
    return o && Fe(o.type) ? o : null;
  }
  const n = Qi(t.interaction, t.content?.interaction);
  return n && Fe(n.type) ? n : null;
}
function Qi(...e) {
  for (const t of e)
    if (t && typeof t == "object" && !Array.isArray(t))
      return t;
  return null;
}
function vh({
  id: e,
  sourceX: t,
  sourceY: n,
  targetX: o,
  targetY: s,
  sourcePosition: r,
  targetPosition: i,
  markerEnd: c,
  style: a,
  data: u
}) {
  const [l, y, v] = Qm({
    sourceX: t,
    sourceY: n,
    sourcePosition: r,
    targetX: o,
    targetY: s,
    targetPosition: i
  }), I = u || {}, N = !!I.isSelected, S = !!(I.isHighlighted || N), x = I.highlightColor || "#0ea5e9", M = N ? "var(--ws-edge-selected)" : S ? x : "var(--ws-edge)", D = N ? 2.8 : S ? 2.4 : 1.45, $ = S ? 0.96 : 0.62, P = String(I.bindingLabel || "").trim(), V = !!I.bindingInteractive, Y = !!P, re = Y || N;
  return /* @__PURE__ */ U(Yt, { children: [
    S ? /* @__PURE__ */ f(
      cd,
      {
        path: l,
        style: {
          stroke: x,
          strokeWidth: 7,
          opacity: 0.12
        }
      }
    ) : null,
    /* @__PURE__ */ f(
      cd,
      {
        path: l,
        markerEnd: c,
        style: {
          ...a,
          stroke: M,
          strokeWidth: D,
          opacity: $,
          transition: "stroke 160ms ease, stroke-width 160ms ease, opacity 160ms ease"
        }
      }
    ),
    re ? /* @__PURE__ */ f(eg, { children: /* @__PURE__ */ U(
      "div",
      {
        className: [
          "ws-edge-actions nodrag nopan",
          P ? "is-bound" : "",
          I.bindingInvalid ? "is-invalid" : ""
        ].filter(Boolean).join(" "),
        style: {
          transform: `translate(-50%, -50%) translate(${y}px, ${v}px)`
        },
        onMouseDown: (E) => {
          E.preventDefault(), E.stopPropagation();
        },
        children: [
          Y ? V ? /* @__PURE__ */ U(
            "button",
            {
              type: "button",
              className: "ws-edge-binding",
              "aria-label": `调整参数连接，当前为${P}`,
              onClick: (E) => {
                E.preventDefault(), E.stopPropagation(), I.onEditBinding?.(String(e));
              },
              children: [
                /* @__PURE__ */ f(ya, { size: 14, "aria-hidden": "true" }),
                /* @__PURE__ */ f("span", { children: P }),
                I.bindingShowChevron ? /* @__PURE__ */ f(fg, { size: 13, "aria-hidden": "true" }) : null
              ]
            }
          ) : /* @__PURE__ */ U("div", { className: "ws-edge-binding is-static", children: [
            /* @__PURE__ */ f(ya, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ f("span", { children: P })
          ] }) : null,
          N ? /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              className: "ws-edge-delete",
              "aria-label": "删除连线",
              onClick: (E) => {
                E.preventDefault(), E.stopPropagation(), I.onDelete?.(String(e));
              },
              children: /* @__PURE__ */ f(pg, { size: 15 })
            }
          ) : null
        ]
      }
    ) }) : null,
    S ? /* @__PURE__ */ U(Yt, { children: [
      /* @__PURE__ */ f("circle", { r: "3", fill: x, children: /* @__PURE__ */ f(
        "animateMotion",
        {
          dur: "2.8s",
          repeatCount: "indefinite",
          path: l
        }
      ) }),
      /* @__PURE__ */ f("circle", { r: "1.8", fill: "rgba(255, 255, 255, 0.92)", children: /* @__PURE__ */ f(
        "animateMotion",
        {
          dur: "2.8s",
          repeatCount: "indefinite",
          path: l
        }
      ) })
    ] }) : null
  ] });
}
const bh = {
  zIndex: 999,
  "--ws-node-overlay-scale": "1",
  "--ws-node-overlay-gap": "16px"
};
function Nh({
  node: e,
  running: t,
  onRun: n
}) {
  return e.type !== "flow" || !e.flow ? null : /* @__PURE__ */ f(
    "div",
    {
      className: "ws-node-bottom-settings is-flow-run-only nodrag nowheel",
      onClick: (o) => o.stopPropagation(),
      style: bh,
      children: /* @__PURE__ */ U(
        "button",
        {
          type: "button",
          className: "ws-node-flow-run",
          disabled: t,
          onClick: n,
          children: [
            t ? /* @__PURE__ */ f(zo, { size: 15, className: "ws-spin" }) : /* @__PURE__ */ f(Ya, { size: 15, fill: "currentColor" }),
            /* @__PURE__ */ f("span", { children: t ? "运行中" : "执行" })
          ]
        }
      )
    }
  );
}
function ea({
  title: e,
  className: t,
  fallback: n = "未命名节点",
  onRename: o
}) {
  const [s, r] = W(!1), [i, c] = W(e), a = ee(null);
  le(() => {
    s || c(e);
  }, [s, e]), le(() => {
    s && (a.current?.focus(), a.current?.select());
  }, [s]);
  const u = () => {
    const l = i.trim() || n;
    r(!1), c(l), l !== e && o?.(l);
  };
  return s && o ? /* @__PURE__ */ f(
    "input",
    {
      ref: a,
      className: `ws-canvas-node-title-input nodrag nowheel ${t || ""}`.trim(),
      value: i,
      maxLength: 64,
      "aria-label": "节点名称",
      onChange: (l) => c(l.target.value),
      onBlur: u,
      onPointerDown: (l) => l.stopPropagation(),
      onKeyDown: (l) => {
        l.stopPropagation(), l.key === "Enter" ? (l.preventDefault(), u()) : l.key === "Escape" && (l.preventDefault(), c(e), r(!1));
      }
    }
  ) : /* @__PURE__ */ f(yt, { label: o ? "双击重命名" : e, children: /* @__PURE__ */ f(
    "span",
    {
      className: t,
      onDoubleClick: o ? (l) => {
        l.preventDefault(), l.stopPropagation(), r(!0);
      } : void 0,
      children: e || n
    }
  ) });
}
function Ih(e, t) {
  const n = /* @__PURE__ */ new Set(), o = e.find((r) => r.id === t);
  if (!o)
    return [];
  o.type === "power" && _r(
    o.power,
    o.kind,
    o.outputType
  ) && n.add(o.id), o.storyboardItem?.sourceNodeId && n.add(o.storyboardItem.sourceNodeId);
  const s = Number(
    o.resultRef?.asset_id || o.asset?.id || 0
  );
  for (const r of e) {
    const i = r.storyboardItem;
    i && (i.referenceNodeIds?.includes(t) || i.dependencyNodeIds?.includes(t) || s > 0 && i.externalReferenceAssetIds?.includes(s)) && n.add(i.sourceNodeId);
  }
  return [...n];
}
const Sh = {
  characters: { section: "materials", materialType: "character" },
  scenes: { section: "materials", materialType: "scene" },
  props: { section: "materials", materialType: "prop" }
};
function Sl(e) {
  if (!e)
    return;
  if (e.type === "group") {
    const n = String(e.group?.syncKey || "");
    return Sh[n] || { section: "shots" };
  }
  const t = e.storyboardItem;
  if (t)
    return t.itemType === "character" || t.itemType === "scene" || t.itemType === "prop" ? {
      section: "materials",
      materialType: t.itemType,
      materialId: t.itemId
    } : t.itemType === "video_compose" ? { section: "shots" } : {
      section: "shots",
      shotId: t.shotId || t.itemId
    };
}
function Ch(e, t) {
  const n = Ci(e);
  return {
    frames: ni(e, t, n),
    sourceNodeIds: n,
    sourceNodeIdByNodeId: Cl(e, n)
  };
}
function Md(e) {
  return Ci(e);
}
function _h(e, t) {
  return Cl(e).get(t.id) || "";
}
function Cl(e, t = Ci(e)) {
  const n = pc(e), o = /* @__PURE__ */ new Map();
  for (const s of e) {
    let r = "";
    s.storyboardItem?.sourceNodeId ? r = mc(s, n) : s.type === "group" && s.group?.origin === "script" ? r = n.get(s.id) || "" : t.has(s.id) ? r = s.id : s.groupId && (r = n.get(s.groupId) || ""), r && o.set(s.id, r);
  }
  return o;
}
function ni(e, t, n = Ci(e)) {
  const o = new Map(e.map((u) => [u.id, u])), s = pc(e), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  for (const u of e) {
    const l = /* @__PURE__ */ new Set();
    n.has(u.id) && l.add(u.id);
    const y = s.get(u.id);
    y && l.add(y);
    const v = u.storyboardItem?.sourceNodeId ? mc(u, s) : "";
    if (v && l.add(v), u.groupId) {
      const I = s.get(u.groupId);
      I && l.add(I);
    }
    for (const I of l)
      ta(r, I, u);
    y && ta(i, y, u), v && !u.storyboardItem?.optional && ta(c, v, u);
  }
  const a = [];
  for (const u of n) {
    const l = o.get(u);
    if (!l)
      continue;
    const y = r.get(u) || [];
    if (y.length <= 1)
      continue;
    const v = i.get(u) || [], I = c.get(u) || [];
    a.push({
      id: fc(u),
      sourceNodeId: u,
      title: l.title || "分镜脚本",
      memberNodeIds: y.map((N) => N.id),
      workNodeIds: I.map((N) => N.id),
      groupCount: v.length,
      workNodeCount: I.length,
      completedCount: I.filter(t).length
    });
  }
  return a;
}
function ta(e, t, n) {
  const o = e.get(t);
  o ? o.push(n) : e.set(t, [n]);
}
function _l(e, t, n, o, s = new Map(t.map((r) => [r.id, r]))) {
  const r = e.workNodeIds.map((l) => s.get(l)).filter((l) => !!l), i = r.find((l) => l.storyboardItem?.itemType === "video_compose");
  if (i) {
    const l = new Map(n.map((y) => [y.id, y]));
    for (const y of t) {
      if (y.outputType !== "video_compose" || y.storyboardItem || o(y)) continue;
      const v = (y.composerDraft?.videoComposition?.clips || []).map((I) => {
        const N = l.get(I.sourceEdgeId || "");
        return N && (N.logicalTo || N.to) === y.id ? s.get(N.logicalFrom || N.from) : void 0;
      });
      v.includes(i) && v.every((I) => I && (I === i || o(I))) && r.push(y);
    }
  }
  const c = r.filter((l) => !o(l)), a = new Set(c.map((l) => l.id));
  for (const l of [...c])
    for (const y of [
      ...l.storyboardItem?.referenceNodeIds || [],
      ...l.storyboardItem?.dependencyNodeIds || []
    ]) {
      const v = s.get(y), I = v?.groupId && s.get(v.groupId);
      v && I && s.get(v.storyboardItem?.sourceNodeId || "")?.outputType === "setting" && !o(v) && !a.has(y) && (a.add(y), c.push(v));
    }
  if (c.length === 0)
    return { pendingNodeIds: [], blockedReason: "制作区已完成" };
  const u = c.find(
    (l) => !ic(l)
  );
  return u ? {
    pendingNodeIds: c.map((l) => l.id),
    blockedReason: `“${u.title || "未命名节点"}”未配置可用能力`
  } : {
    pendingNodeIds: c.map((l) => l.id),
    blockedReason: gl({
      targets: c,
      nodesByID: s,
      hasResult: o
    })
  };
}
function fc(e) {
  return `storyboard-frame:${e}`;
}
function Ci(e) {
  const t = pc(e), n = new Set(t.values());
  for (const o of e)
    o.storyboardMaterializedSignature && n.add(o.id), o.storyboardItem?.sourceNodeId && n.add(mc(o, t));
  return n;
}
function pc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n.type !== "group" || n.group?.origin !== "script" || !n.group.sourceNodeId || t.set(
      n.id,
      n.group.sourceNodeId
    );
  return t;
}
function mc(e, t) {
  const n = e.storyboardItem?.sourceNodeId || "", o = t.get(e.groupId || "");
  return o && o === e.groupId ? o : n;
}
function Rh(e, t) {
  const n = String(
    t.semantic_event || t.event || ""
  ).toLowerCase(), o = Fp(t.meta) ? t.meta : {}, s = n === "status", r = s && !!String(o.output_type || ""), i = r && !!(t.json && typeof t.json == "object" || o.storyboard_preview && typeof o.storyboard_preview == "object");
  let c = e.streamOutput;
  (n === "audio_ready" || i || yu(t)) && (c = t, s && "text" in t && (c = { ...t }, delete c.text));
  const a = typeof t.text == "string" && (n === "delta" || !n) ? t.text : "", u = Number(o.generated_count), l = Number(o.target_count);
  return {
    ...e,
    streamText: a ? `${e.streamText || ""}${a}` : e.streamText,
    streamOutput: c,
    streamStarted: e.streamStarted || !!a || !!c || r,
    ...s ? {
      statusText: typeof t.text == "string" && t.text.trim() ? t.text.trim() : e.statusText,
      executionPhase: typeof o.execution_phase == "string" ? o.execution_phase : e.executionPhase,
      queuePosition: typeof o.queue_position == "number" && Number.isInteger(o.queue_position) && o.queue_position >= 0 ? o.queue_position : e.queuePosition,
      generatedCount: Number.isInteger(u) && u >= 0 ? Math.max(e.generatedCount || 0, u) : e.generatedCount,
      targetCount: Number.isInteger(l) && l > 0 ? l : e.targetCount
    } : {}
  };
}
function kh({
  space: e,
  canvases: t,
  cache: n,
  onError: o
}) {
  const [s, r] = W([]), [i, c] = W([]), [a, u] = W([]), [l, y] = W(!1), v = `${e?.project.id || 0}:${e?.release.id || e?.project.release_id || 0}`, I = ee(v), N = ce(
    () => l || xh(t),
    [t, l]
  );
  le(() => {
    I.current = v, r([]), c([]), u([]), y(!1);
  }, [v]);
  const S = F(
    async (x = !1) => {
      if (!e)
        return !1;
      const M = v;
      try {
        const D = await n.loadCatalog(
          e.project.id,
          Number(e.release?.id || e.project.release_id || 0),
          () => su(e.project.id),
          x
        );
        return I.current !== M ? !1 : (r(D.roles), c(D.powers), u(D.powerCategories), y(!0), !0);
      } catch (D) {
        return I.current === M && o(D instanceof Error ? D.message : "加载能力列表失败"), !1;
      }
    },
    [n, o, v, e]
  );
  return le(() => {
    !e || !N || l || S();
  }, [S, l, N, e]), {
    roles: s,
    powers: i,
    powerCategories: a,
    loaded: l,
    required: N,
    load: S
  };
}
function xh(e) {
  return Object.values(e).some(
    (t) => t.nodes.some((n) => n.type !== "power" ? !1 : n.storyboardItem && !n.power || n.outputType === "setting" ? !0 : _r(n.power, n.kind, n.outputType) ? !!Nt([
      n.asset?.version?.content,
      n.resultOutput
    ]) : !1)
  );
}
function Th(e, t, n) {
  const o = e.get(t);
  e.set(
    t,
    o ? (s) => n(o(s)) : n
  );
}
function Mh(e, t) {
  let n = e;
  for (const [o, s] of t) {
    const r = e[o], i = s(r);
    i !== r && (n === e && (n = { ...e }), i ? n[o] = i : delete n[o]);
  }
  return n;
}
function Ah({
  node: e,
  memberCount: t,
  runnableCount: n,
  completedCount: o,
  failedCount: s,
  status: r,
  selected: i,
  managed: c = !1,
  onRename: a,
  onEditStructure: u,
  onRun: l,
  runBlockedReason: y = "",
  children: v
}) {
  const [I, N] = W(!1), [S, x] = W(e.title), M = ee(null), D = r === "running" || r === "waiting", $ = D ? "分组正在执行" : y || (n === 0 ? "分组内暂无可运行节点" : "运行分组"), P = !l || n === 0 || D || !!y;
  le(() => {
    I || x(e.title);
  }, [I, e.title]), le(() => {
    I && (M.current?.focus(), M.current?.select());
  }, [I]);
  const V = () => {
    const Y = S.trim() || "未命名分组";
    N(!1), x(Y), Y !== e.title && a?.(Y);
  };
  return /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-group-wrap ${i ? "is-selected" : ""} ${D ? "is-running" : ""} ${r === "error" ? "is-error" : ""} ${c ? "is-managed" : ""}`,
      children: [
        /* @__PURE__ */ U("header", { className: "ws-node-group-header", children: [
          /* @__PURE__ */ f("span", { className: "ws-node-group-icon", "aria-hidden": "true", children: /* @__PURE__ */ f(mg, { size: 15 }) }),
          I ? /* @__PURE__ */ f(
            "input",
            {
              ref: M,
              className: "ws-node-group-title-input nodrag nowheel",
              value: S,
              maxLength: 64,
              "aria-label": "分组名称",
              onChange: (Y) => x(Y.target.value),
              onBlur: V,
              onKeyDown: (Y) => {
                Y.key === "Enter" ? (Y.preventDefault(), V()) : Y.key === "Escape" && (Y.preventDefault(), x(e.title), N(!1));
              }
            }
          ) : /* @__PURE__ */ f(
            yt,
            {
              label: c ? "名称由分镜脚本管理" : "双击重命名",
              children: /* @__PURE__ */ f(
                "strong",
                {
                  className: "ws-node-group-title",
                  onDoubleClick: (Y) => {
                    Y.preventDefault(), Y.stopPropagation(), !(c || !a) && N(!0);
                  },
                  children: e.title || "未命名分组"
                }
              )
            }
          ),
          /* @__PURE__ */ f("span", { className: "ws-node-group-count", children: D ? `${o}/${n}` : `${t} 个节点` }),
          r === "waiting" ? /* @__PURE__ */ f("span", { className: "ws-node-group-status", children: "等待反馈" }) : r === "error" ? /* @__PURE__ */ f("span", { className: "ws-node-group-status", children: s > 0 ? `失败 ${s}` : "运行失败" }) : y ? /* @__PURE__ */ f(yt, { label: y, children: /* @__PURE__ */ f("span", { className: "ws-node-group-status", children: "等待前置" }) }) : n > 0 && o === n ? /* @__PURE__ */ U("span", { className: "ws-node-group-status is-complete", children: [
            /* @__PURE__ */ f(Xa, { size: 12 }),
            "已完成"
          ] }) : null,
          u ? /* @__PURE__ */ f(yt, { label: "编辑分镜结构", children: /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              className: "ws-node-group-edit nodrag nopan",
              onClick: (Y) => {
                Y.preventDefault(), Y.stopPropagation(), u();
              },
              "aria-label": "编辑分镜结构",
              children: /* @__PURE__ */ f(Au, { size: 13 })
            }
          ) }) : null,
          /* @__PURE__ */ f(yt, { label: $, children: /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              className: "ws-node-group-run nodrag nopan",
              disabled: P,
              onClick: (Y) => {
                Y.preventDefault(), Y.stopPropagation(), l?.();
              },
              "aria-label": "运行分组",
              children: D ? /* @__PURE__ */ f(zo, { size: 14, className: "ws-spin" }) : /* @__PURE__ */ f(Ya, { size: 14 })
            }
          ) })
        ] }),
        /* @__PURE__ */ f("div", { className: "ws-node-group-surface", "aria-hidden": "true" }),
        v
      ]
    }
  );
}
function Rl({
  output: e,
  fallback: t,
  preview: n,
  mediaLabel: o,
  className: s = "",
  style: r,
  onOpen: i,
  onOpenIntent: c,
  openOnContentClick: a = !1,
  resizeControls: u,
  children: l,
  customContentIsPureMedia: y = !1,
  followContent: v = !1,
  followKey: I
}) {
  const N = ee(null), S = ee(!0), x = hr(e, n), M = l != null, D = y || !M && !x && kl(n), $ = !!i && (!M || y), P = [
    "ws-result-view",
    D ? "" : "nodrag",
    "nopan",
    "nowheel",
    D ? "has-pure-media" : "",
    s
  ].filter(Boolean).join(" ");
  return le(() => {
    if (!v) {
      S.current = !0;
      return;
    }
    const E = N.current;
    E && S.current && (E.scrollTop = E.scrollHeight);
  }, [v, I]), /* @__PURE__ */ U(
    "div",
    {
      role: $ ? "button" : void 0,
      tabIndex: $ ? 0 : void 0,
      className: P,
      style: r,
      onPointerDown: (E) => {
        (!D || Oh(E)) && E.stopPropagation();
      },
      onClick: (E) => {
        E.stopPropagation(), !(!i || oi(E.target, E.currentTarget) || Eh(E)) && (E.preventDefault(), i());
      },
      onPointerEnter: i ? c : void 0,
      onFocus: i ? c : void 0,
      onKeyDown: (E) => {
        E.stopPropagation(), !(!i || oi(E.target, E.currentTarget) || E.key !== "Enter" && E.key !== " ") && (E.preventDefault(), i());
      },
      children: [
        /* @__PURE__ */ f(
          "div",
          {
            ref: N,
            className: "ws-result-view-scroll ws-node-scroll-content nowheel",
            onClickCapture: (E) => {
              !a || !i || oi(E.target, E.currentTarget) || xl(E, E.currentTarget) || (E.preventDefault(), E.stopPropagation(), i());
            },
            onScroll: (E) => {
              if (!v)
                return;
              const we = E.currentTarget;
              S.current = we.scrollHeight - we.scrollTop - we.clientHeight < 16;
            },
            children: M ? l : x ? /* @__PURE__ */ f(
              wr,
              {
                output: e,
                fallback: t,
                mediaGridKind: Ss(n),
                className: "ws-canvas-content-view ws-result-content-view"
              }
            ) : /* @__PURE__ */ f(Dh, { preview: n, label: o ?? t })
          }
        ),
        u
      ]
    }
  );
}
function Dh({
  preview: e,
  label: t
}) {
  return e.imageUrl ? /* @__PURE__ */ U("figure", { className: "ws-result-view-media", children: [
    /* @__PURE__ */ f(
      "img",
      {
        src: e.imageUrl,
        alt: t || "图片结果",
        loading: "lazy",
        decoding: "async"
      }
    ),
    t ? /* @__PURE__ */ f("figcaption", { children: t }) : null
  ] }) : e.videoUrl ? /* @__PURE__ */ U("figure", { className: "ws-result-view-media", children: [
    /* @__PURE__ */ f(
      li,
      {
        src: e.videoUrl,
        poster: e.videoPosterUrl,
        ariaLabel: t || "视频结果",
        objectFit: "contain",
        allowDragFromVideo: !0
      },
      e.videoUrl
    ),
    t ? /* @__PURE__ */ f("figcaption", { children: t }) : null
  ] }) : e.audioUrl ? /* @__PURE__ */ U("div", { className: "ws-result-view-audio", children: [
    /* @__PURE__ */ f("audio", { src: e.audioUrl, controls: !0, preload: "none" }),
    t ? /* @__PURE__ */ f("span", { children: t }) : null
  ] }) : e.fileUrl ? /* @__PURE__ */ U(
    "a",
    {
      className: "ws-result-view-file",
      href: e.fileUrl,
      target: "_blank",
      rel: "noreferrer",
      children: [
        /* @__PURE__ */ f(Za, { size: 16 }),
        /* @__PURE__ */ f("span", { children: t || "查看文件" })
      ]
    }
  ) : /* @__PURE__ */ f(
    wr,
    {
      output: Ph(t),
      fallback: t,
      className: "ws-canvas-content-view ws-result-content-view"
    }
  );
}
function Ph(e) {
  return e ? { text: e } : void 0;
}
function kl(e) {
  return !!(e.imageUrl || e.videoUrl || e.audioUrl || e.fileUrl);
}
function oi(e, t) {
  if (!(e instanceof Element))
    return !1;
  const n = e.closest(
    "a, button, input, textarea, select, audio, video[controls], [role='button'], .ws-resize-control"
  );
  return !!(n && n !== t && t.contains(n));
}
function Eh(e) {
  const t = e.currentTarget.querySelector(
    ":scope > .ws-result-view-scroll"
  );
  return t ? xl(e, t) : !1;
}
function xl(e, t) {
  if (t.scrollHeight <= t.clientHeight)
    return !1;
  const n = t.getBoundingClientRect();
  return e.clientX >= n.right - 10;
}
function Oh(e) {
  const t = e.target;
  if (!(t instanceof Element))
    return !1;
  const n = t.closest("video[controls]");
  return n instanceof HTMLVideoElement ? um(n, e.clientY) : oi(t, e.currentTarget);
}
function Fh({
  assistantName: e,
  onIntent: t,
  onOpen: n
}) {
  const o = `打开${e || "画布助手"}`;
  return /* @__PURE__ */ f("div", { className: "ws-assistant-launcher", "data-assistant-layer": "true", children: /* @__PURE__ */ f(yt, { label: o, side: "left", children: /* @__PURE__ */ f(
    "button",
    {
      type: "button",
      className: "ws-assistant-launcher-button",
      "aria-label": o,
      "aria-controls": "workspace-canvas-assistant",
      "aria-expanded": !1,
      onPointerEnter: t,
      onFocus: t,
      onClick: n,
      children: /* @__PURE__ */ f(gg, { size: 20, "aria-hidden": "true" })
    }
  ) }) });
}
await window.DeverFront?.ensureCompat?.(["@/lib/agent-result-protocol"]);
const ba = window.DeverFront?.sdk?.getCompatModule("@/lib/agent-result-protocol");
if (!ba || Object.keys(ba).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/lib/agent-result-protocol");
const Ad = Ns(), Dd = Ns(), Ys = Ns(), Pd = Ns(), Ed = Ns();
function Ze(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
const { normalizeAgentResultOutputValue: Bh } = ba;
function zh(...e) {
  for (const t of e) {
    const n = Do(t);
    if (n)
      return n;
  }
  return null;
}
function yi(...e) {
  for (const t of e) {
    const n = Tl(t);
    if (Xe(n))
      return n;
  }
  return "";
}
function Tl(e) {
  const t = vs(Ad, e);
  return t !== bs ? t : Ro(
    Ad,
    e,
    Uh(e)
  );
}
function Uh(e) {
  const t = je(e), n = Rs(t);
  if (n !== t)
    return Tl(n);
  const o = Bh?.(t) ?? t, s = Co(o, /* @__PURE__ */ new Set());
  if (Xe(s))
    return s;
  if (o !== t) {
    const c = Co(t, /* @__PURE__ */ new Set());
    if (Xe(c))
      return c;
  }
  const r = _i(t);
  if (r)
    return ma?.(r) ?? r;
  const i = gc(e);
  return i !== t && Xe(i) ? i : "";
}
function Co(e, t) {
  const n = je(e), o = Rs(n);
  if (o !== n)
    return Co(o, t);
  if (typeof n == "string") {
    const a = Al(n);
    if (Xe(a))
      return a;
    const u = Cs(n);
    return u ? { text: u } : ro(n) ? "" : n;
  }
  if (Array.isArray(n)) {
    const a = n.map((u) => Co(u, t)).filter(Xe);
    return a.length > 0 ? a : "";
  }
  if (!Ze(n))
    return n;
  if (Lo(n)) {
    const a = Fl(n);
    if (a !== void 0)
      return Co(a, t);
    const u = Bl(n);
    if (u)
      return { text: u };
    const l = Do(n) || Ot(n);
    return l ? { rich: l } : n;
  }
  if (t.has(n))
    return "";
  if (t.add(n), vc(n))
    return Na(n);
  if (Dl(n))
    return n;
  for (const a of ["output", "result", "data", "content", "json", "value"]) {
    if (!(a in n))
      continue;
    const u = Co(n[a], t);
    if (Xe(u))
      return u;
  }
  const s = yc(n);
  if (s) {
    const a = { rich: s };
    return ma?.(a) ?? a;
  }
  const r = Ot(n);
  if (r)
    return { rich: r };
  const i = _i(n);
  if (i)
    return ma?.(i) ?? i;
  const c = Bt(n);
  if (c !== n)
    return Co(c, t);
  if (Lh(n))
    return Na(n);
  if (xi(n)) {
    const a = Fe(n.message, n.error, n.status);
    return a ? { text: a } : "";
  }
  return Ri(n) ? n : "";
}
function Lh(e) {
  return !!(Ze(e) && (e.format || e.result_mode || e.rich || e.images || e.videos || e.audios || e.files));
}
function Na(e) {
  const t = {}, n = je(e.content);
  Ze(n) && Fd(t, n), Fd(t, e);
  const o = $h(e);
  return o && (t.text = o), !Xe(t) && n && typeof n == "object" ? n : Ri(t) ? t : "";
}
function $h(e) {
  const t = Fe(e.text);
  if (t)
    return t;
  const n = je(e.content);
  return typeof n == "string" ? n.trim() : Ze(n) ? Fe(n.text) : "";
}
function gc(e) {
  const t = Rs(e);
  if (t !== e)
    return gc(t);
  const n = _i(e);
  if (n)
    return n;
  const o = Al(e);
  if (Xe(o))
    return o;
  const s = je(e), r = Ot(s);
  if (r)
    return { rich: r };
  const i = Bt(s);
  if (i !== s) {
    const c = Ot(i);
    return c ? { rich: c } : i;
  }
  return s;
}
function _i(e) {
  const t = Do(e);
  return t ? { rich: t } : null;
}
function Do(e, t = /* @__PURE__ */ new Set()) {
  const n = je(e), o = Rs(n);
  if (o !== n)
    return Do(o, t);
  if (Array.isArray(n)) {
    if (t.has(n))
      return null;
    t.add(n);
    for (const i of n) {
      const c = Do(i, t);
      if (c)
        return c;
    }
    return null;
  }
  if (!Ze(n) || t.has(n))
    return null;
  if (t.add(n), Lo(n))
    return Ml(n, t) || n;
  const s = n, r = [
    nt(s, ["output", "content", "rich"]),
    nt(s, ["output", "rich"]),
    nt(s, ["content", "rich"]),
    s.content,
    s.rich,
    s.text,
    s.summary
  ];
  for (const i of r) {
    if (i === n)
      continue;
    const c = Do(i, t);
    if (c)
      return c;
  }
  return null;
}
function Ml(e, t) {
  const n = hi(e);
  for (const o of n) {
    const s = Od(o, t);
    if (s)
      return s;
  }
  return Od(n.join(""), t);
}
function Od(e, t) {
  const n = String(e || "").trim();
  if (!ro(n))
    return null;
  const o = hu(n);
  return o === n || o === e ? null : Do(o, t);
}
function Vh(e) {
  return hi(e).join("");
}
function hi(e, t = /* @__PURE__ */ new Set()) {
  if (!e)
    return [];
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e.flatMap((o) => hi(o, t));
  if (!Ze(e))
    return [];
  if (t.has(e))
    return [];
  t.add(e);
  const n = [];
  return typeof e.text == "string" && n.push(e.text), Array.isArray(e.content) && n.push(...hi(e.content, t)), n;
}
function Al(e) {
  const t = Xt(e);
  if (t)
    return { rich: t };
  const n = je(e);
  if (!n)
    return "";
  if (typeof n == "string") {
    const o = Cs(n);
    return o ? { text: o } : "";
  }
  return "";
}
function Xt(e, t = /* @__PURE__ */ new Set()) {
  const n = je(e);
  if (Lo(n))
    return Ml(n, t) || n;
  if (Array.isArray(n))
    return Ot(wc(n));
  if (!Ze(n) || t.has(n))
    return null;
  t.add(n);
  const o = n, s = yc(o);
  if (s)
    return s;
  const r = [
    nt(o, ["output", "content", "rich"]),
    nt(o, ["output", "content"]),
    nt(o, ["output", "rich"]),
    nt(o, ["content", "output", "content", "rich"]),
    nt(o, ["content", "output", "content"]),
    nt(o, ["content", "rich"]),
    nt(o, ["data", "output", "content", "rich"]),
    nt(o, ["data", "output", "content"]),
    nt(o, ["data", "content", "rich"]),
    o.rich,
    o.output,
    o.result,
    o.content,
    o.data,
    o.value,
    o.json,
    o.text,
    o.message
  ];
  for (const i of r) {
    if (i == null || i === n)
      continue;
    const c = Xt(i, t);
    if (c)
      return c;
  }
  for (const [i, c] of Object.entries(o)) {
    if (!zl(i) || !c || typeof c != "object")
      continue;
    const a = Xt(c, t);
    if (a)
      return a;
  }
  return null;
}
function yc(e) {
  if (Lo(e))
    return e;
  const t = Ze(e.content) ? e.content : null, n = String(e.format || "").toLowerCase(), o = String(t?.format || "").toLowerCase();
  return Array.isArray(e.content) && (n === "rich_json" || e.type === void 0) ? Ot({
    type: "doc",
    content: e.content
  }) : (n === "rich_json" || o === "rich_json") && e.rich != null ? Xt(e.rich) : (n === "rich_json" || o === "rich_json") && t?.rich != null ? Xt(t.rich) : null;
}
function Lo(e) {
  return !!(Ze(e) && e.type === "doc" && Array.isArray(e.content));
}
function Fd(e, t) {
  for (const n of [
    "format",
    "title",
    "text",
    "reasoning",
    "rich",
    "images",
    "videos",
    "audios",
    "files",
    "json",
    "error",
    "progress",
    "meta"
  ])
    Xe(t[n]) && (e[n] = n === "rich" ? jh(t[n]) : t[n]);
}
function jh(e) {
  return Xt(e) || Ot(wc(e)) || Ot(e) || e;
}
function Ri(e) {
  return Object.entries(e).some(([t, n]) => t.startsWith("_") || t === "format" ? !1 : Xe(n));
}
function Dl(e) {
  return !Ze(e) || "output" in e || "result" in e || "data" in e || "content" in e || "kind" in e || "event" in e ? !1 : [
    "text",
    "rich",
    "images",
    "videos",
    "audios",
    "files",
    "json",
    "error"
  ].some((t) => Xe(e[t]));
}
function Xe(e) {
  if (e == null || e === "")
    return !1;
  if (typeof e == "string") {
    const t = e.trim();
    return t.length > 0 && !ro(t) && !Jt(t);
  }
  return typeof e == "number" || typeof e == "boolean" ? !0 : Array.isArray(e) ? e.some(Xe) : Ze(e) ? Xt(e) ? !0 : xi(e) ? !1 : Ri(e) : !1;
}
function hc(e) {
  return Ht(
    Pn(e),
    e.description || e.title
  );
}
function Kh(e) {
  const t = [
    Pn(e),
    e.asset?.version?.content,
    e.description
  ];
  for (const n of t) {
    const o = Xt(n) || Ot(gc(n)) || Ot(Bt(n)) || Ot(n);
    if (o)
      return o;
  }
  return null;
}
function Ht(e, t = "") {
  const n = vs(Pd, e), o = n !== bs ? n : Ro(
    Pd,
    e,
    qh(e)
  );
  if (o !== null) return o;
  const s = String(t || "").trim();
  if (Jt(s))
    return "";
  const r = Cs(s);
  if (r)
    return r;
  if (!ro(s))
    return s;
  const i = To(
    Bt(je(s))
  ).trim();
  return i && i !== s && !Jt(i) ? i : "";
}
function qh(e) {
  const t = Bt(e), n = Ot(t), o = n ? To(n).trim() : "";
  if (o && !Jt(o))
    return o;
  const s = To(t).trim();
  if (Jt(s))
    return "";
  const r = Cs(s);
  if (r)
    return r;
  if (s && !ro(s))
    return s;
  if (bc(s)) {
    const i = To(
      Bt(je(s))
    ).trim();
    if (i && i !== s && !Jt(i))
      return i;
  }
  return null;
}
function Jt(e) {
  const t = e.trim();
  return t ? Gh(t) || Wh(t) : !1;
}
function Gh(e) {
  const t = e.trim();
  return t === "map[]" || t === "<nil>";
}
function Wh(e) {
  const t = e.trim();
  return t ? /^(i\s+(will|ll|'ll)\s+(start|begin)|let'?s\s+(list|check|inspect)|first,\s*i\s+(will|ll|'ll)|i'?m\s+going\s+to\s+(check|inspect))/i.test(
    t
  ) : !1;
}
function oo(e, t) {
  const n = vs(Ed, e), o = n === bs ? /* @__PURE__ */ new Map() : n, s = o.get(t);
  if (s) return { ...s };
  const r = Hh(e, t);
  return o.set(t, r), Ro(Ed, e, o), { ...r };
}
function Hh(e, t) {
  const n = {
    text: "",
    imageUrl: "",
    videoUrl: "",
    audioUrl: "",
    fileUrl: ""
  }, o = Bt(e);
  return hs(n, o, t), !no(n) && o !== e && hs(n, e, t), ns(n) && ro(n.text) && (n.text = ""), n.videoUrl && (n.videoPosterUrl ||= zp(e, "video").find(
    (s) => s.url === n.videoUrl
  )?.thumbnail), n;
}
function Jh(e, t) {
  return {
    text: Fe(e.text, t.text),
    imageUrl: e.imageUrl || t.imageUrl,
    videoUrl: e.videoUrl || t.videoUrl,
    videoPosterUrl: e.videoPosterUrl || t.videoPosterUrl,
    audioUrl: e.audioUrl || t.audioUrl,
    fileUrl: e.fileUrl || t.fileUrl
  };
}
function hs(e, t, n, o = /* @__PURE__ */ new Set(), s = 0) {
  if (s > 12 || t == null)
    return;
  if (typeof t == "string") {
    Bd(e, t, n);
    return;
  }
  if (Array.isArray(t)) {
    for (const u of t)
      if (hs(e, u, n, o, s + 1), ns(e))
        return;
    return;
  }
  if (typeof t != "object") {
    e.text = String(t);
    return;
  }
  if (o.has(t))
    return;
  o.add(t);
  const r = t, i = Yh(e, r, n), c = Ht(t, "");
  c && c !== i && !Dn(c) && (e.text ||= c);
  const a = mr(r.url, r.src, r.href);
  if (a && a !== i && Bd(e, a, n), e.imageUrl ||= mr(
    r.image,
    r.image_url,
    r.imageUrl,
    gt(r.images),
    gt(r.imageUrls)
  ), e.videoUrl ||= mr(
    r.video,
    r.video_url,
    r.videoUrl,
    gt(r.videos),
    gt(r.videoUrls)
  ), e.audioUrl ||= mr(
    r.audio,
    r.audio_url,
    r.audioUrl,
    gt(r.audios),
    gt(r.audioUrls)
  ), e.fileUrl ||= mr(
    r.file,
    r.file_url,
    r.fileUrl,
    gt(r.files),
    gt(r.fileUrls)
  ), !ns(e)) {
    for (const u of ["output", "result", "content", "body", "data", "rich"])
      if (r[u] && typeof r[u] == "object" && (hs(e, r[u], n, o, s + 1), ns(e)))
        return;
  }
  if (!e.text && !no(e) && !ow(r) && Ri(r))
    try {
      const u = JSON.stringify(t, null, 2);
      Sr(u) || (e.text = u);
    } catch {
      const u = String(t);
      Sr(u) || (e.text = u);
    }
}
function Yh(e, t, n) {
  const o = Pl(
    n,
    t.kind,
    t.media_kind,
    t.mediaKind,
    t.media_type,
    t.mediaType,
    t.type,
    t.name
  );
  if (!o)
    return "";
  const s = mr(...Zh(t, o));
  return s ? (o === "image" && (e.imageUrl ||= s), o === "video" && (e.videoUrl ||= s), o === "audio" && (e.audioUrl ||= s), o === "file" && (e.fileUrl ||= s), s) : "";
}
function Xh(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return "";
  const t = e;
  return Pl(
    t.kind,
    t.media_kind,
    t.mediaKind,
    t.media_type,
    t.mediaType,
    t.type,
    t.name
  );
}
function Pl(...e) {
  for (const t of e) {
    const n = ki(String(t || ""));
    if (n)
      return n;
  }
  return "";
}
function ki(e) {
  const t = e.trim().toLowerCase();
  return t === "image" || t === "images" || t === "picture" || t === "pictures" || t === "mediaimage" || t === "editor media image" || t === "editormediaimage" || t.includes("image") || t === "图片" || t === "图像" ? "image" : t === "video" || t === "videos" || t === "mediavideo" || t === "editor media video" || t === "editormediavideo" || t.includes("video") || t === "视频" ? "video" : t === "audio" || t === "audios" || t === "music" || t === "voice" || t === "mediaaudio" || t === "editor media audio" || t === "editormediaaudio" || t.includes("audio") || t === "音频" || t === "音乐" || t === "语音" ? "audio" : t === "file" || t === "files" || t === "attachment" || t === "attachments" || t === "mediafile" || t === "editorfile" || t === "editor media file" || t === "editormediafile" || t === "文件" || t === "附件" ? "file" : "";
}
function Zh(e, t) {
  const n = [
    e.url,
    e.src,
    e.href,
    e.path,
    e.file_url,
    e.fileUrl,
    e.text,
    e.content,
    e.value,
    nt(e, ["attrs", "src"]),
    nt(e, ["attrs", "url"]),
    nt(e, ["attrs", "href"])
  ];
  return t === "image" ? [
    e.image,
    e.image_url,
    e.imageUrl,
    gt(e.images),
    gt(e.imageUrls),
    ...n
  ] : t === "video" ? [
    e.video,
    e.video_url,
    e.videoUrl,
    gt(e.videos),
    gt(e.videoUrls),
    ...n
  ] : t === "audio" ? [
    e.audio,
    e.audio_url,
    e.audioUrl,
    gt(e.audios),
    gt(e.audioUrls),
    ...n
  ] : [
    e.file,
    e.file_url,
    e.fileUrl,
    gt(e.files),
    gt(e.fileUrls),
    ...n
  ];
}
function Bd(e, t, n) {
  const o = t.trim();
  if (!o || Jt(o))
    return;
  if (bc(o)) {
    const c = je(o);
    if (c !== o && (hs(e, c, n), ns(e)))
      return;
    const a = Ht(c, "");
    a && !Dn(a) && (e.text ||= a);
    return;
  }
  const s = Cs(o);
  if (s) {
    e.text ||= s;
    return;
  }
  const r = To(o);
  if (r && r !== o) {
    e.text ||= r;
    return;
  }
  const i = Qh(o, n);
  if (i) {
    tw(e, i.kind, i.url), e.text ||= i.caption;
    return;
  }
  if (Dn(o)) {
    const c = ki(n);
    if (c === "image" || /\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(o)) {
      e.imageUrl ||= o;
      return;
    }
    if (c === "video" || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(o)) {
      e.videoUrl ||= o;
      return;
    }
    if (c === "audio" || /\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i.test(o)) {
      e.audioUrl ||= o;
      return;
    }
    e.fileUrl ||= o;
    return;
  }
  e.text ||= o;
}
function Qh(e, t) {
  const n = El(e, t), o = e.match(
    /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/
  );
  if (o) {
    const u = na(o[2]);
    if (u)
      return {
        kind: "image",
        url: u,
        caption: Xs(e, o[0], o[1])
      };
  }
  const s = e.match(
    /!\[[^\]]*]\(\s*<?((?:https?:\/\/|data:|blob:)[^\s<>)]+)/i
  );
  if (s) {
    const u = na(s[1]);
    if (u)
      return {
        kind: "image",
        url: u,
        caption: Xs(e, s[0], "")
      };
  }
  const r = /\[([^\]]+)\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/g;
  let i;
  for (; i = r.exec(e); ) {
    const u = na(i[2]), l = zd(u, n);
    if (l)
      return {
        kind: l,
        url: u,
        caption: Xs(e, i[0], i[1])
      };
  }
  const c = nw(e), a = zd(c, n);
  return a ? {
    kind: a,
    url: c,
    caption: Xs(e, c, "")
  } : null;
}
function El(e, t) {
  return ki(t) ? t : ew(e) ? "image" : t;
}
function ew(e) {
  const t = /(?:图片|图像|image|photo|picture).{0,40}(?:https?:\/\/|data:|blob:)/i;
  return /!\[[^\]]*]\(/.test(e) || t.test(e);
}
function tw(e, t, n) {
  t === "image" && (e.imageUrl ||= n), t === "video" && (e.videoUrl ||= n), t === "audio" && (e.audioUrl ||= n), t === "file" && (e.fileUrl ||= n);
}
function zd(e, t) {
  if (!e || !Dn(e))
    return "";
  const n = ki(t);
  return n === "image" || /\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(e) ? "image" : n === "video" || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(e) ? "video" : n === "audio" || /\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i.test(e) ? "audio" : n === "file" ? "file" : "";
}
function Xs(e, t, n) {
  const o = e.replace(t, "").replace(/\s+/g, " ").trim();
  return o && o !== e.trim() && !Dn(o) ? o : String(n || "").trim();
}
function na(e) {
  const t = Ol(e);
  return Dn(t) ? t : "";
}
function nw(e) {
  const t = e.match(/(?:https?:\/\/|data:|blob:)[^\s<>)]+/i);
  return t ? Ol(t[0]) : "";
}
function Ol(e) {
  return String(e || "").trim().replace(/^<|>$/g, "").replace(/[.,，。；;]+$/g, "");
}
function ow(e) {
  return !!(e.output || e.result || e.content || e.rich || e.agent_run_id || e.approval_id);
}
function no(e) {
  const t = String(e.text || "").trim();
  return !!(t && !Sr(t) || e.imageUrl || e.videoUrl || e.audioUrl || e.fileUrl);
}
function ns(e) {
  return !!(e.imageUrl || e.videoUrl || e.audioUrl || e.fileUrl);
}
function rw(...e) {
  for (const t of e) {
    if (typeof t == "string" && t.trim())
      return t.trim();
    if (Ze(t)) {
      const n = Fe(
        t.url,
        t.src,
        t.href,
        t.path,
        t.file,
        t.file_url,
        t.fileUrl,
        t.image,
        t.image_url,
        t.imageUrl,
        t.video,
        t.video_url,
        t.videoUrl,
        t.audio,
        t.audio_url,
        t.audioUrl,
        nt(t, ["attrs", "src"]),
        nt(t, ["attrs", "url"]),
        nt(t, ["attrs", "href"])
      );
      if (n)
        return n;
    }
  }
  return "";
}
function mr(...e) {
  const t = rw(...e);
  return Dn(t) ? t : "";
}
function gt(e) {
  return Array.isArray(e) ? e[0] : void 0;
}
function Dn(e) {
  return /^(https?:\/\/|\/|data:|blob:)/i.test(e);
}
function Pn(e) {
  return sw(
    Bp(e.asset?.version?.content, e.resultOutput)
  );
}
function sw(...e) {
  let t;
  for (const n of e) {
    if (n == null)
      continue;
    t === void 0 && (t = n);
    const o = vs(Ys, n);
    if (o !== bs) return o;
    const s = Fl(n);
    if (s !== void 0)
      return Ro(Ys, n, s);
    const r = Bl(n);
    if (r)
      return Ro(Ys, n, {
        text: r
      });
    const i = yi(n) || Bt(n);
    if (Xe(i) || Nc(i))
      return Ro(Ys, n, i);
  }
  if (t !== void 0)
    return yi(t) || Bt(t);
}
function Fl(e) {
  const t = je(e), n = Lo(t) ? t : Xt(t);
  if (!n)
    return;
  const o = Vh(n).trim();
  if (!ro(o))
    return;
  const s = hu(o);
  if (s === o)
    return;
  const r = Bt(s);
  if (Xe(r) || Nc(r))
    return r;
}
function Bl(e) {
  const t = je(e), n = Lo(t) ? t : Xt(t);
  return Up(n);
}
function Bt(e) {
  const t = vs(Dd, e);
  return t !== bs ? t : Ro(
    Dd,
    e,
    iw(e)
  );
}
function iw(e) {
  const t = je(e), n = Rs(t);
  if (n !== t)
    return Bt(n);
  if (Dl(t))
    return t;
  if (Ze(t) && vc(t)) {
    const r = Na(t);
    if (Xe(r))
      return r;
  }
  const o = _i(t);
  if (o)
    return o.rich;
  if (Lo(t))
    return t;
  const s = Xt(t);
  return s || wc(wi(t, /* @__PURE__ */ new Set()));
}
function wi(e, t) {
  if (!Ze(e) || t.has(e))
    return e;
  t.add(e);
  const n = e, o = Ul(n);
  if (o !== void 0)
    return o;
  const s = aw(n, t);
  if (s !== void 0)
    return s;
  for (const r of cw) {
    const i = nt(n, r);
    if (i === void 0 || i === e)
      continue;
    const c = wi(
      je(i),
      t
    );
    if (Ia(c))
      return c;
  }
  if (xi(n))
    for (const r of ["output", "result", "data", "body"]) {
      if (n[r] === void 0 || n[r] === e)
        continue;
      const i = wi(
        je(n[r]),
        t
      );
      if (Ia(i))
        return i;
    }
  return e;
}
function aw(e, t) {
  for (const [n, o] of Object.entries(e)) {
    if (!zl(n) || !o || typeof o != "object")
      continue;
    const s = wi(je(o), t);
    if (Ia(s))
      return s;
  }
}
function zl(e) {
  return /^(node|step|task|power|agent)[_-]?\d+$/i.test(e);
}
const cw = [
  ["output", "content", "rich"],
  ["output", "content"],
  ["output", "rich"],
  ["content", "output", "content", "rich"],
  ["content", "output", "content"],
  ["content", "output", "rich"],
  ["content", "data", "text"],
  ["content", "data", "content"],
  ["content", "rich"],
  ["content", "text"],
  ["data", "output", "content", "rich"],
  ["data", "output", "content"],
  ["data", "content", "rich"],
  ["data", "content"],
  ["rich"]
];
function Ul(e) {
  const t = yc(e);
  if (t)
    return t;
  if (String(e.result_mode || "").toLowerCase() === "inline" && e.content != null) {
    const n = je(e.content);
    if (Ze(n)) {
      const o = Ul(n);
      if (o !== void 0)
        return o;
    }
  }
}
function wc(e) {
  const t = je(e);
  return Ze(t) && !t.type && Array.isArray(t.content) ? {
    type: "doc",
    content: t.content
  } : Array.isArray(t) ? {
    type: "doc",
    content: t
  } : t;
}
function xi(e) {
  return !!(e.agent_run_id || e.approval_id || e.node_run_id || e.request_id || e.approved !== void 0 || e.message !== void 0);
}
function Ia(e) {
  if (e == null)
    return !1;
  if (typeof e == "string") {
    const n = e.trim();
    return n.length > 0 && !ro(n) && !Jt(n);
  }
  if (Array.isArray(e))
    return e.length > 0;
  if (!Ze(e) || Xt(e) || Ot(e))
    return !0;
  if (xi(e))
    return !1;
  const t = To(e).trim();
  return !!(t && !Sr(t));
}
function nt(e, t) {
  let n = e;
  for (const o of t) {
    if (!Ze(n) || !(o in n))
      return;
    n = n[o];
  }
  return n;
}
function Rs(e) {
  if (typeof e != "string")
    return e;
  const t = e.trim();
  for (const n of ["agent-result", "agent-output", "json"]) {
    const o = dw(t, n);
    if (o !== void 0)
      return o;
  }
  return e;
}
function dw(e, t) {
  const n = `\`\`\`${t}`, o = e.toLowerCase().indexOf(n);
  if (o < 0)
    return;
  let s = o + n.length;
  for (; s < e.length && /\s/.test(e[s] || ""); )
    s += 1;
  let r = s;
  for (; r < e.length; ) {
    const i = e.indexOf("```", r), c = i >= 0 ? e.slice(s, i) : e.slice(s), a = uw(c, t === "json");
    if (a)
      return a;
    if (i < 0)
      return;
    r = i + 3;
  }
}
function uw(e, t = !1) {
  const n = e.trim(), o = Lp(n);
  for (const s of $p([n, o])) {
    const r = je(s);
    if (r !== s && (t ? lw(r) : vc(r)))
      return r;
  }
  return null;
}
function lw(e) {
  if (!Ze(e))
    return !1;
  const t = String(e.kind || e.type || e.event || "").toLowerCase().trim();
  return [
    "final",
    "result",
    "final_result",
    "answer",
    "tool",
    "tool_result",
    "power_result"
  ].includes(t) || "content" in e || "tasks" in e || "suggestions" in e || "rich" in e;
}
function vc(e) {
  if (!Ze(e))
    return !1;
  const t = String(e.kind || e.type || e.event || "").toLowerCase().trim();
  return [
    "final",
    "result",
    "final_result",
    "answer",
    "tool",
    "tool_result",
    "power_result"
  ].includes(t) || "content" in e || "tasks" in e || "suggestions" in e || [
    "title",
    "text",
    "rich",
    "images",
    "videos",
    "audios",
    "files",
    "json"
  ].some((n) => Xe(e[n]));
}
function bc(e) {
  const t = String(e || "").trim();
  return t.startsWith("{") && t.endsWith("}") || t.startsWith("[") && t.endsWith("]");
}
function ro(e) {
  const t = String(e || "").trim();
  return !!(t && (bc(t) || t.startsWith("{") || t.startsWith("[") || t.includes('"agent_run_id"') || t.includes('"node_run_id"') || t.includes('"approval_id"')));
}
function Ll(e) {
  if (e == null)
    return "";
  if (typeof e == "string")
    return Jt(e) ? "" : e;
  const t = To(e).trim();
  if (t && Jt(t))
    return "";
  try {
    const n = JSON.stringify(e);
    return Sr(n) ? "" : n;
  } catch {
    const n = String(e);
    return Jt(n) ? "" : n;
  }
}
function Nc(e) {
  const t = Ll(e).trim();
  return !!(t && !Sr(t));
}
function Sr(e) {
  const t = e.trim();
  return !t || t === "{}" || t === "[]" || t === "null" || Jt(t);
}
await window.DeverFront?.ensureCompat?.(["@/context/theme-provider"]);
const Sa = window.DeverFront?.sdk?.getCompatModule("@/context/theme-provider");
if (!Sa || Object.keys(Sa).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/context/theme-provider");
const fw = Sa.useTheme;
function Uo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function vi(e) {
  return Uo(e) ? e : {};
}
function Oe(e, ...t) {
  let n = e;
  for (const o of t) {
    if (!Uo(n))
      return;
    n = n[o];
  }
  return n;
}
const pw = {}, es = [], mw = [], Ud = [], gw = 800;
function yw(e) {
  const t = ee(/* @__PURE__ */ new Map()), n = ee(0), o = F(() => {
    n.current && (window.clearTimeout(n.current), n.current = 0);
    const r = t.current;
    t.current = /* @__PURE__ */ new Map(), r.size !== 0 && e((i) => Mh(i, r));
  }, [e]), s = F(
    (r, i) => {
      Th(t.current, r, i), !n.current && (n.current = window.setTimeout(() => {
        n.current = 0, o();
      }, Lw));
    },
    [o]
  );
  return le(
    () => () => {
      n.current && window.clearTimeout(n.current), t.current = /* @__PURE__ */ new Map();
    },
    []
  ), ce(() => ({ enqueue: s, flush: o }), [s, o]);
}
function Ld(e, t) {
  let n = null;
  for (const o of t)
    Object.prototype.hasOwnProperty.call(e, o) && (n ||= { ...e }, delete n[o]);
  return n || e;
}
function $l(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const o of t)
    if (n.add(o.id), o.type === "group")
      for (const s of vp(e, o.id))
        n.add(s.id);
  return n;
}
function hw(e) {
  return Object.values(e).some(Pt);
}
function ww(e) {
  return e instanceof Element && e.classList.contains("react-flow__pane");
}
function vw(e, t, n) {
  return {
    left: Math.min(e.x, t.x) - n.left,
    top: Math.min(e.y, t.y) - n.top,
    width: Math.abs(t.x - e.x),
    height: Math.abs(t.y - e.y)
  };
}
function bw(e, t, n) {
  const o = {
    left: Math.min(t.x, n.x),
    top: Math.min(t.y, n.y),
    right: Math.max(t.x, n.x),
    bottom: Math.max(t.y, n.y)
  };
  return e.filter((s) => {
    const r = Ea(s), i = s.x + r.width, c = s.y + r.height;
    return s.type === "group" ? o.left <= s.x && o.top <= s.y && o.right >= i && o.bottom >= c : o.left <= i && o.right >= s.x && o.top <= c && o.bottom >= s.y;
  }).map((s) => s.id);
}
function Nw(e, t) {
  return [.../* @__PURE__ */ new Set([...e, ...t])];
}
const Iw = {
  workSpace: Ha(vb, mf)
}, Ic = Ym(!1), Sw = Ha(pf, mf), Cw = {
  animated: vh
}, _w = {
  stroke: "var(--ws-green)",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeDasharray: "8 6"
}, Rw = [18, 18], kw = ["Control", "Meta"], xw = {
  type: "animated",
  animated: !1
}, Tw = { padding: 0.32, maxZoom: 0.72 };
function Me(e) {
  const t = ee(e);
  return us(() => {
    t.current = e;
  }, [e]), ce(() => Yy(t), []);
}
function Xb({
  onInitialLoadComplete: e
}) {
  const t = Wf(), [n, o] = W(""), s = kg(), r = ce(() => Tb(), []), i = ce(() => Mb(), []), c = ce(() => new Py(), []), [a, u] = W(null), [l, y] = W(i), v = ee(i), [I, N] = W(0), S = ee(0), [x, M] = W(null), D = ee(null), [$, P] = W([]), V = $[$.length - 1] || "", [Y, re] = W({}), E = ee(Y), [we, j] = W(!1), [X, L] = W([]), [G, fe] = W(!1), me = ee(0), [ve, pe] = W("create"), [be, Be] = W(
    () => Ab(r)
  ), [de, ze] = W(!1), [Ne, zt] = W(
    () => Db()
  ), { resolvedTheme: dt, setTheme: En } = fw();
  xg(s.site.appearance, dt);
  const [ge, Qe] = W(null), [ue, ut] = W(null), [Ke, On] = W(null), [hn, so] = W(!0), Vo = ee(!0), [ht, Fn] = W({}), Ce = ee(ht);
  Ce.current = ht;
  const Tr = ee(/* @__PURE__ */ new Set()), Bn = yw(Fn), [jo, an] = W({}), [it, wn] = W(null), [It, Rt] = W(null), [ks, kt] = W(null), cn = it?.id || "", dn = ks?.id || "", lt = ce(
    () => [cn, dn],
    [cn, dn]
  ), $e = F(
    (d) => {
      wn(d), kt(d);
    },
    []
  ), [Ut, vn] = W(null), io = ee(/* @__PURE__ */ new Set()), Mr = ee(/* @__PURE__ */ new Set()), [Ue, bn] = W(null), [Di, ao] = W(), [Pi, un] = W(), [Ar, Ko] = W(
    null
  ), [qo, xt] = W(null), [Dr, Go] = W(!1), [ln, Tt] = W(""), [Zt, Nn] = W(null), [Wo, zn] = W(""), [wt, Qt] = W([]), [et, ot] = W([]), [xs, qe] = W(!1), [Pr, co] = W(""), [Ho, Un] = W(!1), [Ln, ke] = W(1), [uo, Jo] = W(!1), [ae, Yo] = W(() => /* @__PURE__ */ new Set()), [vt, Ts] = W(!1), [Ge, Lt] = W(null), [lo, In] = W(!1), Ve = ee(null), St = ee(!1), $n = ee(/* @__PURE__ */ new Set()), en = ee(/* @__PURE__ */ new Set()), $t = ee(/* @__PURE__ */ new Set()), tt = ee([]), Er = ee(/* @__PURE__ */ new Set()), Vt = ee(null), Ct = ee(new AbortController()), fo = ee(new AbortController()), Xo = ee(My());
  us(() => {
    const d = new AbortController();
    return fo.current = d, () => d.abort();
  }, [l]), le(() => {
    Ct.current.signal.aborted && (Ct.current = new AbortController());
    const d = Ct.current, p = Xo.current;
    return () => {
      d.abort(), p.clear();
    };
  }, []);
  const jt = ee([0]), fn = ee(null), po = ee(/* @__PURE__ */ new Map()), Zo = ee(
    /* @__PURE__ */ new Map()
  ), mo = ee(/* @__PURE__ */ new Set()), [
    Or,
    Ms
  ] = W(() => /* @__PURE__ */ new Set()), [
    go,
    Qo
  ] = W({}), yo = ee(/* @__PURE__ */ new Set()), ft = ee(null), {
    roles: Fr,
    powers: Ee,
    powerCategories: Br,
    loaded: tn,
    load: er
  } = kh({
    space: a,
    canvases: Y,
    cache: c,
    onError: o
  });
  le(() => {
    Qo({});
  }, [a?.project.id, a?.project.release_id, a?.release?.id]), le(() => {
    E.current = Y;
  }, [Y]), le(() => {
    S.current = I;
  }, [I]), le(() => {
    v.current = l;
  }, [l]), le(() => {
    tt.current = wt;
  }, [wt]);
  const tr = F(
    (d, p) => {
      if (d = d.trim(), !d)
        return;
      const g = mo.current;
      if (g.has(d) === p)
        return;
      const b = new Set(g);
      p ? b.add(d) : b.delete(d), mo.current = b, Ms(b);
    },
    []
  ), Kt = F(
    (d) => {
      const p = Xl(d);
      if (!p)
        return;
      const g = String(p.request_id || "").trim();
      g && tr(g, Tn(p));
      const b = ra(
        tt.current,
        [p]
      );
      tt.current = b, Qt(b);
    },
    [tr]
  ), qt = F(
    (d) => {
      const p = String(d?.request_id || "").trim();
      p && tr(p, !1);
    },
    [tr]
  ), pn = F((d) => {
    o(d instanceof Error ? d.message : "保存画布失败");
  }, []), {
    markCanvasDirty: Sn,
    flushCanvasSave: Mt,
    flushPendingCanvasSaves: As,
    hasPendingCanvasSaves: Vn,
    adoptCanvasSnapshot: nn,
    forgetCanvasSnapshot: zr,
    resetCanvasAutosave: Gt,
    canvasSaveStatus: Ei
  } = Ty({
    projectId: r,
    enabled: !!a,
    canvases: Y,
    setCanvases: re,
    onError: pn
  }), on = Me(
    qs
  ), jn = Me(
    wf
  );
  le(() => {
    if ($t.current.size === 0)
      return;
    const d = [...$t.current];
    $t.current.clear();
    for (const p of d)
      Sn(p);
  }, [Y, Sn]);
  const Kn = F(async () => {
    if (!r) {
      zn("缺少作品 ID"), so(!1);
      return;
    }
    so(!0), zn("");
    try {
      const d = await Yf(
        r,
        v.current,
        S.current
      ), p = Ov(
        d.canvases || {},
        d.assets || []
      ), g = Number(d.initialCanvasId || 0) || Number(Object.values(p)[0]?.id || 0), b = Number(d.initialAssetCateId || 0) || Xf(d);
      u(d), E.current = p, re(p), Gt(p), v.current = g, y(g), S.current = b, N(b), lr(g), M(null), D.current = null, me.current += 1, j(!1), L([]), fe(!1), $n.current = /* @__PURE__ */ new Set(), en.current = /* @__PURE__ */ new Set(), tt.current = [], Qt([]), mo.current = /* @__PURE__ */ new Set(), Ms(/* @__PURE__ */ new Set()), Vt.current = null, qe(!1), ot([]), ke(1), Jo(!1), jt.current = [0], on(r, d, p, "recovery", {
        canvasId: g
      });
    } catch (d) {
      zn(d instanceof Error ? d.message : "加载创作空间失败");
    } finally {
      so(!1);
    }
  }, [on, r, Gt]);
  le(() => {
    const d = (p) => {
      !Vn() && $t.current.size === 0 || (p.preventDefault(), p.returnValue = "");
    };
    return window.addEventListener("beforeunload", d), () => window.removeEventListener("beforeunload", d);
  }, [Vn]);
  async function Ds(d) {
    if (he(S.current))
      try {
        for (const p of $t.current)
          Sn(p);
        $t.current.clear(), await As(), await d();
      } catch (p) {
        pn(p);
      } finally {
        Te();
      }
  }
  const Ur = F((d) => {
    Ko(d);
  }, []);
  le(() => {
    Kn();
  }, [Kn]), le(() => {
    hn || !Vo.current || (Vo.current = !1, e());
  }, [hn, e]);
  const Cn = a?.assetCates, Ps = ce(() => a ? Zf(a) : [], [a]), Es = Ps.length > 1, ne = ce(
    () => a ? ji(a, I) : null,
    [I, a]
  ), Oi = ce(
    () => a && ne ? Qf(a, ne.id) : [],
    [ne, a]
  ), We = ce(() => Fr.filter(ep), [Fr]), Lr = ce(() => Ee.filter(tp), [Ee]), H = ce(() => {
    const d = a?.canvasList.find(
      (p) => p.id === l
    );
    return Y[String(l)] || Jc(
      d?.assetCateId || ne?.id || 0,
      l,
      d?.name || "第一幕"
    );
  }, [l, ne?.id, Y, a?.canvasList]), $r = ce(
    () => (a?.canvasList || []).filter((d) => d.assetCateId === ne?.id).sort((d, p) => d.sort - p.sort || d.id - p.id),
    [ne?.id, a?.canvasList]
  ), Vr = F(
    async (d) => {
      const p = me.current + 1;
      me.current = p, fe(!0);
      try {
        const g = await np({
          projectId: r,
          assetCateId: d
        });
        me.current === p && L(g);
      } catch (g) {
        me.current === p && (L([]), o(
          g instanceof Error ? g.message : "加载已删除画布失败"
        ));
      } finally {
        me.current === p && fe(!1);
      }
    },
    [r]
  ), qn = F(() => {
    ne && (j(!0), L([]), Vr(ne.id));
  }, [ne, Vr]), ye = ce(
    () => $d(H, jo),
    [H, jo]
  ), ho = It?.canvasId === H.id ? ye.nodes.find((d) => d.id === It.storyNodeId) : void 0, Os = ce(() => {
    const d = new Set($);
    return ye.nodes.filter((p) => d.has(p.id));
  }, [ye.nodes, $]), Fi = F(
    async (d) => {
      const p = String(d), g = Ct.current.signal;
      g.throwIfAborted();
      const b = E.current[p], w = () => $t.current.has(d) || Vn(d);
      if (w())
        throw new Error("画布有未保存的修改，请保存后重新采用助手结果");
      const C = await Hr({
        projectId: r,
        canvasId: d
      });
      if (g.throwIfAborted(), w() || E.current[p] !== b)
        throw new Error("加载期间画布已修改，已保留本地草稿，请重新采用助手结果");
      const R = gr(
        cr(C.canvas, Ee),
        C.assets
      );
      u(
        (O) => O && {
          ...O,
          assets: dr(O.assets, C.assets),
          canvasList: C.canvasList.length > 0 ? C.canvasList : O.canvasList
        }
      );
      const _ = {
        ...E.current,
        [p]: R
      };
      E.current = _, re(_), nn(R);
    },
    [nn, Vn, Ee, r]
  ), Bi = F((d) => {
    const p = uu(d);
    zt(p), eu(
      lu,
      String(p)
    );
  }, []), Fs = F(
    (d) => {
      Be(d), d || ze(!1), eu(
        `${du}:${r}`,
        d ? "1" : "0"
      );
    },
    [r]
  ), Ie = ko, Gn = ee([]), wo = ce(() => {
    const d = fm(
      {
        nodes: ye.nodes,
        assets: a?.assets || [],
        canvasId: H.id,
        assetCateId: ne?.id || 0,
        nodeOutput: Pn,
        nodePreview: $o,
        assetPreview: (p) => {
          const g = p.version?.content ?? p.name, b = oo(
            g,
            String(p.kind || "")
          );
          return no(b) || (b.text = p.name), b;
        },
        nodeHasResult: Ft
      },
      Gn.current
    );
    return Gn.current = d, d;
  }, [H.id, ne?.id, ye.nodes, a?.assets]), vo = ee([]), mn = ce(() => {
    const d = pm(
      wo,
      vo.current
    );
    return vo.current = d, d;
  }, [wo]), nr = Number(a?.release?.id || a?.project.release_id || 0);
  le(() => {
    if (!ge?.connection || !ne || !tn) return;
    const d = ge, p = ge.connection;
    if (d.canvasId !== ye.id) return;
    const g = p.handleType === "target";
    if (!ye.nodes.find((_) => _.id === p.nodeId)) return;
    const w = [
      ...Lr.map((_) => yn("power", ne, ye.nodes.length, d.position, { power: _ })),
      ...We.map((_) => yn("agent", ne, ye.nodes.length, d.position, { role: _ })),
      ...Xp.filter((_) => g ? _.key === "start" : _.key === "save" || _.key === "display").map(
        (_) => yn("function", ne, ye.nodes.length, d.position, { functionOption: _ })
      )
    ];
    let C = !1;
    async function R() {
      const _ = [];
      let O;
      for (let q = 0; q < w.length && !C; q += 6) {
        const te = await Promise.all(w.slice(q, q + 6).map(async (K) => {
          const J = Wd(ye, p, K, mn);
          let se, ie = br(J);
          if (ie.kind === "form" && J.target) {
            try {
              se = (await ll(c, r, nr, J.target)).params;
            } catch (Se) {
              return O ||= ei(Se, "部分能力的参数读取失败"), null;
            }
            ie = br({ ...J, params: se });
          }
          return ie.kind === "invalid" || ie.kind === "form" ? null : {
            node: K,
            params: se,
            targetModelId: J.target?.composerDraft?.selectedTargetId,
            description: ie.kind === "direct" ? ie.description : ie.kind === "media" ? "接收媒体素材" : "接收文本"
          };
        }));
        for (const K of te) K && _.push(K);
      }
      C || ut({ menu: d, candidates: _, warning: O });
    }
    return R(), () => {
      C = !0;
    };
  }, [ne, ye, mn, c, nr, Lr, We, ge, tn, r]);
  const pt = F(
    (d = "") => {
      id(), Tt(d), Ve.current = H.nodes.find((p) => p.id === d) || (Ve.current?.id === d ? Ve.current : null), Qe(null), pe("create"), Go(!0);
    },
    [H.nodes]
  ), At = F(
    (d, p) => {
      if (!Number.isInteger(d) || d <= 0)
        return;
      const g = (C) => {
        const R = String(d), _ = C[R];
        if (!_) return C;
        const O = Ev(
          p(_),
          _.assetCateId
        );
        return zv(_, O) ? C : ($t.current.add(d), {
          ...C,
          [R]: O
        });
      }, b = E.current, w = g(b);
      E.current = w, re((C) => {
        const R = C === b ? w : g(C);
        return E.current = R, R;
      });
    },
    []
  ), _t = F(
    (d) => {
      ne && At(H.id, d);
    },
    [H.id, ne, At]
  ), rn = F(
    (d, p, g) => {
      const w = E.current[String(d)]?.nodes.find(
        (R) => R.id === p
      );
      if (Yc(w, g) || g.sizeMode === "auto" && (!w || !Ua(w)))
        return !1;
      const C = sy(
        vd(w, g),
        tn && !!Cn
      );
      return C === "defer-materialize" && (Qo((R) => ({
        ...R,
        [`${d}:${p}`]: { canvasId: d, nodeId: p }
      })), tn || er()), v.current === d && an(
        (R) => Fw(R, p, g)
      ), At(d, (R) => {
        const _ = R.assetCateId, O = {
          ...R,
          nodes: R.nodes.map(
            (K) => K.id === p ? { ...K, ...g } : K
          )
        };
        if (!Cn)
          return O;
        const q = {
          canvas: O,
          assetCate: Xc(Cn, _),
          powers: Ee
        };
        if (C === "materialize")
          return wd({
            ...q,
            sourceNodeId: p
          });
        if (C === "defer-materialize")
          return O;
        const te = Ih(
          O.nodes,
          p
        );
        return te.length ? Zi({
          ...q,
          sourceNodeIds: te,
          previousNodes: R.nodes
        }) : O;
      }), !0;
    },
    [
      Cn,
      er,
      tn,
      Ee,
      At
    ]
  );
  le(() => {
    if (!tn || !Cn)
      return;
    const d = new Map(Object.entries(go));
    for (const p of Object.values(Y))
      for (const g of p.nodes)
        g.outputType === "setting" && vd(g, {}) && d.set(`${p.id}:${g.id}`, { canvasId: p.id, nodeId: g.id });
    if (d.size !== 0) {
      Object.keys(go).length > 0 && Qo({});
      for (const { canvasId: p, nodeId: g } of d.values())
        At(
          p,
          (b) => wd({
            canvas: b,
            assetCate: Xc(Cn, b.assetCateId),
            powers: Ee,
            sourceNodeId: g
          })
        );
    }
  }, [
    Y,
    Cn,
    go,
    tn,
    Ee,
    At
  ]);
  const rt = F(
    (d, p) => {
      rn(H.id, d, p) && v.current === H.id && $e(
        (g) => g?.id === d && !Yc(g, p) ? { ...g, ...p } : g
      );
    },
    [H.id, rn, $e]
  ), jr = F(
    (d, p, g) => {
      if (!wv(p, g))
        return;
      const b = Number(g.version_id || 0), w = `${d}:${p.id}:${b}`;
      if ($n.current.has(w))
        return;
      $n.current.add(w);
      const C = p.title.trim(), R = E.current[String(d)];
      op({
        projectId: r,
        nodeKey: p.id,
        versionId: b,
        prompt: hv(p, R)
      }).then((_) => {
        const O = _.title.trim();
        !O || O === C || _.versionId !== b || At(d, (q) => {
          const te = q.nodes.find(
            (K) => K.id === p.id
          );
          return !te || te.titleMode !== "auto" || te.title.trim() !== C || !iu(te) ? q : {
            ...q,
            nodes: q.nodes.map(
              (K) => K.id === p.id ? { ...K, title: O } : K
            )
          };
        });
      }).catch(() => {
        $n.current.delete(w);
      });
    },
    [r, At]
  ), Wn = F(
    async (d) => {
      d.canvasId && Sn(d.canvasId);
    },
    [Sn]
  ), Bs = F(
    (d, p, g) => {
      const b = {};
      _t((w) => {
        const C = w.nodes.map(
          (R) => R.id === d ? {
            ...R,
            composerDraft: rp(p)
          } : R
        );
        return b.canvas = { ...w, nodes: C }, b.canvas;
      }), g?.save === "immediate" && b.canvas && Mt(b.canvas).catch(() => {
      });
    },
    [Mt, _t]
  ), zs = F(
    (d) => {
      _t((p) => {
        const g = p.edges.filter((b) => b.id !== d);
        return g.length === p.edges.length ? p : { ...p, edges: g };
      });
    },
    [_t]
  ), or = Me(
    (d, p, g) => {
      if (La(d.power, d.kind, d.outputType) && !Km(
        as(d, d.resultOutput)?.document
      ))
        return;
      const b = !!(it && it.id !== d.id && _r(
        it.power,
        it.kind,
        it.outputType
      )), w = Bv(d);
      if (kt(null), w) {
        km(), b || (wn(null), ao(void 0), un(void 0)), bn(w);
        return;
      }
      if (ds(), bn(null), b) {
        kt(d);
        return;
      }
      ao(p), un(g), wn(d);
    }
  ), Us = (d) => {
    kt(null), !d && (bn(null), wn(null), ao(void 0), un(void 0));
  }, zi = F((d) => {
    $e(
      (p) => p?.id === d.id && p !== d ? d : p
    );
  }, [$e]), Ls = Me(
    async (d, p, g) => {
      const b = H.id, w = ye.nodes.find((K) => K.id === d), C = g ?? w?.asset, R = C?.version, _ = Nt(R?.content), O = _ ?? (w && Nt(ri(w)));
      if (w && O?.screenplay && !O.shots.length) {
        const K = b + ":" + d;
        if (Mr.current.has(K)) return;
        Mr.current.add(K);
        try {
          v.current === b && await Z(w);
        } catch (J) {
          o(ei(J, "剧本生成分镜失败"));
        } finally {
          Mr.current.delete(K);
        }
        return;
      }
      const q = R?.updated_at || R?.created_at;
      if (!_ || !C?.id || !R?.id || R.id !== C.version_id || !q) {
        const K = "未读取到已保存的分镜版本，请刷新后再确认";
        if (o(K), g) throw new Error(K);
        return;
      }
      if (Ii(_))
        return;
      const te = `${b}:${d}`;
      if (!io.current.has(te)) {
        io.current.add(te), o("");
        try {
          const K = Vp(_);
          if (jp(K.voice_mode)) {
            const se = await $i().catch(() => []), ie = new Set(
              se.map((Re) => Re.value).filter(Boolean)
            ), Se = /* @__PURE__ */ new Set();
            let Yn = !1;
            for (const Re of _.shots)
              for (const Rn of Re.speech)
                Rn.text.trim() && (Rn.kind === "narration" ? Yn = !0 : Rn.character_id && Se.add(Rn.character_id));
            if (Yn) {
              const Re = _.narrator_voice.trim();
              if (!Re || ie.size > 0 && !ie.has(Re))
                throw new Error(
                  "旁白尚未选择有效配音音色，请在画面设置中选择旁白音色后再确认"
                );
            }
            for (const Re of _.materials) {
              if (Re.type !== "character" || !Se.has(Re.id))
                continue;
              const Rn = Re.voice.trim();
              if (!Rn || ie.size > 0 && !ie.has(Rn))
                throw new Error(
                  `角色“${Re.name}”尚未选择有效配音音色，请在画面设置中改选具体配音音色后再确认`
                );
            }
          }
          const J = await dp({
            projectId: r,
            assetId: C.id,
            versionId: R.id,
            expectedUpdatedAt: q,
            productionPlan: K
          });
          if ($s(b, d, J), p?.(J), v.current === b) {
            const se = E.current[String(b)];
            !!(se && ni(se.nodes, () => !1).some(
              (Se) => Se.sourceNodeId === d
            )) ? Q(d) : vn({ canvasId: b, nodeId: d });
          }
        } catch (K) {
          const J = ei(K, "确认分镜失败");
          if (o(J), g)
            throw new Error(J);
        } finally {
          io.current.delete(te);
        }
      }
    }
  ), rr = F(
    (d, p) => {
      an((g) => {
        const b = H.nodes.find(
          (R) => R.id === d
        );
        if (!b)
          return g;
        const w = g[d] || {}, C = {
          ...b,
          ...w
        };
        return {
          ...g,
          [d]: {
            ...w,
            feedbackRequests: p(Ao(C))
          }
        };
      });
    },
    [H.nodes]
  ), bo = F((d) => {
    const p = new Set(d.filter(Boolean));
    if (p.size !== 0) {
      if (ft.current && p.has(ft.current.nodeId)) {
        const g = ft.current;
        ft.current = null, g.reject(new Error(Nl));
      }
      Lt(
        (g) => g && p.has(g.node.id) ? null : g
      ), an((g) => {
        const b = { ...g };
        let w = !1;
        for (const C of p) {
          const R = b[C] || {};
          b[C] = {
            ...R,
            feedbackRequests: []
          }, w = !0;
        }
        return w ? b : g;
      });
    }
  }, []), He = F((d) => {
    !d || !d.id || u((p) => p && {
      ...p,
      assets: dr(p.assets, [d])
    });
  }, []), Kr = F(
    (d, p) => {
      const g = ga(
        p,
        d.asset
      );
      He(g);
      const b = yr(d, g);
      d.id.startsWith("asset-detail-") || rt(d.id, b), $e(
        (w) => w?.id === d.id ? { ...w, ...b } : w
      );
    },
    [rt, He, $e]
  ), $s = F(
    (d, p, g) => {
      const b = E.current[String(d)]?.nodes.find((w) => w.id === p);
      b && (v.current === d ? Kr(b, g) : (He(g), rn(d, p, yr(b, g))));
    },
    [Kr, rn, He]
  ), Ui = F(
    (d) => {
      if (!Ue)
        return;
      const p = H.nodes.find(
        (w) => w.id === Ue.nodeId
      );
      if (!p)
        return;
      const g = Qr(d), b = yr(
        p,
        g
      );
      He(g), rt(p.id, b);
    },
    [
      H.nodes,
      Ue,
      rt,
      He
    ]
  ), qr = F(
    ({ node: d, prompt: p }) => {
      const g = Sc(d, p), b = Ca(
        Ao(d),
        g
      );
      return rr(
        d.id,
        (w) => Ca(w, g)
      ), In(!1), new Promise((w, C) => {
        ft.current = {
          nodeId: d.id,
          recordId: g.id,
          resolve: w,
          reject: C
        }, Lt({
          node: { ...d, feedbackRequests: b },
          recordId: g.id,
          prompt: p
        });
      });
    },
    [rr]
  ), Li = F(
    async (d) => {
      const p = ft.current;
      if (!(!p || lo)) {
        In(!0);
        try {
          await p.submit?.(d), rr(
            p.nodeId,
            (g) => ch(g, p.recordId, d)
          ), ft.current = null, Lt(null), p.resolve(d);
        } catch (g) {
          o(g instanceof Error ? g.message : "提交反馈失败");
        } finally {
          In(!1);
        }
      }
    },
    [rr, lo]
  ), m = F(() => {
    Lt(null);
  }, []), h = F(
    (d, p) => {
      if (ft.current?.nodeId === d.id && ft.current.recordId === p.id && p.status === "pending") {
        Lt({
          node: d,
          recordId: p.id,
          prompt: p.prompt
        });
        return;
      }
      if (p.status === "pending") {
        const g = yv(
          tt.current,
          d,
          p
        );
        if (g) {
          In(!1), ft.current = {
            nodeId: d.id,
            recordId: p.id,
            resolve: () => {
            },
            reject: () => {
            },
            submit: async (b) => {
              await Ql(
                r,
                g.run,
                g.pending,
                g.prompt,
                b
              ), window.setTimeout(() => fn.current?.(), 0);
            }
          }, Lt({
            node: d,
            recordId: p.id,
            prompt: g.prompt
          });
          return;
        }
      }
      Lt({
        node: d,
        recordId: p.id,
        prompt: {
          ...p.prompt,
          values: p.values || p.prompt.values || {}
        }
      });
    },
    [r]
  ), k = F(
    (d) => {
      const p = AbortSignal.any([
        Ct.current.signal,
        fo.current.signal
      ]), g = (w) => {
        Fn((C) => p.aborted || v.current !== d ? C : typeof w == "function" ? w(C) : w);
      }, b = {
        enqueue: (w, C) => Bn.enqueue(
          w,
          (R) => !p.aborted && v.current === d ? C(R) : R
        ),
        flush: Bn.flush
      };
      return {
        setRunningNode: g,
        getRunningNode: (w) => !p.aborted && v.current === d ? Ce.current[w] : void 0,
        runningNodeBatcher: b,
        consumerSignal: p,
        subscribeRun: (w, C) => {
          const R = Xo.current.subscribe(
            r,
            d,
            w,
            C
          ), _ = tt.current.find(
            (O) => O.canvas_id === d && O.request_id === w && Mn(O.status)
          );
          return _ && C(_), R;
        }
      };
    },
    [r, Bn]
  ), B = F(
    ({
      assetCate: d,
      startNode: p,
      canvas: g,
      nodes: b = g.nodes,
      ...w
    }) => {
      if (!a)
        throw new Error("创作空间尚未加载");
      const C = g.id;
      return {
        projectId: r,
        canvasId: C,
        assetCate: d,
        space: a,
        startNode: p,
        onCanvasRunChange: Kt,
        appliedResultKeys: en.current,
        ownsNodeResult: (R, _) => sa(
          tt.current,
          C,
          R,
          _
        ),
        ...w,
        nodes: b,
        edges: g.edges,
        viewport: g.viewport,
        canvasUpdatedAt: g.updatedAt,
        flushCanvasSave: Mt,
        onNodeResult: rt,
        onAssetCreated: He,
        ...k(C),
        requestFlowFeedback: qr,
        requestNodeTitle: (R, _) => jr(g.id, R, _)
      };
    },
    [
      r,
      Kt,
      Mt,
      jr,
      qr,
      k,
      a,
      rt,
      He
    ]
  ), T = F(
    async (d) => {
      if (!a || d?.consumerSignal?.aborted)
        return;
      const p = d?.canvasRun, g = p?.execution_scope === "storyboard_short_film" ? p.node_results?.find((b) => b.function_key === "produce_short_film")?.child_run_id : void 0;
      await on(
        r,
        a,
        E.current,
        "recovery",
        {
          canvasId: d?.canvasId || v.current,
          runIds: [Number(p?.run_id || 0), ...g ? [g] : []]
        }
      );
    },
    [on, r, a]
  ), z = F(
    async (d) => {
      if (!a || !ne)
        return;
      let p = null;
      try {
        bo(
          Uy(
            d.id,
            ye.nodes,
            ye.edges
          )
        ), p = B({
          assetCate: ne,
          startNode: d,
          canvas: {
            ...H,
            nodes: ye.nodes,
            edges: ye.edges,
            viewport: H.viewport
          }
        }), await oa(p), await Wn(p);
      } catch (g) {
        if (p?.consumerSignal?.aborted || ih(g) || Hi(g))
          return;
        const b = g instanceof Error ? g.message : "开始节点执行失败", w = p;
        if (w && !ct(
          w,
          w.canvasRun,
          d.id
        ))
          return;
        w?.setRunningNode?.(
          (C) => ct(
            w,
            w.canvasRun,
            d.id
          ) ? {
            ...C,
            [d.id]: {
              nodeId: d.id,
              title: d.title,
              startedAt: Date.now(),
              progress: 92,
              status: "error"
            }
          } : C
        ), o(b), w && rs(w, [d.id], 1400);
      } finally {
        qt(p?.canvasRun), await T(p);
      }
    },
    [
      ne,
      H,
      ye.edges,
      ye.nodes,
      bo,
      B,
      Wn,
      T,
      qt,
      a
    ]
  ), Q = F(
    async (d) => {
      if (!a || !ne)
        return;
      const p = E.current[String(H.id)] || H, g = p.nodes.find(
        (q) => q.id === d
      );
      if (!g) {
        o("分镜脚本节点不存在");
        return;
      }
      const b = (q) => Ft(q) && !pr(q, p.nodes), w = ni(
        p.nodes,
        b
      ).find((q) => q.sourceNodeId === d);
      if (!w) {
        o("当前分镜脚本尚未生成制作组");
        return;
      }
      const C = _l(
        w,
        p.nodes,
        p.edges,
        b
      );
      if (C.blockedReason) {
        o(C.blockedReason);
        return;
      }
      const R = fc(d), _ = B({
        assetCate: ne,
        startNode: g,
        executionScope: "storyboard_frame",
        patchStartNodeResult: !1,
        onCanvasRunChange: Kt,
        canvas: p
      });
      bo(C.pendingNodeIds), _.setRunningNode?.((q) => ({
        ...q,
        [R]: {
          nodeId: R,
          title: `${g.title || "分镜脚本"}制作区`,
          startedAt: Date.now(),
          progress: 0,
          status: "running"
        }
      }));
      let O = 650;
      try {
        await oa(_);
      } catch (q) {
        if (_.consumerSignal?.aborted || Hi(q))
          O = 0;
        else if (ct(_, _.canvasRun, R)) {
          O = 1400;
          const te = q instanceof Error ? q.message : "制作区执行失败";
          _.setRunningNode?.(
            (K) => ct(_, _.canvasRun, R) ? {
              ...K,
              [R]: {
                ...K[R] || {
                  nodeId: R,
                  title: `${g.title || "分镜脚本"}制作区`,
                  startedAt: Date.now(),
                  progress: 0
                },
                status: "error"
              }
            } : K
          ), o(te);
        }
      } finally {
        qt(_.canvasRun), (_.canvasRun?.node_results || []).some(
          (te) => te.node_key && Rr(te) === "success"
        ) && !_.consumerSignal?.aborted && (_t(
          (te) => Zi({
            canvas: te,
            sourceNodeIds: [d],
            assetCate: ne,
            powers: Ee
          })
        ), await Wn(_)), _.consumerSignal?.aborted || rs(_, [R], O), await T(_);
      }
    },
    [
      H,
      ne,
      bo,
      B,
      Wn,
      Ee,
      T,
      qt,
      Kt,
      a,
      _t
    ]
  );
  le(() => {
    if (!Ut || Ut.canvasId !== H.id || !ni(H.nodes, () => !1).some(
      (g) => g.sourceNodeId === Ut.nodeId
    ))
      return;
    const { nodeId: p } = Ut;
    vn(null), Q(p);
  }, [H.id, H.nodes, Ut, Q]);
  const Z = F(
    async (d, p) => {
      if (!a || !ne)
        return;
      const g = E.current[String(H.id)] || H, b = g.nodes.find((J) => J.id === d.id) || d, w = zw({
        ...b,
        composerDraft: {
          ...b.composerDraft || {},
          ...d.composerDraft || {}
        }
      });
      if (sp(w)) {
        const J = as(
          w,
          w.resultOutput
        );
        if (!J) throw new Error("请等待作品加载完成后再发送");
        if (au(J.document)) {
          or(w);
          return;
        }
        if (ve !== "create") throw new Error("当前作品只读，无法重新生成");
        const se = `${g.id}:${w.id}`;
        if (J.document.status === "running" || Pt(Ce.current[w.id]) || Tr.current.has(se))
          throw new Error("当前灵感正在生成，请等待完成后再发送");
        Tr.current.add(se);
        try {
          const ie = await mm({
            project_id: r,
            canvas_id: g.id,
            work_asset_id: J.work_asset_id,
            expected_work_version_id: J.work_version_id,
            expected_work_revision: J.work_revision,
            action: "generate_inspirations",
            instruction: w.composerDraft?.prompt || ""
          });
          rn(g.id, w.id, {
            resultOutput: { writing: ie },
            runError: ""
          });
        } finally {
          Tr.current.delete(se);
        }
        return;
      }
      const C = Fy(
        w.id,
        p?.targetNodeIds
      ), R = zy(
        g.nodes.map(
          (J) => J.id === w.id ? w : J
        ),
        C
      ), _ = new Map(
        R.map((J) => [J.id, J])
      ), O = C.map((J) => _.get(J)).filter((J) => !!J), q = (J) => {
        let se = J;
        for (const ie of C)
          !se[ie] || !ct(K, K.canvasRun, ie) || (se === J && (se = { ...J }), delete se[ie]);
        return se;
      }, te = of(
        d.id,
        R,
        g.edges
      ), K = B({
        assetCate: ne,
        startNode: w,
        singleNode: !0,
        targetNodeIds: p?.targetNodeIds,
        onCanvasRunChange: Kt,
        canvas: g,
        nodes: R,
        runInput: {
          _manual_input_context: te || void 0,
          _agent_turn_input: p?.agentInput,
          _storyboard_action: p?.storyboardAction,
          manual_node_id: d.id
        }
      });
      for (const J of O)
        rt(J.id, { runError: "" });
      K.setRunningNode?.((J) => {
        const se = { ...J };
        for (const ie of O) {
          const Se = J[ie.id];
          se[ie.id] = {
            ...Se || {},
            ...Wa(Se),
            nodeId: ie.id,
            title: ie.title,
            startedAt: Se?.startedAt || Date.now(),
            progress: Math.max(Se?.progress || 0, 8),
            status: "running",
            ...ie.id === w.id && p?.agentInput ? { agent: jm() } : {}
          };
        }
        return se;
      });
      try {
        await oa(K), await Wn(K);
      } catch (J) {
        if (K.consumerSignal?.aborted || !ct(K, K.canvasRun, w.id))
          return;
        if (Hi(J)) {
          rt(w.id, { runError: "" }), K.setRunningNode?.(q);
          return;
        }
        throw rt(w.id, {
          runError: J instanceof Error ? J.message : "节点运行失败"
        }), K.setRunningNode?.(
          (se) => ct(K, K.canvasRun, w.id) ? {
            ...se,
            [w.id]: {
              ...se[w.id] || {
                nodeId: w.id,
                title: w.title,
                startedAt: Date.now()
              },
              progress: 92,
              status: "error"
            }
          } : se
        ), rs(K, C, 1400), J;
      } finally {
        qt(K.canvasRun), await T(K);
      }
    },
    [
      ne,
      H,
      B,
      Wn,
      r,
      T,
      qt,
      Kt,
      a,
      or,
      rn,
      rt,
      ve
    ]
  ), A = Me(async (d, p, g) => {
    if (!a || !ne || ve !== "create")
      throw new Error("当前故事只读，无法生成");
    const b = `${d}:${p}`;
    if (yo.current.has(b))
      throw new Error("此故事的生成任务已提交，请等待完成");
    yo.current.add(b);
    try {
      const w = await c.loadCatalog(
        r,
        Number(a.release?.id || a.project.release_id || 0),
        () => su(r)
      );
      if (v.current !== d)
        throw new Error("画布已切换，请在原故事所在画布继续");
      const C = {
        canvas: E.current[String(d)],
        storyNodeId: p,
        assetCate: ne,
        powers: w.powers,
        updateCanvas: (R) => At(d, () => R),
        runNode: async (R) => {
          if (v.current !== d)
            throw new Error("画布已切换；已生成内容保留，其余章节可稍后继续");
          await Z(R);
        },
        openNode: or,
        isRunning: (R) => Pt(Ce.current[R])
      };
      g.kind === "setting" ? await Ry({ ...C, ...g.choice }) : await ky({ ...C, settingId: g.settingId, unitIds: g.unitIds });
    } finally {
      yo.current.delete(b);
    }
  }), oe = Me(async (d) => {
    Rt({ canvasId: H.id, storyNodeId: d, kind: "setting" });
  }), xe = Me(async (d, p) => {
    Rt({ canvasId: H.id, storyNodeId: d, kind: "storyboard", chapterIds: p });
  }), _e = F(
    async (d) => {
      if (!ne)
        throw new Error("当前分类不存在");
      const p = k(H.id);
      let g;
      const b = (C) => {
        const R = g;
        g = {
          nodeId: d.id,
          title: d.title,
          startedAt: R?.startedAt || Date.now(),
          progress: C === "success" ? 100 : C === "error" ? 92 : 0,
          status: C
        };
        const _ = g;
        p.setRunningNode(
          (O) => R && O[d.id] !== R ? O : { ...O, [d.id]: _ }
        ), (C === "success" || C === "error") && window.setTimeout(
          () => p.setRunningNode(
            (O) => O[d.id] === _ ? Tu(O, d.id) : O
          ),
          C === "success" ? 650 : 1200
        );
      }, w = !Mi(d);
      w && b("running");
      try {
        const C = await cb({
          node: d,
          projectId: r,
          canvasId: H.id,
          assetCate: ne,
          inputContext: d.inputContext || null,
          onNodeResult: rt,
          onAssetCreated: He,
          onRunStartNode: z,
          onOpenImportPicker: pt
        });
        return w && b("success"), C;
      } catch (C) {
        throw w && b("error"), C;
      }
    },
    [
      H.id,
      ne,
      k,
      pt,
      r,
      z,
      rt,
      He
    ]
  );
  le(() => {
    a && jn(wt, H, a);
  }, [H, jn, wt, a]);
  function he(d) {
    return D.current != null ? !1 : (D.current = d, M(d), !0);
  }
  function Te() {
    D.current = null, M(null);
  }
  async function at() {
    const d = E.current[String(v.current)] || H;
    if (!d.id)
      return !0;
    try {
      return await Mt(d), !0;
    } catch {
      return !1;
    }
  }
  function Wt() {
    P([]), an({}), Fn({}), xt(null), Qe(null), On(null), wn(null), kt(null), vn(null), bn(null), ao(void 0), Go(!1), Tt(""), Ve.current = null, Nn(null), Un(!1), Vt.current = null, jt.current = [0], ot([]), ke(1), Jo(!1), qe(!1), co("");
  }
  async function st(d) {
    if (d === v.current) return !0;
    if (D.current != null)
      return !1;
    const p = a?.canvasList.find((g) => g.id === d);
    if (!p)
      return o("目标画布不存在"), !1;
    if (!he(p.assetCateId)) return !1;
    try {
      if (!await at()) return !1;
      const g = String(d);
      if (!Object.prototype.hasOwnProperty.call(E.current, g))
        try {
          const w = await Hr({
            projectId: r,
            canvasId: d
          }), C = gr(
            cr(w.canvas, Ee),
            w.assets
          );
          u(
            (_) => _ && {
              ..._,
              assets: dr(_.assets, w.assets),
              canvasList: w.canvasList.length > 0 ? w.canvasList : _.canvasList
            }
          );
          const R = {
            ...E.current,
            [g]: C
          };
          E.current = R, re(R), nn(C);
        } catch (w) {
          return o(w instanceof Error ? w.message : "加载画布失败"), !1;
        }
      if (v.current = d, y(d), S.current = p.assetCateId, N(p.assetCateId), lr(d), Wt(), !a)
        return !0;
      const b = E.current[g] || Jc(p.assetCateId, d, p.name);
      return jn(wt, b, a), on(
        r,
        a,
        E.current,
        "recovery",
        { canvasId: d }
      ), !0;
    } finally {
      Te();
    }
  }
  async function mt(d) {
    const p = (a?.canvasList || []).filter((g) => g.assetCateId === d).sort((g, b) => g.sort - b.sort || g.id - b.id)[0];
    if (p) return st(p.id);
    if (!a || D.current != null || !he(d)) return !1;
    try {
      if (!await at()) return !1;
      const g = await Hr({
        projectId: r,
        canvasId: 0,
        assetCateId: d
      }), b = gr(
        cr(g.canvas, Ee),
        g.assets
      ), w = b.id, C = {
        ...E.current,
        [String(w)]: b
      };
      return E.current = C, re(C), nn(b), u(
        (R) => R && {
          ...R,
          assets: dr(R.assets, g.assets),
          canvasList: g.canvasList.length > 0 ? g.canvasList : R.canvasList
        }
      ), v.current = w, y(w), S.current = d, N(d), lr(w), Wt(), on(r, a, C, "recovery", {
        canvasId: w
      }), !0;
    } catch (g) {
      return o(
        g instanceof Error ? g.message : "加载输出类型失败"
      ), !1;
    } finally {
      Te();
    }
  }
  async function Hn(d) {
    if (ne) {
      if (!he(ne.id))
        throw new Error("正在切换画布，请稍后重试");
      try {
        if (!await at())
          throw new Error("当前画布保存失败，未创建新画布");
        const p = await mp({
          projectId: r,
          assetCateId: ne.id,
          name: d
        }), g = p.canvas;
        if (!g?.id) throw new Error("新画布数据为空");
        const b = cr(g, Ee), w = {
          ...E.current,
          [String(g.id)]: b
        };
        E.current = w, re(w), nn(b), u(
          (C) => C && {
            ...C,
            canvasList: p.canvasList,
            initialCanvasId: g.id,
            initialAssetCateId: g.assetCateId
          }
        ), v.current = g.id, y(g.id), S.current = g.assetCateId, N(g.assetCateId), lr(g.id), Wt(), No();
      } catch (p) {
        throw o(p instanceof Error ? p.message : "创建画布失败"), p;
      } finally {
        Te();
      }
    }
  }
  async function Vs(d, p) {
    try {
      const g = await pp({ projectId: r, canvasId: d, name: p });
      u(
        (b) => b && { ...b, canvasList: g.canvasList }
      ), re((b) => {
        const w = b[String(d)];
        if (!w) return b;
        const C = {
          ...b,
          [String(d)]: { ...w, name: p }
        };
        return E.current = C, C;
      }), No();
    } catch (g) {
      throw o(g instanceof Error ? g.message : "重命名画布失败"), g;
    }
  }
  async function js(d) {
    if (ne)
      try {
        const p = await fp({
          projectId: r,
          assetCateId: ne.id,
          canvasIds: d
        });
        u(
          (g) => g && { ...g, canvasList: p.canvasList }
        );
      } catch (p) {
        throw o(
          p instanceof Error ? p.message : "调整画布顺序失败"
        ), p;
      }
  }
  async function Gr(d) {
    if (!he(S.current))
      throw new Error("正在切换画布，请稍后重试");
    try {
      const p = d === v.current, g = E.current[String(d)];
      g && await Mt(g);
      const b = await lp({ projectId: r, canvasId: d });
      if (zr(d), u(
        (w) => w && { ...w, canvasList: b.canvasList }
      ), E.current[String(d)]) {
        const w = { ...E.current };
        delete w[String(d)], E.current = w, re(w);
      }
      if (p && b.activeCanvasId) {
        const w = b.canvasList.find(
          (R) => R.id === b.activeCanvasId
        );
        let C = E.current[String(b.activeCanvasId)];
        if (!C) {
          const R = await Hr({
            projectId: r,
            canvasId: b.activeCanvasId
          });
          C = gr(
            cr(R.canvas, Ee),
            R.assets
          );
          const _ = {
            ...E.current,
            [String(C.id)]: C
          };
          E.current = _, re(_), u(
            (O) => O && {
              ...O,
              assets: dr(O.assets, R.assets),
              canvasList: b.canvasList
            }
          );
        }
        nn(C), v.current = C.id, y(C.id), S.current = w?.assetCateId || C.assetCateId, N(w?.assetCateId || C.assetCateId), lr(C.id), Wt(), a && on(
          r,
          a,
          E.current,
          "recovery",
          { canvasId: C.id }
        );
      }
      Vr(S.current), No();
    } catch (p) {
      throw o(p instanceof Error ? p.message : "删除画布失败"), p;
    } finally {
      Te();
    }
  }
  async function sr(d) {
    if (!he(S.current))
      throw new Error("正在切换画布，请稍后重试");
    try {
      if (!await at())
        throw new Error("当前画布保存失败，未恢复画布");
      const p = await up({ projectId: r, canvasId: d });
      if (!p.canvas?.id)
        throw new Error("恢复后的画布数据为空");
      let g = p.canvas, b = [], w = p.canvasList, C = "";
      try {
        const O = await Hr({
          projectId: r,
          canvasId: p.canvas.id
        });
        g = O.canvas, b = O.assets, O.canvasList.length > 0 && (w = O.canvasList);
      } catch (O) {
        C = O instanceof Error ? `画布已恢复，但资产加载失败：${O.message}` : "画布已恢复，但资产加载失败，请刷新页面";
      }
      const R = gr(
        cr(g, Ee),
        b
      ), _ = {
        ...E.current,
        [String(R.id)]: R
      };
      E.current = _, re(_), nn(R), u(
        (O) => O && {
          ...O,
          assets: dr(O.assets, b),
          canvasList: w,
          initialCanvasId: R.id,
          initialAssetCateId: R.assetCateId
        }
      ), v.current = R.id, y(R.id), S.current = R.assetCateId, N(R.assetCateId), lr(R.id), L(
        (O) => O.filter((q) => q.id !== R.id)
      ), j(!1), Wt(), No(), a && on(r, a, _, "recovery", {
        canvasId: R.id
      }), C && o(C);
    } catch (p) {
      throw o(p instanceof Error ? p.message : "恢复画布失败"), p;
    } finally {
      Te();
    }
  }
  function No() {
    const d = Number(a?.project.team_id || 0);
    zg(d > 0 ? { teamID: d } : void 0);
  }
  function _n(d) {
    xt((p) => ({
      nodeId: d,
      nonce: (p?.nonce || 0) + 1
    }));
  }
  const Ks = F((d) => {
    xt((p) => !p || p.nodeId !== d.nodeId || p.nonce !== d.nonce ? p : null);
  }, []);
  async function qs(d, p, g, b, w = {}) {
    const C = Ct.current?.signal, R = JSON.stringify([
      d,
      w.canvasId || 0,
      b,
      b === "active" ? [] : [...new Set(w.runIds || [])].sort((O, q) => O - q)
    ]), _ = Er.current;
    if (!(C?.aborted || _.has(R))) {
      _.add(R);
      try {
        const O = w.canvasId ? g[String(w.canvasId)] : void 0, q = O ? tt.current.filter(
          (Re) => Zs(Re, O)
        ) : tt.current, te = b === "active" ? ov(q) : [], K = [...new Set(
          (w.runIds?.length ? w.runIds : [
            ...te,
            ...q.filter((Re) => Re.detailsPending)
          ].map((Re) => Number(Re.run_id || 0))).filter((Re) => Re > 0)
        )];
        if (b === "active" && K.length === 0) return;
        const J = {
          projectId: d,
          scope: b,
          canvasId: w.canvasId,
          runIds: K,
          summaryOnly: !0
        };
        let se;
        if (b === "recovery" && K.length === 0) {
          const Re = await Qc({ ...J, limit: 50 }), Rn = await Gi(
            { ...J, scope: "active" },
            C
          );
          se = ra(
            Xr(Re.items),
            Xr(Rn)
          );
        } else
          se = Xr(
            await Gi(J, C)
          );
        const ie = av(
          se,
          q,
          b === "recovery" ? g : void 0
        );
        if (ie.length === 0 || C?.aborted) return;
        const Se = new Set(ie);
        Jn(
          d,
          se.filter((Re) => Se.has(Number(Re.run_id || 0))).map((Re) => ({ ...Re, detailsPending: !0 })),
          g,
          p
        );
        const Yn = Xr(
          await Gi(
            { ...J, runIds: ie, summaryOnly: !1 },
            C
          )
        );
        if (C?.aborted) return;
        Jn(
          d,
          Yn,
          g,
          p
        );
      } catch {
      } finally {
        _.delete(R);
      }
    }
  }
  function Jn(d, p, g, b) {
    const w = ra(
      tt.current,
      p
    );
    tt.current = w, Qt(w);
    const C = new Map(w.map((_) => [bt(_), _])), R = p.map((_) => C.get(bt(_))).filter((_) => !!_);
    for (const _ of Object.values(g))
      jn(R, _, b);
    for (const _ of R) {
      const O = po.current.get(
        `${d}:${String(_.request_id || "")}`
      );
      if (O) {
        for (const q of ss(_))
          O.finishedNodeIds.add(q);
        Mn(_.status) && O.controller.abort();
      }
      Xo.current.publish(d, _);
    }
  }
  async function Le(d, p = 0) {
    const g = v.current, b = Ct.current?.signal;
    if (Vt.current || b?.aborted) return;
    const w = {}, C = () => !b?.aborted && v.current === g && Vt.current === w, R = jt.current[p] || 0;
    Vt.current = w, qe(!0), co("");
    try {
      const _ = await Qc({
        projectId: d,
        canvasId: g,
        scope: "history",
        beforeId: R,
        limit: 20
      });
      if (!C()) return;
      ot(
        Xr(_.items)
      ), ke(p + 1), Jo(_.hasMore);
      const O = jt.current.slice(0, p + 1);
      _.hasMore && _.beforeId > 0 && (O[p + 1] = _.beforeId), jt.current = O;
    } catch (_) {
      if (!C()) return;
      co(
        _ instanceof Error ? _.message : "读取画布运行记录失败"
      );
    } finally {
      C() && (Vt.current = null, qe(!1));
    }
  }
  const ir = ce(
    () => Yl(
      wt.filter(
        (d) => Zs(d, H)
      )
    ),
    [H, wt]
  ), Pc = ir.length > 0, Ec = Pc || wt.some(
    (d) => d.detailsPending && Zs(d, H)
  ), yf = Pc || hw(ht);
  async function Oc(d) {
    const p = !d, g = v.current, b = E.current[String(g)], w = k(g).consumerSignal, C = () => !w.aborted && v.current === g;
    if (p && (vt || ae.size > 0) || !p && d?.some(
      (_) => ae.has(bt(_))
    ))
      return;
    let R = [];
    p && Ts(!0);
    try {
      let _ = d || [], O = 0, q = _.length;
      if (p) {
        const J = await Np(r, g);
        _ = J.items.map(Fo), O = J.failedCount, q = J.count;
      } else
        _ = rv(_);
      if (q === 0)
        return;
      p || (R = _.map(bt), Yo((se) => {
        const ie = new Set(se);
        for (const Se of R)
          ie.add(Se);
        return ie;
      }), _ = (await Promise.allSettled(
        _.map(
          (se) => Ip({
            projectId: r,
            runId: Number(se.run_id || 0),
            requestId: String(se.request_id || "")
          })
        )
      )).flatMap((se, ie) => {
        if (se.status === "rejected")
          return O += 1, [];
        const Se = Fo(se.value);
        return [
          {
            ..._[ie],
            status: Se.status,
            error: Se.error
          }
        ];
      }));
      const te = sv(_), K = _.filter((J) => J.status === "canceled");
      if (te.size > 0) {
        const J = (/* @__PURE__ */ new Date()).toISOString(), se = (Se) => Se.map((Yn) => {
          const Re = iv(te, Yn);
          return Re ? { ...Yn, status: Re, updated_at: J } : Yn;
        }), ie = se(tt.current);
        tt.current = ie, Qt(ie), C() && ot(se);
      }
      if (b && a)
        for (const J of K)
          Bc(
            { ...J, canvas_id: g },
            b,
            a,
            []
          );
      O > 0 && C() && o(
        O === q ? "停止运行失败，请稍后重试" : `${O} 个运行停止失败，请稍后重试`
      ), Ho && C() && Le(
        r,
        Math.max(0, Ln - 1)
      ), window.setTimeout(() => {
        C() && fn.current?.();
      }, 0);
    } catch (_) {
      C() && o(
        _ instanceof Error ? _.message : "停止画布运行失败"
      );
    } finally {
      R.length > 0 && Yo((_) => {
        const O = new Set(_);
        for (const q of R)
          O.delete(q);
        return O;
      }), p && Ts(!1);
    }
  }
  function hf() {
    Ur({
      title: "停止当前画布的所有运行？",
      description: "只停止当前画布。停止后不会再提交后续任务，正在生成的内容会尝试取消；其他画布和已经完成或计费的任务不受影响。",
      confirmText: "停止全部",
      tone: "danger",
      onConfirm: () => Oc()
    });
  }
  function Fc(d) {
    Ur({
      title: "停止这次运行？",
      description: "停止后不会再提交这次运行的后续任务，正在生成的内容会尝试取消。",
      confirmText: "停止运行",
      tone: "danger",
      onConfirm: () => Oc([d])
    });
  }
  fn.current = a ? () => on(
    r,
    a,
    E.current,
    "active",
    { canvasId: v.current }
  ) : null, le(() => {
    if (!a || !Ec)
      return;
    let d = !1, p = !1, g;
    const b = async () => {
      if (!(d || p)) {
        window.clearTimeout(g), p = !0;
        try {
          await fn.current?.();
        } finally {
          p = !1, d || (g = window.setTimeout(
            b,
            document.hidden ? 15e3 : _a
          ));
        }
      }
    }, w = () => {
      document.hidden || b();
    };
    return b(), window.addEventListener("online", w), window.addEventListener("focus", w), document.addEventListener("visibilitychange", w), () => {
      d = !0, window.clearTimeout(g), window.removeEventListener("online", w), window.removeEventListener("focus", w), document.removeEventListener("visibilitychange", w);
    };
  }, [l, Ec, r, a]), le(() => {
    const d = po.current, p = Zo.current, g = [];
    if (a)
      for (const w of ir) {
        const C = w.run, R = String(C.request_id || "").trim();
        !R || Or.has(R) || g.push({
          key: `${r}:${R}`,
          canvasId: Number(C.canvas_id || v.current),
          requestId: R,
          run: C,
          managedNodeIds: w.managedNodeIds
        });
      }
    const b = new Set(g.map((w) => w.key));
    for (const [w, C] of d)
      b.has(w) || (C.controller.abort(), d.delete(w), p.delete(w));
    for (const w of g) {
      const C = d.get(w.key);
      if (C) {
        C.managedNodeIds = w.managedNodeIds;
        for (const te of ss(w.run))
          C.finishedNodeIds.add(te);
        continue;
      }
      const R = new AbortController(), _ = {
        controller: R,
        managedNodeIds: w.managedNodeIds,
        finishedNodeIds: ss(w.run)
      };
      d.set(w.key, _);
      const O = {
        ...k(w.canvasId),
        canUpdateNode: (te) => !R.signal.aborted && _.managedNodeIds.has(te) && !_.finishedNodeIds.has(te) && sa(
          tt.current,
          w.canvasId,
          w.run,
          te
        )
      };
      (async () => {
        for (; !R.signal.aborted; ) {
          try {
            await xu({
              projectId: r,
              requestId: w.requestId,
              lastId: p.get(w.key) || "0-0",
              signal: R.signal,
              onFrame: (te) => {
                if (R.signal.aborted || v.current !== w.canvasId) return;
                te.stream_id && p.set(w.key, te.stream_id), os(O, _.managedNodeIds, !1);
                const K = Jw(
                  O,
                  te,
                  _.managedNodeIds,
                  _.finishedNodeIds
                );
                K && (w.run = Cc(w.run, K), Jn(
                  r,
                  [w.run],
                  E.current,
                  a
                ));
              }
            });
            return;
          } catch {
            if (R.signal.aborted) return;
          }
          os(O, _.managedNodeIds, !0), await ql(_a, R.signal);
        }
      })().catch(() => {
      });
    }
  }, [
    Or,
    r,
    ir,
    k,
    a
  ]), le(
    () => () => {
      for (const d of po.current.values())
        d.controller.abort();
      po.current.clear(), Zo.current.clear();
    },
    []
  );
  function wf(d, p, g) {
    const b = d.filter(
      (_) => Zs(_, p)
    );
    if (b.length === 0)
      return;
    const w = new Map(p.nodes.map((_) => [_.id, _])), C = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
    for (const _ of b) {
      const O = new Set(
        Eo(_).filter((K) => R.has(K) ? !1 : (R.add(K), !0))
      );
      if (O.size === 0)
        continue;
      const te = xa(
        _,
        p
      ) ? [] : (_.node_results || []).filter((K) => {
        const J = K.node_key;
        return !J || !O.has(J) || C.has(J) || Ta(w.get(J), _, K) ? !1 : (C.add(J), !0);
      });
      Bc(
        _,
        p,
        g,
        te,
        O
      );
    }
  }
  function Bc(d, p, g, b = d.node_results || [], w) {
    const C = uv(d, p.nodes);
    if (!C)
      return;
    const R = ji(g, p.assetCateId);
    if (!R)
      return;
    const _ = {
      projectId: r,
      canvasId: p.id,
      assetCate: R,
      space: g,
      startNode: C,
      nodes: p.nodes,
      edges: p.edges,
      viewport: p.viewport,
      onNodeResult: (O, q) => rn(p.id, O, q),
      onAssetCreated: He,
      ...k(p.id),
      consumerSignal: Ct.current?.signal,
      requestFlowFeedback: qr,
      requestNodeTitle: (O, q) => jr(p.id, O, q),
      canvasRun: d,
      appliedResultKeys: en.current,
      ownsNodeResult: (O, q) => sa(
        tt.current,
        p.id,
        O,
        q
      )
    };
    ef(_, b), Hl(_, d.node_results || []), vf(_, d, C), is(_, d, w), _c(_, d, w);
  }
  function vf(d, p, g) {
    p.single_node || String(p.status || "").trim().toLowerCase() !== "success" || !Nt(g.resultOutput) || At(
      d.canvasId,
      (b) => Zi({
        canvas: b,
        sourceNodeIds: [g.id],
        assetCate: d.assetCate,
        powers: Ee
      })
    );
  }
  function ar(d, p, g) {
    if (!ne)
      return null;
    const b = yn(
      d,
      ne,
      H.nodes.length,
      p,
      g
    ), w = a ? ji(a, Da(b) || ne.id) : ne;
    d === "asset" && (b.cardinality = w.cardinality);
    const C = d === "asset" && g?.replaceSingleAssetNode ? Da(b) || Number(w.id || 0) : 0, R = C ? Hd(
      H.nodes,
      H.edges,
      C,
      g?.connectFromNodeId
    ) : null, _ = R ? Jd(
      H.nodes,
      H.edges,
      C,
      g?.connectFromNodeId,
      R.id
    ) : /* @__PURE__ */ new Set(), O = R?.id || b.id;
    if (_t((q) => {
      let te = q.edges;
      const K = C ? Hd(
        q.nodes,
        q.edges,
        C,
        g?.connectFromNodeId
      ) : null;
      if (K) {
        const se = Jd(
          q.nodes,
          q.edges,
          C,
          g?.connectFromNodeId,
          K.id
        );
        te = q.edges.filter(
          (Se) => !se.has(Se.from) && !se.has(Se.to)
        ), g?.connectFromNodeId ? te = Zn(
          te,
          g.connectFromNodeId || "",
          K.id,
          q.nodes
        ) : g?.connectToNodeId && (te = Zn(
          te,
          K.id,
          g.connectToNodeId || "",
          q.nodes
        ));
        const ie = q.nodes.filter((Se) => !se.has(Se.id)).map(
          (Se) => Se.id === K.id ? ca(Se, b) : Se
        );
        return {
          ...q,
          nodes: ie,
          edges: Dt(ie, te)
        };
      }
      g?.connectFromNodeId ? te = Zn(
        te,
        g.connectFromNodeId || "",
        b.id,
        [...q.nodes, b]
      ) : g?.connectToNodeId && (te = Zn(te, b.id, g.connectToNodeId || "", [...q.nodes, b]));
      const J = ai(
        [...q.nodes, b],
        b.id,
        { x: b.x, y: b.y }
      );
      return {
        ...q,
        nodes: J,
        edges: Dt(J, te)
      };
    }), R) {
      const q = ca(R, b);
      an((te) => {
        const K = { ...te };
        for (const J of _)
          delete K[J];
        return K[R.id] = {
          ...K[R.id] || {},
          ...Dv(q)
        }, K;
      });
    }
    return g?.selectCreated !== !1 && (P([O]), _n(O)), pe("create"), Qe(null), R ? ca(R, b) : b;
  }
  function bf(d, p) {
    if (!ne)
      return;
    if (Md(H.nodes).has(d.id)) {
      o("脚本托管节点不能复制，请在分镜脚本中修改结构");
      return;
    }
    const g = kv(
      d,
      ne.id,
      H.nodes.length,
      p
    );
    _t((b) => {
      const w = ai(
        [...b.nodes, g],
        g.id,
        { x: g.x, y: g.y }
      );
      return {
        ...b,
        nodes: w,
        edges: Dt(w, b.edges)
      };
    }), an((b) => {
      const w = b[d.id];
      return w ? { ...b, [g.id]: w } : b;
    }), P([g.id]), _n(g.id), Qe(null);
  }
  function Nf(d, p = {}) {
    const g = $l(
      H.nodes,
      d
    );
    if (g.size === 0)
      return;
    const b = Md(H.nodes);
    if (!p.allowStoryboardFrame && [...g].some((w) => b.has(w))) {
      o(
        "脚本托管节点不能单独删除，请编辑分镜脚本或删除整个制作区"
      );
      return;
    }
    _t((w) => {
      const C = om(
        w.nodes,
        g
      ).filter((R) => !g.has(R.id));
      return Si({
        canvas: { ...w, nodes: C, edges: Dt(C, w.edges) },
        assetCate: ne,
        powers: Ee
      });
    }), an(
      (w) => Ld(w, g)
    ), Fn((w) => Ld(w, g)), P([]), xt(
      (w) => w && g.has(w.nodeId) ? null : w
    ), wn(
      (w) => w && g.has(w.id) ? null : w
    ), kt(
      (w) => w && (g.has(w.id) || it && g.has(it.id)) ? null : w
    ), bn(
      (w) => w && g.has(w.nodeId) ? null : w
    ), Tt(
      (w) => g.has(w) ? "" : w
    ), Ve.current && g.has(Ve.current.id) && (Ve.current = null);
  }
  function zc(d, p) {
    ar("asset", p, { asset: d });
  }
  function If(d, p, g) {
    if (!d)
      return;
    const b = H.nodes.find((C) => C.id === d) || (g?.id === d ? g : Ve.current?.id === d ? Ve.current : null);
    if (!b)
      return;
    const w = yi(p.version?.content) || Bt(p.version?.content);
    rt(
      d,
      eo(
        {
          ...b,
          kind: p.kind || ne.kind,
          assetCateId: Number(p.asset_cate_id || ne.id || 0)
        },
        {
          output: w,
          asset: p
        },
        "引用资产"
      )
    ), Sf(d, w);
  }
  async function Sf(d, p) {
    if (!d)
      return;
    const g = H.edges.filter((b) => b.from === d).map((b) => H.nodes.find((w) => w.id === b.to)).filter(
      (b) => !!b && sn(b, "display")
    );
    if (g.length !== 0)
      for (const b of g)
        rt(
          b.id,
          eo(b, { output: p }, "展示引用结果")
        );
  }
  async function Uc(d, p = ln, g = Ve.current) {
    if (!p) {
      zc(d);
      return;
    }
    const b = H.nodes.find((C) => C.id === p) || (g?.id === p ? g : Ve.current?.id === p ? Ve.current : null);
    if (!b) {
      zc(d), Tt(""), Ve.current = null;
      return;
    }
    _u(H.nodes, b.storyboardItem?.sourceNodeId || "") && (await Mt(H), d = await Sp({
      projectId: r,
      canvasId: H.id,
      nodeId: p,
      assetId: d.id,
      versionId: Number(d.version_id),
      requestId: crypto.randomUUID()
    }), He(d)), If(p, d, g), Lc();
  }
  async function Cf(d, p = ln, g = Ve.current) {
    if (!Hs(d)) {
      o("该素材没有可用内容，无法引用");
      return;
    }
    const b = Number(ne?.id || 0), w = p || `new-${Date.now()}`;
    try {
      if (d.libraryType !== "material") {
        await Uc(Qr(d), p, g);
        return;
      }
      const C = await ed({
        projectId: r,
        canvasId: H.id,
        assetCateId: b,
        name: d.name || "素材库资产",
        kind: d.kind,
        content: d.version?.content,
        nodeKey: p,
        requestId: `official-material:${d.id}:${w}`
      }), R = Qr(C);
      He(R), await Uc(R, p, g);
    } catch (C) {
      o(
        C instanceof Error ? C.message : "引用素材库资产失败"
      );
    }
  }
  function Lc() {
    Go(!1), Tt(""), Ve.current = null;
  }
  function _f(d, p) {
    id(), Nn({ nodeId: d, frameIndex: p }), Qe(null), pe("create");
  }
  async function Rf(d) {
    const p = Zt;
    if (!p || St.current)
      return;
    const g = ye.nodes.find((_) => _.id === p.nodeId);
    if (!g) {
      o("宫格节点不存在");
      return;
    }
    const b = d.filter(
      (_) => _.kind === "image" && Hs(_)
    ), w = Number.isInteger(p.frameIndex);
    if (w && b.length === 0) {
      o("请选择一张图片");
      return;
    }
    if (!w && b.length === 0) {
      o("请至少选择一张图片");
      return;
    }
    if (!w && b.length > ko) {
      o(`一次最多导入 ${ko} 张图片`);
      return;
    }
    const C = Va([
      g.asset?.version?.content,
      g.resultOutput
    ]), R = w ? Bw(
      C,
      Number(p.frameIndex),
      b[0],
      g.title
    ) : Vl(
      b,
      C,
      g.title
    );
    if (!R) {
      o("当前宫格内容不可编辑");
      return;
    }
    St.current = !0;
    try {
      const _ = Number(g.asset?.id || 0), O = Number(
        g.asset?.version?.id || g.asset?.version_id || 0
      ), q = _ > 0 && O > 0 ? await qi({
        projectId: r,
        assetId: _,
        versionId: O,
        content: R
      }) : await ed({
        projectId: r,
        canvasId: H.id,
        assetCateId: Number(g.assetCateId || ne?.id || 0),
        name: R.title || g.title || "宫格图片",
        kind: "collection",
        content: R,
        nodeKey: g.id,
        requestId: `storyboard-grid-import:${g.id}:${Date.now()}`
      }), te = ga(
        q,
        g.asset
      );
      He(te), rt(
        g.id,
        yr(g, te)
      );
    } catch (_) {
      o(
        _ instanceof Error ? _.message : "导入宫格图片失败"
      );
    } finally {
      St.current = !1;
    }
  }
  function kf(d, p) {
    ar("power", p, { power: d });
  }
  function xf(d = "") {
    pt(d);
  }
  async function Gs(d, p) {
    const { uploadSpaceFiles: g } = await import("./space-upload-DC6G8tEj.js").then((C) => C.c), b = await g({
      projectID: r,
      canvasID: H.id,
      teamID: Number(a?.project.team_id || 0),
      files: d,
      onProgress: p?.onProgress
    }), w = [];
    for (const C of b) {
      const R = Qr(C.asset);
      R.id && He(R);
      const _ = Bg(C.asset);
      _.id && w.push(_);
    }
    return w;
  }
  function Tf(d, p) {
    ar("agent", p, { role: d });
  }
  function Mf(d, p) {
    ar("flow", p, { flow: d });
  }
  function Af(d) {
    ar("group", d);
  }
  async function Df(d, p) {
    const g = v.current, w = E.current[String(g)].nodes.find((_) => _.id === d), C = Bo(w);
    if (!C) throw new Error("请先生成设定");
    const R = await qi({ projectId: r, assetId: Number(w.resultRef?.asset_id || w.asset?.id), versionId: Number(w.resultRef?.version_id || w.asset?.version_id), requestId: crypto.randomUUID(), saveMode: "create_version", content: { ...C, materials: p } });
    He(R), rn(g, d, { asset: R, resultRef: { asset_id: R.id, version_id: R.version_id }, resultOutput: R.version?.content }), await Mt(E.current[String(g)]);
  }
  async function Pf(d, p) {
    const g = v.current, w = E.current[String(g)].nodes.find((_) => _.id === d), C = Bo(w);
    if (!C) throw new Error("请先生成设定");
    const R = await qi({
      projectId: r,
      assetId: Number(w.resultRef?.asset_id || w.asset?.id),
      versionId: Number(w.resultRef?.version_id || w.asset?.version_id),
      requestId: crypto.randomUUID(),
      saveMode: "create_version",
      content: { ...C, voice_mode: p }
    });
    He(R), rn(g, d, {
      asset: R,
      resultRef: { asset_id: R.id, version_id: R.version_id },
      resultOutput: R.version?.content
    }), await Mt(E.current[String(g)]);
  }
  async function $i() {
    const d = An(Ee, "audio", "speech");
    if (!d) return [];
    const p = Number(a?.release?.id || a?.project.release_id || 0);
    return (await c.loadPowerForm(
      { projectId: r, releaseId: p, flowId: 0, powerId: d.id, powerKey: d.key, targetId: 0 },
      () => ru({ projectId: r, powerId: d.id, powerKey: d.key })
    )).params.find((b) => b.key === "voice")?.options || [];
  }
  function Ef(d, p) {
    const g = ar("function", p, { functionOption: d });
    g && sn(g, "import") && (Ve.current = g, xf(g?.id || ""));
  }
  function Of(d, p, g) {
    Am(), pe("create");
    const b = {
      x: d.x,
      y: d.y,
      position: p,
      canvasId: H.id,
      connection: g
    };
    Qe(b), On(null), er().then((w) => {
      !w && g && Qe((C) => C === b ? null : C);
    });
  }
  function $c(d, p, g) {
    const b = E.current[String(d.canvasId)];
    if (!d.connection || !b || v.current !== d.canvasId) return;
    const w = Wd($d(b, jo), d.connection, p.node, mn), { source: C, target: R } = w, _ = br({ ...w, params: p.params });
    if (_.kind === "invalid" || !C || !R) {
      o(_.kind === "invalid" ? _.reason : "节点已变化，请重新连接");
      return;
    }
    if (_.kind === "form" || p.params && R.composerDraft?.selectedTargetId !== p.targetModelId) {
      o("下游模型已变化，请重新选择引用节点");
      return;
    }
    const O = g || ul(_);
    if (!O && _.kind !== "direct") {
      On({ menu: d, candidate: p, plan: _, sourceTitle: C.title, targetTitle: R.title });
      return;
    }
    const q = Aa(_, O, C, R);
    if (!q) {
      o("该用途已不可用，请重新连接");
      return;
    }
    const te = w.nodes.find((K) => K.id === p.node.id);
    At(d.canvasId, (K) => {
      const J = [...K.nodes, te].map(
        (ie) => ie.id === R.id && q.draft ? { ...ie, composerDraft: q.draft } : ie
      ), se = O?.kind === "lyrics" ? rf(K.edges, C.id, R) : K.edges;
      return {
        ...K,
        nodes: J,
        edges: Dt(J, Zn(se, C.id, R.id, J, q.mediaUsage))
      };
    }), o(""), P([te.id]), _n(te.id);
  }
  function Vi(d) {
    if (!ge || ue?.menu !== ge) return;
    const p = ue.candidates.find(({ node: g }) => (g.power || g.role || g.functionOption) === d);
    p && (Qe(null), $c(ge, p));
  }
  const Vc = F(() => On(null), []);
  function jc(d) {
    Ke && (Vc(), $c(Ke.menu, Ke.candidate, d));
  }
  function Ff() {
    En(dt === "dark" ? "light" : "dark");
  }
  const Bf = Me((d) => {
    P(d), Qe(null);
  }), zf = Me(Of), Uf = Me(bf), Lf = Me(Nf), $f = Me(
    (d) => _t((p) => ({ ...p, nodes: d }))
  ), Vf = Me(
    (d) => _t((p) => ({ ...p, edges: d }))
  ), jf = Me(
    (d) => _t((p) => p.nodes.length === 0 && p.edges.length === 0 ? p : { ...p, viewport: d })
  ), Kf = Me(
    _f
  );
  if (hn)
    return null;
  if (Wo || !a || !ne)
    return /* @__PURE__ */ f("main", { className: `ws-page is-${dt} ws-loading-screen`, children: /* @__PURE__ */ f("div", { className: "ws-loading-card ws-error-card", children: /* @__PURE__ */ f("span", { children: Wo || "创作空间不存在" }) }) });
  const {
    launcherVisible: qf,
    panelVisible: Kc
  } = Rp(a.assistant.available, be), Ws = ge?.connection ? ye.nodes.find((d) => d.id === ge.connection?.nodeId) : void 0, Wr = ue && ue.menu === ge ? ue.candidates : [], Gf = Ws ? ue?.menu !== ge ? void 0 : Wr.length === 0 ? ue.warning ? "未能确认可用节点，关闭菜单后可重试。" : ge?.connection?.handleType === "target" ? "没有能为该节点提供输入的节点。" : "没有能接收该节点结果的节点。" : ge?.connection?.handleType !== "target" && !sn(Ws, "start") && !Ft(Ws) ? "可以先连线，运行下游前请先生成上游结果。" : void 0 : "原节点已不存在，请重新选择。";
  return /* @__PURE__ */ U(
    "main",
    {
      className: `ws-page is-${dt} is-${ve}-view ${Kc ? "is-assistant-open" : ""} ${de ? "is-assistant-expanded" : ""}`,
      style: {
        "--ws-assistant-width": `${Ne}px`
      },
      children: [
        /* @__PURE__ */ f(
          xo,
          {
            message: n,
            onDismiss: () => o(""),
            floating: !0
          }
        ),
        /* @__PURE__ */ f(
          Ew,
          {
            activeCate: ne,
            mode: ve,
            interactive: ve === "create",
            canvasCount: $r.length,
            activeCanvasName: H.name,
            canvasManagerOpen: we,
            onOpenCanvasManager: qn,
            nodes: ye.nodes,
            edges: ye.edges,
            viewport: H.viewport,
            canvasId: H.id,
            selectedNodeId: V,
            selectedNodeIds: $,
            onSelectNodes: Bf,
            onOpenNodeMenu: zf,
            onCopyNode: Uf,
            onDeleteNodes: Lf,
            onShowNodeDetail: or,
            detailNodeIds: lt,
            onDetailNodeProjection: zi,
            onConfirmStoryboard: Ls,
            onStoryboardScriptSaved: $s,
            onNodesCommit: $f,
            onEdgesCommit: Vf,
            onConnectedMediaEdgeRemove: zs,
            onViewportCommit: jf,
            focusNodeRequest: qo,
            onFocusNodeRequestConsumed: Ks,
            projectId: r,
            space: a,
            canvasReferenceItems: mn,
            catalogCache: c,
            runningNodes: ht,
            onNodeResult: rt,
            onNodeDraftChange: Bs,
            onAssetCreated: He,
            canvasRunRecords: wt,
            stoppingCanvasRunKeys: ae,
            onStopCanvasRun: Fc,
            onCreateStorySetting: oe,
            onCreateStoryboards: xe,
            onSettingMaterials: Df,
            onSettingVoiceMode: Pf,
            onLoadVoiceOptions: $i,
            onReplaceSettingImage: pt,
            onRunStoryboardFrame: Q,
            onRunFunctionNode: _e,
            onRunBackendNode: Z,
            onOpenStoryboardGridImport: Kf,
            onClearFeedbackRecords: bo,
            requestConfirm: Ur,
            onOpenFeedbackRecord: h
          },
          H.id
        ),
        /* @__PURE__ */ f(
          Mw,
          {
            space: a,
            cates: Ps,
            activeCate: ne,
            canvases: $r,
            activeCanvas: H,
            saveStatus: Ei[String(H.id)] || "saved",
            hasAssetCates: Es,
            loadingCateId: x,
            onBack: () => {
              Ds(() => t({ to: "/bot/work" }));
            },
            onSelectCate: mt,
            onRefresh: () => {
              Ds(Kn);
            },
            onOpenRunHistory: () => {
              Un(!0), Le(r, 0);
            },
            onRunHistoryIntent: gm,
            canStopRuns: yf,
            stoppingRuns: vt || ae.size > 0,
            onStopRuns: hf,
            theme: dt,
            onToggleTheme: Ff
          }
        ),
        we ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载画布管理", overlay: !0 }),
            children: /* @__PURE__ */ f(
              ym,
              {
                errorFeedback: /* @__PURE__ */ f(
                  xo,
                  {
                    message: n,
                    onDismiss: () => o("")
                  }
                ),
                open: !0,
                canvases: $r,
                deletedCanvases: X,
                deletedLoading: G,
                activeCanvasId: H.id,
                disabled: x != null,
                onClose: () => j(!1),
                onSelect: st,
                onCreate: Hn,
                onRename: Vs,
                onReorder: js,
                onDelete: Gr,
                onRestore: sr
              }
            )
          }
        ) : null,
        Kc ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(
              "aside",
              {
                className: "ws-assistant-panel",
                style: {
                  "--ws-assistant-panel-width": `${Ne}px`
                },
                children: /* @__PURE__ */ f(Ae, { label: "正在加载画布助手" })
              }
            ),
            children: /* @__PURE__ */ f(
              hm,
              {
                assistant: a.assistant,
                project: a.project,
                team: a.team,
                activeAssetCateID: ne.id,
                activeCanvas: H,
                selectedNodes: Os,
                width: Ne,
                expanded: de,
                onWidthChange: Bi,
                onToggleExpanded: () => ze((d) => !d),
                onClose: () => Fs(!1),
                onFlushCanvas: Mt,
                onCanvasChanged: Fi,
                onUploadAssets: Gs
              }
            )
          }
        ) : null,
        qf ? /* @__PURE__ */ f(
          Fh,
          {
            assistantName: a.assistant.name,
            onIntent: wm,
            onOpen: () => Fs(!0)
          }
        ) : null,
        Ho ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载运行历史", overlay: !0 }),
            children: /* @__PURE__ */ f(
              vm,
              {
                open: !0,
                runs: et,
                loading: xs,
                error: Pr,
                page: Ln,
                hasNextPage: uo,
                onOpenChange: Un,
                onRefresh: () => Le(r, 0),
                onPreviousPage: () => Le(
                  r,
                  Math.max(0, Ln - 2)
                ),
                onNextPage: () => Le(r, Ln),
                stoppingRunKeys: ae,
                onStopRun: Fc,
                onLocateRun: (d) => {
                  const p = String(d.start_node_id || "");
                  if (!p)
                    return;
                  Un(!1), (Number(d.canvas_id || 0) ? st(Number(d.canvas_id)) : mt(Number(d.asset_cate_id || I))).then((b) => {
                    b && window.requestAnimationFrame(() => _n(p));
                  });
                }
              }
            )
          }
        ) : null,
        /* @__PURE__ */ f(
          Pw,
          {
            mode: ve,
            onModeIntent: (d) => {
              d === "result" && bm();
            },
            onSelectMode: (d) => {
              pe(d), Qe(null);
            }
          }
        ),
        Dr ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载资产选择器", overlay: !0 }),
            children: /* @__PURE__ */ f(
              ad,
              {
                notificationMode: "inline",
                open: !0,
                teamID: a.project.team_id,
                scopeProjectID: a.project.id,
                title: "选择资产",
                description: "选择已有资产或上传本地文件，确认后引用到当前画布。",
                initialFilters: {
                  sourceType: "project",
                  projectID: a.project.id,
                  canvasID: H.id
                },
                confirmSelection: !0,
                contentMode: "full",
                validateAsset: (d) => Hs(d) ? "" : "该资产没有可用内容，无法引用。",
                onUpload: Gs,
                onClose: Lc,
                onConfirm: (d) => {
                  const p = d[0];
                  p && Cf(p);
                }
              }
            )
          }
        ) : null,
        Zt ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载图片选择器", overlay: !0 }),
            children: /* @__PURE__ */ f(
              ad,
              {
                notificationMode: "inline",
                open: !0,
                teamID: a.project.team_id,
                scopeProjectID: a.project.id,
                title: Number.isInteger(Zt.frameIndex) ? "替换宫格图片" : "导入宫格图片",
                description: Number.isInteger(Zt.frameIndex) ? "选择一张已有图片或上传本地图片。" : `选择 1-${Ie} 张已有图片，或上传本地图片。`,
                initialFilters: {
                  sourceType: "project",
                  projectID: a.project.id,
                  canvasID: H.id,
                  kind: "image"
                },
                allowedKinds: ["image"],
                multiple: !Number.isInteger(Zt.frameIndex),
                maxSelection: Ie,
                confirmSelection: !0,
                contentMode: "full",
                uploadAccept: "image/*",
                validateAsset: (d) => d.kind !== "image" ? "请选择图片资产。" : Hs(d) ? "" : "该图片没有可用内容，无法导入。",
                onUpload: Gs,
                onClose: () => Nn(null),
                onConfirm: (d) => {
                  Rf(d);
                }
              }
            )
          }
        ) : null,
        ve === "result" ? /* @__PURE__ */ f("div", { className: "ws-workspace-overlay ws-asset-workspace", children: /* @__PURE__ */ f(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载资产" }), children: /* @__PURE__ */ f(
          Nm,
          {
            notificationMode: "inline",
            teamID: a.project.team_id,
            scopeProjectID: a.project.id,
            scopeCanvasID: H.id,
            onLocalUpload: Gs,
            initialFilters: {
              sourceType: "project",
              projectID: a.project.id,
              canvasID: H.id,
              assetCateID: Es ? ne.id : 0
            },
            headerAction: /* @__PURE__ */ f(yt, { label: "关闭资产", children: /* @__PURE__ */ U("button", { type: "button", onClick: () => pe("create"), children: [
              /* @__PURE__ */ f(Ou, { "aria-hidden": "true" }),
              /* @__PURE__ */ f("span", { className: "sr-only", children: "关闭资产" })
            ] }) })
          }
        ) }) }) : null,
        Ge ? /* @__PURE__ */ f(
          fb,
          {
            errorFeedback: /* @__PURE__ */ f(
              xo,
              {
                message: n,
                onDismiss: () => o("")
              }
            ),
            prompt: Ge.prompt,
            running: lo,
            readonly: dh(
              Ge,
              ye.nodes,
              ft.current
            ),
            history: Ao(
              ye.nodes.find(
                (d) => d.id === Ge.node.id
              ) || Ge.node
            ),
            activeRecordId: Ge.recordId,
            onSelectRecord: (d) => {
              const p = ye.nodes.find(
                (g) => g.id === Ge.node.id
              ) || Ge.node;
              Lt({
                node: p,
                recordId: d.id,
                prompt: {
                  ...d.prompt,
                  values: d.values || d.prompt.values || {}
                }
              });
            },
            onClose: m,
            onSubmit: Li
          },
          `${Ge.node.id}-${Ge.recordId}`
        ) : null,
        Ar ? /* @__PURE__ */ f(
          Ow,
          {
            onError: o,
            request: Ar,
            onClose: () => Ko(null)
          }
        ) : null,
        ge ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载节点菜单", overlay: !0 }),
            children: /* @__PURE__ */ f(
              Im,
              {
                menu: ge,
                overDetail: !!(ge.connection && it),
                flows: ge.connection ? [] : Oi,
                powers: ge.connection ? Wr.flatMap(({ node: d }) => d.power ? [d.power] : []) : Lr,
                powerCategories: Br,
                roles: ge.connection ? Wr.flatMap(({ node: d }) => d.role ? [d.role] : []) : We,
                reference: ge.connection ? {
                  loading: !!(Ws && ue?.menu !== ge),
                  notice: Gf,
                  warning: ue?.menu === ge ? ue.warning : void 0,
                  functions: Wr.flatMap(({ node: d }) => d.functionOption ? [d.functionOption] : []),
                  describePower: (d) => Wr.find(({ node: p }) => p.power === d)?.description
                } : void 0,
                onClose: () => Qe(null),
                onSelectFlow: (d) => Mf(d, ge.position),
                onSelectFunction: (d) => ge.connection ? Vi(d) : Ef(d, ge.position),
                onSelectGroup: () => Af(ge.position),
                onSelectRole: (d) => ge.connection ? Vi(d) : Tf(d, ge.position),
                onSelectPower: (d) => ge.connection ? Vi(d) : kf(d, ge.position)
              }
            )
          }
        ) : null,
        Ke && Ke.menu.canvasId === H.id ? /* @__PURE__ */ f(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载用途选项", overlay: !0 }), children: /* @__PURE__ */ f(
          ku,
          {
            sourceTitle: Ke.sourceTitle,
            targetTitle: Ke.targetTitle,
            params: Ke.plan.kind === "media" ? Ke.plan.options : Ke.plan.params,
            media: Ke.plan.kind === "media",
            overDetail: !!it,
            lyricsAvailable: Ke.plan.kind === "text" && Ke.plan.lyricsAvailable,
            onClose: Vc,
            onSelect: (d) => jc({ kind: Ke.plan.kind, key: d }),
            onSelectLyrics: () => jc({ kind: "lyrics" })
          }
        ) }) : null,
        [it, ks].map((d, p) => d ? /* @__PURE__ */ f(
          Sm,
          {
            onError: () => {
              Us(!!p), o("节点详情加载失败。请保存画布改动后刷新页面，再打开详情。");
            },
            children: /* @__PURE__ */ f(
              Cm,
              {
                canvasId: H.id,
                layer: p ? "nested" : "default",
                projectId: a.project.id,
                teamId: a.team.id,
                assetCateId: Number(
                  d.assetCateId || d.asset?.asset_cate_id || ne?.id || 0
                ),
                node: d,
                readonly: ve !== "create",
                storyboardFocus: p ? void 0 : Di,
                storyboardInitialSectionId: p ? void 0 : Pi,
                storyboardWorkspace: d.storyboardWorkspace,
                canvasNodes: ye.nodes,
                canvasEdges: ye.edges,
                connectedMediaReferences: pl(
                  ye.nodes,
                  ye.edges,
                  d.id
                ),
                canvasReferenceItems: mn.filter(
                  (g) => g.source !== "current" || g.id !== d.id
                ),
                onNodeDraftChange: (g) => {
                  g && (Bs(d.id, g), $e(
                    (b) => b?.id === d.id ? { ...b, composerDraft: g } : b
                  ));
                },
                onConnectedMediaEdgeRemove: zs,
                onCreateStoryboards: (g) => xe(d.id, g),
                onRunNode: Z,
                onAssetUpdated: (g) => Kr(d, g),
                onConfirmStoryboard: (g, b) => Ls(d.id, b, g),
                onLoadVoiceOptions: $i,
                onClose: () => Us(!!p)
              }
            )
          },
          d.id
        ) : null),
        Ue ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载资产详情", overlay: !0 }),
            children: /* @__PURE__ */ f(
              _m,
              {
                notificationMode: "inline",
                teamID: a.project.team_id,
                assetID: Ue.assetID,
                layer: "nested",
                onAssetChanged: Ui,
                onClose: () => bn(null)
              }
            )
          }
        ) : null,
        It && ho && /* @__PURE__ */ f(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载视觉设定", overlay: !0 }), children: /* @__PURE__ */ f(
          Rm,
          {
            kind: It.kind,
            settings: _s(ye, ho.id),
            units: kr(ho)?.units ?? [],
            chapterIds: It.chapterIds,
            onClose: () => Rt((d) => d === It ? null : d),
            onSubmit: (d) => A(It.canvasId, ho.id, d)
          },
          `${It.canvasId}:${ho.id}:${It.kind}`
        ) })
      ]
    }
  );
}
function Mw({
  space: e,
  cates: t,
  activeCate: n,
  canvases: o,
  activeCanvas: s,
  saveStatus: r,
  hasAssetCates: i,
  loadingCateId: c,
  onBack: a,
  onSelectCate: u,
  onRefresh: l,
  onOpenRunHistory: y,
  onRunHistoryIntent: v,
  canStopRuns: I,
  stoppingRuns: N,
  onStopRuns: S,
  theme: x,
  onToggleTheme: M
}) {
  const D = Math.max(
    0,
    t.findIndex(($) => $.id === n.id)
  );
  return /* @__PURE__ */ U("header", { className: "ws-topbar", children: [
    /* @__PURE__ */ U("div", { className: "ws-project-head", children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: "ws-back-button",
          onClick: a,
          "aria-label": "返回工作台",
          children: /* @__PURE__ */ f(yg, { size: 18 })
        }
      ),
      /* @__PURE__ */ U("div", { className: "ws-project-copy", children: [
        /* @__PURE__ */ U("div", { className: "ws-project-title-row", children: [
          /* @__PURE__ */ f("strong", { children: e.project.name }),
          o.length > 1 ? /* @__PURE__ */ U("span", { className: "ws-project-canvas-name", children: [
            /* @__PURE__ */ f("i", { children: "/" }),
            s.name || "第一幕"
          ] }) : null
        ] }),
        /* @__PURE__ */ f("span", { children: e.team.name || e.project.team?.name || "自由团队" })
      ] })
    ] }),
    i ? /* @__PURE__ */ U(
      "nav",
      {
        className: "ws-cate-strip",
        "aria-label": "资产类型",
        style: {
          "--ws-cate-total": t.length,
          "--ws-cate-active": D
        },
        children: [
          /* @__PURE__ */ f("span", { className: "ws-cate-indicator" }),
          t.map(($) => /* @__PURE__ */ U(
            "button",
            {
              type: "button",
              className: `ws-cate ${$.id === n.id ? "is-active" : ""}`,
              disabled: c != null,
              onClick: () => {
                u($.id);
              },
              children: [
                c === $.id ? /* @__PURE__ */ f(zo, { size: 12, className: "animate-spin" }) : null,
                /* @__PURE__ */ f("span", { className: "ws-cate-name", children: $.name })
              ]
            },
            $.id
          ))
        ]
      }
    ) : null,
    /* @__PURE__ */ U("div", { className: `ws-top-actions ${I ? "has-running" : ""}`, children: [
      /* @__PURE__ */ f(Aw, { status: r }),
      I ? /* @__PURE__ */ f(yt, { label: "停止画布中所有运行中的任务", children: /* @__PURE__ */ U(
        "button",
        {
          type: "button",
          className: "ws-action ws-stop-action",
          disabled: N,
          onClick: S,
          children: [
            N ? /* @__PURE__ */ f(zo, { size: 15, className: "ws-spin" }) : /* @__PURE__ */ f(hg, { size: 13, fill: "currentColor" }),
            N ? "停止中" : "停止全部"
          ]
        }
      ) }) : null,
      /* @__PURE__ */ f(yt, { label: "查看画布运行记录", children: /* @__PURE__ */ U(
        "button",
        {
          type: "button",
          className: "ws-action",
          onPointerEnter: v,
          onFocus: v,
          onClick: y,
          children: [
            /* @__PURE__ */ f(wg, { size: 15 }),
            "运行记录"
          ]
        }
      ) }),
      /* @__PURE__ */ U("button", { type: "button", className: "ws-action", onClick: M, children: [
        x === "dark" ? /* @__PURE__ */ f(vg, { size: 15 }) : /* @__PURE__ */ f(bg, { size: 15 }),
        x === "dark" ? "亮色" : "暗色"
      ] }),
      /* @__PURE__ */ U("button", { type: "button", className: "ws-action", onClick: l, children: [
        /* @__PURE__ */ f(Xa, { size: 15 }),
        "刷新"
      ] })
    ] })
  ] });
}
function Aw({ status: e }) {
  const t = e === "saving" ? "保存中" : e === "error" ? "保存失败，正在重试" : e === "dirty" ? "未保存" : "已保存";
  return /* @__PURE__ */ f(yt, { label: t, children: /* @__PURE__ */ U("span", { className: `ws-save-indicator is-${e}`, children: [
    e === "saving" ? /* @__PURE__ */ f(zo, { size: 14, className: "ws-spin" }) : /* @__PURE__ */ f(Fu, { size: 14 }),
    t
  ] }) });
}
const Dw = [
  { key: "create", label: "创作", icon: Ng },
  { key: "result", label: "资产", icon: Ig }
];
function Pw({
  mode: e,
  onModeIntent: t,
  onSelectMode: n
}) {
  return /* @__PURE__ */ f("nav", { className: "ws-dock", "aria-label": "画布视角", children: Dw.map((o) => {
    const s = o.icon;
    return /* @__PURE__ */ U(
      "button",
      {
        type: "button",
        className: `ws-dock-button ${o.key === e ? "is-active" : ""}`,
        onPointerEnter: () => t(o.key),
        onFocus: () => t(o.key),
        onClick: () => n(o.key),
        children: [
          /* @__PURE__ */ f(s, { size: 20 }),
          o.label
        ]
      },
      o.key
    );
  }) });
}
const Ew = Ha(function({
  activeCate: t,
  mode: n,
  interactive: o,
  canvasCount: s,
  activeCanvasName: r,
  canvasManagerOpen: i,
  onOpenCanvasManager: c,
  nodes: a,
  edges: u,
  viewport: l,
  canvasId: y,
  selectedNodeId: v,
  selectedNodeIds: I,
  onSelectNodes: N,
  onOpenNodeMenu: S,
  onCopyNode: x,
  onDeleteNodes: M,
  onShowNodeDetail: D,
  detailNodeIds: $,
  onDetailNodeProjection: P,
  onConfirmStoryboard: V,
  onStoryboardScriptSaved: Y,
  onNodesCommit: re,
  onEdgesCommit: E,
  onConnectedMediaEdgeRemove: we,
  onViewportCommit: j,
  focusNodeRequest: X,
  onFocusNodeRequestConsumed: L,
  projectId: G,
  space: fe,
  canvasReferenceItems: me,
  catalogCache: ve,
  runningNodes: pe,
  onNodeResult: be,
  onNodeDraftChange: Be,
  onAssetCreated: de,
  canvasRunRecords: ze,
  stoppingCanvasRunKeys: Ne,
  onStopCanvasRun: zt,
  onCreateStorySetting: dt,
  onCreateStoryboards: En,
  onSettingMaterials: ge,
  onSettingVoiceMode: Qe,
  onLoadVoiceOptions: ue,
  onReplaceSettingImage: ut,
  onRunStoryboardFrame: Ke,
  onRunFunctionNode: On,
  onRunBackendNode: hn,
  onOpenStoryboardGridImport: so,
  onClearFeedbackRecords: Vo,
  requestConfirm: ht,
  onOpenFeedbackRecord: Fn
}) {
  const [Ce, Tr] = W(null), [Bn, jo] = W(""), [an, it] = W(""), [wn, It] = W(""), [Rt, ks] = W(null), [kt, cn] = W(null), [dn, lt] = W(""), [$e, Ut] = W(null), [vn, io] = W(() => /* @__PURE__ */ new Map()), [Mr, Ue] = W(""), [bn, Di] = W(!1), [ao, Pi] = W(!1), [un, Ar] = W(1), Ko = ee(1), qo = ee(1), xt = ee(null), [Dr, Go] = W(null), ln = ce(
    () => new Set(I),
    [I]
  ), Tt = ee(null), Zt = ee(null), Nn = ee(!1), Wo = ee(!1), zn = ee(!1), wt = ee(null), Qt = ee(!1), et = ee(u);
  us(() => {
    et.current = u;
  }, [u]);
  const ot = F((m) => {
    const h = _o(m);
    Ko.current = h, xt.current != null && typeof window < "u" && window.cancelAnimationFrame(xt.current), xt.current = null, qo.current = h, Zd(Tt.current, h), Ar(
      (k) => Math.abs(k - h) > 5e-3 ? h : k
    );
  }, []), xs = F((m) => {
    const h = _o(m);
    if (Ko.current = h, !(Math.abs(qo.current - h) <= 5e-3) && xt.current == null) {
      if (typeof window > "u") {
        qo.current = h, Ar(h);
        return;
      }
      xt.current = window.requestAnimationFrame(() => {
        xt.current = null;
        const k = Ko.current;
        qo.current = k, Zd(Tt.current, k);
      });
    }
  }, []);
  le(
    () => () => {
      Zt.current = null, xt.current != null && typeof window < "u" && window.cancelAnimationFrame(xt.current);
    },
    []
  );
  const qe = F(
    (m, h = {}) => {
      const k = et.current;
      et.current = m, E(m);
      const B = new Set(
        m.filter((Z) => Xn(Z) === "media").map((Z) => {
          const A = gn(Z);
          return `${A.sourceNodeId}\0${A.targetNodeId}`;
        })
      ), T = /* @__PURE__ */ new Map();
      for (const Z of k) {
        if (Xn(Z) !== "media")
          continue;
        const A = gn(Z), oe = `${A.sourceNodeId}\0${A.targetNodeId}`;
        if (B.has(oe))
          continue;
        const xe = T.get(A.targetNodeId) || /* @__PURE__ */ new Set();
        xe.add(A.sourceNodeId), T.set(A.targetNodeId, xe);
      }
      const z = new Map(h.draftByNodeId);
      for (const [Z, A] of T) {
        const oe = a.find((he) => he.id === Z), xe = oe?.composerDraft;
        let _e = z.get(Z) || xe;
        if (!(!oe || !_e)) {
          for (const he of A)
            _e = rd(
              _e,
              he
            );
          _e !== xe ? z.set(oe.id, _e) : z.delete(oe.id);
        }
      }
      const Q = [...z].map(([Z, A]) => ({
        nodeId: Z,
        draft: A
      }));
      Q.forEach((Z, A) => {
        Be(
          Z.nodeId,
          Z.draft,
          A === Q.length - 1 ? { save: "immediate" } : void 0
        );
      });
    },
    [a, E, Be]
  ), Pr = F(
    (m) => {
      const h = Object.entries(m);
      if (h.length === 0)
        return;
      const k = new Map(h);
      let B = !1;
      const T = et.current.map((z) => {
        if (!k.has(z.id))
          return z;
        const Q = k.get(z.id) || void 0;
        return (z.mediaUsage || void 0) === Q ? z : (B = !0, { ...z, mediaUsage: Q });
      });
      B && qe(T);
    },
    [qe]
  ), co = F(
    (m) => {
      const h = et.current.filter((k) => k.id !== m);
      h.length !== et.current.length && (et.current = h, lt((k) => k === m ? "" : k), we(m));
    },
    [we]
  ), Ho = F(
    (m, h) => {
      const k = et.current, B = k.filter((Q) => {
        const Z = gn(Q);
        return !(Xn(Q) === "media" && Z.sourceNodeId === m && Z.targetNodeId === h);
      });
      if (B.length !== k.length) {
        lt(""), qe(B);
        return;
      }
      const T = a.find((Q) => Q.id === h);
      if (!T?.composerDraft)
        return;
      const z = rd(
        T.composerDraft,
        m
      );
      z !== T.composerDraft && Be(h, z, { save: "immediate" });
    },
    [qe, a, Be]
  ), Un = F(
    (m, h) => {
      if (It(""), !o)
        return;
      const k = a.find((T) => T.id === m);
      if (!k)
        return;
      const B = Zy(a, m, h, {
        x: k.x,
        y: k.y,
        ...Ea(k)
      });
      B !== a && re(B);
    },
    [o, a, re]
  ), Ln = F(
    (m, h) => {
      if (It(""), !o)
        return;
      const k = Qy(a, m, h);
      k !== a && re(k);
    },
    [o, a, re]
  ), ke = ee({
    onSettingMaterials: ge,
    onSettingVoiceMode: Qe,
    onLoadVoiceOptions: ue,
    onReplaceSettingImage: ut,
    onNodeResult: be,
    onNodeDraftChange: Be,
    onAssetCreated: de,
    onRunFunctionNode: On,
    onOpenStoryboardGridImport: so,
    onClearFeedbackRecords: Vo,
    onOpenFeedbackRecord: Fn,
    onShowNodeDetail: D,
    onConfirmStoryboard: V,
    onStoryboardScriptSaved: Y,
    requestConfirm: ht,
    onRunBackendNode: hn,
    onConnectedMediaUsagesChange: Pr,
    onConnectedMediaEdgeRemove: co,
    onTextParamConnectionRemove: Ho,
    onNodeResizeStart: It,
    onNodeResizeEnd: Un,
    onResultViewResizeEnd: Ln
  });
  us(() => {
    ke.current = {
      onSettingMaterials: ge,
      onSettingVoiceMode: Qe,
      onLoadVoiceOptions: ue,
      onReplaceSettingImage: ut,
      onNodeResult: be,
      onNodeDraftChange: Be,
      onAssetCreated: de,
      onRunFunctionNode: On,
      onOpenStoryboardGridImport: so,
      onClearFeedbackRecords: Vo,
      onOpenFeedbackRecord: Fn,
      onShowNodeDetail: D,
      onConfirmStoryboard: V,
      onStoryboardScriptSaved: Y,
      requestConfirm: ht,
      onRunBackendNode: hn,
      onConnectedMediaUsagesChange: Pr,
      onConnectedMediaEdgeRemove: co,
      onTextParamConnectionRemove: Ho,
      onNodeResizeStart: It,
      onNodeResizeEnd: Un,
      onResultViewResizeEnd: Ln
    };
  }, [
    ge,
    Qe,
    ue,
    ut,
    de,
    Vo,
    Be,
    be,
    Fn,
    so,
    hn,
    On,
    D,
    V,
    Y,
    co,
    Ho,
    ht,
    Un,
    Ln,
    Pr
  ]);
  const uo = ce(
    () => ({
      onSettingMaterials: (m, h) => ke.current.onSettingMaterials(m, h),
      onSettingVoiceMode: (m, h) => ke.current.onSettingVoiceMode(m, h),
      onLoadVoiceOptions: () => ke.current.onLoadVoiceOptions(),
      onReplaceSettingImage: (m) => ke.current.onReplaceSettingImage(m),
      onNodeResult: (m, h) => ke.current.onNodeResult(m, h),
      onNodeDraftChange: (m, h, k) => ke.current.onNodeDraftChange(m, h, k),
      onAssetCreated: (m) => ke.current.onAssetCreated(m),
      onRunFunctionNode: (m) => ke.current.onRunFunctionNode(m),
      onOpenStoryboardGridImport: (m, h) => ke.current.onOpenStoryboardGridImport(m, h),
      onClearFeedbackRecords: (m) => ke.current.onClearFeedbackRecords(m),
      onOpenFeedbackRecord: (m, h) => ke.current.onOpenFeedbackRecord(m, h),
      onShowNodeDetail: (m, h, k) => ke.current.onShowNodeDetail(
        m,
        h,
        k
      ),
      onConfirmStoryboard: (m) => ke.current.onConfirmStoryboard(m),
      onStoryboardScriptSaved: (m, h, k) => ke.current.onStoryboardScriptSaved(m, h, k),
      requestConfirm: (m) => ke.current.requestConfirm(m),
      onRunBackendNode: (m, h) => ke.current.onRunBackendNode(m, h),
      onConnectedMediaUsagesChange: (m) => ke.current.onConnectedMediaUsagesChange(m),
      onConnectedMediaEdgeRemove: (m) => ke.current.onConnectedMediaEdgeRemove(m),
      onTextParamConnectionRemove: (m, h) => ke.current.onTextParamConnectionRemove(
        m,
        h
      ),
      onNodeResizeStart: (m) => ke.current.onNodeResizeStart(m),
      onNodeResizeEnd: (m, h) => ke.current.onNodeResizeEnd(m, h),
      onResultViewResizeEnd: (m, h) => ke.current.onResultViewResizeEnd(m, h)
    }),
    []
  ), Jo = ee(void 0), ae = ce(() => {
    const m = xv(
      a,
      u,
      Jo.current
    );
    return Jo.current = m, m;
  }, [u, a]), Yo = ce(
    () => Ch(
      a,
      (m) => (ae.hasResultByNodeId.get(m.id) || !1) && !pr(m, a)
    ),
    [ae.hasResultByNodeId, a]
  ), vt = Yo.frames, Ts = ce(
    () => new Map(vt.map((m) => [m.id, m])),
    [vt]
  ), Ge = ce(
    () => new Map(vt.map((m) => [m.sourceNodeId, m])),
    [vt]
  ), Lt = ce(
    () => new Map(
      vt.map((m) => [
        m.id,
        _l(
          m,
          a,
          u,
          (h) => (ae.hasResultByNodeId.get(h.id) || !1) && !pr(h, a),
          ae.nodeById
        )
      ])
    ),
    [
      ae.hasResultByNodeId,
      ae.nodeById,
      u,
      a,
      vt
    ]
  ), lo = ce(() => {
    const m = /* @__PURE__ */ new Map();
    for (const h of ze) {
      if (!xr(h))
        continue;
      const k = Number(h.canvas_id || 0);
      if (k > 0 && k !== y)
        continue;
      const B = String(h.start_node_id || "").trim();
      B && !m.has(B) && m.set(B, h);
    }
    return m;
  }, [y, ze]), { latestCanvasRunByStartNodeId: In, activeCanvasRunByStartNodeId: Ve } = ce(() => {
    const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
    for (const k of ze) {
      const B = Number(k.canvas_id || 0);
      if (B > 0 && B !== y) continue;
      const T = String(k.start_node_id || "").trim();
      T && (m.has(T) || m.set(T, k), Tn(k) && !h.has(T) && h.set(T, k));
    }
    return { latestCanvasRunByStartNodeId: m, activeCanvasRunByStartNodeId: h };
  }, [y, ze]), St = Yo.sourceNodeIds, $n = Yo.sourceNodeIdByNodeId, en = ce(
    () => new Set(
      vt.flatMap(
        (m) => m.memberNodeIds.filter(
          (h) => h !== m.sourceNodeId
        )
      )
    ),
    [vt]
  ), $t = Me(
    (m, h) => {
      const k = Ts.get(m), B = Lt.get(m);
      if (!k || !B)
        return;
      const T = B.pendingNodeIds.length, z = Math.max(0, k.workNodeCount - T);
      ht({
        title: `执行“${k.title}”制作区？`,
        description: `将执行 ${T} 个待处理节点${z > 0 ? `，跳过 ${z} 个已有有效结果的节点` : ""}。执行期间不能单独运行该制作区内的节点。`,
        confirmText: "执行制作区",
        tone: "primary",
        onConfirm: () => Ke(h)
      });
    }
  ), tt = Me(
    (m) => {
      const h = lo.get(m);
      h && Tn(h) && zt(h);
    }
  ), Er = Me((m) => {
    const h = ae.nodeById.get(m);
    h && ff({
      group: h,
      sourceNode: h,
      members: ae.groupMembersById.get(m) || es,
      runNode: hn,
      hasResult: (k) => Ft(k) && !pr(k, a),
      onError: Ue
    });
  }), Vt = Me((m) => {
    const h = ae.nodeById.get(m);
    h && hn(h).catch(
      (k) => Ue(
        k instanceof Error ? k.message : "节点运行失败"
      )
    );
  }), Ct = Me((m) => {
    const h = Ve.get(m);
    h && zt(h);
  }), fo = Me((m) => {
    const h = ae.nodeById.get(m);
    h && D(h);
  }), Xo = Me((m, h) => {
    o && S(h, Zr(Ce, h), { nodeId: m, handleType: "source" });
  }), jt = ce(
    () => a.map((m) => m.id).join("\0"),
    [a]
  ), fn = ce(
    () => new Set(
      jt ? jt.split("\0") : []
    ),
    [jt]
  ), po = ce(
    () => jt ? `${t.id}:${jt}` : "",
    [t.id, jt]
  ), Zo = Me(
    (m, h) => /* @__PURE__ */ f(Ic.Provider, { value: !0, children: /* @__PURE__ */ f(Sw, { data: m, selected: h }) })
  ), [mo] = W(rh), Or = ce(
    () => /* @__PURE__ */ new Set([...fn, ...vt.map((m) => m.id)]),
    [fn, vt]
  ), Ms = ce(() => {
    const m = mo.reuse, h = fe?.project.team_id || 0, k = [
      G,
      y,
      fe,
      ve,
      me,
      o,
      uo,
      ae,
      Er,
      Vt,
      fo,
      Ct,
      dt,
      En
    ], B = (A) => (ae.hasResultByNodeId.get(A.id) || !1) && !pr(A, a), T = (A, oe = !1) => {
      const xe = !oe && ln.has(A.id), _e = pr(A, a) || _y(A, a, u), he = xe && I.length === 1 && Oa(A), Te = A.type === "power" ? to(A.power, A.kind, A.outputType).viewMode : "", at = oe || he, Wt = at ? fe : null, st = at || Te === "storyboard" || Te === "video_compose" ? me : mw, mt = (oe || Te === "video_compose" || he) && ae.incomingMediaReferencesByNodeId.get(A.id) || Ud, Hn = St.has(A.id), Vs = $n.get(A.id) || "", js = Vs && ae.nodeById.get(Vs) || null, Gr = pe[A.id] || null, sr = In.get(A.id), No = !!(sr && Ne.has(bt(sr))), _n = A.type === "group" && ae.groupMembersById.get(A.id) || es, Ks = ae.inputContextByNodeId.get(A.id) || null, qs = ae.runBlockedReasonByNodeId.get(A.id) || "", Jn = A.storyboardItem?.itemType === "shot" && A.storyboardItem.referenceNodeIds?.length ? A.storyboardItem.referenceNodeIds.map((Le) => ae.nodeById.get(Le)).filter(
        (Le) => !!Le && Le.storyboardItem?.itemType === "shot_image" && Le.storyboardItem.sourceNodeId === A.storyboardItem?.sourceNodeId
      ) : es;
      return m(
        oe ? "embedded" : "node",
        A.id,
        [
          A,
          G,
          y,
          h,
          Wt,
          ve,
          Gr,
          sr,
          No,
          _n,
          ..._n.map((Le) => pe[Le.id]),
          ...Jn,
          ...Jn.map((Le) => pe[Le.id]),
          st,
          mt,
          o,
          Hn,
          js,
          qs,
          he,
          uo,
          Ks,
          Ct,
          Vt,
          dt,
          En,
          _e
        ],
        () => ({
          ...A,
          sourceNode: A,
          projectId: G,
          canvasId: y,
          teamId: h,
          space: Wt,
          catalogCache: ve,
          runningNode: Gr,
          canvasRun: sr,
          canvasRunStopping: No,
          onStopNodeCanvasRun: Ct,
          onCreateStorySetting: dt,
          onCreateStoryboards: En,
          settingUpdateReason: _e,
          groupMembers: _n,
          groupRuntime: A.type === "group" ? ac({
            members: _n,
            runningNodes: pe,
            groupState: Gr,
            hasResult: B
          }) : null,
          canvasReferenceItems: st,
          connectedMediaReferences: mt,
          interactive: o,
          structureLocked: Hn,
          storyboardSourceNode: js,
          ...Jn.length > 0 ? {
            storyboardFrameControls: Jn.map((Le) => {
              const ir = pe[Le.id];
              return {
                nodeId: Le.id,
                title: Le.title || "镜头首帧",
                imageUrl: $a(Le.resultOutput, "image")[0] || "",
                running: ir?.status === "running" || ir?.status === "waiting",
                onRegenerate: () => Vt(Le.id),
                onReplace: () => uo.onReplaceSettingImage(Le.id)
              };
            })
          } : {},
          runBlockedReason: qs,
          showNodeSettings: he,
          ...oe ? { embedded: !0 } : {},
          ...uo,
          inputContext: Ks
        })
      );
    }, z = (A) => {
      const oe = Lt.get(A.id), xe = lo.get(A.sourceNodeId), _e = !!(xe && Tn(xe) && Ne.has(bt(xe)));
      return m(
        "frame",
        A.id,
        [
          A,
          oe,
          xe,
          pe[A.id],
          ...k,
          $t,
          tt,
          Zo,
          Xo,
          ...A.memberNodeIds.flatMap((he) => {
            const Te = In.get(he), at = Ve.get(he);
            return [
              pe[he],
              Te,
              at,
              !!(Te && Ne.has(bt(Te))),
              !!(at && Ne.has(bt(at)))
            ];
          }),
          _e
        ],
        () => {
          const he = xe && Tn(xe) ? xe : void 0, Te = !!he || Pt(pe[A.id]), at = Te ? "" : oe?.blockedReason || "", Wt = Zw(
            A,
            he,
            pe,
            ae.nodeById
          ) || (Te ? "准备执行" : "");
          return {
            frameId: A.id,
            sourceNodeId: A.sourceNodeId,
            groupCount: A.groupCount + Number(
              A.workNodeIds.some(
                (st) => ae.nodeById.get(st)?.storyboardItem?.itemType === "video_compose"
              )
            ),
            workNodeCount: A.workNodeCount,
            completedCount: A.completedCount,
            running: Te,
            stopping: _e,
            executionStatus: Qw(
              xe,
              pe[A.id],
              _e
            ),
            currentNodeTitle: Wt,
            runBlockedReason: at,
            groups: ev({
              frame: A,
              edges: u,
              nodeById: ae.nodeById,
              groupMembersById: ae.groupMembersById,
              runBlockedReasonByNodeId: ae.runBlockedReasonByNodeId,
              runningNodes: pe,
              activeRunByStartNodeId: Ve,
              stoppingCanvasRunKeys: Ne,
              hasResult: B,
              onRunGroup: Er,
              onRunNode: Vt,
              onStopRun: Ct,
              onOpenNode: fo,
              projectNode: (st) => T(st, !0),
              reuse: m,
              projectionDependencies: (st) => [
                ...k,
                ...st.flatMap((mt) => {
                  const Hn = In.get(mt.id);
                  return [
                    Hn,
                    !!(Hn && Ne.has(bt(Hn))),
                    St.has(mt.id),
                    $n.get(mt.id)
                  ];
                })
              ]
            }),
            settingSource: (() => {
              const st = u.filter((mt) => (mt.logicalTo || mt.to) === A.sourceNodeId && mt.executionMode !== "manual").map((mt) => _u(a, mt.logicalFrom || mt.from)).find(Boolean);
              return st ? { title: st.title, onOpen: () => fo(st.id) } : void 0;
            })(),
            renderNode: Zo,
            onReferenceResult: o ? Xo : void 0,
            onRun: () => $t(A.id, A.sourceNodeId),
            onStop: he ? () => tt(A.sourceNodeId) : void 0
          };
        }
      );
    }, Q = (A) => {
      const oe = { x: A.x, y: A.y }, xe = ln.has(A.id), _e = T(A), he = Ge.get(A.id), Te = he ? z(he) : void 0;
      return m(
        "flow",
        A.id,
        [_e, Te, xe, o],
        () => {
          const at = Te ? { ..._e, storyboardWorkspace: Te } : _e, Wt = A.type === "group" ? 1 : A.groupId ? 3 : 2, st = Ea(A);
          return {
            id: A.id,
            type: "workSpace",
            position: oe,
            data: at,
            selected: xe,
            className: `ws-flow-node ws-flow-node-${A.type}`,
            draggable: o && (!at.structureLocked || !!he),
            deletable: !at.structureLocked,
            zIndex: Wt,
            ...Zv(st)
          };
        }
      );
    }, Z = a.filter((A) => !en.has(A.id)).map(Q);
    return mo.retain(Or), Z;
  }, [
    Ve,
    In,
    ae,
    lo,
    en,
    o,
    mo,
    Or,
    St,
    a,
    y,
    G,
    pe,
    I.length,
    ln,
    fe,
    ve,
    me,
    Er,
    Vt,
    $t,
    Zo,
    fo,
    Ct,
    dt,
    En,
    tt,
    uo,
    Ge,
    Lt,
    $n,
    Ne
  ]), go = Hy(
    Ms,
    Sb
  ), Qo = ce(() => $.flatMap((m) => {
    if (!m) return [];
    for (const h of go) {
      const k = h.data;
      if (k.id === m) return [k];
      for (const B of k.storyboardWorkspace?.groups || []) {
        const T = B.results.find(
          (z) => z.nodeId === m
        );
        if (T) return [T.node];
      }
    }
    return [];
  }), [$, go]);
  le(() => {
    for (const m of Qo) P(m);
  }, [P, Qo]);
  const { flowNodes: yo, setFlowNodes: ft } = Wy(
    go,
    an || wn
  ), Fr = F(
    (m) => {
      o && (lt(""), qe(u.filter((h) => h.id !== m)));
    },
    [qe, u, o]
  ), Ee = F(
    (m) => {
      !o || !u.some((h) => h.id === m) || ht({
        title: "删除连线",
        description: "删除后，上下游节点将不再通过这条连线传递内容。",
        confirmText: "删除",
        tone: "danger",
        onConfirm: () => Fr(m)
      });
    },
    [Fr, u, o, ht]
  ), Br = F(
    (m) => {
      if (!o || m.length === 0)
        return;
      const h = $l(a, m);
      if (h.size === 0)
        return;
      if ([...h].some(
        (T) => St.has(T)
      )) {
        Ue(
          "脚本托管节点不能单独删除，请编辑分镜脚本或删除整个制作区"
        );
        return;
      }
      const k = m.length === 1 ? m[0] : null, B = m.some((T) => T.type === "group");
      ht({
        title: k ? `删除「${k.title}」` : `删除 ${h.size} 个节点`,
        description: B ? "会同时删除组内节点，并移除与这些节点相连的连线。" : k ? "会同时移除与该节点相连的连线。" : "会同时移除与这些节点相连的连线。",
        confirmText: "删除",
        tone: "danger",
        onConfirm: () => {
          lt(""), M(m);
        }
      });
    },
    [
      o,
      St,
      a,
      M,
      ht
    ]
  ), tn = F(
    (m, h = []) => {
      if (!o || m.length === 0)
        return;
      const k = new Set(
        m.flatMap((A) => A.memberNodeIds)
      ), B = /* @__PURE__ */ new Set([
        ...k,
        ...h.map((A) => A.id)
      ]), T = a.filter((A) => B.has(A.id));
      if (T.length === 0)
        return;
      const z = m.length === 1 && h.every((A) => k.has(A.id)) ? m[0] : null, Q = T.filter(
        (A) => A.type === "group"
      ).length, Z = T.length - Q;
      ht({
        title: z ? `删除「${z.title}」制作区` : `删除 ${T.length} 个节点`,
        description: z ? `将删除其中 ${Q} 个分组和 ${Z} 个节点，并移除相关连线。已生成素材会归档保留。` : "会同时删除所选制作区内的节点、分组及相关连线；已生成素材会归档保留。",
        confirmText: "删除",
        tone: "danger",
        onConfirm: () => {
          lt(""), M(T, { allowStoryboardFrame: !0 });
        }
      });
    },
    [o, a, M, ht]
  ), er = ce(
    () => u.filter(
      (m) => fn.has(m.from) && fn.has(m.to) && !en.has(m.from) && !en.has(m.to)
    ).map((m) => {
      const h = gn(m), k = ae.nodeById.get(
        h.sourceNodeId
      ), B = ae.nodeById.get(
        h.targetNodeId
      ), T = Ji(
        B?.composerDraft,
        h.sourceNodeId,
        vn.get(h.targetNodeId)
      ), z = !!(Xn(m) === "media" && B?.type === "power" && B.power && (T || fr(k))), Q = vn.get(
        h.targetNodeId
      ), Z = z && B && Q ? va(
        B,
        Q,
        h.sourceNodeId
      ) : void 0, A = Qs(B), oe = z ? Zp(
        T,
        Z,
        A
      ) : void 0;
      return {
        id: m.id,
        source: m.from,
        sourceHandle: "output-0",
        target: m.to,
        targetHandle: "input-0",
        type: "animated",
        animated: !1,
        data: {
          physicalFrom: m.from,
          physicalTo: m.to,
          logicalFrom: m.logicalFrom,
          logicalTo: m.logicalTo,
          purpose: Xn(m),
          executionMode: m.executionMode,
          mediaUsage: m.mediaUsage,
          bindingLabel: oe?.label,
          bindingInteractive: oe?.interactive,
          bindingShowChevron: oe?.showChevron,
          bindingInvalid: oe?.invalid
        }
      };
    }),
    [
      vn,
      fn,
      ae.nodeById,
      u,
      en
    ]
  );
  le(() => {
    if (!Ce || !po || X || l.zoom != null || typeof window > "u")
      return;
    const m = setTimeout(() => {
      Ce.fitView?.({ padding: 0.32, duration: 250, maxZoom: 0.72 });
    }, 150);
    return () => clearTimeout(m);
  }, [po, Ce, X, l.zoom]), le(() => {
    if (!Ce || !X || typeof window > "u")
      return;
    const m = a.find(
      (T) => T.id === X.nodeId
    );
    if (!m) {
      L(X);
      return;
    }
    const h = en.has(m.id) ? vt.find(
      (T) => T.memberNodeIds.includes(m.id)
    ) : void 0, k = h && a.find((T) => T.id === h.sourceNodeId) || m, B = window.setTimeout(() => {
      const T = { x: k.x, y: k.y }, z = k.type === "power" ? 1.02 : 0.96;
      Ce.setCenter?.(
        T.x + (k.width || 180) / 2,
        T.y + (k.height || 180) / 2,
        { zoom: z, duration: 320 }
      ), ot(z), L(X);
    }, 80);
    return () => window.clearTimeout(B);
  }, [
    Ce,
    ot,
    X,
    en,
    a,
    L,
    vt
  ]);
  const tr = F(
    (m) => {
      if (!o)
        return;
      const h = m.map((T) => {
        if (T.type !== "position" || !T.position)
          return T;
        const z = Ki(
          a,
          T.id,
          T.position
        );
        return z === T.position ? T : {
          ...T,
          position: z,
          ...T.positionAbsolute ? { positionAbsolute: z } : {}
        };
      });
      ft((T) => tg(h, T));
      const k = new Set(I);
      let B = !1;
      for (const T of m)
        T.type === "select" && (B = !0, T.selected ? (k.delete(T.id), k.add(T.id)) : k.delete(T.id));
      B && N([...k]);
    },
    [o, a, N, I, ft]
  ), Kt = F(
    (m) => ll(
      ve,
      G,
      Number(fe.release?.id || fe.project.release_id || 0),
      m
    ),
    [ve, G, fe.project.release_id, fe.release?.id]
  ), qt = ce(() => {
    const m = new Set(
      u.flatMap((h) => {
        if (Xn(h) !== "media")
          return [];
        const k = gn(h), B = ae.nodeById.get(
          k.sourceNodeId
        ), T = ae.nodeById.get(
          k.targetNodeId
        );
        return T?.type === "power" && T.power && fr(B) ? [T.id] : [];
      })
    );
    for (const h of a)
      h.type === "power" && h.power && (Object.keys(h.composerDraft?.paramBindings || {}).length > 0 || h.composerDraft?.storyboardLyricsSourceNodeId) && m.add(h.id);
    return a.filter((h) => m.has(h.id));
  }, [ae.nodeById, u, a]);
  le(() => {
    if (qt.length === 0)
      return;
    let m = !1;
    return Promise.all(
      qt.map(
        async (h) => {
          try {
            const k = await Kt(h);
            return [h.id, k.params || []];
          } catch {
            return null;
          }
        }
      )
    ).then((h) => {
      m || io(
        new Map(
          h.filter(
            (k) => !!k
          )
        )
      );
    }), () => {
      m = !0;
    };
  }, [Kt, qt]);
  const pn = F(
    (m, h, k) => {
      const B = a.some((Z) => Z.id === m), T = a.find((Z) => Z.id === h);
      if (!B || !T) {
        Ue("节点已变化，请重新连接");
        return;
      }
      const z = ws(T);
      if (!Qp(
        z,
        k,
        m
      )) {
        Ue("该参数已被其他文本连接占用，请重新选择");
        return;
      }
      const Q = Su(
        z,
        m,
        k
      );
      qe(
        Dt(
          a,
          Zn(et.current, m, h, a)
        ),
        Q !== z ? { draftByNodeId: /* @__PURE__ */ new Map([[T.id, Q]]) } : void 0
      );
    },
    [qe, a]
  ), Sn = F(
    (m, h) => {
      const k = a.find((Z) => Z.id === m), B = a.find((Z) => Z.id === h);
      if (!B || !fr(k) || !Qs(B)) {
        Ue("节点已变化，请重新连接");
        return;
      }
      const T = ws(B), z = Cu(
        T,
        m
      ), Q = rf(et.current, m, B);
      Q.length !== et.current.length && lt(""), qe(
        Dt(
          a,
          Zn(Q, m, h, a)
        ),
        { draftByNodeId: /* @__PURE__ */ new Map([[B.id, z]]) }
      );
    },
    [qe, a]
  );
  le(() => {
    for (const m of qt) {
      const h = vn.get(m.id);
      if (!h)
        continue;
      const k = u.flatMap((T) => {
        if (Xn(T) !== "media")
          return [];
        const z = gn(T);
        if (z.targetNodeId !== m.id)
          return [];
        const Q = ae.nodeById.get(
          z.sourceNodeId
        );
        return m.composerDraft?.storyboardLyricsSourceNodeId === z.sourceNodeId ? [] : fr(Q) ? [z.sourceNodeId] : [];
      }), B = em(
        k,
        m.composerDraft,
        fl(m, h)
      );
      B && pn(
        B.sourceNodeId,
        m.id,
        B.targetParamKey
      );
    }
  }, [
    vn,
    ae.nodeById,
    pn,
    u,
    qt
  ]);
  const Mt = F(
    async (m) => {
      if (!o)
        return;
      const h = et.current.find(
        (Z) => Z.id === m
      );
      if (!h)
        return;
      const { sourceNodeId: k, targetNodeId: B } = gn(h), T = a.find((Z) => Z.id === k), z = a.find((Z) => Z.id === B), Q = Ji(
        z?.composerDraft,
        k
      );
      if (!(z?.type !== "power" || !z.power || !Q && !fr(T)))
        try {
          const Z = await Kt(z), A = va(
            z,
            Z.params || [],
            k
          ), oe = Ji(
            z.composerDraft,
            k,
            Z.params || []
          ), xe = Qs(z);
          if (io((he) => {
            const Te = new Map(he);
            return Te.set(B, Z.params || []), Te;
          }), lt(m), xe) {
            Ut({
              sourceNodeId: k,
              targetNodeId: B,
              sourceTitle: T?.title || "上游节点",
              targetTitle: z.title || z.power.name,
              params: A,
              selectedParamKey: oe?.purpose === "param" ? oe.targetParamKey : void 0,
              lyricsAvailable: !0,
              lyricsSelected: oe?.purpose === "storyboard_lyrics",
              editing: !0
            });
            return;
          }
          const _e = tm(A);
          if (_e.kind === "unavailable") {
            Ue("当前能力没有可用的文本参数");
            return;
          }
          if (_e.kind === "automatic") {
            oe?.targetParamKey !== _e.targetParamKey && pn(
              k,
              B,
              _e.targetParamKey
            );
            return;
          }
          Ut({
            sourceNodeId: k,
            targetNodeId: B,
            sourceTitle: T?.title || "上游节点",
            targetTitle: z.title || z.power.name,
            params: _e.params,
            selectedParamKey: oe?.targetParamKey,
            lyricsAvailable: !1,
            lyricsSelected: !1,
            editing: !0
          });
        } catch (Z) {
          Ue(
            Z instanceof Error ? Z.message : "参数列表加载失败"
          );
        }
    },
    [pn, o, Kt, a]
  ), As = F(
    (m) => {
      Mt(m);
    },
    [Mt]
  ), [Vn] = W(sh), nn = ce(() => (Vn.update(a, u), Vn), [Vn, a, u]), zr = ee([]), Gt = ce(() => {
    const m = new Map(
      zr.current.map((A) => [A.id, A])
    ), h = nn.get(v), k = nn.get(Bn), B = /* @__PURE__ */ new Set([
      ...h,
      ...k
    ]), T = h.size > 0 ? v : k.size > 0 ? Bn : "", z = er.map((A) => {
      const oe = Kv(
        A,
        ae.nodeById,
        Bn,
        v,
        dn,
        B,
        T
      );
      return qv(
        A,
        oe,
        Ee,
        As,
        m.get(A.id)
      );
    }), Q = zr.current, Z = z.length === Q.length && z.every((A, oe) => A === Q[oe]) ? Q : z;
    return zr.current = Z, Z;
  }, [
    er,
    ae,
    nn,
    Bn,
    Ee,
    As,
    dn,
    v
  ]), Ei = ce(
    () => [...Gt, ...Rt ? [Rt] : []],
    [Gt, Rt]
  ), on = F(
    (m) => {
      if (!o)
        return;
      let h = "", k = !1;
      for (const z of m)
        z.type === "select" && (k = !0, z.selected && (h = z.id));
      k && lt(h);
      const B = m.filter(
        (z) => z.type !== "select"
      );
      if (B.length === 0)
        return;
      const T = ng(B, Gt);
      qe(
        nm(
          et.current,
          new Set(Gt.map((z) => z.id)),
          Pv(T)
        )
      );
    },
    [qe, Gt, o]
  ), jn = Me((m, h, k) => {
    if (!a.some((T) => T.id === m) || !a.some((T) => T.id === h)) {
      Ue("节点已变化，请重新连接");
      return;
    }
    const B = Zn(et.current, m, h, a, k.mediaUsage);
    qe(
      Dt(a, B),
      k.draft ? { draftByNodeId: /* @__PURE__ */ new Map([[h, k.draft]]) } : void 0
    );
  }), Kn = Me(
    async (m, h) => {
      const k = et.current;
      if (k.some((oe) => (oe.logicalFrom || oe.from) === m && (oe.logicalTo || oe.to) === h)) return;
      const B = a.find((oe) => oe.id === m), T = a.find((oe) => oe.id === h), z = { source: B, target: T, nodes: a, edges: k, items: me };
      let Q = br(z), Z;
      if (T && Q.kind === "form") {
        try {
          Z = (await Kt(T)).params;
        } catch (oe) {
          Ue(ei(oe, "参数读取失败，未建立连线"));
          return;
        }
        if (!Tt.current) return;
        Q = br({ ...z, edges: et.current, params: Z });
      }
      if (Q.kind === "invalid" || Q.kind === "form" || !B || !T) {
        Ue(Q.kind === "invalid" ? Q.reason : "节点已变化，请重新连接");
        return;
      }
      Q.kind === "text" && Z && io((oe) => new Map(oe).set(T.id, Z));
      const A = ul(Q);
      if (!A && Q.kind !== "direct") {
        Ut({
          sourceNodeId: m,
          targetNodeId: h,
          sourceTitle: B.title,
          targetTitle: T.title,
          params: Q.kind === "text" ? Q.params : Q.options,
          mediaForm: Q.kind === "media" ? Z : void 0,
          mediaTargetModelId: Q.kind === "media" ? T.composerDraft?.selectedTargetId : void 0,
          lyricsAvailable: Q.kind === "text" && Q.lyricsAvailable,
          lyricsSelected: !1,
          editing: !1
        });
        return;
      }
      if (A?.kind === "text")
        pn(m, h, A.key);
      else if (A?.kind === "lyrics")
        Sn(m, h);
      else {
        const oe = Aa(Q, A, B, T);
        oe && jn(m, h, oe);
      }
    }
  ), Ds = F(
    (m) => {
      const h = $e;
      if (h) {
        if (Ut(null), h.mediaForm) {
          const k = a.find((Q) => Q.id === h.sourceNodeId), B = a.find((Q) => Q.id === h.targetNodeId);
          if (!k || !B || B.composerDraft?.selectedTargetId !== h.mediaTargetModelId) {
            Ue("节点或模型已变化，请重新连接");
            return;
          }
          const T = br({ source: k, target: B, nodes: a, edges: et.current, items: me, params: h.mediaForm }), z = Aa(T, { kind: "media", key: m }, k, B);
          if (!z) {
            Ue(T.kind === "invalid" ? T.reason : "该用途已不可用，请重新连接");
            return;
          }
          jn(k.id, B.id, z);
          return;
        }
        pn(
          h.sourceNodeId,
          h.targetNodeId,
          m
        );
      }
    },
    [me, jn, pn, a, $e]
  ), Ur = F(() => {
    const m = $e;
    m?.lyricsAvailable && (Ut(null), Sn(
      m.sourceNodeId,
      m.targetNodeId
    ));
  }, [Sn, $e]), Cn = F(() => {
    Ut(null);
  }, []), Ps = F(
    (m) => {
      o && (Nn.current = !0, !(!m.source || !m.target || m.source === m.target) && Kn(
        m.source || "",
        m.target || ""
      ));
    },
    [Kn, o]
  ), Es = F(
    (m, h) => {
      if (!o)
        return;
      const k = String(h?.nodeId || "");
      k && (zn.current = !0, N([]), cn(null)), Zt.current = k ? {
        nodeId: k,
        handleId: h?.handleId || null,
        handleType: h?.handleType || null
      } : null, Nn.current = !1, lt("");
    },
    [o, N]
  ), ne = F(
    (m) => {
      if (!o) {
        Zt.current = null, Nn.current = !1;
        return;
      }
      const h = Zt.current;
      if (Zt.current = null, h?.nodeId && typeof window < "u" && window.setTimeout(() => {
        zn.current = !1;
      }, 0), Nn.current) {
        Nn.current = !1;
        return;
      }
      if (!h?.nodeId)
        return;
      const k = Wv(m);
      k && (Wo.current = !0, S(
        k,
        Zr(Ce, k),
        h
      ));
    },
    [Ce, o, S]
  ), Oi = F(
    (m, h) => {
      o && (m.preventDefault(), m.stopPropagation(), cn(null), N([]), lt(h.id));
    },
    [o, N]
  );
  le(() => {
    if (!dn || typeof window > "u")
      return;
    function m(h) {
      !o || !Yd(h) || (h.preventDefault(), Ee(dn));
    }
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [o, Ee, dn]), le(() => {
    if (I.length === 0 || dn || typeof window > "u")
      return;
    function m(h) {
      if (!o || !Yd(h))
        return;
      const k = a.filter(
        (T) => ln.has(T.id)
      ), B = I.map((T) => Ge.get(T)).filter((T) => !!T);
      if (!(k.length === 0 && B.length === 0)) {
        if (h.preventDefault(), B.length > 0) {
          tn(B, k);
          return;
        }
        Br(k);
      }
    }
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [
    o,
    a,
    Br,
    tn,
    dn,
    I.length,
    I,
    ln,
    Ge
  ]);
  const We = F((m) => {
    ks(
      (h) => Vv(h, m) ? h : m
    );
  }, []), Lr = F(
    (m) => {
      if (!o)
        return !1;
      const h = a.find(
        (B) => B.id === m.source
      ), k = a.find(
        (B) => B.id === m.target
      );
      return Ma(h, k);
    },
    [o, a]
  ), H = F(
    (m, h) => {
      if (!o)
        return;
      if (Ge.has(h.id)) {
        We(null);
        return;
      }
      if (St.has(h.id)) {
        We(null);
        return;
      }
      const k = ae.nodeById.get(h.id);
      if (!k) {
        We(null);
        return;
      }
      const B = Ki(
        a,
        h.id,
        h.position
      ), T = B === h.position ? h : { ...h, position: B };
      if (k.type === "group") {
        const A = h.position.x - k.x, oe = h.position.y - k.y;
        ft(
          (xe) => xe.map((_e) => {
            const he = ae.nodeById.get(_e.id);
            return he?.groupId !== k.id ? _e : {
              ..._e,
              position: {
                x: he.x + A,
                y: he.y + oe
              }
            };
          })
        ), We(null);
        return;
      }
      if (Gt.some(
        (A) => A.source === h.id || A.target === h.id
      )) {
        We(null);
        return;
      }
      const Q = jv(
        T,
        yo,
        a
      );
      if (!Q) {
        We(null);
        return;
      }
      const Z = Lv(
        k,
        Q.domainNode
      );
      if (!Z) {
        We(null);
        return;
      }
      We($v(Z));
    },
    [
      ae.nodeById,
      Gt,
      yo,
      o,
      St,
      a,
      ft,
      Ge,
      We
    ]
  ), $r = F(
    (m, h) => {
      if (!o) {
        it(""), We(null);
        return;
      }
      if (Ge.has(h.id)) {
        const z = Zc(
          a,
          h.id,
          h.position
        );
        z !== a && re(z), it(""), We(null);
        return;
      }
      if (St.has(h.id)) {
        it(""), We(null);
        return;
      }
      const k = a.find((z) => z.id === h.id);
      let B = !1;
      if (k) {
        const z = Ki(
          a,
          h.id,
          h.position
        ), Q = Zc(a, h.id, z), Z = ai(
          Q,
          h.id,
          z
        );
        B = (k.groupId || "") !== (Z.find((oe) => oe.id === k.id)?.groupId || ""), Z !== a && re(Z);
        const A = Dt(Z, u);
        af(u, A) || qe(A);
      }
      if (it(""), B) {
        We(null);
        return;
      }
      if (!Rt) {
        We(null);
        return;
      }
      Gt.some(
        (z) => z.source === Rt.source && z.target === Rt.target
      ) || Kn(
        Rt.source,
        Rt.target
      ), We(null);
    },
    [
      u,
      Kn,
      qe,
      Gt,
      o,
      St,
      re,
      a,
      Rt,
      Ge,
      We
    ]
  ), Vr = F(
    (m) => {
      !o || m.button !== 2 || (Qt.current = !1, ww(m.target) && (wt.current = {
        pointerId: m.pointerId,
        start: { x: m.clientX, y: m.clientY },
        baseNodeIds: m.ctrlKey || m.metaKey ? [...I] : [],
        moved: !1,
        contextMenuHandled: !1
      }, m.preventDefault(), m.stopPropagation(), m.currentTarget.setPointerCapture?.(m.pointerId)));
    },
    [o, I]
  ), qn = F(
    (m) => {
      S(m, Zr(Ce, m));
    },
    [Ce, S]
  ), ye = F(
    (m) => {
      const h = wt.current;
      !o || !h && !Qt.current || (m.preventDefault(), m.stopPropagation(), Qt.current = !1, h && (h.contextMenuHandled = !0));
    },
    [o]
  ), ho = F(
    (m) => {
      const h = wt.current;
      if (!h || h.pointerId !== m.pointerId || !Ce || !Tt.current)
        return;
      const k = m.clientX - h.start.x, B = m.clientY - h.start.y;
      if (!h.moved && Math.hypot(k, B) < 5)
        return;
      h.moved = !0, m.preventDefault(), m.stopPropagation();
      const T = Tt.current.getBoundingClientRect();
      Go(
        vw(
          h.start,
          {
            x: m.clientX,
            y: m.clientY
          },
          T
        )
      );
      const z = bw(
        a,
        Zr(Ce, h.start),
        Zr(Ce, {
          x: m.clientX,
          y: m.clientY
        })
      );
      N(Nw(h.baseNodeIds, z)), lt(""), cn(null);
    },
    [Ce, a, N]
  ), Os = F(
    (m) => {
      const h = wt.current;
      if (!h || h.pointerId !== m.pointerId)
        return;
      wt.current = null, m.currentTarget.hasPointerCapture?.(m.pointerId) && m.currentTarget.releasePointerCapture(m.pointerId), Go(null);
      const k = !h.moved && m.type === "pointerup";
      Qt.current = !k && !h.contextMenuHandled, m.preventDefault(), m.stopPropagation(), k && h.contextMenuHandled && qn({
        x: m.clientX,
        y: m.clientY
      });
    },
    [qn]
  ), Fi = F(
    (m) => {
      if (o) {
        if (Wo.current) {
          Wo.current = !1;
          return;
        }
        N([]), lt(""), cn(null), !(!("detail" in m) || m.detail !== 2) && (m.preventDefault(), m.stopPropagation(), qn({ x: m.clientX, y: m.clientY }));
      }
    },
    [o, N, qn]
  ), Bi = F(
    (m) => {
      if (o) {
        if (m.preventDefault(), m.stopPropagation(), Qt.current) {
          Qt.current = !1;
          return;
        }
        qn({ x: m.clientX, y: m.clientY });
      }
    },
    [o, qn]
  ), Fs = F(
    (m, h) => {
      o && (m.preventDefault(), m.stopPropagation(), lt(""), ln.has(h.id) || N([h.id]), cn({
        nodeId: h.id,
        x: m.clientX,
        y: m.clientY
      }));
    },
    [o, N, ln]
  ), Ie = kt && a.find((m) => m.id === kt.nodeId) || null, Gn = kt && Ge.get(kt.nodeId) || null, wo = !!(Ie && St.has(Ie.id)), vo = Ie && Qv(Ie), mn = Ie && a.find(
    (m) => m.id === _h(a, Ie)
  ) || null, nr = Ie ? { x: Ie.x, y: Ie.y } : void 0;
  function pt() {
    cn(null);
  }
  function At() {
    vo && (re(
      a.map((m) => m.id === vo.id ? vo : m)
    ), pt());
  }
  function _t() {
    if (!(!o || !Ie)) {
      if (wo) {
        Ue("脚本托管节点不能复制，请在分镜脚本中修改结构"), pt();
        return;
      }
      x(
        Ie,
        nr ? { x: nr.x + 34, y: nr.y + 34 } : void 0
      ), pt();
    }
  }
  function rn() {
    if (!o || !Ie && !Gn)
      return;
    if (Gn) {
      const h = Gn;
      pt(), tn([h]);
      return;
    }
    if (!Ie)
      return;
    if (wo) {
      Ue(
        "脚本托管节点不能单独删除，请编辑分镜脚本或删除整个制作区"
      ), pt();
      return;
    }
    const m = Ie;
    pt(), Br([m]);
  }
  function rt() {
    Ie && (D(Ie), pt());
  }
  function jr() {
    mn && (D(
      mn,
      Sl(Ie)
    ), pt());
  }
  function Wn() {
    if (!Ie)
      return;
    const m = ay(Ie, a);
    if (!m) {
      pt();
      return;
    }
    Be(Ie.id, m), pt();
  }
  const Bs = F(() => {
    Ce?.fitView?.({ padding: 0.32, duration: 260, maxZoom: 0.9 });
  }, [Ce]), zs = F(
    (m) => {
      const h = _o(m);
      ot(h), Ce?.zoomTo?.(h, { duration: 120 });
    },
    [Ce, ot]
  ), or = F(() => {
    const m = _o(un + 0.12);
    ot(m), Ce?.zoomIn?.({ duration: 140 });
  }, [Ce, ot, un]), Us = F(() => {
    const m = _o(un - 0.12);
    ot(m), Ce?.zoomOut?.({ duration: 140 });
  }, [Ce, ot, un]), zi = F(() => {
    if (o) {
      if (zn.current) {
        zn.current = !1;
        return;
      }
      lt(""), cn(null);
    }
  }, [o]), Ls = F(
    (m, h) => {
      o && it(h.id);
    },
    [o]
  ), rr = F((m, h) => {
    jo(h.id);
    const k = h.type === "workSpace" ? h.data.sourceNode : null;
    k && Oa(k) && Tm();
  }, []), bo = F(() => {
    jo("");
  }, []), He = F(
    (m) => {
      const h = m;
      Tr(h), l.x != null && l.y != null && l.zoom != null ? (h.setViewport?.({
        x: l.x,
        y: l.y,
        zoom: l.zoom
      }), ot(l.zoom)) : ot(h.getZoom?.() || 1);
    },
    [ot, l.x, l.y, l.zoom]
  ), Kr = F(
    (m, h) => {
      xs(h.zoom);
    },
    [xs]
  ), $s = F(
    (m, h) => {
      ot(h.zoom), j({
        x: h.x,
        y: h.y,
        zoom: h.zoom
      });
    },
    [ot, j]
  ), Ui = F(() => {
    Di((m) => !m);
  }, []), qr = F(() => {
    Pi((m) => !m);
  }, []), Li = [
    "ws-canvas-wrap",
    an ? "is-dragging" : "",
    Dr ? "is-selecting" : "",
    wn ? "is-resizing" : "",
    o ? "is-interactive" : "is-passive",
    n === "result" ? "is-result-mode" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ U(
    "section",
    {
      ref: Tt,
      className: Li,
      style: gb(un),
      onPointerDownCapture: Vr,
      onPointerMoveCapture: ho,
      onPointerUpCapture: Os,
      onPointerCancelCapture: Os,
      onContextMenuCapture: ye,
      children: [
        /* @__PURE__ */ f(
          xo,
          {
            message: Mr,
            onDismiss: () => Ue(""),
            floating: !0
          }
        ),
        /* @__PURE__ */ f(qm, { root: Tt, children: /* @__PURE__ */ f(
          og,
          {
            nodes: yo,
            edges: Ei,
            onlyRenderVisibleElements: !0,
            defaultViewport: l.x != null && l.y != null && l.zoom != null ? { x: l.x, y: l.y, zoom: l.zoom } : void 0,
            nodeTypes: Iw,
            edgeTypes: Cw,
            onNodesChange: tr,
            onEdgesChange: on,
            onConnect: Ps,
            onConnectStart: Es,
            onConnectEnd: ne,
            isValidConnection: Lr,
            connectionLineStyle: _w,
            onEdgeClick: Oi,
            onNodeClick: zi,
            onNodeContextMenu: Fs,
            onNodeDragStart: Ls,
            onNodeDrag: H,
            onNodeDragStop: $r,
            onNodeMouseEnter: rr,
            onNodeMouseLeave: bo,
            onInit: He,
            onMove: Kr,
            onMoveEnd: $s,
            onPaneClick: Fi,
            onPaneContextMenu: Bi,
            nodesDraggable: o,
            nodesConnectable: o,
            nodesFocusable: o,
            edgesFocusable: o,
            elementsSelectable: o,
            deleteKeyCode: null,
            multiSelectionKeyCode: kw,
            panOnDrag: o,
            panOnScroll: !1,
            zoomOnScroll: o,
            zoomOnPinch: o,
            snapToGrid: ao,
            snapGrid: Rw,
            zoomOnDoubleClick: !1,
            minZoom: 0.35,
            maxZoom: 1.45,
            defaultEdgeOptions: xw,
            fitView: l.zoom == null,
            fitViewOptions: Tw,
            children: o && bn && a.length > 0 ? /* @__PURE__ */ f(
              rg,
              {
                position: "bottom-left",
                pannable: !0,
                zoomable: !0,
                nodeColor: kb
              }
            ) : null
          }
        ) }),
        Dr ? /* @__PURE__ */ f(
          "div",
          {
            className: "ws-canvas-selection-marquee",
            style: Dr,
            "aria-hidden": "true"
          }
        ) : null,
        /* @__PURE__ */ f(
          Ky,
          {
            canvasCount: s,
            activeCanvasName: r,
            canvasManagerOpen: i,
            showViewTools: o,
            showMiniMap: bn,
            snapToGrid: ao,
            zoom: un,
            onOpenCanvasManager: c,
            onToggleMiniMap: Ui,
            onToggleSnap: qr,
            onReset: Bs,
            onZoomIn: or,
            onZoomOut: Us,
            onZoomChange: zs
          }
        ),
        o && a.length === 0 ? /* @__PURE__ */ U("div", { className: "ws-empty-note", role: "note", children: [
          /* @__PURE__ */ U("span", { className: "ws-empty-action", children: [
            /* @__PURE__ */ f(Du, { size: 16 }),
            /* @__PURE__ */ f("strong", { children: "双击屏幕" })
          ] }),
          /* @__PURE__ */ f("span", { className: "ws-empty-copy", children: "画布自由生成" })
        ] }) : null,
        o && kt && (Ie || Gn) ? /* @__PURE__ */ f(
          jy,
          {
            point: kt,
            canShowDetail: !!(Ie && Ft(Ie)),
            canCopy: !!(Ie && !wo),
            canDelete: !!(Gn || !wo),
            canEditStructure: !!(mn && mn.id !== Ie?.id),
            canResetStoryboardPrompt: !!(Ie && Hu(Ie)),
            onClose: pt,
            onCopy: _t,
            onDelete: rn,
            onDetail: rt,
            onEditStructure: jr,
            onResetStoryboardPrompt: Wn,
            onRestoreAutoSize: vo ? At : void 0
          }
        ) : null,
        $e ? /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载参数绑定", overlay: !0 }),
            children: /* @__PURE__ */ f(
              ku,
              {
                sourceTitle: $e.sourceTitle,
                targetTitle: $e.targetTitle,
                params: $e.params,
                media: !!$e.mediaForm,
                selectedParamKey: $e.selectedParamKey,
                lyricsAvailable: $e.lyricsAvailable,
                lyricsSelected: $e.lyricsSelected,
                editing: $e.editing,
                onClose: Cn,
                onSelect: Ds,
                onSelectLyrics: Ur
              }
            )
          }
        ) : null
      ]
    }
  );
});
function Ow({
  request: e,
  onClose: t,
  onError: n
}) {
  const [o, s] = W(!1);
  async function r() {
    if (o)
      return;
    s(!0);
    const i = e.onConfirm;
    t();
    try {
      Promise.resolve(i()).catch((c) => {
        n(c instanceof Error ? c.message : "操作失败");
      });
    } catch (c) {
      n(c instanceof Error ? c.message : "操作失败");
    }
  }
  return /* @__PURE__ */ f(
    "div",
    {
      className: "ws-confirm-backdrop",
      role: "dialog",
      "aria-modal": "true",
      onMouseDown: t,
      children: /* @__PURE__ */ U(
        "section",
        {
          className: "ws-confirm-card",
          onMouseDown: (i) => i.stopPropagation(),
          children: [
            /* @__PURE__ */ U("div", { className: "ws-confirm-copy", children: [
              /* @__PURE__ */ f("h3", { children: e.title }),
              /* @__PURE__ */ f("p", { children: e.description })
            ] }),
            /* @__PURE__ */ U("div", { className: "ws-confirm-actions", children: [
              /* @__PURE__ */ f("button", { type: "button", disabled: o, onClick: t, children: "取消" }),
              /* @__PURE__ */ f(
                "button",
                {
                  type: "button",
                  className: e.tone === "danger" ? "is-danger" : "is-primary",
                  disabled: o,
                  onClick: () => {
                    r();
                  },
                  children: o ? "处理中..." : e.confirmText || "确认"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function $d(e, t) {
  return Object.keys(t).length === 0 ? e : {
    ...e,
    nodes: e.nodes.map((n) => {
      const o = t[n.id];
      return o ? { ...n, ...o } : n;
    })
  };
}
function Fw(e, t, n) {
  const o = e[t];
  if (!o)
    return e;
  const s = Object.keys(n);
  if (!s.some(
    (c) => Object.prototype.hasOwnProperty.call(o, c)
  ))
    return e;
  const r = { ...o };
  for (const c of s)
    delete r[c];
  const i = { ...e };
  return Object.keys(r).length === 0 ? delete i[t] : i[t] = r, i;
}
function Vl(e, t, n, o = e.length) {
  const s = Math.min(
    ko,
    Math.max(2, e.length, o)
  );
  return {
    type: "storyboard_grid",
    version: Math.max(1, Number(t?.version || 1)),
    title: Fe(t?.title, n, "宫格图片"),
    summary: t?.summary || "",
    frames: Array.from(
      { length: s },
      (r, i) => e[i] ? Kl(e[i], i) : jl(i)
    )
  };
}
function Bw(e, t, n, o) {
  if (t < 0 || t >= ko || (e?.frames.length || 0) > ko)
    return null;
  const s = e || Vl([], null, o, t + 1), r = Math.min(
    ko,
    Math.max(2, s.frames.length, t + 1)
  ), i = Kl(n, t);
  return {
    ...s,
    frames: Array.from(
      { length: r },
      (c, a) => s.frames[a] || jl(a)
    ).map(
      (c, a) => a === t ? {
        ...c,
        image: i.image,
        status: "success",
        error: "",
        assetID: i.assetID,
        assetVersionID: i.assetVersionID
      } : c
    )
  };
}
function jl(e) {
  const t = e + 1;
  return {
    id: `frame-${String(t).padStart(2, "0")}`,
    order: t,
    title: `画面 ${String(t).padStart(2, "0")}`,
    description: "",
    prompt: "",
    status: "pending",
    image: "",
    error: "",
    assetID: 0,
    assetVersionID: 0
  };
}
function Kl(e, t) {
  const n = t + 1;
  return {
    id: `frame-${String(n).padStart(2, "0")}`,
    order: n,
    title: e.name || `画面 ${String(n).padStart(2, "0")}`,
    description: "",
    prompt: "",
    status: "success",
    image: $a(e.version?.content, "image")[0] || "",
    error: "",
    assetID: e.libraryType === "asset" ? e.id : 0,
    assetVersionID: e.libraryType === "asset" ? e.versionID : 0
  };
}
function eo(e, t, n) {
  const o = Oe(t, "asset"), s = Uo(o) ? Qr(o) : void 0, r = Et(
    Oe(t, "output"),
    Oe(t, "asset", "version", "content"),
    Oe(t, "version", "content"),
    Oe(t, "result", "output"),
    Oe(t, "result", "asset", "version", "content"),
    Oe(t, "data", "output"),
    Oe(t, "data", "content"),
    Oe(t, "data", "result"),
    Oe(t, "data")
  ), i = e.type === "agent" && r != null ? je(r) : yi(r) || Bt(r), c = e.type === "power" && to(e.power, e.kind, e.outputType).viewMode === "storyboard" ? Nt([
    r,
    Oe(t, "asset", "version", "content"),
    Oe(t, "version", "content"),
    Oe(t, "result"),
    i
  ]) : null, a = e.type === "power" && Tp(e.power, e.kind, e.outputType) ? Va([
    r,
    Oe(t, "asset", "version", "content"),
    Oe(t, "version", "content"),
    Oe(t, "result"),
    i
  ]) : null, u = Fe(
    String(Oe(t, "asset", "kind") || ""),
    String(Oe(t, "kind") || ""),
    Ti(e, i)
  ), l = oo(i, u), y = Ht(i, ""), v = e.type === "power" && to(e.power, e.kind, e.outputType).viewMode === "writing" ? [s?.version?.content, r, i].map(
    (x) => yp(x)?.document || fa(x)
  ).find(Boolean) : null, I = Fe(
    v?.title,
    a?.title,
    c?.title
  ), N = Yr(n), S = Yr(a?.summary) || Yr(c?.summary) || Yr(l.text) || Yr(y) || (N ? `已按提示生成：${N}` : "生成完成");
  return {
    ...I && e.titleMode === "auto" ? { title: I } : {},
    description: S,
    resultRef: ec(t),
    resultOutput: a || c || i,
    asset: s || e.asset,
    kind: s?.kind || e.power?.kind || e.kind
  };
}
function Yr(e) {
  const t = Fe(e);
  return Dn(t) ? "" : t;
}
function yr(e, t) {
  const n = t.version?.content;
  return {
    ...eo(
      e,
      {
        asset: t,
        output: n
      },
      Fg(n)
    ),
    asset: t
  };
}
function ws(e) {
  return za(e.composerDraft);
}
function zw(e) {
  const t = ws(e);
  return e.type !== "power" && e.type !== "agent" ? e : {
    ...e,
    composerDraft: {
      ...e.composerDraft,
      prompt: t.prompt,
      promptContent: t.promptContent,
      paramValues: t.paramValues,
      selectedTargetId: t.selectedTargetId,
      multiImageMode: t.multiImageMode
    }
  };
}
function Sc(e, t) {
  const n = ah(e, t);
  return {
    ...n,
    id: Uw(e, t, n.id)
  };
}
function Uw(e, t, n) {
  const o = Number(t.approval?.id || 0);
  if (o > 0)
    return `${e.id}:${o}`;
  const s = String(t.interaction?.interaction?.id || "");
  if (s)
    return `${e.id}:${s}`;
  const r = di({
    title: t.title,
    fields: (t.fields || []).map((i) => i.key),
    content: t.approval?.content
  });
  return r ? `${e.id}:feedback:${Zl(r)}` : n;
}
function Ca(e, t) {
  const n = Number(t.prompt?.approval?.id || 0), o = e.findIndex(
    (s) => s.id === t.id || n > 0 && Number(s.prompt?.approval?.id || 0) === n
  );
  return o < 0 ? [...e, t] : e.map((s, r) => {
    if (r !== o)
      return s;
    const i = s.status === "submitted", c = s.values || s.prompt?.values || t.values;
    return {
      ...s,
      title: t.title,
      description: t.description,
      prompt: {
        ...t.prompt,
        values: c || t.prompt.values || {}
      },
      values: s.values,
      status: i ? s.status : t.status,
      submittedAt: s.submittedAt
    };
  });
}
const _a = 3e3, Lw = 80;
async function oa(e) {
  e.consumerSignal?.throwIfAborted();
  const t = fv(e.startNode.id), n = /* @__PURE__ */ new Set();
  let o = "0-0";
  const s = {
    id: e.canvasId,
    name: "",
    sort: 0,
    status: 1,
    assetCateId: Number(e.assetCate.id || 0),
    nextNodeNo: Oo(e.nodes),
    nodes: e.nodes,
    edges: e.edges,
    viewport: e.viewport || {},
    updatedAt: e.canvasUpdatedAt
  };
  await e.flushCanvasSave?.(s), e.consumerSignal?.throwIfAborted();
  let r = await cp({
    projectId: e.projectId,
    canvasId: e.canvasId,
    assetCateId: Number(e.assetCate.id || 0),
    startNodeId: e.startNode.id,
    requestId: t,
    singleNode: e.singleNode,
    targetNodeIds: e.targetNodeIds,
    executionScope: e.executionScope,
    canvas: s,
    runInput: {
      ...e.runInput || {},
      start_node_id: e.startNode.id
    }
  });
  e.consumerSignal?.throwIfAborted(), Ra(e, Fo(r));
  for (let i = 0; i < 8; i += 1) {
    const c = await $w(
      e,
      r,
      o,
      (l) => {
        ef(
          e,
          l,
          n
        ), Hl(e, l);
      },
      (l) => {
        o = l;
      }
    );
    e.canvasRun = c, Ra(e, c), is(e, c);
    const a = Number(c.executed || 0);
    !e.singleNode && e.patchStartNodeResult !== !1 && e.onNodeResult(
      e.startNode.id,
      Xv(
        c,
        Iv(c, a)
      )
    );
    const u = String(c.status || "").toLowerCase();
    if (u !== "waiting") {
      if (_c(e, c), u === "fail" || u === "error")
        throw new Error(Iu(c));
      if (u === "canceled" || u === "cancelled")
        throw new Error("画布运行已取消");
      return;
    }
    await gv(e, c), r = {
      ...c,
      status: "running",
      pending_node: null
    };
  }
  throw new Error("画布运行多次等待反馈，请稍后继续");
}
function Ra(e, t) {
  const n = {
    ...t,
    canvas_id: Number(t.canvas_id || e.canvasId),
    asset_cate_id: Number(t.asset_cate_id || e.assetCate.id || 0),
    start_node_id: String(t.start_node_id || e.startNode.id),
    execution_scope: String(t.execution_scope || e.executionScope || "")
  };
  e.canvasRun = n, e.onCanvasRunChange?.(n);
}
async function $w(e, t, n, o, s) {
  e.consumerSignal?.throwIfAborted();
  let r = ka(
    e,
    Fo(t)
  );
  if (o(r.node_results || []), is(e, r), r.status !== "running" && r.status !== "pending")
    return r;
  const i = String(r.request_id || "");
  if (!i) return r;
  const c = new AbortController();
  let a = !1, u = n, l, y;
  const v = new Promise((D, $) => {
    l = D, y = $;
  }), I = () => {
    a || (a = !0, y(e.consumerSignal?.reason)), c.abort();
  }, N = (D) => {
    if (a || e.consumerSignal?.aborted) return;
    const $ = Cc(r, D);
    if (r = $.detailsPending ? $ : ka(e, $), Ra(e, r), r.detailsPending) {
      is(e, r), Mn(r.status) && (os(e, Eo(r), !1), _c(e, r), c.abort());
      return;
    }
    o(r.node_results || []), is(e, r), !(r.status === "running" || r.status === "pending") && (a = !0, l(r), c.abort());
  }, S = e.subscribeRun(i, N);
  e.consumerSignal?.addEventListener("abort", I, {
    once: !0
  }), e.consumerSignal?.aborted && I();
  const x = {
    ...e,
    canUpdateNode: (D) => !c.signal.aborted && !e.consumerSignal?.aborted && !ss(r).has(D) && ct(e, r, D)
  };
  (async () => {
    for (; !c.signal.aborted; ) {
      try {
        const D = await Vw(
          e,
          i,
          u,
          ($) => {
            if (a || e.consumerSignal?.aborted) return;
            $.stream_id && (u = $.stream_id, s(u)), os(
              x,
              Eo(r),
              !1
            );
            const P = Gl($, e);
            if (P) N(P);
            else {
              const V = String(
                $.output?.node_key || $.output?.node_id || ""
              );
              (!V || ct(e, r, V)) && Wl(x, $);
            }
          },
          c.signal
        );
        D && N(D);
      } catch {
        if (c.signal.aborted) return;
      }
      if (c.signal.aborted) return;
      os(
        x,
        Eo(r),
        !0
      ), await ql(
        _a,
        c.signal
      );
    }
  })().catch((D) => {
    c.signal.aborted && r.detailsPending && Mn(r.status) || a || (a = !0, y(D));
  });
  try {
    return await v;
  } finally {
    S(), e.consumerSignal?.removeEventListener("abort", I), c.abort(), e.consumerSignal?.aborted || e.runningNodeBatcher?.flush();
  }
}
function os(e, t, n) {
  const o = [...t];
  e.setRunningNode?.((s) => {
    let r = s;
    for (const i of o) {
      const c = s[i];
      !c || e.canUpdateNode?.(i) === !1 || c.status !== "running" || !!c.reconnecting === n || (r === s && (r = { ...s }), r[i] = { ...c, reconnecting: n });
    }
    return r;
  });
}
function ql(e, t) {
  return new Promise((n, o) => {
    const s = () => {
      window.clearTimeout(r), t?.removeEventListener("abort", s), o(t?.reason);
    }, r = window.setTimeout(() => {
      t?.removeEventListener("abort", s), n();
    }, e);
    t?.addEventListener("abort", s, { once: !0 }), t?.aborted && s();
  });
}
async function Vw(e, t, n, o, s) {
  let r = null;
  return await xu({
    projectId: e.projectId,
    requestId: t,
    lastId: n,
    signal: s,
    onFrame: (i) => {
      if (o(i), String(i.type || "").toLowerCase() === "result") {
        if (jw(i))
          throw new Error(i.msg || "画布流返回失败");
        r = ka(
          e,
          Fo(i.output || {})
        );
      }
    }
  }), r;
}
function jw(e) {
  return Number(e.status || 0) === 2;
}
function ka(e, t) {
  if (!e.singleNode || Kw(e))
    return t;
  const n = (t.node_results || []).find(
    (a) => a.node_key === e.startNode.id
  ), o = String(t.status || n?.status || "");
  if (n && (o !== "waiting" || t.pending_node))
    return t;
  const s = qw(t), r = Et(n?.output, t.output), i = {
    execution_id: Number(t.execution_id || n?.execution_id || 0),
    node_key: e.startNode.id,
    node_type: e.startNode.type,
    node_run_id: Number(n?.node_run_id || 0),
    run_id: Number(t.run_id || n?.run_id || 0),
    request_id: String(t.request_id || n?.request_id || ""),
    status: o || "success",
    error: n?.error || t.error,
    output: r,
    asset: n?.asset,
    version: n?.version,
    result: {
      ...n?.result || {},
      run_id: t.run_id,
      request_id: t.request_id,
      flow_run_id: t.flow_run_id,
      release_id: t.release_id,
      status: o || "success",
      error: n?.error || t.error,
      output: r,
      approval: s
    },
    approval: Et(n?.approval, s),
    interaction: Et(
      n?.interaction,
      Po(n?.result),
      Po(t.pending_node),
      Po(t.output)
    ),
    persists_result: !!n?.persists_result,
    agent_run_id: Number(n?.agent_run_id || 0)
  }, c = [
    ...(t.node_results || []).filter(
      (a) => a.node_key !== e.startNode.id
    ),
    i
  ];
  return {
    ...t,
    node_results: c,
    pending_node: o === "waiting" ? {
      ...i,
      status: "waiting",
      approval: i.approval,
      interaction: i.interaction
    } : t.pending_node
  };
}
function Kw(e) {
  return e.singleNode && e.startNode.type === "group";
}
function qw(e) {
  const t = vi(e.output), n = vi(t.data);
  return (Array.isArray(e.approvals) ? e.approvals : Array.isArray(t.approvals) ? t.approvals : Array.isArray(n.approvals) ? n.approvals : []).find(
    (s) => Uo(s) && (s.status === "pending" || s.decision === "pending")
  );
}
function Gl(e, t) {
  if (String(e.type || "").toLowerCase() === "result")
    return Fo(e.output || {});
  const n = e.output || {}, o = String(n.event || "");
  if (String(n.scope || "") === "canvas_child" && o !== "waiting" || o !== "node_finished" && o !== "waiting")
    return null;
  const s = Gw(n, {
    requireDisplayableResult: o !== "waiting",
    node: t?.nodes.find(
      (r) => r.id === String(n.node_key || n.node_id || "")
    )
  });
  return s ? {
    execution_id: Number(n.execution_id || 0),
    request_id: String(e.request_id || n.parent_request_id || ""),
    run_id: Number(n.parent_run_id || n.run_id || 0),
    flow_run_id: Number(n.parent_flow_run_id || n.flow_run_id || 0),
    release_id: Number(n.release_id || 0),
    status: o === "waiting" ? "waiting" : "running",
    node_results: [s],
    pending_node: o === "waiting" ? s : null
  } : null;
}
function Gw(e, t = {}) {
  const n = String(e.node_key || e.node_id || "");
  if (!n)
    return null;
  const o = e.output, s = Uo(o) ? o : {}, r = im(s, n);
  if (!r)
    return null;
  const i = r;
  return t.requireDisplayableResult && !Hw(e, i, t.node) ? null : {
    ...r,
    node_key: n,
    execution_id: Number(
      e.execution_id || r.execution_id || s.execution_id || 0
    ),
    node_type: String(e.node_type || r.node_type || ""),
    node_run_id: Number(e.node_run_id || r.node_run_id || 0),
    run_id: Number(e.run_id || r.run_id || s.run_id || 0),
    request_id: String(
      e.request_id || r.request_id || s.request_id || ""
    ),
    child_run_id: Number(
      e.child_run_id || r.child_run_id || s.child_run_id || 0
    ),
    child_request_id: String(
      e.child_request_id || r.child_request_id || s.child_request_id || ""
    ),
    status: String(e.status || r.status || ""),
    error: String(e.error || r.error || s.error || ""),
    output: r.output ?? s.output ?? o,
    asset: r.asset ?? s.asset,
    version: r.version ?? s.version ?? r.asset?.version,
    result: r.result ?? r,
    approval: Et(
      r.approval,
      Ww(e, i)
    ),
    interaction: Et(
      e.interaction,
      r.interaction,
      Po(r)
    ),
    persists_result: !!(e.persists_result || r.persists_result),
    agent_run_id: Number(
      e.agent_run_id || r.agent_run_id || s.agent_run_id || 0
    ),
    runTiming: am(
      Et(e.run_timing, r.runTiming, s.run_timing)
    )
  };
}
function Ww(e, t) {
  const n = vi(t.result), o = Et(
    e.approval,
    t.approval,
    n.approval
  );
  if (o && typeof o == "object")
    return o;
  const s = Number(
    Et(
      e.approval_id,
      t.approval_id,
      n.approval_id
    ) || 0
  );
  return s > 0 ? { id: s } : void 0;
}
function Po(e, t = 0) {
  if (!e || typeof e != "object" || Array.isArray(e) || t > 6)
    return;
  const n = e;
  if (n.interaction && typeof n.interaction == "object" && !Array.isArray(n.interaction))
    return n.interaction;
  for (const s of ["result", "pending_node"]) {
    const r = Po(n[s], t + 1);
    if (r)
      return r;
  }
  const o = Array.isArray(n.node_results) ? n.node_results : [];
  for (const s of o) {
    const r = Po(s, t + 1);
    if (r)
      return r;
  }
}
function Hw(e, t, n) {
  if (e.persists_result || String(e.node_type || "") !== "function")
    return !0;
  const s = String(
    e.function_key || t.function_key || n?.functionOption?.key || ""
  ), r = Is(s);
  return r?.runsInBackend && !r.persistsResult ? !0 : !!(t.asset || t.version || Oe(t, "asset", "version") || Oe(t, "data", "asset") || Oe(t, "data", "version"));
}
function Wl(e, t) {
  if (!e.setRunningNode)
    return;
  const n = t.output || {}, o = String(n.event || ""), s = String(n.node_key || n.node_id || "");
  if (s) {
    if (o !== "node_output" && e.runningNodeBatcher?.flush(), o === "node_started") {
      e.setRunningNode((r) => {
        if (e.canUpdateNode?.(s) === !1) return r;
        const i = r[s];
        return {
          ...r,
          [s]: {
            ...i,
            ...Wa(i),
            nodeId: s,
            title: String(n.node_name || n.node_key || s),
            startedAt: qa({
              currentStartedAt: i?.startedAt
            }),
            status: "running",
            progress: Math.max(i?.progress || 0, 18)
          }
        };
      });
      return;
    }
    if (o === "node_output") {
      const r = (i) => {
        if (!i || i.status !== "running" || e.canUpdateNode?.(s) === !1)
          return i;
        const c = Vd(n.output), a = String(n.node_type || "").toLowerCase(), u = a === "power", l = a === "agent", y = Vd(c.meta), v = cm(
          Et(
            y.estimated_duration_ms,
            y.estimatedDurationMs
          )
        ), I = {
          ...i,
          progress: Math.max(i.progress, 72),
          estimatedDurationMs: v || i.estimatedDurationMs
        };
        return {
          ...u ? Rh(I, c) : I,
          agent: l ? Hm(i.agent, c) : i.agent
        };
      };
      e.runningNodeBatcher ? e.runningNodeBatcher.enqueue(s, r) : e.setRunningNode((i) => {
        const c = r(i[s]);
        return c === i[s] ? i : c ? { ...i, [s]: c } : Tu(i, s);
      });
    }
  }
}
function Jw(e, t, n, o) {
  const s = Gl(t), r = t.output || {}, i = String(r.event || ""), c = String(r.node_key || r.node_id || "");
  return !c || n.size > 0 && !n.has(c) || o.has(c) ? s : i === "node_finished" ? (o.add(c), e.runningNodeBatcher?.flush(), s) : (Wl(e, t), s);
}
function Vd(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? {} : e;
}
function Cc(e, t) {
  if (e.request_id && t.request_id && e.request_id !== t.request_id || e.run_id && t.run_id && e.run_id !== t.run_id || Mn(e.status) && !Mn(t.status))
    return e;
  const n = [...e.node_results || []], o = /* @__PURE__ */ new Map();
  n.forEach((s, r) => {
    const i = Ni(s);
    o.has(i) || o.set(i, r);
  });
  for (const s of t.node_results || []) {
    const r = Ni(s), i = o.get(r);
    i !== void 0 ? n[i] = s : (o.set(r, n.length), n.push(s));
  }
  return {
    ...e,
    ...t,
    execution_scope: t.execution_scope || e.execution_scope,
    detailsPending: !!t.detailsPending,
    node_runs: t.node_runs?.length ? t.node_runs : e.node_runs,
    execution_plan: t.execution_plan || e.execution_plan,
    node_results: n,
    pending_node: t.status === "waiting" ? t.pending_node || e.pending_node : t.pending_node || null
  };
}
function Hl(e, t) {
  if (!e.setRunningNode)
    return;
  const n = t.filter(
    (o) => Mn(o.status) && ct(e, e.canvasRun, o.node_key)
  );
  n.length !== 0 && (e.setRunningNode(
    (o) => Yw(e, o, n)
  ), rs(
    e,
    n.map((o) => o.node_key),
    650
  ));
}
function rs(e, t, n, o = e.canvasRun) {
  const s = /* @__PURE__ */ new Map();
  e.setRunningNode?.((r) => {
    for (const i of t) {
      const c = r[i];
      c && (c.status === "success" || c.status === "error") && ct(e, o, i) && s.set(i, c);
    }
    return r;
  }), window.setTimeout(() => {
    e.setRunningNode?.((r) => {
      let i = r;
      for (const [c, a] of s)
        r[c] !== a || !ct(e, o, c) || (i === r && (i = { ...r }), delete i[c]);
      return i;
    });
  }, n);
}
function Yw(e, t, n) {
  let o = !1;
  const s = { ...t };
  for (const r of n) {
    const i = r.node_key;
    if (!ct(e, e.canvasRun, i)) continue;
    const c = e.nodes.find((u) => u.id === i);
    if (r.status === "canceled") {
      s[i] && (delete s[i], o = !0);
      continue;
    }
    if (r.status === "waiting") {
      s[i] = {
        nodeId: i,
        title: c?.title || i,
        startedAt: qa({
          nodeRunTiming: r.runTiming,
          currentStartedAt: t[i]?.startedAt
        }),
        progress: 92,
        status: "waiting"
      }, o = !0;
      continue;
    }
    const a = s[i];
    a && (s[i] = {
      ...a,
      startedAt: r.runTiming?.startedAt || a.startedAt,
      finishedAt: r.runTiming?.finishedAt || Date.now(),
      progress: 100,
      status: r.status === "success" ? "success" : "error",
      reconnecting: !1,
      agent: c?.type === "agent" ? Wm(r.output) : a.agent
    }, o = !0);
  }
  return o ? s : t;
}
function _c(e, t, n) {
  if (!e.setRunningNode || t.status === "running" || t.status === "pending" || t.status === "waiting")
    return;
  if (t.status === "canceled") {
    e.setRunningNode((s) => {
      const r = jd(
        e,
        t,
        s,
        n
      );
      if (r.length === 0)
        return s;
      const i = { ...s };
      for (const c of r)
        delete i[c];
      return i;
    });
    return;
  }
  const o = t.status === "success" ? "success" : "error";
  e.setRunningNode((s) => {
    let r = !1;
    const i = { ...s }, c = jd(
      e,
      t,
      s,
      n
    );
    for (const a of c) {
      const u = i[a];
      u && (i[a] = {
        ...u,
        progress: o === "success" ? 100 : Math.max(u.progress, 92),
        status: o,
        reconnecting: !1
      }, r = !0);
    }
    return r ? i : s;
  }), rs(
    e,
    Jl(e, t).filter(
      (s) => s === xr(t) || !n || n.has(s)
    ),
    o === "success" ? 650 : 1200,
    t
  );
}
function jd(e, t, n, o) {
  const s = xr(t), r = new Set(
    Jl(e, t).filter(
      (i) => i === s || !o || o.has(i)
    )
  );
  return Object.keys(n).filter(
    (i) => r.has(i) && ct(e, t, i)
  );
}
function Xw(e, t, n) {
  if (!e.setRunningNode)
    return;
  const o = String(t.status || "").trim().toLowerCase();
  if (!["running", "pending", "waiting"].includes(o))
    return;
  const s = ss(t), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const y of t.node_runs || [])
    y.node_key && y.runTiming && i.set(String(y.node_key), y.runTiming);
  for (const y of t.node_results || [])
    y.node_key && y.runTiming && i.set(y.node_key, y.runTiming);
  const c = xr(t);
  let a = !1, u = "";
  for (const y of t.node_runs || []) {
    const v = String(y.node_key || "");
    if (!v || s.has(v) || n && !n.has(v))
      continue;
    a = !0;
    const I = String(y.status || "").trim().toLowerCase();
    I === "running" ? r.set(v, "running") : I === "waiting" ? r.set(v, "waiting") : I === "pending" && !u && (u = v);
  }
  const l = String(t.pending_node?.node_key || "");
  if (l && !s.has(l) && (!n || n.has(l)) && r.set(l, "waiting"), r.size === 0 && u && r.set(u, "running"), r.size === 0 && !a) {
    const y = By(
      t.start_node_id,
      c
    );
    y && !s.has(y) && (!n || n.has(y)) && r.set(
      y,
      o === "waiting" ? "waiting" : "running"
    );
  }
  c && r.set(
    c,
    o === "waiting" ? "waiting" : "running"
  ), r.size !== 0 && e.setRunningNode((y) => {
    let v = !1;
    const I = { ...y };
    for (const [N, S] of r) {
      if (!ct(e, t, N)) continue;
      const x = e.nodes.find((P) => P.id === N), M = N === c;
      if (!x && !M)
        continue;
      const D = y[N], $ = qa({
        nodeRunTiming: i.get(N),
        runCreatedAt: t.created_at,
        currentStartedAt: D?.startedAt
      });
      D?.status === S && D.startedAt === $ || (I[N] = {
        ...D,
        ...Wa(D),
        nodeId: N,
        title: M ? `${e.startNode.title || "分镜脚本"}制作区` : x?.title || N,
        startedAt: $,
        progress: S === "waiting" ? 92 : D?.progress || 0,
        status: S
      }, v = !0);
    }
    return v ? I : y;
  });
}
function Jl(e, t) {
  const n = new Set(Eo(t)), o = xr(t);
  return o && n.add(o), e.singleNode && n.add(e.startNode.id), [...n];
}
function Zw(e, t, n, o) {
  const s = new Set(
    e.memberNodeIds.filter(
      (i) => Pt(n[i])
    )
  );
  if (s.size === 0 && t) {
    for (const i of t.node_runs || []) {
      const c = String(i.status || "").trim().toLowerCase();
      (c === "running" || c === "waiting") && s.add(String(i.node_key || ""));
    }
    s.size === 0 && t.pending_node?.node_key && s.add(t.pending_node.node_key);
  }
  const r = [...s].filter(Boolean).map((i) => o.get(i)?.title || i).filter((i, c, a) => a.indexOf(i) === c);
  return r.length > 1 ? `${r[0]} 等 ${r.length} 个节点` : r[0] || "";
}
function Qw(e, t, n) {
  if (n)
    return "停止中";
  const o = String(e?.status || "").trim().toLowerCase();
  if (Pt(t) || e && Tn(e))
    return t?.status === "waiting" || o === "waiting" ? "等待反馈" : "执行中";
  if (t?.status === "error")
    return "启动失败";
  switch (o) {
    case "success":
      return "已完成";
    case "fail":
    case "failed":
    case "error":
      return "执行失败";
    case "canceled":
    case "cancelled":
      return "已停止";
    default:
      return "";
  }
}
function ev({
  frame: e,
  edges: t,
  nodeById: n,
  groupMembersById: o,
  runBlockedReasonByNodeId: s,
  runningNodes: r,
  activeRunByStartNodeId: i,
  stoppingCanvasRunKeys: c,
  hasResult: a,
  onRunGroup: u,
  onRunNode: l,
  onStopRun: y,
  onOpenNode: v,
  projectNode: I,
  reuse: N,
  projectionDependencies: S
}) {
  const x = new Set(
    [...ja([...n.values()], t, e.sourceNodeId).values()].map((P) => P.groupId)
  ), M = e.memberNodeIds.some((P) => {
    const V = n.get(P);
    return V?.type === "group" && V.group?.origin === "script" && V.group.syncKey === "shots";
  }), D = [.../* @__PURE__ */ new Set([...e.memberNodeIds, ...x])].map((P) => n.get(P)).filter(
    (P) => P?.type === "group" && P.group?.origin === "script" && !(M && P.group.syncKey === "shot_images") && (x.size === 0 || !["characters", "scenes", "props"].includes(P.group.syncKey || "") || x.has(P.id))
  ).map((P) => {
    const V = o.get(P.id) || es;
    return Kd({
      executionNode: P,
      members: V,
      runBlockedReasonByNodeId: s,
      runningNodes: r,
      activeRunByStartNodeId: i,
      stoppingCanvasRunKeys: c,
      hasResult: a,
      onRun: () => u(P.id),
      onStopRun: y,
      onOpenNode: v,
      projectNode: I,
      reuse: N,
      projectionDependencies: S
    });
  }), $ = e.workNodeIds.map((P) => n.get(P)).find((P) => P?.storyboardItem?.itemType === "video_compose");
  return $ && D.push(
    Kd({
      executionNode: $,
      members: [$],
      runBlockedReasonByNodeId: s,
      runningNodes: r,
      activeRunByStartNodeId: i,
      stoppingCanvasRunKeys: c,
      hasResult: a,
      onRun: () => l($.id),
      onStopRun: y,
      onOpenNode: v,
      projectNode: I,
      reuse: N,
      projectionDependencies: S
    })
  ), D;
}
function Kd({
  executionNode: e,
  members: t,
  runBlockedReasonByNodeId: n,
  runningNodes: o,
  activeRunByStartNodeId: s,
  stoppingCanvasRunKeys: r,
  hasResult: i,
  onRun: c,
  onStopRun: a,
  onOpenNode: u,
  projectNode: l,
  reuse: y,
  projectionDependencies: v
}) {
  const I = s.get(e.id), N = !!(I && r.has(bt(I)));
  return y(
    "group",
    e.id,
    [
      e,
      ...t,
      t.length,
      I,
      N,
      n.get(e.id),
      o[e.id],
      ...t.flatMap((S) => [o[S.id], i(S)]),
      a,
      u,
      ...v(t)
    ],
    () => {
      const S = ac({
        members: t,
        runningNodes: o,
        groupState: o[e.id],
        hasResult: i
      }), x = String(I?.status || "").trim().toLowerCase(), M = I && S.status === "idle" ? x === "waiting" ? "waiting" : "running" : S.status, D = M === "running" || M === "waiting", $ = S.runnableCount === 0, P = D ? "" : n.get(e.id) || ($ ? "当前分组未配置可用能力" : "");
      return {
        id: e.id,
        title: e.title || "未命名分组",
        speechGroup: e.group?.syncKey === "speech",
        materialType: { characters: "character", scenes: "scene", props: "prop" }[e.group?.syncKey],
        memberCount: S.memberCount,
        runnableCount: S.runnableCount,
        completedCount: S.completedCount,
        failedCount: S.failedCount,
        status: M,
        runBlockedReason: P,
        stopping: N,
        results: t.map(
          (V) => tv(
            V,
            o[V.id],
            i(V),
            u,
            l,
            y
          )
        ),
        onRun: !D && !P ? c : void 0,
        onStop: I ? () => a(e.id) : void 0
      };
    }
  );
}
function tv(e, t, n, o, s, r) {
  const i = s(e), c = nv(t, n);
  return r("result", e.id, [i, c, o], () => ({
    nodeId: e.id,
    status: c,
    node: i,
    onOpen: () => o(e.id)
  }));
}
function nv(e, t) {
  return e?.status === "running" ? "running" : e?.status === "waiting" ? "waiting" : e?.status === "error" ? "error" : t ? "complete" : "pending";
}
function xr(e) {
  if (String(e.execution_scope || "").trim() !== "storyboard_frame")
    return "";
  const t = String(e.start_node_id || "").trim();
  return t ? fc(t) : "";
}
function Zs(e, t) {
  const n = Number(e.canvas_id || 0);
  if (n > 0) return n === t.id;
  const o = Number(e.asset_cate_id || 0);
  return o === 0 || o === t.assetCateId;
}
function Eo(e) {
  const t = /* @__PURE__ */ new Set(), n = String(e.start_node_id || "");
  n && t.add(n);
  for (const o of e.target_node_ids || [])
    t.add(o);
  for (const o of e.node_runs || [])
    o.node_key && t.add(o.node_key);
  for (const o of e.node_results || [])
    o.node_key && t.add(o.node_key);
  for (const o of e.execution_plan?.nodes || [])
    o.id && t.add(o.id);
  return [...t];
}
function ss(e) {
  return new Set(
    (e.node_results || []).filter(
      (t) => Mn(Rr(t))
    ).map((t) => t.node_key).filter(Boolean)
  );
}
function ov(e) {
  return Yl(e).map((t) => t.run);
}
function rv(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    Tn(n) && t.set(bt(n), n);
  return [...t.values()];
}
function sv(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const o = String(n.status || "").trim();
    if (o)
      for (const s of bi(n))
        t.set(s, o);
  }
  return t;
}
function iv(e, t) {
  for (const n of bi(t)) {
    const o = e.get(n);
    if (o)
      return o;
  }
  return "";
}
function bi(e) {
  const t = [];
  Number(e.execution_id || 0) > 0 && t.push(`execution:${Number(e.execution_id)}`), Number(e.run_id || 0) > 0 && t.push(`run:${Number(e.run_id)}`);
  const n = String(e.request_id || "").trim();
  return n && t.push(`request:${n}`), t;
}
function Yl(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const o of e) {
    const s = /* @__PURE__ */ new Set();
    for (const r of Eo(o))
      t.has(r) || (t.add(r), s.add(r));
    s.size !== 0 && Tn(o) && n.push({ run: o, managedNodeIds: s });
  }
  return n;
}
function Xr(e) {
  return e.map(Xl).filter((t) => !!t);
}
function Xl(e) {
  const t = Fo(e);
  return t.run_id || t.request_id ? t : null;
}
function av(e, t, n) {
  const o = new Map(t.map((r) => [bt(r), r])), s = /* @__PURE__ */ new Set();
  for (const r of e) {
    const i = Number(r.run_id || 0);
    if (!i || n && rm(r, n))
      continue;
    const c = o.get(bt(r));
    !c?.detailsPending && n && cv(r, n) || (!c || c.detailsPending || c.status !== r.status || c.executed !== r.executed || c.total !== r.total || c.error !== r.error || r.status === "waiting" && !c.pending_node) && s.add(i);
  }
  return [...s];
}
function cv(e, t) {
  const n = Number(e.canvas_id || 0);
  if (n > 0) {
    const r = t[String(n)];
    return r ? xa(e, r) : !1;
  }
  const o = Number(e.asset_cate_id || 0);
  return (o ? Object.values(t).filter(
    (r) => r.assetCateId === o
  ) : Object.values(t)).some(
    (r) => xa(e, r)
  );
}
function xa(e, t) {
  const n = String(e.status || "").trim().toLowerCase();
  if (!["success", "fail", "failed", "error", "canceled", "cancelled"].includes(
    n
  ))
    return !1;
  const o = new Map(t.nodes.map((c) => [c.id, c]));
  if (!e.single_node || o.get(String(e.start_node_id || ""))?.type === "group") {
    const c = (e.node_results || []).filter(
      (u) => u.node_key
    );
    if (c.length === 0)
      return !1;
    let a = 0;
    for (const u of c) {
      const l = o.get(u.node_key);
      if (l && (a += 1, !Ta(l, e, u)))
        return !1;
    }
    return a > 0;
  }
  const s = String(e.start_node_id || ""), r = o.get(s), i = (e.node_results || []).find(
    (c) => c.node_key === s
  );
  return Ta(r, e, i);
}
function Ta(e, t, n) {
  const o = Rr(n) || t.status;
  return ny(
    e,
    t,
    n,
    e?.type !== "power" || o !== "success" || Ft(e)
  );
}
function ra(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(bt(s), s);
  for (const s of t) {
    const r = bt(s), i = n.get(r);
    n.set(r, i ? Cc(i, s) : s);
  }
  let o = 0;
  return [...n.values()].sort(dv).filter((s) => Tn(s) || s.detailsPending || o++ < 50);
}
function dv(e, t) {
  const n = Number(t.execution_id || 0) - Number(e.execution_id || 0);
  if (n !== 0)
    return n;
  const o = qd(t) - qd(e);
  return o !== 0 ? o : Number(t.run_id || 0) - Number(e.run_id || 0);
}
function qd(e) {
  const t = Date.parse(String(e.updated_at || e.created_at || ""));
  return Number.isFinite(t) ? t : 0;
}
function uv(e, t) {
  const n = e.start_node_id || e.execution_plan?.order?.[0] || e.execution_plan?.nodes?.[0]?.id || "";
  if (n) {
    const o = t.find((s) => s.id === n);
    if (o)
      return o;
  }
  return t.find(Mi) || t[0] || null;
}
function lv(e, t) {
  return [
    e.run_id || e.request_id || "",
    Ni(t)
  ].join(":");
}
function sa(e, t, n, o) {
  const s = e.find(
    (r) => r.canvas_id === t && Eo(r).includes(o)
  );
  return s ? bi(s).some(
    (r) => bi(n).includes(r)
  ) : !0;
}
function ct(e, t, n) {
  const o = n === xr(t || {}) ? e.startNode.id : n;
  return !t || !e.ownsNodeResult || e.ownsNodeResult(t, o);
}
function fv(e) {
  return `canvas-${typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`}-${e}`.slice(0, 64);
}
function pv(e, t, n) {
  const o = typeof n == "string" ? n : di(n), s = Math.floor(Date.now() / 5e3);
  return `${e}-${t}-${s}-${Zl(o)}`.slice(
    0,
    96
  );
}
function Zl(e) {
  let t = 5381;
  for (let n = 0; n < e.length; n += 1)
    t = t * 33 ^ e.charCodeAt(n);
  return (t >>> 0).toString(36);
}
function is(e, t, n) {
  mv(e, t), Xw(e, t, n);
}
function mv(e, t) {
  if (t.status !== "waiting")
    return;
  const n = t.pending_node;
  if (!n?.node_key)
    return;
  const o = e.nodes.find((a) => a.id === n.node_key);
  if (!o || !ct(e, t, o.id))
    return;
  const s = Rc(n, o);
  if (!s)
    return;
  const r = Sc(o, s), i = Ao(o), c = Ca(
    i,
    r
  );
  if (di(i) !== di(c)) {
    const a = {
      ...o,
      feedbackRequests: c
    };
    e.nodes = e.nodes.map(
      (u) => u.id === o.id ? a : u
    ), e.onNodeResult(o.id, { feedbackRequests: c });
  }
  e.setRunningNode?.((a) => ({
    ...a,
    [o.id]: {
      nodeId: o.id,
      title: o.title,
      startedAt: a[o.id]?.startedAt || Date.now(),
      progress: 92,
      status: "waiting"
    }
  }));
}
async function gv(e, t) {
  const n = t.pending_node;
  if (!n?.node_key)
    throw new Error("画布运行等待反馈，但缺少等待节点");
  const o = e.nodes.find((i) => i.id === n.node_key);
  if (!o)
    throw new Error("画布运行等待节点不存在");
  const s = Rc(n, o);
  if (!s || !e.requestFlowFeedback)
    throw new Error(`${o.title} 需要补充信息，请单独处理后继续`);
  const r = await e.requestFlowFeedback({ node: o, prompt: s });
  return Ql(
    e.projectId,
    t,
    n,
    s,
    r
  );
}
async function Ql(e, t, n, o, s) {
  return o.interaction ? ip({
    projectId: e,
    runId: Number(o.interaction.runId || n.child_run_id || 0),
    nodeRunId: Number(o.interaction.nodeRunId || 0),
    interactionId: String(o.interaction.interaction.id || ""),
    data: s
  }) : ap({
    projectId: e,
    runId: Number(t.run_id || 0),
    requestId: String(t.request_id || ""),
    nodeKey: n.node_key,
    approvalId: Number(o.approval.id || 0),
    feedback: s
  });
}
function yv(e, t, n) {
  for (const o of e) {
    if (String(o.status || "").trim().toLowerCase() !== "waiting")
      continue;
    const s = o.pending_node;
    if (!s || s.node_key !== t.id)
      continue;
    const r = Rc(s, t);
    if (!r)
      continue;
    if (Sc(t, r).id === n.id)
      return { run: o, pending: s, prompt: r };
  }
  return null;
}
function Rc(e, t) {
  const n = e.interaction && typeof e.interaction == "object" ? e.interaction : Po(e);
  if (n?.interaction?.id)
    return Il({
      runId: Number(n.run_id || e.child_run_id || 0),
      nodeRunId: Number(n.node_run_id || 0),
      interaction: n.interaction
    });
  if ((e.node_type || t.type) === "flow") {
    const s = e.output && typeof e.output == "object" ? { ...e.output } : e.result && typeof e.result == "object" ? { ...e.result } : {}, r = Et(
      e.approval,
      Oe(e.result, "approval"),
      Oe(e.output, "approval")
    );
    r && !Array.isArray(s.approvals) && (s.approvals = [r]);
    const i = uh(s);
    return lh(i);
  }
  return ph(e, t.title);
}
function ef(e, t, n) {
  let o = 0;
  const s = new Map(e.nodes.map((r) => [r.id, r]));
  for (const r of t) {
    const i = s.get(r.node_key), c = Rr(r);
    if (!i || !Mn(c) || !ct(e, e.canvasRun, r.node_key))
      continue;
    const a = Ni(r), u = e.canvasRun ? [e.projectId, e.canvasId, lv(e.canvasRun, r), r.runTiming?.finishedAt || ""].join(":") : "";
    if (u && e.appliedResultKeys?.has(u) || c === "success" && a && n?.has(a) && (!r.runTiming || i.runTiming?.finishedAt === r.runTiming.finishedAt))
      continue;
    const l = vv(e, i, r);
    e.onNodeResult(i.id, l), u && e.appliedResultKeys?.add(u), a && n?.add(a), c === "success" && (o += 1);
    const y = {
      ...i,
      ...l
    };
    s.set(i.id, y), e.nodes = e.nodes.map(
      (v) => v.id === i.id ? y : v
    ), c === "success" && l.asset && e.onAssetCreated(l.asset), c === "success" && e.requestNodeTitle?.(y, r);
  }
  return o;
}
function hv(e, t) {
  const n = ws(e).prompt.trim(), s = (t ? of(e.id, t.nodes, t.edges) : null)?.text.trim() || "", r = [n, s ? `上游内容：
${s}` : ""].filter(Boolean).join(`

`);
  return Array.from(r).slice(0, gw).join("");
}
function wv(e, t) {
  return e.type !== "power" || e.titleMode !== "auto" || e.storyboardItem || Rr(t) !== "success" || Number(t.version_id || 0) <= 0 || !iu(e) ? !1 : !["storyboard", "writing"].includes(
    to(e.power, e.kind, e.outputType).viewMode
  );
}
function Ni(e) {
  return [
    e.node_key,
    e.execution_id || "",
    e.request_id || "",
    e.node_run_id || "",
    e.child_run_id || "",
    e.status || "",
    e.version_id || "",
    e.asset_id || ""
  ].join(":");
}
function vv(e, t, n) {
  const o = Rr(n), s = bv(n.runTiming) || Nv(e, n.node_key), r = (a) => s ? { ...a, runTiming: s } : a;
  if (o === "fail") {
    const a = eo(t, n, "后端执行结果");
    return r(
      ia(t, {
        ...yu(a.resultOutput) ? { ...a, asset: void 0 } : { resultRef: ec(n) },
        runError: sm(n)
      })
    );
  }
  if (o === "canceled")
    return r(
      ia(t, { runError: "" })
    );
  const i = Dm({
    result: n,
    previousAsset: t.asset,
    previousAssets: e.space.assets
  }), c = (a) => ia(t, a);
  return r(
    c(i ? {
      ...eo(
        t,
        Pm(n, i),
        "后端执行结果"
      ),
      runError: ""
    } : {
      ...eo(t, n, "后端执行结果"),
      runError: ""
    })
  );
}
function bv(e) {
  if (!(!e?.startedAt || !e.finishedAt || e.finishedAt < e.startedAt))
    return e;
}
function Nv(e, t) {
  const n = e.getRunningNode?.(t);
  if (n?.startedAt)
    return {
      startedAt: n.startedAt,
      finishedAt: n.finishedAt || Date.now()
    };
}
function ia(e, t) {
  const n = Ao(e);
  return n.length === 0 || Array.isArray(t.feedbackRequests) ? t : {
    ...t,
    feedbackRequests: n
  };
}
function Iv(e, t) {
  return e.status === "waiting" ? `已执行 ${t} 个连接节点，等待补充信息` : e.status === "fail" || e.status === "error" ? Iu(
    e,
    `画布运行失败，已执行 ${t} 个连接节点`
  ) : `已执行 ${t} 个连接节点`;
}
async function Sv(e) {
  const t = Cv(e.assetCateId);
  if (!t)
    throw new Error("当前团队没有配置资产分类，不能保存作品");
  const n = await hp({
    projectId: e.projectId,
    canvasId: e.canvasId,
    assetCateId: t,
    name: e.name,
    kind: e.kind,
    content: e.content,
    runId: Number(e.runRef?.run_id || 0),
    nodeRunId: Number(e.runRef?.node_run_id || 0),
    releaseId: Number(e.runRef?.release_id || 0),
    nodeKey: e.nodeKey,
    requestId: e.requestId,
    source: e.source
  }), o = e.previousAsset || e.previousAssets?.find((s) => s.id === n.id) || null;
  return ga(n, o);
}
function Cv(e) {
  return Math.max(0, Number(e || 0));
}
function $o(e) {
  const t = Pn(e), n = oo(
    t,
    Ti(e, t)
  );
  return no(n) || (n.text = Ht(t, "")), n;
}
function Ti(e, t) {
  const n = Xh(t);
  return e.type === "power" ? Fe(
    String(e.power?.kind || ""),
    n,
    String(e.asset?.kind || ""),
    String(e.kind || "")
  ) : Fe(
    String(e.asset?.kind || ""),
    String(e.power?.kind || ""),
    n,
    String(e.kind || "")
  );
}
function aa(e) {
  const t = $o(e);
  if (no(t))
    return t;
  const n = oo(
    Pn(e),
    String(e.kind || e.power?.kind || "")
  );
  return no(n) || (n.text = Ht(Pn(e), "")), n;
}
function kc(e) {
  return Rv(e) || Kh(e);
}
function xn(e) {
  return e.storyboardItem?.itemType === "subtitle" ? { text: e.description || "字幕轨已准备" } : Pn(e);
}
function ri(e) {
  return [
    e.asset?.version?.content,
    e.resultOutput,
    xn(e)
  ];
}
function _v(e) {
  const t = e.composerDraft?.paramValues || {};
  return Fe(
    t.aspectRatio,
    t.aspect_ratio,
    t.ratio
  );
}
function Rv(e) {
  return zh(
    e.asset?.version?.content,
    e.resultOutput
  );
}
function Zr(e, t) {
  return e?.screenToFlowPosition ? e.screenToFlowPosition(t) : e?.project ? e.project(t) : t;
}
function kv(e, t, n, o) {
  const s = o?.x ?? e.x + 34, r = o?.y ?? e.y + 34;
  return {
    ...e,
    id: `local-${e.type}-${Date.now()}-${n}`,
    nodeNo: void 0,
    title: `${e.title} 副本`,
    titleMode: "manual",
    x: s,
    y: r,
    assetCateId: e.assetCateId || t,
    group: e.type === "group" && e.group?.origin === "script" ? { origin: "manual" } : e.group,
    storyboardItem: void 0,
    storyboardMaterializedSignature: void 0,
    storyboardFramePlanVersion: void 0,
    composerDraft: e.composerDraft ? { ...e.composerDraft, paramBindings: void 0 } : void 0,
    local: !0
  };
}
function xv(e, t, n) {
  const o = tf(e), s = nf(
    e,
    t,
    o,
    "",
    n
  ), r = (i) => o.hasResultByNodeId.get(i.id) || !1;
  return {
    ...o,
    ...s,
    runBlockedReasonByNodeId: new Map(
      e.map((i) => [
        i.id,
        gl({
          targets: i.type === "group" ? o.groupMembersById.get(i.id) || [] : [i],
          nodesByID: o.nodeById,
          hasResult: r
        })
      ])
    )
  };
}
function tf(e) {
  const t = new Map(e.map((s) => [s.id, s])), n = new Map(
    e.map((s) => [s.id, Ft(s)])
  ), o = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (!s.groupId)
      continue;
    const r = o.get(s.groupId) || [];
    r.push(s), o.set(s.groupId, r);
  }
  return { nodeById: t, groupMembersById: o, hasResultByNodeId: n };
}
function nf(e, t, n, o = "", s) {
  const { nodeById: r, groupMembersById: i, hasResultByNodeId: c } = n, a = (S) => {
    const x = r.get(S);
    return x ? x.type === "group" ? i.get(x.id) || [] : [x] : [];
  }, u = /* @__PURE__ */ new Set();
  for (const S of t) {
    const x = gn(S);
    if (o && x.targetNodeId !== o)
      continue;
    const { sourceNodeId: M } = x;
    for (const D of a(M))
      u.add(D.id);
  }
  const l = /* @__PURE__ */ new Map();
  for (const S of e)
    if (u.has(S.id)) {
      const x = Tv(
        S,
        c.get(S.id) || !1
      );
      x && Gd(x).trim() !== "" && l.set(S.id, x);
    }
  const y = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map();
  for (const S of t) {
    const { sourceNodeId: x, targetNodeId: M } = gn(S);
    if (!(o && M !== o || !r.has(M)))
      for (const D of a(x)) {
        if (bu(S) && Qa(D)) {
          const Y = v.get(M) || [];
          Y.push({ edge: S, source: D }), v.set(M, Y);
        }
        const $ = l.get(D.id), P = I.get(M) || /* @__PURE__ */ new Set();
        if (!$ || P.has(D.id))
          continue;
        P.add(D.id), I.set(M, P);
        const V = y.get(M) || [];
        V.push($), y.set(M, V);
      }
  }
  const N = /* @__PURE__ */ new Map();
  for (const [S, x] of v) {
    const M = s?.incomingMediaReferencesByNodeId.get(S);
    if (!M) continue;
    const D = x.map(($, P) => {
      const V = M[P];
      return V?.edge === $.edge && V.source === $.source ? V : $;
    });
    v.set(
      S,
      D.length === M.length && D.every(
        ($, P) => $ === M[P]
      ) ? M : D
    );
  }
  for (const [S, x] of y)
    N.set(S, {
      sources: x,
      text: x.map(Gd).join(`

`)
    });
  return {
    inputContextByNodeId: N,
    incomingMediaReferencesByNodeId: v
  };
}
function gn(e) {
  return {
    sourceNodeId: e.logicalFrom || e.from,
    targetNodeId: e.logicalTo || e.to
  };
}
function of(e, t, n) {
  const o = tf(t);
  return nf(
    t,
    n,
    o,
    e
  ).inputContextByNodeId.get(e) || null;
}
function Tv(e, t) {
  if (!t)
    return null;
  const n = Pn(e), o = Ti(e, n), s = oo(n, o);
  return no(s) || (s.text = Ht(
    n,
    e.description || e.title
  )), {
    nodeId: e.id,
    title: e.title,
    type: e.type,
    kind: o,
    output: n,
    preview: s,
    resultRef: e.resultRef
  };
}
function Mv(e, t) {
  return e === t ? !0 : !e || !t || e.text !== t.text ? !1 : e.sources.length === t.sources.length && e.sources.every((n, o) => {
    const s = t.sources[o];
    return n.nodeId === s.nodeId && n.title === s.title && n.type === s.type && n.kind === s.kind && n.output === s.output && n.resultRef === s.resultRef && n.preview.text === s.preview.text && n.preview.imageUrl === s.preview.imageUrl && n.preview.videoUrl === s.preview.videoUrl && n.preview.audioUrl === s.preview.audioUrl && n.preview.fileUrl === s.preview.fileUrl;
  });
}
function Gd(e) {
  const t = e.preview, n = t.text || t.imageUrl || t.videoUrl || t.audioUrl || t.fileUrl || Ll(e.output);
  return String(n || "").trim() ? `[${e.title}]
${n}` : "";
}
function Ma(e, t) {
  return ou(e, t);
}
function Av(e, t) {
  return e.handleType === "target" ? {
    source: t,
    target: e.nodeId
  } : {
    source: e.nodeId,
    target: t
  };
}
function Wd(e, t, n, o) {
  const s = ai([...e.nodes, n], n.id, n), r = Av(t, n.id);
  return {
    source: s.find((i) => i.id === r.source),
    target: s.find((i) => i.id === r.target),
    nodes: s,
    edges: e.edges,
    items: o,
    referenceOnly: !0
  };
}
function Aa(e, t, n, o) {
  if (e.kind === "direct" && !t) return {};
  if (e.kind === "media" && t?.kind === "media" && e.options.some(({ key: s }) => s === t.key))
    return { draft: e.draft, mediaUsage: t.key };
  if (e.kind === "text") {
    const s = ws(o);
    if (t?.kind === "lyrics" && e.lyricsAvailable)
      return { draft: Cu(s, n.id) };
    if (t?.kind === "text" && e.params.some(({ key: r }) => r === t.key))
      return { draft: Su(s, n.id, t.key) };
  }
}
function rf(e, t, n) {
  const o = n.composerDraft?.storyboardLyricsSourceNodeId;
  return !o || o === t ? e : e.filter((s) => !(Xn(s) === "media" && (s.logicalFrom || s.from) === o && (s.logicalTo || s.to) === n.id));
}
function Zn(e, t, n, o, s) {
  return !t || !n || t === n || e.some((i) => {
    const c = gn(i);
    return c.sourceNodeId === t && c.targetNodeId === n;
  }) ? e : [
    ...e,
    {
      id: `edge-${t}-${n}-${Date.now()}`,
      from: t,
      to: n,
      purpose: Nu(
        o.find((i) => i.id === t),
        o.find((i) => i.id === n)
      ),
      ...s ? { mediaUsage: s } : {}
    }
  ];
}
function Da(e) {
  return Number(e.asset?.asset_cate_id || e.assetCateId || 0);
}
function Pa(e, t) {
  return e.type === "asset" && Da(e) === t;
}
function Hd(e, t, n, o) {
  const s = new Map(e.map((r) => [r.id, r]));
  if (o)
    for (const r of t) {
      if (r.from !== o)
        continue;
      const i = s.get(r.to);
      if (i && Pa(i, n))
        return i;
    }
  return e.find((r) => Pa(r, n)) || null;
}
function Jd(e, t, n, o, s) {
  const r = /* @__PURE__ */ new Set();
  if (!o || !n)
    return r;
  const i = new Map(e.map((c) => [c.id, c]));
  for (const c of t) {
    if (c.from !== o || c.to === s)
      continue;
    const a = i.get(c.to);
    a && Pa(a, n) && r.add(a.id);
  }
  return r;
}
function ca(e, t) {
  return {
    ...t,
    id: e.id,
    x: e.x,
    y: e.y,
    width: e.width || t.width,
    height: e.height || t.height,
    groupId: e.groupId,
    local: e.local !== !1
  };
}
function Dv(e) {
  return {
    title: e.title,
    subtitle: e.subtitle,
    description: e.description,
    assetCateId: e.assetCateId,
    kind: e.kind,
    cardinality: e.cardinality,
    asset: e.asset
  };
}
function Pv(e) {
  return e.map((t) => ({
    id: String(t.id || `edge-${t.source}-${t.target}`),
    from: String(t.data?.physicalFrom || t.source || ""),
    to: String(t.data?.physicalTo || t.target || ""),
    logicalFrom: String(t.data?.logicalFrom || "") || void 0,
    logicalTo: String(t.data?.logicalTo || "") || void 0,
    purpose: t.data?.purpose === "structure" || t.data?.purpose === "dependency" ? t.data.purpose : "media",
    executionMode: String(t.data?.executionMode || "") === "manual" ? "manual" : void 0,
    mediaUsage: String(t.data?.mediaUsage || "") || void 0
  })).filter((t) => t.from && t.to && t.from !== t.to);
}
function Ev(e, t) {
  const n = new Set(e.nodes.map((i) => i.id));
  let o = !1;
  const s = e.nodes.map((i) => {
    const c = Number(i.assetCateId ?? t), a = i.local !== !1;
    return i.assetCateId === c && i.local === a ? i : (o = !0, {
      ...i,
      assetCateId: c,
      local: a
    });
  }), r = e.edges.filter(
    (i) => n.has(i.from) && n.has(i.to)
  );
  return gp({
    id: e.id,
    name: e.name,
    sort: e.sort,
    status: e.status,
    assetCateId: t,
    nextNodeNo: e.nextNodeNo,
    nodes: o ? s : e.nodes,
    edges: r.length === e.edges.length ? e.edges : r,
    viewport: e.viewport || {},
    updatedAt: e.updatedAt
  });
}
function Ov(e, t) {
  return Object.fromEntries(
    Object.entries(e).map(([n, o]) => [
      n,
      gr(o, t)
    ])
  );
}
function gr(e, t) {
  const n = t.filter(
    (c) => Number(c.canvas_id || 0) === e.id
  ), o = new Map(t.map((c) => [c.id, c])), s = new Map(
    n.filter(
      (c) => String(c.role || "") === "material" && String(c.status || "") !== "archived" && String(c.node_key || c.version?.node_key || "").trim()
    ).map((c) => [
      String(c.node_key || c.version?.node_key || "").trim(),
      c
    ])
  ), r = t.length ? e.nodes.map((c) => Fv(c, o, s)) : e.nodes, i = Gg(r);
  return i === e.nodes ? e : { ...e, nodes: i };
}
function Fv(e, t, n) {
  const o = xc(e), s = (o > 0 ? t.get(o) : void 0) || (!e.storyboardItem && (e.type === "power" || e.type === "agent" || e.type === "flow") ? n.get(e.id) : void 0);
  if (!s)
    return e;
  const r = yr(e, s), i = Number(r.resultRef?.run_id || 0), c = Number(e.resultRef?.run_id || 0);
  return {
    ...e,
    ...r,
    ...e.runError && i > c ? { runError: "" } : {},
    asset: s
  };
}
function xc(e) {
  return Number(e.resultRef?.asset_id || e.asset?.id || 0);
}
function Bv(e) {
  if (!sn(e, "import"))
    return null;
  const t = xc(e);
  return t > 0 ? { nodeId: e.id, assetID: t } : null;
}
function zv(e, t) {
  return e === t || e.assetCateId === t.assetCateId && sf(e.nodes, t.nodes) && af(e.edges, t.edges) && e.viewport.x === t.viewport.x && e.viewport.y === t.viewport.y && e.viewport.zoom === t.viewport.zoom && e.updatedAt === t.updatedAt;
}
function sf(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => n === t[o]);
}
function Uv(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.memberCount === t.memberCount && e.runnableCount === t.runnableCount && e.completedCount === t.completedCount && e.failedCount === t.failedCount && e.status === t.status;
}
function af(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => {
    const s = t[o];
    return n === s || n.id === s.id && n.from === s.from && n.to === s.to && (n.logicalFrom || "") === (s.logicalFrom || "") && (n.logicalTo || "") === (s.logicalTo || "") && (n.purpose || "") === (s.purpose || "") && (n.executionMode || "auto") === (s.executionMode || "auto") && (n.mediaUsage || "") === (s.mediaUsage || "");
  });
}
function Lv(e, t) {
  return Ma(e, t) ? { source: e.id, target: t.id } : Ma(t, e) ? { source: t.id, target: e.id } : null;
}
function $v(e) {
  return {
    id: "proximity-preview",
    source: e.source,
    sourceHandle: "output-0",
    target: e.target,
    targetHandle: "input-0",
    type: "animated",
    animated: !0,
    style: {
      stroke: "#0ea5e9",
      strokeWidth: 2,
      strokeDasharray: "5 5",
      opacity: 0.86,
      animation: "ws-dashdraw 0.5s linear infinite"
    },
    data: {
      isHighlighted: !0,
      highlightColor: "#0ea5e9"
    }
  };
}
function Vv(e, t) {
  return !e && !t ? !0 : !e || !t ? !1 : e.source === t.source && e.target === t.target;
}
function jv(e, t, n) {
  const s = new Map(n.map((i) => [i.id, i]));
  let r = null;
  for (const i of t) {
    if (i.id === e.id)
      continue;
    const c = s.get(i.id);
    if (!c)
      continue;
    const a = i.position.x - e.position.x, u = i.position.y - e.position.y, l = Math.sqrt(a * a + u * u);
    l < 150 && (!r || l < r.distance) && (r = { distance: l, domainNode: c });
  }
  return r;
}
function Kv(e, t, n, o, s, r, i) {
  const c = e.id === s, a = r.has(e.id), u = c || a || e.source === n || e.target === n || e.source === o || e.target === o, l = e.source === n || e.target === n ? n : o;
  return {
    highlighted: u,
    selected: c,
    highlightColor: u ? Gv(
      t.get(
        a ? i : l
      )
    ) : "var(--ws-edge)"
  };
}
function qv(e, t, n, o, s) {
  const r = {
    ...e,
    data: {
      ...e.data,
      isHighlighted: t.highlighted,
      isSelected: t.selected,
      highlightColor: t.highlightColor,
      onDelete: n,
      onEditBinding: o
    }
  };
  if (!s) return r;
  const i = Object.keys(s), c = Object.keys(r), a = Object.keys(s.data || {}).length === Object.keys(r.data || {}).length && Object.entries(r.data || {}).every(
    ([u, l]) => s.data?.[u] === l
  );
  return i.length === c.length && a && c.every(
    (u) => u === "data" || s[u] === r[u]
  ) ? s : r;
}
function Gv(e) {
  return e?.type === "asset" ? "#10b981" : e?.type === "power" ? "#8b5cf6" : e?.type === "agent" ? "#f59e0b" : e?.type === "flow" ? "#3b82f6" : e?.type === "function" || e?.type === "group" ? "#f43f5e" : "#3b82f6";
}
function Wv(e) {
  const t = "changedTouches" in e ? e.changedTouches[0] || e.touches[0] : void 0;
  return t ? { x: t.clientX, y: t.clientY } : "clientX" in e && typeof e.clientX == "number" && typeof e.clientY == "number" ? { x: e.clientX, y: e.clientY } : null;
}
function Hv(e) {
  return e instanceof HTMLElement ? !!(e.isContentEditable || e.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) : !1;
}
function Yd(e) {
  const t = e.target, n = t === document.body || t === document.documentElement || t instanceof Element && !!t.closest(".ws-canvas-wrap");
  return !e.defaultPrevented && !e.repeat && (e.key === "Delete" || e.key === "Backspace") && n && !Hv(t) && !(t instanceof Element && t.closest(
    '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="combobox"], [data-radix-popper-content-wrapper]'
  )) && !document.querySelector(
    '[role="dialog"][aria-modal="true"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]'
  );
}
function Jv(e, t) {
  const n = { size: 15, fill: t ? "currentColor" : "none" };
  return e === "start" ? /* @__PURE__ */ f(Ya, { ...n }) : e === "import" ? /* @__PURE__ */ f(ya, { ...n }) : e === "display" ? /* @__PURE__ */ f(Ja, { ...n }) : e === "save" ? /* @__PURE__ */ f(Fu, { ...n }) : /* @__PURE__ */ f(Bu, { ...n });
}
function Mi(e) {
  return sn(e, "start");
}
function cf(e) {
  return !!(e.type === "function" && Is(e.functionOption?.key)?.showsResult);
}
function Ai(e) {
  return cf(e) && Ft(e);
}
function Yv(e) {
  return {
    description: e
  };
}
function Xv(e, t) {
  return {
    ...Yv(t),
    resultRef: ec({
      ...vi(e),
      asset: void 0,
      version: void 0,
      role: void 0
    })
  };
}
const da = { width: 620, height: 420 }, Tc = 44;
function df(e, t) {
  return !!(e.groupId && e.storyboardItem && t.imageUrl && Ss(t) === "image");
}
function Zv(e, t) {
  return {
    initialWidth: e.width,
    initialHeight: e.height,
    measured: { width: e.width, height: e.height },
    style: {
      ...t,
      width: e.width,
      height: e.height
    }
  };
}
function Ea(e) {
  if (e.type === "power" && to(e.power, e.kind, e.outputType).viewMode === "writing" && td(e))
    return wp(Mc(e));
  if (e.type === "function") {
    if (Ai(e)) {
      const n = Xd(e);
      return n ? {
        width: n.width,
        height: n.height + Tc
      } : td(e) ? tb(e) : { width: e.width, height: e.height };
    }
    return { width: 128, height: 46 };
  }
  const t = Xd(e);
  return t || {
    width: e.width,
    height: e.height
  };
}
function Mc(e, t = e.resultOutput) {
  const n = as(e, e.resultOutput), o = t === e.resultOutput ? null : as(e, t);
  return (o ? Cp(n, o) : n)?.document || fa(e.asset?.version?.content) || fa(e.resultOutput);
}
function Xd(e) {
  if (e.sizeMode === "manual")
    return null;
  const t = uf(e);
  return t ? t.kind === "image" ? da : Ua(e) ? {
    width: Math.max(e.width, da.width),
    height: Math.max(e.height, da.height)
  } : null : null;
}
function Qv(e) {
  return e.sizeMode !== "manual" || uf(e)?.kind !== "image" ? null : { ...e, ...bp(e), sizeMode: "auto" };
}
function uf(e) {
  if (!eb(e))
    return null;
  const t = $o(e);
  return df(e, t) ? null : Ru(
    xn(e),
    Ss(t)
  );
}
function eb(e) {
  if (e.type === "asset" || e.type === "function")
    return !0;
  if (e.type !== "power")
    return !1;
  const t = to(
    e.power,
    e.kind,
    e.outputType
  ).viewMode;
  return !["storyboard", "storyboard_grid", "video_compose"].includes(t);
}
function tb(e) {
  const t = $o(e), n = t.audioUrl ? "audio" : t.videoUrl ? "video" : t.imageUrl ? "image" : String(e.kind || ""), o = Ba({
    kind: n,
    outputType: "",
    output: void 0
  });
  return {
    width: o.width,
    height: o.height + Tc
  };
}
const nb = {
  agent: { input: { left: "4px" }, output: { right: "4px" } },
  flow: { input: { left: "11px" }, output: { right: "11px" } },
  function: { input: { left: "0px" }, output: { right: "0px" } }
};
function lf(e) {
  return e.type === "function" && Ai(e) ? {
    input: { left: "0px", top: "19px" },
    output: { left: "128px", right: "auto", top: "19px" }
  } : nb[e.type];
}
function Ye({
  id: e,
  type: t,
  position: n,
  className: o,
  style: s
}) {
  return Mu(Ic) ? null : /* @__PURE__ */ f(
    ig,
    {
      id: e,
      type: t,
      position: n,
      className: `ws-rf-handle ${o}`,
      style: s,
      children: /* @__PURE__ */ f("span", { "aria-hidden": "true", children: t === "target" ? /* @__PURE__ */ f(Pu, { size: 12 }) : /* @__PURE__ */ f(Eu, { size: 12 }) })
    }
  );
}
function ob(e, t) {
  e.onAssetCreated(t), e.onNodeResult(e.id, {
    ...yr(e, t),
    resultRef: {
      ...e.resultRef,
      asset_id: t.id,
      version_id: t.version_id
    },
    ...t.version_id > (e.asset?.version_id || e.resultRef?.version_id || 0) ? { runError: "" } : {}
  });
}
function kn({
  node: e,
  selected: t
}) {
  if (e.embedded) return null;
  const n = e.type === "asset" || e.type === "power" || e.type === "group" || e.type === "function" && Ai(e), o = /* @__PURE__ */ f(
    eh,
    {
      node: e,
      enabled: e.interactive && !e.structureLocked,
      resizable: n,
      onResizeStart: e.onNodeResizeStart,
      onResizeEnd: e.onNodeResizeEnd
    }
  );
  if (e.type === "flow") {
    const s = Pt(e.runningNode);
    return /* @__PURE__ */ U(Yt, { children: [
      o,
      /* @__PURE__ */ f(
        Nh,
        {
          node: e,
          running: s,
          onRun: () => {
            s || (e.onClearFeedbackRecords([e.id]), e.onRunBackendNode(e).catch((r) => {
              e.onNodeResult(e.id, {
                runError: r instanceof Error ? r.message : "流程运行失败"
              });
            }));
          }
        }
      )
    ] });
  }
  return e.type === "asset" || e.type === "group" || e.type === "function" || !Oa(e) || !t || !e.showNodeSettings ? o : /* @__PURE__ */ U(Yt, { children: [
    o,
    /* @__PURE__ */ f(
      De,
      {
        fallback: /* @__PURE__ */ f(Ae, { label: "正在加载参数编辑器", compact: !0 }),
        children: /* @__PURE__ */ f(Um, { node: e }, e.id)
      }
    )
  ] });
}
function Oa(e) {
  if (e.type === "agent")
    return !0;
  if (e.type !== "power") return !1;
  const t = to(
    e.power,
    e.kind,
    e.outputType
  ).viewMode;
  return t !== "video_compose" && !(t === "writing" && au(Mc(e)));
}
function ur({
  node: e,
  onShowNodeDetail: t
}) {
  return !t || !Ft(e) ? null : /* @__PURE__ */ f(
    "button",
    {
      type: "button",
      className: "ws-node-quick-view nodrag nopan",
      "aria-label": "查看详情",
      onPointerEnter: ds,
      onFocus: ds,
      onMouseDown: (n) => n.stopPropagation(),
      onClick: (n) => {
        n.preventDefault(), n.stopPropagation(), t(e);
      },
      children: /* @__PURE__ */ f(Ja, { size: 14 })
    }
  );
}
const rb = {
  width: 270,
  height: 250,
  offsetX: 0,
  offsetY: 0
};
function ua({
  node: e,
  runningNode: t,
  onShowNodeDetail: n
}) {
  const o = ys(
    e.resultView || rb
  ), [s, r] = W(null), i = Xy(
    o,
    s
  ), [c, a] = W(!1), u = e.type === "agent" ? t?.agent : void 0, l = Jm(u);
  if (!Ft(e) && !l)
    return null;
  const y = $o(e), v = hc(e), I = Fe(
    Ht(y.text, ""),
    Ht(v, ""),
    Ht(e.description, ""),
    e.title,
    "暂无结果"
  ), N = kc(e), S = xn(e), x = Xe(S) ? S : N ? { rich: N } : I, M = kl(y) ? y : Jh(
    y,
    oo(I, El(I, ""))
  ), D = e.interactive, $ = Et(
    e.resultOutput,
    e.asset?.version?.content
  ), P = e.type === "agent" ? async (V) => {
    if (!Pt(t))
      try {
        await e.onRunBackendNode(e, { agentInput: V });
      } catch (Y) {
        e.onNodeResult(e.id, {
          runError: Y instanceof Error ? Y.message : "智能体继续运行失败"
        });
      }
  } : void 0;
  return /* @__PURE__ */ f(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载节点结果" }), children: /* @__PURE__ */ f(
    Rl,
    {
      output: x,
      fallback: I,
      preview: M,
      mediaLabel: Nr(M),
      className: `ws-agent-result-bubble ${c ? "is-resizing" : ""}`,
      followContent: !!(t && t.status !== "error"),
      followKey: u,
      style: {
        width: i.width,
        height: i.height,
        left: `calc(100% + 12px + ${Number(i.offsetX || 0)}px)`,
        top: `calc(50% + ${Number(i.offsetY || 0)}px)`
      },
      onOpen: n ? () => n(e) : void 0,
      onOpenIntent: ds,
      resizeControls: /* @__PURE__ */ f(
        th,
        {
          value: i,
          enabled: D,
          onResizeStart: () => {
            r(
              (V) => _d(
                o,
                V,
                i
              )
            ), a(!0), e.onNodeResizeStart(e.id);
          },
          onResize: (V) => r(
            (Y) => _d(
              o,
              Y,
              V
            )
          ),
          onResizeEnd: (V) => {
            a(!1), e.onResultViewResizeEnd(e.id, V), r(null);
          }
        }
      ),
      children: e.type === "agent" ? /* @__PURE__ */ f(
        De,
        {
          fallback: /* @__PURE__ */ f(Ae, { label: "正在加载智能体结果", compact: !0 }),
          children: /* @__PURE__ */ f(
            Lm,
            {
              output: $,
              runtime: u,
              fallback: I,
              running: Pt(t),
              onContinue: P
            }
          )
        }
      ) : void 0
    }
  ) });
}
function sb({
  node: e,
  running: t = !1,
  onShowNodeDetail: n
}) {
  const o = $o(e), s = kc(e), r = xn(e), i = Fe(
    hc(e),
    Ht(o.text, ""),
    Ht(e.description, ""),
    "暂无内容"
  ), c = Xe(r) ? r : s ? { rich: s } : i, a = !hr(c, o) && !!(o.imageUrl || o.videoUrl || o.audioUrl), u = a && !o.audioUrl ? ii(
    e,
    e.onNodeResult,
    Tc
  ) : void 0;
  return /* @__PURE__ */ f(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载节点结果" }), children: /* @__PURE__ */ f(
    Rl,
    {
      output: c,
      fallback: i,
      preview: o,
      mediaLabel: Nr(o),
      className: `ws-node-function-result-card ${a ? "has-media" : ""}`,
      customContentIsPureMedia: a,
      onOpen: n ? () => n(e) : void 0,
      onOpenIntent: ds,
      openOnContentClick: !0,
      children: a ? /* @__PURE__ */ f(
        gf,
        {
          preview: o,
          output: c,
          fallback: i,
          generating: t,
          showMediaCaption: !1,
          onMediaSize: u
        }
      ) : void 0
    }
  ) });
}
function la({
  node: e,
  onOpenFeedbackRecord: t
}) {
  const n = Ao(e);
  if (!t || n.length === 0)
    return null;
  const o = n.filter(
    (r) => r.status === "pending"
  ).length, s = [...n].reverse().find((r) => r.status === "pending") || n[n.length - 1];
  return /* @__PURE__ */ U(
    "button",
    {
      type: "button",
      className: `ws-node-feedback-beacon nodrag nopan ${o > 0 ? "is-pending" : "is-done"}`,
      "aria-label": o > 0 ? "继续填写反馈" : "查看反馈记录",
      onMouseDown: (r) => r.stopPropagation(),
      onClick: (r) => {
        r.preventDefault(), r.stopPropagation(), t(e, s);
      },
      children: [
        /* @__PURE__ */ f(Rg, { size: 15, fill: "currentColor" }),
        n.length > 1 ? /* @__PURE__ */ f("span", { children: n.length }) : null
      ]
    }
  );
}
function ib(e) {
  const t = e.resultRef;
  return !!(t?.run_id || t?.node_run_id || t?.asset_id || t?.version_id || t?.request_id);
}
function Ft(e) {
  if (!ab(e) || !ib(e) && e.asset?.version?.content == null && e.resultOutput == null)
    return !1;
  const t = Pn(e);
  if (t == null)
    return !1;
  const n = oo(
    t,
    Ti(e, t)
  );
  return no(n) || Nc(t);
}
function ab(e) {
  return e.type !== "function" ? !0 : cf(e);
}
async function cb(e) {
  const t = Is(e.node.functionOption?.key);
  if (!t)
    throw new Error(
      `不支持的画布功能：${e.node.functionOption?.key || e.node.title || "未配置"}`
    );
  const n = t.key, o = db(e.inputContext);
  if (n === "display") {
    if (o == null)
      throw new Error("展示节点没有可展示的上游结果");
    return e.onNodeResult(
      e.node.id,
      eo(
        e.node,
        { output: o },
        "展示上游结果"
      )
    ), !0;
  }
  if (n === "save") {
    if (o == null)
      throw new Error("保存节点没有可保存的上游结果");
    const s = await Sv({
      projectId: e.projectId,
      canvasId: e.canvasId,
      assetCateId: Number(e.node.assetCateId || e.assetCate?.id || 0),
      name: lb(e.node, e.inputContext),
      kind: xm(e.node),
      content: o,
      nodeKey: e.node.id,
      requestId: pv(
        "save",
        e.node.id,
        o
      ),
      source: ub(e.inputContext),
      previousAsset: e.node.asset
    });
    return e.onAssetCreated?.(s), e.onNodeResult(
      e.node.id,
      eo(
        e.node,
        {
          output: s.version?.content || o,
          asset: s
        },
        "保存上游结果"
      )
    ), !0;
  }
  if (n === "start")
    return await e.onRunStartNode(e.node), !0;
  if (n === "import")
    return e.onOpenImportPicker(e.node.id), !0;
  throw new Error(`不支持的画布功能：${n}`);
}
function Ac(e) {
  const t = e?.sources || [];
  return t.length > 0 ? t[t.length - 1] : null;
}
function db(e) {
  const t = Ac(e);
  return t?.output != null ? t.output : e?.text ? { text: e.text } : null;
}
function ub(e) {
  const t = Ac(e);
  return oy(t);
}
function lb(e, t) {
  const n = Ac(t);
  return Fe(n?.title, e.title, "画布资产");
}
function fb({
  errorFeedback: e,
  prompt: t,
  running: n,
  readonly: o,
  history: s,
  activeRecordId: r,
  onSelectRecord: i,
  onClose: c,
  onSubmit: a
}) {
  const u = ce(
    () => mb(t),
    [t]
  );
  if (typeof document > "u")
    return null;
  const l = document.querySelector(".ws-page") || document.body;
  return xp(
    /* @__PURE__ */ f("div", { className: "ws-flow-feedback-backdrop", onMouseDown: c, children: /* @__PURE__ */ U(
      "div",
      {
        className: "ws-flow-feedback-modal",
        onMouseDown: (y) => y.stopPropagation(),
        children: [
          /* @__PURE__ */ U("header", { className: "ws-flow-feedback-head", children: [
            /* @__PURE__ */ U("div", { children: [
              /* @__PURE__ */ f("strong", { children: t.title || "补充信息" }),
              o ? /* @__PURE__ */ f("span", { children: "已提交的反馈记录，可查看之前填写的内容。" }) : t.description ? /* @__PURE__ */ f("span", { children: t.description }) : null
            ] }),
            /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                className: "ws-flow-feedback-close",
                disabled: n,
                onClick: c,
                "aria-label": "关闭",
                children: /* @__PURE__ */ f(Ou, { size: 18 })
              }
            )
          ] }),
          s && s.length > 1 ? /* @__PURE__ */ f("div", { className: "ws-flow-feedback-tabs", children: s.map((y, v) => /* @__PURE__ */ U(
            "button",
            {
              type: "button",
              className: y.id === r ? "is-active" : "",
              onClick: () => i?.(y),
              children: [
                /* @__PURE__ */ f("span", { children: v + 1 }),
                y.status === "pending" ? "待反馈" : "已提交"
              ]
            },
            y.id
          )) }) : null,
          /* @__PURE__ */ U("div", { className: "ws-flow-feedback-body custom-scrollbar", children: [
            e,
            /* @__PURE__ */ f(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载交互表单" }), children: /* @__PURE__ */ f(
              Mm,
              {
                interaction: u,
                disabled: n,
                readonly: o,
                hideHeader: !0,
                layout: "dialog",
                initialData: o ? t.values : void 0,
                onSubmit: (y) => a(
                  pb(t, u, y.data)
                )
              }
            ) })
          ] }),
          o ? /* @__PURE__ */ f("footer", { className: "ws-flow-feedback-foot", children: /* @__PURE__ */ U(
            "button",
            {
              type: "button",
              className: "ws-flow-feedback-submit",
              onClick: c,
              children: [
                /* @__PURE__ */ f(Xa, { size: 16 }),
                /* @__PURE__ */ f("span", { children: "知道了" })
              ]
            }
          ) }) : null
        ]
      }
    ) }),
    l
  );
}
function pb(e, t, n) {
  return String(t.type || "").toLowerCase() === "power_params" ? n : {
    ...e.values || {},
    ...n
  };
}
function mb(e) {
  const t = e.interaction?.interaction || {}, n = Array.isArray(t.fields) ? t.fields : e.fields.length > 0 ? e.fields : [
    {
      id: 0,
      key: "text",
      name: "补充信息",
      type: "textarea",
      required: !0
    }
  ];
  return {
    ...t,
    id: String(t.id || `flow-feedback-${e.approval?.id || 0}`),
    type: String(t.type || "form"),
    title: String(t.title || e.title || "补充信息"),
    description: String(t.description || e.description || ""),
    fields: n,
    values: e.values
  };
}
function _o(e) {
  return Math.max(0.35, Math.min(1.45, Number.isFinite(e) ? e : 1));
}
function gb(e) {
  const t = _o(e);
  return {
    "--ws-node-overlay-scale": String(1 / t),
    "--ws-node-overlay-gap": `${16 / t}px`
  };
}
function Zd(e, t) {
  if (!e)
    return;
  const n = _o(t);
  e.style.setProperty("--ws-node-overlay-scale", String(1 / n)), e.style.setProperty("--ws-node-overlay-gap", `${16 / n}px`);
}
function yb(e) {
  return Mi(e);
}
function hb(e) {
  return Mi(e) ? "将从该开始节点沿连接线执行后续节点，直到保存或展示。" : e.type === "agent" ? "将把当前提示词、文件和上下文发送给该智能体。" : e.type === "power" ? "将使用当前参数运行该能力节点。" : "确认后开始执行该节点。";
}
async function wb(e, t, n, o, s) {
  if (e.group?.origin !== "script") {
    await o(t);
    return;
  }
  const r = $y({
    members: n,
    hasResult: s
  });
  await o(t, { targetNodeIds: r });
}
function ff({
  group: e,
  sourceNode: t,
  members: n,
  runNode: o,
  hasResult: s,
  onError: r
}) {
  wb(e, t, n, o, s).catch(
    (i) => {
      r(i instanceof Error ? i.message : "分组运行失败");
    }
  );
}
function vb(e) {
  const { ref: t, visible: n } = Gm(), o = sg();
  us(() => {
    if (!n) return;
    const r = window.requestAnimationFrame(
      () => o(e.id)
    );
    return () => window.cancelAnimationFrame(r);
  }, [e.id, o, n]);
  const s = lf(e.data);
  return /* @__PURE__ */ f(
    "div",
    {
      ref: t,
      style: { position: "relative", width: "100%", height: "100%" },
      children: n ? /* @__PURE__ */ f(pf, { ...e }) : /* @__PURE__ */ U(Yt, { children: [
        /* @__PURE__ */ f(
          Ye,
          {
            id: "input-0",
            type: "target",
            position: Je.Left,
            className: "is-in",
            style: s?.input
          }
        ),
        /* @__PURE__ */ f(
          Ye,
          {
            id: "output-0",
            type: "source",
            position: Je.Right,
            className: "is-out",
            style: s?.output
          }
        )
      ] })
    }
  );
}
function pf({
  data: e,
  selected: t
}) {
  const [n, o] = W(""), s = Mu(Ic), r = e, i = lf(r), {
    sourceNode: c,
    projectId: a,
    runningNode: u,
    onShowNodeDetail: l,
    onConfirmStoryboard: y,
    onNodeResult: v,
    onOpenFeedbackRecord: I,
    canvasReferenceItems: N,
    connectedMediaReferences: S,
    onConnectedMediaEdgeRemove: x,
    onNodeDraftChange: M,
    onOpenStoryboardGridImport: D,
    onRunBackendNode: $,
    structureLocked: P,
    storyboardSourceNode: V
  } = e, Y = r.type === "power" ? to(r.power, r.kind, r.outputType) : null, re = Y?.viewMode === "writing", E = Y?.viewMode === "storyboard", we = Y?.viewMode === "setting", j = Y?.viewMode === "storyboard_grid", X = Y?.viewMode === "video_compose";
  if (r.type === "group") {
    const L = r.groupMembers, G = r.groupRuntime || ac({
      members: L,
      runningNodes: pw,
      groupState: u,
      hasResult: Ft
    }), fe = r.runBlockedReason;
    let me;
    return fe || (me = () => ff({
      group: r,
      sourceNode: c,
      members: L,
      runNode: $,
      hasResult: Ft,
      onError: o
    })), /* @__PURE__ */ U(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载分组" }), children: [
      /* @__PURE__ */ f(
        xo,
        {
          message: n,
          onDismiss: () => o("")
        }
      ),
      /* @__PURE__ */ U(
        Ah,
        {
          node: r,
          memberCount: G.memberCount,
          runnableCount: G.runnableCount,
          completedCount: G.completedCount,
          failedCount: G.failedCount,
          status: G.status,
          selected: t,
          managed: P,
          onRename: P ? void 0 : (ve) => v(r.id, { title: ve, titleMode: "manual" }),
          onEditStructure: V ? () => l(
            V,
            Sl(r)
          ) : void 0,
          onRun: me,
          runBlockedReason: fe,
          children: [
            /* @__PURE__ */ f(
              Ye,
              {
                id: "input-0",
                type: "target",
                position: Je.Left,
                className: "is-in"
              }
            ),
            /* @__PURE__ */ f(
              Ye,
              {
                id: "output-0",
                type: "source",
                position: Je.Right,
                className: "is-out"
              }
            ),
            /* @__PURE__ */ f(kn, { node: r, selected: t })
          ]
        }
      )
    ] });
  }
  if (r.type === "agent") {
    const L = Pt(u) || u?.status === "success";
    return /* @__PURE__ */ U(
      "div",
      {
        className: `ws-node-agent-wrap ${t ? "is-selected" : ""} ${L ? "is-running" : ""}`,
        children: [
          /* @__PURE__ */ f(
            Ye,
            {
              id: "input-0",
              type: "target",
              position: Je.Left,
              className: "is-in",
              style: i?.input
            }
          ),
          /* @__PURE__ */ f(
            Ye,
            {
              id: "output-0",
              type: "source",
              position: Je.Right,
              className: "is-out",
              style: i?.output
            }
          ),
          /* @__PURE__ */ U("div", { className: "ws-node-circle", children: [
            /* @__PURE__ */ f("div", { className: "ws-node-circle-avatar", children: /* @__PURE__ */ f(Sg, { size: 20, className: "ws-icon-amber" }) }),
            /* @__PURE__ */ f(
              ea,
              {
                className: "ws-node-circle-title",
                title: r.title,
                onRename: v ? (G) => v(r.id, { title: G, titleMode: "manual" }) : void 0
              }
            )
          ] }),
          L ? /* @__PURE__ */ U(
            "svg",
            {
              className: "ws-node-running-border is-spin is-circle is-agent",
              "aria-hidden": "true",
              viewBox: "0 0 100 100",
              preserveAspectRatio: "none",
              children: [
                /* @__PURE__ */ f(
                  "circle",
                  {
                    className: "ws-node-running-track",
                    cx: "50",
                    cy: "50",
                    r: "47",
                    pathLength: "100"
                  }
                ),
                /* @__PURE__ */ f(
                  "circle",
                  {
                    className: "ws-node-running-progress",
                    cx: "50",
                    cy: "50",
                    r: "47",
                    pathLength: "100",
                    strokeDasharray: "18 82",
                    strokeDashoffset: "0"
                  }
                )
              ]
            }
          ) : null,
          /* @__PURE__ */ f(
            la,
            {
              node: r,
              onOpenFeedbackRecord: I
            }
          ),
          /* @__PURE__ */ f(
            ua,
            {
              node: r,
              runningNode: u,
              onShowNodeDetail: l
            }
          ),
          /* @__PURE__ */ f(kn, { node: r, selected: t })
        ]
      }
    );
  }
  if (r.type === "flow") {
    const L = Pt(u) || u?.status === "success";
    return /* @__PURE__ */ U(
      "div",
      {
        className: `ws-node-flow-wrap ${t ? "is-selected" : ""} ${L ? "is-running" : ""}`,
        children: [
          /* @__PURE__ */ f(
            "svg",
            {
              className: "ws-hexagon-svg",
              viewBox: "0 0 100 100",
              fill: "currentColor",
              children: /* @__PURE__ */ f(
                "polygon",
                {
                  points: "50,4 93,27 93,73 50,96 7,73 7,27",
                  stroke: t ? "var(--ws-blue)" : "var(--ws-border)",
                  strokeWidth: "1.5",
                  strokeLinejoin: "round"
                }
              )
            }
          ),
          L ? /* @__PURE__ */ U(
            "svg",
            {
              className: "ws-node-running-border is-spin is-hexagon",
              "aria-hidden": "true",
              viewBox: "0 0 100 100",
              preserveAspectRatio: "none",
              children: [
                /* @__PURE__ */ f(
                  "polygon",
                  {
                    className: "ws-node-running-track",
                    points: "50,5 92,28 92,72 50,95 8,72 8,28",
                    pathLength: "100"
                  }
                ),
                /* @__PURE__ */ f(
                  "polygon",
                  {
                    className: "ws-node-running-progress",
                    points: "50,5 92,28 92,72 50,95 8,72 8,28",
                    pathLength: "100",
                    strokeDasharray: "18 82",
                    strokeDashoffset: "0"
                  }
                )
              ]
            }
          ) : null,
          /* @__PURE__ */ U("div", { className: "ws-node-flow-content", children: [
            /* @__PURE__ */ f("div", { className: "ws-node-flow-avatar", children: /* @__PURE__ */ f(Cg, { size: 16, className: "ws-icon-blue" }) }),
            /* @__PURE__ */ f(
              ea,
              {
                className: "ws-node-flow-title",
                title: r.title,
                onRename: v ? (G) => v(r.id, { title: G, titleMode: "manual" }) : void 0
              }
            )
          ] }),
          /* @__PURE__ */ f(
            Ye,
            {
              id: "input-0",
              type: "target",
              position: Je.Left,
              className: "is-in",
              style: i?.input
            }
          ),
          /* @__PURE__ */ f(
            Ye,
            {
              id: "output-0",
              type: "source",
              position: Je.Right,
              className: "is-out",
              style: i?.output
            }
          ),
          /* @__PURE__ */ f(
            la,
            {
              node: r,
              onOpenFeedbackRecord: I
            }
          ),
          /* @__PURE__ */ f(ua, { node: r, onShowNodeDetail: l }),
          /* @__PURE__ */ f(kn, { node: r, selected: t })
        ]
      }
    );
  }
  if (r.type === "function") {
    const L = r.functionOption?.key || "", G = sn(r, "start"), { onRunFunctionNode: fe, requestConfirm: me } = r, ve = Pt(u), pe = ve, be = Ai(r), Be = () => {
      fe(r).catch((Ne) => {
        o(Ne instanceof Error ? Ne.message : "执行出错");
      });
    }, de = () => {
      if (!pe) {
        if (yb(r)) {
          me({
            title: `执行「${r.title}」`,
            description: hb(r),
            confirmText: "执行",
            onConfirm: Be
          });
          return;
        }
        Be();
      }
    }, ze = (Ne) => {
      Ne.preventDefault(), Ne.stopPropagation(), de();
    };
    return /* @__PURE__ */ U(
      "div",
      {
        className: `ws-node-function-wrap ${t ? "is-selected" : ""} ${pe ? "is-running" : ""} ${be ? "has-result-card" : ""} is-${L || "default"}`,
        children: [
          /* @__PURE__ */ f(
            xo,
            {
              message: n,
              onDismiss: () => o("")
            }
          ),
          /* @__PURE__ */ U(
            "div",
            {
              className: "ws-node-function-pill",
              role: "button",
              tabIndex: 0,
              "aria-disabled": pe,
              onClick: ze,
              onKeyDown: (Ne) => {
                Ne.key !== "Enter" && Ne.key !== " " || (Ne.preventDefault(), Ne.stopPropagation(), de());
              },
              children: [
                /* @__PURE__ */ f("div", { className: "ws-node-function-icon", children: ve ? /* @__PURE__ */ f(zo, { size: 15, className: "ws-spin" }) : Jv(L, G) }),
                /* @__PURE__ */ f("span", { className: "ws-node-function-title", children: ve ? u?.status === "waiting" ? "等待中" : "运行中" : r.title })
              ]
            }
          ),
          be ? /* @__PURE__ */ f(
            sb,
            {
              node: r,
              running: pe,
              onShowNodeDetail: l
            }
          ) : null,
          /* @__PURE__ */ f(
            ur,
            {
              node: r,
              onShowNodeDetail: l
            }
          ),
          /* @__PURE__ */ f(
            Ye,
            {
              id: "input-0",
              type: "target",
              position: Je.Left,
              className: "is-in",
              style: i?.input
            }
          ),
          /* @__PURE__ */ f(
            Ye,
            {
              id: "output-0",
              type: "source",
              position: Je.Right,
              className: "is-out",
              style: i?.output
            }
          ),
          /* @__PURE__ */ f(
            la,
            {
              node: r,
              onOpenFeedbackRecord: I
            }
          ),
          be ? null : /* @__PURE__ */ f(ua, { node: r, onShowNodeDetail: l }),
          /* @__PURE__ */ f(kn, { node: r, selected: t })
        ]
      }
    );
  }
  if (r.type === "asset") {
    if (r.kind === "image") {
      const de = aa(r), ze = xn(r), Ne = hr(ze, de), zt = ii(r, v), dt = [
        "ws-node-image-wrap",
        t ? "is-selected" : "",
        de.imageUrl ? "has-media" : ""
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ U("div", { className: dt, children: [
        /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
          /* @__PURE__ */ f(ud, { size: 13, className: "ws-icon-green" }),
          /* @__PURE__ */ f("span", { children: r.title || "图片资产" })
        ] }),
        /* @__PURE__ */ f("div", { className: "ws-node-image-container ws-node-content-container", children: Ne ? /* @__PURE__ */ f("div", { className: "ws-node-scroll-content nowheel", children: /* @__PURE__ */ f(
          wr,
          {
            output: ze,
            fallback: de.text || r.description || "图片资产",
            mediaGridKind: "image",
            className: "ws-canvas-content-view"
          }
        ) }) : de.imageUrl ? /* @__PURE__ */ f(
          Fa,
          {
            src: de.imageUrl,
            alt: r.title,
            className: "ws-node-image-raw",
            onMediaSize: zt
          }
        ) : /* @__PURE__ */ U("div", { className: "ws-node-image-empty", children: [
          /* @__PURE__ */ f(ud, { size: 24 }),
          /* @__PURE__ */ f("span", { children: de.text || r.description || "图片资产" })
        ] }) }),
        /* @__PURE__ */ f(
          Ye,
          {
            id: "input-0",
            type: "target",
            position: Je.Left,
            className: "is-in"
          }
        ),
        /* @__PURE__ */ f(
          Ye,
          {
            id: "output-0",
            type: "source",
            position: Je.Right,
            className: "is-out"
          }
        ),
        /* @__PURE__ */ f(
          ur,
          {
            node: r,
            onShowNodeDetail: l
          }
        ),
        /* @__PURE__ */ f(kn, { node: r, selected: t })
      ] });
    }
    if (r.kind === "video") {
      const de = aa(r), ze = xn(r), Ne = hr(ze, de), zt = ii(r, v), dt = [
        "ws-node-video-wrap",
        t ? "is-selected" : "",
        de.videoUrl || de.imageUrl ? "has-media" : ""
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ U("div", { className: dt, children: [
        /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
          /* @__PURE__ */ f(ld, { size: 13, className: "ws-icon-green" }),
          /* @__PURE__ */ f("span", { children: r.title || "视频资产" })
        ] }),
        /* @__PURE__ */ f("div", { className: "ws-node-video-container ws-node-content-container", children: Ne ? /* @__PURE__ */ f("div", { className: "ws-node-scroll-content nowheel", children: /* @__PURE__ */ f(
          wr,
          {
            output: ze,
            fallback: de.text || r.description || "视频资产",
            mediaGridKind: "video",
            className: "ws-canvas-content-view"
          }
        ) }) : de.videoUrl ? /* @__PURE__ */ f(
          li,
          {
            src: de.videoUrl,
            poster: de.videoPosterUrl,
            className: "ws-node-video-raw",
            ariaLabel: r.title || "视频资产",
            objectFit: "contain",
            allowDragFromVideo: !0,
            playButtonOnly: !0,
            onMediaSize: zt
          },
          de.videoUrl
        ) : de.imageUrl ? /* @__PURE__ */ f(
          Fa,
          {
            src: de.imageUrl,
            alt: r.title,
            className: "ws-node-video-raw",
            onMediaSize: zt
          }
        ) : /* @__PURE__ */ U("div", { className: "ws-node-image-empty", children: [
          /* @__PURE__ */ f(ld, { size: 24 }),
          /* @__PURE__ */ f("span", { children: de.text || r.description || "视频资产" })
        ] }) }),
        /* @__PURE__ */ f(
          Ye,
          {
            id: "input-0",
            type: "target",
            position: Je.Left,
            className: "is-in"
          }
        ),
        /* @__PURE__ */ f(
          Ye,
          {
            id: "output-0",
            type: "source",
            position: Je.Right,
            className: "is-out"
          }
        ),
        /* @__PURE__ */ f(
          ur,
          {
            node: r,
            onShowNodeDetail: l
          }
        ),
        /* @__PURE__ */ f(kn, { node: r, selected: t })
      ] });
    }
    const L = aa(r), G = kc(r), fe = xn(r), me = hc(r), ve = Xe(fe) ? fe : G ? { rich: G } : me || L.text, pe = hr(ve, L), be = !!(L.imageUrl || L.videoUrl || L.audioUrl), Be = [
      "ws-node-text-wrap",
      t ? "is-selected" : "",
      be ? "has-media" : ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ U("div", { className: Be, children: [
      /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
        /* @__PURE__ */ f(_g, { size: 13, className: "ws-icon-green" }),
        /* @__PURE__ */ f("span", { children: r.title })
      ] }),
      /* @__PURE__ */ f("div", { className: "ws-node-text-card", children: !pe && L.imageUrl ? /* @__PURE__ */ f("div", { className: "ws-node-text-media", children: /* @__PURE__ */ f(
        "img",
        {
          src: L.imageUrl,
          alt: Nr(L) || r.title,
          loading: "lazy",
          decoding: "async"
        }
      ) }) : !pe && L.videoUrl ? /* @__PURE__ */ f("div", { className: "ws-node-text-media", children: /* @__PURE__ */ f(
        li,
        {
          src: L.videoUrl,
          poster: L.videoPosterUrl,
          ariaLabel: Nr(L) || r.title,
          objectFit: "cover",
          allowDragFromVideo: !0,
          playButtonOnly: !0
        },
        L.videoUrl
      ) }) : !pe && L.audioUrl ? /* @__PURE__ */ f("div", { className: "ws-node-text-media is-audio", children: /* @__PURE__ */ f(
        De,
        {
          fallback: /* @__PURE__ */ f(Ae, { label: "正在加载音频", compact: !0 }),
          children: /* @__PURE__ */ f(wu, { src: L.audioUrl })
        }
      ) }) : !pe && L.fileUrl ? /* @__PURE__ */ U("div", { className: "ws-node-text-file", children: [
        /* @__PURE__ */ f(Za, { size: 16 }),
        /* @__PURE__ */ f("span", { children: Nr(L) || "文件内容" })
      ] }) : /* @__PURE__ */ f("div", { className: "ws-node-scroll-content nowheel", children: /* @__PURE__ */ f(
        wr,
        {
          output: ve,
          fallback: me || L.text || "暂无内容",
          mediaGridKind: Ss(L),
          className: "ws-canvas-content-view"
        }
      ) }) }),
      /* @__PURE__ */ f(
        Ye,
        {
          id: "input-0",
          type: "target",
          position: Je.Left,
          className: "is-in"
        }
      ),
      /* @__PURE__ */ f(
        Ye,
        {
          id: "output-0",
          type: "source",
          position: Je.Right,
          className: "is-out"
        }
      ),
      /* @__PURE__ */ f(
        ur,
        {
          node: r,
          onShowNodeDetail: l
        }
      ),
      /* @__PURE__ */ f(kn, { node: r, selected: t })
    ] });
  }
  if (r.type === "power") {
    const L = Pt(u), G = cu(r.power, r.kind), fe = j ? Va(
      L ? [u?.streamOutput, ri(r)] : ri(r)
    ) : null, me = Ft(r), ve = L ? "running" : u?.status === "error" ? "error" : u?.status === "success" && !me ? "running" : me ? "complete" : "empty", pe = !!(!re && !E && !j && !X && u?.streamStarted && (u.streamText || u.streamOutput) && u.status !== "success"), be = pe ? u?.streamOutput ? oo(u.streamOutput, "audio") : {
      text: u?.streamText || "",
      imageUrl: "",
      videoUrl: "",
      audioUrl: "",
      fileUrl: ""
    } : $o(r), Be = pe ? u?.streamOutput || { text: u?.streamText || "" } : xn(r), de = re || E || j || X || pe || me, ze = !re && !E && !j && !X && !!(be.imageUrl || be.videoUrl || be.audioUrl || be.fileUrl), Ne = r.embedded ? void 0 : ii(r, v), zt = re ? Mc(
      r,
      u?.streamOutput || r.resultOutput
    ) : null, dt = zt ? zt.status === "failed" : !!r.runError, En = [
      "ws-node-power-wrap",
      t ? "is-selected" : "",
      re ? "is-writing" : "",
      E ? "is-storyboard" : "",
      j ? "is-storyboard-grid" : "",
      X ? "is-video-compose" : "",
      G ? "is-audio" : "",
      r.embedded ? "is-embedded" : "",
      de ? "has-content" : "",
      ze ? "has-media" : ""
    ].filter(Boolean).join(" "), ge = (ue) => /* @__PURE__ */ U("div", { className: "ws-node-floating-meta", children: [
      /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
        /* @__PURE__ */ f(
          Og,
          {
            power: r.power,
            kind: r.kind,
            outputType: r.outputType,
            size: 13,
            className: "ws-icon-violet"
          }
        ),
        /* @__PURE__ */ f(
          ea,
          {
            className: "ws-node-floating-title",
            title: r.title,
            onRename: v && !P ? (ut) => v(r.id, { title: ut, titleMode: "manual" }) : void 0
          }
        )
      ] }),
      ue
    ] }), Qe = (ue, ut, Ke) => /* @__PURE__ */ U(
      "div",
      {
        className: `${En}${Ke ? " is-running" : dt ? " is-error" : ""}`,
        children: [
          /* @__PURE__ */ f(
            xo,
            {
              message: n,
              onDismiss: () => o("")
            }
          ),
          ge(ut),
          /* @__PURE__ */ U("div", { className: "ws-node-power-card", children: [
            Ke ? /* @__PURE__ */ U("svg", { className: "ws-node-running-border is-spin", "aria-hidden": "true", children: [
              /* @__PURE__ */ f(
                "rect",
                {
                  className: "ws-node-running-track",
                  x: "0",
                  y: "0",
                  width: "100%",
                  height: "100%",
                  rx: "6",
                  pathLength: "100"
                }
              ),
              /* @__PURE__ */ f(
                "rect",
                {
                  className: "ws-node-running-progress",
                  x: "0",
                  y: "0",
                  width: "100%",
                  height: "100%",
                  rx: "6",
                  pathLength: "100",
                  strokeDasharray: "18 82",
                  strokeDashoffset: "0"
                }
              )
            ] }) : null,
            ue
          ] }),
          r.runError && !Ke && !re ? /* @__PURE__ */ f(
            Cb,
            {
              projectId: a,
              node: r,
              onOpenDetail: l ? () => l(r) : void 0
            }
          ) : null,
          /* @__PURE__ */ f(
            Ye,
            {
              id: "input-0",
              type: "target",
              position: Je.Left,
              className: "is-in"
            }
          ),
          /* @__PURE__ */ f(
            Ye,
            {
              id: "output-0",
              type: "source",
              position: Je.Right,
              className: "is-out"
            }
          ),
          re || E || we || j || X ? null : /* @__PURE__ */ f(
            ur,
            {
              node: r,
              onShowNodeDetail: l
            }
          ),
          /* @__PURE__ */ f(kn, { node: r, selected: t })
        ]
      }
    );
    return re ? /* @__PURE__ */ f(
      De,
      {
        fallback: Qe(
          /* @__PURE__ */ f(Ae, { label: "正在加载创作工作区", compact: !0 }),
          null,
          L
        ),
        children: /* @__PURE__ */ f(
          Em,
          {
            renderFrame: Qe,
            canvasRun: r.canvasRun,
            canvasRunStopping: r.canvasRunStopping,
            runningNode: u,
            onStopCanvasRun: () => r.onStopNodeCanvasRun(r.id),
            onCreateStorySetting: () => r.onCreateStorySetting(r.id),
            onCreateStoryboards: () => r.onCreateStoryboards(r.id),
            projectId: a,
            canvasId: r.canvasId,
            node: r,
            output: u?.streamOutput || xn(r),
            running: L,
            readonly: !r.interactive,
            onAssetUpdated: (ue) => ob(r, ue),
            onOpenDetail: (ue) => l(
              ue ? { ...r, resultOutput: { writing: ue } } : r
            )
          }
        )
      }
    ) : Qe(
      /* @__PURE__ */ f(Yt, { children: X ? /* @__PURE__ */ f(
        De,
        {
          fallback: /* @__PURE__ */ f(Ae, { label: "正在加载视频合成" }),
          children: /* @__PURE__ */ f(
            Fm,
            {
              teamId: r.teamId,
              projectId: a,
              canvasId: r.canvasId,
              outputAssetId: xc(r),
              composition: r.composerDraft?.videoComposition,
              referenceItems: N.filter(
                (ue) => ue.source !== "current" || ue.id !== r.id
              ),
              connectedMediaReferences: S,
              running: L,
              onChange: M ? (ue) => M(r.id, {
                ...r.composerDraft || {},
                videoComposition: ue
              }) : void 0,
              onConnectedMediaEdgeRemove: x,
              onRun: $ ? (ue) => {
                $({
                  ...r,
                  composerDraft: {
                    ...r.composerDraft || {},
                    videoComposition: ue
                  }
                }).catch(
                  (ut) => o(
                    ut instanceof Error ? ut.message : "视频合成失败"
                  )
                );
              } : void 0,
              onOpenDetail: l ? () => l(r) : void 0
            }
          )
        }
      ) : we ? /* @__PURE__ */ f(De, { fallback: /* @__PURE__ */ f(Ae, { label: "正在加载设定" }), children: /* @__PURE__ */ f(
        Bm,
        {
          workspace: r.storyboardWorkspace,
          readonly: !r.interactive,
          node: r,
          onOpenDetail: l ? () => l(r) : void 0
        }
      ) }) : E ? /* @__PURE__ */ U(
        De,
        {
          fallback: /* @__PURE__ */ f(Ae, { label: "正在加载分镜内容", compact: !0 }),
          children: [
            r.settingUpdateReason && /* @__PURE__ */ f("p", { className: "ws-node-desc", role: "status", children: r.settingUpdateReason }),
            /* @__PURE__ */ f(
              zm,
              {
                output: L ? u?.streamOutput || u?.streamText || "" : ri(r),
                status: ve,
                completedShotCount: Number(
                  u?.streamOutput?.meta?.completed_count || 0
                ),
                targetShotCount: u?.targetCount || 0,
                workspace: r.storyboardWorkspace,
                scriptEditContext: r.interactive && me ? {
                  projectId: a,
                  canvasId: r.canvasId,
                  node: c,
                  onSaved: (ue) => r.onStoryboardScriptSaved(r.canvasId, r.id, ue)
                } : void 0,
                onOpenDetail: me && l ? (ue, ut) => l(r, ut, ue) : void 0,
                onRegenerateScreenplay: r.interactive && !L ? () => {
                  r.onRunBackendNode(r.sourceNode, {
                    storyboardAction: "screenplay"
                  });
                } : void 0,
                onConfirm: r.interactive && me ? () => y(r.id) : void 0
              }
            )
          ]
        }
      ) : j ? /* @__PURE__ */ f(
        De,
        {
          fallback: /* @__PURE__ */ f(Ae, { label: "正在加载分镜宫格", compact: !0 }),
          children: /* @__PURE__ */ f(
            lm,
            {
              grid: fe,
              aspectRatio: _v(r),
              running: L,
              layout: r.composerDraft?.storyboardGridLayout,
              onLayoutChange: M ? (ue) => M(r.id, {
                ...r.composerDraft || {},
                storyboardGridLayout: ue
              }) : void 0,
              onImport: D ? () => D(r.id) : void 0,
              onFrameImport: D ? (ue, ut) => D(r.id, ut) : void 0,
              onSlotImport: D ? (ue) => D(r.id, ue) : void 0,
              onEdit: fe && l ? () => l(r) : void 0
            }
          )
        }
      ) : /* @__PURE__ */ U(Yt, { children: [
        de ? /* @__PURE__ */ f(
          gf,
          {
            preview: be,
            output: Be,
            fallback: r.description,
            streaming: L && pe,
            videoObjectFit: r.embedded ? "contain" : "cover",
            onMediaSize: Ne,
            compactMediaGrid: df(
              r,
              be
            )
          }
        ) : /* @__PURE__ */ f(Rb, {}),
        r.settingUpdateReason && /* @__PURE__ */ f("div", { className: "ws-node-desc", role: "status", children: r.settingUpdateReason }),
        /* @__PURE__ */ f(
          si,
          {
            active: L,
            message: u?.reconnecting ? "正在重新连接" : u?.statusText,
            compact: !0
          }
        )
      ] }) }),
      /* @__PURE__ */ f(
        Om,
        {
          runTiming: r.runTiming,
          runningNode: u,
          showEstimate: !s
        }
      ),
      L
    );
  }
  return /* @__PURE__ */ U("div", { className: `ws-node ${t ? "is-selected" : ""}`, children: [
    /* @__PURE__ */ f(
      Ye,
      {
        id: "input-0",
        type: "target",
        position: Je.Left,
        className: "is-in"
      }
    ),
    /* @__PURE__ */ f(
      Ye,
      {
        id: "output-0",
        type: "source",
        position: Je.Right,
        className: "is-out"
      }
    ),
    /* @__PURE__ */ f("div", { className: "ws-node-title", children: r.title }),
    /* @__PURE__ */ f("div", { className: "ws-node-desc", children: r.description }),
    /* @__PURE__ */ f(ur, { node: r, onShowNodeDetail: l }),
    /* @__PURE__ */ f(kn, { node: r, selected: t })
  ] });
}
function mf(e, t) {
  return Dc(e.data, t.data) && e.selected === t.selected;
}
function Dc(e, t) {
  return e === t || e.sourceNode === t.sourceNode && e.projectId === t.projectId && e.canvasId === t.canvasId && e.teamId === t.teamId && e.space === t.space && e.catalogCache === t.catalogCache && e.runningNode === t.runningNode && e.canvasRun === t.canvasRun && e.canvasRunStopping === t.canvasRunStopping && sf(e.groupMembers, t.groupMembers) && Uv(e.groupRuntime, t.groupRuntime) && e.canvasReferenceItems === t.canvasReferenceItems && e.connectedMediaReferences === t.connectedMediaReferences && e.interactive === t.interactive && e.structureLocked === t.structureLocked && e.storyboardSourceNode === t.storyboardSourceNode && bb(
    e.storyboardWorkspace,
    t.storyboardWorkspace
  ) && e.runBlockedReason === t.runBlockedReason && e.showNodeSettings === t.showNodeSettings && Mv(e.inputContext, t.inputContext);
}
function bb(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.frameId === t.frameId && e.sourceNodeId === t.sourceNodeId && e.groupCount === t.groupCount && e.workNodeCount === t.workNodeCount && e.completedCount === t.completedCount && e.running === t.running && e.stopping === t.stopping && e.executionStatus === t.executionStatus && e.currentNodeTitle === t.currentNodeTitle && e.settingSource?.title === t.settingSource?.title && e.settingSource?.onOpen === t.settingSource?.onOpen && e.onReferenceResult === t.onReferenceResult && e.runBlockedReason === t.runBlockedReason && !!e.onStop == !!t.onStop && Nb(e.groups, t.groups);
}
function Nb(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => {
    const s = t[o];
    return n.id === s.id && n.title === s.title && n.materialType === s.materialType && n.memberCount === s.memberCount && n.runnableCount === s.runnableCount && n.completedCount === s.completedCount && n.failedCount === s.failedCount && n.status === s.status && n.runBlockedReason === s.runBlockedReason && n.stopping === s.stopping && !!n.onRun == !!s.onRun && !!n.onStop == !!s.onStop && Ib(n.results, s.results);
  });
}
function Ib(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => {
    const s = t[o];
    return n.nodeId === s.nodeId && n.status === s.status && Dc(n.node, s.node);
  });
}
function Sb(e, t) {
  return e === t || e.id === t.id && e.type === t.type && e.position.x === t.position.x && e.position.y === t.position.y && e.selected === t.selected && e.className === t.className && e.draggable === t.draggable && e.deletable === t.deletable && e.selectable === t.selectable && e.connectable === t.connectable && e.focusable === t.focusable && e.zIndex === t.zIndex && e.dragHandle === t.dragHandle && e.initialWidth === t.initialWidth && e.initialHeight === t.initialHeight && e.style?.width === t.style?.width && e.style?.height === t.style?.height ? e === t ? !0 : Dc(
    e.data,
    t.data
  ) : !1;
}
function Cb({
  projectId: e,
  node: t,
  onOpenDetail: n
}) {
  const { error: o } = $m(e, t), { summary: s } = Vm(o), r = Uo(t.resultOutput) ? t.resultOutput : {}, i = Uo(r.meta) ? r.meta : {}, c = t.kind === "video" || t.power?.kind === "video" ? "条视频" : "张", a = i.partial === !0 && i.requested_count ? `本次已生成 ${Number(i.generated_count) || 0}/${Number(i.requested_count)} ${c} · ` : t.asset ? "本次失败，显示上次结果 · " : "", u = /* @__PURE__ */ U(Yt, { children: [
    /* @__PURE__ */ f(Bu, { size: 14 }),
    /* @__PURE__ */ U("span", { children: [
      a,
      s
    ] })
  ] });
  return n ? /* @__PURE__ */ f(
    "button",
    {
      type: "button",
      className: "ws-node-run-error is-action nodrag nowheel",
      "aria-label": `打开错误详情：${s}`,
      onClick: (l) => {
        l.stopPropagation(), n();
      },
      children: u
    }
  ) : /* @__PURE__ */ f("div", { className: "ws-node-run-error", children: u });
}
function gf({
  preview: e,
  output: t,
  fallback: n,
  streaming: o,
  generating: s = !1,
  videoObjectFit: r = "contain",
  onMediaSize: i,
  showMediaCaption: c = !0,
  compactMediaGrid: a = !1
}) {
  const u = ee(null), l = ee(!0), y = c ? Nr(e) : "", v = hr(t, e), I = Ss(e), N = !!(a && Ru(t, I));
  return le(() => {
    if (!o) {
      l.current = !0;
      return;
    }
    const S = u.current;
    !S || !l.current || (S.scrollTop = S.scrollHeight);
  }, [e.text, o]), !v && e.imageUrl ? /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-generated-media ${s ? "is-generating" : ""}`,
      children: [
        /* @__PURE__ */ f(
          Fa,
          {
            src: e.imageUrl,
            alt: y || "生成图片",
            onMediaSize: i
          }
        ),
        y ? /* @__PURE__ */ f("p", { children: y }) : null,
        /* @__PURE__ */ f(si, { active: s })
      ]
    }
  ) : !v && e.videoUrl ? /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-generated-media ${s ? "is-generating" : ""}`,
      children: [
        /* @__PURE__ */ f(
          li,
          {
            src: e.videoUrl,
            poster: e.videoPosterUrl,
            className: "nopan nowheel",
            ariaLabel: y || "生成视频",
            objectFit: r,
            allowDragFromVideo: !0,
            playButtonOnly: !0,
            onMediaSize: i
          },
          e.videoUrl
        ),
        y ? /* @__PURE__ */ f("p", { children: y }) : null,
        /* @__PURE__ */ f(si, { active: s })
      ]
    }
  ) : !v && e.audioUrl ? /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-generated-media is-audio ${s ? "is-generating" : ""}`,
      children: [
        /* @__PURE__ */ f(
          De,
          {
            fallback: /* @__PURE__ */ f(Ae, { label: "正在加载音频", compact: !0 }),
            children: /* @__PURE__ */ f(wu, { src: e.audioUrl, autoPlay: o })
          }
        ),
        /* @__PURE__ */ f(si, { active: s })
      ]
    }
  ) : !v && e.fileUrl ? /* @__PURE__ */ U("div", { className: "ws-node-generated-file", children: [
    /* @__PURE__ */ f(Za, { size: 16 }),
    /* @__PURE__ */ f("span", { children: y || "文件内容" })
  ] }) : /* @__PURE__ */ f(
    "div",
    {
      ref: u,
      className: `ws-node-generated-text ws-node-scroll-content nowheel ${N ? "is-compact-media-grid" : ""}`,
      onScroll: (S) => {
        const x = S.currentTarget;
        l.current = x.scrollHeight - x.scrollTop - x.clientHeight < 12;
      },
      children: /* @__PURE__ */ f(
        wr,
        {
          output: t,
          fallback: e.text || n,
          streaming: o,
          mediaGridKind: I,
          compactMediaGrid: N,
          className: "ws-canvas-content-view"
        }
      )
    }
  );
}
function Fa({
  src: e,
  alt: t,
  className: n,
  onMediaSize: o
}) {
  const [s, r] = W(e);
  return le(() => {
    if (!e || e === s)
      return;
    let i = !0;
    const c = new Image();
    return c.onload = () => {
      (c.decode?.() || Promise.resolve()).catch(() => {
      }).then(() => {
        i && r(e);
      });
    }, c.src = e, () => {
      i = !1, c.onload = null;
    };
  }, [s, e]), /* @__PURE__ */ f(
    "img",
    {
      src: s,
      alt: t,
      className: n,
      loading: "lazy",
      decoding: "async",
      onLoad: (i) => o?.(
        i.currentTarget.naturalWidth,
        i.currentTarget.naturalHeight
      )
    }
  );
}
function si({
  active: e,
  message: t = "生成中",
  compact: n = !1
}) {
  return e ? /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-media-generating nodrag nopan nowheel ${n ? "is-compact" : ""}`,
      role: "status",
      "aria-live": "polite",
      title: t,
      onPointerDown: (o) => o.stopPropagation(),
      onClick: (o) => o.stopPropagation(),
      children: [
        /* @__PURE__ */ f(zo, { size: n ? 12 : 18, className: "ws-spin", "aria-hidden": "true" }),
        /* @__PURE__ */ f("span", { children: t })
      ]
    }
  ) : null;
}
function Nr(e) {
  const t = String(e.text || "").trim();
  return !t || Dn(t) ? "" : t;
}
function _b(e, t) {
  if (!Number.isFinite(e) || !Number.isFinite(t) || e <= 0 || t <= 0)
    return null;
  const n = e / t, o = 330, s = 340;
  let r = o, i = r / n;
  return i > s && (i = s, r = i * n), {
    width: Math.round(Qd(r, 150, o)),
    height: Math.round(Qd(i, 150, s))
  };
}
function ii(e, t, n = 0) {
  if (!(e.groupId || !t || !Ua(e)))
    return (o, s) => {
      const r = _b(o, s);
      if (!r)
        return;
      const i = {
        width: r.width,
        height: r.height + n
      };
      Math.abs((e.width || 0) - i.width) <= 2 && Math.abs((e.height || 0) - i.height) <= 2 || t(e.id, { ...i, sizeMode: "auto" });
    };
}
function Qd(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function Rb() {
  return /* @__PURE__ */ U("div", { className: "ws-node-power-empty", "aria-hidden": "true", children: [
    /* @__PURE__ */ f("span", {}),
    /* @__PURE__ */ f("span", {}),
    /* @__PURE__ */ f("span", {})
  ] });
}
function kb(e) {
  return xb(e.data);
}
function xb(e) {
  return e.type === "group" ? "#e85d75" : e.type === "asset" ? "#23c483" : e.type === "power" ? "#8b5cf6" : e.type === "agent" ? "#f59e0b" : e.type === "flow" ? "#3b82f6" : "#e85d75";
}
function Tb() {
  if (typeof window > "u")
    return 0;
  const e = new URLSearchParams(window.location.search);
  return Number(e.get("project_id") || e.get("id") || 0);
}
function Mb() {
  return typeof window > "u" ? 0 : Number(
    new URLSearchParams(window.location.search).get("canvas_id") || 0
  );
}
function lr(e) {
  if (typeof window > "u") return;
  const t = new URL(window.location.href);
  e > 0 ? t.searchParams.set("canvas_id", String(e)) : t.searchParams.delete("canvas_id"), window.History.prototype.replaceState.call(
    window.history,
    window.history.state,
    "",
    t
  );
}
function Ab(e) {
  if (typeof window > "u")
    return !1;
  try {
    return kp(
      window.localStorage.getItem(
        `${du}:${e}`
      )
    );
  } catch {
    return !1;
  }
}
function Db() {
  if (typeof window > "u")
    return Wi;
  try {
    return uu(
      Number(
        window.localStorage.getItem(lu) || Wi
      )
    );
  } catch {
    return Wi;
  }
}
function eu(e, t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(e, t);
    } catch {
    }
}
export {
  Xb as WorkSpacePage
};
