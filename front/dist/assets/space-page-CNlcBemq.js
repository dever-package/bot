import { a as U, j as f, F as Vt, u as Yf } from "./preloadable-Bb8h3OPm.js";
import { a9 as Ea, aa as Po, x as Zn, y as Ir, ab as dn, z as Jf, ac as eu, ad as At, n as Vc, l as is, ae as Xf, af as tu, ag as nu, B as Oa, D as jc, m as ou, ah as Kc, ai as qc, aj as ru, ak as Zf, al as Qf, am as ep, an as Ui, ao as tp, ap as np, aq as op, ar as Gc, as as rp, at as Hr, au as ir, av as Wc, aw as Fa, ax as Hc, ay as sp, az as su, C as ip, E as Qr, h as ap, i as iu, aA as cp, aB as dp, aC as up, aD as Li, aE as Yc, aF as oi, s as Jc, aG as Xc, aH as lp, aI as fp, aJ as pp, aK as mp, aL as gp, aM as Zc, aN as yp, aO as $i, aP as hp, aQ as wp, J as aa, aR as vp, aS as Qc, aT as bp, aU as Np, aV as Ip, aW as Cp, aX as Sp, aY as _p, aZ as Rp } from "./writing-reference-DQNhXaNA.js";
import { m as Cr, l as Ba, q as au, j as kp, s as xp, t as Tp, S as cu, u as Vi, e as du, v as uu, r as eo, c as Mp, w as Ap } from "./space-assistant-layout-B9KyeCM0.js";
import { p as _t, y as hi, o as lu, u as fu, v as Dp, X as Pp, Y as Ep, Z as ed, _ as Ks, $ as ri, a0 as as, a1 as Op, w as pu, a2 as Fp, a3 as Bp, a4 as zp, a5 as ca, a6 as td, a as mu, a7 as Ee, a8 as Pt, i as Up, a9 as gu, aa as Lp, ab as ys, ac as _o, ad as hs, e as Le, j as $p, ae as ws, af as yu, f as Vp, ag as da, ah as jp, ai as Kp, aj as Ro, L as za, d as si, ak as hu } from "./asset-audio-preview-C4yBsidb.js";
import { n as qp, o as wu, p as Ua, S as ii, q as Gp, r as La, t as Wp, f as Hp, s as Yp, l as vu, u as bu, w as Qt, x as ur, y as Js, z as Jp, A as vs, i as In, c as Xp, B as Cn, C as ji, D as Sr, E as Eo, d as yt, F as Nu, G as Yn, H as nd, I as lr, J as Ki, K as Zp, L as Qp, M as Iu, N as Cu, O as em, P as tm, Q as nm, R as Su, T as om, U as rm, W as $a, X as sm, Y as im, Z as am, _ as cm } from "./space-story-setting-reference-D-pV2yUh.js";
import { o as dm, s as _r, c as gr, C as yr, b as bs, P as ai, i as um, d as _u, e as lm } from "./space-content-view-D2FDRyiW.js";
import { e as od, h as Va, q as ar, t as fm, v as pm, w as rd, m as ua, s as mm, x as gm, S as ym, C as Te, y as hm, z as wm, B as vm, D as bm, A as sd, E as Nm, F as Im, G as Cm, H as Ru, I as Sm, J as _m, K as Rm, W as km, L as xm, M as cs, O as Tm, P as ku, p as Mm, Q as Am, R as Dm, T as Pm, U as Em, V as Om, a as Fm, X as Bm, Y as zm, Z as Um, b as Lm, _ as $m, u as Vm, c as jm } from "./node-detail-header-BWDSXdxV.js";
import { i as Dt, c as ja, S as Xn, o as xu } from "./space-node-runtime-BGcLi2Dn.js";
import { j as Km, c as qm, C as Gm, a as Wm, r as Hm, k as Ym, l as Jm } from "./writing-run-labels-DqVFjMBt.js";
import { b as ne, a as q, d as fe, h as O, u as se, l as ds, S as Me, r as Ka, p as Xm, o as Tu } from "./file-kind-X0KKJPkQ.js";
import { N as Zm, n as Qm, g as eg, B as id, E as tg, a as ng, b as og, i as rg, M as sg, c as ig, P as qe, H as ag } from "./interaction-B_rT_Dve.js";
import { k as qa, q as Mu, s as ad, ag as cg, h as dg, m as ug, aX as lg, aY as Au, a4 as fg, au as Du, P as Pu, L as la, c as pg, aZ as mg, r as Oo, j as Ga, i as gg, C as Wa, b as Ha, a_ as yg, X as Eu, A as hg, z as wg, ah as vg, a$ as bg, b0 as Ng, aU as Ig, b1 as Cg, l as Sg, W as _g, a8 as cd, a9 as dd, a7 as Rg, b2 as kg, e as Ou, x as Fu } from "./vendor-icons-B1zF1_4n.js";
import { t as xg, r as Xs } from "./asset-upload-progress-DID-32U3.js";
import { u as Tg } from "./project-dialogs-CS04PZmz.js";
import { O as Ya, a as Mg, Q as Bu, A as Ag, B as Dg, R as Pg, D as Eg, C as zu, T as Og } from "./space-media-references-avCwiXjr.js";
import { P as Fg } from "./power-icon-2NMK6GXo.js";
import { B as ft, x as Ns, y as ko, s as Et, z as qs, C as Bg } from "./asset-preview-CgWRZaeS.js";
import { n as zg, i as Ug } from "./text-content-save-actions-BczmN6OK.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./space-page-BJE8fROO.css", import.meta.url).href]);
function Lg(e) {
  const t = e.resultRef?.asset_id ?? e.asset?.id, n = e.resultRef?.version_id ?? e.asset?.version?.id ?? e.asset?.version_id, s = [e.asset?.version, ...e.asset?.versions || []].find(
    (r) => r && r.id === n && r.asset_id === t
  );
  return s ? od(e, s, {
    includeNodeResult: !1
  }) : od({
    ...e,
    asset: void 0,
    result: void 0,
    resultOutput: e.resultOutput
  });
}
const ud = 160, ld = 72, fd = 72, ci = 72, us = 24, ls = 24, fs = 40, xo = 2, di = { width: 180, height: 180 }, $g = "storyboard-derived-layout-v7";
function Uu(e) {
  const t = e.groups.map((N) => ({
    ...N,
    size: Kg(N)
  })), n = /* @__PURE__ */ new Map(), o = [...t].sort(Gs), s = qg(
    "workspace",
    o
  ), r = t.filter((N) => N.direction === "upstream").sort(Gs), i = t.filter(
    (N) => N.direction === "downstream" && N.powerKind !== "audio"
  ).sort(Gs), c = t.filter(
    (N) => N.direction === "downstream" && N.powerKind === "audio"
  ).sort(Gs), a = i.reduce(
    (N, I) => Math.max(N, I.size.height),
    0
  ), u = i.length ? e.sourceNode.y - a - fd : e.sourceNode.y, l = e.sourceNode.x - ud;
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
    }), y += N.size.height + fd;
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
    }), v += N.size.width + ld;
  let C = e.sourceNode.x + e.sourceNode.width + ud;
  for (const N of c)
    n.set(N.key, {
      bounds: {
        x: C,
        y: e.sourceNode.y,
        width: N.size.width,
        height: N.size.height
      },
      layoutKey: `${s}:${N.key}`
    }), C += N.size.width + ld;
  return n;
}
function Vg(e, t, n) {
  const o = t.filter((c) => c.groupId === e.id), s = n.kind === "audio", r = s ? n.width : Math.max(di.width, n.width), i = s ? n.height : Math.max(di.height, n.height);
  for (let c = 0; c < o.length + 100; c += 1) {
    const a = c % xo, u = Math.floor(c / xo), l = {
      x: e.x + us + a * (r + ls),
      y: e.y + ci + u * (i + fs)
    };
    if (o.every(
      (y) => !Gg(
        { ...l, width: n.width, height: n.height },
        y
      )
    ))
      return l;
  }
  return {
    x: e.x + us,
    y: e.y + ci
  };
}
function Lu(e, t) {
  const n = t.some((r) => r.kind === "audio"), o = {
    width: Math.max(
      n ? 0 : di.width,
      ...t.map((r) => r.width)
    ),
    height: Math.max(
      n ? 0 : di.height,
      ...t.map((r) => r.height)
    )
  }, s = /* @__PURE__ */ new Map();
  return t.forEach((r, i) => {
    const c = i % xo, a = Math.floor(i / xo);
    s.set(r.id, {
      x: e.x + us + c * (o.width + ls),
      y: e.y + ci + a * (o.height + fs)
    });
  }), {
    ...$u(t.length, o),
    positions: s
  };
}
function jg(e) {
  return Ea(e || void 0);
}
function Kg(e) {
  const t = jg(
    e.power || { kind: e.powerKind, outputType: "" }
  );
  return $u(e.itemCount, t);
}
function $u(e, t) {
  const n = Math.max(1, Math.ceil(e / xo));
  return {
    width: us * 2 + t.width * xo + ls * (xo - 1),
    height: ci + us + n * t.height + (n - 1) * fs
  };
}
function qg(e, t) {
  return [
    $g,
    e,
    ...t.map(
      (n) => `${n.key}:${n.itemCount}:${n.size.width}x${n.size.height}`
    )
  ].join("|");
}
function Gs(e, t) {
  return e.layoutIndex - t.layoutIndex || e.key.localeCompare(t.key);
}
function Gg(e, t) {
  return !(e.x + e.width + ls <= t.x || t.x + t.width + ls <= e.x || e.y + e.height + fs <= t.y || t.y + t.height + fs <= e.y);
}
const Vu = "storyboard-soundtrack", Wg = 0.35;
function Hg(e) {
  let t = !1;
  const n = e.map((o) => {
    if (o.storyboardItem?.itemType !== "video_compose" || !o.composerDraft?.videoComposition?.storyboardBaseline)
      return o;
    const s = o.storyboardItem.sourceNodeId, r = e.find((a) => a.id === s);
    if (!r) return o;
    const i = _t([
      r.asset?.version?.content,
      r.resultOutput
    ]);
    if (!i || !hi(i)) return o;
    const c = ju({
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
function ju(e) {
  const t = new Map(
    (e.current?.clips || []).map((a) => [a.id, a])
  ), n = e.storyboard.shots.map(
    (a, u) => ey({
      ...e,
      shot: a,
      index: u,
      current: t.get(a.id)
    })
  ), o = qp({
    version: 3,
    clips: Qg(
      n,
      e.storyboard.timeline_duration_ms
    ),
    audioTracks: [
      ...Jg(e.storyboard),
      ...Xg(e.storyboard, e.sourceNodeId, e.nodes)
    ],
    settings: e.current?.settings || { resolution: "auto", fps: 0 }
  }), s = e.current?.storyboardBaseline, r = lu(e.storyboard), i = pa(
    o.clips,
    s?.clips || [],
    e.current?.clips || [],
    (a, u, l) => Yg(a, u, l, r)
  ), c = pa(
    o.audioTracks,
    s?.audioTracks || [],
    e.current?.audioTracks || [],
    (a, u, l) => fa(a, u, l, [
      "audio",
      "startTime",
      "sourceStart",
      "kind",
      "volume",
      "fit",
      "loop",
      "fadeOut"
    ])
  );
  return {
    ...o,
    clips: r ? i.map((a) => ({
      ...a,
      originalVolume: 0,
      speechTracks: [],
      subtitleTracks: []
    })) : i,
    audioTracks: r ? c.filter((a) => a.id === Vu).map((a) => ({ ...a, volume: 1, kind: "music" })) : c,
    storyboardBaseline: {
      clips: o.clips.map(Ku),
      audioTracks: o.audioTracks
    }
  };
}
function Yg(e, t, n, o) {
  const s = fa(e, t, n, [
    "title",
    "visualVideo",
    "originalAudioSource",
    "duration",
    "originalVolume",
    "useOriginalVideo"
  ]);
  return s.speechTracks = o ? [] : pa(
    e.speechTracks,
    t?.speechTracks || [],
    n.speechTracks,
    (r, i, c) => fa(r, i, c, [
      "audio",
      "startTime",
      "sourceStart",
      "fit",
      "kind",
      "characterId",
      "text",
      "volume"
    ])
  ), s.subtitleTracks = e.subtitleTracks, Ku(s);
}
function Ku(e) {
  const t = {
    ...e,
    subtitleTracks: ty(
      e.subtitleTracks,
      e.speechTracks,
      e.duration
    )
  };
  return {
    ...t,
    blockingIssues: wu(t)
  };
}
function fa(e, t, n, o) {
  if (!t) return e;
  const s = { ...e };
  for (const r of o)
    JSON.stringify(n[r]) !== JSON.stringify(t[r]) && (s[r] = n[r]);
  return s;
}
function pa(e, t, n, o) {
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
      id: Vu,
      ...n > 0 && o > 0 ? {
        audio: { assetId: n, versionId: o, label: t.label || "主音轨" }
      } : {},
      startTime: 0,
      sourceStart: (e.storyboard_range_start_ms || 0) / 1e3,
      kind: "music",
      volume: lu(e) ? 1 : 0.35,
      fit: "trim",
      loop: !1,
      fadeOut: Zg(e) ? 0 : 1
    }
  ];
}
function Xg(e, t, n) {
  return fu(e) ? Ep(e).map(({ speech: o, startTime: s }) => {
    const r = Ja(wi(n, t, "speech", o.id));
    return {
      id: o.id,
      ...r ? { audio: r } : {},
      startTime: s,
      sourceStart: 0,
      kind: "narration",
      volume: 1,
      fit: "strict",
      loop: !1,
      fadeOut: 0
    };
  }) : [];
}
function Zg(e) {
  const t = e.storyboard_range_start_ms, n = e.storyboard_range_end_ms, o = e.storyboard_soundtrack_duration_ms;
  return t != null && n != null && o != null && (t > 0 || n < o);
}
function Qg(e, t) {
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
function ey(e) {
  const t = wi(
    e.nodes,
    e.sourceNodeId,
    "shot",
    e.shot.id
  ), n = Ja(t), o = !!e.current?.useOriginalVideo, s = fu(e.storyboard), r = s ? e.shot.speech.filter((y) => y.kind === "dialogue" && y.text.trim()).map(
    (y) => oy(e.nodes, e.sourceNodeId, y)
  ) : [], i = Dp(e.storyboard) ? ny(e.nodes, e.sourceNodeId, e.shot.id) : [], c = n, a = Pp(e.storyboard), u = {
    type: "none",
    durationMs: 0
  }, l = {
    id: e.shot.id,
    title: `镜头 ${e.shot.order || e.index + 1}`,
    ...c ? { visualVideo: c } : {},
    ...n ? { originalAudioSource: n } : {},
    duration: e.shot.duration,
    // The shot contains ambience and effects; separate speech is mixed above them.
    originalVolume: a ? 1 : s ? Wg : 0,
    speechTracks: r,
    subtitleTracks: i,
    useOriginalVideo: o,
    blockingIssues: [],
    transitionToNext: u
  };
  return {
    ...l,
    blockingIssues: wu(l)
  };
}
function ty(e, t, n) {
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
function ny(e, t, n) {
  const o = wi(e, t, "subtitle", n), s = ed(o?.resultOutput);
  return (Array.isArray(s.tracks) ? s.tracks : []).flatMap((i) => {
    const c = ed(i), a = Ks(c.id), u = Ks(c.text);
    if (!a || !u)
      return [];
    const l = pd(c.end_time ?? c.endTime), y = Ks(c.speech_id ?? c.speechId);
    return [
      {
        id: a,
        text: u,
        startTime: Math.max(
          0,
          pd(c.start_time ?? c.startTime)
        ),
        ...l > 0 ? { endTime: l } : {},
        ...y ? { speechId: y } : {},
        source: Ks(c.source) === "speech" ? "speech" : "caption"
      }
    ];
  });
}
function oy(e, t, n) {
  const o = wi(e, t, "speech", n.id), s = Ja(o);
  return {
    id: n.id,
    ...s ? { audio: s } : {},
    startTime: n.start_time,
    sourceStart: 0,
    fit: "strict",
    kind: n.kind,
    ...n.character_id ? { characterId: n.character_id } : {},
    text: n.text,
    volume: 1
  };
}
function wi(e, t, n, o) {
  return e.find(
    (s) => s.storyboardItem?.sourceNodeId === t && s.storyboardItem.itemType === n && s.storyboardItem.itemId === o
  );
}
function Ja(e) {
  const t = Number(e?.resultRef?.asset_id || 0), n = Number(e?.resultRef?.version_id || 0), o = t && n ? t : Number(e?.asset?.id || 0), s = t && n ? n : Number(e?.asset?.version_id || e?.asset?.version?.id || 0);
  if (!(!o || !s))
    return {
      assetId: o,
      versionId: s,
      label: e?.title || "素材"
    };
}
function pd(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
const qu = "invalidated";
function Xa(e) {
  const t = e?.asset || e?.data?.asset, n = e?.version || t?.version || e?.data?.version, o = {};
  return No(o, "execution_id", e?.execution_id), No(o, "run_id", e?.run_id || n?.run_id), qi(o, "request_id", e?.request_id), No(o, "flow_run_id", e?.flow_run_id), No(
    o,
    "node_run_id",
    e?.node_run_id || n?.node_run_id
  ), No(o, "asset_id", e?.asset_id || t?.id), No(
    o,
    "version_id",
    e?.version_id || n?.id || t?.version_id
  ), No(
    o,
    "release_id",
    e?.release_id || n?.release_id
  ), qi(o, "role", e?.role || t?.role), qi(o, "status", e?.status), Object.keys(o).length > 0 && (o.updated_at = (/* @__PURE__ */ new Date()).toISOString()), Object.keys(o).length > 0 ? o : void 0;
}
function ry(e, t, n, o = !0) {
  const s = o || e?.resultRef?.status === qu || md(e, n), r = e?.resultRef;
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
  return md(e, n);
}
function md(e, t) {
  if (String(t?.status || "").trim().toLowerCase() !== "success")
    return !1;
  const n = Number(
    e?.asset?.id || e?.resultRef?.asset_id || 0
  ), o = Number(
    e?.asset?.version_id || e?.asset?.version?.id || e?.resultRef?.version_id || 0
  ), s = Number(t?.asset_id || 0), r = Number(t?.version_id || 0);
  return n > 0 && n === s && o > 0 && r > 0 && o !== r;
}
function sy(e) {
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
function No(e, t, n) {
  const o = Number(n || 0);
  o > 0 && (e[t] = o);
}
function qi(e, t, n) {
  typeof n == "string" && n.trim() && (e[t] = n.trim());
}
function gd(e) {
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
    Va(e.composerDraft, t).trim()
  ];
  return t.itemType === "shot_image" ? [
    ...s,
    t.frameMediaItems || [],
    t.imageSequenceFrames || []
  ] : s;
}
function yd(e) {
  const t = e.resultRef?.asset_id || e.asset?.id, n = e.resultRef?.version_id || e.asset?.version_id || e.asset?.version?.id;
  return JSON.stringify(t && n ? [t, n] : [
    e.asset?.version?.content,
    e.resultOutput
  ]);
}
function iy(e) {
  const t = e.resultRef?.asset_id || e.asset?.id, n = e.resultRef?.version_id || e.asset?.version_id || e.asset?.version?.id;
  return t && n ? `${t}:${n}` : "";
}
function Gi(e) {
  const t = e?.resultRef;
  return t?.execution_id ? `execution:${t.execution_id}` : t?.run_id ? `run:${t.run_id}` : "";
}
function ma(e, t, n, o) {
  const s = new Map(t.map((y) => [y.id, y])), r = /* @__PURE__ */ new Set(), i = (y) => y.storyboardItem?.sourceNodeId === n;
  for (const y of e) {
    if (!i(y)) continue;
    const v = y.storyboardItem.itemType;
    if (!["character", "scene", "prop", "shot_image", "shot", "speech", "subtitle"].includes(v)) continue;
    const C = s.get(y.id);
    (!C || JSON.stringify(gd(y)) !== JSON.stringify(gd(C))) && r.add(y.id);
  }
  const c = /* @__PURE__ */ new Map();
  for (const y of [...e, ...t]) {
    const v = y.storyboardItem;
    if (v)
      for (const C of [
        ...v.referenceNodeIds || [],
        ...v.dependencyNodeIds || []
      ]) {
        const N = c.get(C) || /* @__PURE__ */ new Set();
        N.add(y.id), c.set(C, N);
      }
  }
  const a = t.filter(
    (y) => y.storyboardItem?.itemType === "video_compose"
  );
  for (const y of [...e, ...t]) {
    if (!["shot", "speech", "subtitle"].includes(y.storyboardItem?.itemType || "")) continue;
    const v = c.get(y.id) || /* @__PURE__ */ new Set();
    a.filter(
      (C) => C.storyboardItem.sourceNodeId === y.storyboardItem.sourceNodeId
    ).forEach((C) => v.add(C.id)), c.set(y.id, v);
  }
  const u = (y, v = "") => {
    const C = [...y], N = new Set(C);
    for (let I = 0; I < C.length; I += 1)
      for (const x of c.get(C[I]) || [])
        N.has(x) || s.get(C[I])?.storyboardItem?.itemType === "shot_image" && s.get(x)?.storyboardItem?.itemType === "shot_image" || (N.add(x), !(v && Gi(s.get(x)) === v) && (r.add(x), C.push(x)));
  };
  u(r);
  for (const y of o || []) {
    if (!y.storyboardItem) continue;
    const v = s.get(y.id);
    if (!v || yd(y) === yd(v)) continue;
    const C = Gi(v), N = !iy(y) || C !== Gi(y) ? C : "";
    u([v.id], N);
  }
  let l = !1;
  return t.forEach((y, v) => {
    if (!r.has(y.id)) return;
    const C = Gu(y);
    C !== y && (t[v] = C, l = !0);
  }), l;
}
function Gu(e) {
  if (!e.asset && !e.resultRef && e.resultOutput == null) return e;
  const t = { ...e };
  if (delete t.asset, e.resultRef) {
    const { asset_id: n, version_id: o, ...s } = e.resultRef;
    t.resultRef = { ...s, status: qu };
  }
  return delete t.resultOutput, delete t.resultView, t;
}
function ay(e, t) {
  return e ? t ? "materialize" : "defer-materialize" : "refresh";
}
function cy(e, t, n, o) {
  return !t || ga(e, t) !== ga(n, o);
}
function ga(e, t) {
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
function Wu(e) {
  return !!e.storyboardItem && !!Va(e.composerDraft, e.storyboardItem).trim();
}
function dy(e, t) {
  const n = String(e.composerDraft?.prompt || "");
  if (!Wu(e))
    return null;
  const o = new Set(e.storyboardItem?.referenceNodeIds || []), s = e.storyboardItem ? {
    type: e.storyboardItem.itemType,
    continuityAnchor: e.storyboardItem.continuityAnchor,
    sharedEndShotId: e.storyboardItem.sharedEndShotId,
    sharedStartShotId: e.storyboardItem.sharedStartShotId,
    shotId: e.storyboardItem.shotId
  } : void 0, r = t.filter((v) => o.has(v.id)).map((v) => Ju(v, s, e.storyboardItem?.sourceNodeId)).filter((v) => !!v), i = new Set(
    e.storyboardItem?.externalReferenceAssetIds || []
  ), c = Zn(
    e.composerDraft?.promptContent
  ).filter((v) => i.has(v.refId)), a = t.find(
    (v) => v.id === e.storyboardItem?.sourceNodeId
  ), l = ((a ? _t([
    a.asset?.version?.content,
    a.resultOutput
  ]) : null)?.references || []).filter((v) => i.has(v.asset_id)).map(Xu), y = [
    ...r,
    ...c,
    ...l
  ];
  return {
    ...e.composerDraft || {},
    prompt: "",
    storyboardPromptOverride: void 0,
    promptContent: y.length ? Ir("", y) : void 0,
    paramValues: el(
      e.composerDraft?.paramValues,
      n,
      ""
    )
  };
}
function Sn(e, t, n) {
  const o = Nd(n);
  return e.find(
    (s) => Number(s.id || 0) > 0 && String(s.kind || "").trim().toLowerCase() === t && Nd(s.outputType) === o
  ) || null;
}
function hd(e) {
  return Hu(e, "materialize");
}
function Wi(e) {
  return Hu(e, "refresh");
}
function Hu(e, t) {
  let n = e.canvas;
  const o = e.sourceNodeIds ? new Set(e.sourceNodeIds) : null;
  for (const s of e.canvas.nodes) {
    if (t === "materialize" && s.id !== e.sourceNodeId || t === "refresh" && o?.has(s.id) === !1)
      continue;
    if (s.type === "power" && s.outputType === "setting") {
      n = al({ canvas: n, settingNode: s, assetCate: e.assetCate, powers: e.powers });
      continue;
    }
    if (s.type !== "power" || !Cr(
      s.power,
      s.kind,
      s.outputType
    ))
      continue;
    const r = _t([
      s.asset?.version?.content,
      s.resultOutput
    ]);
    if (!r || !hi(r))
      continue;
    const i = n.nodes.find((y) => y.id === s.id) || s;
    if (t === "refresh" && (i.storyboardFramePlanVersion || 0) >= ri) {
      n = vd({
        canvas: n,
        previousNodes: e.previousNodes,
        storyboardNode: i,
        storyboard: r,
        assetCate: e.assetCate,
        powers: e.powers,
        framePlanVersion: as(
          i.storyboardFramePlanVersion
        )
      });
      continue;
    }
    const c = uy(
      i,
      r
    ), a = as(
      i.storyboardFramePlanVersion
    ) || 0, u = i.storyboardMaterializedSignature !== c || a < ri, l = Op(
      i.storyboardFramePlanVersion,
      u
    );
    n = u ? fy({
      canvas: n,
      storyboardNode: i,
      storyboard: r,
      assetCate: e.assetCate,
      powers: e.powers,
      framePlanVersion: l
    }) : vd({
      canvas: n,
      storyboardNode: i,
      storyboard: r,
      assetCate: e.assetCate,
      powers: e.powers,
      framePlanVersion: l
    }), n = ly(
      n,
      i.id,
      c,
      l
    );
  }
  return vi({ canvas: n, assetCate: e.assetCate, powers: e.powers });
}
function wd(e, t) {
  if (e?.outputType === "setting") {
    const r = _r({ ...e, ...t });
    return !!(r && e.storyboardMaterializedSignature !== Pe(JSON.stringify(r)));
  }
  if (!e || e.type !== "power" || !Cr(e.power, e.kind, e.outputType))
    return !1;
  const n = { ...e, ...t }, o = _t([
    n.asset?.version?.content,
    n.resultOutput
  ]);
  if (!o || !hi(o))
    return !1;
  const s = _t([
    e.asset?.version?.content,
    e.resultOutput
  ]);
  return (e.storyboardFramePlanVersion || 0) < ri || cy(
    e,
    s,
    n,
    o
  );
}
function uy(e, t) {
  return Pe(ga(e, t));
}
function ly(e, t, n, o) {
  const s = e.nodes.findIndex(
    (c) => c.id === t
  ), r = as(o);
  if (s < 0 || e.nodes[s].storyboardMaterializedSignature === n && as(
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
function vd(e) {
  const t = [...e.canvas.nodes], n = /* @__PURE__ */ new Map();
  t.forEach((a, u) => {
    const l = a.storyboardItem;
    l?.sourceNodeId === e.storyboardNode.id && n.set(
      hr(l.sourceNodeId, l.itemType, l.itemId),
      u
    );
  });
  let o = !1;
  const s = Ua(
    t,
    e.canvas.edges,
    e.storyboardNode.id
  ), r = {
    framePlanVersion: e.framePlanVersion,
    settingItemKeys: new Set(s.keys())
  }, i = ii.filter(
    (a) => a.enabled(e.storyboard, r)
  );
  for (const a of i) {
    const u = a.local ? null : Sn(e.powers, a.powerKind, a.outputType);
    for (const l of a.items(e.storyboard, r)) {
      const y = n.get(
        hr(
          e.storyboardNode.id,
          l.type,
          l.id
        )
      ) ?? -1;
      if (y < 0)
        continue;
      const v = Yu(
        l,
        t,
        e.storyboardNode.id,
        s,
        e.storyboard
      ), C = t[y], N = Qa(
        C,
        C.groupId || "",
        v,
        a,
        u,
        { preserveStructure: !0, nodes: t }
      );
      N !== C && (t[y] = N, o = !0);
    }
    (a.itemType === "shot_image" || a.itemType === "shot") && (o = ma(
      e.canvas.nodes,
      t,
      e.storyboardNode.id,
      e.previousNodes
    ) || o);
  }
  if (pu(e.storyboard)) {
    const a = sl({
      nodes: t,
      storyboardNode: e.storyboardNode,
      storyboard: e.storyboard,
      assetCate: e.assetCate,
      power: Sn(e.powers, "video", "video_compose"),
      nextNodeNo: e.canvas.nextNodeNo,
      createMissing: !1,
      preservePosition: !0
    });
    o = o || !!a?.changed;
  }
  if (!o) return e.canvas;
  const c = rl(e.canvas.edges, t, e.storyboardNode.id, s);
  return { ...e.canvas, nodes: t, edges: c };
}
function fy(e) {
  const t = as(e.framePlanVersion) || ri, n = [...e.canvas.nodes], o = /* @__PURE__ */ new Set(), s = new Set(
    ii.map((x) => x.itemType)
  ), r = Ua(
    n,
    e.canvas.edges,
    e.storyboardNode.id
  ), i = {
    framePlanVersion: t,
    settingItemKeys: new Set(r.keys())
  }, c = ii.filter(
    (x) => x.enabled(e.storyboard, i)
  ), a = pu(
    e.storyboard
  );
  s.add("video_compose"), a && o.add(
    hr(
      e.storyboardNode.id,
      "video_compose",
      "composition"
    )
  );
  const u = c.map((x) => ({
    spec: x,
    items: x.items(e.storyboard, i),
    power: x.local ? null : Sn(e.powers, x.powerKind, x.outputType)
  }));
  for (const { items: x } of u)
    for (const M of x)
      o.add(
        hr(e.storyboardNode.id, M.type, M.id)
      );
  let l = !1;
  for (let x = n.length - 1; x >= 0; x -= 1) {
    const M = n[x].storyboardItem;
    !M || M.sourceNodeId !== e.storyboardNode.id || !s.has(M.itemType) || o.has(
      hr(
        M.sourceNodeId,
        M.itemType,
        M.itemId
      )
    ) || (n.splice(x, 1), l = !0);
  }
  const y = Uu({
    sourceNode: e.storyboardNode,
    groups: u.map(({ spec: x, items: M, power: P }) => ({
      key: x.key,
      layoutIndex: x.layoutIndex,
      itemCount: M.length,
      power: P,
      powerKind: x.powerKind,
      direction: x.direction
    }))
  });
  let v = Po(n, e.canvas.nextNodeNo);
  l = l || v !== e.canvas.nextNodeNo;
  for (const { spec: x, items: M, power: P } of u) {
    const A = y.get(x.key);
    if (!A)
      continue;
    const V = Zu({
      nodes: n,
      storyboardNode: e.storyboardNode,
      spec: x,
      layout: A,
      assetCate: e.assetCate
    });
    l = l || V.changed;
    for (const he of M) {
      const $ = Yu(
        he,
        n,
        e.storyboardNode.id,
        r,
        e.storyboard
      ), X = n.findIndex(
        (G) => br(
          G,
          e.storyboardNode.id,
          $.type,
          $.id
        )
      );
      if (X >= 0) {
        const G = n[X], de = Qa(
          G,
          V.node.id,
          $,
          x,
          P,
          { nodes: n }
        );
        de !== G && (n[X] = de, l = !0);
        continue;
      }
      const L = Qu({
        nodes: n,
        group: V.node,
        storyboardNode: e.storyboardNode,
        item: $,
        assetCate: e.assetCate,
        spec: x,
        power: P
      });
      L.nodeNo = v++, n.push(L), l = !0;
    }
    (x.itemType === "shot_image" || x.itemType === "shot") && (l = ma(
      e.canvas.nodes,
      n,
      e.storyboardNode.id
    ) || l);
    const j = M.map(
      (he) => n.find(
        ($) => $.groupId === V.node.id && br(
          $,
          e.storyboardNode.id,
          he.type,
          he.id
        )
      )
    ).filter((he) => !!he), Y = Lu(
      V.node,
      j
    );
    for (const he of j) {
      const $ = Y.positions.get(he.id);
      if (!$ || he.x === $.x && he.y === $.y)
        continue;
      const X = n.indexOf(he);
      n[X] = { ...he, ...$ }, l = !0;
    }
    const re = n.findIndex((he) => he.id === V.node.id), F = n[re];
    (F.width !== Y.width || F.height !== Y.height) && (n[re] = {
      ...F,
      width: Y.width,
      height: Y.height
    }, l = !0);
  }
  const C = new Set(c.map((x) => x.key));
  for (let x = n.length - 1; x >= 0; x -= 1) {
    const M = n[x];
    M.type !== "group" || M.group?.origin !== "script" || M.group.sourceNodeId !== e.storyboardNode.id || !M.group.syncKey || C.has(
      M.group.syncKey
    ) || (n.splice(x, 1), l = !0);
  }
  l = ma(
    e.canvas.nodes,
    n,
    e.storyboardNode.id
  ) || l;
  const N = a ? sl({
    nodes: n,
    storyboardNode: e.storyboardNode,
    storyboard: e.storyboard,
    assetCate: e.assetCate,
    power: Sn(e.powers, "video", "video_compose"),
    nextNodeNo: v
  }) : null;
  N && (v = N.nextNodeNo, l = l || N.changed);
  let I = Ny(
    e.canvas.edges,
    n,
    e.storyboardNode.id,
    c
  );
  return I = rl(
    I,
    n,
    e.storyboardNode.id,
    r
  ), I = N ? Iy(
    I,
    n,
    e.storyboardNode.id,
    N.node.id,
    c
  ) : Cy(I, e.storyboardNode.id), I !== e.canvas.edges && (l = !0), vi({
    canvas: l ? { ...e.canvas, nextNodeNo: v, nodes: n, edges: I } : e.canvas,
    assetCate: e.assetCate,
    powers: e.powers
  });
}
function Yu(e, t, n, o, s) {
  const r = s.chapter_boundary, i = s.shots[0], c = r && e.shotId === i?.id && (r.connection === "continue" ? e.type === "shot" || e.type === "shot_image" && e.frameRole === "end" : e.type === "shot_image" && e.frameRole === "start");
  c && e.type === "shot" && (e = { ...e, sharedStartShotId: r.shot_id });
  const a = (A) => (A || []).map(
    (V) => t.find(
      (j) => br(j, n, V.type, V.id)
    ) || o.get(Gp(V.type, V.id))
  ).filter((V) => !!V), u = (e.dependencyItems || []).map(
    (A) => a([A])[0]?.id || "script-item-" + Pe([n, A.type, A.id].join("\0"))
  ), l = a(e.referenceItems), y = l.map((A) => A.id);
  if (c && r) {
    const A = e.type === "shot" && r.connection === "continue", V = Fp(r.shot_id, "end"), j = t.find(
      (re) => br(re, r.node_id, A ? "shot" : "shot_image", A ? r.shot_id : V)
    ), Y = j?.id || "script-item-" + Pe([r.node_id, A ? "shot" : "shot_image", A ? r.shot_id : V].join("\0"));
    u.unshift(Y), A || (y.unshift(Y), j && l.unshift(j));
  }
  const v = e.externalReferences || [], C = {
    ...e,
    dependencyNodeIds: u,
    referenceNodeIds: y
  };
  if (!["character", "scene", "prop", "shot_image", "shot"].includes(e.type))
    return C;
  const N = py(
    e.prompt,
    l,
    v
  ), I = N === e.prompt ? C : { ...C, prompt: N }, x = v.map(
    Xu
  );
  if (x.push(
    ...l.map((A) => Ju(A, e, n)).filter((A) => !!A)
  ), !x.length)
    return I;
  const M = Ir(
    N,
    x
  ), P = Jf(M);
  return eu(M) ? { ...C, prompt: P, promptContent: M } : { ...I, prompt: P };
}
function py(e, t, n = []) {
  const o = [], s = /* @__PURE__ */ new Set();
  for (const r of n) {
    const i = Vc(r.label), c = i ? `@${i}` : "";
    !c || s.has(c) || e.includes(c) || (s.add(c), o.push(c));
  }
  for (const r of t) {
    const i = Vc(r.title), c = i ? `@${i}` : "";
    !c || s.has(c) || e.includes(c) || (s.add(c), o.push(c));
  }
  return [o.join(" "), e].filter(Boolean).join(" ").trim();
}
function Ju(e, t, n) {
  const o = Number(e.resultRef?.asset_id || e.asset?.id || 0), s = Number(
    e.resultRef?.version_id || e.asset?.version_id || e.asset?.version?.id || 0
  );
  if (!o || !s)
    return null;
  const r = Bp(
    e.storyboardItem?.frameMediaItems
  ), i = zp(
    e.storyboardItem?.shotImageMode
  ), c = my(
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
      usage: t?.type === "shot" && e.storyboardItem?.itemType === "shot_image" ? i === "references" ? "reference" : ca(e.storyboardItem.frameRole) : void 0
    } : {}
  };
}
function my(e, t, n, o, s = !1) {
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
          usage: r ? "firstFrame" : ca(c.frameRole)
        }))
      };
    }
    return {
      mediaItems: n.map((r) => ({
        url: "",
        index: r.mediaIndex,
        usage: ca(r.frameRole)
      }))
    };
  }
  if (t?.type === "shot_image") {
    const r = td(n, "end") || td(n, "start");
    return r ? { mediaIndex: r } : {};
  }
  return {};
}
function Xu(e) {
  return {
    refType: "asset",
    refId: e.asset_id,
    versionId: e.version_id,
    label: e.label
  };
}
function Zu(e) {
  const t = Za(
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
  const n = e.layout.bounds, o = dn("group", e.assetCate, e.nodes.length, {
    x: n.x,
    y: n.y
  });
  return o.id = tc(
    e.nodes,
    `script-group-${Pe(e.storyboardNode.id)}-${e.spec.key}`
  ), o.title = e.spec.title, o.width = n.width, o.height = n.height, o.group = {
    origin: "script",
    sourceNodeId: e.storyboardNode.id,
    syncKey: e.spec.key,
    layoutKey: e.layout.layoutKey
  }, e.nodes.push(o), { node: o, changed: !0 };
}
function Za(e, t, n) {
  return e.find(
    (o) => o.type === "group" && o.group?.origin === "script" && o.group.sourceNodeId === t && o.group.syncKey === n
  );
}
function Qu(e) {
  const t = dn(
    "power",
    e.assetCate,
    e.nodes.length,
    { x: e.group.x, y: e.group.y },
    e.power ? { power: e.power } : void 0
  );
  t.id = tc(
    e.nodes,
    `script-item-${Pe(
      hr(
        e.storyboardNode.id,
        e.item.type,
        e.item.id
      )
    )}`
  ), t.title = e.item.title, t.description = e.item.prompt, t.kind = e.spec.powerKind, t.outputType = e.spec.outputType, e.power || Object.assign(
    t,
    Ea({
      kind: e.spec.powerKind,
      outputType: e.spec.outputType
    })
  ), !e.power && !e.spec.local && (t.subtitle = `未配置${Sy(e.spec)}能力`, t.description = `${t.subtitle}。配置并启用能力后可运行此条目。`), e.spec.local && (t.subtitle = "本地字幕轨", t.description = e.item.prompt || "当前镜头字幕轨", t.resultOutput = e.item.localOutput), t.groupId = e.group.id, t.composerDraft = {
    prompt: "",
    promptContent: tl(
      "",
      void 0,
      e.item.promptContent
    ),
    paramValues: e.item.paramValues
  }, t.storyboardItem = nl(
    e.storyboardNode.id,
    e.item
  );
  const n = Vg(
    e.group,
    e.nodes,
    t
  );
  return t.x = n.x, t.y = n.y, t;
}
function Qa(e, t, n, o, s, r = {}) {
  const i = e.storyboardItem;
  if (!i)
    return e;
  const c = String(e.composerDraft?.prompt || ""), a = Va(e.composerDraft, i), u = a !== c, l = gy(
    e.composerDraft?.paramValues,
    c,
    a,
    n.paramValues,
    n.type === "speech" ? i.generatedInputs?.voice : void 0,
    n.type === "speech"
  ), y = l !== e.composerDraft?.paramValues, v = r.nodes || [], C = wy(
    e,
    v
  ), N = tl(
    a,
    C,
    n.promptContent,
    vy(
      e,
      n,
      v,
      C
    ),
    v
  ), I = JSON.stringify(e.composerDraft?.promptContent || null) !== JSON.stringify(N || null), x = nl(i.sourceNodeId, n), M = r.preserveStructure && e.titleMode === "manual" ? e.title : n.title, P = e.title !== M, A = i.generatedPrompt !== n.prompt, V = r.preserveStructure ? e.groupId || "" : t, j = !e.power && !!s, Y = e.kind !== o.powerKind, re = e.outputType !== o.outputType, F = o.local && JSON.stringify(e.resultOutput || null) !== JSON.stringify(n.localOutput || null);
  return (e.groupId || "") === V && !u && !y && !I && !P && !j && !Y && !re && !F && ol(i, x) ? e : {
    ...e,
    title: M,
    kind: o.powerKind,
    outputType: o.outputType,
    ...j ? {
      power: s || void 0,
      subtitle: s?.output?.name || s?.name || e.subtitle
    } : {},
    description: A || j ? n.prompt : e.description,
    ...o.local ? { resultOutput: n.localOutput } : {},
    groupId: V,
    composerDraft: u || y || I ? {
      ...e.composerDraft || {},
      prompt: a,
      promptContent: N,
      paramValues: l
    } : e.composerDraft,
    storyboardItem: x
  };
}
function el(e, t, n) {
  if (!e || !t || t === n)
    return e;
  let o;
  for (const [s, r] of Object.entries(e))
    r === t && (o ||= { ...e }, o[s] = n);
  return o || e;
}
function gy(e, t, n, o, s, r = !1) {
  let i = el(
    e,
    t,
    n
  );
  for (const [c, a] of Object.entries(o || {}))
    r && c === "voice" && String(e?.voice || "") !== String(s || "") || i?.[c] !== a && (i = { ...i || {}, [c]: a });
  return r && !o?.voice && s && e?.voice === s && (i = { ...i || {} }, delete i.voice), i;
}
function tl(e, t, n, o, s = []) {
  const r = Zn(n), i = Zn(o);
  if (!r.length && !i.length)
    return t;
  const c = new Map(
    i.map((v) => [
      Yr(v),
      v
    ])
  ), a = new Map(
    r.map((v) => [
      Yr(v),
      v
    ])
  ), u = Zn(t), l = new Set(u.map(Yr)), y = u.flatMap((v) => {
    const C = Yr(v), N = c.get(C);
    if (!N)
      return [v];
    const I = a.get(C);
    return I ? [
      yy(v, N, I, s)
    ] : by(v, N) ? [] : [v];
  });
  for (const v of r) {
    const C = Yr(v);
    !l.has(C) && !c.has(C) && !u.some(
      (N) => N.refType === v.refType && N.refId === v.refId
    ) && y.push(v);
  }
  return Ir(e, y);
}
function Yr(e) {
  return JSON.stringify([
    e.refType,
    e.origin === "storyboard" && e.originID ? null : e.refId,
    e.origin || "",
    e.originID || ""
  ]);
}
function yy(e, t, n, o) {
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
  return e.contentSelection ? { ...s, versionId: e.versionId } : hy(e, s, o);
}
function hy(e, t, n) {
  if (e.refId === t.refId && e.versionId === t.versionId || !t.mediaURL && !t.mediaIndex && !t.mediaItems?.length)
    return t;
  const o = n.find((a) => a.id === t.originID), s = o?.kind, r = o && (s === "image" || s === "video" || s === "audio") ? mu(Lg(o), s) : [], i = (a, u) => {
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
function wy(e, t) {
  if (e.storyboardItem?.generatedInputs)
    return e.composerDraft?.promptContent;
  const n = new Set(e.storyboardItem?.referenceNodeIds || []), o = Zn(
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
  return s ? Ir(
    String(e.composerDraft?.prompt || ""),
    r
  ) : e.composerDraft?.promptContent;
}
function vy(e, t, n, o) {
  const s = e.storyboardItem;
  if (s?.generatedInputs)
    return s.generatedInputs.referenceContent;
  const r = new Set(s?.referenceNodeIds || []), i = /* @__PURE__ */ new Set([
    ...s?.externalReferenceAssetIds || [],
    ...n.filter((l) => r.has(l.id)).map(
      (l) => Number(l.resultRef?.asset_id || l.asset?.id || 0)
    )
  ]), c = new Set(
    Zn(t.promptContent).map(
      (l) => l.refId
    )
  ), a = new Set(s?.externalReferenceAssetIds || []), u = Zn(o).filter(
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
  return u.length ? Ir("", u) : void 0;
}
function by(e, t) {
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
function nl(e, t) {
  return {
    sourceNodeId: e,
    itemType: t.type,
    itemId: t.id,
    generatedPrompt: t.prompt,
    generatedInputs: {
      referenceContent: eu(t.promptContent) ? Ir(
        "",
        Zn(t.promptContent)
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
function ol(e, t) {
  return e.sourceNodeId === t.sourceNodeId && e.itemType === t.itemType && e.itemId === t.itemId && e.generatedPrompt === t.generatedPrompt && JSON.stringify(e.generatedInputs || null) === JSON.stringify(t.generatedInputs || null) && Io(e.dependencyNodeIds, t.dependencyNodeIds) && Io(e.referenceNodeIds, t.referenceNodeIds) && Io(
    e.externalReferenceAssetIds,
    t.externalReferenceAssetIds
  ) && e.shotId === t.shotId && e.shotImageMode === t.shotImageMode && e.frameRole === t.frameRole && Io(e.frameMediaItems, t.frameMediaItems) && Io(e.imageSequenceFrames, t.imageSequenceFrames) && e.speechId === t.speechId && Io(e.speechIds, t.speechIds) && e.characterId === t.characterId && e.speechKind === t.speechKind && e.speakerMode === t.speakerMode && e.startTime === t.startTime && e.shotDuration === t.shotDuration && Io(e.requiredDurationValues, t.requiredDurationValues) && e.continuityAnchor === t.continuityAnchor && e.sharedEndShotId === t.sharedEndShotId && e.sharedStartShotId === t.sharedStartShotId && !!e.optional == !!t.optional;
}
function br(e, t, n, o) {
  const s = e.storyboardItem;
  return !!(s && s.sourceNodeId === t && s.itemType === n && s.itemId === o);
}
function Ny(e, t, n, o) {
  const s = o.map((a) => ({
    spec: a,
    group: t.find(
      (u) => u.type === "group" && u.group?.origin === "script" && u.group.sourceNodeId === n && u.group.syncKey === a.key
    )
  })).filter(
    (a) => !!a.group
  ), r = `script-edge-${Pe(n)}-`, i = e.filter((a) => !a.id.startsWith(r));
  for (const { spec: a, group: u } of s) {
    const l = a.direction === "upstream", y = (a.sourceGroupKeys || []).map((C) => Za(t, n, C)).filter((C) => !!C), v = l ? [u] : y.length ? y : [t.find((C) => C.id === n)].filter(
      (C) => !!C
    );
    for (const C of v) {
      const N = C.id, I = l ? n : u.id;
      i.push({
        id: nc(i, `${r}${a.key}-${Pe(N)}`),
        from: N,
        to: I,
        logicalFrom: N,
        logicalTo: I,
        purpose: "structure",
        executionMode: l ? void 0 : "manual"
      });
    }
  }
  const c = At(t, i);
  return ec(e, c) ? e : c;
}
function rl(e, t, n, o) {
  const s = `script-item-edge-${Pe(n)}-`, r = e.filter((u) => !u.id.startsWith(s)), i = t.filter(
    (u) => u.storyboardItem?.sourceNodeId === n && (!!u.groupId || u.storyboardItem.itemType === "video_compose")
  ), c = new Map(
    [...o.values(), ...i].map((u) => [u.id, u])
  );
  for (const u of i)
    for (const l of u.storyboardItem?.dependencyNodeIds || []) {
      const y = c.get(l);
      !y || y.id === u.id || r.push({
        id: nc(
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
  const a = At(t, r);
  return ec(e, a) ? e : a;
}
function sl(e) {
  const t = e.nodes.find(
    (i) => br(
      i,
      e.storyboardNode.id,
      "video_compose",
      "composition"
    )
  ), n = ju({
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
    const i = e.preservePosition ? { x: t.x, y: t.y } : bd(e.nodes, e.storyboardNode), c = !t.power && !!e.power, a = JSON.stringify(t.composerDraft?.videoComposition || null) !== JSON.stringify(n), u = t.x !== i.x || t.y !== i.y;
    if (!c && !a && !u && t.kind === "video" && t.outputType === "video_compose" && ol(t.storyboardItem, o))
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
    }, y = t.composerDraft?.videoComposition, C = y && JSON.stringify([y.clips, y.audioTracks, y.settings]) !== JSON.stringify([n.clips, n.audioTracks, n.settings]) ? Gu(l) : l;
    return e.nodes[e.nodes.indexOf(t)] = C, {
      node: C,
      changed: !0,
      nextNodeNo: e.nextNodeNo
    };
  }
  if (e.createMissing === !1)
    return null;
  const s = bd(
    e.nodes,
    e.storyboardNode
  ), r = dn(
    "power",
    e.assetCate,
    e.nodes.length,
    s,
    e.power ? { power: e.power } : void 0
  );
  return r.id = tc(
    e.nodes,
    `script-compose-${Pe(e.storyboardNode.id)}`
  ), r.nodeNo = e.nextNodeNo, r.title = "视频合成", r.kind = "video", r.outputType = "video_compose", r.description = "按镜头顺序合成画面、原声和配音。", e.power || (r.subtitle = "未配置视频合成能力", r.description = "未配置视频合成能力。配置并启用后可生成最终视频。"), r.composerDraft = { videoComposition: n }, r.storyboardItem = o, e.nodes.push(r), {
    node: r,
    changed: !0,
    nextNodeNo: e.nextNodeNo + 1
  };
}
function bd(e, t) {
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
function Iy(e, t, n, o, s) {
  const i = ["shots", "speech", "subtitles"].filter(
    (l) => s.some((y) => y.key === l)
  ).map((l) => Za(t, n, l)).filter((l) => !!l), c = `script-compose-edge-${Pe(n)}-`, a = e.filter((l) => !l.id.startsWith(c));
  for (const l of i.length ? i : t.filter((y) => y.id === n))
    a.push({
      id: nc(a, `${c}${Pe(l.id)}`),
      from: l.id,
      to: o,
      logicalFrom: l.id,
      logicalTo: o,
      purpose: "dependency",
      executionMode: "manual"
    });
  const u = At(t, a);
  return ec(e, u) ? e : u;
}
function Cy(e, t) {
  const n = `script-compose-edge-${Pe(t)}-`, o = e.filter((s) => !s.id.startsWith(n));
  return o.length === e.length ? e : o;
}
function ec(e, t) {
  if (e.length !== t.length)
    return !1;
  const n = new Map(t.map((o) => [o.id, o]));
  return e.every((o) => {
    const s = n.get(o.id);
    return !!(s && o.from === s.from && o.to === s.to && (o.logicalFrom || "") === (s.logicalFrom || "") && (o.logicalTo || "") === (s.logicalTo || "") && (o.purpose || "") === (s.purpose || "") && (o.executionMode || "auto") === (s.executionMode || "auto") && (o.mediaUsage || "") === (s.mediaUsage || ""));
  });
}
function hr(e, t, n) {
  return `${e}\0${t}\0${n}`;
}
function tc(e, t) {
  return il(new Set(e.map((n) => n.id)), t);
}
function nc(e, t) {
  return il(new Set(e.map((n) => n.id)), t);
}
function il(e, t) {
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
function Nd(e) {
  return String(e || "general").trim().toLowerCase() || "general";
}
function Sy(e) {
  return e.outputType === "speech" ? "语音合成" : e.powerKind === "image" ? "图片" : "视频";
}
function Io(e, t) {
  return JSON.stringify(e || []) === JSON.stringify(t || []);
}
function Rr(e) {
  return Ba(e.power, e.kind, e.outputType) && is(e, e.resultOutput)?.document || null;
}
function Is(e, t) {
  const n = new Set(e.edges.filter(
    (o) => (o.logicalFrom || o.from) === t && o.executionMode !== "manual"
  ).map((o) => o.logicalTo || o.to));
  return e.nodes.filter((o) => o.type === "power" && o.outputType === "setting" && n.has(o.id));
}
function _y(e) {
  const t = e.canvas.nodes.find((l) => l.id === e.storyNodeId);
  if (!t || !Rr(t) || !Number(t.resultRef?.asset_id || t.asset?.id) || !Number(t.resultRef?.version_id || t.asset?.version_id || t.asset?.version?.id))
    throw new Error("请先保存故事大纲");
  const n = Sn(e.powers, "text", "setting");
  if (!n) throw new Error("请先在后台配置设定能力");
  const o = e.style.trim();
  if (!o) throw new Error("请填写视觉风格");
  const s = Is(e.canvas, t.id), r = o + " · 设定";
  if (s.some((l) => l.title === r)) throw new Error("已有同名视觉设定，请选择已有设定或填写不同风格");
  const i = `按「${o}」画风生成本版本的角色、场景和道具设定，保留故事原有的实体名称与身份。`, c = s.reduce((l, y) => Math.max(l, y.y + y.height + 96), t.y + t.height + 96), a = dn(
    "power",
    e.assetCate,
    e.canvas.nodes.length,
    { x: t.x, y: c },
    { power: n }
  );
  return a.nodeNo = Po(e.canvas.nodes, e.canvas.nextNodeNo), a.title = r, a.titleMode = "manual", a.composerDraft = {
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
function al(e) {
  const t = _r(e.settingNode);
  if (!t) return e.canvas;
  const n = Pe(JSON.stringify(t));
  if (e.settingNode.storyboardMaterializedSignature === n) return e.canvas;
  const o = e.settingNode, s = e.canvas.nodes.filter((l) => !l.storyboardItem || l.storyboardItem.sourceNodeId !== o.id || t.materials.some((y) => y.id === l.storyboardItem.itemId && y.type === l.storyboardItem.itemType)), r = ii.filter((l) => ["character", "scene", "prop"].includes(l.itemType)), i = Sn(e.powers, "image", "general"), c = Uu({ sourceNode: o, groups: r.map((l) => ({ key: l.key, layoutIndex: l.layoutIndex, direction: l.direction, powerKind: l.powerKind, power: i, itemCount: t.materials.filter((y) => y.type === l.itemType).length })) });
  let a = Po(s, e.canvas.nextNodeNo);
  for (const l of r) {
    const y = c.get(l.key), v = Zu({ nodes: s, storyboardNode: o, spec: l, layout: y, assetCate: e.assetCate }).node;
    for (const I of t.materials.filter((x) => x.type === l.itemType)) {
      const x = { id: I.id, type: I.type, title: I.name, prompt: I.prompt }, M = s.findIndex((V) => br(V, o.id, x.type, x.id)), P = M >= 0 ? Qa(s[M], v.id, x, l, i, { nodes: s }) : Qu({ nodes: s, group: v, storyboardNode: o, item: x, assetCate: e.assetCate, spec: l, power: i }), A = { ...P, title: I.name, storyboardItem: { ...P.storyboardItem, generatedInputs: { ...P.storyboardItem.generatedInputs, voice: I.voice } } };
      M >= 0 ? s[M] = A : (A.nodeNo = a++, s.push(A));
    }
    const C = s.filter((I) => I.groupId === v.id), N = Lu(v, C);
    for (const I of C) s[s.indexOf(I)] = { ...I, ...N.positions.get(I.id) };
  }
  s[s.findIndex((l) => l.id === o.id)] = { ...o, storyboardMaterializedSignature: n };
  const u = e.canvas.edges.filter((l) => s.some((y) => y.id === l.from) && s.some((y) => y.id === l.to));
  return { ...e.canvas, nextNodeNo: a, nodes: s, edges: At(s, u) };
}
function vi(e) {
  let t = e.canvas;
  const n = e.canvas.nodes.flatMap((o) => {
    const s = Rr(o);
    return s ? Is(e.canvas, o.id).map((r) => ({ story: o, work: s, setting: r })) : [];
  });
  for (const { story: o, work: s, setting: r } of n) {
    const i = Number(o.asset?.id || o.resultRef?.asset_id), c = s.units.flatMap((j) => {
      const Y = La(t.nodes, t.edges, r.id, i, j.id);
      if (!Y) return [];
      const re = t.nodes.find(
        (F) => F.storyboardItem?.sourceNodeId === Y.id && F.storyboardItem.itemType === "video_compose"
      );
      return [{ unit: j, board: Y, composition: re }];
    }), a = Wp + Pe(o.id) + "-" + Pe(r.id), u = t.nodes.find((j) => j.id === a);
    if (!u && c.length < 2) continue;
    const l = Sn(e.powers, "video", "video_compose"), y = u || dn(
      "power",
      e.assetCate,
      Po(t.nodes, t.nextNodeNo),
      { x: Math.max(...c.map(({ board: j }) => j.x + j.width)) + 360, y: r.y },
      l ? { power: l } : void 0
    ), v = u?.composerDraft?.videoComposition || Hp(), C = a + "-chapter-", N = (j) => j.sourceEdgeId?.startsWith(C), I = t.edges.filter((j) => !j.id.startsWith(C));
    let x = !!u && JSON.stringify(v.clips.filter(N).map((j) => j.id)) !== JSON.stringify(c.map(({ unit: j }) => j.id));
    const M = c.map(({ unit: j, board: Y, composition: re }) => {
      const F = C + Pe(j.id);
      re && I.push({ id: F, from: re.id, to: a, purpose: "dependency" });
      const he = Number(re?.resultRef?.asset_id || re?.asset?.id || 0), $ = Number(re?.resultRef?.version_id || re?.asset?.version_id || 0), X = he && $ ? { assetId: he, versionId: $, label: j.title } : void 0, L = _t([Y.asset?.version?.content, Y.resultOutput]), G = v.clips.find((pe) => pe.id === j.id), de = L?.target_duration || G?.duration || 0;
      return u && G?.duration !== de && (x = !0), u && JSON.stringify(G?.visualVideo) !== JSON.stringify(X) && (!u.resultRef?.execution_id || u.resultRef.execution_id !== re?.resultRef?.execution_id) && (x = !0), {
        ...G,
        id: j.id,
        title: j.title,
        sourceEdgeId: F,
        visualVideo: X,
        originalAudioSource: G?.originalAudioSource && JSON.stringify(G.originalAudioSource) !== JSON.stringify(G.visualVideo) ? G.originalAudioSource : X,
        duration: de,
        originalVolume: G?.originalVolume ?? 1,
        speechTracks: G?.speechTracks || [],
        subtitleTracks: G?.subtitleTracks || [],
        useOriginalVideo: G?.useOriginalVideo ?? !0,
        blockingIssues: X ? [] : ["等待本章视频生成"],
        transitionToNext: G?.transitionToNext || { type: "none", durationMs: 0 }
      };
    }), P = [];
    let A = 0;
    for (const j of v.clips)
      N(j) ? A < M.length && P.push(M[A++]) : P.push(j);
    P.push(...M.slice(A));
    const V = {
      ...y,
      id: a,
      title: u?.title || `全片合成 · ${r.title.replace(/ · 设定$/, "")}`,
      kind: "video",
      outputType: "video_compose",
      description: "按正文章序合成当前视觉版本。",
      composerDraft: { ...y.composerDraft, videoComposition: { ...v, clips: P } }
    };
    x && (delete V.asset, delete V.resultRef, delete V.resultOutput, delete V.resultView), !(u && JSON.stringify(u) === JSON.stringify(V) && JSON.stringify(t.edges) === JSON.stringify(I)) && (t = {
      ...t,
      nodes: u ? t.nodes.map((j) => j.id === a ? V : j) : [...t.nodes, V],
      edges: I,
      nextNodeNo: Po([...t.nodes, V], t.nextNodeNo)
    });
  }
  return t;
}
function Ry(e) {
  const t = e.canvas.nodes.find(
    (N) => N.id === e.storyNodeId
  ), n = t && Rr(t), o = Number(t?.asset?.id || t?.resultRef?.asset_id || 0), s = Number(
    t?.asset?.version_id || t?.asset?.version?.id || t?.resultRef?.version_id || 0
  );
  if (!t || !n || !o || !s)
    throw new Error("请先保存故事作品");
  const r = Sn(e.powers, "text", "storyboard");
  if (!r) throw new Error("请先配置分镜脚本能力");
  const i = n.units.filter(
    (N) => e.unitIds.includes(N.id)
  );
  if (!i.length || i.length !== new Set(e.unitIds).size || i.some((N) => !N.asset_id || !N.version_id || !N.has_body))
    throw new Error("请选择已生成正文的章节");
  const c = Is(e.canvas, t.id).find((N) => N.id === e.settingId);
  if (!c || !_r(c))
    throw new Error("请选择已生成的视觉设定；无需先生成设定图片");
  const a = al({ ...e, settingNode: c }), u = [...a.nodes], l = [...a.edges], y = (N) => La(u, l, c.id, o, N);
  let v = Po(u, a.nextNodeNo);
  for (const N of i) {
    let I = y(N.id);
    I || (I = dn(
      "power",
      e.assetCate,
      v,
      {
        x: t.x + (t.width || 420) + 360,
        y: c.y + n.units.indexOf(N) * 460
      },
      { power: r }
    ), I.id = `chapter-${I.id}`, I.nodeNo = v++, I.title = `${N.title} · ${c.title.replace(/ · 设定$/, "")}`, I.titleMode = "manual", I.composerDraft = {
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
    }, u.push(I));
    const x = u.indexOf(I);
    u[x] = {
      ...I,
      composerDraft: {
        ...I.composerDraft,
        promptContent: {
          version: 1,
          parts: I.composerDraft.promptContent.parts.map(
            (M) => M.type === "reference" && M.ref_type === "asset" && M.ref_id === o ? { ...M, ref_version_id: s } : M
          )
        }
      }
    };
    for (const M of [t.id, c.id]) {
      const P = `chapter-source-${Pe(M)}-${Pe(I.id)}`;
      l.some((A) => A.id === P || (A.logicalFrom || A.from) === M && (A.logicalTo || A.to) === I.id && A.executionMode !== "manual" && A.purpose === "structure") || l.push({ id: P, from: M, to: I.id, purpose: "structure" });
    }
  }
  const C = new Set(i.map((N) => y(N.id).id));
  for (let N = l.length - 1; N >= 0; N--) {
    const I = l[N];
    I.id.startsWith("chapter-next-") && C.has(I.logicalTo || I.to) && l.splice(N, 1);
  }
  for (let N = 1; N < n.units.length; N++) {
    if (!e.unitIds.includes(n.units[N].id)) continue;
    const I = n.units.slice(N - 1, N + 1).map((P) => y(P.id)), x = I[0] && _t([I[0].asset?.version?.content, I[0].resultOutput]);
    if (!I[0] || !I[1] || !x?.shots.length || x.workflow.status !== "confirmed") continue;
    const M = `chapter-next-${Pe(I[0].id)}-${Pe(I[1].id)}`;
    l.some((P) => P.id === M) || l.push({
      id: M,
      from: I[0].id,
      to: I[1].id,
      purpose: "structure"
    });
  }
  return vi({
    ...e,
    canvas: { ...a, nodes: u, edges: l, nextNodeNo: v }
  });
}
function ky(e, t, n) {
  if (!Cr(e.power, e.kind, e.outputType)) return "";
  const o = _t([
    e.asset?.version?.content,
    e.resultOutput
  ]), s = o?.screenplay?.source;
  if (!o || !s) return "";
  const r = t.find(
    (l) => Number(l.asset?.id || l.resultRef?.asset_id) === s.work_asset_id
  ), i = r && Rr(r);
  if (!r || !i) return "";
  const c = i.units.find((l) => l.id === s.unit_id);
  if (!c) return "来源章节已移除，已有分镜和视频保留";
  if (c.asset_id !== s.asset_id || c.version_id !== s.version_id)
    return "章节正文已更新，重做剧本后再制作；已有结果保留";
  const a = Yp(t, n, e.id), u = a && _r(a);
  return u && (o.visual_mode !== u.visual_mode || o.aspect_ratio !== u.aspect_ratio || o.style_prompt !== u.style_prompt) ? "全片画风或画幅已更新，请重做剧本后再制作" : "";
}
async function xy(e) {
  let t;
  if ("settingId" in e) {
    const n = e.settingId;
    if (t = Is(e.canvas, e.storyNodeId).find((o) => o.id === n), !t) throw new Error("这套设定不属于当前故事");
  } else {
    const n = _y(e);
    t = n.node, e.updateCanvas(n.canvas);
  }
  if (_r(t) || e.isRunning(t.id)) {
    e.openNode(t);
    return;
  }
  await e.runNode(t);
}
async function Ty(e) {
  const t = Ry(e), n = t.nodes.find((c) => c.id === e.storyNodeId), o = Number(n.asset?.id || n.resultRef?.asset_id), s = new Set(e.unitIds), r = Rr(n).units.filter((c) => s.has(c.id)).map((c) => La(t.nodes, t.edges, e.settingId, o, c.id));
  t !== e.canvas && e.updateCanvas(t);
  let i;
  for (const c of r)
    _t([c.asset?.version?.content, c.resultOutput]) || e.isRunning(c.id) ? i ||= c : await e.runNode(c);
  r.length === 1 && i && e.openNode(i);
}
const Id = 520, My = 8e3;
function Cd(e) {
  return {
    baseline: e.loadedBaseline ?? "",
    revision: 0,
    savedRevision: 0,
    retryCount: 0
  };
}
function Ay({
  projectId: e,
  enabled: t,
  canvases: n,
  setCanvases: o,
  onError: s
}) {
  const r = ne(n), i = ne(/* @__PURE__ */ new Map()), c = ne(/* @__PURE__ */ new Map()), a = ne({}), u = ne(0), l = ne(null), [y, v] = q(0), [C, N] = q({});
  fe(() => {
    r.current = n;
  }, [n]);
  const I = O(($) => {
    const X = a.current[$];
    X != null && (window.clearTimeout(X), delete a.current[$]);
  }, []), x = O(
    ($, X = Id) => {
      const L = i.current.get($);
      if (!t || !e || !L || L.conflict || typeof window > "u")
        return;
      I($);
      const G = u.current;
      a.current[$] = window.setTimeout(() => {
        delete a.current[$], l.current?.($, G)?.catch(() => {
        });
      }, X);
    },
    [I, t, e]
  ), M = O(
    async ($, X, L) => {
      const G = i.current.get($);
      if (!G || X !== u.current || !t || !e)
        return;
      const de = () => X === u.current && i.current.get($) === G;
      if (G.conflict)
        throw G.conflict;
      for (; c.current.has($); )
        if (await c.current.get($), !de())
          return;
      const pe = L?.revision ?? G.revision;
      if (pe <= G.savedRevision)
        return;
      const we = L?.canvas || r.current[$];
      if (!we)
        return;
      const me = (async () => {
        N((ve) => ({ ...ve, [$]: "saving" }));
        try {
          const ve = await Xf({
            projectId: e,
            canvasId: we.id,
            assetCateId: we.assetCateId,
            canvas: we,
            baseline: G.baseline
          });
          if (!de())
            return;
          G.baseline = ve.baseline, G.savedRevision = pe, G.retryCount = 0, G.revision === pe ? (o((ae) => {
            const Fe = ae[$], be = ve.updatedAt || Fe?.updatedAt;
            return !de() || !Fe || Fe.updatedAt === be ? ae : {
              ...ae,
              [$]: { ...Fe, updatedAt: be }
            };
          }), N((ae) => ({
            ...ae,
            [$]: "saved"
          }))) : N((ae) => ({
            ...ae,
            [$]: "dirty"
          }));
        } catch (ve) {
          if (!de())
            return;
          throw ve instanceof Error && "code" in ve && ve.code === 409 ? (G.conflict = ve, I($), N((Oe) => ({ ...Oe, [$]: "dirty" })), s(ve), ve) : (G.retryCount += 1, N((Oe) => ({ ...Oe, [$]: "error" })), G.retryCount === 1 && s(ve), x(
            $,
            Math.min(My, Id * 2 ** G.retryCount)
          ), ve);
        } finally {
          de() && !G.conflict && G.revision > G.savedRevision && G.retryCount === 0 && x($);
        }
      })();
      c.current.set($, me);
      try {
        await me;
      } finally {
        c.current.get($) === me && c.current.delete($);
      }
    },
    [I, t, s, e, x, o]
  );
  l.current = M;
  const P = O(
    async ($) => {
      const X = String($.id), L = i.current.get(X);
      if (!L || !t || !e)
        throw new Error("画布尚未就绪，无法开始运行");
      if (L.conflict)
        throw s(L.conflict), L.conflict;
      const G = u.current, de = ++L.revision;
      if (L.retryCount = 0, I(X), N((pe) => ({ ...pe, [X]: "dirty" })), await M(X, G, { canvas: $, revision: de }), G !== u.current || i.current.get(X) !== L)
        throw new Error("画布状态已更新，请重新运行");
    },
    [I, t, s, e, M]
  ), A = O(($) => {
    const X = String($), L = i.current.get(X);
    L && (L.revision += 1, L.retryCount = 0, N((G) => ({ ...G, [X]: "dirty" })), L.conflict || v((G) => G + 1));
  }, []), V = O(($) => {
    const X = i.current.get($);
    return X != null && (c.current.has($) || X.revision > X.savedRevision);
  }, []), j = O(
    ($) => $ == null ? [...i.current.keys()].some(V) : V(String($)),
    [V]
  ), Y = O(async () => {
    const $ = u.current;
    for (; ; ) {
      const X = [...i.current.keys()].filter(V);
      if (!X.length) return;
      if (await Promise.all(
        X.map(async (L) => {
          I(L), await M(L, $);
        })
      ), $ !== u.current)
        throw new Error("画布状态已更新，请重试");
    }
  }, [I, V, M]), re = O(
    ($) => {
      u.current += 1, r.current = $;
      for (const L of Object.keys(a.current))
        I(L);
      i.current.clear();
      const X = {};
      for (const [L, G] of Object.entries($))
        i.current.set(L, Cd(G)), X[L] = "saved";
      N(X);
    },
    [I]
  ), F = O(
    ($) => {
      const X = String($.id);
      i.current.has(X) && ($.loadedBaseline == null || r.current[X] === $) || (I(X), r.current = { ...r.current, [X]: $ }, i.current.set(X, Cd($)), N((L) => ({ ...L, [X]: "saved" })));
    },
    [I]
  ), he = O(
    ($) => {
      const X = String($);
      I(X), i.current.delete(X), N((L) => {
        if (!Object.prototype.hasOwnProperty.call(L, X))
          return L;
        const G = { ...L };
        return delete G[X], G;
      });
    },
    [I]
  );
  return fe(() => {
    for (const [$, X] of i.current)
      X.revision > X.savedRevision && x($);
  }, [x, y]), fe(
    () => () => {
      u.current += 1;
      for (const $ of Object.values(a.current))
        window.clearTimeout($);
      a.current = {};
    },
    []
  ), {
    markCanvasDirty: A,
    flushCanvasSave: P,
    flushPendingCanvasSaves: Y,
    hasPendingCanvasSaves: j,
    adoptCanvasSnapshot: F,
    forgetCanvasSnapshot: he,
    resetCanvasAutosave: re,
    canvasSaveStatus: C
  };
}
function Dy() {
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
const Py = 6e4, Ey = 60;
class Oy {
  scopeKey = "";
  catalogs = /* @__PURE__ */ new Map();
  powerForms = /* @__PURE__ */ new Map();
  setScope(t, n) {
    const o = Fy(t, n);
    this.scopeKey !== o && (this.scopeKey = o, this.catalogs.clear(), this.powerForms.clear());
  }
  loadCatalog(t, n, o, s = !1) {
    this.setScope(t, n);
    const r = this.scopeKey, i = this.catalogs.get(r) || { loadedAt: 0 };
    if (!s && i.value && Date.now() - i.loadedAt < Py)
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
    const o = this.scopeKey, s = By(t), r = this.powerForms.get(s);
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
    for (; this.powerForms.size > Ey; ) {
      const t = this.powerForms.keys().next().value;
      if (!t)
        return;
      this.powerForms.delete(t);
    }
  }
}
function Fy(e, t) {
  return `${e || 0}:${t || 0}`;
}
function By(e) {
  return [
    e.projectId || 0,
    e.releaseId || 0,
    e.flowId || 0,
    e.powerId || 0,
    e.powerKey || "",
    e.targetId || 0
  ].join(":");
}
function cl(e) {
  if (e.kind === "media" && e.options.length === 1)
    return { kind: "media", key: e.options[0].key };
  if (e.kind === "text" && e.params.length === 1 && !e.lyricsAvailable)
    return { kind: "text", key: e.params[0].key };
  if (e.kind === "text" && e.params.length === 0 && e.lyricsAvailable)
    return { kind: "lyrics" };
}
function dl(e, t, n, o) {
  const s = {
    projectId: t,
    releaseId: n,
    flowId: Number(o.flow?.id || 0),
    powerId: Number(o.power?.id || 0),
    powerKey: o.power?.key || "",
    targetId: Number(o.composerDraft?.selectedTargetId || 0)
  };
  return e.loadPowerForm(s, () => ou(s));
}
function ul(e, t) {
  return zu(t, Bu(t, Oa(e.composerDraft)));
}
function ya(e, t, n) {
  return Jp(ul(e, t), e.composerDraft, n);
}
function ll(e, t, n) {
  return t.flatMap((o) => !vu(o) || (o.logicalTo || o.to) !== n ? [] : tu(e, o.logicalFrom || o.from).filter(Ya).map((s) => ({ edge: o, source: s })));
}
function wr({ source: e, target: t, nodes: n, edges: o, items: s, params: r, referenceOnly: i = !1 }) {
  if (!e || !t || !nu(e, t))
    return { kind: "invalid", reason: "无法连接这两个节点，请检查节点和分组位置" };
  const c = o.filter((v) => (v.logicalTo || v.to) === t.id);
  if (bu(e, t) === "structure") {
    const v = e.outputType === "storyboard";
    return c.some((C) => {
      const N = C.logicalFrom || C.from;
      return N !== e.id && n.some((I) => I.id === N && I.outputType === e.outputType);
    }) ? { kind: "invalid", reason: v ? "一个分镜只能接续一个前章分镜" : "一个分镜只能引用一份共用设定" } : { kind: "direct", description: v ? "接续前章分镜" : "复用角色、场景、道具" };
  }
  if (t.type === "group" || Qt(e, "start") && (t.type === "power" || t.type === "agent" || t.type === "flow"))
    return { kind: "direct" };
  if (e.outputType === "setting" || e.outputType === "storyboard")
    return { kind: "invalid", reason: "此节点输出的是结构化内容，不能当作普通文本或媒体引用" };
  const u = (e.type === "group" ? tu(n, e.id) : [e]).filter(Ya), l = ur(e), y = Ba(e.power, e.kind, e.outputType);
  if (Qt(t, "display") || Qt(t, "save")) {
    if (c.some((v) => (v.logicalFrom || v.from) !== e.id))
      return { kind: "invalid", reason: "此功能节点只能接收一个上游结果" };
    if (l || y || u.length || e.type === "group") return { kind: "direct" };
  }
  if (t.type === "agent" && t.role?.agent_id && (l || y || !i && u.length))
    return { kind: "direct" };
  if (!i && t.type === "flow" && (l || y)) return { kind: "direct" };
  if (t.type === "power" && t.power) {
    if (t.outputType === "video_compose")
      return u.length && u.every((v) => Mg(v) === "video") ? { kind: "direct", description: "用作视频片段" } : { kind: "invalid", reason: "视频合成只接收连线导入的视频片段" };
    if (t.outputType === "setting" && y)
      return { kind: "direct", description: "提取作品中的设定" };
    if (!i && y) return { kind: "direct" };
    if (u.length) {
      if (!r) return { kind: "form" };
      const v = Oa(t.composerDraft), C = ll(n, o, t.id), N = Bu(r, v), I = Ag(
        r,
        N,
        [...C.map((V) => V.source), ...u]
      ), x = Dg({
        node: t,
        content: v.promptContent,
        items: s,
        connections: C,
        params: r,
        values: I,
        requestedMode: v.multiImageMode,
        additionalSources: u
      });
      if (x.error) return { kind: "invalid", reason: x.error };
      const M = x.active ? x.mode : void 0, P = Pg(
        C,
        Eg(zu(r, I)),
        u,
        v.promptContent,
        s,
        M
      );
      if (P.error) return { kind: "invalid", reason: P.error };
      const A = { ...v, paramValues: I, multiImageMode: M ?? v.multiImageMode };
      return {
        kind: "media",
        options: P.options.map((V) => ({ key: V.key, name: V.label })),
        draft: (I !== N || M) && jc(A) !== jc(v) ? A : void 0
      };
    }
    if (l) {
      if (!r) return { kind: "form" };
      const v = ya(t, r, e.id), C = Js(t);
      return v.length || C ? { kind: "text", params: v, lyricsAvailable: C } : { kind: "invalid", reason: "下游没有空闲且生效的文本参数" };
    }
  }
  return !i && (e.type === "group" || Qt(e, "import")) ? { kind: "direct" } : { kind: "invalid", reason: "下游没有能接收该节点结果的输入" };
}
function zy(e, t = []) {
  return [...new Set([e, ...t].filter(Boolean))];
}
function Uy(e, t) {
  return String(t || "").trim() ? "" : String(e || "").trim();
}
function Ly(e, t) {
  const n = new Set(t);
  return e.map(
    (o) => n.has(o.id) && o.runError ? { ...o, runError: "" } : o
  );
}
function $y(e, t, n) {
  const o = new Map(t.map((a) => [a.id, a])), s = Vy(n), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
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
      (!l || !fl(l)) && c(u);
    }
  };
  return c(e), [...r];
}
function fl(e) {
  return !!(e.type === "function" && vs(e.functionOption?.key)?.stopsExecution);
}
function oc(e) {
  return e.type === "power" ? !!(Number(e.power?.id || 0) > 0 || e.power?.key) : ["asset", "agent", "flow"].includes(e.type) ? !0 : !!(e.type === "function" && vs(e.functionOption?.key)?.runsInBackend);
}
function Vy(e) {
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
function jy({
  members: e,
  hasResult: t
}) {
  const n = e.filter(oc), o = n.filter(
    (s) => !t(s)
  );
  return (o.length > 0 ? o : n).map(
    (s) => s.id
  );
}
function pl({
  targets: e,
  nodesByID: t,
  hasResult: n
}) {
  const o = new Set(e.map((s) => s.id));
  for (const s of e) {
    const r = s.storyboardItem;
    if (!r)
      continue;
    const i = /* @__PURE__ */ new Set([
      ...r.dependencyNodeIds || [],
      ...r.referenceNodeIds || []
    ]);
    for (const c of i) {
      if (o.has(c))
        continue;
      const a = t.get(c);
      if (!a)
        return "前置素材节点不存在，请重新同步分镜脚本";
      const u = a.title || "未命名素材";
      if (!n(a))
        return `请先生成前置素材“${u}”`;
    }
  }
  return "";
}
function rc({
  members: e,
  runningNodes: t,
  groupState: n,
  hasResult: o
}) {
  const s = e.filter(oc), r = s.map((u) => t[u.id]).filter((u) => !!u), c = n?.status === "running" || n?.status === "waiting" ? s.filter((u) => {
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
    status: Ky(n, r, a)
  };
}
function Ky(e, t, n) {
  return t.some((o) => o.status === "running") ? "running" : e?.status === "waiting" || t.some((o) => o.status === "waiting") ? "waiting" : e?.status === "error" || n > 0 ? "error" : e?.status === "running" ? "running" : "idle";
}
function qy({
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
  return /* @__PURE__ */ U(Vt, { children: [
    /* @__PURE__ */ f("div", { className: "ws-node-action-backdrop", onMouseDown: i }),
    /* @__PURE__ */ U(
      "section",
      {
        className: "ws-node-action-menu",
        style: { left: e.x, top: e.y },
        onMouseDown: (C) => C.stopPropagation(),
        children: [
          t ? /* @__PURE__ */ U("button", { type: "button", onClick: u, children: [
            /* @__PURE__ */ f(qa, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "详情" })
          ] }) : null,
          s && l ? /* @__PURE__ */ U("button", { type: "button", onClick: l, children: [
            /* @__PURE__ */ f(Mu, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "编辑分镜" })
          ] }) : null,
          r && y ? /* @__PURE__ */ U("button", { type: "button", onClick: y, children: [
            /* @__PURE__ */ f(ad, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "恢复脚本提示词" })
          ] }) : null,
          v ? /* @__PURE__ */ U("button", { type: "button", onClick: v, children: [
            /* @__PURE__ */ f(ad, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "恢复自动尺寸" })
          ] }) : null,
          n ? /* @__PURE__ */ U("button", { type: "button", onClick: c, children: [
            /* @__PURE__ */ f(cg, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "复制" })
          ] }) : null,
          o ? /* @__PURE__ */ U("button", { type: "button", className: "is-danger", onClick: a, children: [
            /* @__PURE__ */ f(dg, { size: 15 }),
            /* @__PURE__ */ f("span", { children: "删除" })
          ] }) : null
        ]
      }
    )
  ] });
}
function Gy({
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
  onOpenCanvasManager: C
}) {
  const N = `画布管理 · ${t || "第一幕"}${e > 1 ? `（${e}）` : ""}`;
  return /* @__PURE__ */ U("div", { className: "ws-view-controls nodrag nopan", children: [
    /* @__PURE__ */ f(ft, { label: N, children: /* @__PURE__ */ f(
      "button",
      {
        type: "button",
        className: n ? "is-active" : "",
        "aria-label": "画布管理",
        "aria-expanded": n,
        onClick: C,
        children: /* @__PURE__ */ f(ug, { size: 16 })
      }
    ) }),
    o ? /* @__PURE__ */ U(Vt, { children: [
      /* @__PURE__ */ f("span", { className: "ws-view-controls-divider", "aria-hidden": "true" }),
      /* @__PURE__ */ f(ft, { label: s ? "隐藏小地图" : "显示小地图", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: s ? "is-active" : "",
          onClick: c,
          "aria-label": s ? "隐藏小地图" : "显示小地图",
          children: /* @__PURE__ */ f(lg, { size: 16 })
        }
      ) }),
      /* @__PURE__ */ f(ft, { label: r ? "关闭网格吸附" : "开启网格吸附", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: r ? "is-active" : "",
          onClick: a,
          "aria-label": r ? "关闭网格吸附" : "开启网格吸附",
          children: /* @__PURE__ */ f(Au, { size: 16 })
        }
      ) }),
      /* @__PURE__ */ f(ft, { label: "重置视图", children: /* @__PURE__ */ f("button", { type: "button", onClick: u, "aria-label": "重置视图", children: /* @__PURE__ */ f(fg, { size: 15 }) }) }),
      /* @__PURE__ */ U("div", { className: "ws-view-zoom", children: [
        /* @__PURE__ */ f(ft, { label: "缩小", children: /* @__PURE__ */ f("button", { type: "button", onClick: y, "aria-label": "缩小", children: /* @__PURE__ */ f(Du, { size: 15 }) }) }),
        /* @__PURE__ */ f(
          "input",
          {
            type: "range",
            min: "0.35",
            max: "1.45",
            step: "0.01",
            value: Math.max(0.35, Math.min(1.45, i)),
            onChange: (I) => v(Number(I.target.value)),
            "aria-label": "画布缩放"
          }
        ),
        /* @__PURE__ */ f(ft, { label: "放大", children: /* @__PURE__ */ f("button", { type: "button", onClick: l, "aria-label": "放大", children: /* @__PURE__ */ f(Pu, { size: 15 }) }) })
      ] })
    ] }) : null
  ] });
}
const Wy = [
  "position",
  "measured",
  "width",
  "height",
  "dragging",
  "resizing"
];
function ml(e, t) {
  return e && t?.interactionId === e ? t : null;
}
function gl(e, t, n) {
  const o = ml(t, n);
  if (!o)
    return e;
  const s = new Map(o.baseNodes.map((c) => [c.id, c])), r = new Map(o.nodes.map((c) => [c.id, c])), i = e.map((c) => {
    const a = s.get(c.id), u = r.get(c.id);
    if (!a || !u)
      return c;
    if (c === a)
      return u;
    let l = c;
    for (const y of Wy)
      u[y] === a[y] || u[y] === c[y] || (l === c && (l = { ...c }), Object.assign(l, { [y]: u[y] }));
    return l;
  });
  return i.every((c, a) => c === e[a]) ? e : i.length === o.nodes.length && i.every((c, a) => c === o.nodes[a]) ? o.nodes : i;
}
function Hy(e, t, n, o) {
  if (!n)
    return e;
  const s = gl(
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
function Yy(e, t) {
  const [n, o] = q(null), s = se(
    () => gl(e, t, n),
    [e, t, n]
  );
  fe(() => {
    o(
      (i) => ml(t, i)
    );
  }, [t]);
  const r = O(
    (i) => {
      o(
        (c) => Hy(c, e, t, i)
      );
    },
    [e, t]
  );
  return { flowNodes: s, setFlowNodes: r };
}
function Jy(e, t) {
  const n = ne([]);
  return se(() => {
    const o = Xy(
      e,
      n.current,
      t
    );
    return n.current = o, o;
  }, [t, e]);
}
function Xy(e, t, n) {
  const o = new Map(t.map((r) => [r.id, r])), s = e.map((r) => {
    const i = o.get(r.id);
    return i && n(i, r) ? i : r;
  });
  return t.length === s.length && s.every((r, i) => r === t[i]) ? t : s;
}
function Zy(e) {
  return (...t) => e.current(...t);
}
function Qy(e, t) {
  return t && sc(t.source, e) ? t.value : e;
}
function Sd(e, t, n) {
  return {
    source: t && sc(t.source, e) ? t.source : e,
    value: n
  };
}
function sc(e, t) {
  return e?.width === t.width && e?.height === t.height && Number(e?.offsetX || 0) === Number(t.offsetX || 0) && Number(e?.offsetY || 0) === Number(t.offsetY || 0);
}
const yl = [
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
], ui = 140, ic = 100, es = 720, _d = { width: 280, height: 64 };
function eh(e, t, n, o) {
  const s = wl(n);
  return sh(o, s) ? e : e.map(
    (r) => r.id === t ? { ...r, ...s, sizeMode: "manual" } : r
  );
}
function th(e, t, n) {
  const o = ps(n), s = e.find((r) => r.id === t);
  return !s || sc(s.resultView, o) ? e : e.map(
    (r) => r.id === t ? { ...r, resultView: o } : r
  );
}
function nh({
  node: e,
  enabled: t,
  resizable: n,
  onResizeStart: o,
  onResizeEnd: s
}) {
  if (!t || !n || !s)
    return null;
  const r = e.type === "group", i = e.type === "power" && au(e.power, e.kind);
  return /* @__PURE__ */ f(Vt, { children: yl.map((c) => /* @__PURE__ */ f(
    Zm,
    {
      position: c.position,
      className: `ws-resize-control ws-node-resize-control ${c.className} nodrag nopan`,
      minWidth: r ? qc.width : i ? _d.width : ui,
      minHeight: r ? qc.height : i ? _d.height : ic,
      maxWidth: r ? Kc.width : es,
      maxHeight: r ? Kc.height : es,
      keepAspectRatio: !r && !i,
      onResizeStart: () => o?.(e.id),
      onResizeEnd: (a, u) => s(e.id, wl(u))
    },
    c.position
  )) });
}
function oh({
  value: e,
  enabled: t,
  onResizeStart: n,
  onResize: o,
  onResizeEnd: s
}) {
  const r = ne(null);
  if (!t)
    return null;
  const i = (u, l) => {
    if (u.button !== 0)
      return;
    u.preventDefault(), u.stopPropagation();
    const y = ps(e), v = u.currentTarget.parentElement?.getBoundingClientRect().width || y.width;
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
    const y = rh(
      l.startView,
      l.corner,
      (u.clientX - l.startX) / l.scale,
      (u.clientY - l.startY) / l.scale
    );
    l.currentView = y, o(y);
  }, a = (u) => {
    const l = r.current;
    !l || l.pointerId !== u.pointerId || (u.preventDefault(), u.stopPropagation(), r.current = null, u.currentTarget.hasPointerCapture(u.pointerId) && u.currentTarget.releasePointerCapture(u.pointerId), s(ps(l.currentView)));
  };
  return /* @__PURE__ */ f(Vt, { children: yl.map((u) => /* @__PURE__ */ f(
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
function rh(e, t, n, o) {
  const s = e.width / e.height, r = e.width + t.horizontalDirection * n, i = (e.height + t.verticalDirection * o) * s, c = hl(
    Math.abs(r - e.width) >= Math.abs(i - e.width) ? r : i,
    s
  ), a = c / s, u = Number(e.offsetX || 0), l = Number(e.offsetY || 0);
  return ps({
    width: c,
    height: a,
    offsetX: t.left ? u + e.width - c : u,
    offsetY: t.top ? l + (e.height - a) / 2 : l + (a - e.height) / 2
  });
}
function hl(e, t) {
  const n = Math.max(ui, ic * t), o = Math.min(es, es * t);
  return n > o ? Math.min(es, Math.max(ui, e)) : Math.min(o, Math.max(n, e));
}
function ps(e) {
  const t = Rd(e.width, ui), n = Rd(e.height, ic), o = t / n, s = hl(t, o);
  return {
    width: Math.round(s),
    height: Math.round(s / o),
    offsetX: Math.round(kd(e.offsetX, 0)),
    offsetY: Math.round(kd(e.offsetY, 0))
  };
}
function Rd(e, t) {
  const n = Number(e);
  return Number.isFinite(n) && n > 0 ? n : t;
}
function kd(e, t) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function wl(e) {
  return {
    x: Math.round(e.x),
    y: Math.round(e.y),
    width: Math.round(e.width),
    height: Math.round(e.height)
  };
}
function sh(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ih() {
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
function ah() {
  let e;
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  return {
    update(o, s) {
      const r = new Map(
        o.map((a) => [
          a.id,
          Qt(a, "start") ? "start" : fl(a) ? "stop" : "other"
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
const vl = "反馈已被新的运行替换";
function ch(e) {
  return e instanceof Error && e.message === vl;
}
function To(e) {
  return (Array.isArray(e?.feedbackRequests) ? e.feedbackRequests : []).filter((n) => n && n.id);
}
function dh(e, t) {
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
function uh(e, t, n) {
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
function lh(e, t, n) {
  if (!e)
    return !1;
  const o = t.find((r) => r.id === e.node.id) || e.node, s = To(o).find(
    (r) => r.id === e.recordId
  );
  return s ? !(s.status === "pending" && n?.nodeId === e.node.id && n.recordId === e.recordId) : !1;
}
function fh(e) {
  const t = e?.run || e?.data?.run || e || {}, n = Array.isArray(e?.approvals) ? e.approvals : Array.isArray(e?.data?.approvals) ? e.data.approvals : [], o = Array.isArray(e?.interactions) ? e.interactions : Array.isArray(e?.data?.interactions) ? e.data.interactions : [];
  return {
    runId: Number(t?.id || e?.run_id || 0),
    requestId: String(t?.request_id || e?.request_id || ""),
    status: kp(t?.status || e?.status || "running"),
    output: Pt(t?.output, e?.output, e?.data?.output),
    error: String(t?.error || e?.error || ""),
    approvals: n.map(yh).filter(Boolean),
    interactions: o.map(mh).filter(Boolean),
    raw: e
  };
}
function ph(e) {
  const t = e.interactions.find(
    (r) => !!(r.interaction?.id && r.interaction?.type)
  );
  if (t)
    return bl(t);
  const n = e.approvals.find(hh);
  if (!n?.id)
    return null;
  const o = wh(n), s = ac(o);
  return {
    approval: n,
    title: Ee(o.title, n.title, "补充信息"),
    description: Ee(
      o.description,
      "补充信息后继续执行流程。"
    ),
    fields: s,
    values: cc(o, s)
  };
}
function bl(e) {
  const t = e.interaction, n = ac(t);
  return {
    approval: {
      id: 0,
      title: String(t.title || ""),
      status: "pending",
      decision: "pending",
      content: {}
    },
    interaction: e,
    title: Ee(t.title, "补充信息"),
    description: Ee(
      t.description,
      "补充信息后继续执行流程。"
    ),
    fields: n,
    values: cc(t, n)
  };
}
function mh(e) {
  const t = Qm(e);
  return {
    runId: t.runId,
    nodeRunId: t.nodeRunId,
    interaction: t.interaction
  };
}
function ac(e) {
  return (Array.isArray(e.fields) ? e.fields : Array.isArray(e.params) ? e.params : []).map((n, o) => vh(n, o)).filter((n) => !!n.key);
}
function cc(e, t) {
  const n = Og(t), o = e.values && typeof e.values == "object" ? e.values : {}, s = {
    ...n,
    ...o
  }, r = Number(
    e.source_target_id || e.sourceTargetId || 0
  );
  return r > 0 && (s.source_target_id = r), s;
}
function gh(e, t) {
  const n = bh(e);
  if (!n)
    return null;
  const o = ac(n);
  return {
    approval: {
      id: 0,
      title: t,
      status: "pending",
      decision: "pending",
      content: { kind: "agent_interaction", interaction: n }
    },
    title: Ee(n.title, t, "补充信息"),
    description: Ee(
      n.description,
      "补充信息后继续执行智能体。"
    ),
    fields: o,
    values: cc(n, o)
  };
}
function yh(e) {
  const t = e?.content && typeof e.content == "object" ? e.content : {};
  return {
    id: Number(e?.id || e?.approval_id || 0),
    title: String(e?.title || ""),
    status: String(e?.status || ""),
    decision: String(e?.decision || ""),
    content: t
  };
}
function hh(e) {
  return e.status === "pending" || e.decision === "pending";
}
function wh(e) {
  const t = e.content || {}, n = t.interaction;
  return n && typeof n == "object" ? n : t;
}
function vh(e, t) {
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
    accepted_kinds: xd(
      e?.accepted_kinds ?? e?.acceptedKinds
    ),
    asset_kinds: xd(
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
function xd(e) {
  return Array.isArray(e) ? e.map((t) => String(t || "").trim()).filter(Boolean) : [];
}
function bh(e) {
  const t = Hi(
    e?.output,
    e?.data?.output,
    e?.content,
    e
  );
  if (!t)
    return null;
  if (!String(t.event || "").toLowerCase().includes("interaction")) {
    const o = Hi(e?.interaction);
    return o && Ee(o.type) ? o : null;
  }
  const n = Hi(t.interaction, t.content?.interaction);
  return n && Ee(n.type) ? n : null;
}
function Hi(...e) {
  for (const t of e)
    if (t && typeof t == "object" && !Array.isArray(t))
      return t;
  return null;
}
function Nh({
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
  const [l, y, v] = eg({
    sourceX: t,
    sourceY: n,
    sourcePosition: r,
    targetX: o,
    targetY: s,
    targetPosition: i
  }), C = u || {}, N = !!C.isSelected, I = !!(C.isHighlighted || N), x = C.highlightColor || "#0ea5e9", M = N ? "var(--ws-edge-selected)" : I ? x : "var(--ws-edge)", P = N ? 2.8 : I ? 2.4 : 1.45, A = I ? 0.96 : 0.62, V = String(C.bindingLabel || "").trim(), j = !!C.bindingInteractive, Y = !!V, re = Y || N;
  return /* @__PURE__ */ U(Vt, { children: [
    I ? /* @__PURE__ */ f(
      id,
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
      id,
      {
        path: l,
        markerEnd: c,
        style: {
          ...a,
          stroke: M,
          strokeWidth: P,
          opacity: A,
          transition: "stroke 160ms ease, stroke-width 160ms ease, opacity 160ms ease"
        }
      }
    ),
    re ? /* @__PURE__ */ f(tg, { children: /* @__PURE__ */ U(
      "div",
      {
        className: [
          "ws-edge-actions nodrag nopan",
          V ? "is-bound" : "",
          C.bindingInvalid ? "is-invalid" : ""
        ].filter(Boolean).join(" "),
        style: {
          transform: `translate(-50%, -50%) translate(${y}px, ${v}px)`
        },
        onMouseDown: (F) => {
          F.preventDefault(), F.stopPropagation();
        },
        children: [
          Y ? j ? /* @__PURE__ */ U(
            "button",
            {
              type: "button",
              className: "ws-edge-binding",
              "aria-label": `调整参数连接，当前为${V}`,
              onClick: (F) => {
                F.preventDefault(), F.stopPropagation(), C.onEditBinding?.(String(e));
              },
              children: [
                /* @__PURE__ */ f(la, { size: 14, "aria-hidden": "true" }),
                /* @__PURE__ */ f("span", { children: V }),
                C.bindingShowChevron ? /* @__PURE__ */ f(pg, { size: 13, "aria-hidden": "true" }) : null
              ]
            }
          ) : /* @__PURE__ */ U("div", { className: "ws-edge-binding is-static", children: [
            /* @__PURE__ */ f(la, { size: 14, "aria-hidden": "true" }),
            /* @__PURE__ */ f("span", { children: V })
          ] }) : null,
          N ? /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              className: "ws-edge-delete",
              "aria-label": "删除连线",
              onClick: (F) => {
                F.preventDefault(), F.stopPropagation(), C.onDelete?.(String(e));
              },
              children: /* @__PURE__ */ f(mg, { size: 15 })
            }
          ) : null
        ]
      }
    ) }) : null,
    I ? /* @__PURE__ */ U(Vt, { children: [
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
const Ih = {
  zIndex: 999,
  "--ws-node-overlay-scale": "1",
  "--ws-node-overlay-gap": "16px"
};
function Ch({
  node: e,
  running: t,
  onRun: n
}) {
  return e.type !== "flow" || !e.flow ? null : /* @__PURE__ */ f(
    "div",
    {
      className: "ws-node-bottom-settings is-flow-run-only nodrag nowheel",
      onClick: (o) => o.stopPropagation(),
      style: Ih,
      children: /* @__PURE__ */ U(
        "button",
        {
          type: "button",
          className: "ws-node-flow-run",
          disabled: t,
          onClick: n,
          children: [
            t ? /* @__PURE__ */ f(Oo, { size: 15, className: "ws-spin" }) : /* @__PURE__ */ f(Ga, { size: 15, fill: "currentColor" }),
            /* @__PURE__ */ f("span", { children: t ? "运行中" : "执行" })
          ]
        }
      )
    }
  );
}
function Yi({
  title: e,
  className: t,
  fallback: n = "未命名节点",
  onRename: o
}) {
  const [s, r] = q(!1), [i, c] = q(e), a = ne(null);
  fe(() => {
    s || c(e);
  }, [s, e]), fe(() => {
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
  ) : /* @__PURE__ */ f(ft, { label: o ? "双击重命名" : e, children: /* @__PURE__ */ f(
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
function Sh(e, t) {
  const n = /* @__PURE__ */ new Set(), o = e.find((r) => r.id === t);
  if (!o)
    return [];
  o.type === "power" && Cr(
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
const _h = {
  characters: { section: "materials", materialType: "character" },
  scenes: { section: "materials", materialType: "scene" },
  props: { section: "materials", materialType: "prop" }
};
function Nl(e) {
  if (!e)
    return;
  if (e.type === "group") {
    const n = String(e.group?.syncKey || "");
    return _h[n] || { section: "shots" };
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
function Rh(e, t) {
  const n = bi(e);
  return {
    frames: Cl(e, t, n),
    sourceNodeIds: n,
    sourceNodeIdByNodeId: Il(e, n)
  };
}
function Td(e) {
  return bi(e);
}
function kh(e, t) {
  return Il(e).get(t.id) || "";
}
function Il(e, t = bi(e)) {
  const n = uc(e), o = /* @__PURE__ */ new Map();
  for (const s of e) {
    let r = "";
    s.storyboardItem?.sourceNodeId ? r = lc(s, n) : s.type === "group" && s.group?.origin === "script" ? r = n.get(s.id) || "" : t.has(s.id) ? r = s.id : s.groupId && (r = n.get(s.groupId) || ""), r && o.set(s.id, r);
  }
  return o;
}
function Cl(e, t, n = bi(e)) {
  const o = new Map(e.map((u) => [u.id, u])), s = uc(e), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  for (const u of e) {
    const l = /* @__PURE__ */ new Set();
    n.has(u.id) && l.add(u.id);
    const y = s.get(u.id);
    y && l.add(y);
    const v = u.storyboardItem?.sourceNodeId ? lc(u, s) : "";
    if (v && l.add(v), u.groupId) {
      const C = s.get(u.groupId);
      C && l.add(C);
    }
    for (const C of l)
      Ji(r, C, u);
    y && Ji(i, y, u), v && !u.storyboardItem?.optional && Ji(c, v, u);
  }
  const a = [];
  for (const u of n) {
    const l = o.get(u);
    if (!l)
      continue;
    const y = r.get(u) || [];
    if (y.length <= 1)
      continue;
    const v = i.get(u) || [], C = c.get(u) || [];
    a.push({
      id: dc(u),
      sourceNodeId: u,
      title: l.title || "分镜脚本",
      memberNodeIds: y.map((N) => N.id),
      workNodeIds: C.map((N) => N.id),
      groupCount: v.length,
      workNodeCount: C.length,
      completedCount: C.filter(t).length
    });
  }
  return a;
}
function Ji(e, t, n) {
  const o = e.get(t);
  o ? o.push(n) : e.set(t, [n]);
}
function Sl(e, t, n, o, s = new Map(t.map((r) => [r.id, r]))) {
  const r = e.workNodeIds.map((l) => s.get(l)).filter((l) => !!l), i = r.find((l) => l.storyboardItem?.itemType === "video_compose");
  if (i) {
    const l = new Map(n.map((y) => [y.id, y]));
    for (const y of t) {
      if (y.outputType !== "video_compose" || y.storyboardItem || o(y)) continue;
      const v = (y.composerDraft?.videoComposition?.clips || []).map((C) => {
        const N = l.get(C.sourceEdgeId || "");
        return N && (N.logicalTo || N.to) === y.id ? s.get(N.logicalFrom || N.from) : void 0;
      });
      v.includes(i) && v.every((C) => C && (C === i || o(C))) && r.push(y);
    }
  }
  const c = r.filter((l) => !o(l)), a = new Set(c.map((l) => l.id));
  for (const l of [...c])
    for (const y of [
      ...l.storyboardItem?.referenceNodeIds || [],
      ...l.storyboardItem?.dependencyNodeIds || []
    ]) {
      const v = s.get(y), C = v?.groupId && s.get(v.groupId);
      v && C && s.get(v.storyboardItem?.sourceNodeId || "")?.outputType === "setting" && !o(v) && !a.has(y) && (a.add(y), c.push(v));
    }
  if (c.length === 0)
    return { pendingNodeIds: [], blockedReason: "制作区已完成" };
  const u = c.find(
    (l) => !oc(l)
  );
  return u ? {
    pendingNodeIds: c.map((l) => l.id),
    blockedReason: `“${u.title || "未命名节点"}”未配置可用能力`
  } : {
    pendingNodeIds: c.map((l) => l.id),
    blockedReason: pl({
      targets: c,
      nodesByID: s,
      hasResult: o
    })
  };
}
function dc(e) {
  return `storyboard-frame:${e}`;
}
function bi(e) {
  const t = uc(e), n = new Set(t.values());
  for (const o of e)
    o.storyboardMaterializedSignature && n.add(o.id), o.storyboardItem?.sourceNodeId && n.add(lc(o, t));
  return n;
}
function uc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    n.type !== "group" || n.group?.origin !== "script" || !n.group.sourceNodeId || t.set(
      n.id,
      n.group.sourceNodeId
    );
  return t;
}
function lc(e, t) {
  const n = e.storyboardItem?.sourceNodeId || "", o = t.get(e.groupId || "");
  return o && o === e.groupId ? o : n;
}
function xh(e, t) {
  const n = String(
    t.semantic_event || t.event || ""
  ).toLowerCase(), o = Up(t.meta) ? t.meta : {}, s = n === "status", r = s && !!String(o.output_type || ""), i = r && !!(t.json && typeof t.json == "object" || o.storyboard_preview && typeof o.storyboard_preview == "object");
  let c = e.streamOutput;
  (n === "audio_ready" || i || gu(t)) && (c = t, s && "text" in t && (c = { ...t }, delete c.text));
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
function Th({
  space: e,
  canvases: t,
  cache: n,
  onError: o
}) {
  const [s, r] = q([]), [i, c] = q([]), [a, u] = q([]), [l, y] = q(!1), v = `${e?.project.id || 0}:${e?.release.id || e?.project.release_id || 0}`, C = ne(v), N = se(
    () => l || Mh(t),
    [t, l]
  );
  fe(() => {
    C.current = v, r([]), c([]), u([]), y(!1);
  }, [v]);
  const I = O(
    async (x = !1) => {
      if (!e)
        return !1;
      const M = v;
      try {
        const P = await n.loadCatalog(
          e.project.id,
          Number(e.release?.id || e.project.release_id || 0),
          () => ru(e.project.id),
          x
        );
        return C.current !== M ? !1 : (r(P.roles), c(P.powers), u(P.powerCategories), y(!0), !0);
      } catch (P) {
        return C.current === M && o(P instanceof Error ? P.message : "加载能力列表失败"), !1;
      }
    },
    [n, o, v, e]
  );
  return fe(() => {
    !e || !N || l || I();
  }, [I, l, N, e]), {
    roles: s,
    powers: i,
    powerCategories: a,
    loaded: l,
    required: N,
    load: I
  };
}
function Mh(e) {
  return Object.values(e).some(
    (t) => t.nodes.some((n) => n.type !== "power" ? !1 : n.storyboardItem && !n.power || n.outputType === "setting" ? !0 : Cr(n.power, n.kind, n.outputType) ? !!_t([
      n.asset?.version?.content,
      n.resultOutput
    ]) : !1)
  );
}
function Ah(e, t, n) {
  const o = e.get(t);
  e.set(
    t,
    o ? (s) => n(o(s)) : n
  );
}
function Dh(e, t) {
  let n = e;
  for (const [o, s] of t) {
    const r = e[o], i = s(r);
    i !== r && (n === e && (n = { ...e }), i ? n[o] = i : delete n[o]);
  }
  return n;
}
function Ph({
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
  const [C, N] = q(!1), [I, x] = q(e.title), M = ne(null), P = r === "running" || r === "waiting", A = P ? "分组正在执行" : y || (n === 0 ? "分组内暂无可运行节点" : "运行分组"), V = !l || n === 0 || P || !!y;
  fe(() => {
    C || x(e.title);
  }, [C, e.title]), fe(() => {
    C && (M.current?.focus(), M.current?.select());
  }, [C]);
  const j = () => {
    const Y = I.trim() || "未命名分组";
    N(!1), x(Y), Y !== e.title && a?.(Y);
  };
  return /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-group-wrap ${i ? "is-selected" : ""} ${P ? "is-running" : ""} ${r === "error" ? "is-error" : ""} ${c ? "is-managed" : ""}`,
      children: [
        /* @__PURE__ */ U("header", { className: "ws-node-group-header", children: [
          /* @__PURE__ */ f("span", { className: "ws-node-group-icon", "aria-hidden": "true", children: /* @__PURE__ */ f(gg, { size: 15 }) }),
          C ? /* @__PURE__ */ f(
            "input",
            {
              ref: M,
              className: "ws-node-group-title-input nodrag nowheel",
              value: I,
              maxLength: 64,
              "aria-label": "分组名称",
              onChange: (Y) => x(Y.target.value),
              onBlur: j,
              onKeyDown: (Y) => {
                Y.key === "Enter" ? (Y.preventDefault(), j()) : Y.key === "Escape" && (Y.preventDefault(), x(e.title), N(!1));
              }
            }
          ) : /* @__PURE__ */ f(
            ft,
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
          /* @__PURE__ */ f("span", { className: "ws-node-group-count", children: P ? `${o}/${n}` : `${t} 个节点` }),
          r === "waiting" ? /* @__PURE__ */ f("span", { className: "ws-node-group-status", children: "等待反馈" }) : r === "error" ? /* @__PURE__ */ f("span", { className: "ws-node-group-status", children: s > 0 ? `失败 ${s}` : "运行失败" }) : y ? /* @__PURE__ */ f(ft, { label: y, children: /* @__PURE__ */ f("span", { className: "ws-node-group-status", children: "等待前置" }) }) : n > 0 && o === n ? /* @__PURE__ */ U("span", { className: "ws-node-group-status is-complete", children: [
            /* @__PURE__ */ f(Wa, { size: 12 }),
            "已完成"
          ] }) : null,
          u ? /* @__PURE__ */ f(ft, { label: "编辑分镜结构", children: /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              className: "ws-node-group-edit nodrag nopan",
              onClick: (Y) => {
                Y.preventDefault(), Y.stopPropagation(), u();
              },
              "aria-label": "编辑分镜结构",
              children: /* @__PURE__ */ f(Mu, { size: 13 })
            }
          ) }) : null,
          /* @__PURE__ */ f(ft, { label: A, children: /* @__PURE__ */ f(
            "button",
            {
              type: "button",
              className: "ws-node-group-run nodrag nopan",
              disabled: V,
              onClick: (Y) => {
                Y.preventDefault(), Y.stopPropagation(), l?.();
              },
              "aria-label": "运行分组",
              children: P ? /* @__PURE__ */ f(Oo, { size: 14, className: "ws-spin" }) : /* @__PURE__ */ f(Ga, { size: 14 })
            }
          ) })
        ] }),
        /* @__PURE__ */ f("div", { className: "ws-node-group-surface", "aria-hidden": "true" }),
        v
      ]
    }
  );
}
function _l({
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
  followKey: C
}) {
  const N = ne(null), I = ne(!0), x = gr(e, n), M = l != null, P = y || !M && !x && Rl(n), A = !!i && (!M || y), V = [
    "ws-result-view",
    P ? "" : "nodrag",
    "nopan",
    "nowheel",
    P ? "has-pure-media" : "",
    s
  ].filter(Boolean).join(" ");
  return fe(() => {
    if (!v) {
      I.current = !0;
      return;
    }
    const F = N.current;
    F && I.current && (F.scrollTop = F.scrollHeight);
  }, [v, C]), /* @__PURE__ */ U(
    "div",
    {
      role: A ? "button" : void 0,
      tabIndex: A ? 0 : void 0,
      className: V,
      style: r,
      onPointerDown: (F) => {
        (!P || Bh(F)) && F.stopPropagation();
      },
      onClick: (F) => {
        F.stopPropagation(), !(!i || Zs(F.target, F.currentTarget) || Fh(F)) && (F.preventDefault(), i());
      },
      onPointerEnter: i ? c : void 0,
      onFocus: i ? c : void 0,
      onKeyDown: (F) => {
        F.stopPropagation(), !(!i || Zs(F.target, F.currentTarget) || F.key !== "Enter" && F.key !== " ") && (F.preventDefault(), i());
      },
      children: [
        /* @__PURE__ */ f(
          "div",
          {
            ref: N,
            className: "ws-result-view-scroll ws-node-scroll-content nowheel",
            onClickCapture: (F) => {
              !a || !i || Zs(F.target, F.currentTarget) || kl(F, F.currentTarget) || (F.preventDefault(), F.stopPropagation(), i());
            },
            onScroll: (F) => {
              if (!v)
                return;
              const he = F.currentTarget;
              I.current = he.scrollHeight - he.scrollTop - he.clientHeight < 16;
            },
            children: M ? l : x ? /* @__PURE__ */ f(
              yr,
              {
                output: e,
                fallback: t,
                mediaGridKind: bs(n),
                className: "ws-canvas-content-view ws-result-content-view"
              }
            ) : /* @__PURE__ */ f(Eh, { preview: n, label: o ?? t })
          }
        ),
        u
      ]
    }
  );
}
function Eh({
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
      ai,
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
        /* @__PURE__ */ f(Ha, { size: 16 }),
        /* @__PURE__ */ f("span", { children: t || "查看文件" })
      ]
    }
  ) : /* @__PURE__ */ f(
    yr,
    {
      output: Oh(t),
      fallback: t,
      className: "ws-canvas-content-view ws-result-content-view"
    }
  );
}
function Oh(e) {
  return e ? { text: e } : void 0;
}
function Rl(e) {
  return !!(e.imageUrl || e.videoUrl || e.audioUrl || e.fileUrl);
}
function Zs(e, t) {
  if (!(e instanceof Element))
    return !1;
  const n = e.closest(
    "a, button, input, textarea, select, audio, video[controls], [role='button'], .ws-resize-control"
  );
  return !!(n && n !== t && t.contains(n));
}
function Fh(e) {
  const t = e.currentTarget.querySelector(
    ":scope > .ws-result-view-scroll"
  );
  return t ? kl(e, t) : !1;
}
function kl(e, t) {
  if (t.scrollHeight <= t.clientHeight)
    return !1;
  const n = t.getBoundingClientRect();
  return e.clientX >= n.right - 10;
}
function Bh(e) {
  const t = e.target;
  if (!(t instanceof Element))
    return !1;
  const n = t.closest("video[controls]");
  return n instanceof HTMLVideoElement ? um(n, e.clientY) : Zs(t, e.currentTarget);
}
function zh({
  assistantName: e,
  onIntent: t,
  onOpen: n
}) {
  const o = `打开${e || "画布助手"}`;
  return /* @__PURE__ */ f("div", { className: "ws-assistant-launcher", "data-assistant-layer": "true", children: /* @__PURE__ */ f(ft, { label: o, side: "left", children: /* @__PURE__ */ f(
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
      children: /* @__PURE__ */ f(yg, { size: 20, "aria-hidden": "true" })
    }
  ) }) });
}
await window.DeverFront?.ensureCompat?.(["@/lib/agent-result-protocol"]);
const ha = window.DeverFront?.sdk?.getCompatModule("@/lib/agent-result-protocol");
if (!ha || Object.keys(ha).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/lib/agent-result-protocol");
const Md = ws(), Ad = ws(), Ws = ws(), Dd = ws(), Pd = ws();
function He(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
const { normalizeAgentResultOutputValue: Uh } = ha;
function Lh(...e) {
  for (const t of e) {
    const n = Mo(t);
    if (n)
      return n;
  }
  return null;
}
function li(...e) {
  for (const t of e) {
    const n = xl(t);
    if (We(n))
      return n;
  }
  return "";
}
function xl(e) {
  const t = ys(Md, e);
  return t !== hs ? t : _o(
    Md,
    e,
    $h(e)
  );
}
function $h(e) {
  const t = Le(e), n = Cs(t);
  if (n !== t)
    return xl(n);
  const o = Uh?.(t) ?? t, s = Co(o, /* @__PURE__ */ new Set());
  if (We(s))
    return s;
  if (o !== t) {
    const c = Co(t, /* @__PURE__ */ new Set());
    if (We(c))
      return c;
  }
  const r = Ni(t);
  if (r)
    return da?.(r) ?? r;
  const i = fc(e);
  return i !== t && We(i) ? i : "";
}
function Co(e, t) {
  const n = Le(e), o = Cs(n);
  if (o !== n)
    return Co(o, t);
  if (typeof n == "string") {
    const a = Ml(n);
    if (We(a))
      return a;
    const u = Ns(n);
    return u ? { text: u } : oo(n) ? "" : n;
  }
  if (Array.isArray(n)) {
    const a = n.map((u) => Co(u, t)).filter(We);
    return a.length > 0 ? a : "";
  }
  if (!He(n))
    return n;
  if (Bo(n)) {
    const a = Ol(n);
    if (a !== void 0)
      return Co(a, t);
    const u = Fl(n);
    if (u)
      return { text: u };
    const l = Mo(n) || Et(n);
    return l ? { rich: l } : n;
  }
  if (t.has(n))
    return "";
  if (t.add(n), yc(n))
    return wa(n);
  if (Al(n))
    return n;
  for (const a of ["output", "result", "data", "content", "json", "value"]) {
    if (!(a in n))
      continue;
    const u = Co(n[a], t);
    if (We(u))
      return u;
  }
  const s = pc(n);
  if (s) {
    const a = { rich: s };
    return da?.(a) ?? a;
  }
  const r = Et(n);
  if (r)
    return { rich: r };
  const i = Ni(n);
  if (i)
    return da?.(i) ?? i;
  const c = Ft(n);
  if (c !== n)
    return Co(c, t);
  if (Vh(n))
    return wa(n);
  if (Si(n)) {
    const a = Ee(n.message, n.error, n.status);
    return a ? { text: a } : "";
  }
  return Ii(n) ? n : "";
}
function Vh(e) {
  return !!(He(e) && (e.format || e.result_mode || e.rich || e.images || e.videos || e.audios || e.files));
}
function wa(e) {
  const t = {}, n = Le(e.content);
  He(n) && Od(t, n), Od(t, e);
  const o = jh(e);
  return o && (t.text = o), !We(t) && n && typeof n == "object" ? n : Ii(t) ? t : "";
}
function jh(e) {
  const t = Ee(e.text);
  if (t)
    return t;
  const n = Le(e.content);
  return typeof n == "string" ? n.trim() : He(n) ? Ee(n.text) : "";
}
function fc(e) {
  const t = Cs(e);
  if (t !== e)
    return fc(t);
  const n = Ni(e);
  if (n)
    return n;
  const o = Ml(e);
  if (We(o))
    return o;
  const s = Le(e), r = Et(s);
  if (r)
    return { rich: r };
  const i = Ft(s);
  if (i !== s) {
    const c = Et(i);
    return c ? { rich: c } : i;
  }
  return s;
}
function Ni(e) {
  const t = Mo(e);
  return t ? { rich: t } : null;
}
function Mo(e, t = /* @__PURE__ */ new Set()) {
  const n = Le(e), o = Cs(n);
  if (o !== n)
    return Mo(o, t);
  if (Array.isArray(n)) {
    if (t.has(n))
      return null;
    t.add(n);
    for (const i of n) {
      const c = Mo(i, t);
      if (c)
        return c;
    }
    return null;
  }
  if (!He(n) || t.has(n))
    return null;
  if (t.add(n), Bo(n))
    return Tl(n, t) || n;
  const s = n, r = [
    et(s, ["output", "content", "rich"]),
    et(s, ["output", "rich"]),
    et(s, ["content", "rich"]),
    s.content,
    s.rich,
    s.text,
    s.summary
  ];
  for (const i of r) {
    if (i === n)
      continue;
    const c = Mo(i, t);
    if (c)
      return c;
  }
  return null;
}
function Tl(e, t) {
  const n = fi(e);
  for (const o of n) {
    const s = Ed(o, t);
    if (s)
      return s;
  }
  return Ed(n.join(""), t);
}
function Ed(e, t) {
  const n = String(e || "").trim();
  if (!oo(n))
    return null;
  const o = yu(n);
  return o === n || o === e ? null : Mo(o, t);
}
function Kh(e) {
  return fi(e).join("");
}
function fi(e, t = /* @__PURE__ */ new Set()) {
  if (!e)
    return [];
  if (typeof e == "string")
    return [e];
  if (Array.isArray(e))
    return e.flatMap((o) => fi(o, t));
  if (!He(e))
    return [];
  if (t.has(e))
    return [];
  t.add(e);
  const n = [];
  return typeof e.text == "string" && n.push(e.text), Array.isArray(e.content) && n.push(...fi(e.content, t)), n;
}
function Ml(e) {
  const t = jt(e);
  if (t)
    return { rich: t };
  const n = Le(e);
  if (!n)
    return "";
  if (typeof n == "string") {
    const o = Ns(n);
    return o ? { text: o } : "";
  }
  return "";
}
function jt(e, t = /* @__PURE__ */ new Set()) {
  const n = Le(e);
  if (Bo(n))
    return Tl(n, t) || n;
  if (Array.isArray(n))
    return Et(gc(n));
  if (!He(n) || t.has(n))
    return null;
  t.add(n);
  const o = n, s = pc(o);
  if (s)
    return s;
  const r = [
    et(o, ["output", "content", "rich"]),
    et(o, ["output", "content"]),
    et(o, ["output", "rich"]),
    et(o, ["content", "output", "content", "rich"]),
    et(o, ["content", "output", "content"]),
    et(o, ["content", "rich"]),
    et(o, ["data", "output", "content", "rich"]),
    et(o, ["data", "output", "content"]),
    et(o, ["data", "content", "rich"]),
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
    const c = jt(i, t);
    if (c)
      return c;
  }
  for (const [i, c] of Object.entries(o)) {
    if (!Bl(i) || !c || typeof c != "object")
      continue;
    const a = jt(c, t);
    if (a)
      return a;
  }
  return null;
}
function pc(e) {
  if (Bo(e))
    return e;
  const t = He(e.content) ? e.content : null, n = String(e.format || "").toLowerCase(), o = String(t?.format || "").toLowerCase();
  return Array.isArray(e.content) && (n === "rich_json" || e.type === void 0) ? Et({
    type: "doc",
    content: e.content
  }) : (n === "rich_json" || o === "rich_json") && e.rich != null ? jt(e.rich) : (n === "rich_json" || o === "rich_json") && t?.rich != null ? jt(t.rich) : null;
}
function Bo(e) {
  return !!(He(e) && e.type === "doc" && Array.isArray(e.content));
}
function Od(e, t) {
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
    We(t[n]) && (e[n] = n === "rich" ? qh(t[n]) : t[n]);
}
function qh(e) {
  return jt(e) || Et(gc(e)) || Et(e) || e;
}
function Ii(e) {
  return Object.entries(e).some(([t, n]) => t.startsWith("_") || t === "format" ? !1 : We(n));
}
function Al(e) {
  return !He(e) || "output" in e || "result" in e || "data" in e || "content" in e || "kind" in e || "event" in e ? !1 : [
    "text",
    "rich",
    "images",
    "videos",
    "audios",
    "files",
    "json",
    "error"
  ].some((t) => We(e[t]));
}
function We(e) {
  if (e == null || e === "")
    return !1;
  if (typeof e == "string") {
    const t = e.trim();
    return t.length > 0 && !oo(t) && !$t(t);
  }
  return typeof e == "number" || typeof e == "boolean" ? !0 : Array.isArray(e) ? e.some(We) : He(e) ? jt(e) ? !0 : Si(e) ? !1 : Ii(e) : !1;
}
function mc(e) {
  return Lt(
    Rn(e),
    e.description || e.title
  );
}
function Gh(e) {
  const t = [
    Rn(e),
    e.asset?.version?.content,
    e.description
  ];
  for (const n of t) {
    const o = jt(n) || Et(fc(n)) || Et(Ft(n)) || Et(n);
    if (o)
      return o;
  }
  return null;
}
function Lt(e, t = "") {
  const n = ys(Dd, e), o = n !== hs ? n : _o(
    Dd,
    e,
    Wh(e)
  );
  if (o !== null) return o;
  const s = String(t || "").trim();
  if ($t(s))
    return "";
  const r = Ns(s);
  if (r)
    return r;
  if (!oo(s))
    return s;
  const i = ko(
    Ft(Le(s))
  ).trim();
  return i && i !== s && !$t(i) ? i : "";
}
function Wh(e) {
  const t = Ft(e), n = Et(t), o = n ? ko(n).trim() : "";
  if (o && !$t(o))
    return o;
  const s = ko(t).trim();
  if ($t(s))
    return "";
  const r = Ns(s);
  if (r)
    return r;
  if (s && !oo(s))
    return s;
  if (hc(s)) {
    const i = ko(
      Ft(Le(s))
    ).trim();
    if (i && i !== s && !$t(i))
      return i;
  }
  return null;
}
function $t(e) {
  const t = e.trim();
  return t ? Hh(t) || Yh(t) : !1;
}
function Hh(e) {
  const t = e.trim();
  return t === "map[]" || t === "<nil>";
}
function Yh(e) {
  const t = e.trim();
  return t ? /^(i\s+(will|ll|'ll)\s+(start|begin)|let'?s\s+(list|check|inspect)|first,\s*i\s+(will|ll|'ll)|i'?m\s+going\s+to\s+(check|inspect))/i.test(
    t
  ) : !1;
}
function no(e, t) {
  const n = ys(Pd, e), o = n === hs ? /* @__PURE__ */ new Map() : n, s = o.get(t);
  if (s) return { ...s };
  const r = Jh(e, t);
  return o.set(t, r), _o(Pd, e, o), { ...r };
}
function Jh(e, t) {
  const n = {
    text: "",
    imageUrl: "",
    videoUrl: "",
    audioUrl: "",
    fileUrl: ""
  }, o = Ft(e);
  return ms(n, o, t), !to(n) && o !== e && ms(n, e, t), ts(n) && oo(n.text) && (n.text = ""), n.videoUrl && (n.videoPosterUrl ||= $p(e, "video").find(
    (s) => s.url === n.videoUrl
  )?.thumbnail), n;
}
function Xh(e, t) {
  return {
    text: Ee(e.text, t.text),
    imageUrl: e.imageUrl || t.imageUrl,
    videoUrl: e.videoUrl || t.videoUrl,
    videoPosterUrl: e.videoPosterUrl || t.videoPosterUrl,
    audioUrl: e.audioUrl || t.audioUrl,
    fileUrl: e.fileUrl || t.fileUrl
  };
}
function ms(e, t, n, o = /* @__PURE__ */ new Set(), s = 0) {
  if (s > 12 || t == null)
    return;
  if (typeof t == "string") {
    Fd(e, t, n);
    return;
  }
  if (Array.isArray(t)) {
    for (const u of t)
      if (ms(e, u, n, o, s + 1), ts(e))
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
  const r = t, i = Zh(e, r, n), c = Lt(t, "");
  c && c !== i && !_n(c) && (e.text ||= c);
  const a = fr(r.url, r.src, r.href);
  if (a && a !== i && Fd(e, a, n), e.imageUrl ||= fr(
    r.image,
    r.image_url,
    r.imageUrl,
    lt(r.images),
    lt(r.imageUrls)
  ), e.videoUrl ||= fr(
    r.video,
    r.video_url,
    r.videoUrl,
    lt(r.videos),
    lt(r.videoUrls)
  ), e.audioUrl ||= fr(
    r.audio,
    r.audio_url,
    r.audioUrl,
    lt(r.audios),
    lt(r.audioUrls)
  ), e.fileUrl ||= fr(
    r.file,
    r.file_url,
    r.fileUrl,
    lt(r.files),
    lt(r.fileUrls)
  ), !ts(e)) {
    for (const u of ["output", "result", "content", "body", "data", "rich"])
      if (r[u] && typeof r[u] == "object" && (ms(e, r[u], n, o, s + 1), ts(e)))
        return;
  }
  if (!e.text && !to(e) && !sw(r) && Ii(r))
    try {
      const u = JSON.stringify(t, null, 2);
      Nr(u) || (e.text = u);
    } catch {
      const u = String(t);
      Nr(u) || (e.text = u);
    }
}
function Zh(e, t, n) {
  const o = Dl(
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
  const s = fr(...ew(t, o));
  return s ? (o === "image" && (e.imageUrl ||= s), o === "video" && (e.videoUrl ||= s), o === "audio" && (e.audioUrl ||= s), o === "file" && (e.fileUrl ||= s), s) : "";
}
function Qh(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return "";
  const t = e;
  return Dl(
    t.kind,
    t.media_kind,
    t.mediaKind,
    t.media_type,
    t.mediaType,
    t.type,
    t.name
  );
}
function Dl(...e) {
  for (const t of e) {
    const n = Ci(String(t || ""));
    if (n)
      return n;
  }
  return "";
}
function Ci(e) {
  const t = e.trim().toLowerCase();
  return t === "image" || t === "images" || t === "picture" || t === "pictures" || t === "mediaimage" || t === "editor media image" || t === "editormediaimage" || t.includes("image") || t === "图片" || t === "图像" ? "image" : t === "video" || t === "videos" || t === "mediavideo" || t === "editor media video" || t === "editormediavideo" || t.includes("video") || t === "视频" ? "video" : t === "audio" || t === "audios" || t === "music" || t === "voice" || t === "mediaaudio" || t === "editor media audio" || t === "editormediaaudio" || t.includes("audio") || t === "音频" || t === "音乐" || t === "语音" ? "audio" : t === "file" || t === "files" || t === "attachment" || t === "attachments" || t === "mediafile" || t === "editorfile" || t === "editor media file" || t === "editormediafile" || t === "文件" || t === "附件" ? "file" : "";
}
function ew(e, t) {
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
    et(e, ["attrs", "src"]),
    et(e, ["attrs", "url"]),
    et(e, ["attrs", "href"])
  ];
  return t === "image" ? [
    e.image,
    e.image_url,
    e.imageUrl,
    lt(e.images),
    lt(e.imageUrls),
    ...n
  ] : t === "video" ? [
    e.video,
    e.video_url,
    e.videoUrl,
    lt(e.videos),
    lt(e.videoUrls),
    ...n
  ] : t === "audio" ? [
    e.audio,
    e.audio_url,
    e.audioUrl,
    lt(e.audios),
    lt(e.audioUrls),
    ...n
  ] : [
    e.file,
    e.file_url,
    e.fileUrl,
    lt(e.files),
    lt(e.fileUrls),
    ...n
  ];
}
function Fd(e, t, n) {
  const o = t.trim();
  if (!o || $t(o))
    return;
  if (hc(o)) {
    const c = Le(o);
    if (c !== o && (ms(e, c, n), ts(e)))
      return;
    const a = Lt(c, "");
    a && !_n(a) && (e.text ||= a);
    return;
  }
  const s = Ns(o);
  if (s) {
    e.text ||= s;
    return;
  }
  const r = ko(o);
  if (r && r !== o) {
    e.text ||= r;
    return;
  }
  const i = tw(o, n);
  if (i) {
    ow(e, i.kind, i.url), e.text ||= i.caption;
    return;
  }
  if (_n(o)) {
    const c = Ci(n);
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
function tw(e, t) {
  const n = Pl(e, t), o = e.match(
    /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/
  );
  if (o) {
    const u = Xi(o[2]);
    if (u)
      return {
        kind: "image",
        url: u,
        caption: Hs(e, o[0], o[1])
      };
  }
  const s = e.match(
    /!\[[^\]]*]\(\s*<?((?:https?:\/\/|data:|blob:)[^\s<>)]+)/i
  );
  if (s) {
    const u = Xi(s[1]);
    if (u)
      return {
        kind: "image",
        url: u,
        caption: Hs(e, s[0], "")
      };
  }
  const r = /\[([^\]]+)\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/g;
  let i;
  for (; i = r.exec(e); ) {
    const u = Xi(i[2]), l = Bd(u, n);
    if (l)
      return {
        kind: l,
        url: u,
        caption: Hs(e, i[0], i[1])
      };
  }
  const c = rw(e), a = Bd(c, n);
  return a ? {
    kind: a,
    url: c,
    caption: Hs(e, c, "")
  } : null;
}
function Pl(e, t) {
  return Ci(t) ? t : nw(e) ? "image" : t;
}
function nw(e) {
  const t = /(?:图片|图像|image|photo|picture).{0,40}(?:https?:\/\/|data:|blob:)/i;
  return /!\[[^\]]*]\(/.test(e) || t.test(e);
}
function ow(e, t, n) {
  t === "image" && (e.imageUrl ||= n), t === "video" && (e.videoUrl ||= n), t === "audio" && (e.audioUrl ||= n), t === "file" && (e.fileUrl ||= n);
}
function Bd(e, t) {
  if (!e || !_n(e))
    return "";
  const n = Ci(t);
  return n === "image" || /\.(png|jpe?g|gif|webp|avif|svg)(\?.*)?$/i.test(e) ? "image" : n === "video" || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(e) ? "video" : n === "audio" || /\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i.test(e) ? "audio" : n === "file" ? "file" : "";
}
function Hs(e, t, n) {
  const o = e.replace(t, "").replace(/\s+/g, " ").trim();
  return o && o !== e.trim() && !_n(o) ? o : String(n || "").trim();
}
function Xi(e) {
  const t = El(e);
  return _n(t) ? t : "";
}
function rw(e) {
  const t = e.match(/(?:https?:\/\/|data:|blob:)[^\s<>)]+/i);
  return t ? El(t[0]) : "";
}
function El(e) {
  return String(e || "").trim().replace(/^<|>$/g, "").replace(/[.,，。；;]+$/g, "");
}
function sw(e) {
  return !!(e.output || e.result || e.content || e.rich || e.agent_run_id || e.approval_id);
}
function to(e) {
  const t = String(e.text || "").trim();
  return !!(t && !Nr(t) || e.imageUrl || e.videoUrl || e.audioUrl || e.fileUrl);
}
function ts(e) {
  return !!(e.imageUrl || e.videoUrl || e.audioUrl || e.fileUrl);
}
function iw(...e) {
  for (const t of e) {
    if (typeof t == "string" && t.trim())
      return t.trim();
    if (He(t)) {
      const n = Ee(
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
        et(t, ["attrs", "src"]),
        et(t, ["attrs", "url"]),
        et(t, ["attrs", "href"])
      );
      if (n)
        return n;
    }
  }
  return "";
}
function fr(...e) {
  const t = iw(...e);
  return _n(t) ? t : "";
}
function lt(e) {
  return Array.isArray(e) ? e[0] : void 0;
}
function _n(e) {
  return /^(https?:\/\/|\/|data:|blob:)/i.test(e);
}
function Rn(e) {
  return aw(
    Lp(e.asset?.version?.content, e.resultOutput)
  );
}
function aw(...e) {
  let t;
  for (const n of e) {
    if (n == null)
      continue;
    t === void 0 && (t = n);
    const o = ys(Ws, n);
    if (o !== hs) return o;
    const s = Ol(n);
    if (s !== void 0)
      return _o(Ws, n, s);
    const r = Fl(n);
    if (r)
      return _o(Ws, n, {
        text: r
      });
    const i = li(n) || Ft(n);
    if (We(i) || wc(i))
      return _o(Ws, n, i);
  }
  if (t !== void 0)
    return li(t) || Ft(t);
}
function Ol(e) {
  const t = Le(e), n = Bo(t) ? t : jt(t);
  if (!n)
    return;
  const o = Kh(n).trim();
  if (!oo(o))
    return;
  const s = yu(o);
  if (s === o)
    return;
  const r = Ft(s);
  if (We(r) || wc(r))
    return r;
}
function Fl(e) {
  const t = Le(e), n = Bo(t) ? t : jt(t);
  return Vp(n);
}
function Ft(e) {
  const t = ys(Ad, e);
  return t !== hs ? t : _o(
    Ad,
    e,
    cw(e)
  );
}
function cw(e) {
  const t = Le(e), n = Cs(t);
  if (n !== t)
    return Ft(n);
  if (Al(t))
    return t;
  if (He(t) && yc(t)) {
    const r = wa(t);
    if (We(r))
      return r;
  }
  const o = Ni(t);
  if (o)
    return o.rich;
  if (Bo(t))
    return t;
  const s = jt(t);
  return s || gc(pi(t, /* @__PURE__ */ new Set()));
}
function pi(e, t) {
  if (!He(e) || t.has(e))
    return e;
  t.add(e);
  const n = e, o = zl(n);
  if (o !== void 0)
    return o;
  const s = dw(n, t);
  if (s !== void 0)
    return s;
  for (const r of uw) {
    const i = et(n, r);
    if (i === void 0 || i === e)
      continue;
    const c = pi(
      Le(i),
      t
    );
    if (va(c))
      return c;
  }
  if (Si(n))
    for (const r of ["output", "result", "data", "body"]) {
      if (n[r] === void 0 || n[r] === e)
        continue;
      const i = pi(
        Le(n[r]),
        t
      );
      if (va(i))
        return i;
    }
  return e;
}
function dw(e, t) {
  for (const [n, o] of Object.entries(e)) {
    if (!Bl(n) || !o || typeof o != "object")
      continue;
    const s = pi(Le(o), t);
    if (va(s))
      return s;
  }
}
function Bl(e) {
  return /^(node|step|task|power|agent)[_-]?\d+$/i.test(e);
}
const uw = [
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
function zl(e) {
  const t = pc(e);
  if (t)
    return t;
  if (String(e.result_mode || "").toLowerCase() === "inline" && e.content != null) {
    const n = Le(e.content);
    if (He(n)) {
      const o = zl(n);
      if (o !== void 0)
        return o;
    }
  }
}
function gc(e) {
  const t = Le(e);
  return He(t) && !t.type && Array.isArray(t.content) ? {
    type: "doc",
    content: t.content
  } : Array.isArray(t) ? {
    type: "doc",
    content: t
  } : t;
}
function Si(e) {
  return !!(e.agent_run_id || e.approval_id || e.node_run_id || e.request_id || e.approved !== void 0 || e.message !== void 0);
}
function va(e) {
  if (e == null)
    return !1;
  if (typeof e == "string") {
    const n = e.trim();
    return n.length > 0 && !oo(n) && !$t(n);
  }
  if (Array.isArray(e))
    return e.length > 0;
  if (!He(e) || jt(e) || Et(e))
    return !0;
  if (Si(e))
    return !1;
  const t = ko(e).trim();
  return !!(t && !Nr(t));
}
function et(e, t) {
  let n = e;
  for (const o of t) {
    if (!He(n) || !(o in n))
      return;
    n = n[o];
  }
  return n;
}
function Cs(e) {
  if (typeof e != "string")
    return e;
  const t = e.trim();
  for (const n of ["agent-result", "agent-output", "json"]) {
    const o = lw(t, n);
    if (o !== void 0)
      return o;
  }
  return e;
}
function lw(e, t) {
  const n = `\`\`\`${t}`, o = e.toLowerCase().indexOf(n);
  if (o < 0)
    return;
  let s = o + n.length;
  for (; s < e.length && /\s/.test(e[s] || ""); )
    s += 1;
  let r = s;
  for (; r < e.length; ) {
    const i = e.indexOf("```", r), c = i >= 0 ? e.slice(s, i) : e.slice(s), a = fw(c, t === "json");
    if (a)
      return a;
    if (i < 0)
      return;
    r = i + 3;
  }
}
function fw(e, t = !1) {
  const n = e.trim(), o = jp(n);
  for (const s of Kp([n, o])) {
    const r = Le(s);
    if (r !== s && (t ? pw(r) : yc(r)))
      return r;
  }
  return null;
}
function pw(e) {
  if (!He(e))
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
function yc(e) {
  if (!He(e))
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
  ].some((n) => We(e[n]));
}
function hc(e) {
  const t = String(e || "").trim();
  return t.startsWith("{") && t.endsWith("}") || t.startsWith("[") && t.endsWith("]");
}
function oo(e) {
  const t = String(e || "").trim();
  return !!(t && (hc(t) || t.startsWith("{") || t.startsWith("[") || t.includes('"agent_run_id"') || t.includes('"node_run_id"') || t.includes('"approval_id"')));
}
function Ul(e) {
  if (e == null)
    return "";
  if (typeof e == "string")
    return $t(e) ? "" : e;
  const t = ko(e).trim();
  if (t && $t(t))
    return "";
  try {
    const n = JSON.stringify(e);
    return Nr(n) ? "" : n;
  } catch {
    const n = String(e);
    return $t(n) ? "" : n;
  }
}
function wc(e) {
  const t = Ul(e).trim();
  return !!(t && !Nr(t));
}
function Nr(e) {
  const t = e.trim();
  return !t || t === "{}" || t === "[]" || t === "null" || $t(t);
}
await window.DeverFront?.ensureCompat?.(["@/context/theme-provider"]);
const ba = window.DeverFront?.sdk?.getCompatModule("@/context/theme-provider");
if (!ba || Object.keys(ba).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/context/theme-provider");
const mw = ba.useTheme;
function Fo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function mi(e) {
  return Fo(e) ? e : {};
}
function De(e, ...t) {
  let n = e;
  for (const o of t) {
    if (!Fo(n))
      return;
    n = n[o];
  }
  return n;
}
const gw = {}, Qs = [], yw = [], zd = [], hw = 800;
function ww(e) {
  const t = ne(/* @__PURE__ */ new Map()), n = ne(0), o = O(() => {
    n.current && (window.clearTimeout(n.current), n.current = 0);
    const r = t.current;
    t.current = /* @__PURE__ */ new Map(), r.size !== 0 && e((i) => Dh(i, r));
  }, [e]), s = O(
    (r, i) => {
      Ah(t.current, r, i), !n.current && (n.current = window.setTimeout(() => {
        n.current = 0, o();
      }, Vw));
    },
    [o]
  );
  return fe(
    () => () => {
      n.current && window.clearTimeout(n.current), t.current = /* @__PURE__ */ new Map();
    },
    []
  ), se(() => ({ enqueue: s, flush: o }), [s, o]);
}
function Ud(e, t) {
  let n = null;
  for (const o of t)
    Object.prototype.hasOwnProperty.call(e, o) && (n ||= { ...e }, delete n[o]);
  return n || e;
}
function Ll(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const o of t)
    if (n.add(o.id), o.type === "group")
      for (const s of Np(e, o.id))
        n.add(s.id);
  return n;
}
function vw(e) {
  return Object.values(e).some(Dt);
}
function bw(e) {
  return e instanceof Element && e.classList.contains("react-flow__pane");
}
function Nw(e, t, n) {
  return {
    left: Math.min(e.x, t.x) - n.left,
    top: Math.min(e.y, t.y) - n.top,
    width: Math.abs(t.x - e.x),
    height: Math.abs(t.y - e.y)
  };
}
function Iw(e, t, n) {
  const o = {
    left: Math.min(t.x, n.x),
    top: Math.min(t.y, n.y),
    right: Math.max(t.x, n.x),
    bottom: Math.max(t.y, n.y)
  };
  return e.filter((s) => {
    const r = Aa(s), i = s.x + r.width, c = s.y + r.height;
    return s.type === "group" ? o.left <= s.x && o.top <= s.y && o.right >= i && o.bottom >= c : o.left <= i && o.right >= s.x && o.top <= c && o.bottom >= s.y;
  }).map((s) => s.id);
}
function Cw(e, t) {
  return [.../* @__PURE__ */ new Set([...e, ...t])];
}
const Sw = {
  workSpace: Ka(Nb, pf)
}, vc = Xm(!1), _w = Ka(ff, pf), Rw = {
  animated: Nh
}, kw = {
  stroke: "var(--ws-green)",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeDasharray: "8 6"
}, xw = [18, 18], Tw = ["Control", "Meta"], Mw = {
  type: "animated",
  animated: !1
}, Aw = { padding: 0.32, maxZoom: 0.72 };
function xe(e) {
  const t = ne(e);
  return ds(() => {
    t.current = e;
  }, [e]), se(() => Zy(t), []);
}
function Qb({
  onInitialLoadComplete: e
}) {
  const t = Yf(), [n, o] = q(""), s = xg(), r = se(() => Ab(), []), i = se(() => Db(), []), c = se(() => new Oy(), []), [a, u] = q(null), [l, y] = q(i), v = ne(i), [C, N] = q(0), I = ne(0), [x, M] = q(null), P = ne(null), [A, V] = q([]), j = A[A.length - 1] || "", [Y, re] = q({}), F = ne(Y), [he, $] = q(!1), [X, L] = q([]), [G, de] = q(!1), pe = ne(0), [we, me] = q("create"), [ve, Oe] = q(
    () => Pb(r)
  ), [ae, Fe] = q(!1), [be, Bt] = q(
    () => Eb()
  ), { resolvedTheme: ct, setTheme: kn } = mw();
  Tg(s.site.appearance, ct);
  const [ge, Ye] = q(null), [ce, ht] = q(null), [Be, en] = q(null), [ro, so] = q(!0), Rt = ne(!0), [xn, Ce] = q({}), Uo = ne(xn);
  Uo.current = xn;
  const Tn = ne(/* @__PURE__ */ new Set()), Lo = ww(Ce), [$o, kt] = q({}), [wt, Kt] = q(null), [Je, xr] = q(null), [un, vt] = q(null), tn = wt?.id || "", rt = un?.id || "", pt = se(
    () => [tn, rt],
    [tn, rt]
  ), bt = O(
    (d) => {
      Kt(d), vt(d);
    },
    []
  ), [Mn, An] = q(null), [Ss, Xe] = q(!1), Vo = ne(/* @__PURE__ */ new Set()), [io, ln] = q(null), [xi, qt] = q(), [_s, ao] = q(), [co, Gt] = q(
    null
  ), [Tr, uo] = q(null), [fn, Wt] = q(!1), [Dn, Ht] = q(""), [pn, Pn] = q(null), [En, nn] = q(""), [_e, tt] = q([]), [Rs, $e] = q([]), [Mr, On] = q(!1), [Ar, lo] = q(""), [jo, Re] = q(!1), [mn, Ko] = q(1), [ue, fo] = q(!1), [nt, ks] = q(() => /* @__PURE__ */ new Set()), [zt, qo] = q(!1), [Nt, xt] = q(null), [Fn, mt] = q(!1), Ve = ne(null), Yt = ne(!1), Bn = ne(/* @__PURE__ */ new Set()), po = ne(/* @__PURE__ */ new Set()), Ut = ne(/* @__PURE__ */ new Set()), Ze = ne([]), mo = ne(/* @__PURE__ */ new Set()), Jt = ne(null), Xt = ne(new AbortController()), gn = ne(new AbortController()), yn = ne(Dy());
  ds(() => {
    const d = new AbortController();
    return gn.current = d, () => d.abort();
  }, [l]), fe(() => {
    Xt.current.signal.aborted && (Xt.current = new AbortController());
    const d = Xt.current, p = yn.current;
    return () => {
      d.abort(), p.clear();
    };
  }, []);
  const zn = ne([0]), Un = ne(null), Ln = ne(/* @__PURE__ */ new Map()), Dr = ne(
    /* @__PURE__ */ new Map()
  ), Pr = ne(/* @__PURE__ */ new Set()), [
    Go,
    Er
  ] = q(() => /* @__PURE__ */ new Set()), [
    go,
    $n
  ] = q({}), Wo = ne(/* @__PURE__ */ new Set()), dt = ne(null), {
    roles: Ho,
    powers: ze,
    powerCategories: xs,
    loaded: hn,
    load: wn
  } = Th({
    space: a,
    canvases: Y,
    cache: c,
    onError: o
  });
  fe(() => {
    $n({});
  }, [a?.project.id, a?.project.release_id, a?.release?.id]), fe(() => {
    F.current = Y;
  }, [Y]), fe(() => {
    I.current = C;
  }, [C]), fe(() => {
    v.current = l;
  }, [l]), fe(() => {
    Ze.current = _e;
  }, [_e]);
  const on = O(
    (d, p) => {
      if (d = d.trim(), !d)
        return;
      const g = Pr.current;
      if (g.has(d) === p)
        return;
      const b = new Set(g);
      p ? b.add(d) : b.delete(d), Pr.current = b, Er(b);
    },
    []
  ), It = O(
    (d) => {
      const p = Jl(d);
      if (!p)
        return;
      const g = String(p.request_id || "").trim();
      g && on(g, In(p));
      const b = Qi(
        Ze.current,
        [p]
      );
      Ze.current = b, tt(b);
    },
    [on]
  ), rn = O(
    (d) => {
      const p = String(d?.request_id || "").trim();
      p && on(p, !1);
    },
    [on]
  ), Or = O((d) => {
    o(d instanceof Error ? d.message : "保存画布失败");
  }, []), {
    markCanvasDirty: Vn,
    flushCanvasSave: Tt,
    flushPendingCanvasSaves: Fr,
    hasPendingCanvasSaves: jn,
    adoptCanvasSnapshot: st,
    forgetCanvasSnapshot: Ti,
    resetCanvasAutosave: Ts,
    canvasSaveStatus: Br
  } = Ay({
    projectId: r,
    enabled: !!a,
    canvases: Y,
    setCanvases: re,
    onError: Or
  }), Ct = xe(
    yf
  ), Yo = xe(
    vf
  );
  fe(() => {
    if (Ut.current.size === 0)
      return;
    const d = [...Ut.current];
    Ut.current.clear();
    for (const p of d)
      Vn(p);
  }, [Y, Vn]);
  const zr = O(async () => {
    if (!r) {
      nn("缺少作品 ID"), so(!1);
      return;
    }
    so(!0), nn("");
    try {
      const d = await Zf(
        r,
        v.current,
        I.current
      ), p = Bv(
        d.canvases || {},
        d.assets || []
      ), g = Number(d.initialCanvasId || 0) || Number(Object.values(p)[0]?.id || 0), b = Number(d.initialAssetCateId || 0) || Qf(d);
      u(d), F.current = p, re(p), Ts(p), v.current = g, y(g), I.current = b, N(b), dr(g), M(null), P.current = null, pe.current += 1, $(!1), L([]), de(!1), Bn.current = /* @__PURE__ */ new Set(), po.current = /* @__PURE__ */ new Set(), Ze.current = [], tt([]), Pr.current = /* @__PURE__ */ new Set(), Er(/* @__PURE__ */ new Set()), Jt.current = null, On(!1), $e([]), Ko(1), fo(!1), zn.current = [0], Ct(r, d, p, "recovery", {
        canvasId: g
      });
    } catch (d) {
      nn(d instanceof Error ? d.message : "加载创作空间失败");
    } finally {
      so(!1);
    }
  }, [Ct, r, Ts]);
  fe(() => {
    const d = (p) => {
      !jn() && Ut.current.size === 0 || (p.preventDefault(), p.returnValue = "");
    };
    return window.addEventListener("beforeunload", d), () => window.removeEventListener("beforeunload", d);
  }, [jn]);
  async function Ms(d) {
    if (Ue(I.current))
      try {
        for (const p of Ut.current)
          Vn(p);
        Ut.current.clear(), await Fr(), await d();
      } catch (p) {
        Or(p);
      } finally {
        Ke();
      }
  }
  const Ur = O((d) => {
    Gt(d);
  }, []);
  fe(() => {
    zr();
  }, [zr]), fe(() => {
    ro || !Rt.current || (Rt.current = !1, e());
  }, [ro, e]);
  const vn = a?.assetCates, As = se(() => a ? ep(a) : [], [a]), Ds = As.length > 1, H = se(
    () => a ? Ui(a, C) : null,
    [C, a]
  ), Mi = se(
    () => a && H ? tp(a, H.id) : [],
    [H, a]
  ), Lr = se(() => Ho.filter(np), [Ho]), $r = se(() => ze.filter(op), [ze]), W = se(() => {
    const d = a?.canvasList.find(
      (p) => p.id === l
    );
    return Y[String(l)] || Gc(
      d?.assetCateId || H?.id || 0,
      l,
      d?.name || "第一幕"
    );
  }, [l, H?.id, Y, a?.canvasList]), sn = se(
    () => (a?.canvasList || []).filter((d) => d.assetCateId === H?.id).sort((d, p) => d.sort - p.sort || d.id - p.id),
    [H?.id, a?.canvasList]
  ), Vr = O(
    async (d) => {
      const p = pe.current + 1;
      pe.current = p, de(!0);
      try {
        const g = await rp({
          projectId: r,
          assetCateId: d
        });
        pe.current === p && L(g);
      } catch (g) {
        pe.current === p && (L([]), o(
          g instanceof Error ? g.message : "加载已删除画布失败"
        ));
      } finally {
        pe.current === p && de(!1);
      }
    },
    [r]
  ), Ai = O(() => {
    H && ($(!0), L([]), Vr(H.id));
  }, [H, Vr]), ye = se(
    () => Ld(W, $o),
    [W, $o]
  ), yo = Je?.canvasId === W.id ? ye.nodes.find((d) => d.id === Je.storyNodeId) : void 0, Di = se(() => {
    const d = new Set(A);
    return ye.nodes.filter((p) => d.has(p.id));
  }, [ye.nodes, A]), Pi = O(
    async (d) => {
      const p = String(d), g = Xt.current.signal;
      g.throwIfAborted();
      const b = F.current[p], w = () => Ut.current.has(d) || jn(d);
      if (w())
        throw new Error("画布有未保存的修改，请保存后重新采用助手结果");
      const S = await Hr({
        projectId: r,
        canvasId: d
      });
      if (g.throwIfAborted(), w() || F.current[p] !== b)
        throw new Error("加载期间画布已修改，已保留本地草稿，请重新采用助手结果");
      const R = pr(
        ir(S.canvas, ze),
        S.assets
      );
      u(
        (E) => E && {
          ...E,
          assets: ar(E.assets, S.assets),
          canvasList: S.canvasList.length > 0 ? S.canvasList : E.canvasList
        }
      );
      const _ = {
        ...F.current,
        [p]: R
      };
      F.current = _, re(_), st(R);
    },
    [st, jn, ze, r]
  ), Ie = O((d) => {
    const p = du(d);
    Bt(p), Qd(
      uu,
      String(p)
    );
  }, []), Kn = O(
    (d) => {
      Oe(d), d || Fe(!1), Qd(
        `${cu}:${r}`,
        d ? "1" : "0"
      );
    },
    [r]
  ), ho = Ro, wo = ne([]), vo = se(() => {
    const d = fm(
      {
        nodes: ye.nodes,
        assets: a?.assets || [],
        canvasId: W.id,
        assetCateId: H?.id || 0,
        nodeOutput: Rn,
        nodePreview: zo,
        assetPreview: (p) => {
          const g = p.version?.content ?? p.name, b = no(
            g,
            String(p.kind || "")
          );
          return to(b) || (b.text = p.name), b;
        },
        nodeHasResult: Ot
      },
      wo.current
    );
    return wo.current = d, d;
  }, [W.id, H?.id, ye.nodes, a?.assets]), Jo = ne([]), it = se(() => {
    const d = pm(
      vo,
      Jo.current
    );
    return Jo.current = d, d;
  }, [vo]), Ps = Number(a?.release?.id || a?.project.release_id || 0);
  fe(() => {
    if (!ge?.connection || !H || !hn) return;
    const d = ge, p = ge.connection;
    if (d.canvasId !== ye.id) return;
    const g = p.handleType === "target";
    if (!ye.nodes.find((_) => _.id === p.nodeId)) return;
    const w = [
      ...$r.map((_) => dn("power", H, ye.nodes.length, d.position, { power: _ })),
      ...Lr.map((_) => dn("agent", H, ye.nodes.length, d.position, { role: _ })),
      ...Xp.filter((_) => g ? _.key === "start" : _.key === "save" || _.key === "display").map(
        (_) => dn("function", H, ye.nodes.length, d.position, { functionOption: _ })
      )
    ];
    let S = !1;
    async function R() {
      const _ = [];
      let E;
      for (let K = 0; K < w.length && !S; K += 6) {
        const te = await Promise.all(w.slice(K, K + 6).map(async (J) => {
          const Z = Gd(ye, p, J, it);
          let ie, le = wr(Z);
          if (le.kind === "form" && Z.target) {
            try {
              ie = (await dl(c, r, Ps, Z.target)).params;
            } catch (Ae) {
              return E ||= Xs(Ae, "部分能力的参数读取失败"), null;
            }
            le = wr({ ...Z, params: ie });
          }
          return le.kind === "invalid" || le.kind === "form" ? null : {
            node: J,
            params: ie,
            targetModelId: Z.target?.composerDraft?.selectedTargetId,
            description: le.kind === "direct" ? le.description : le.kind === "media" ? "接收媒体素材" : "接收文本"
          };
        }));
        for (const J of te) J && _.push(J);
      }
      S || ht({ menu: d, candidates: _, warning: E });
    }
    return R(), () => {
      S = !0;
    };
  }, [H, ye, it, c, Ps, $r, Lr, ge, hn, r]);
  const Xo = O(
    (d = "") => {
      rd(), Ht(d), Ve.current = W.nodes.find((p) => p.id === d) || (Ve.current?.id === d ? Ve.current : null), Ye(null), me("create"), Wt(!0);
    },
    [W.nodes]
  ), Mt = O(
    (d, p) => {
      if (!Number.isInteger(d) || d <= 0)
        return;
      const g = (S) => {
        const R = String(d), _ = S[R];
        if (!_) return S;
        const E = Fv(
          p(_),
          _.assetCateId
        );
        return Lv(_, E) ? S : (Ut.current.add(d), {
          ...S,
          [R]: E
        });
      }, b = F.current, w = g(b);
      F.current = w, re((S) => {
        const R = S === b ? w : g(S);
        return F.current = R, R;
      });
    },
    []
  ), St = O(
    (d) => {
      H && Mt(W.id, d);
    },
    [W.id, H, Mt]
  ), an = O(
    (d, p, g) => {
      const w = F.current[String(d)]?.nodes.find(
        (R) => R.id === p
      );
      if (Wc(w, g) || g.sizeMode === "auto" && (!w || !Fa(w)))
        return !1;
      const S = ay(
        wd(w, g),
        hn && !!vn
      );
      return S === "defer-materialize" && ($n((R) => ({
        ...R,
        [`${d}:${p}`]: { canvasId: d, nodeId: p }
      })), hn || wn()), v.current === d && kt(
        (R) => zw(R, p, g)
      ), Mt(d, (R) => {
        const _ = R.assetCateId, E = {
          ...R,
          nodes: R.nodes.map(
            (J) => J.id === p ? { ...J, ...g } : J
          )
        };
        if (!vn)
          return E;
        const K = {
          canvas: E,
          assetCate: Hc(vn, _),
          powers: ze
        };
        if (S === "materialize")
          return hd({
            ...K,
            sourceNodeId: p
          });
        if (S === "defer-materialize")
          return E;
        const te = Sh(
          E.nodes,
          p
        );
        return te.length ? Wi({
          ...K,
          sourceNodeIds: te,
          previousNodes: R.nodes
        }) : E;
      }), !0;
    },
    [
      vn,
      wn,
      hn,
      ze,
      Mt
    ]
  );
  fe(() => {
    if (!hn || !vn)
      return;
    const d = new Map(Object.entries(go));
    for (const p of Object.values(Y))
      for (const g of p.nodes)
        g.outputType === "setting" && wd(g, {}) && d.set(`${p.id}:${g.id}`, { canvasId: p.id, nodeId: g.id });
    if (d.size !== 0) {
      Object.keys(go).length > 0 && $n({});
      for (const { canvasId: p, nodeId: g } of d.values())
        Mt(
          p,
          (b) => hd({
            canvas: b,
            assetCate: Hc(vn, b.assetCateId),
            powers: ze,
            sourceNodeId: g
          })
        );
    }
  }, [
    Y,
    vn,
    go,
    hn,
    ze,
    Mt
  ]);
  const ot = O(
    (d, p) => {
      an(W.id, d, p) && v.current === W.id && bt(
        (g) => g?.id === d && !Wc(g, p) ? { ...g, ...p } : g
      );
    },
    [W.id, an, bt]
  ), jr = O(
    (d, p, g) => {
      if (!bv(p, g))
        return;
      const b = Number(g.version_id || 0), w = `${d}:${p.id}:${b}`;
      if (Bn.current.has(w))
        return;
      Bn.current.add(w);
      const S = p.title.trim(), R = F.current[String(d)];
      sp({
        projectId: r,
        nodeKey: p.id,
        versionId: b,
        prompt: vv(p, R)
      }).then((_) => {
        const E = _.title.trim();
        !E || E === S || _.versionId !== b || Mt(d, (K) => {
          const te = K.nodes.find(
            (J) => J.id === p.id
          );
          return !te || te.titleMode !== "auto" || te.title.trim() !== S || !su(te) ? K : {
            ...K,
            nodes: K.nodes.map(
              (J) => J.id === p.id ? { ...J, title: E } : J
            )
          };
        });
      }).catch(() => {
        Bn.current.delete(w);
      });
    },
    [r, Mt]
  ), qn = O(
    async (d) => {
      d.canvasId && Vn(d.canvasId);
    },
    [Vn]
  ), Es = O(
    (d, p, g) => {
      const b = {};
      St((w) => {
        const S = w.nodes.map(
          (R) => R.id === d ? {
            ...R,
            composerDraft: ip(p)
          } : R
        );
        return b.canvas = { ...w, nodes: S }, b.canvas;
      }), g?.save === "immediate" && b.canvas && Tt(b.canvas).catch(() => {
      });
    },
    [Tt, St]
  ), Os = O(
    (d) => {
      St((p) => {
        const g = p.edges.filter((b) => b.id !== d);
        return g.length === p.edges.length ? p : { ...p, edges: g };
      });
    },
    [St]
  ), Zo = xe(
    (d, p, g) => {
      if (Ba(d.power, d.kind, d.outputType) && !qm(
        is(d, d.resultOutput)?.document
      ))
        return;
      const b = !!(wt && wt.id !== d.id && Cr(
        wt.power,
        wt.kind,
        wt.outputType
      )), w = Uv(d);
      if (vt(null), w) {
        xm(), b || (Kt(null), qt(void 0), ao(void 0)), ln(w);
        return;
      }
      if (cs(), ln(null), b) {
        vt(d);
        return;
      }
      qt(p), ao(g), Kt(d);
    }
  ), Fs = (d) => {
    vt(null), !d && (ln(null), Kt(null), qt(void 0), ao(void 0));
  }, Ei = O((d) => {
    bt(
      (p) => p?.id === d.id && p !== d ? d : p
    );
  }, [bt]), Bs = xe(
    (d, p, g) => {
      const b = W.id, w = ye.nodes.find((te) => te.id === d), S = g ?? w?.asset, R = S?.version, _ = _t(R?.content), E = _ ?? (w && _t(ei(w)));
      if (w && E?.screenplay && !E.shots.length) {
        const te = b + ":" + d;
        if (Vo.current.has(te)) return;
        Vo.current.add(te), (async () => {
          v.current === b && await Ne(w);
        })().catch((J) => o(Xs(J, "剧本生成分镜失败"))).finally(() => Vo.current.delete(te));
        return;
      }
      const K = R?.updated_at || R?.created_at;
      if (!_ || !S?.id || !R?.id || R.id !== S.version_id || !K) {
        o("未读取到已保存的分镜版本，请刷新后再确认");
        return;
      }
      o(""), An({
        canvasId: b,
        nodeId: d,
        assetId: S.id,
        versionId: R.id,
        expectedUpdatedAt: K,
        document: _,
        onConfirmed: p
      });
    }
  ), Gn = Mn?.canvasId === W.id ? Mn : null;
  async function Oi(d) {
    if (Ss || !Gn)
      return !1;
    const { canvasId: p, nodeId: g, assetId: b, versionId: w, expectedUpdatedAt: S, onConfirmed: R } = Gn;
    Xe(!0);
    try {
      const _ = await yp({
        projectId: r,
        assetId: b,
        versionId: w,
        expectedUpdatedAt: S,
        productionPlan: d
      });
      return m(p, g, _), R?.(_), An((E) => E === Gn ? null : E), !0;
    } catch (_) {
      return o(Xs(_, "确认分镜失败")), !1;
    } finally {
      Xe(!1);
    }
  }
  const Qo = O(
    (d, p) => {
      kt((g) => {
        const b = W.nodes.find(
          (R) => R.id === d
        );
        if (!b)
          return g;
        const w = g[d] || {}, S = {
          ...b,
          ...w
        };
        return {
          ...g,
          [d]: {
            ...w,
            feedbackRequests: p(To(S))
          }
        };
      });
    },
    [W.nodes]
  ), bo = O((d) => {
    const p = new Set(d.filter(Boolean));
    if (p.size !== 0) {
      if (dt.current && p.has(dt.current.nodeId)) {
        const g = dt.current;
        dt.current = null, g.reject(new Error(vl));
      }
      xt(
        (g) => g && p.has(g.node.id) ? null : g
      ), kt((g) => {
        const b = { ...g };
        let w = !1;
        for (const S of p) {
          const R = b[S] || {};
          b[S] = {
            ...R,
            feedbackRequests: []
          }, w = !0;
        }
        return w ? b : g;
      });
    }
  }, []), Qe = O((d) => {
    !d || !d.id || u((p) => p && {
      ...p,
      assets: ar(p.assets, [d])
    });
  }, []), Kr = O(
    (d, p) => {
      const g = ua(
        p,
        d.asset
      );
      Qe(g);
      const b = mr(d, g);
      d.id.startsWith("asset-detail-") || ot(d.id, b), bt(
        (w) => w?.id === d.id ? { ...w, ...b } : w
      );
    },
    [ot, Qe, bt]
  ), m = O(
    (d, p, g) => {
      const b = F.current[String(d)]?.nodes.find((w) => w.id === p);
      b && (v.current === d ? Kr(b, g) : (Qe(g), an(d, p, mr(b, g))));
    },
    [Kr, an, Qe]
  ), h = O(
    (d) => {
      if (!io)
        return;
      const p = W.nodes.find(
        (w) => w.id === io.nodeId
      );
      if (!p)
        return;
      const g = Qr(d), b = mr(
        p,
        g
      );
      Qe(g), ot(p.id, b);
    },
    [
      W.nodes,
      io,
      ot,
      Qe
    ]
  ), k = O(
    ({ node: d, prompt: p }) => {
      const g = bc(d, p), b = Na(
        To(d),
        g
      );
      return Qo(
        d.id,
        (w) => Na(w, g)
      ), mt(!1), new Promise((w, S) => {
        dt.current = {
          nodeId: d.id,
          recordId: g.id,
          resolve: w,
          reject: S
        }, xt({
          node: { ...d, feedbackRequests: b },
          recordId: g.id,
          prompt: p
        });
      });
    },
    [Qo]
  ), B = O(
    async (d) => {
      const p = dt.current;
      if (!(!p || Fn)) {
        mt(!0);
        try {
          await p.submit?.(d), Qo(
            p.nodeId,
            (g) => uh(g, p.recordId, d)
          ), dt.current = null, xt(null), p.resolve(d);
        } catch (g) {
          o(g instanceof Error ? g.message : "提交反馈失败");
        } finally {
          mt(!1);
        }
      }
    },
    [Qo, Fn]
  ), D = O(() => {
    xt(null);
  }, []), z = O(
    (d, p) => {
      if (dt.current?.nodeId === d.id && dt.current.recordId === p.id && p.status === "pending") {
        xt({
          node: d,
          recordId: p.id,
          prompt: p.prompt
        });
        return;
      }
      if (p.status === "pending") {
        const g = wv(
          Ze.current,
          d,
          p
        );
        if (g) {
          mt(!1), dt.current = {
            nodeId: d.id,
            recordId: p.id,
            resolve: () => {
            },
            reject: () => {
            },
            submit: async (b) => {
              await Zl(
                r,
                g.run,
                g.pending,
                g.prompt,
                b
              ), window.setTimeout(() => Un.current?.(), 0);
            }
          }, xt({
            node: d,
            recordId: p.id,
            prompt: g.prompt
          });
          return;
        }
      }
      xt({
        node: d,
        recordId: p.id,
        prompt: {
          ...p.prompt,
          values: p.values || p.prompt.values || {}
        }
      });
    },
    [r]
  ), Q = O(
    (d) => {
      const p = AbortSignal.any([
        Xt.current.signal,
        gn.current.signal
      ]), g = (w) => {
        Ce((S) => p.aborted || v.current !== d ? S : typeof w == "function" ? w(S) : w);
      }, b = {
        enqueue: (w, S) => Lo.enqueue(
          w,
          (R) => !p.aborted && v.current === d ? S(R) : R
        ),
        flush: Lo.flush
      };
      return {
        setRunningNode: g,
        getRunningNode: (w) => !p.aborted && v.current === d ? Uo.current[w] : void 0,
        runningNodeBatcher: b,
        consumerSignal: p,
        subscribeRun: (w, S) => {
          const R = yn.current.subscribe(
            r,
            d,
            w,
            S
          ), _ = Ze.current.find(
            (E) => E.canvas_id === d && E.request_id === w && Cn(E.status)
          );
          return _ && S(_), R;
        }
      };
    },
    [r, Lo]
  ), ee = O(
    ({
      assetCate: d,
      startNode: p,
      canvas: g,
      nodes: b = g.nodes,
      ...w
    }) => {
      if (!a)
        throw new Error("创作空间尚未加载");
      const S = g.id;
      return {
        projectId: r,
        canvasId: S,
        assetCate: d,
        space: a,
        startNode: p,
        onCanvasRunChange: It,
        appliedResultKeys: po.current,
        ownsNodeResult: (R, _) => ea(
          Ze.current,
          S,
          R,
          _
        ),
        ...w,
        nodes: b,
        edges: g.edges,
        viewport: g.viewport,
        canvasUpdatedAt: g.updatedAt,
        flushCanvasSave: Tt,
        onNodeResult: ot,
        onAssetCreated: Qe,
        ...Q(S),
        requestFlowFeedback: k,
        requestNodeTitle: (R, _) => jr(g.id, R, _)
      };
    },
    [
      r,
      It,
      Tt,
      jr,
      k,
      Q,
      a,
      ot,
      Qe
    ]
  ), T = O(
    async (d) => {
      if (!a || d?.consumerSignal?.aborted)
        return;
      const p = d?.canvasRun, g = p?.execution_scope === "storyboard_short_film" ? p.node_results?.find((b) => b.function_key === "produce_short_film")?.child_run_id : void 0;
      await Ct(
        r,
        a,
        F.current,
        "recovery",
        {
          canvasId: d?.canvasId || v.current,
          runIds: [Number(p?.run_id || 0), ...g ? [g] : []]
        }
      );
    },
    [Ct, r, a]
  ), oe = O(
    async (d) => {
      if (!a || !H)
        return;
      let p = null;
      try {
        bo(
          $y(
            d.id,
            ye.nodes,
            ye.edges
          )
        ), p = ee({
          assetCate: H,
          startNode: d,
          canvas: {
            ...W,
            nodes: ye.nodes,
            edges: ye.edges,
            viewport: W.viewport
          }
        }), await Zi(p), await qn(p);
      } catch (g) {
        if (p?.consumerSignal?.aborted || ch(g) || ji(g))
          return;
        const b = g instanceof Error ? g.message : "开始节点执行失败", w = p;
        if (w && !at(
          w,
          w.canvasRun,
          d.id
        ))
          return;
        w?.setRunningNode?.(
          (S) => at(
            w,
            w.canvasRun,
            d.id
          ) ? {
            ...S,
            [d.id]: {
              nodeId: d.id,
              title: d.title,
              startedAt: Date.now(),
              progress: 92,
              status: "error"
            }
          } : S
        ), o(b), w && os(w, [d.id], 1400);
      } finally {
        rn(p?.canvasRun), await T(p);
      }
    },
    [
      H,
      W,
      ye.edges,
      ye.nodes,
      bo,
      ee,
      qn,
      T,
      rn,
      a
    ]
  ), ke = O(
    async (d) => {
      if (!a || !H)
        return;
      const p = F.current[String(W.id)] || W, g = p.nodes.find(
        (K) => K.id === d
      );
      if (!g) {
        o("分镜脚本节点不存在");
        return;
      }
      const b = (K) => Ot(K) && !lr(K, p.nodes), w = Cl(
        p.nodes,
        b
      ).find((K) => K.sourceNodeId === d);
      if (!w) {
        o("当前分镜脚本尚未生成制作组");
        return;
      }
      const S = Sl(
        w,
        p.nodes,
        p.edges,
        b
      );
      if (S.blockedReason) {
        o(S.blockedReason);
        return;
      }
      const R = dc(d), _ = ee({
        assetCate: H,
        startNode: g,
        executionScope: "storyboard_frame",
        patchStartNodeResult: !1,
        onCanvasRunChange: It,
        canvas: p
      });
      bo(S.pendingNodeIds), _.setRunningNode?.((K) => ({
        ...K,
        [R]: {
          nodeId: R,
          title: `${g.title || "分镜脚本"}制作区`,
          startedAt: Date.now(),
          progress: 0,
          status: "running"
        }
      }));
      let E = 650;
      try {
        await Zi(_);
      } catch (K) {
        if (_.consumerSignal?.aborted || ji(K))
          E = 0;
        else if (at(_, _.canvasRun, R)) {
          E = 1400;
          const te = K instanceof Error ? K.message : "制作区执行失败";
          _.setRunningNode?.(
            (J) => at(_, _.canvasRun, R) ? {
              ...J,
              [R]: {
                ...J[R] || {
                  nodeId: R,
                  title: `${g.title || "分镜脚本"}制作区`,
                  startedAt: Date.now(),
                  progress: 0
                },
                status: "error"
              }
            } : J
          ), o(te);
        }
      } finally {
        rn(_.canvasRun), (_.canvasRun?.node_results || []).some(
          (te) => te.node_key && Sr(te) === "success"
        ) && !_.consumerSignal?.aborted && (St(
          (te) => Wi({
            canvas: te,
            sourceNodeIds: [d],
            assetCate: H,
            powers: ze
          })
        ), await qn(_)), _.consumerSignal?.aborted || os(_, [R], E), await T(_);
      }
    },
    [
      W,
      H,
      bo,
      ee,
      qn,
      ze,
      T,
      rn,
      It,
      a,
      St
    ]
  ), Ne = O(
    async (d, p) => {
      if (!a || !H)
        return;
      const g = F.current[String(W.id)] || W, b = g.nodes.find((Z) => Z.id === d.id) || d, w = Lw({
        ...b,
        composerDraft: {
          ...b.composerDraft || {},
          ...d.composerDraft || {}
        }
      });
      if (ap(w)) {
        const Z = is(
          w,
          w.resultOutput
        );
        if (!Z) throw new Error("请等待作品加载完成后再发送");
        if (iu(Z.document)) {
          Zo(w);
          return;
        }
        if (we !== "create") throw new Error("当前作品只读，无法重新生成");
        const ie = `${g.id}:${w.id}`;
        if (Z.document.status === "running" || Dt(Uo.current[w.id]) || Tn.current.has(ie))
          throw new Error("当前灵感正在生成，请等待完成后再发送");
        Tn.current.add(ie);
        try {
          const le = await mm({
            project_id: r,
            canvas_id: g.id,
            work_asset_id: Z.work_asset_id,
            expected_work_version_id: Z.work_version_id,
            expected_work_revision: Z.work_revision,
            action: "generate_inspirations",
            instruction: w.composerDraft?.prompt || ""
          });
          an(g.id, w.id, {
            resultOutput: { writing: le },
            runError: ""
          });
        } finally {
          Tn.current.delete(ie);
        }
        return;
      }
      const S = zy(
        w.id,
        p?.targetNodeIds
      ), R = Ly(
        g.nodes.map(
          (Z) => Z.id === w.id ? w : Z
        ),
        S
      ), _ = new Map(
        R.map((Z) => [Z.id, Z])
      ), E = S.map((Z) => _.get(Z)).filter((Z) => !!Z), K = (Z) => {
        let ie = Z;
        for (const le of S)
          !ie[le] || !at(J, J.canvasRun, le) || (ie === Z && (ie = { ...Z }), delete ie[le]);
        return ie;
      }, te = nf(
        d.id,
        R,
        g.edges
      ), J = ee({
        assetCate: H,
        startNode: w,
        singleNode: !0,
        targetNodeIds: p?.targetNodeIds,
        onCanvasRunChange: It,
        canvas: g,
        nodes: R,
        runInput: {
          _manual_input_context: te || void 0,
          _agent_turn_input: p?.agentInput,
          _storyboard_action: p?.storyboardAction,
          manual_node_id: d.id
        }
      });
      for (const Z of E)
        ot(Z.id, { runError: "" });
      J.setRunningNode?.((Z) => {
        const ie = { ...Z };
        for (const le of E) {
          const Ae = Z[le.id];
          ie[le.id] = {
            ...Ae || {},
            ...ja(Ae),
            nodeId: le.id,
            title: le.title,
            startedAt: Ae?.startedAt || Date.now(),
            progress: Math.max(Ae?.progress || 0, 8),
            status: "running",
            ...le.id === w.id && p?.agentInput ? { agent: Km() } : {}
          };
        }
        return ie;
      });
      try {
        await Zi(J), await qn(J);
      } catch (Z) {
        if (J.consumerSignal?.aborted || !at(J, J.canvasRun, w.id))
          return;
        if (ji(Z)) {
          ot(w.id, { runError: "" }), J.setRunningNode?.(K);
          return;
        }
        throw ot(w.id, {
          runError: Z instanceof Error ? Z.message : "节点运行失败"
        }), J.setRunningNode?.(
          (ie) => at(J, J.canvasRun, w.id) ? {
            ...ie,
            [w.id]: {
              ...ie[w.id] || {
                nodeId: w.id,
                title: w.title,
                startedAt: Date.now()
              },
              progress: 92,
              status: "error"
            }
          } : ie
        ), os(J, S, 1400), Z;
      } finally {
        rn(J.canvasRun), await T(J);
      }
    },
    [
      H,
      W,
      ee,
      qn,
      r,
      T,
      rn,
      It,
      a,
      Zo,
      an,
      ot,
      we
    ]
  ), Se = xe(async (d, p, g) => {
    if (!a || !H || we !== "create")
      throw new Error("当前故事只读，无法生成");
    const b = `${d}:${p}`;
    if (Wo.current.has(b))
      throw new Error("此故事的生成任务已提交，请等待完成");
    Wo.current.add(b);
    try {
      const w = await c.loadCatalog(
        r,
        Number(a.release?.id || a.project.release_id || 0),
        () => ru(r)
      );
      if (v.current !== d)
        throw new Error("画布已切换，请在原故事所在画布继续");
      const S = {
        canvas: F.current[String(d)],
        storyNodeId: p,
        assetCate: H,
        powers: w.powers,
        updateCanvas: (R) => Mt(d, () => R),
        runNode: async (R) => {
          if (v.current !== d)
            throw new Error("画布已切换；已生成内容保留，其余章节可稍后继续");
          await Ne(R);
        },
        openNode: Zo,
        isRunning: (R) => Dt(Uo.current[R])
      };
      g.kind === "setting" ? await xy({ ...S, ...g.choice }) : await Ty({ ...S, settingId: g.settingId, unitIds: g.unitIds });
    } finally {
      Wo.current.delete(b);
    }
  }), je = xe(async (d) => {
    xr({ canvasId: W.id, storyNodeId: d, kind: "setting" });
  }), gt = xe(async (d, p) => {
    xr({ canvasId: W.id, storyNodeId: d, kind: "storyboard", chapterIds: p });
  }), Wn = O(
    async (d) => {
      if (!H)
        throw new Error("当前分类不存在");
      const p = Q(W.id);
      let g;
      const b = (S) => {
        const R = g;
        g = {
          nodeId: d.id,
          title: d.title,
          startedAt: R?.startedAt || Date.now(),
          progress: S === "success" ? 100 : S === "error" ? 92 : 0,
          status: S
        };
        const _ = g;
        p.setRunningNode(
          (E) => R && E[d.id] !== R ? E : { ...E, [d.id]: _ }
        ), (S === "success" || S === "error") && window.setTimeout(
          () => p.setRunningNode(
            (E) => E[d.id] === _ ? xu(E, d.id) : E
          ),
          S === "success" ? 650 : 1200
        );
      }, w = !Ri(d);
      w && b("running");
      try {
        const S = await ub({
          node: d,
          projectId: r,
          canvasId: W.id,
          assetCate: H,
          inputContext: d.inputContext || null,
          onNodeResult: ot,
          onAssetCreated: Qe,
          onRunStartNode: oe,
          onOpenImportPicker: Xo
        });
        return w && b("success"), S;
      } catch (S) {
        throw w && b("error"), S;
      }
    },
    [
      W.id,
      H,
      Q,
      Xo,
      r,
      oe,
      ot,
      Qe
    ]
  );
  fe(() => {
    a && Yo(_e, W, a);
  }, [W, Yo, _e, a]);
  function Ue(d) {
    return P.current != null ? !1 : (P.current = d, M(d), !0);
  }
  function Ke() {
    P.current = null, M(null);
  }
  async function Zt() {
    const d = F.current[String(v.current)] || W;
    if (!d.id)
      return !0;
    try {
      return await Tt(d), !0;
    } catch {
      return !1;
    }
  }
  function Hn() {
    V([]), kt({}), Ce({}), uo(null), Ye(null), en(null), Kt(null), vt(null), An(null), ln(null), qt(void 0), Wt(!1), Ht(""), Ve.current = null, Pn(null), Re(!1), Jt.current = null, zn.current = [0], $e([]), Ko(1), fo(!1), On(!1), lo("");
  }
  async function er(d) {
    if (d === v.current) return !0;
    if (P.current != null)
      return !1;
    const p = a?.canvasList.find((g) => g.id === d);
    if (!p)
      return o("目标画布不存在"), !1;
    if (!Ue(p.assetCateId)) return !1;
    try {
      if (!await Zt()) return !1;
      const g = String(d);
      if (!Object.prototype.hasOwnProperty.call(F.current, g))
        try {
          const w = await Hr({
            projectId: r,
            canvasId: d
          }), S = pr(
            ir(w.canvas, ze),
            w.assets
          );
          u(
            (_) => _ && {
              ..._,
              assets: ar(_.assets, w.assets),
              canvasList: w.canvasList.length > 0 ? w.canvasList : _.canvasList
            }
          );
          const R = {
            ...F.current,
            [g]: S
          };
          F.current = R, re(R), st(S);
        } catch (w) {
          return o(w instanceof Error ? w.message : "加载画布失败"), !1;
        }
      if (v.current = d, y(d), I.current = p.assetCateId, N(p.assetCateId), dr(d), Hn(), !a)
        return !0;
      const b = F.current[g] || Gc(p.assetCateId, d, p.name);
      return Yo(_e, b, a), Ct(
        r,
        a,
        F.current,
        "recovery",
        { canvasId: d }
      ), !0;
    } finally {
      Ke();
    }
  }
  async function tr(d) {
    const p = (a?.canvasList || []).filter((g) => g.assetCateId === d).sort((g, b) => g.sort - b.sort || g.id - b.id)[0];
    if (p) return er(p.id);
    if (!a || P.current != null || !Ue(d)) return !1;
    try {
      if (!await Zt()) return !1;
      const g = await Hr({
        projectId: r,
        canvasId: 0,
        assetCateId: d
      }), b = pr(
        ir(g.canvas, ze),
        g.assets
      ), w = b.id, S = {
        ...F.current,
        [String(w)]: b
      };
      return F.current = S, re(S), st(b), u(
        (R) => R && {
          ...R,
          assets: ar(R.assets, g.assets),
          canvasList: g.canvasList.length > 0 ? g.canvasList : R.canvasList
        }
      ), v.current = w, y(w), I.current = d, N(d), dr(w), Hn(), Ct(r, a, S, "recovery", {
        canvasId: w
      }), !0;
    } catch (g) {
      return o(
        g instanceof Error ? g.message : "加载输出类型失败"
      ), !1;
    } finally {
      Ke();
    }
  }
  async function nr(d) {
    if (H) {
      if (!Ue(H.id))
        throw new Error("正在切换画布，请稍后重试");
      try {
        if (!await Zt())
          throw new Error("当前画布保存失败，未创建新画布");
        const p = await gp({
          projectId: r,
          assetCateId: H.id,
          name: d
        }), g = p.canvas;
        if (!g?.id) throw new Error("新画布数据为空");
        const b = ir(g, ze), w = {
          ...F.current,
          [String(g.id)]: b
        };
        F.current = w, re(w), st(b), u(
          (S) => S && {
            ...S,
            canvasList: p.canvasList,
            initialCanvasId: g.id,
            initialAssetCateId: g.assetCateId
          }
        ), v.current = g.id, y(g.id), I.current = g.assetCateId, N(g.assetCateId), dr(g.id), Hn(), rr();
      } catch (p) {
        throw o(p instanceof Error ? p.message : "创建画布失败"), p;
      } finally {
        Ke();
      }
    }
  }
  async function zs(d, p) {
    try {
      const g = await mp({ projectId: r, canvasId: d, name: p });
      u(
        (b) => b && { ...b, canvasList: g.canvasList }
      ), re((b) => {
        const w = b[String(d)];
        if (!w) return b;
        const S = {
          ...b,
          [String(d)]: { ...w, name: p }
        };
        return F.current = S, S;
      }), rr();
    } catch (g) {
      throw o(g instanceof Error ? g.message : "重命名画布失败"), g;
    }
  }
  async function or(d) {
    if (H)
      try {
        const p = await pp({
          projectId: r,
          assetCateId: H.id,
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
  async function Us(d) {
    if (!Ue(I.current))
      throw new Error("正在切换画布，请稍后重试");
    try {
      const p = d === v.current, g = F.current[String(d)];
      g && await Tt(g);
      const b = await fp({ projectId: r, canvasId: d });
      if (Ti(d), u(
        (w) => w && { ...w, canvasList: b.canvasList }
      ), F.current[String(d)]) {
        const w = { ...F.current };
        delete w[String(d)], F.current = w, re(w);
      }
      if (p && b.activeCanvasId) {
        const w = b.canvasList.find(
          (R) => R.id === b.activeCanvasId
        );
        let S = F.current[String(b.activeCanvasId)];
        if (!S) {
          const R = await Hr({
            projectId: r,
            canvasId: b.activeCanvasId
          });
          S = pr(
            ir(R.canvas, ze),
            R.assets
          );
          const _ = {
            ...F.current,
            [String(S.id)]: S
          };
          F.current = _, re(_), u(
            (E) => E && {
              ...E,
              assets: ar(E.assets, R.assets),
              canvasList: b.canvasList
            }
          );
        }
        st(S), v.current = S.id, y(S.id), I.current = w?.assetCateId || S.assetCateId, N(w?.assetCateId || S.assetCateId), dr(S.id), Hn(), a && Ct(
          r,
          a,
          F.current,
          "recovery",
          { canvasId: S.id }
        );
      }
      Vr(I.current), rr();
    } catch (p) {
      throw o(p instanceof Error ? p.message : "删除画布失败"), p;
    } finally {
      Ke();
    }
  }
  async function Ls(d) {
    if (!Ue(I.current))
      throw new Error("正在切换画布，请稍后重试");
    try {
      if (!await Zt())
        throw new Error("当前画布保存失败，未恢复画布");
      const p = await lp({ projectId: r, canvasId: d });
      if (!p.canvas?.id)
        throw new Error("恢复后的画布数据为空");
      let g = p.canvas, b = [], w = p.canvasList, S = "";
      try {
        const E = await Hr({
          projectId: r,
          canvasId: p.canvas.id
        });
        g = E.canvas, b = E.assets, E.canvasList.length > 0 && (w = E.canvasList);
      } catch (E) {
        S = E instanceof Error ? `画布已恢复，但资产加载失败：${E.message}` : "画布已恢复，但资产加载失败，请刷新页面";
      }
      const R = pr(
        ir(g, ze),
        b
      ), _ = {
        ...F.current,
        [String(R.id)]: R
      };
      F.current = _, re(_), st(R), u(
        (E) => E && {
          ...E,
          assets: ar(E.assets, b),
          canvasList: w,
          initialCanvasId: R.id,
          initialAssetCateId: R.assetCateId
        }
      ), v.current = R.id, y(R.id), I.current = R.assetCateId, N(R.assetCateId), dr(R.id), L(
        (E) => E.filter((K) => K.id !== R.id)
      ), $(!1), Hn(), rr(), a && Ct(r, a, _, "recovery", {
        canvasId: R.id
      }), S && o(S);
    } catch (p) {
      throw o(p instanceof Error ? p.message : "恢复画布失败"), p;
    } finally {
      Ke();
    }
  }
  function rr() {
    const d = Number(a?.project.team_id || 0);
    Ug(d > 0 ? { teamID: d } : void 0);
  }
  function $s(d) {
    uo((p) => ({
      nodeId: d,
      nonce: (p?.nonce || 0) + 1
    }));
  }
  const gf = O((d) => {
    uo((p) => !p || p.nodeId !== d.nodeId || p.nonce !== d.nonce ? p : null);
  }, []);
  async function yf(d, p, g, b, w = {}) {
    const S = Xt.current?.signal, R = JSON.stringify([
      d,
      w.canvasId || 0,
      b,
      b === "active" ? [] : [...new Set(w.runIds || [])].sort((E, K) => E - K)
    ]), _ = mo.current;
    if (!(S?.aborted || _.has(R))) {
      _.add(R);
      try {
        const E = w.canvasId ? g[String(w.canvasId)] : void 0, K = E ? Ze.current.filter(
          (ut) => Ys(ut, E)
        ) : Ze.current, te = b === "active" ? sv(K) : [], J = [...new Set(
          (w.runIds?.length ? w.runIds : [
            ...te,
            ...K.filter((ut) => ut.detailsPending)
          ].map((ut) => Number(ut.run_id || 0))).filter((ut) => ut > 0)
        )];
        if (b === "active" && J.length === 0) return;
        const Z = {
          projectId: d,
          scope: b,
          canvasId: w.canvasId,
          runIds: J,
          summaryOnly: !0
        };
        let ie;
        if (b === "recovery" && J.length === 0) {
          const ut = await Xc({ ...Z, limit: 50 }), Hf = await $i(
            { ...Z, scope: "active" },
            S
          );
          ie = Qi(
            Xr(ut.items),
            Xr(Hf)
          );
        } else
          ie = Xr(
            await $i(Z, S)
          );
        const le = dv(
          ie,
          K,
          b === "recovery" ? g : void 0
        );
        if (le.length === 0 || S?.aborted) return;
        const Ae = new Set(le);
        Fi(
          d,
          ie.filter((ut) => Ae.has(Number(ut.run_id || 0))).map((ut) => ({ ...ut, detailsPending: !0 })),
          g,
          p
        );
        const Wr = Xr(
          await $i(
            { ...Z, runIds: le, summaryOnly: !1 },
            S
          )
        );
        if (S?.aborted) return;
        Fi(
          d,
          Wr,
          g,
          p
        );
      } catch {
      } finally {
        _.delete(R);
      }
    }
  }
  function Fi(d, p, g, b) {
    const w = Qi(
      Ze.current,
      p
    );
    Ze.current = w, tt(w);
    const S = new Map(w.map((_) => [yt(_), _])), R = p.map((_) => S.get(yt(_))).filter((_) => !!_);
    for (const _ of Object.values(g))
      Yo(R, _, b);
    for (const _ of R) {
      const E = Ln.current.get(
        `${d}:${String(_.request_id || "")}`
      );
      if (E) {
        for (const K of rs(_))
          E.finishedNodeIds.add(K);
        Cn(_.status) && E.controller.abort();
      }
      yn.current.publish(d, _);
    }
  }
  async function qr(d, p = 0) {
    const g = v.current, b = Xt.current?.signal;
    if (Jt.current || b?.aborted) return;
    const w = {}, S = () => !b?.aborted && v.current === g && Jt.current === w, R = zn.current[p] || 0;
    Jt.current = w, On(!0), lo("");
    try {
      const _ = await Xc({
        projectId: d,
        canvasId: g,
        scope: "history",
        beforeId: R,
        limit: 20
      });
      if (!S()) return;
      $e(
        Xr(_.items)
      ), Ko(p + 1), fo(_.hasMore);
      const E = zn.current.slice(0, p + 1);
      _.hasMore && _.beforeId > 0 && (E[p + 1] = _.beforeId), zn.current = E;
    } catch (_) {
      if (!S()) return;
      lo(
        _ instanceof Error ? _.message : "读取画布运行记录失败"
      );
    } finally {
      S() && (Jt.current = null, On(!1));
    }
  }
  const Bi = se(
    () => Yl(
      _e.filter(
        (d) => Ys(d, W)
      )
    ),
    [W, _e]
  ), Mc = Bi.length > 0, Ac = Mc || _e.some(
    (d) => d.detailsPending && Ys(d, W)
  ), hf = Mc || vw(xn);
  async function Dc(d) {
    const p = !d, g = v.current, b = F.current[String(g)], w = Q(g).consumerSignal, S = () => !w.aborted && v.current === g;
    if (p && (zt || nt.size > 0) || !p && d?.some(
      (_) => nt.has(yt(_))
    ))
      return;
    let R = [];
    p && qo(!0);
    try {
      let _ = d || [], E = 0, K = _.length;
      if (p) {
        const Z = await Cp(r, g);
        _ = Z.items.map(Eo), E = Z.failedCount, K = Z.count;
      } else
        _ = iv(_);
      if (K === 0)
        return;
      p || (R = _.map(yt), ks((ie) => {
        const le = new Set(ie);
        for (const Ae of R)
          le.add(Ae);
        return le;
      }), _ = (await Promise.allSettled(
        _.map(
          (ie) => Sp({
            projectId: r,
            runId: Number(ie.run_id || 0),
            requestId: String(ie.request_id || "")
          })
        )
      )).flatMap((ie, le) => {
        if (ie.status === "rejected")
          return E += 1, [];
        const Ae = Eo(ie.value);
        return [
          {
            ..._[le],
            status: Ae.status,
            error: Ae.error
          }
        ];
      }));
      const te = av(_), J = _.filter((Z) => Z.status === "canceled");
      if (te.size > 0) {
        const Z = (/* @__PURE__ */ new Date()).toISOString(), ie = (Ae) => Ae.map((Wr) => {
          const ut = cv(te, Wr);
          return ut ? { ...Wr, status: ut, updated_at: Z } : Wr;
        }), le = ie(Ze.current);
        Ze.current = le, tt(le), S() && $e(ie);
      }
      if (b && a)
        for (const Z of J)
          Ec(
            { ...Z, canvas_id: g },
            b,
            a,
            []
          );
      E > 0 && S() && o(
        E === K ? "停止运行失败，请稍后重试" : `${E} 个运行停止失败，请稍后重试`
      ), jo && S() && qr(
        r,
        Math.max(0, mn - 1)
      ), window.setTimeout(() => {
        S() && Un.current?.();
      }, 0);
    } catch (_) {
      S() && o(
        _ instanceof Error ? _.message : "停止画布运行失败"
      );
    } finally {
      R.length > 0 && ks((_) => {
        const E = new Set(_);
        for (const K of R)
          E.delete(K);
        return E;
      }), p && qo(!1);
    }
  }
  function wf() {
    Ur({
      title: "停止当前画布的所有运行？",
      description: "只停止当前画布。停止后不会再提交后续任务，正在生成的内容会尝试取消；其他画布和已经完成或计费的任务不受影响。",
      confirmText: "停止全部",
      tone: "danger",
      onConfirm: () => Dc()
    });
  }
  function Pc(d) {
    Ur({
      title: "停止这次运行？",
      description: "停止后不会再提交这次运行的后续任务，正在生成的内容会尝试取消。",
      confirmText: "停止运行",
      tone: "danger",
      onConfirm: () => Dc([d])
    });
  }
  Un.current = a ? () => Ct(
    r,
    a,
    F.current,
    "active",
    { canvasId: v.current }
  ) : null, fe(() => {
    if (!a || !Ac)
      return;
    let d = !1, p = !1, g;
    const b = async () => {
      if (!(d || p)) {
        window.clearTimeout(g), p = !0;
        try {
          await Un.current?.();
        } finally {
          p = !1, d || (g = window.setTimeout(
            b,
            document.hidden ? 15e3 : Ia
          ));
        }
      }
    }, w = () => {
      document.hidden || b();
    };
    return b(), window.addEventListener("online", w), window.addEventListener("focus", w), document.addEventListener("visibilitychange", w), () => {
      d = !0, window.clearTimeout(g), window.removeEventListener("online", w), window.removeEventListener("focus", w), document.removeEventListener("visibilitychange", w);
    };
  }, [l, Ac, r, a]), fe(() => {
    const d = Ln.current, p = Dr.current, g = [];
    if (a)
      for (const w of Bi) {
        const S = w.run, R = String(S.request_id || "").trim();
        !R || Go.has(R) || g.push({
          key: `${r}:${R}`,
          canvasId: Number(S.canvas_id || v.current),
          requestId: R,
          run: S,
          managedNodeIds: w.managedNodeIds
        });
      }
    const b = new Set(g.map((w) => w.key));
    for (const [w, S] of d)
      b.has(w) || (S.controller.abort(), d.delete(w), p.delete(w));
    for (const w of g) {
      const S = d.get(w.key);
      if (S) {
        S.managedNodeIds = w.managedNodeIds;
        for (const te of rs(w.run))
          S.finishedNodeIds.add(te);
        continue;
      }
      const R = new AbortController(), _ = {
        controller: R,
        managedNodeIds: w.managedNodeIds,
        finishedNodeIds: rs(w.run)
      };
      d.set(w.key, _);
      const E = {
        ...Q(w.canvasId),
        canUpdateNode: (te) => !R.signal.aborted && _.managedNodeIds.has(te) && !_.finishedNodeIds.has(te) && ea(
          Ze.current,
          w.canvasId,
          w.run,
          te
        )
      };
      (async () => {
        for (; !R.signal.aborted; ) {
          try {
            await ku({
              projectId: r,
              requestId: w.requestId,
              lastId: p.get(w.key) || "0-0",
              signal: R.signal,
              onFrame: (te) => {
                if (R.signal.aborted || v.current !== w.canvasId) return;
                te.stream_id && p.set(w.key, te.stream_id), ns(E, _.managedNodeIds, !1);
                const J = Xw(
                  E,
                  te,
                  _.managedNodeIds,
                  _.finishedNodeIds
                );
                J && (w.run = Nc(w.run, J), Fi(
                  r,
                  [w.run],
                  F.current,
                  a
                ));
              }
            });
            return;
          } catch {
            if (R.signal.aborted) return;
          }
          ns(E, _.managedNodeIds, !0), await Kl(Ia, R.signal);
        }
      })().catch(() => {
      });
    }
  }, [
    Go,
    r,
    Bi,
    Q,
    a
  ]), fe(
    () => () => {
      for (const d of Ln.current.values())
        d.controller.abort();
      Ln.current.clear(), Dr.current.clear();
    },
    []
  );
  function vf(d, p, g) {
    const b = d.filter(
      (_) => Ys(_, p)
    );
    if (b.length === 0)
      return;
    const w = new Map(p.nodes.map((_) => [_.id, _])), S = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
    for (const _ of b) {
      const E = new Set(
        Do(_).filter((J) => R.has(J) ? !1 : (R.add(J), !0))
      );
      if (E.size === 0)
        continue;
      const te = _a(
        _,
        p
      ) ? [] : (_.node_results || []).filter((J) => {
        const Z = J.node_key;
        return !Z || !E.has(Z) || S.has(Z) || Ra(w.get(Z), _, J) ? !1 : (S.add(Z), !0);
      });
      Ec(
        _,
        p,
        g,
        te,
        E
      );
    }
  }
  function Ec(d, p, g, b = d.node_results || [], w) {
    const S = fv(d, p.nodes);
    if (!S)
      return;
    const R = Ui(g, p.assetCateId);
    if (!R)
      return;
    const _ = {
      projectId: r,
      canvasId: p.id,
      assetCate: R,
      space: g,
      startNode: S,
      nodes: p.nodes,
      edges: p.edges,
      viewport: p.viewport,
      onNodeResult: (E, K) => an(p.id, E, K),
      onAssetCreated: Qe,
      ...Q(p.id),
      consumerSignal: Xt.current?.signal,
      requestFlowFeedback: k,
      requestNodeTitle: (E, K) => jr(p.id, E, K),
      canvasRun: d,
      appliedResultKeys: po.current,
      ownsNodeResult: (E, K) => ea(
        Ze.current,
        p.id,
        E,
        K
      )
    };
    Ql(_, b), Wl(_, d.node_results || []), bf(_, d, S), ss(_, d, w), Ic(_, d, w);
  }
  function bf(d, p, g) {
    p.single_node || String(p.status || "").trim().toLowerCase() !== "success" || !_t(g.resultOutput) || Mt(
      d.canvasId,
      (b) => Wi({
        canvas: b,
        sourceNodeIds: [g.id],
        assetCate: d.assetCate,
        powers: ze
      })
    );
  }
  function sr(d, p, g) {
    if (!H)
      return null;
    const b = dn(
      d,
      H,
      W.nodes.length,
      p,
      g
    ), w = a ? Ui(a, Ta(b) || H.id) : H;
    d === "asset" && (b.cardinality = w.cardinality);
    const S = d === "asset" && g?.replaceSingleAssetNode ? Ta(b) || Number(w.id || 0) : 0, R = S ? Wd(
      W.nodes,
      W.edges,
      S,
      g?.connectFromNodeId
    ) : null, _ = R ? Hd(
      W.nodes,
      W.edges,
      S,
      g?.connectFromNodeId,
      R.id
    ) : /* @__PURE__ */ new Set(), E = R?.id || b.id;
    if (St((K) => {
      let te = K.edges;
      const J = S ? Wd(
        K.nodes,
        K.edges,
        S,
        g?.connectFromNodeId
      ) : null;
      if (J) {
        const ie = Hd(
          K.nodes,
          K.edges,
          S,
          g?.connectFromNodeId,
          J.id
        );
        te = K.edges.filter(
          (Ae) => !ie.has(Ae.from) && !ie.has(Ae.to)
        ), g?.connectFromNodeId ? te = Jn(
          te,
          g.connectFromNodeId || "",
          J.id,
          K.nodes
        ) : g?.connectToNodeId && (te = Jn(
          te,
          J.id,
          g.connectToNodeId || "",
          K.nodes
        ));
        const le = K.nodes.filter((Ae) => !ie.has(Ae.id)).map(
          (Ae) => Ae.id === J.id ? oa(Ae, b) : Ae
        );
        return {
          ...K,
          nodes: le,
          edges: At(le, te)
        };
      }
      g?.connectFromNodeId ? te = Jn(
        te,
        g.connectFromNodeId || "",
        b.id,
        [...K.nodes, b]
      ) : g?.connectToNodeId && (te = Jn(te, b.id, g.connectToNodeId || "", [...K.nodes, b]));
      const Z = oi(
        [...K.nodes, b],
        b.id,
        { x: b.x, y: b.y }
      );
      return {
        ...K,
        nodes: Z,
        edges: At(Z, te)
      };
    }), R) {
      const K = oa(R, b);
      kt((te) => {
        const J = { ...te };
        for (const Z of _)
          delete J[Z];
        return J[R.id] = {
          ...J[R.id] || {},
          ...Ev(K)
        }, J;
      });
    }
    return g?.selectCreated !== !1 && (V([E]), $s(E)), me("create"), Ye(null), R ? oa(R, b) : b;
  }
  function Nf(d, p) {
    if (!H)
      return;
    if (Td(W.nodes).has(d.id)) {
      o("脚本托管节点不能复制，请在分镜脚本中修改结构");
      return;
    }
    const g = Tv(
      d,
      H.id,
      W.nodes.length,
      p
    );
    St((b) => {
      const w = oi(
        [...b.nodes, g],
        g.id,
        { x: g.x, y: g.y }
      );
      return {
        ...b,
        nodes: w,
        edges: At(w, b.edges)
      };
    }), kt((b) => {
      const w = b[d.id];
      return w ? { ...b, [g.id]: w } : b;
    }), V([g.id]), $s(g.id), Ye(null);
  }
  function If(d, p = {}) {
    const g = Ll(
      W.nodes,
      d
    );
    if (g.size === 0)
      return;
    const b = Td(W.nodes);
    if (!p.allowStoryboardFrame && [...g].some((w) => b.has(w))) {
      o(
        "脚本托管节点不能单独删除，请编辑分镜脚本或删除整个制作区"
      );
      return;
    }
    St((w) => {
      const S = om(
        w.nodes,
        g
      ).filter((R) => !g.has(R.id));
      return vi({
        canvas: { ...w, nodes: S, edges: At(S, w.edges) },
        assetCate: H,
        powers: ze
      });
    }), kt(
      (w) => Ud(w, g)
    ), Ce((w) => Ud(w, g)), V([]), uo(
      (w) => w && g.has(w.nodeId) ? null : w
    ), Kt(
      (w) => w && g.has(w.id) ? null : w
    ), vt(
      (w) => w && (g.has(w.id) || wt && g.has(wt.id)) ? null : w
    ), ln(
      (w) => w && g.has(w.nodeId) ? null : w
    ), Ht(
      (w) => g.has(w) ? "" : w
    ), Ve.current && g.has(Ve.current.id) && (Ve.current = null);
  }
  function Oc(d, p) {
    sr("asset", p, { asset: d });
  }
  function Cf(d, p, g) {
    if (!d)
      return;
    const b = W.nodes.find((S) => S.id === d) || (g?.id === d ? g : Ve.current?.id === d ? Ve.current : null);
    if (!b)
      return;
    const w = li(p.version?.content) || Ft(p.version?.content);
    ot(
      d,
      Qn(
        {
          ...b,
          kind: p.kind || H.kind,
          assetCateId: Number(p.asset_cate_id || H.id || 0)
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
    const g = W.edges.filter((b) => b.from === d).map((b) => W.nodes.find((w) => w.id === b.to)).filter(
      (b) => !!b && Qt(b, "display")
    );
    if (g.length !== 0)
      for (const b of g)
        ot(
          b.id,
          Qn(b, { output: p }, "展示引用结果")
        );
  }
  async function Fc(d, p = Dn, g = Ve.current) {
    if (!p) {
      Oc(d);
      return;
    }
    const b = W.nodes.find((S) => S.id === p) || (g?.id === p ? g : Ve.current?.id === p ? Ve.current : null);
    if (!b) {
      Oc(d), Ht(""), Ve.current = null;
      return;
    }
    Su(W.nodes, b.storyboardItem?.sourceNodeId || "") && (await Tt(W), d = await _p({
      projectId: r,
      canvasId: W.id,
      nodeId: p,
      assetId: d.id,
      versionId: Number(d.version_id),
      requestId: crypto.randomUUID()
    }), Qe(d)), Cf(p, d, g), Bc();
  }
  async function _f(d, p = Dn, g = Ve.current) {
    if (!qs(d)) {
      o("该素材没有可用内容，无法引用");
      return;
    }
    const b = Number(H?.id || 0), w = p || `new-${Date.now()}`;
    try {
      if (d.libraryType !== "material") {
        await Fc(Qr(d), p, g);
        return;
      }
      const S = await Zc({
        projectId: r,
        canvasId: W.id,
        assetCateId: b,
        name: d.name || "素材库资产",
        kind: d.kind,
        content: d.version?.content,
        nodeKey: p,
        requestId: `official-material:${d.id}:${w}`
      }), R = Qr(S);
      Qe(R), await Fc(R, p, g);
    } catch (S) {
      o(
        S instanceof Error ? S.message : "引用素材库资产失败"
      );
    }
  }
  function Bc() {
    Wt(!1), Ht(""), Ve.current = null;
  }
  function Rf(d, p) {
    rd(), Pn({ nodeId: d, frameIndex: p }), Ye(null), me("create");
  }
  async function kf(d) {
    const p = pn;
    if (!p || Yt.current)
      return;
    const g = ye.nodes.find((_) => _.id === p.nodeId);
    if (!g) {
      o("宫格节点不存在");
      return;
    }
    const b = d.filter(
      (_) => _.kind === "image" && qs(_)
    ), w = Number.isInteger(p.frameIndex);
    if (w && b.length === 0) {
      o("请选择一张图片");
      return;
    }
    if (!w && b.length === 0) {
      o("请至少选择一张图片");
      return;
    }
    if (!w && b.length > Ro) {
      o(`一次最多导入 ${Ro} 张图片`);
      return;
    }
    const S = za([
      g.asset?.version?.content,
      g.resultOutput
    ]), R = w ? Uw(
      S,
      Number(p.frameIndex),
      b[0],
      g.title
    ) : $l(
      b,
      S,
      g.title
    );
    if (!R) {
      o("当前宫格内容不可编辑");
      return;
    }
    Yt.current = !0;
    try {
      const _ = Number(g.asset?.id || 0), E = Number(
        g.asset?.version?.id || g.asset?.version_id || 0
      ), K = _ > 0 && E > 0 ? await Jc({
        projectId: r,
        assetId: _,
        versionId: E,
        content: R
      }) : await Zc({
        projectId: r,
        canvasId: W.id,
        assetCateId: Number(g.assetCateId || H?.id || 0),
        name: R.title || g.title || "宫格图片",
        kind: "collection",
        content: R,
        nodeKey: g.id,
        requestId: `storyboard-grid-import:${g.id}:${Date.now()}`
      }), te = ua(
        K,
        g.asset
      );
      Qe(te), ot(
        g.id,
        mr(g, te)
      );
    } catch (_) {
      o(
        _ instanceof Error ? _.message : "导入宫格图片失败"
      );
    } finally {
      Yt.current = !1;
    }
  }
  function xf(d, p) {
    sr("power", p, { power: d });
  }
  function Tf(d = "") {
    Xo(d);
  }
  async function Vs(d, p) {
    const { uploadSpaceFiles: g } = await import("./space-upload-DC6G8tEj.js").then((S) => S.c), b = await g({
      projectID: r,
      canvasID: W.id,
      teamID: Number(a?.project.team_id || 0),
      files: d,
      onProgress: p?.onProgress
    }), w = [];
    for (const S of b) {
      const R = Qr(S.asset);
      R.id && Qe(R);
      const _ = zg(S.asset);
      _.id && w.push(_);
    }
    return w;
  }
  function Mf(d, p) {
    sr("agent", p, { role: d });
  }
  function Af(d, p) {
    sr("flow", p, { flow: d });
  }
  function Df(d) {
    sr("group", d);
  }
  async function Pf(d, p) {
    const g = v.current, w = F.current[String(g)].nodes.find((_) => _.id === d), S = _r(w);
    if (!S) throw new Error("请先生成设定");
    const R = await Jc({ projectId: r, assetId: Number(w.resultRef?.asset_id || w.asset?.id), versionId: Number(w.resultRef?.version_id || w.asset?.version_id), requestId: crypto.randomUUID(), saveMode: "create_version", content: { ...S, materials: p } });
    Qe(R), an(g, d, { asset: R, resultRef: { asset_id: R.id, version_id: R.version_id }, resultOutput: R.version?.content }), await Tt(F.current[String(g)]);
  }
  async function Ef() {
    const d = Sn(ze, "audio", "speech");
    if (!d) return [];
    const p = Number(a?.release?.id || a?.project.release_id || 0);
    return (await c.loadPowerForm(
      { projectId: r, releaseId: p, flowId: 0, powerId: d.id, powerKey: d.key, targetId: 0 },
      () => ou({ projectId: r, powerId: d.id, powerKey: d.key })
    )).params.find((b) => b.key === "voice")?.options || [];
  }
  function Of(d, p) {
    const g = sr("function", p, { functionOption: d });
    g && Qt(g, "import") && (Ve.current = g, Tf(g?.id || ""));
  }
  function Ff(d, p, g) {
    Dm(), me("create");
    const b = {
      x: d.x,
      y: d.y,
      position: p,
      canvasId: W.id,
      connection: g
    };
    Ye(b), en(null), wn().then((w) => {
      !w && g && Ye((S) => S === b ? null : S);
    });
  }
  function zc(d, p, g) {
    const b = F.current[String(d.canvasId)];
    if (!d.connection || !b || v.current !== d.canvasId) return;
    const w = Gd(Ld(b, $o), d.connection, p.node, it), { source: S, target: R } = w, _ = wr({ ...w, params: p.params });
    if (_.kind === "invalid" || !S || !R) {
      o(_.kind === "invalid" ? _.reason : "节点已变化，请重新连接");
      return;
    }
    if (_.kind === "form" || p.params && R.composerDraft?.selectedTargetId !== p.targetModelId) {
      o("下游模型已变化，请重新选择引用节点");
      return;
    }
    const E = g || cl(_);
    if (!E && _.kind !== "direct") {
      en({ menu: d, candidate: p, plan: _, sourceTitle: S.title, targetTitle: R.title });
      return;
    }
    const K = xa(_, E, S, R);
    if (!K) {
      o("该用途已不可用，请重新连接");
      return;
    }
    const te = w.nodes.find((J) => J.id === p.node.id);
    Mt(d.canvasId, (J) => {
      const Z = [...J.nodes, te].map(
        (le) => le.id === R.id && K.draft ? { ...le, composerDraft: K.draft } : le
      ), ie = E?.kind === "lyrics" ? of(J.edges, S.id, R) : J.edges;
      return {
        ...J,
        nodes: Z,
        edges: At(Z, Jn(ie, S.id, R.id, Z, K.mediaUsage))
      };
    }), o(""), V([te.id]), $s(te.id);
  }
  function zi(d) {
    if (!ge || ce?.menu !== ge) return;
    const p = ce.candidates.find(({ node: g }) => (g.power || g.role || g.functionOption) === d);
    p && (Ye(null), zc(ge, p));
  }
  const Uc = O(() => en(null), []);
  function Lc(d) {
    Be && (Uc(), zc(Be.menu, Be.candidate, d));
  }
  function Bf() {
    kn(ct === "dark" ? "light" : "dark");
  }
  const zf = xe((d) => {
    V(d), Ye(null);
  }), Uf = xe(Ff), Lf = xe(Nf), $f = xe(If), Vf = xe(
    (d) => St((p) => ({ ...p, nodes: d }))
  ), jf = xe(
    (d) => St((p) => ({ ...p, edges: d }))
  ), Kf = xe(
    (d) => St((p) => p.nodes.length === 0 && p.edges.length === 0 ? p : { ...p, viewport: d })
  ), qf = xe(
    Rf
  );
  if (ro)
    return null;
  if (En || !a || !H)
    return /* @__PURE__ */ f("main", { className: `ws-page is-${ct} ws-loading-screen`, children: /* @__PURE__ */ f("div", { className: "ws-loading-card ws-error-card", children: /* @__PURE__ */ f("span", { children: En || "创作空间不存在" }) }) });
  const {
    launcherVisible: Gf,
    panelVisible: $c
  } = xp(a.assistant.available, ve), js = ge?.connection ? ye.nodes.find((d) => d.id === ge.connection?.nodeId) : void 0, Gr = ce && ce.menu === ge ? ce.candidates : [], Wf = js ? ce?.menu !== ge ? void 0 : Gr.length === 0 ? ce.warning ? "未能确认可用节点，关闭菜单后可重试。" : ge?.connection?.handleType === "target" ? "没有能为该节点提供输入的节点。" : "没有能接收该节点结果的节点。" : ge?.connection?.handleType !== "target" && !Qt(js, "start") && !Ot(js) ? "可以先连线，运行下游前请先生成上游结果。" : void 0 : "原节点已不存在，请重新选择。";
  return /* @__PURE__ */ U(
    "main",
    {
      className: `ws-page is-${ct} is-${we}-view ${$c ? "is-assistant-open" : ""} ${ae ? "is-assistant-expanded" : ""}`,
      style: {
        "--ws-assistant-width": `${be}px`
      },
      children: [
        /* @__PURE__ */ f(
          Xn,
          {
            message: n,
            onDismiss: () => o(""),
            floating: !0
          }
        ),
        /* @__PURE__ */ f(
          Fw,
          {
            activeCate: H,
            mode: we,
            interactive: we === "create",
            canvasCount: sn.length,
            activeCanvasName: W.name,
            canvasManagerOpen: he,
            onOpenCanvasManager: Ai,
            nodes: ye.nodes,
            edges: ye.edges,
            viewport: W.viewport,
            canvasId: W.id,
            selectedNodeId: j,
            selectedNodeIds: A,
            onSelectNodes: zf,
            onOpenNodeMenu: Uf,
            onCopyNode: Lf,
            onDeleteNodes: $f,
            onShowNodeDetail: Zo,
            detailNodeIds: pt,
            onDetailNodeProjection: Ei,
            onConfirmStoryboard: Bs,
            onStoryboardScriptSaved: m,
            onNodesCommit: Vf,
            onEdgesCommit: jf,
            onConnectedMediaEdgeRemove: Os,
            onViewportCommit: Kf,
            focusNodeRequest: Tr,
            onFocusNodeRequestConsumed: gf,
            projectId: r,
            space: a,
            canvasReferenceItems: it,
            catalogCache: c,
            runningNodes: xn,
            onNodeResult: ot,
            onNodeDraftChange: Es,
            onAssetCreated: Qe,
            canvasRunRecords: _e,
            stoppingCanvasRunKeys: nt,
            onStopCanvasRun: Pc,
            onCreateStorySetting: je,
            onCreateStoryboards: gt,
            onSettingMaterials: Pf,
            onLoadVoiceOptions: Ef,
            onReplaceSettingImage: Xo,
            onRunStoryboardFrame: ke,
            onRunFunctionNode: Wn,
            onRunBackendNode: Ne,
            onOpenStoryboardGridImport: qf,
            onClearFeedbackRecords: bo,
            requestConfirm: Ur,
            onOpenFeedbackRecord: z
          },
          W.id
        ),
        /* @__PURE__ */ f(
          Dw,
          {
            space: a,
            cates: As,
            activeCate: H,
            canvases: sn,
            activeCanvas: W,
            saveStatus: Br[String(W.id)] || "saved",
            hasAssetCates: Ds,
            loadingCateId: x,
            onBack: () => {
              Ms(() => t({ to: "/bot/work" }));
            },
            onSelectCate: tr,
            onRefresh: () => {
              Ms(zr);
            },
            onOpenRunHistory: () => {
              Re(!0), qr(r, 0);
            },
            onRunHistoryIntent: gm,
            canStopRuns: hf,
            stoppingRuns: zt || nt.size > 0,
            onStopRuns: wf,
            theme: ct,
            onToggleTheme: Bf
          }
        ),
        he ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载画布管理", overlay: !0 }),
            children: /* @__PURE__ */ f(
              ym,
              {
                errorFeedback: /* @__PURE__ */ f(
                  Xn,
                  {
                    message: n,
                    onDismiss: () => o("")
                  }
                ),
                open: !0,
                canvases: sn,
                deletedCanvases: X,
                deletedLoading: G,
                activeCanvasId: W.id,
                disabled: x != null,
                onClose: () => $(!1),
                onSelect: er,
                onCreate: nr,
                onRename: zs,
                onReorder: or,
                onDelete: Us,
                onRestore: Ls
              }
            )
          }
        ) : null,
        $c ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(
              "aside",
              {
                className: "ws-assistant-panel",
                style: {
                  "--ws-assistant-panel-width": `${be}px`
                },
                children: /* @__PURE__ */ f(Te, { label: "正在加载画布助手" })
              }
            ),
            children: /* @__PURE__ */ f(
              hm,
              {
                assistant: a.assistant,
                project: a.project,
                team: a.team,
                activeAssetCateID: H.id,
                activeCanvas: W,
                selectedNodes: Di,
                width: be,
                expanded: ae,
                onWidthChange: Ie,
                onToggleExpanded: () => Fe((d) => !d),
                onClose: () => Kn(!1),
                onFlushCanvas: Tt,
                onCanvasChanged: Pi,
                onUploadAssets: Vs
              }
            )
          }
        ) : null,
        Gf ? /* @__PURE__ */ f(
          zh,
          {
            assistantName: a.assistant.name,
            onIntent: wm,
            onOpen: () => Kn(!0)
          }
        ) : null,
        jo ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载运行历史", overlay: !0 }),
            children: /* @__PURE__ */ f(
              vm,
              {
                open: !0,
                runs: Rs,
                loading: Mr,
                error: Ar,
                page: mn,
                hasNextPage: ue,
                onOpenChange: Re,
                onRefresh: () => qr(r, 0),
                onPreviousPage: () => qr(
                  r,
                  Math.max(0, mn - 2)
                ),
                onNextPage: () => qr(r, mn),
                stoppingRunKeys: nt,
                onStopRun: Pc,
                onLocateRun: (d) => {
                  const p = String(d.start_node_id || "");
                  if (!p)
                    return;
                  Re(!1), (Number(d.canvas_id || 0) ? er(Number(d.canvas_id)) : tr(Number(d.asset_cate_id || C))).then((b) => {
                    b && window.requestAnimationFrame(() => $s(p));
                  });
                }
              }
            )
          }
        ) : null,
        /* @__PURE__ */ f(
          Ow,
          {
            mode: we,
            onModeIntent: (d) => {
              d === "result" && bm();
            },
            onSelectMode: (d) => {
              me(d), Ye(null);
            }
          }
        ),
        fn ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载资产选择器", overlay: !0 }),
            children: /* @__PURE__ */ f(
              sd,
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
                  canvasID: W.id
                },
                confirmSelection: !0,
                contentMode: "full",
                validateAsset: (d) => qs(d) ? "" : "该资产没有可用内容，无法引用。",
                onUpload: Vs,
                onClose: Bc,
                onConfirm: (d) => {
                  const p = d[0];
                  p && _f(p);
                }
              }
            )
          }
        ) : null,
        pn ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载图片选择器", overlay: !0 }),
            children: /* @__PURE__ */ f(
              sd,
              {
                notificationMode: "inline",
                open: !0,
                teamID: a.project.team_id,
                scopeProjectID: a.project.id,
                title: Number.isInteger(pn.frameIndex) ? "替换宫格图片" : "导入宫格图片",
                description: Number.isInteger(pn.frameIndex) ? "选择一张已有图片或上传本地图片。" : `选择 1-${ho} 张已有图片，或上传本地图片。`,
                initialFilters: {
                  sourceType: "project",
                  projectID: a.project.id,
                  canvasID: W.id,
                  kind: "image"
                },
                allowedKinds: ["image"],
                multiple: !Number.isInteger(pn.frameIndex),
                maxSelection: ho,
                confirmSelection: !0,
                contentMode: "full",
                uploadAccept: "image/*",
                validateAsset: (d) => d.kind !== "image" ? "请选择图片资产。" : qs(d) ? "" : "该图片没有可用内容，无法导入。",
                onUpload: Vs,
                onClose: () => Pn(null),
                onConfirm: (d) => {
                  kf(d);
                }
              }
            )
          }
        ) : null,
        we === "result" ? /* @__PURE__ */ f("div", { className: "ws-workspace-overlay ws-asset-workspace", children: /* @__PURE__ */ f(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载资产" }), children: /* @__PURE__ */ f(
          Nm,
          {
            notificationMode: "inline",
            teamID: a.project.team_id,
            scopeProjectID: a.project.id,
            scopeCanvasID: W.id,
            onLocalUpload: Vs,
            initialFilters: {
              sourceType: "project",
              projectID: a.project.id,
              canvasID: W.id,
              assetCateID: Ds ? H.id : 0
            },
            headerAction: /* @__PURE__ */ f(ft, { label: "关闭资产", children: /* @__PURE__ */ U("button", { type: "button", onClick: () => me("create"), children: [
              /* @__PURE__ */ f(Eu, { "aria-hidden": "true" }),
              /* @__PURE__ */ f("span", { className: "sr-only", children: "关闭资产" })
            ] }) })
          }
        ) }) }) : null,
        Nt ? /* @__PURE__ */ f(
          mb,
          {
            errorFeedback: /* @__PURE__ */ f(
              Xn,
              {
                message: n,
                onDismiss: () => o("")
              }
            ),
            prompt: Nt.prompt,
            running: Fn,
            readonly: lh(
              Nt,
              ye.nodes,
              dt.current
            ),
            history: To(
              ye.nodes.find(
                (d) => d.id === Nt.node.id
              ) || Nt.node
            ),
            activeRecordId: Nt.recordId,
            onSelectRecord: (d) => {
              const p = ye.nodes.find(
                (g) => g.id === Nt.node.id
              ) || Nt.node;
              xt({
                node: p,
                recordId: d.id,
                prompt: {
                  ...d.prompt,
                  values: d.values || d.prompt.values || {}
                }
              });
            },
            onClose: D,
            onSubmit: B
          },
          `${Nt.node.id}-${Nt.recordId}`
        ) : null,
        co ? /* @__PURE__ */ f(
          Bw,
          {
            onError: o,
            request: co,
            onClose: () => Gt(null)
          }
        ) : null,
        Gn && !hi(Gn.document) ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载分镜确认", overlay: !0 }),
            children: /* @__PURE__ */ f(
              Im,
              {
                errorFeedback: /* @__PURE__ */ f(
                  Xn,
                  {
                    message: n,
                    onDismiss: () => o("")
                  }
                ),
                storyboard: Gn.document,
                submitting: Ss,
                onClose: () => An(null),
                onConfirm: Oi
              }
            )
          }
        ) : null,
        ge ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载节点菜单", overlay: !0 }),
            children: /* @__PURE__ */ f(
              Cm,
              {
                menu: ge,
                overDetail: !!(ge.connection && wt),
                flows: ge.connection ? [] : Mi,
                powers: ge.connection ? Gr.flatMap(({ node: d }) => d.power ? [d.power] : []) : $r,
                powerCategories: xs,
                roles: ge.connection ? Gr.flatMap(({ node: d }) => d.role ? [d.role] : []) : Lr,
                reference: ge.connection ? {
                  loading: !!(js && ce?.menu !== ge),
                  notice: Wf,
                  warning: ce?.menu === ge ? ce.warning : void 0,
                  functions: Gr.flatMap(({ node: d }) => d.functionOption ? [d.functionOption] : []),
                  describePower: (d) => Gr.find(({ node: p }) => p.power === d)?.description
                } : void 0,
                onClose: () => Ye(null),
                onSelectFlow: (d) => Af(d, ge.position),
                onSelectFunction: (d) => ge.connection ? zi(d) : Of(d, ge.position),
                onSelectGroup: () => Df(ge.position),
                onSelectRole: (d) => ge.connection ? zi(d) : Mf(d, ge.position),
                onSelectPower: (d) => ge.connection ? zi(d) : xf(d, ge.position)
              }
            )
          }
        ) : null,
        Be && Be.menu.canvasId === W.id ? /* @__PURE__ */ f(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载用途选项", overlay: !0 }), children: /* @__PURE__ */ f(
          Ru,
          {
            sourceTitle: Be.sourceTitle,
            targetTitle: Be.targetTitle,
            params: Be.plan.kind === "media" ? Be.plan.options : Be.plan.params,
            media: Be.plan.kind === "media",
            overDetail: !!wt,
            lyricsAvailable: Be.plan.kind === "text" && Be.plan.lyricsAvailable,
            onClose: Uc,
            onSelect: (d) => Lc({ kind: Be.plan.kind, key: d }),
            onSelectLyrics: () => Lc({ kind: "lyrics" })
          }
        ) }) : null,
        [wt, un].map((d, p) => d ? /* @__PURE__ */ f(
          Sm,
          {
            onError: () => {
              Fs(!!p), o("节点详情加载失败。请保存画布改动后刷新页面，再打开详情。");
            },
            children: /* @__PURE__ */ f(
              _m,
              {
                canvasId: W.id,
                layer: p ? "nested" : "default",
                projectId: a.project.id,
                teamId: a.team.id,
                assetCateId: Number(
                  d.assetCateId || d.asset?.asset_cate_id || H?.id || 0
                ),
                node: d,
                readonly: we !== "create",
                storyboardFocus: p ? void 0 : xi,
                storyboardInitialSectionId: p ? void 0 : _s,
                storyboardWorkspace: d.storyboardWorkspace,
                canvasNodes: ye.nodes,
                canvasEdges: ye.edges,
                connectedMediaReferences: ll(
                  ye.nodes,
                  ye.edges,
                  d.id
                ),
                canvasReferenceItems: it.filter(
                  (g) => g.source !== "current" || g.id !== d.id
                ),
                onNodeDraftChange: (g) => {
                  g && (Es(d.id, g), bt(
                    (b) => b?.id === d.id ? { ...b, composerDraft: g } : b
                  ));
                },
                onConnectedMediaEdgeRemove: Os,
                onCreateStoryboards: (g) => gt(d.id, g),
                onRunNode: Ne,
                onAssetUpdated: (g) => Kr(d, g),
                onConfirmStoryboard: (g, b) => Bs(d.id, b, g),
                onClose: () => Fs(!!p)
              }
            )
          },
          d.id
        ) : null),
        io ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载资产详情", overlay: !0 }),
            children: /* @__PURE__ */ f(
              Rm,
              {
                notificationMode: "inline",
                teamID: a.project.team_id,
                assetID: io.assetID,
                layer: "nested",
                onAssetChanged: h,
                onClose: () => ln(null)
              }
            )
          }
        ) : null,
        Je && yo && /* @__PURE__ */ f(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载视觉设定", overlay: !0 }), children: /* @__PURE__ */ f(
          km,
          {
            kind: Je.kind,
            settings: Is(ye, yo.id),
            units: Rr(yo)?.units ?? [],
            chapterIds: Je.chapterIds,
            onClose: () => xr((d) => d === Je ? null : d),
            onSubmit: (d) => Se(Je.canvasId, yo.id, d)
          },
          `${Je.canvasId}:${yo.id}:${Je.kind}`
        ) })
      ]
    }
  );
}
function Dw({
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
  canStopRuns: C,
  stoppingRuns: N,
  onStopRuns: I,
  theme: x,
  onToggleTheme: M
}) {
  const P = Math.max(
    0,
    t.findIndex((A) => A.id === n.id)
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
          children: /* @__PURE__ */ f(hg, { size: 18 })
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
          "--ws-cate-active": P
        },
        children: [
          /* @__PURE__ */ f("span", { className: "ws-cate-indicator" }),
          t.map((A) => /* @__PURE__ */ U(
            "button",
            {
              type: "button",
              className: `ws-cate ${A.id === n.id ? "is-active" : ""}`,
              disabled: c != null,
              onClick: () => {
                u(A.id);
              },
              children: [
                c === A.id ? /* @__PURE__ */ f(Oo, { size: 12, className: "animate-spin" }) : null,
                /* @__PURE__ */ f("span", { className: "ws-cate-name", children: A.name })
              ]
            },
            A.id
          ))
        ]
      }
    ) : null,
    /* @__PURE__ */ U("div", { className: `ws-top-actions ${C ? "has-running" : ""}`, children: [
      /* @__PURE__ */ f(Pw, { status: r }),
      C ? /* @__PURE__ */ f(ft, { label: "停止画布中所有运行中的任务", children: /* @__PURE__ */ U(
        "button",
        {
          type: "button",
          className: "ws-action ws-stop-action",
          disabled: N,
          onClick: I,
          children: [
            N ? /* @__PURE__ */ f(Oo, { size: 15, className: "ws-spin" }) : /* @__PURE__ */ f(wg, { size: 13, fill: "currentColor" }),
            N ? "停止中" : "停止全部"
          ]
        }
      ) }) : null,
      /* @__PURE__ */ f(ft, { label: "查看画布运行记录", children: /* @__PURE__ */ U(
        "button",
        {
          type: "button",
          className: "ws-action",
          onPointerEnter: v,
          onFocus: v,
          onClick: y,
          children: [
            /* @__PURE__ */ f(vg, { size: 15 }),
            "运行记录"
          ]
        }
      ) }),
      /* @__PURE__ */ U("button", { type: "button", className: "ws-action", onClick: M, children: [
        x === "dark" ? /* @__PURE__ */ f(bg, { size: 15 }) : /* @__PURE__ */ f(Ng, { size: 15 }),
        x === "dark" ? "亮色" : "暗色"
      ] }),
      /* @__PURE__ */ U("button", { type: "button", className: "ws-action", onClick: l, children: [
        /* @__PURE__ */ f(Wa, { size: 15 }),
        "刷新"
      ] })
    ] })
  ] });
}
function Pw({ status: e }) {
  const t = e === "saving" ? "保存中" : e === "error" ? "保存失败，正在重试" : e === "dirty" ? "未保存" : "已保存";
  return /* @__PURE__ */ f(ft, { label: t, children: /* @__PURE__ */ U("span", { className: `ws-save-indicator is-${e}`, children: [
    e === "saving" ? /* @__PURE__ */ f(Oo, { size: 14, className: "ws-spin" }) : /* @__PURE__ */ f(Ou, { size: 14 }),
    t
  ] }) });
}
const Ew = [
  { key: "create", label: "创作", icon: Ig },
  { key: "result", label: "资产", icon: Cg }
];
function Ow({
  mode: e,
  onModeIntent: t,
  onSelectMode: n
}) {
  return /* @__PURE__ */ f("nav", { className: "ws-dock", "aria-label": "画布视角", children: Ew.map((o) => {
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
const Fw = Ka(function({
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
  selectedNodeIds: C,
  onSelectNodes: N,
  onOpenNodeMenu: I,
  onCopyNode: x,
  onDeleteNodes: M,
  onShowNodeDetail: P,
  detailNodeIds: A,
  onDetailNodeProjection: V,
  onConfirmStoryboard: j,
  onStoryboardScriptSaved: Y,
  onNodesCommit: re,
  onEdgesCommit: F,
  onConnectedMediaEdgeRemove: he,
  onViewportCommit: $,
  focusNodeRequest: X,
  onFocusNodeRequestConsumed: L,
  projectId: G,
  space: de,
  canvasReferenceItems: pe,
  catalogCache: we,
  runningNodes: me,
  onNodeResult: ve,
  onNodeDraftChange: Oe,
  onAssetCreated: ae,
  canvasRunRecords: Fe,
  stoppingCanvasRunKeys: be,
  onStopCanvasRun: Bt,
  onCreateStorySetting: ct,
  onCreateStoryboards: kn,
  onSettingMaterials: ge,
  onLoadVoiceOptions: Ye,
  onReplaceSettingImage: ce,
  onRunStoryboardFrame: ht,
  onRunFunctionNode: Be,
  onRunBackendNode: en,
  onOpenStoryboardGridImport: ro,
  onClearFeedbackRecords: so,
  requestConfirm: Rt,
  onOpenFeedbackRecord: xn
}) {
  const [Ce, Uo] = q(null), [Tn, Lo] = q(""), [$o, kt] = q(""), [wt, Kt] = q(""), [Je, xr] = q(null), [un, vt] = q(null), [tn, rt] = q(""), [pt, bt] = q(null), [Mn, An] = q(() => /* @__PURE__ */ new Map()), [Ss, Xe] = q(""), [Vo, io] = q(!1), [ln, xi] = q(!1), [qt, _s] = q(1), ao = ne(1), co = ne(1), Gt = ne(null), [Tr, uo] = q(null), fn = se(
    () => new Set(C),
    [C]
  ), Wt = ne(null), Dn = ne(null), Ht = ne(!1), pn = ne(!1), Pn = ne(!1), En = ne(null), nn = ne(!1), _e = ne(u);
  ds(() => {
    _e.current = u;
  }, [u]);
  const tt = O((m) => {
    const h = So(m);
    ao.current = h, Gt.current != null && typeof window < "u" && window.cancelAnimationFrame(Gt.current), Gt.current = null, co.current = h, Xd(Wt.current, h), _s(
      (k) => Math.abs(k - h) > 5e-3 ? h : k
    );
  }, []), Rs = O((m) => {
    const h = So(m);
    if (ao.current = h, !(Math.abs(co.current - h) <= 5e-3) && Gt.current == null) {
      if (typeof window > "u") {
        co.current = h, _s(h);
        return;
      }
      Gt.current = window.requestAnimationFrame(() => {
        Gt.current = null;
        const k = ao.current;
        co.current = k, Xd(Wt.current, k);
      });
    }
  }, []);
  fe(
    () => () => {
      Dn.current = null, Gt.current != null && typeof window < "u" && window.cancelAnimationFrame(Gt.current);
    },
    []
  );
  const $e = O(
    (m, h = {}) => {
      const k = _e.current;
      _e.current = m, F(m);
      const B = new Set(
        m.filter((ee) => Yn(ee) === "media").map((ee) => {
          const T = cn(ee);
          return `${T.sourceNodeId}\0${T.targetNodeId}`;
        })
      ), D = /* @__PURE__ */ new Map();
      for (const ee of k) {
        if (Yn(ee) !== "media")
          continue;
        const T = cn(ee), oe = `${T.sourceNodeId}\0${T.targetNodeId}`;
        if (B.has(oe))
          continue;
        const ke = D.get(T.targetNodeId) || /* @__PURE__ */ new Set();
        ke.add(T.sourceNodeId), D.set(T.targetNodeId, ke);
      }
      const z = new Map(h.draftByNodeId);
      for (const [ee, T] of D) {
        const oe = a.find((Se) => Se.id === ee), ke = oe?.composerDraft;
        let Ne = z.get(ee) || ke;
        if (!(!oe || !Ne)) {
          for (const Se of T)
            Ne = nd(
              Ne,
              Se
            );
          Ne !== ke ? z.set(oe.id, Ne) : z.delete(oe.id);
        }
      }
      const Q = [...z].map(([ee, T]) => ({
        nodeId: ee,
        draft: T
      }));
      Q.forEach((ee, T) => {
        Oe(
          ee.nodeId,
          ee.draft,
          T === Q.length - 1 ? { save: "immediate" } : void 0
        );
      });
    },
    [a, F, Oe]
  ), Mr = O(
    (m) => {
      const h = Object.entries(m);
      if (h.length === 0)
        return;
      const k = new Map(h);
      let B = !1;
      const D = _e.current.map((z) => {
        if (!k.has(z.id))
          return z;
        const Q = k.get(z.id) || void 0;
        return (z.mediaUsage || void 0) === Q ? z : (B = !0, { ...z, mediaUsage: Q });
      });
      B && $e(D);
    },
    [$e]
  ), On = O(
    (m) => {
      const h = _e.current.filter((k) => k.id !== m);
      h.length !== _e.current.length && (_e.current = h, rt((k) => k === m ? "" : k), he(m));
    },
    [he]
  ), Ar = O(
    (m, h) => {
      const k = _e.current, B = k.filter((Q) => {
        const ee = cn(Q);
        return !(Yn(Q) === "media" && ee.sourceNodeId === m && ee.targetNodeId === h);
      });
      if (B.length !== k.length) {
        rt(""), $e(B);
        return;
      }
      const D = a.find((Q) => Q.id === h);
      if (!D?.composerDraft)
        return;
      const z = nd(
        D.composerDraft,
        m
      );
      z !== D.composerDraft && Oe(h, z, { save: "immediate" });
    },
    [$e, a, Oe]
  ), lo = O(
    (m, h) => {
      if (Kt(""), !o)
        return;
      const k = a.find((D) => D.id === m);
      if (!k)
        return;
      const B = eh(a, m, h, {
        x: k.x,
        y: k.y,
        ...Aa(k)
      });
      B !== a && re(B);
    },
    [o, a, re]
  ), jo = O(
    (m, h) => {
      if (Kt(""), !o)
        return;
      const k = th(a, m, h);
      k !== a && re(k);
    },
    [o, a, re]
  ), Re = ne({
    onSettingMaterials: ge,
    onLoadVoiceOptions: Ye,
    onReplaceSettingImage: ce,
    onNodeResult: ve,
    onNodeDraftChange: Oe,
    onAssetCreated: ae,
    onRunFunctionNode: Be,
    onOpenStoryboardGridImport: ro,
    onClearFeedbackRecords: so,
    onOpenFeedbackRecord: xn,
    onShowNodeDetail: P,
    onConfirmStoryboard: j,
    onStoryboardScriptSaved: Y,
    requestConfirm: Rt,
    onRunBackendNode: en,
    onConnectedMediaUsagesChange: Mr,
    onConnectedMediaEdgeRemove: On,
    onTextParamConnectionRemove: Ar,
    onNodeResizeStart: Kt,
    onNodeResizeEnd: lo,
    onResultViewResizeEnd: jo
  });
  ds(() => {
    Re.current = {
      onSettingMaterials: ge,
      onLoadVoiceOptions: Ye,
      onReplaceSettingImage: ce,
      onNodeResult: ve,
      onNodeDraftChange: Oe,
      onAssetCreated: ae,
      onRunFunctionNode: Be,
      onOpenStoryboardGridImport: ro,
      onClearFeedbackRecords: so,
      onOpenFeedbackRecord: xn,
      onShowNodeDetail: P,
      onConfirmStoryboard: j,
      onStoryboardScriptSaved: Y,
      requestConfirm: Rt,
      onRunBackendNode: en,
      onConnectedMediaUsagesChange: Mr,
      onConnectedMediaEdgeRemove: On,
      onTextParamConnectionRemove: Ar,
      onNodeResizeStart: Kt,
      onNodeResizeEnd: lo,
      onResultViewResizeEnd: jo
    };
  }, [
    ge,
    Ye,
    ce,
    ae,
    so,
    Oe,
    ve,
    xn,
    ro,
    en,
    Be,
    P,
    j,
    Y,
    On,
    Ar,
    Rt,
    lo,
    jo,
    Mr
  ]);
  const mn = se(
    () => ({
      onSettingMaterials: (m, h) => Re.current.onSettingMaterials(m, h),
      onLoadVoiceOptions: () => Re.current.onLoadVoiceOptions(),
      onReplaceSettingImage: (m) => Re.current.onReplaceSettingImage(m),
      onNodeResult: (m, h) => Re.current.onNodeResult(m, h),
      onNodeDraftChange: (m, h, k) => Re.current.onNodeDraftChange(m, h, k),
      onAssetCreated: (m) => Re.current.onAssetCreated(m),
      onRunFunctionNode: (m) => Re.current.onRunFunctionNode(m),
      onOpenStoryboardGridImport: (m, h) => Re.current.onOpenStoryboardGridImport(m, h),
      onClearFeedbackRecords: (m) => Re.current.onClearFeedbackRecords(m),
      onOpenFeedbackRecord: (m, h) => Re.current.onOpenFeedbackRecord(m, h),
      onShowNodeDetail: (m, h, k) => Re.current.onShowNodeDetail(
        m,
        h,
        k
      ),
      onConfirmStoryboard: (m) => Re.current.onConfirmStoryboard(m),
      onStoryboardScriptSaved: (m, h, k) => Re.current.onStoryboardScriptSaved(m, h, k),
      requestConfirm: (m) => Re.current.requestConfirm(m),
      onRunBackendNode: (m, h) => Re.current.onRunBackendNode(m, h),
      onConnectedMediaUsagesChange: (m) => Re.current.onConnectedMediaUsagesChange(m),
      onConnectedMediaEdgeRemove: (m) => Re.current.onConnectedMediaEdgeRemove(m),
      onTextParamConnectionRemove: (m, h) => Re.current.onTextParamConnectionRemove(
        m,
        h
      ),
      onNodeResizeStart: (m) => Re.current.onNodeResizeStart(m),
      onNodeResizeEnd: (m, h) => Re.current.onNodeResizeEnd(m, h),
      onResultViewResizeEnd: (m, h) => Re.current.onResultViewResizeEnd(m, h)
    }),
    []
  ), Ko = ne(void 0), ue = se(() => {
    const m = Mv(
      a,
      u,
      Ko.current
    );
    return Ko.current = m, m;
  }, [u, a]), fo = se(
    () => Rh(
      a,
      (m) => (ue.hasResultByNodeId.get(m.id) || !1) && !lr(m, a)
    ),
    [ue.hasResultByNodeId, a]
  ), nt = fo.frames, ks = se(
    () => new Map(nt.map((m) => [m.id, m])),
    [nt]
  ), zt = se(
    () => new Map(nt.map((m) => [m.sourceNodeId, m])),
    [nt]
  ), qo = se(
    () => new Map(
      nt.map((m) => [
        m.id,
        Sl(
          m,
          a,
          u,
          (h) => (ue.hasResultByNodeId.get(h.id) || !1) && !lr(h, a),
          ue.nodeById
        )
      ])
    ),
    [
      ue.hasResultByNodeId,
      ue.nodeById,
      u,
      a,
      nt
    ]
  ), Nt = se(() => {
    const m = /* @__PURE__ */ new Map();
    for (const h of Fe) {
      if (!kr(h))
        continue;
      const k = Number(h.canvas_id || 0);
      if (k > 0 && k !== y)
        continue;
      const B = String(h.start_node_id || "").trim();
      B && !m.has(B) && m.set(B, h);
    }
    return m;
  }, [y, Fe]), { latestCanvasRunByStartNodeId: xt, activeCanvasRunByStartNodeId: Fn } = se(() => {
    const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
    for (const k of Fe) {
      const B = Number(k.canvas_id || 0);
      if (B > 0 && B !== y) continue;
      const D = String(k.start_node_id || "").trim();
      D && (m.has(D) || m.set(D, k), In(k) && !h.has(D) && h.set(D, k));
    }
    return { latestCanvasRunByStartNodeId: m, activeCanvasRunByStartNodeId: h };
  }, [y, Fe]), mt = fo.sourceNodeIds, Ve = fo.sourceNodeIdByNodeId, Yt = se(
    () => new Set(
      nt.flatMap(
        (m) => m.memberNodeIds.filter(
          (h) => h !== m.sourceNodeId
        )
      )
    ),
    [nt]
  ), Bn = xe(
    (m, h) => {
      const k = ks.get(m), B = qo.get(m);
      if (!k || !B)
        return;
      const D = B.pendingNodeIds.length, z = Math.max(0, k.workNodeCount - D);
      Rt({
        title: `执行“${k.title}”制作区？`,
        description: `将执行 ${D} 个待处理节点${z > 0 ? `，跳过 ${z} 个已有有效结果的节点` : ""}。执行期间不能单独运行该制作区内的节点。`,
        confirmText: "执行制作区",
        tone: "primary",
        onConfirm: () => ht(h)
      });
    }
  ), po = xe(
    (m) => {
      const h = Nt.get(m);
      h && In(h) && Bt(h);
    }
  ), Ut = xe((m) => {
    const h = ue.nodeById.get(m);
    h && lf({
      group: h,
      sourceNode: h,
      members: ue.groupMembersById.get(m) || Qs,
      runNode: en,
      hasResult: (k) => Ot(k) && !lr(k, a),
      onError: Xe
    });
  }), Ze = xe((m) => {
    const h = ue.nodeById.get(m);
    h && en(h).catch(
      (k) => Xe(
        k instanceof Error ? k.message : "节点运行失败"
      )
    );
  }), mo = xe((m) => {
    const h = Fn.get(m);
    h && Bt(h);
  }), Jt = xe((m) => {
    const h = ue.nodeById.get(m);
    h && P(h);
  }), Xt = xe((m, h) => {
    o && I(h, Zr(Ce, h), { nodeId: m, handleType: "source" });
  }), gn = se(
    () => a.map((m) => m.id).join("\0"),
    [a]
  ), yn = se(
    () => new Set(
      gn ? gn.split("\0") : []
    ),
    [gn]
  ), zn = se(
    () => gn ? `${t.id}:${gn}` : "",
    [t.id, gn]
  ), Un = xe(
    (m, h) => /* @__PURE__ */ f(vc.Provider, { value: !0, children: /* @__PURE__ */ f(_w, { data: m, selected: h }) })
  ), [Ln] = q(ih), Dr = se(
    () => /* @__PURE__ */ new Set([...yn, ...nt.map((m) => m.id)]),
    [yn, nt]
  ), Pr = se(() => {
    const m = Ln.reuse, h = de?.project.team_id || 0, k = [
      G,
      y,
      de,
      we,
      pe,
      o,
      mn,
      ue,
      Ut,
      Ze,
      Jt,
      mo,
      ct,
      kn
    ], B = (T) => (ue.hasResultByNodeId.get(T.id) || !1) && !lr(T, a), D = (T, oe = !1) => {
      const ke = !oe && fn.has(T.id), Ne = lr(T, a) || ky(T, a, u), Se = ke && C.length === 1 && Da(T), je = T.type === "power" ? eo(T.power, T.kind, T.outputType).viewMode : "", gt = oe || Se, Wn = gt ? de : null, Ue = gt || je === "storyboard" || je === "video_compose" ? pe : yw, Ke = (oe || je === "video_compose" || Se) && ue.incomingMediaReferencesByNodeId.get(T.id) || zd, Zt = mt.has(T.id), Hn = Ve.get(T.id) || "", er = Hn && ue.nodeById.get(Hn) || null, tr = me[T.id] || null, nr = xt.get(T.id), zs = !!(nr && be.has(yt(nr))), or = T.type === "group" && ue.groupMembersById.get(T.id) || Qs, Us = ue.inputContextByNodeId.get(T.id) || null, Ls = ue.runBlockedReasonByNodeId.get(T.id) || "";
      return m(
        oe ? "embedded" : "node",
        T.id,
        [
          T,
          G,
          y,
          h,
          Wn,
          we,
          tr,
          nr,
          zs,
          or,
          ...or.map((rr) => me[rr.id]),
          Ue,
          Ke,
          o,
          Zt,
          er,
          Ls,
          Se,
          mn,
          Us,
          mo,
          ct,
          kn,
          Ne
        ],
        () => ({
          ...T,
          sourceNode: T,
          projectId: G,
          canvasId: y,
          teamId: h,
          space: Wn,
          catalogCache: we,
          runningNode: tr,
          canvasRun: nr,
          canvasRunStopping: zs,
          onStopNodeCanvasRun: mo,
          onCreateStorySetting: ct,
          onCreateStoryboards: kn,
          settingUpdateReason: Ne,
          groupMembers: or,
          groupRuntime: T.type === "group" ? rc({
            members: or,
            runningNodes: me,
            groupState: tr,
            hasResult: B
          }) : null,
          canvasReferenceItems: Ue,
          connectedMediaReferences: Ke,
          interactive: o,
          structureLocked: Zt,
          storyboardSourceNode: er,
          runBlockedReason: Ls,
          showNodeSettings: Se,
          ...oe ? { embedded: !0 } : {},
          ...mn,
          inputContext: Us
        })
      );
    }, z = (T) => {
      const oe = qo.get(T.id), ke = Nt.get(T.sourceNodeId), Ne = !!(ke && In(ke) && be.has(yt(ke)));
      return m(
        "frame",
        T.id,
        [
          T,
          oe,
          ke,
          me[T.id],
          ...k,
          Bn,
          po,
          Un,
          Xt,
          ...T.memberNodeIds.flatMap((Se) => {
            const je = xt.get(Se), gt = Fn.get(Se);
            return [
              me[Se],
              je,
              gt,
              !!(je && be.has(yt(je))),
              !!(gt && be.has(yt(gt)))
            ];
          }),
          Ne
        ],
        () => {
          const Se = ke && In(ke) ? ke : void 0, je = !!Se || Dt(me[T.id]), gt = je ? "" : oe?.blockedReason || "", Wn = ev(
            T,
            Se,
            me,
            ue.nodeById
          ) || (je ? "准备执行" : "");
          return {
            frameId: T.id,
            sourceNodeId: T.sourceNodeId,
            groupCount: T.groupCount + Number(
              T.workNodeIds.some(
                (Ue) => ue.nodeById.get(Ue)?.storyboardItem?.itemType === "video_compose"
              )
            ),
            workNodeCount: T.workNodeCount,
            completedCount: T.completedCount,
            running: je,
            stopping: Ne,
            executionStatus: tv(
              ke,
              me[T.id],
              Ne
            ),
            currentNodeTitle: Wn,
            runBlockedReason: gt,
            groups: nv({
              frame: T,
              edges: u,
              nodeById: ue.nodeById,
              groupMembersById: ue.groupMembersById,
              runBlockedReasonByNodeId: ue.runBlockedReasonByNodeId,
              runningNodes: me,
              activeRunByStartNodeId: Fn,
              stoppingCanvasRunKeys: be,
              hasResult: B,
              onRunGroup: Ut,
              onRunNode: Ze,
              onStopRun: mo,
              onOpenNode: Jt,
              projectNode: (Ue) => D(Ue, !0),
              reuse: m,
              projectionDependencies: (Ue) => [
                ...k,
                ...Ue.flatMap((Ke) => {
                  const Zt = xt.get(Ke.id);
                  return [
                    Zt,
                    !!(Zt && be.has(yt(Zt))),
                    mt.has(Ke.id),
                    Ve.get(Ke.id)
                  ];
                })
              ]
            }),
            settingSource: (() => {
              const Ue = u.filter((Ke) => (Ke.logicalTo || Ke.to) === T.sourceNodeId && Ke.executionMode !== "manual").map((Ke) => Su(a, Ke.logicalFrom || Ke.from)).find(Boolean);
              return Ue ? { title: Ue.title, onOpen: () => Jt(Ue.id) } : void 0;
            })(),
            renderNode: Un,
            onReferenceResult: o ? Xt : void 0,
            onRun: () => Bn(T.id, T.sourceNodeId),
            onStop: Se ? () => po(T.sourceNodeId) : void 0
          };
        }
      );
    }, Q = (T) => {
      const oe = { x: T.x, y: T.y }, ke = fn.has(T.id), Ne = D(T), Se = zt.get(T.id), je = Se ? z(Se) : void 0;
      return m(
        "flow",
        T.id,
        [Ne, je, ke, o],
        () => {
          const gt = je ? { ...Ne, storyboardWorkspace: je } : Ne, Wn = T.type === "group" ? 1 : T.groupId ? 3 : 2, Ue = Aa(T);
          return {
            id: T.id,
            type: "workSpace",
            position: oe,
            data: gt,
            selected: ke,
            className: `ws-flow-node ws-flow-node-${T.type}`,
            draggable: o && (!gt.structureLocked || !!Se),
            deletable: !gt.structureLocked,
            zIndex: Wn,
            ...eb(Ue)
          };
        }
      );
    }, ee = a.filter((T) => !Yt.has(T.id)).map(Q);
    return Ln.retain(Dr), ee;
  }, [
    Fn,
    xt,
    ue,
    Nt,
    Yt,
    o,
    Ln,
    Dr,
    mt,
    a,
    y,
    G,
    me,
    C.length,
    fn,
    de,
    we,
    pe,
    Ut,
    Ze,
    Bn,
    Un,
    Jt,
    mo,
    ct,
    kn,
    po,
    mn,
    zt,
    qo,
    Ve,
    be
  ]), Go = Jy(
    Pr,
    _b
  ), Er = se(() => A.flatMap((m) => {
    if (!m) return [];
    for (const h of Go) {
      const k = h.data;
      if (k.id === m) return [k];
      for (const B of k.storyboardWorkspace?.groups || []) {
        const D = B.results.find(
          (z) => z.nodeId === m
        );
        if (D) return [D.node];
      }
    }
    return [];
  }), [A, Go]);
  fe(() => {
    for (const m of Er) V(m);
  }, [V, Er]);
  const { flowNodes: go, setFlowNodes: $n } = Yy(
    Go,
    $o || wt
  ), Wo = O(
    (m) => {
      o && (rt(""), $e(u.filter((h) => h.id !== m)));
    },
    [$e, u, o]
  ), dt = O(
    (m) => {
      !o || !u.some((h) => h.id === m) || Rt({
        title: "删除连线",
        description: "删除后，上下游节点将不再通过这条连线传递内容。",
        confirmText: "删除",
        tone: "danger",
        onConfirm: () => Wo(m)
      });
    },
    [Wo, u, o, Rt]
  ), Ho = O(
    (m) => {
      if (!o || m.length === 0)
        return;
      const h = Ll(a, m);
      if (h.size === 0)
        return;
      if ([...h].some(
        (D) => mt.has(D)
      )) {
        Xe(
          "脚本托管节点不能单独删除，请编辑分镜脚本或删除整个制作区"
        );
        return;
      }
      const k = m.length === 1 ? m[0] : null, B = m.some((D) => D.type === "group");
      Rt({
        title: k ? `删除「${k.title}」` : `删除 ${h.size} 个节点`,
        description: B ? "会同时删除组内节点，并移除与这些节点相连的连线。" : k ? "会同时移除与该节点相连的连线。" : "会同时移除与这些节点相连的连线。",
        confirmText: "删除",
        tone: "danger",
        onConfirm: () => {
          rt(""), M(m);
        }
      });
    },
    [
      o,
      mt,
      a,
      M,
      Rt
    ]
  ), ze = O(
    (m, h = []) => {
      if (!o || m.length === 0)
        return;
      const k = new Set(
        m.flatMap((T) => T.memberNodeIds)
      ), B = /* @__PURE__ */ new Set([
        ...k,
        ...h.map((T) => T.id)
      ]), D = a.filter((T) => B.has(T.id));
      if (D.length === 0)
        return;
      const z = m.length === 1 && h.every((T) => k.has(T.id)) ? m[0] : null, Q = D.filter(
        (T) => T.type === "group"
      ).length, ee = D.length - Q;
      Rt({
        title: z ? `删除「${z.title}」制作区` : `删除 ${D.length} 个节点`,
        description: z ? `将删除其中 ${Q} 个分组和 ${ee} 个节点，并移除相关连线。已生成素材会归档保留。` : "会同时删除所选制作区内的节点、分组及相关连线；已生成素材会归档保留。",
        confirmText: "删除",
        tone: "danger",
        onConfirm: () => {
          rt(""), M(D, { allowStoryboardFrame: !0 });
        }
      });
    },
    [o, a, M, Rt]
  ), xs = se(
    () => u.filter(
      (m) => yn.has(m.from) && yn.has(m.to) && !Yt.has(m.from) && !Yt.has(m.to)
    ).map((m) => {
      const h = cn(m), k = ue.nodeById.get(
        h.sourceNodeId
      ), B = ue.nodeById.get(
        h.targetNodeId
      ), D = Ki(
        B?.composerDraft,
        h.sourceNodeId,
        Mn.get(h.targetNodeId)
      ), z = !!(Yn(m) === "media" && B?.type === "power" && B.power && (D || ur(k))), Q = Mn.get(
        h.targetNodeId
      ), ee = z && B && Q ? ya(
        B,
        Q,
        h.sourceNodeId
      ) : void 0, T = Js(B), oe = z ? Zp(
        D,
        ee,
        T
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
          purpose: Yn(m),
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
      Mn,
      yn,
      ue.nodeById,
      u,
      Yt
    ]
  );
  fe(() => {
    if (!Ce || !zn || X || l.zoom != null || typeof window > "u")
      return;
    const m = setTimeout(() => {
      Ce.fitView?.({ padding: 0.32, duration: 250, maxZoom: 0.72 });
    }, 150);
    return () => clearTimeout(m);
  }, [zn, Ce, X, l.zoom]), fe(() => {
    if (!Ce || !X || typeof window > "u")
      return;
    const m = a.find(
      (D) => D.id === X.nodeId
    );
    if (!m) {
      L(X);
      return;
    }
    const h = Yt.has(m.id) ? nt.find(
      (D) => D.memberNodeIds.includes(m.id)
    ) : void 0, k = h && a.find((D) => D.id === h.sourceNodeId) || m, B = window.setTimeout(() => {
      const D = { x: k.x, y: k.y }, z = k.type === "power" ? 1.02 : 0.96;
      Ce.setCenter?.(
        D.x + (k.width || 180) / 2,
        D.y + (k.height || 180) / 2,
        { zoom: z, duration: 320 }
      ), tt(z), L(X);
    }, 80);
    return () => window.clearTimeout(B);
  }, [
    Ce,
    tt,
    X,
    Yt,
    a,
    L,
    nt
  ]);
  const hn = O(
    (m) => {
      if (!o)
        return;
      const h = m.map((D) => {
        if (D.type !== "position" || !D.position)
          return D;
        const z = Li(
          a,
          D.id,
          D.position
        );
        return z === D.position ? D : {
          ...D,
          position: z,
          ...D.positionAbsolute ? { positionAbsolute: z } : {}
        };
      });
      $n((D) => ng(h, D));
      const k = new Set(C);
      let B = !1;
      for (const D of m)
        D.type === "select" && (B = !0, D.selected ? (k.delete(D.id), k.add(D.id)) : k.delete(D.id));
      B && N([...k]);
    },
    [o, a, N, C, $n]
  ), wn = O(
    (m) => dl(
      we,
      G,
      Number(de.release?.id || de.project.release_id || 0),
      m
    ),
    [we, G, de.project.release_id, de.release?.id]
  ), on = se(() => {
    const m = new Set(
      u.flatMap((h) => {
        if (Yn(h) !== "media")
          return [];
        const k = cn(h), B = ue.nodeById.get(
          k.sourceNodeId
        ), D = ue.nodeById.get(
          k.targetNodeId
        );
        return D?.type === "power" && D.power && ur(B) ? [D.id] : [];
      })
    );
    for (const h of a)
      h.type === "power" && h.power && (Object.keys(h.composerDraft?.paramBindings || {}).length > 0 || h.composerDraft?.storyboardLyricsSourceNodeId) && m.add(h.id);
    return a.filter((h) => m.has(h.id));
  }, [ue.nodeById, u, a]);
  fe(() => {
    if (on.length === 0)
      return;
    let m = !1;
    return Promise.all(
      on.map(
        async (h) => {
          try {
            const k = await wn(h);
            return [h.id, k.params || []];
          } catch {
            return null;
          }
        }
      )
    ).then((h) => {
      m || An(
        new Map(
          h.filter(
            (k) => !!k
          )
        )
      );
    }), () => {
      m = !0;
    };
  }, [wn, on]);
  const It = O(
    (m, h, k) => {
      const B = a.some((ee) => ee.id === m), D = a.find((ee) => ee.id === h);
      if (!B || !D) {
        Xe("节点已变化，请重新连接");
        return;
      }
      const z = gs(D);
      if (!Qp(
        z,
        k,
        m
      )) {
        Xe("该参数已被其他文本连接占用，请重新选择");
        return;
      }
      const Q = Iu(
        z,
        m,
        k
      );
      $e(
        At(
          a,
          Jn(_e.current, m, h, a)
        ),
        Q !== z ? { draftByNodeId: /* @__PURE__ */ new Map([[D.id, Q]]) } : void 0
      );
    },
    [$e, a]
  ), rn = O(
    (m, h) => {
      const k = a.find((ee) => ee.id === m), B = a.find((ee) => ee.id === h);
      if (!B || !ur(k) || !Js(B)) {
        Xe("节点已变化，请重新连接");
        return;
      }
      const D = gs(B), z = Cu(
        D,
        m
      ), Q = of(_e.current, m, B);
      Q.length !== _e.current.length && rt(""), $e(
        At(
          a,
          Jn(Q, m, h, a)
        ),
        { draftByNodeId: /* @__PURE__ */ new Map([[B.id, z]]) }
      );
    },
    [$e, a]
  );
  fe(() => {
    for (const m of on) {
      const h = Mn.get(m.id);
      if (!h)
        continue;
      const k = u.flatMap((D) => {
        if (Yn(D) !== "media")
          return [];
        const z = cn(D);
        if (z.targetNodeId !== m.id)
          return [];
        const Q = ue.nodeById.get(
          z.sourceNodeId
        );
        return m.composerDraft?.storyboardLyricsSourceNodeId === z.sourceNodeId ? [] : ur(Q) ? [z.sourceNodeId] : [];
      }), B = em(
        k,
        m.composerDraft,
        ul(m, h)
      );
      B && It(
        B.sourceNodeId,
        m.id,
        B.targetParamKey
      );
    }
  }, [
    Mn,
    ue.nodeById,
    It,
    u,
    on
  ]);
  const Or = O(
    async (m) => {
      if (!o)
        return;
      const h = _e.current.find(
        (ee) => ee.id === m
      );
      if (!h)
        return;
      const { sourceNodeId: k, targetNodeId: B } = cn(h), D = a.find((ee) => ee.id === k), z = a.find((ee) => ee.id === B), Q = Ki(
        z?.composerDraft,
        k
      );
      if (!(z?.type !== "power" || !z.power || !Q && !ur(D)))
        try {
          const ee = await wn(z), T = ya(
            z,
            ee.params || [],
            k
          ), oe = Ki(
            z.composerDraft,
            k,
            ee.params || []
          ), ke = Js(z);
          if (An((Se) => {
            const je = new Map(Se);
            return je.set(B, ee.params || []), je;
          }), rt(m), ke) {
            bt({
              sourceNodeId: k,
              targetNodeId: B,
              sourceTitle: D?.title || "上游节点",
              targetTitle: z.title || z.power.name,
              params: T,
              selectedParamKey: oe?.purpose === "param" ? oe.targetParamKey : void 0,
              lyricsAvailable: !0,
              lyricsSelected: oe?.purpose === "storyboard_lyrics",
              editing: !0
            });
            return;
          }
          const Ne = tm(T);
          if (Ne.kind === "unavailable") {
            Xe("当前能力没有可用的文本参数");
            return;
          }
          if (Ne.kind === "automatic") {
            oe?.targetParamKey !== Ne.targetParamKey && It(
              k,
              B,
              Ne.targetParamKey
            );
            return;
          }
          bt({
            sourceNodeId: k,
            targetNodeId: B,
            sourceTitle: D?.title || "上游节点",
            targetTitle: z.title || z.power.name,
            params: Ne.params,
            selectedParamKey: oe?.targetParamKey,
            lyricsAvailable: !1,
            lyricsSelected: !1,
            editing: !0
          });
        } catch (ee) {
          Xe(
            ee instanceof Error ? ee.message : "参数列表加载失败"
          );
        }
    },
    [It, o, wn, a]
  ), Vn = O(
    (m) => {
      Or(m);
    },
    [Or]
  ), [Tt] = q(ah), Fr = se(() => (Tt.update(a, u), Tt), [Tt, a, u]), jn = ne([]), st = se(() => {
    const m = new Map(
      jn.current.map((T) => [T.id, T])
    ), h = Fr.get(v), k = Fr.get(Tn), B = /* @__PURE__ */ new Set([
      ...h,
      ...k
    ]), D = h.size > 0 ? v : k.size > 0 ? Tn : "", z = xs.map((T) => {
      const oe = Gv(
        T,
        ue.nodeById,
        Tn,
        v,
        tn,
        B,
        D
      );
      return Wv(
        T,
        oe,
        dt,
        Vn,
        m.get(T.id)
      );
    }), Q = jn.current, ee = z.length === Q.length && z.every((T, oe) => T === Q[oe]) ? Q : z;
    return jn.current = ee, ee;
  }, [
    xs,
    ue,
    Fr,
    Tn,
    dt,
    Vn,
    tn,
    v
  ]), Ti = se(
    () => [...st, ...Je ? [Je] : []],
    [st, Je]
  ), Ts = O(
    (m) => {
      if (!o)
        return;
      let h = "", k = !1;
      for (const z of m)
        z.type === "select" && (k = !0, z.selected && (h = z.id));
      k && rt(h);
      const B = m.filter(
        (z) => z.type !== "select"
      );
      if (B.length === 0)
        return;
      const D = og(B, st);
      $e(
        nm(
          _e.current,
          new Set(st.map((z) => z.id)),
          Ov(D)
        )
      );
    },
    [$e, st, o]
  ), Br = xe((m, h, k) => {
    if (!a.some((D) => D.id === m) || !a.some((D) => D.id === h)) {
      Xe("节点已变化，请重新连接");
      return;
    }
    const B = Jn(_e.current, m, h, a, k.mediaUsage);
    $e(
      At(a, B),
      k.draft ? { draftByNodeId: /* @__PURE__ */ new Map([[h, k.draft]]) } : void 0
    );
  }), Ct = xe(
    async (m, h) => {
      const k = _e.current;
      if (k.some((oe) => (oe.logicalFrom || oe.from) === m && (oe.logicalTo || oe.to) === h)) return;
      const B = a.find((oe) => oe.id === m), D = a.find((oe) => oe.id === h), z = { source: B, target: D, nodes: a, edges: k, items: pe };
      let Q = wr(z), ee;
      if (D && Q.kind === "form") {
        try {
          ee = (await wn(D)).params;
        } catch (oe) {
          Xe(Xs(oe, "参数读取失败，未建立连线"));
          return;
        }
        if (!Wt.current) return;
        Q = wr({ ...z, edges: _e.current, params: ee });
      }
      if (Q.kind === "invalid" || Q.kind === "form" || !B || !D) {
        Xe(Q.kind === "invalid" ? Q.reason : "节点已变化，请重新连接");
        return;
      }
      Q.kind === "text" && ee && An((oe) => new Map(oe).set(D.id, ee));
      const T = cl(Q);
      if (!T && Q.kind !== "direct") {
        bt({
          sourceNodeId: m,
          targetNodeId: h,
          sourceTitle: B.title,
          targetTitle: D.title,
          params: Q.kind === "text" ? Q.params : Q.options,
          mediaForm: Q.kind === "media" ? ee : void 0,
          mediaTargetModelId: Q.kind === "media" ? D.composerDraft?.selectedTargetId : void 0,
          lyricsAvailable: Q.kind === "text" && Q.lyricsAvailable,
          lyricsSelected: !1,
          editing: !1
        });
        return;
      }
      if (T?.kind === "text")
        It(m, h, T.key);
      else if (T?.kind === "lyrics")
        rn(m, h);
      else {
        const oe = xa(Q, T, B, D);
        oe && Br(m, h, oe);
      }
    }
  ), Yo = O(
    (m) => {
      const h = pt;
      if (h) {
        if (bt(null), h.mediaForm) {
          const k = a.find((Q) => Q.id === h.sourceNodeId), B = a.find((Q) => Q.id === h.targetNodeId);
          if (!k || !B || B.composerDraft?.selectedTargetId !== h.mediaTargetModelId) {
            Xe("节点或模型已变化，请重新连接");
            return;
          }
          const D = wr({ source: k, target: B, nodes: a, edges: _e.current, items: pe, params: h.mediaForm }), z = xa(D, { kind: "media", key: m }, k, B);
          if (!z) {
            Xe(D.kind === "invalid" ? D.reason : "该用途已不可用，请重新连接");
            return;
          }
          Br(k.id, B.id, z);
          return;
        }
        It(
          h.sourceNodeId,
          h.targetNodeId,
          m
        );
      }
    },
    [pe, Br, It, a, pt]
  ), zr = O(() => {
    const m = pt;
    m?.lyricsAvailable && (bt(null), rn(
      m.sourceNodeId,
      m.targetNodeId
    ));
  }, [rn, pt]), Ms = O(() => {
    bt(null);
  }, []), Ur = O(
    (m) => {
      o && (Ht.current = !0, !(!m.source || !m.target || m.source === m.target) && Ct(
        m.source || "",
        m.target || ""
      ));
    },
    [Ct, o]
  ), vn = O(
    (m, h) => {
      if (!o)
        return;
      const k = String(h?.nodeId || "");
      k && (Pn.current = !0, N([]), vt(null)), Dn.current = k ? {
        nodeId: k,
        handleId: h?.handleId || null,
        handleType: h?.handleType || null
      } : null, Ht.current = !1, rt("");
    },
    [o, N]
  ), As = O(
    (m) => {
      if (!o) {
        Dn.current = null, Ht.current = !1;
        return;
      }
      const h = Dn.current;
      if (Dn.current = null, h?.nodeId && typeof window < "u" && window.setTimeout(() => {
        Pn.current = !1;
      }, 0), Ht.current) {
        Ht.current = !1;
        return;
      }
      if (!h?.nodeId)
        return;
      const k = Yv(m);
      k && (pn.current = !0, I(
        k,
        Zr(Ce, k),
        h
      ));
    },
    [Ce, o, I]
  ), Ds = O(
    (m, h) => {
      o && (m.preventDefault(), m.stopPropagation(), vt(null), N([]), rt(h.id));
    },
    [o, N]
  );
  fe(() => {
    if (!tn || typeof window > "u")
      return;
    function m(h) {
      !o || !Yd(h) || (h.preventDefault(), dt(tn));
    }
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [o, dt, tn]), fe(() => {
    if (C.length === 0 || tn || typeof window > "u")
      return;
    function m(h) {
      if (!o || !Yd(h))
        return;
      const k = a.filter(
        (D) => fn.has(D.id)
      ), B = C.map((D) => zt.get(D)).filter((D) => !!D);
      if (!(k.length === 0 && B.length === 0)) {
        if (h.preventDefault(), B.length > 0) {
          ze(B, k);
          return;
        }
        Ho(k);
      }
    }
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, [
    o,
    a,
    Ho,
    ze,
    tn,
    C.length,
    C,
    fn,
    zt
  ]);
  const H = O((m) => {
    xr(
      (h) => Kv(h, m) ? h : m
    );
  }, []), Mi = O(
    (m) => {
      if (!o)
        return !1;
      const h = a.find(
        (B) => B.id === m.source
      ), k = a.find(
        (B) => B.id === m.target
      );
      return ka(h, k);
    },
    [o, a]
  ), Lr = O(
    (m, h) => {
      if (!o)
        return;
      if (zt.has(h.id)) {
        H(null);
        return;
      }
      if (mt.has(h.id)) {
        H(null);
        return;
      }
      const k = ue.nodeById.get(h.id);
      if (!k) {
        H(null);
        return;
      }
      const B = Li(
        a,
        h.id,
        h.position
      ), D = B === h.position ? h : { ...h, position: B };
      if (k.type === "group") {
        const T = h.position.x - k.x, oe = h.position.y - k.y;
        $n(
          (ke) => ke.map((Ne) => {
            const Se = ue.nodeById.get(Ne.id);
            return Se?.groupId !== k.id ? Ne : {
              ...Ne,
              position: {
                x: Se.x + T,
                y: Se.y + oe
              }
            };
          })
        ), H(null);
        return;
      }
      if (st.some(
        (T) => T.source === h.id || T.target === h.id
      )) {
        H(null);
        return;
      }
      const Q = qv(
        D,
        go,
        a
      );
      if (!Q) {
        H(null);
        return;
      }
      const ee = Vv(
        k,
        Q.domainNode
      );
      if (!ee) {
        H(null);
        return;
      }
      H(jv(ee));
    },
    [
      ue.nodeById,
      st,
      go,
      o,
      mt,
      a,
      $n,
      zt,
      H
    ]
  ), $r = O(
    (m, h) => {
      if (!o) {
        kt(""), H(null);
        return;
      }
      if (zt.has(h.id)) {
        const z = Yc(
          a,
          h.id,
          h.position
        );
        z !== a && re(z), kt(""), H(null);
        return;
      }
      if (mt.has(h.id)) {
        kt(""), H(null);
        return;
      }
      const k = a.find((z) => z.id === h.id);
      let B = !1;
      if (k) {
        const z = Li(
          a,
          h.id,
          h.position
        ), Q = Yc(a, h.id, z), ee = oi(
          Q,
          h.id,
          z
        );
        B = (k.groupId || "") !== (ee.find((oe) => oe.id === k.id)?.groupId || ""), ee !== a && re(ee);
        const T = At(ee, u);
        sf(u, T) || $e(T);
      }
      if (kt(""), B) {
        H(null);
        return;
      }
      if (!Je) {
        H(null);
        return;
      }
      st.some(
        (z) => z.source === Je.source && z.target === Je.target
      ) || Ct(
        Je.source,
        Je.target
      ), H(null);
    },
    [
      u,
      Ct,
      $e,
      st,
      o,
      mt,
      re,
      a,
      Je,
      zt,
      H
    ]
  ), W = O(
    (m) => {
      !o || m.button !== 2 || (nn.current = !1, bw(m.target) && (En.current = {
        pointerId: m.pointerId,
        start: { x: m.clientX, y: m.clientY },
        baseNodeIds: m.ctrlKey || m.metaKey ? [...C] : [],
        moved: !1,
        contextMenuHandled: !1
      }, m.preventDefault(), m.stopPropagation(), m.currentTarget.setPointerCapture?.(m.pointerId)));
    },
    [o, C]
  ), sn = O(
    (m) => {
      I(m, Zr(Ce, m));
    },
    [Ce, I]
  ), Vr = O(
    (m) => {
      const h = En.current;
      !o || !h && !nn.current || (m.preventDefault(), m.stopPropagation(), nn.current = !1, h && (h.contextMenuHandled = !0));
    },
    [o]
  ), Ai = O(
    (m) => {
      const h = En.current;
      if (!h || h.pointerId !== m.pointerId || !Ce || !Wt.current)
        return;
      const k = m.clientX - h.start.x, B = m.clientY - h.start.y;
      if (!h.moved && Math.hypot(k, B) < 5)
        return;
      h.moved = !0, m.preventDefault(), m.stopPropagation();
      const D = Wt.current.getBoundingClientRect();
      uo(
        Nw(
          h.start,
          {
            x: m.clientX,
            y: m.clientY
          },
          D
        )
      );
      const z = Iw(
        a,
        Zr(Ce, h.start),
        Zr(Ce, {
          x: m.clientX,
          y: m.clientY
        })
      );
      N(Cw(h.baseNodeIds, z)), rt(""), vt(null);
    },
    [Ce, a, N]
  ), ye = O(
    (m) => {
      const h = En.current;
      if (!h || h.pointerId !== m.pointerId)
        return;
      En.current = null, m.currentTarget.hasPointerCapture?.(m.pointerId) && m.currentTarget.releasePointerCapture(m.pointerId), uo(null);
      const k = !h.moved && m.type === "pointerup";
      nn.current = !k && !h.contextMenuHandled, m.preventDefault(), m.stopPropagation(), k && h.contextMenuHandled && sn({
        x: m.clientX,
        y: m.clientY
      });
    },
    [sn]
  ), yo = O(
    (m) => {
      if (o) {
        if (pn.current) {
          pn.current = !1;
          return;
        }
        N([]), rt(""), vt(null), !(!("detail" in m) || m.detail !== 2) && (m.preventDefault(), m.stopPropagation(), sn({ x: m.clientX, y: m.clientY }));
      }
    },
    [o, N, sn]
  ), Di = O(
    (m) => {
      if (o) {
        if (m.preventDefault(), m.stopPropagation(), nn.current) {
          nn.current = !1;
          return;
        }
        sn({ x: m.clientX, y: m.clientY });
      }
    },
    [o, sn]
  ), Pi = O(
    (m, h) => {
      o && (m.preventDefault(), m.stopPropagation(), rt(""), fn.has(h.id) || N([h.id]), vt({
        nodeId: h.id,
        x: m.clientX,
        y: m.clientY
      }));
    },
    [o, N, fn]
  ), Ie = un && a.find((m) => m.id === un.nodeId) || null, Kn = un && zt.get(un.nodeId) || null, ho = !!(Ie && mt.has(Ie.id)), wo = Ie && tb(Ie), vo = Ie && a.find(
    (m) => m.id === kh(a, Ie)
  ) || null, Jo = Ie ? { x: Ie.x, y: Ie.y } : void 0;
  function it() {
    vt(null);
  }
  function Ps() {
    wo && (re(
      a.map((m) => m.id === wo.id ? wo : m)
    ), it());
  }
  function Xo() {
    if (!(!o || !Ie)) {
      if (ho) {
        Xe("脚本托管节点不能复制，请在分镜脚本中修改结构"), it();
        return;
      }
      x(
        Ie,
        Jo ? { x: Jo.x + 34, y: Jo.y + 34 } : void 0
      ), it();
    }
  }
  function Mt() {
    if (!o || !Ie && !Kn)
      return;
    if (Kn) {
      const h = Kn;
      it(), ze([h]);
      return;
    }
    if (!Ie)
      return;
    if (ho) {
      Xe(
        "脚本托管节点不能单独删除，请编辑分镜脚本或删除整个制作区"
      ), it();
      return;
    }
    const m = Ie;
    it(), Ho([m]);
  }
  function St() {
    Ie && (P(Ie), it());
  }
  function an() {
    vo && (P(
      vo,
      Nl(Ie)
    ), it());
  }
  function ot() {
    if (!Ie)
      return;
    const m = dy(Ie, a);
    if (!m) {
      it();
      return;
    }
    Oe(Ie.id, m), it();
  }
  const jr = O(() => {
    Ce?.fitView?.({ padding: 0.32, duration: 260, maxZoom: 0.9 });
  }, [Ce]), qn = O(
    (m) => {
      const h = So(m);
      tt(h), Ce?.zoomTo?.(h, { duration: 120 });
    },
    [Ce, tt]
  ), Es = O(() => {
    const m = So(qt + 0.12);
    tt(m), Ce?.zoomIn?.({ duration: 140 });
  }, [Ce, tt, qt]), Os = O(() => {
    const m = So(qt - 0.12);
    tt(m), Ce?.zoomOut?.({ duration: 140 });
  }, [Ce, tt, qt]), Zo = O(() => {
    if (o) {
      if (Pn.current) {
        Pn.current = !1;
        return;
      }
      rt(""), vt(null);
    }
  }, [o]), Fs = O(
    (m, h) => {
      o && kt(h.id);
    },
    [o]
  ), Ei = O((m, h) => {
    Lo(h.id);
    const k = h.type === "workSpace" ? h.data.sourceNode : null;
    k && Da(k) && Mm();
  }, []), Bs = O(() => {
    Lo("");
  }, []), Gn = O(
    (m) => {
      const h = m;
      Uo(h), l.x != null && l.y != null && l.zoom != null ? (h.setViewport?.({
        x: l.x,
        y: l.y,
        zoom: l.zoom
      }), tt(l.zoom)) : tt(h.getZoom?.() || 1);
    },
    [tt, l.x, l.y, l.zoom]
  ), Oi = O(
    (m, h) => {
      Rs(h.zoom);
    },
    [Rs]
  ), Qo = O(
    (m, h) => {
      tt(h.zoom), $({
        x: h.x,
        y: h.y,
        zoom: h.zoom
      });
    },
    [tt, $]
  ), bo = O(() => {
    io((m) => !m);
  }, []), Qe = O(() => {
    xi((m) => !m);
  }, []), Kr = [
    "ws-canvas-wrap",
    $o ? "is-dragging" : "",
    Tr ? "is-selecting" : "",
    wt ? "is-resizing" : "",
    o ? "is-interactive" : "is-passive",
    n === "result" ? "is-result-mode" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ U(
    "section",
    {
      ref: Wt,
      className: Kr,
      style: hb(qt),
      onPointerDownCapture: W,
      onPointerMoveCapture: Ai,
      onPointerUpCapture: ye,
      onPointerCancelCapture: ye,
      onContextMenuCapture: Vr,
      children: [
        /* @__PURE__ */ f(
          Xn,
          {
            message: Ss,
            onDismiss: () => Xe(""),
            floating: !0
          }
        ),
        /* @__PURE__ */ f(Gm, { root: Wt, children: /* @__PURE__ */ f(
          rg,
          {
            nodes: go,
            edges: Ti,
            onlyRenderVisibleElements: !0,
            defaultViewport: l.x != null && l.y != null && l.zoom != null ? { x: l.x, y: l.y, zoom: l.zoom } : void 0,
            nodeTypes: Sw,
            edgeTypes: Rw,
            onNodesChange: hn,
            onEdgesChange: Ts,
            onConnect: Ur,
            onConnectStart: vn,
            onConnectEnd: As,
            isValidConnection: Mi,
            connectionLineStyle: kw,
            onEdgeClick: Ds,
            onNodeClick: Zo,
            onNodeContextMenu: Pi,
            onNodeDragStart: Fs,
            onNodeDrag: Lr,
            onNodeDragStop: $r,
            onNodeMouseEnter: Ei,
            onNodeMouseLeave: Bs,
            onInit: Gn,
            onMove: Oi,
            onMoveEnd: Qo,
            onPaneClick: yo,
            onPaneContextMenu: Di,
            nodesDraggable: o,
            nodesConnectable: o,
            nodesFocusable: o,
            edgesFocusable: o,
            elementsSelectable: o,
            deleteKeyCode: null,
            multiSelectionKeyCode: Tw,
            panOnDrag: o,
            panOnScroll: !1,
            zoomOnScroll: o,
            zoomOnPinch: o,
            snapToGrid: ln,
            snapGrid: xw,
            zoomOnDoubleClick: !1,
            minZoom: 0.35,
            maxZoom: 1.45,
            defaultEdgeOptions: Mw,
            fitView: l.zoom == null,
            fitViewOptions: Aw,
            children: o && Vo && a.length > 0 ? /* @__PURE__ */ f(
              sg,
              {
                position: "bottom-left",
                pannable: !0,
                zoomable: !0,
                nodeColor: Tb
              }
            ) : null
          }
        ) }),
        Tr ? /* @__PURE__ */ f(
          "div",
          {
            className: "ws-canvas-selection-marquee",
            style: Tr,
            "aria-hidden": "true"
          }
        ) : null,
        /* @__PURE__ */ f(
          Gy,
          {
            canvasCount: s,
            activeCanvasName: r,
            canvasManagerOpen: i,
            showViewTools: o,
            showMiniMap: Vo,
            snapToGrid: ln,
            zoom: qt,
            onOpenCanvasManager: c,
            onToggleMiniMap: bo,
            onToggleSnap: Qe,
            onReset: jr,
            onZoomIn: Es,
            onZoomOut: Os,
            onZoomChange: qn
          }
        ),
        o && a.length === 0 ? /* @__PURE__ */ U("div", { className: "ws-empty-note", role: "note", children: [
          /* @__PURE__ */ U("span", { className: "ws-empty-action", children: [
            /* @__PURE__ */ f(Au, { size: 16 }),
            /* @__PURE__ */ f("strong", { children: "双击屏幕" })
          ] }),
          /* @__PURE__ */ f("span", { className: "ws-empty-copy", children: "画布自由生成" })
        ] }) : null,
        o && un && (Ie || Kn) ? /* @__PURE__ */ f(
          qy,
          {
            point: un,
            canShowDetail: !!(Ie && Ot(Ie)),
            canCopy: !!(Ie && !ho),
            canDelete: !!(Kn || !ho),
            canEditStructure: !!(vo && vo.id !== Ie?.id),
            canResetStoryboardPrompt: !!(Ie && Wu(Ie)),
            onClose: it,
            onCopy: Xo,
            onDelete: Mt,
            onDetail: St,
            onEditStructure: an,
            onResetStoryboardPrompt: ot,
            onRestoreAutoSize: wo ? Ps : void 0
          }
        ) : null,
        pt ? /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载参数绑定", overlay: !0 }),
            children: /* @__PURE__ */ f(
              Ru,
              {
                sourceTitle: pt.sourceTitle,
                targetTitle: pt.targetTitle,
                params: pt.params,
                media: !!pt.mediaForm,
                selectedParamKey: pt.selectedParamKey,
                lyricsAvailable: pt.lyricsAvailable,
                lyricsSelected: pt.lyricsSelected,
                editing: pt.editing,
                onClose: Ms,
                onSelect: Yo,
                onSelectLyrics: zr
              }
            )
          }
        ) : null
      ]
    }
  );
});
function Bw({
  request: e,
  onClose: t,
  onError: n
}) {
  const [o, s] = q(!1);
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
function Ld(e, t) {
  return Object.keys(t).length === 0 ? e : {
    ...e,
    nodes: e.nodes.map((n) => {
      const o = t[n.id];
      return o ? { ...n, ...o } : n;
    })
  };
}
function zw(e, t, n) {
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
function $l(e, t, n, o = e.length) {
  const s = Math.min(
    Ro,
    Math.max(2, e.length, o)
  );
  return {
    type: "storyboard_grid",
    version: Math.max(1, Number(t?.version || 1)),
    title: Ee(t?.title, n, "宫格图片"),
    summary: t?.summary || "",
    frames: Array.from(
      { length: s },
      (r, i) => e[i] ? jl(e[i], i) : Vl(i)
    )
  };
}
function Uw(e, t, n, o) {
  if (t < 0 || t >= Ro || (e?.frames.length || 0) > Ro)
    return null;
  const s = e || $l([], null, o, t + 1), r = Math.min(
    Ro,
    Math.max(2, s.frames.length, t + 1)
  ), i = jl(n, t);
  return {
    ...s,
    frames: Array.from(
      { length: r },
      (c, a) => s.frames[a] || Vl(a)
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
function Vl(e) {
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
function jl(e, t) {
  const n = t + 1;
  return {
    id: `frame-${String(n).padStart(2, "0")}`,
    order: n,
    title: e.name || `画面 ${String(n).padStart(2, "0")}`,
    description: "",
    prompt: "",
    status: "success",
    image: mu(e.version?.content, "image")[0] || "",
    error: "",
    assetID: e.libraryType === "asset" ? e.id : 0,
    assetVersionID: e.libraryType === "asset" ? e.versionID : 0
  };
}
function Qn(e, t, n) {
  const o = De(t, "asset"), s = Fo(o) ? Qr(o) : void 0, r = Pt(
    De(t, "output"),
    De(t, "asset", "version", "content"),
    De(t, "version", "content"),
    De(t, "result", "output"),
    De(t, "result", "asset", "version", "content"),
    De(t, "data", "output"),
    De(t, "data", "content"),
    De(t, "data", "result"),
    De(t, "data")
  ), i = e.type === "agent" && r != null ? Le(r) : li(r) || Ft(r), c = e.type === "power" && eo(e.power, e.kind, e.outputType).viewMode === "storyboard" ? _t([
    r,
    De(t, "asset", "version", "content"),
    De(t, "version", "content"),
    De(t, "result"),
    i
  ]) : null, a = e.type === "power" && Ap(e.power, e.kind, e.outputType) ? za([
    r,
    De(t, "asset", "version", "content"),
    De(t, "version", "content"),
    De(t, "result"),
    i
  ]) : null, u = Ee(
    String(De(t, "asset", "kind") || ""),
    String(De(t, "kind") || ""),
    _i(e, i)
  ), l = no(i, u), y = Lt(i, ""), v = e.type === "power" && eo(e.power, e.kind, e.outputType).viewMode === "writing" ? [s?.version?.content, r, i].map(
    (x) => wp(x)?.document || aa(x)
  ).find(Boolean) : null, C = Ee(
    v?.title,
    a?.title,
    c?.title
  ), N = Jr(n), I = Jr(a?.summary) || Jr(c?.summary) || Jr(l.text) || Jr(y) || (N ? `已按提示生成：${N}` : "生成完成");
  return {
    ...C && e.titleMode === "auto" ? { title: C } : {},
    description: I,
    resultRef: Xa(t),
    resultOutput: a || c || i,
    asset: s || e.asset,
    kind: s?.kind || e.power?.kind || e.kind
  };
}
function Jr(e) {
  const t = Ee(e);
  return _n(t) ? "" : t;
}
function mr(e, t) {
  const n = t.version?.content;
  return {
    ...Qn(
      e,
      {
        asset: t,
        output: n
      },
      Bg(n)
    ),
    asset: t
  };
}
function gs(e) {
  return Oa(e.composerDraft);
}
function Lw(e) {
  const t = gs(e);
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
function bc(e, t) {
  const n = dh(e, t);
  return {
    ...n,
    id: $w(e, t, n.id)
  };
}
function $w(e, t, n) {
  const o = Number(t.approval?.id || 0);
  if (o > 0)
    return `${e.id}:${o}`;
  const s = String(t.interaction?.interaction?.id || "");
  if (s)
    return `${e.id}:${s}`;
  const r = si({
    title: t.title,
    fields: (t.fields || []).map((i) => i.key),
    content: t.approval?.content
  });
  return r ? `${e.id}:feedback:${Xl(r)}` : n;
}
function Na(e, t) {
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
const Ia = 3e3, Vw = 80;
async function Zi(e) {
  e.consumerSignal?.throwIfAborted();
  const t = mv(e.startNode.id), n = /* @__PURE__ */ new Set();
  let o = "0-0";
  const s = {
    id: e.canvasId,
    name: "",
    sort: 0,
    status: 1,
    assetCateId: Number(e.assetCate.id || 0),
    nextNodeNo: Po(e.nodes),
    nodes: e.nodes,
    edges: e.edges,
    viewport: e.viewport || {},
    updatedAt: e.canvasUpdatedAt
  };
  await e.flushCanvasSave?.(s), e.consumerSignal?.throwIfAborted();
  let r = await up({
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
  e.consumerSignal?.throwIfAborted(), Ca(e, Eo(r));
  for (let i = 0; i < 8; i += 1) {
    const c = await jw(
      e,
      r,
      o,
      (l) => {
        Ql(
          e,
          l,
          n
        ), Wl(e, l);
      },
      (l) => {
        o = l;
      }
    );
    e.canvasRun = c, Ca(e, c), ss(e, c);
    const a = Number(c.executed || 0);
    !e.singleNode && e.patchStartNodeResult !== !1 && e.onNodeResult(
      e.startNode.id,
      Qv(
        c,
        Sv(c, a)
      )
    );
    const u = String(c.status || "").toLowerCase();
    if (u !== "waiting") {
      if (Ic(e, c), u === "fail" || u === "error")
        throw new Error(Nu(c));
      if (u === "canceled" || u === "cancelled")
        throw new Error("画布运行已取消");
      return;
    }
    await hv(e, c), r = {
      ...c,
      status: "running",
      pending_node: null
    };
  }
  throw new Error("画布运行多次等待反馈，请稍后继续");
}
function Ca(e, t) {
  const n = {
    ...t,
    canvas_id: Number(t.canvas_id || e.canvasId),
    asset_cate_id: Number(t.asset_cate_id || e.assetCate.id || 0),
    start_node_id: String(t.start_node_id || e.startNode.id),
    execution_scope: String(t.execution_scope || e.executionScope || "")
  };
  e.canvasRun = n, e.onCanvasRunChange?.(n);
}
async function jw(e, t, n, o, s) {
  e.consumerSignal?.throwIfAborted();
  let r = Sa(
    e,
    Eo(t)
  );
  if (o(r.node_results || []), ss(e, r), r.status !== "running" && r.status !== "pending")
    return r;
  const i = String(r.request_id || "");
  if (!i) return r;
  const c = new AbortController();
  let a = !1, u = n, l, y;
  const v = new Promise((P, A) => {
    l = P, y = A;
  }), C = () => {
    a || (a = !0, y(e.consumerSignal?.reason)), c.abort();
  }, N = (P) => {
    if (a || e.consumerSignal?.aborted) return;
    const A = Nc(r, P);
    if (r = A.detailsPending ? A : Sa(e, A), Ca(e, r), r.detailsPending) {
      ss(e, r), Cn(r.status) && (ns(e, Do(r), !1), Ic(e, r), c.abort());
      return;
    }
    o(r.node_results || []), ss(e, r), !(r.status === "running" || r.status === "pending") && (a = !0, l(r), c.abort());
  }, I = e.subscribeRun(i, N);
  e.consumerSignal?.addEventListener("abort", C, {
    once: !0
  }), e.consumerSignal?.aborted && C();
  const x = {
    ...e,
    canUpdateNode: (P) => !c.signal.aborted && !e.consumerSignal?.aborted && !rs(r).has(P) && at(e, r, P)
  };
  (async () => {
    for (; !c.signal.aborted; ) {
      try {
        const P = await Kw(
          e,
          i,
          u,
          (A) => {
            if (a || e.consumerSignal?.aborted) return;
            A.stream_id && (u = A.stream_id, s(u)), ns(
              x,
              Do(r),
              !1
            );
            const V = ql(A, e);
            if (V) N(V);
            else {
              const j = String(
                A.output?.node_key || A.output?.node_id || ""
              );
              (!j || at(e, r, j)) && Gl(x, A);
            }
          },
          c.signal
        );
        P && N(P);
      } catch {
        if (c.signal.aborted) return;
      }
      if (c.signal.aborted) return;
      ns(
        x,
        Do(r),
        !0
      ), await Kl(
        Ia,
        c.signal
      );
    }
  })().catch((P) => {
    c.signal.aborted && r.detailsPending && Cn(r.status) || a || (a = !0, y(P));
  });
  try {
    return await v;
  } finally {
    I(), e.consumerSignal?.removeEventListener("abort", C), c.abort(), e.consumerSignal?.aborted || e.runningNodeBatcher?.flush();
  }
}
function ns(e, t, n) {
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
function Kl(e, t) {
  return new Promise((n, o) => {
    const s = () => {
      window.clearTimeout(r), t?.removeEventListener("abort", s), o(t?.reason);
    }, r = window.setTimeout(() => {
      t?.removeEventListener("abort", s), n();
    }, e);
    t?.addEventListener("abort", s, { once: !0 }), t?.aborted && s();
  });
}
async function Kw(e, t, n, o, s) {
  let r = null;
  return await ku({
    projectId: e.projectId,
    requestId: t,
    lastId: n,
    signal: s,
    onFrame: (i) => {
      if (o(i), String(i.type || "").toLowerCase() === "result") {
        if (qw(i))
          throw new Error(i.msg || "画布流返回失败");
        r = Sa(
          e,
          Eo(i.output || {})
        );
      }
    }
  }), r;
}
function qw(e) {
  return Number(e.status || 0) === 2;
}
function Sa(e, t) {
  if (!e.singleNode || Gw(e))
    return t;
  const n = (t.node_results || []).find(
    (a) => a.node_key === e.startNode.id
  ), o = String(t.status || n?.status || "");
  if (n && (o !== "waiting" || t.pending_node))
    return t;
  const s = Ww(t), r = Pt(n?.output, t.output), i = {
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
    approval: Pt(n?.approval, s),
    interaction: Pt(
      n?.interaction,
      Ao(n?.result),
      Ao(t.pending_node),
      Ao(t.output)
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
function Gw(e) {
  return e.singleNode && e.startNode.type === "group";
}
function Ww(e) {
  const t = mi(e.output), n = mi(t.data);
  return (Array.isArray(e.approvals) ? e.approvals : Array.isArray(t.approvals) ? t.approvals : Array.isArray(n.approvals) ? n.approvals : []).find(
    (s) => Fo(s) && (s.status === "pending" || s.decision === "pending")
  );
}
function ql(e, t) {
  if (String(e.type || "").toLowerCase() === "result")
    return Eo(e.output || {});
  const n = e.output || {}, o = String(n.event || "");
  if (String(n.scope || "") === "canvas_child" && o !== "waiting" || o !== "node_finished" && o !== "waiting")
    return null;
  const s = Hw(n, {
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
function Hw(e, t = {}) {
  const n = String(e.node_key || e.node_id || "");
  if (!n)
    return null;
  const o = e.output, s = Fo(o) ? o : {}, r = im(s, n);
  if (!r)
    return null;
  const i = r;
  return t.requireDisplayableResult && !Jw(e, i, t.node) ? null : {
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
    approval: Pt(
      r.approval,
      Yw(e, i)
    ),
    interaction: Pt(
      e.interaction,
      r.interaction,
      Ao(r)
    ),
    persists_result: !!(e.persists_result || r.persists_result),
    agent_run_id: Number(
      e.agent_run_id || r.agent_run_id || s.agent_run_id || 0
    ),
    runTiming: am(
      Pt(e.run_timing, r.runTiming, s.run_timing)
    )
  };
}
function Yw(e, t) {
  const n = mi(t.result), o = Pt(
    e.approval,
    t.approval,
    n.approval
  );
  if (o && typeof o == "object")
    return o;
  const s = Number(
    Pt(
      e.approval_id,
      t.approval_id,
      n.approval_id
    ) || 0
  );
  return s > 0 ? { id: s } : void 0;
}
function Ao(e, t = 0) {
  if (!e || typeof e != "object" || Array.isArray(e) || t > 6)
    return;
  const n = e;
  if (n.interaction && typeof n.interaction == "object" && !Array.isArray(n.interaction))
    return n.interaction;
  for (const s of ["result", "pending_node"]) {
    const r = Ao(n[s], t + 1);
    if (r)
      return r;
  }
  const o = Array.isArray(n.node_results) ? n.node_results : [];
  for (const s of o) {
    const r = Ao(s, t + 1);
    if (r)
      return r;
  }
}
function Jw(e, t, n) {
  if (e.persists_result || String(e.node_type || "") !== "function")
    return !0;
  const s = String(
    e.function_key || t.function_key || n?.functionOption?.key || ""
  ), r = vs(s);
  return r?.runsInBackend && !r.persistsResult ? !0 : !!(t.asset || t.version || De(t, "asset", "version") || De(t, "data", "asset") || De(t, "data", "version"));
}
function Gl(e, t) {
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
            ...ja(i),
            nodeId: s,
            title: String(n.node_name || n.node_key || s),
            startedAt: $a({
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
        const c = $d(n.output), a = String(n.node_type || "").toLowerCase(), u = a === "power", l = a === "agent", y = $d(c.meta), v = cm(
          Pt(
            y.estimated_duration_ms,
            y.estimatedDurationMs
          )
        ), C = {
          ...i,
          progress: Math.max(i.progress, 72),
          estimatedDurationMs: v || i.estimatedDurationMs
        };
        return {
          ...u ? xh(C, c) : C,
          agent: l ? Ym(i.agent, c) : i.agent
        };
      };
      e.runningNodeBatcher ? e.runningNodeBatcher.enqueue(s, r) : e.setRunningNode((i) => {
        const c = r(i[s]);
        return c === i[s] ? i : c ? { ...i, [s]: c } : xu(i, s);
      });
    }
  }
}
function Xw(e, t, n, o) {
  const s = ql(t), r = t.output || {}, i = String(r.event || ""), c = String(r.node_key || r.node_id || "");
  return !c || n.size > 0 && !n.has(c) || o.has(c) ? s : i === "node_finished" ? (o.add(c), e.runningNodeBatcher?.flush(), s) : (Gl(e, t), s);
}
function $d(e) {
  return !e || typeof e != "object" || Array.isArray(e) ? {} : e;
}
function Nc(e, t) {
  if (e.request_id && t.request_id && e.request_id !== t.request_id || e.run_id && t.run_id && e.run_id !== t.run_id || Cn(e.status) && !Cn(t.status))
    return e;
  const n = [...e.node_results || []], o = /* @__PURE__ */ new Map();
  n.forEach((s, r) => {
    const i = yi(s);
    o.has(i) || o.set(i, r);
  });
  for (const s of t.node_results || []) {
    const r = yi(s), i = o.get(r);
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
function Wl(e, t) {
  if (!e.setRunningNode)
    return;
  const n = t.filter(
    (o) => Cn(o.status) && at(e, e.canvasRun, o.node_key)
  );
  n.length !== 0 && (e.setRunningNode(
    (o) => Zw(e, o, n)
  ), os(
    e,
    n.map((o) => o.node_key),
    650
  ));
}
function os(e, t, n, o = e.canvasRun) {
  const s = /* @__PURE__ */ new Map();
  e.setRunningNode?.((r) => {
    for (const i of t) {
      const c = r[i];
      c && (c.status === "success" || c.status === "error") && at(e, o, i) && s.set(i, c);
    }
    return r;
  }), window.setTimeout(() => {
    e.setRunningNode?.((r) => {
      let i = r;
      for (const [c, a] of s)
        r[c] !== a || !at(e, o, c) || (i === r && (i = { ...r }), delete i[c]);
      return i;
    });
  }, n);
}
function Zw(e, t, n) {
  let o = !1;
  const s = { ...t };
  for (const r of n) {
    const i = r.node_key;
    if (!at(e, e.canvasRun, i)) continue;
    const c = e.nodes.find((u) => u.id === i);
    if (r.status === "canceled") {
      s[i] && (delete s[i], o = !0);
      continue;
    }
    if (r.status === "waiting") {
      s[i] = {
        nodeId: i,
        title: c?.title || i,
        startedAt: $a({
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
      agent: c?.type === "agent" ? Hm(r.output) : a.agent
    }, o = !0);
  }
  return o ? s : t;
}
function Ic(e, t, n) {
  if (!e.setRunningNode || t.status === "running" || t.status === "pending" || t.status === "waiting")
    return;
  if (t.status === "canceled") {
    e.setRunningNode((s) => {
      const r = Vd(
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
    const i = { ...s }, c = Vd(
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
  }), os(
    e,
    Hl(e, t).filter(
      (s) => s === kr(t) || !n || n.has(s)
    ),
    o === "success" ? 650 : 1200,
    t
  );
}
function Vd(e, t, n, o) {
  const s = kr(t), r = new Set(
    Hl(e, t).filter(
      (i) => i === s || !o || o.has(i)
    )
  );
  return Object.keys(n).filter(
    (i) => r.has(i) && at(e, t, i)
  );
}
function Qw(e, t, n) {
  if (!e.setRunningNode)
    return;
  const o = String(t.status || "").trim().toLowerCase();
  if (!["running", "pending", "waiting"].includes(o))
    return;
  const s = rs(t), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const y of t.node_runs || [])
    y.node_key && y.runTiming && i.set(String(y.node_key), y.runTiming);
  for (const y of t.node_results || [])
    y.node_key && y.runTiming && i.set(y.node_key, y.runTiming);
  const c = kr(t);
  let a = !1, u = "";
  for (const y of t.node_runs || []) {
    const v = String(y.node_key || "");
    if (!v || s.has(v) || n && !n.has(v))
      continue;
    a = !0;
    const C = String(y.status || "").trim().toLowerCase();
    C === "running" ? r.set(v, "running") : C === "waiting" ? r.set(v, "waiting") : C === "pending" && !u && (u = v);
  }
  const l = String(t.pending_node?.node_key || "");
  if (l && !s.has(l) && (!n || n.has(l)) && r.set(l, "waiting"), r.size === 0 && u && r.set(u, "running"), r.size === 0 && !a) {
    const y = Uy(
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
    const C = { ...y };
    for (const [N, I] of r) {
      if (!at(e, t, N)) continue;
      const x = e.nodes.find((V) => V.id === N), M = N === c;
      if (!x && !M)
        continue;
      const P = y[N], A = $a({
        nodeRunTiming: i.get(N),
        runCreatedAt: t.created_at,
        currentStartedAt: P?.startedAt
      });
      P?.status === I && P.startedAt === A || (C[N] = {
        ...P,
        ...ja(P),
        nodeId: N,
        title: M ? `${e.startNode.title || "分镜脚本"}制作区` : x?.title || N,
        startedAt: A,
        progress: I === "waiting" ? 92 : P?.progress || 0,
        status: I
      }, v = !0);
    }
    return v ? C : y;
  });
}
function Hl(e, t) {
  const n = new Set(Do(t)), o = kr(t);
  return o && n.add(o), e.singleNode && n.add(e.startNode.id), [...n];
}
function ev(e, t, n, o) {
  const s = new Set(
    e.memberNodeIds.filter(
      (i) => Dt(n[i])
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
function tv(e, t, n) {
  if (n)
    return "停止中";
  const o = String(e?.status || "").trim().toLowerCase();
  if (Dt(t) || e && In(e))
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
function nv({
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
  projectNode: C,
  reuse: N,
  projectionDependencies: I
}) {
  const x = new Set(
    [...Ua([...n.values()], t, e.sourceNodeId).values()].map((A) => A.groupId)
  ), M = [.../* @__PURE__ */ new Set([...e.memberNodeIds, ...x])].map((A) => n.get(A)).filter(
    (A) => A?.type === "group" && A.group?.origin === "script" && (x.size === 0 || !["characters", "scenes", "props"].includes(A.group.syncKey || "") || x.has(A.id))
  ).map((A) => {
    const V = o.get(A.id) || Qs;
    return jd({
      executionNode: A,
      members: V,
      runBlockedReasonByNodeId: s,
      runningNodes: r,
      activeRunByStartNodeId: i,
      stoppingCanvasRunKeys: c,
      hasResult: a,
      onRun: () => u(A.id),
      onStopRun: y,
      onOpenNode: v,
      projectNode: C,
      reuse: N,
      projectionDependencies: I
    });
  }), P = e.workNodeIds.map((A) => n.get(A)).find((A) => A?.storyboardItem?.itemType === "video_compose");
  return P && M.push(
    jd({
      executionNode: P,
      members: [P],
      runBlockedReasonByNodeId: s,
      runningNodes: r,
      activeRunByStartNodeId: i,
      stoppingCanvasRunKeys: c,
      hasResult: a,
      onRun: () => l(P.id),
      onStopRun: y,
      onOpenNode: v,
      projectNode: C,
      reuse: N,
      projectionDependencies: I
    })
  ), M;
}
function jd({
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
  const C = s.get(e.id), N = !!(C && r.has(yt(C)));
  return y(
    "group",
    e.id,
    [
      e,
      ...t,
      t.length,
      C,
      N,
      n.get(e.id),
      o[e.id],
      ...t.flatMap((I) => [o[I.id], i(I)]),
      a,
      u,
      ...v(t)
    ],
    () => {
      const I = rc({
        members: t,
        runningNodes: o,
        groupState: o[e.id],
        hasResult: i
      }), x = String(C?.status || "").trim().toLowerCase(), M = C && I.status === "idle" ? x === "waiting" ? "waiting" : "running" : I.status, P = M === "running" || M === "waiting", A = I.runnableCount === 0, V = P ? "" : n.get(e.id) || (A ? "当前分组未配置可用能力" : "");
      return {
        id: e.id,
        title: e.title || "未命名分组",
        materialType: { characters: "character", scenes: "scene", props: "prop" }[e.group?.syncKey],
        memberCount: I.memberCount,
        runnableCount: I.runnableCount,
        completedCount: I.completedCount,
        failedCount: I.failedCount,
        status: M,
        runBlockedReason: V,
        stopping: N,
        results: t.map(
          (j) => ov(
            j,
            o[j.id],
            i(j),
            u,
            l,
            y
          )
        ),
        onRun: !P && !V ? c : void 0,
        onStop: C ? () => a(e.id) : void 0
      };
    }
  );
}
function ov(e, t, n, o, s, r) {
  const i = s(e), c = rv(t, n);
  return r("result", e.id, [i, c, o], () => ({
    nodeId: e.id,
    status: c,
    node: i,
    onOpen: () => o(e.id)
  }));
}
function rv(e, t) {
  return e?.status === "running" ? "running" : e?.status === "waiting" ? "waiting" : e?.status === "error" ? "error" : t ? "complete" : "pending";
}
function kr(e) {
  if (String(e.execution_scope || "").trim() !== "storyboard_frame")
    return "";
  const t = String(e.start_node_id || "").trim();
  return t ? dc(t) : "";
}
function Ys(e, t) {
  const n = Number(e.canvas_id || 0);
  if (n > 0) return n === t.id;
  const o = Number(e.asset_cate_id || 0);
  return o === 0 || o === t.assetCateId;
}
function Do(e) {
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
function rs(e) {
  return new Set(
    (e.node_results || []).filter(
      (t) => Cn(Sr(t))
    ).map((t) => t.node_key).filter(Boolean)
  );
}
function sv(e) {
  return Yl(e).map((t) => t.run);
}
function iv(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e)
    In(n) && t.set(yt(n), n);
  return [...t.values()];
}
function av(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const o = String(n.status || "").trim();
    if (o)
      for (const s of gi(n))
        t.set(s, o);
  }
  return t;
}
function cv(e, t) {
  for (const n of gi(t)) {
    const o = e.get(n);
    if (o)
      return o;
  }
  return "";
}
function gi(e) {
  const t = [];
  Number(e.execution_id || 0) > 0 && t.push(`execution:${Number(e.execution_id)}`), Number(e.run_id || 0) > 0 && t.push(`run:${Number(e.run_id)}`);
  const n = String(e.request_id || "").trim();
  return n && t.push(`request:${n}`), t;
}
function Yl(e) {
  const t = /* @__PURE__ */ new Set(), n = [];
  for (const o of e) {
    const s = /* @__PURE__ */ new Set();
    for (const r of Do(o))
      t.has(r) || (t.add(r), s.add(r));
    s.size !== 0 && In(o) && n.push({ run: o, managedNodeIds: s });
  }
  return n;
}
function Xr(e) {
  return e.map(Jl).filter((t) => !!t);
}
function Jl(e) {
  const t = Eo(e);
  return t.run_id || t.request_id ? t : null;
}
function dv(e, t, n) {
  const o = new Map(t.map((r) => [yt(r), r])), s = /* @__PURE__ */ new Set();
  for (const r of e) {
    const i = Number(r.run_id || 0);
    if (!i || n && rm(r, n))
      continue;
    const c = o.get(yt(r));
    !c?.detailsPending && n && uv(r, n) || (!c || c.detailsPending || c.status !== r.status || c.executed !== r.executed || c.total !== r.total || c.error !== r.error || r.status === "waiting" && !c.pending_node) && s.add(i);
  }
  return [...s];
}
function uv(e, t) {
  const n = Number(e.canvas_id || 0);
  if (n > 0) {
    const r = t[String(n)];
    return r ? _a(e, r) : !1;
  }
  const o = Number(e.asset_cate_id || 0);
  return (o ? Object.values(t).filter(
    (r) => r.assetCateId === o
  ) : Object.values(t)).some(
    (r) => _a(e, r)
  );
}
function _a(e, t) {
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
      if (l && (a += 1, !Ra(l, e, u)))
        return !1;
    }
    return a > 0;
  }
  const s = String(e.start_node_id || ""), r = o.get(s), i = (e.node_results || []).find(
    (c) => c.node_key === s
  );
  return Ra(r, e, i);
}
function Ra(e, t, n) {
  const o = Sr(n) || t.status;
  return ry(
    e,
    t,
    n,
    e?.type !== "power" || o !== "success" || Ot(e)
  );
}
function Qi(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e)
    n.set(yt(s), s);
  for (const s of t) {
    const r = yt(s), i = n.get(r);
    n.set(r, i ? Nc(i, s) : s);
  }
  let o = 0;
  return [...n.values()].sort(lv).filter((s) => In(s) || s.detailsPending || o++ < 50);
}
function lv(e, t) {
  const n = Number(t.execution_id || 0) - Number(e.execution_id || 0);
  if (n !== 0)
    return n;
  const o = Kd(t) - Kd(e);
  return o !== 0 ? o : Number(t.run_id || 0) - Number(e.run_id || 0);
}
function Kd(e) {
  const t = Date.parse(String(e.updated_at || e.created_at || ""));
  return Number.isFinite(t) ? t : 0;
}
function fv(e, t) {
  const n = e.start_node_id || e.execution_plan?.order?.[0] || e.execution_plan?.nodes?.[0]?.id || "";
  if (n) {
    const o = t.find((s) => s.id === n);
    if (o)
      return o;
  }
  return t.find(Ri) || t[0] || null;
}
function pv(e, t) {
  return [
    e.run_id || e.request_id || "",
    yi(t)
  ].join(":");
}
function ea(e, t, n, o) {
  const s = e.find(
    (r) => r.canvas_id === t && Do(r).includes(o)
  );
  return s ? gi(s).some(
    (r) => gi(n).includes(r)
  ) : !0;
}
function at(e, t, n) {
  const o = n === kr(t || {}) ? e.startNode.id : n;
  return !t || !e.ownsNodeResult || e.ownsNodeResult(t, o);
}
function mv(e) {
  return `canvas-${typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`}-${e}`.slice(0, 64);
}
function gv(e, t, n) {
  const o = typeof n == "string" ? n : si(n), s = Math.floor(Date.now() / 5e3);
  return `${e}-${t}-${s}-${Xl(o)}`.slice(
    0,
    96
  );
}
function Xl(e) {
  let t = 5381;
  for (let n = 0; n < e.length; n += 1)
    t = t * 33 ^ e.charCodeAt(n);
  return (t >>> 0).toString(36);
}
function ss(e, t, n) {
  yv(e, t), Qw(e, t, n);
}
function yv(e, t) {
  if (t.status !== "waiting")
    return;
  const n = t.pending_node;
  if (!n?.node_key)
    return;
  const o = e.nodes.find((a) => a.id === n.node_key);
  if (!o || !at(e, t, o.id))
    return;
  const s = Cc(n, o);
  if (!s)
    return;
  const r = bc(o, s), i = To(o), c = Na(
    i,
    r
  );
  if (si(i) !== si(c)) {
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
async function hv(e, t) {
  const n = t.pending_node;
  if (!n?.node_key)
    throw new Error("画布运行等待反馈，但缺少等待节点");
  const o = e.nodes.find((i) => i.id === n.node_key);
  if (!o)
    throw new Error("画布运行等待节点不存在");
  const s = Cc(n, o);
  if (!s || !e.requestFlowFeedback)
    throw new Error(`${o.title} 需要补充信息，请单独处理后继续`);
  const r = await e.requestFlowFeedback({ node: o, prompt: s });
  return Zl(
    e.projectId,
    t,
    n,
    s,
    r
  );
}
async function Zl(e, t, n, o, s) {
  return o.interaction ? cp({
    projectId: e,
    runId: Number(o.interaction.runId || n.child_run_id || 0),
    nodeRunId: Number(o.interaction.nodeRunId || 0),
    interactionId: String(o.interaction.interaction.id || ""),
    data: s
  }) : dp({
    projectId: e,
    runId: Number(t.run_id || 0),
    requestId: String(t.request_id || ""),
    nodeKey: n.node_key,
    approvalId: Number(o.approval.id || 0),
    feedback: s
  });
}
function wv(e, t, n) {
  for (const o of e) {
    if (String(o.status || "").trim().toLowerCase() !== "waiting")
      continue;
    const s = o.pending_node;
    if (!s || s.node_key !== t.id)
      continue;
    const r = Cc(s, t);
    if (!r)
      continue;
    if (bc(t, r).id === n.id)
      return { run: o, pending: s, prompt: r };
  }
  return null;
}
function Cc(e, t) {
  const n = e.interaction && typeof e.interaction == "object" ? e.interaction : Ao(e);
  if (n?.interaction?.id)
    return bl({
      runId: Number(n.run_id || e.child_run_id || 0),
      nodeRunId: Number(n.node_run_id || 0),
      interaction: n.interaction
    });
  if ((e.node_type || t.type) === "flow") {
    const s = e.output && typeof e.output == "object" ? { ...e.output } : e.result && typeof e.result == "object" ? { ...e.result } : {}, r = Pt(
      e.approval,
      De(e.result, "approval"),
      De(e.output, "approval")
    );
    r && !Array.isArray(s.approvals) && (s.approvals = [r]);
    const i = fh(s);
    return ph(i);
  }
  return gh(e, t.title);
}
function Ql(e, t, n) {
  let o = 0;
  const s = new Map(e.nodes.map((r) => [r.id, r]));
  for (const r of t) {
    const i = s.get(r.node_key), c = Sr(r);
    if (!i || !Cn(c) || !at(e, e.canvasRun, r.node_key))
      continue;
    const a = yi(r), u = e.canvasRun ? [e.projectId, e.canvasId, pv(e.canvasRun, r), r.runTiming?.finishedAt || ""].join(":") : "";
    if (u && e.appliedResultKeys?.has(u) || c === "success" && a && n?.has(a) && (!r.runTiming || i.runTiming?.finishedAt === r.runTiming.finishedAt))
      continue;
    const l = Nv(e, i, r);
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
function vv(e, t) {
  const n = gs(e).prompt.trim(), s = (t ? nf(e.id, t.nodes, t.edges) : null)?.text.trim() || "", r = [n, s ? `上游内容：
${s}` : ""].filter(Boolean).join(`

`);
  return Array.from(r).slice(0, hw).join("");
}
function bv(e, t) {
  return e.type !== "power" || e.titleMode !== "auto" || e.storyboardItem || Sr(t) !== "success" || Number(t.version_id || 0) <= 0 || !su(e) ? !1 : !["storyboard", "writing"].includes(
    eo(e.power, e.kind, e.outputType).viewMode
  );
}
function yi(e) {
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
function Nv(e, t, n) {
  const o = Sr(n), s = Iv(n.runTiming) || Cv(e, n.node_key), r = (a) => s ? { ...a, runTiming: s } : a;
  if (o === "fail") {
    const a = Qn(t, n, "后端执行结果");
    return r(
      ta(t, {
        ...gu(a.resultOutput) ? { ...a, asset: void 0 } : { resultRef: Xa(n) },
        runError: sm(n)
      })
    );
  }
  if (o === "canceled")
    return r(
      ta(t, { runError: "" })
    );
  const i = Pm({
    result: n,
    previousAsset: t.asset,
    previousAssets: e.space.assets
  }), c = (a) => ta(t, a);
  return r(
    c(i ? {
      ...Qn(
        t,
        Em(n, i),
        "后端执行结果"
      ),
      runError: ""
    } : {
      ...Qn(t, n, "后端执行结果"),
      runError: ""
    })
  );
}
function Iv(e) {
  if (!(!e?.startedAt || !e.finishedAt || e.finishedAt < e.startedAt))
    return e;
}
function Cv(e, t) {
  const n = e.getRunningNode?.(t);
  if (n?.startedAt)
    return {
      startedAt: n.startedAt,
      finishedAt: n.finishedAt || Date.now()
    };
}
function ta(e, t) {
  const n = To(e);
  return n.length === 0 || Array.isArray(t.feedbackRequests) ? t : {
    ...t,
    feedbackRequests: n
  };
}
function Sv(e, t) {
  return e.status === "waiting" ? `已执行 ${t} 个连接节点，等待补充信息` : e.status === "fail" || e.status === "error" ? Nu(
    e,
    `画布运行失败，已执行 ${t} 个连接节点`
  ) : `已执行 ${t} 个连接节点`;
}
async function _v(e) {
  const t = Rv(e.assetCateId);
  if (!t)
    throw new Error("当前团队没有配置资产分类，不能保存作品");
  const n = await vp({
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
  return ua(n, o);
}
function Rv(e) {
  return Math.max(0, Number(e || 0));
}
function zo(e) {
  const t = Rn(e), n = no(
    t,
    _i(e, t)
  );
  return to(n) || (n.text = Lt(t, "")), n;
}
function _i(e, t) {
  const n = Qh(t);
  return e.type === "power" ? Ee(
    String(e.power?.kind || ""),
    n,
    String(e.asset?.kind || ""),
    String(e.kind || "")
  ) : Ee(
    String(e.asset?.kind || ""),
    String(e.power?.kind || ""),
    n,
    String(e.kind || "")
  );
}
function na(e) {
  const t = zo(e);
  if (to(t))
    return t;
  const n = no(
    Rn(e),
    String(e.kind || e.power?.kind || "")
  );
  return to(n) || (n.text = Lt(Rn(e), "")), n;
}
function Sc(e) {
  return xv(e) || Gh(e);
}
function Nn(e) {
  return e.storyboardItem?.itemType === "subtitle" ? { text: e.description || "字幕轨已准备" } : Rn(e);
}
function ei(e) {
  return [
    e.asset?.version?.content,
    e.resultOutput,
    Nn(e)
  ];
}
function kv(e) {
  const t = e.composerDraft?.paramValues || {};
  return Ee(
    t.aspectRatio,
    t.aspect_ratio,
    t.ratio
  );
}
function xv(e) {
  return Lh(
    e.asset?.version?.content,
    e.resultOutput
  );
}
function Zr(e, t) {
  return e?.screenToFlowPosition ? e.screenToFlowPosition(t) : e?.project ? e.project(t) : t;
}
function Tv(e, t, n, o) {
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
function Mv(e, t, n) {
  const o = ef(e), s = tf(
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
        pl({
          targets: i.type === "group" ? o.groupMembersById.get(i.id) || [] : [i],
          nodesByID: o.nodeById,
          hasResult: r
        })
      ])
    )
  };
}
function ef(e) {
  const t = new Map(e.map((s) => [s.id, s])), n = new Map(
    e.map((s) => [s.id, Ot(s)])
  ), o = /* @__PURE__ */ new Map();
  for (const s of e) {
    if (!s.groupId)
      continue;
    const r = o.get(s.groupId) || [];
    r.push(s), o.set(s.groupId, r);
  }
  return { nodeById: t, groupMembersById: o, hasResultByNodeId: n };
}
function tf(e, t, n, o = "", s) {
  const { nodeById: r, groupMembersById: i, hasResultByNodeId: c } = n, a = (I) => {
    const x = r.get(I);
    return x ? x.type === "group" ? i.get(x.id) || [] : [x] : [];
  }, u = /* @__PURE__ */ new Set();
  for (const I of t) {
    const x = cn(I);
    if (o && x.targetNodeId !== o)
      continue;
    const { sourceNodeId: M } = x;
    for (const P of a(M))
      u.add(P.id);
  }
  const l = /* @__PURE__ */ new Map();
  for (const I of e)
    if (u.has(I.id)) {
      const x = Av(
        I,
        c.get(I.id) || !1
      );
      x && qd(x).trim() !== "" && l.set(I.id, x);
    }
  const y = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map();
  for (const I of t) {
    const { sourceNodeId: x, targetNodeId: M } = cn(I);
    if (!(o && M !== o || !r.has(M)))
      for (const P of a(x)) {
        if (vu(I) && Ya(P)) {
          const Y = v.get(M) || [];
          Y.push({ edge: I, source: P }), v.set(M, Y);
        }
        const A = l.get(P.id), V = C.get(M) || /* @__PURE__ */ new Set();
        if (!A || V.has(P.id))
          continue;
        V.add(P.id), C.set(M, V);
        const j = y.get(M) || [];
        j.push(A), y.set(M, j);
      }
  }
  const N = /* @__PURE__ */ new Map();
  for (const [I, x] of v) {
    const M = s?.incomingMediaReferencesByNodeId.get(I);
    if (!M) continue;
    const P = x.map((A, V) => {
      const j = M[V];
      return j?.edge === A.edge && j.source === A.source ? j : A;
    });
    v.set(
      I,
      P.length === M.length && P.every(
        (A, V) => A === M[V]
      ) ? M : P
    );
  }
  for (const [I, x] of y)
    N.set(I, {
      sources: x,
      text: x.map(qd).join(`

`)
    });
  return {
    inputContextByNodeId: N,
    incomingMediaReferencesByNodeId: v
  };
}
function cn(e) {
  return {
    sourceNodeId: e.logicalFrom || e.from,
    targetNodeId: e.logicalTo || e.to
  };
}
function nf(e, t, n) {
  const o = ef(t);
  return tf(
    t,
    n,
    o,
    e
  ).inputContextByNodeId.get(e) || null;
}
function Av(e, t) {
  if (!t)
    return null;
  const n = Rn(e), o = _i(e, n), s = no(n, o);
  return to(s) || (s.text = Lt(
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
function Dv(e, t) {
  return e === t ? !0 : !e || !t || e.text !== t.text ? !1 : e.sources.length === t.sources.length && e.sources.every((n, o) => {
    const s = t.sources[o];
    return n.nodeId === s.nodeId && n.title === s.title && n.type === s.type && n.kind === s.kind && n.output === s.output && n.resultRef === s.resultRef && n.preview.text === s.preview.text && n.preview.imageUrl === s.preview.imageUrl && n.preview.videoUrl === s.preview.videoUrl && n.preview.audioUrl === s.preview.audioUrl && n.preview.fileUrl === s.preview.fileUrl;
  });
}
function qd(e) {
  const t = e.preview, n = t.text || t.imageUrl || t.videoUrl || t.audioUrl || t.fileUrl || Ul(e.output);
  return String(n || "").trim() ? `[${e.title}]
${n}` : "";
}
function ka(e, t) {
  return nu(e, t);
}
function Pv(e, t) {
  return e.handleType === "target" ? {
    source: t,
    target: e.nodeId
  } : {
    source: e.nodeId,
    target: t
  };
}
function Gd(e, t, n, o) {
  const s = oi([...e.nodes, n], n.id, n), r = Pv(t, n.id);
  return {
    source: s.find((i) => i.id === r.source),
    target: s.find((i) => i.id === r.target),
    nodes: s,
    edges: e.edges,
    items: o,
    referenceOnly: !0
  };
}
function xa(e, t, n, o) {
  if (e.kind === "direct" && !t) return {};
  if (e.kind === "media" && t?.kind === "media" && e.options.some(({ key: s }) => s === t.key))
    return { draft: e.draft, mediaUsage: t.key };
  if (e.kind === "text") {
    const s = gs(o);
    if (t?.kind === "lyrics" && e.lyricsAvailable)
      return { draft: Cu(s, n.id) };
    if (t?.kind === "text" && e.params.some(({ key: r }) => r === t.key))
      return { draft: Iu(s, n.id, t.key) };
  }
}
function of(e, t, n) {
  const o = n.composerDraft?.storyboardLyricsSourceNodeId;
  return !o || o === t ? e : e.filter((s) => !(Yn(s) === "media" && (s.logicalFrom || s.from) === o && (s.logicalTo || s.to) === n.id));
}
function Jn(e, t, n, o, s) {
  return !t || !n || t === n || e.some((i) => {
    const c = cn(i);
    return c.sourceNodeId === t && c.targetNodeId === n;
  }) ? e : [
    ...e,
    {
      id: `edge-${t}-${n}-${Date.now()}`,
      from: t,
      to: n,
      purpose: bu(
        o.find((i) => i.id === t),
        o.find((i) => i.id === n)
      ),
      ...s ? { mediaUsage: s } : {}
    }
  ];
}
function Ta(e) {
  return Number(e.asset?.asset_cate_id || e.assetCateId || 0);
}
function Ma(e, t) {
  return e.type === "asset" && Ta(e) === t;
}
function Wd(e, t, n, o) {
  const s = new Map(e.map((r) => [r.id, r]));
  if (o)
    for (const r of t) {
      if (r.from !== o)
        continue;
      const i = s.get(r.to);
      if (i && Ma(i, n))
        return i;
    }
  return e.find((r) => Ma(r, n)) || null;
}
function Hd(e, t, n, o, s) {
  const r = /* @__PURE__ */ new Set();
  if (!o || !n)
    return r;
  const i = new Map(e.map((c) => [c.id, c]));
  for (const c of t) {
    if (c.from !== o || c.to === s)
      continue;
    const a = i.get(c.to);
    a && Ma(a, n) && r.add(a.id);
  }
  return r;
}
function oa(e, t) {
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
function Ev(e) {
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
function Ov(e) {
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
function Fv(e, t) {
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
  return hp({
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
function Bv(e, t) {
  return Object.fromEntries(
    Object.entries(e).map(([n, o]) => [
      n,
      pr(o, t)
    ])
  );
}
function pr(e, t) {
  const n = t.filter(
    (c) => Number(c.canvas_id || 0) === e.id
  ), o = new Map(t.map((c) => [c.id, c])), s = new Map(
    n.filter(
      (c) => String(c.role || "") === "material" && String(c.status || "") !== "archived" && String(c.node_key || c.version?.node_key || "").trim()
    ).map((c) => [
      String(c.node_key || c.version?.node_key || "").trim(),
      c
    ])
  ), r = t.length ? e.nodes.map((c) => zv(c, o, s)) : e.nodes, i = Hg(r);
  return i === e.nodes ? e : { ...e, nodes: i };
}
function zv(e, t, n) {
  const o = _c(e), s = (o > 0 ? t.get(o) : void 0) || (!e.storyboardItem && (e.type === "power" || e.type === "agent" || e.type === "flow") ? n.get(e.id) : void 0);
  if (!s)
    return e;
  const r = mr(e, s), i = Number(r.resultRef?.run_id || 0), c = Number(e.resultRef?.run_id || 0);
  return {
    ...e,
    ...r,
    ...e.runError && i > c ? { runError: "" } : {},
    asset: s
  };
}
function _c(e) {
  return Number(e.resultRef?.asset_id || e.asset?.id || 0);
}
function Uv(e) {
  if (!Qt(e, "import"))
    return null;
  const t = _c(e);
  return t > 0 ? { nodeId: e.id, assetID: t } : null;
}
function Lv(e, t) {
  return e === t || e.assetCateId === t.assetCateId && rf(e.nodes, t.nodes) && sf(e.edges, t.edges) && e.viewport.x === t.viewport.x && e.viewport.y === t.viewport.y && e.viewport.zoom === t.viewport.zoom && e.updatedAt === t.updatedAt;
}
function rf(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => n === t[o]);
}
function $v(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.memberCount === t.memberCount && e.runnableCount === t.runnableCount && e.completedCount === t.completedCount && e.failedCount === t.failedCount && e.status === t.status;
}
function sf(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => {
    const s = t[o];
    return n === s || n.id === s.id && n.from === s.from && n.to === s.to && (n.logicalFrom || "") === (s.logicalFrom || "") && (n.logicalTo || "") === (s.logicalTo || "") && (n.purpose || "") === (s.purpose || "") && (n.executionMode || "auto") === (s.executionMode || "auto") && (n.mediaUsage || "") === (s.mediaUsage || "");
  });
}
function Vv(e, t) {
  return ka(e, t) ? { source: e.id, target: t.id } : ka(t, e) ? { source: t.id, target: e.id } : null;
}
function jv(e) {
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
function Kv(e, t) {
  return !e && !t ? !0 : !e || !t ? !1 : e.source === t.source && e.target === t.target;
}
function qv(e, t, n) {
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
function Gv(e, t, n, o, s, r, i) {
  const c = e.id === s, a = r.has(e.id), u = c || a || e.source === n || e.target === n || e.source === o || e.target === o, l = e.source === n || e.target === n ? n : o;
  return {
    highlighted: u,
    selected: c,
    highlightColor: u ? Hv(
      t.get(
        a ? i : l
      )
    ) : "var(--ws-edge)"
  };
}
function Wv(e, t, n, o, s) {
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
function Hv(e) {
  return e?.type === "asset" ? "#10b981" : e?.type === "power" ? "#8b5cf6" : e?.type === "agent" ? "#f59e0b" : e?.type === "flow" ? "#3b82f6" : e?.type === "function" || e?.type === "group" ? "#f43f5e" : "#3b82f6";
}
function Yv(e) {
  const t = "changedTouches" in e ? e.changedTouches[0] || e.touches[0] : void 0;
  return t ? { x: t.clientX, y: t.clientY } : "clientX" in e && typeof e.clientX == "number" && typeof e.clientY == "number" ? { x: e.clientX, y: e.clientY } : null;
}
function Jv(e) {
  return e instanceof HTMLElement ? !!(e.isContentEditable || e.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) : !1;
}
function Yd(e) {
  const t = e.target, n = t === document.body || t === document.documentElement || t instanceof Element && !!t.closest(".ws-canvas-wrap");
  return !e.defaultPrevented && !e.repeat && (e.key === "Delete" || e.key === "Backspace") && n && !Jv(t) && !(t instanceof Element && t.closest(
    '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="combobox"], [data-radix-popper-content-wrapper]'
  )) && !document.querySelector(
    '[role="dialog"][aria-modal="true"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]'
  );
}
function Xv(e, t) {
  const n = { size: 15, fill: t ? "currentColor" : "none" };
  return e === "start" ? /* @__PURE__ */ f(Ga, { ...n }) : e === "import" ? /* @__PURE__ */ f(la, { ...n }) : e === "display" ? /* @__PURE__ */ f(qa, { ...n }) : e === "save" ? /* @__PURE__ */ f(Ou, { ...n }) : /* @__PURE__ */ f(Fu, { ...n });
}
function Ri(e) {
  return Qt(e, "start");
}
function af(e) {
  return !!(e.type === "function" && vs(e.functionOption?.key)?.showsResult);
}
function ki(e) {
  return af(e) && Ot(e);
}
function Zv(e) {
  return {
    description: e
  };
}
function Qv(e, t) {
  return {
    ...Zv(t),
    resultRef: Xa({
      ...mi(e),
      asset: void 0,
      version: void 0,
      role: void 0
    })
  };
}
const ra = { width: 620, height: 420 }, Rc = 44;
function cf(e, t) {
  return !!(e.groupId && e.storyboardItem && t.imageUrl && bs(t) === "image");
}
function eb(e, t) {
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
function Aa(e) {
  if (e.type === "power" && eo(e.power, e.kind, e.outputType).viewMode === "writing" && Qc(e))
    return bp(kc(e));
  if (e.type === "function") {
    if (ki(e)) {
      const n = Jd(e);
      return n ? {
        width: n.width,
        height: n.height + Rc
      } : Qc(e) ? ob(e) : { width: e.width, height: e.height };
    }
    return { width: 128, height: 46 };
  }
  const t = Jd(e);
  return t || {
    width: e.width,
    height: e.height
  };
}
function kc(e, t = e.resultOutput) {
  const n = is(e, e.resultOutput), o = t === e.resultOutput ? null : is(e, t);
  return (o ? Rp(n, o) : n)?.document || aa(e.asset?.version?.content) || aa(e.resultOutput);
}
function Jd(e) {
  if (e.sizeMode === "manual")
    return null;
  const t = df(e);
  return t ? t.kind === "image" ? ra : Fa(e) ? {
    width: Math.max(e.width, ra.width),
    height: Math.max(e.height, ra.height)
  } : null : null;
}
function tb(e) {
  return e.sizeMode !== "manual" || df(e)?.kind !== "image" ? null : { ...e, ...Ip(e), sizeMode: "auto" };
}
function df(e) {
  if (!nb(e))
    return null;
  const t = zo(e);
  return cf(e, t) ? null : _u(
    Nn(e),
    bs(t)
  );
}
function nb(e) {
  if (e.type === "asset" || e.type === "function")
    return !0;
  if (e.type !== "power")
    return !1;
  const t = eo(
    e.power,
    e.kind,
    e.outputType
  ).viewMode;
  return !["storyboard", "storyboard_grid", "video_compose"].includes(t);
}
function ob(e) {
  const t = zo(e), n = t.audioUrl ? "audio" : t.videoUrl ? "video" : t.imageUrl ? "image" : String(e.kind || ""), o = Ea({
    kind: n,
    outputType: "",
    output: void 0
  });
  return {
    width: o.width,
    height: o.height + Rc
  };
}
const rb = {
  agent: { input: { left: "4px" }, output: { right: "4px" } },
  flow: { input: { left: "11px" }, output: { right: "11px" } },
  function: { input: { left: "0px" }, output: { right: "0px" } }
};
function uf(e) {
  return e.type === "function" && ki(e) ? {
    input: { left: "0px", top: "19px" },
    output: { left: "128px", right: "auto", top: "19px" }
  } : rb[e.type];
}
function Ge({
  id: e,
  type: t,
  position: n,
  className: o,
  style: s
}) {
  return Tu(vc) ? null : /* @__PURE__ */ f(
    ag,
    {
      id: e,
      type: t,
      position: n,
      className: `ws-rf-handle ${o}`,
      style: s,
      children: /* @__PURE__ */ f("span", { "aria-hidden": "true", children: t === "target" ? /* @__PURE__ */ f(Du, { size: 12 }) : /* @__PURE__ */ f(Pu, { size: 12 }) })
    }
  );
}
function sb(e, t) {
  e.onAssetCreated(t), e.onNodeResult(e.id, {
    ...mr(e, t),
    resultRef: {
      ...e.resultRef,
      asset_id: t.id,
      version_id: t.version_id
    },
    ...t.version_id > (e.asset?.version_id || e.resultRef?.version_id || 0) ? { runError: "" } : {}
  });
}
function bn({
  node: e,
  selected: t
}) {
  if (e.embedded) return null;
  const n = e.type === "asset" || e.type === "power" || e.type === "group" || e.type === "function" && ki(e), o = /* @__PURE__ */ f(
    nh,
    {
      node: e,
      enabled: e.interactive && !e.structureLocked,
      resizable: n,
      onResizeStart: e.onNodeResizeStart,
      onResizeEnd: e.onNodeResizeEnd
    }
  );
  if (e.type === "flow") {
    const s = Dt(e.runningNode);
    return /* @__PURE__ */ U(Vt, { children: [
      o,
      /* @__PURE__ */ f(
        Ch,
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
  return e.type === "asset" || e.type === "group" || e.type === "function" || !Da(e) || !t || !e.showNodeSettings ? o : /* @__PURE__ */ U(Vt, { children: [
    o,
    /* @__PURE__ */ f(
      Me,
      {
        fallback: /* @__PURE__ */ f(Te, { label: "正在加载参数编辑器", compact: !0 }),
        children: /* @__PURE__ */ f(Lm, { node: e }, e.id)
      }
    )
  ] });
}
function Da(e) {
  if (e.type === "agent")
    return !0;
  if (e.type !== "power") return !1;
  const t = eo(
    e.power,
    e.kind,
    e.outputType
  ).viewMode;
  return t !== "video_compose" && !(t === "writing" && iu(kc(e)));
}
function cr({
  node: e,
  onShowNodeDetail: t
}) {
  return !t || !Ot(e) ? null : /* @__PURE__ */ f(
    "button",
    {
      type: "button",
      className: "ws-node-quick-view nodrag nopan",
      "aria-label": "查看详情",
      onPointerEnter: cs,
      onFocus: cs,
      onMouseDown: (n) => n.stopPropagation(),
      onClick: (n) => {
        n.preventDefault(), n.stopPropagation(), t(e);
      },
      children: /* @__PURE__ */ f(qa, { size: 14 })
    }
  );
}
const ib = {
  width: 270,
  height: 250,
  offsetX: 0,
  offsetY: 0
};
function sa({
  node: e,
  runningNode: t,
  onShowNodeDetail: n
}) {
  const o = ps(
    e.resultView || ib
  ), [s, r] = q(null), i = Qy(
    o,
    s
  ), [c, a] = q(!1), u = e.type === "agent" ? t?.agent : void 0, l = Jm(u);
  if (!Ot(e) && !l)
    return null;
  const y = zo(e), v = mc(e), C = Ee(
    Lt(y.text, ""),
    Lt(v, ""),
    Lt(e.description, ""),
    e.title,
    "暂无结果"
  ), N = Sc(e), I = Nn(e), x = We(I) ? I : N ? { rich: N } : C, M = Rl(y) ? y : Xh(
    y,
    no(C, Pl(C, ""))
  ), P = e.interactive, A = Pt(
    e.resultOutput,
    e.asset?.version?.content
  ), V = e.type === "agent" ? async (j) => {
    if (!Dt(t))
      try {
        await e.onRunBackendNode(e, { agentInput: j });
      } catch (Y) {
        e.onNodeResult(e.id, {
          runError: Y instanceof Error ? Y.message : "智能体继续运行失败"
        });
      }
  } : void 0;
  return /* @__PURE__ */ f(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载节点结果" }), children: /* @__PURE__ */ f(
    _l,
    {
      output: x,
      fallback: C,
      preview: M,
      mediaLabel: vr(M),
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
      onOpenIntent: cs,
      resizeControls: /* @__PURE__ */ f(
        oh,
        {
          value: i,
          enabled: P,
          onResizeStart: () => {
            r(
              (j) => Sd(
                o,
                j,
                i
              )
            ), a(!0), e.onNodeResizeStart(e.id);
          },
          onResize: (j) => r(
            (Y) => Sd(
              o,
              Y,
              j
            )
          ),
          onResizeEnd: (j) => {
            a(!1), e.onResultViewResizeEnd(e.id, j), r(null);
          }
        }
      ),
      children: e.type === "agent" ? /* @__PURE__ */ f(
        Me,
        {
          fallback: /* @__PURE__ */ f(Te, { label: "正在加载智能体结果", compact: !0 }),
          children: /* @__PURE__ */ f(
            $m,
            {
              output: A,
              runtime: u,
              fallback: C,
              running: Dt(t),
              onContinue: V
            }
          )
        }
      ) : void 0
    }
  ) });
}
function ab({
  node: e,
  running: t = !1,
  onShowNodeDetail: n
}) {
  const o = zo(e), s = Sc(e), r = Nn(e), i = Ee(
    mc(e),
    Lt(o.text, ""),
    Lt(e.description, ""),
    "暂无内容"
  ), c = We(r) ? r : s ? { rich: s } : i, a = !gr(c, o) && !!(o.imageUrl || o.videoUrl || o.audioUrl), u = a && !o.audioUrl ? ni(
    e,
    e.onNodeResult,
    Rc
  ) : void 0;
  return /* @__PURE__ */ f(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载节点结果" }), children: /* @__PURE__ */ f(
    _l,
    {
      output: c,
      fallback: i,
      preview: o,
      mediaLabel: vr(o),
      className: `ws-node-function-result-card ${a ? "has-media" : ""}`,
      customContentIsPureMedia: a,
      onOpen: n ? () => n(e) : void 0,
      onOpenIntent: cs,
      openOnContentClick: !0,
      children: a ? /* @__PURE__ */ f(
        mf,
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
function ia({
  node: e,
  onOpenFeedbackRecord: t
}) {
  const n = To(e);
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
        /* @__PURE__ */ f(kg, { size: 15, fill: "currentColor" }),
        n.length > 1 ? /* @__PURE__ */ f("span", { children: n.length }) : null
      ]
    }
  );
}
function cb(e) {
  const t = e.resultRef;
  return !!(t?.run_id || t?.node_run_id || t?.asset_id || t?.version_id || t?.request_id);
}
function Ot(e) {
  if (!db(e) || !cb(e) && e.asset?.version?.content == null && e.resultOutput == null)
    return !1;
  const t = Rn(e);
  if (t == null)
    return !1;
  const n = no(
    t,
    _i(e, t)
  );
  return to(n) || wc(t);
}
function db(e) {
  return e.type !== "function" ? !0 : af(e);
}
async function ub(e) {
  const t = vs(e.node.functionOption?.key);
  if (!t)
    throw new Error(
      `不支持的画布功能：${e.node.functionOption?.key || e.node.title || "未配置"}`
    );
  const n = t.key, o = lb(e.inputContext);
  if (n === "display") {
    if (o == null)
      throw new Error("展示节点没有可展示的上游结果");
    return e.onNodeResult(
      e.node.id,
      Qn(
        e.node,
        { output: o },
        "展示上游结果"
      )
    ), !0;
  }
  if (n === "save") {
    if (o == null)
      throw new Error("保存节点没有可保存的上游结果");
    const s = await _v({
      projectId: e.projectId,
      canvasId: e.canvasId,
      assetCateId: Number(e.node.assetCateId || e.assetCate?.id || 0),
      name: pb(e.node, e.inputContext),
      kind: Tm(e.node),
      content: o,
      nodeKey: e.node.id,
      requestId: gv(
        "save",
        e.node.id,
        o
      ),
      source: fb(e.inputContext),
      previousAsset: e.node.asset
    });
    return e.onAssetCreated?.(s), e.onNodeResult(
      e.node.id,
      Qn(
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
function xc(e) {
  const t = e?.sources || [];
  return t.length > 0 ? t[t.length - 1] : null;
}
function lb(e) {
  const t = xc(e);
  return t?.output != null ? t.output : e?.text ? { text: e.text } : null;
}
function fb(e) {
  const t = xc(e);
  return sy(t);
}
function pb(e, t) {
  const n = xc(t);
  return Ee(n?.title, e.title, "画布资产");
}
function mb({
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
  const u = se(
    () => yb(t),
    [t]
  );
  if (typeof document > "u")
    return null;
  const l = document.querySelector(".ws-page") || document.body;
  return Mp(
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
                children: /* @__PURE__ */ f(Eu, { size: 18 })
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
            /* @__PURE__ */ f(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载交互表单" }), children: /* @__PURE__ */ f(
              Am,
              {
                interaction: u,
                disabled: n,
                readonly: o,
                hideHeader: !0,
                layout: "dialog",
                initialData: o ? t.values : void 0,
                onSubmit: (y) => a(
                  gb(t, u, y.data)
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
                /* @__PURE__ */ f(Wa, { size: 16 }),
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
function gb(e, t, n) {
  return String(t.type || "").toLowerCase() === "power_params" ? n : {
    ...e.values || {},
    ...n
  };
}
function yb(e) {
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
function So(e) {
  return Math.max(0.35, Math.min(1.45, Number.isFinite(e) ? e : 1));
}
function hb(e) {
  const t = So(e);
  return {
    "--ws-node-overlay-scale": String(1 / t),
    "--ws-node-overlay-gap": `${16 / t}px`
  };
}
function Xd(e, t) {
  if (!e)
    return;
  const n = So(t);
  e.style.setProperty("--ws-node-overlay-scale", String(1 / n)), e.style.setProperty("--ws-node-overlay-gap", `${16 / n}px`);
}
function wb(e) {
  return Ri(e);
}
function vb(e) {
  return Ri(e) ? "将从该开始节点沿连接线执行后续节点，直到保存或展示。" : e.type === "agent" ? "将把当前提示词、文件和上下文发送给该智能体。" : e.type === "power" ? "将使用当前参数运行该能力节点。" : "确认后开始执行该节点。";
}
async function bb(e, t, n, o, s) {
  if (e.group?.origin !== "script") {
    await o(t);
    return;
  }
  const r = jy({
    members: n,
    hasResult: s
  });
  await o(t, { targetNodeIds: r });
}
function lf({
  group: e,
  sourceNode: t,
  members: n,
  runNode: o,
  hasResult: s,
  onError: r
}) {
  bb(e, t, n, o, s).catch(
    (i) => {
      r(i instanceof Error ? i.message : "分组运行失败");
    }
  );
}
function Nb(e) {
  const { ref: t, visible: n } = Wm(), o = ig();
  ds(() => {
    if (!n) return;
    const r = window.requestAnimationFrame(
      () => o(e.id)
    );
    return () => window.cancelAnimationFrame(r);
  }, [e.id, o, n]);
  const s = uf(e.data);
  return /* @__PURE__ */ f(
    "div",
    {
      ref: t,
      style: { position: "relative", width: "100%", height: "100%" },
      children: n ? /* @__PURE__ */ f(ff, { ...e }) : /* @__PURE__ */ U(Vt, { children: [
        /* @__PURE__ */ f(
          Ge,
          {
            id: "input-0",
            type: "target",
            position: qe.Left,
            className: "is-in",
            style: s?.input
          }
        ),
        /* @__PURE__ */ f(
          Ge,
          {
            id: "output-0",
            type: "source",
            position: qe.Right,
            className: "is-out",
            style: s?.output
          }
        )
      ] })
    }
  );
}
function ff({
  data: e,
  selected: t
}) {
  const [n, o] = q(""), s = Tu(vc), r = e, i = uf(r), {
    sourceNode: c,
    projectId: a,
    runningNode: u,
    onShowNodeDetail: l,
    onConfirmStoryboard: y,
    onNodeResult: v,
    onOpenFeedbackRecord: C,
    canvasReferenceItems: N,
    connectedMediaReferences: I,
    onConnectedMediaEdgeRemove: x,
    onNodeDraftChange: M,
    onOpenStoryboardGridImport: P,
    onRunBackendNode: A,
    structureLocked: V,
    storyboardSourceNode: j
  } = e, Y = r.type === "power" ? eo(r.power, r.kind, r.outputType) : null, re = Y?.viewMode === "writing", F = Y?.viewMode === "storyboard", he = Y?.viewMode === "setting", $ = Y?.viewMode === "storyboard_grid", X = Y?.viewMode === "video_compose";
  if (r.type === "group") {
    const L = r.groupMembers, G = r.groupRuntime || rc({
      members: L,
      runningNodes: gw,
      groupState: u,
      hasResult: Ot
    }), de = r.runBlockedReason;
    let pe;
    return de || (pe = () => lf({
      group: r,
      sourceNode: c,
      members: L,
      runNode: A,
      hasResult: Ot,
      onError: o
    })), /* @__PURE__ */ U(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载分组" }), children: [
      /* @__PURE__ */ f(
        Xn,
        {
          message: n,
          onDismiss: () => o("")
        }
      ),
      /* @__PURE__ */ U(
        Ph,
        {
          node: r,
          memberCount: G.memberCount,
          runnableCount: G.runnableCount,
          completedCount: G.completedCount,
          failedCount: G.failedCount,
          status: G.status,
          selected: t,
          managed: V,
          onRename: V ? void 0 : (we) => v(r.id, { title: we, titleMode: "manual" }),
          onEditStructure: j ? () => l(
            j,
            Nl(r)
          ) : void 0,
          onRun: pe,
          runBlockedReason: de,
          children: [
            /* @__PURE__ */ f(
              Ge,
              {
                id: "input-0",
                type: "target",
                position: qe.Left,
                className: "is-in"
              }
            ),
            /* @__PURE__ */ f(
              Ge,
              {
                id: "output-0",
                type: "source",
                position: qe.Right,
                className: "is-out"
              }
            ),
            /* @__PURE__ */ f(bn, { node: r, selected: t })
          ]
        }
      )
    ] });
  }
  if (r.type === "agent") {
    const L = Dt(u) || u?.status === "success";
    return /* @__PURE__ */ U(
      "div",
      {
        className: `ws-node-agent-wrap ${t ? "is-selected" : ""} ${L ? "is-running" : ""}`,
        children: [
          /* @__PURE__ */ f(
            Ge,
            {
              id: "input-0",
              type: "target",
              position: qe.Left,
              className: "is-in",
              style: i?.input
            }
          ),
          /* @__PURE__ */ f(
            Ge,
            {
              id: "output-0",
              type: "source",
              position: qe.Right,
              className: "is-out",
              style: i?.output
            }
          ),
          /* @__PURE__ */ U("div", { className: "ws-node-circle", children: [
            /* @__PURE__ */ f("div", { className: "ws-node-circle-avatar", children: /* @__PURE__ */ f(Sg, { size: 20, className: "ws-icon-amber" }) }),
            /* @__PURE__ */ f(
              Yi,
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
            ia,
            {
              node: r,
              onOpenFeedbackRecord: C
            }
          ),
          /* @__PURE__ */ f(
            sa,
            {
              node: r,
              runningNode: u,
              onShowNodeDetail: l
            }
          ),
          /* @__PURE__ */ f(bn, { node: r, selected: t })
        ]
      }
    );
  }
  if (r.type === "flow") {
    const L = Dt(u) || u?.status === "success";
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
            /* @__PURE__ */ f("div", { className: "ws-node-flow-avatar", children: /* @__PURE__ */ f(_g, { size: 16, className: "ws-icon-blue" }) }),
            /* @__PURE__ */ f(
              Yi,
              {
                className: "ws-node-flow-title",
                title: r.title,
                onRename: v ? (G) => v(r.id, { title: G, titleMode: "manual" }) : void 0
              }
            )
          ] }),
          /* @__PURE__ */ f(
            Ge,
            {
              id: "input-0",
              type: "target",
              position: qe.Left,
              className: "is-in",
              style: i?.input
            }
          ),
          /* @__PURE__ */ f(
            Ge,
            {
              id: "output-0",
              type: "source",
              position: qe.Right,
              className: "is-out",
              style: i?.output
            }
          ),
          /* @__PURE__ */ f(
            ia,
            {
              node: r,
              onOpenFeedbackRecord: C
            }
          ),
          /* @__PURE__ */ f(sa, { node: r, onShowNodeDetail: l }),
          /* @__PURE__ */ f(bn, { node: r, selected: t })
        ]
      }
    );
  }
  if (r.type === "function") {
    const L = r.functionOption?.key || "", G = Qt(r, "start"), { onRunFunctionNode: de, requestConfirm: pe } = r, we = Dt(u), me = we, ve = ki(r), Oe = () => {
      de(r).catch((be) => {
        o(be instanceof Error ? be.message : "执行出错");
      });
    }, ae = () => {
      if (!me) {
        if (wb(r)) {
          pe({
            title: `执行「${r.title}」`,
            description: vb(r),
            confirmText: "执行",
            onConfirm: Oe
          });
          return;
        }
        Oe();
      }
    }, Fe = (be) => {
      be.preventDefault(), be.stopPropagation(), ae();
    };
    return /* @__PURE__ */ U(
      "div",
      {
        className: `ws-node-function-wrap ${t ? "is-selected" : ""} ${me ? "is-running" : ""} ${ve ? "has-result-card" : ""} is-${L || "default"}`,
        children: [
          /* @__PURE__ */ f(
            Xn,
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
              "aria-disabled": me,
              onClick: Fe,
              onKeyDown: (be) => {
                be.key !== "Enter" && be.key !== " " || (be.preventDefault(), be.stopPropagation(), ae());
              },
              children: [
                /* @__PURE__ */ f("div", { className: "ws-node-function-icon", children: we ? /* @__PURE__ */ f(Oo, { size: 15, className: "ws-spin" }) : Xv(L, G) }),
                /* @__PURE__ */ f("span", { className: "ws-node-function-title", children: we ? u?.status === "waiting" ? "等待中" : "运行中" : r.title })
              ]
            }
          ),
          ve ? /* @__PURE__ */ f(
            ab,
            {
              node: r,
              running: me,
              onShowNodeDetail: l
            }
          ) : null,
          /* @__PURE__ */ f(
            cr,
            {
              node: r,
              onShowNodeDetail: l
            }
          ),
          /* @__PURE__ */ f(
            Ge,
            {
              id: "input-0",
              type: "target",
              position: qe.Left,
              className: "is-in",
              style: i?.input
            }
          ),
          /* @__PURE__ */ f(
            Ge,
            {
              id: "output-0",
              type: "source",
              position: qe.Right,
              className: "is-out",
              style: i?.output
            }
          ),
          /* @__PURE__ */ f(
            ia,
            {
              node: r,
              onOpenFeedbackRecord: C
            }
          ),
          ve ? null : /* @__PURE__ */ f(sa, { node: r, onShowNodeDetail: l }),
          /* @__PURE__ */ f(bn, { node: r, selected: t })
        ]
      }
    );
  }
  if (r.type === "asset") {
    if (r.kind === "image") {
      const ae = na(r), Fe = Nn(r), be = gr(Fe, ae), Bt = ni(r, v), ct = [
        "ws-node-image-wrap",
        t ? "is-selected" : "",
        ae.imageUrl ? "has-media" : ""
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ U("div", { className: ct, children: [
        /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
          /* @__PURE__ */ f(cd, { size: 13, className: "ws-icon-green" }),
          /* @__PURE__ */ f("span", { children: r.title || "图片资产" })
        ] }),
        /* @__PURE__ */ f("div", { className: "ws-node-image-container ws-node-content-container", children: be ? /* @__PURE__ */ f("div", { className: "ws-node-scroll-content nowheel", children: /* @__PURE__ */ f(
          yr,
          {
            output: Fe,
            fallback: ae.text || r.description || "图片资产",
            mediaGridKind: "image",
            className: "ws-canvas-content-view"
          }
        ) }) : ae.imageUrl ? /* @__PURE__ */ f(
          Pa,
          {
            src: ae.imageUrl,
            alt: r.title,
            className: "ws-node-image-raw",
            onMediaSize: Bt
          }
        ) : /* @__PURE__ */ U("div", { className: "ws-node-image-empty", children: [
          /* @__PURE__ */ f(cd, { size: 24 }),
          /* @__PURE__ */ f("span", { children: ae.text || r.description || "图片资产" })
        ] }) }),
        /* @__PURE__ */ f(
          Ge,
          {
            id: "input-0",
            type: "target",
            position: qe.Left,
            className: "is-in"
          }
        ),
        /* @__PURE__ */ f(
          Ge,
          {
            id: "output-0",
            type: "source",
            position: qe.Right,
            className: "is-out"
          }
        ),
        /* @__PURE__ */ f(
          cr,
          {
            node: r,
            onShowNodeDetail: l
          }
        ),
        /* @__PURE__ */ f(bn, { node: r, selected: t })
      ] });
    }
    if (r.kind === "video") {
      const ae = na(r), Fe = Nn(r), be = gr(Fe, ae), Bt = ni(r, v), ct = [
        "ws-node-video-wrap",
        t ? "is-selected" : "",
        ae.videoUrl || ae.imageUrl ? "has-media" : ""
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ U("div", { className: ct, children: [
        /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
          /* @__PURE__ */ f(dd, { size: 13, className: "ws-icon-green" }),
          /* @__PURE__ */ f("span", { children: r.title || "视频资产" })
        ] }),
        /* @__PURE__ */ f("div", { className: "ws-node-video-container ws-node-content-container", children: be ? /* @__PURE__ */ f("div", { className: "ws-node-scroll-content nowheel", children: /* @__PURE__ */ f(
          yr,
          {
            output: Fe,
            fallback: ae.text || r.description || "视频资产",
            mediaGridKind: "video",
            className: "ws-canvas-content-view"
          }
        ) }) : ae.videoUrl ? /* @__PURE__ */ f(
          ai,
          {
            src: ae.videoUrl,
            poster: ae.videoPosterUrl,
            className: "ws-node-video-raw",
            ariaLabel: r.title || "视频资产",
            objectFit: "contain",
            allowDragFromVideo: !0,
            playButtonOnly: !0,
            onMediaSize: Bt
          },
          ae.videoUrl
        ) : ae.imageUrl ? /* @__PURE__ */ f(
          Pa,
          {
            src: ae.imageUrl,
            alt: r.title,
            className: "ws-node-video-raw",
            onMediaSize: Bt
          }
        ) : /* @__PURE__ */ U("div", { className: "ws-node-image-empty", children: [
          /* @__PURE__ */ f(dd, { size: 24 }),
          /* @__PURE__ */ f("span", { children: ae.text || r.description || "视频资产" })
        ] }) }),
        /* @__PURE__ */ f(
          Ge,
          {
            id: "input-0",
            type: "target",
            position: qe.Left,
            className: "is-in"
          }
        ),
        /* @__PURE__ */ f(
          Ge,
          {
            id: "output-0",
            type: "source",
            position: qe.Right,
            className: "is-out"
          }
        ),
        /* @__PURE__ */ f(
          cr,
          {
            node: r,
            onShowNodeDetail: l
          }
        ),
        /* @__PURE__ */ f(bn, { node: r, selected: t })
      ] });
    }
    const L = na(r), G = Sc(r), de = Nn(r), pe = mc(r), we = We(de) ? de : G ? { rich: G } : pe || L.text, me = gr(we, L), ve = !!(L.imageUrl || L.videoUrl || L.audioUrl), Oe = [
      "ws-node-text-wrap",
      t ? "is-selected" : "",
      ve ? "has-media" : ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ U("div", { className: Oe, children: [
      /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
        /* @__PURE__ */ f(Rg, { size: 13, className: "ws-icon-green" }),
        /* @__PURE__ */ f("span", { children: r.title })
      ] }),
      /* @__PURE__ */ f("div", { className: "ws-node-text-card", children: !me && L.imageUrl ? /* @__PURE__ */ f("div", { className: "ws-node-text-media", children: /* @__PURE__ */ f(
        "img",
        {
          src: L.imageUrl,
          alt: vr(L) || r.title,
          loading: "lazy",
          decoding: "async"
        }
      ) }) : !me && L.videoUrl ? /* @__PURE__ */ f("div", { className: "ws-node-text-media", children: /* @__PURE__ */ f(
        ai,
        {
          src: L.videoUrl,
          poster: L.videoPosterUrl,
          ariaLabel: vr(L) || r.title,
          objectFit: "cover",
          allowDragFromVideo: !0,
          playButtonOnly: !0
        },
        L.videoUrl
      ) }) : !me && L.audioUrl ? /* @__PURE__ */ f("div", { className: "ws-node-text-media is-audio", children: /* @__PURE__ */ f(
        Me,
        {
          fallback: /* @__PURE__ */ f(Te, { label: "正在加载音频", compact: !0 }),
          children: /* @__PURE__ */ f(hu, { src: L.audioUrl })
        }
      ) }) : !me && L.fileUrl ? /* @__PURE__ */ U("div", { className: "ws-node-text-file", children: [
        /* @__PURE__ */ f(Ha, { size: 16 }),
        /* @__PURE__ */ f("span", { children: vr(L) || "文件内容" })
      ] }) : /* @__PURE__ */ f("div", { className: "ws-node-scroll-content nowheel", children: /* @__PURE__ */ f(
        yr,
        {
          output: we,
          fallback: pe || L.text || "暂无内容",
          mediaGridKind: bs(L),
          className: "ws-canvas-content-view"
        }
      ) }) }),
      /* @__PURE__ */ f(
        Ge,
        {
          id: "input-0",
          type: "target",
          position: qe.Left,
          className: "is-in"
        }
      ),
      /* @__PURE__ */ f(
        Ge,
        {
          id: "output-0",
          type: "source",
          position: qe.Right,
          className: "is-out"
        }
      ),
      /* @__PURE__ */ f(
        cr,
        {
          node: r,
          onShowNodeDetail: l
        }
      ),
      /* @__PURE__ */ f(bn, { node: r, selected: t })
    ] });
  }
  if (r.type === "power") {
    const L = Dt(u), G = au(r.power, r.kind), de = $ ? za(
      L ? [u?.streamOutput, ei(r)] : ei(r)
    ) : null, pe = Ot(r), we = L ? "running" : u?.status === "error" ? "error" : u?.status === "success" && !pe ? "running" : pe ? "complete" : "empty", me = !!(!re && !F && !$ && !X && u?.streamStarted && (u.streamText || u.streamOutput) && u.status !== "success"), ve = me ? u?.streamOutput ? no(u.streamOutput, "audio") : {
      text: u?.streamText || "",
      imageUrl: "",
      videoUrl: "",
      audioUrl: "",
      fileUrl: ""
    } : zo(r), Oe = me ? u?.streamOutput || { text: u?.streamText || "" } : Nn(r), ae = re || F || $ || X || me || pe, Fe = !re && !F && !$ && !X && !!(ve.imageUrl || ve.videoUrl || ve.audioUrl || ve.fileUrl), be = r.embedded ? void 0 : ni(r, v), Bt = re ? kc(
      r,
      u?.streamOutput || r.resultOutput
    ) : null, ct = Bt ? Bt.status === "failed" : !!r.runError, kn = [
      "ws-node-power-wrap",
      t ? "is-selected" : "",
      re ? "is-writing" : "",
      F ? "is-storyboard" : "",
      $ ? "is-storyboard-grid" : "",
      X ? "is-video-compose" : "",
      G ? "is-audio" : "",
      r.embedded ? "is-embedded" : "",
      ae ? "has-content" : "",
      Fe ? "has-media" : ""
    ].filter(Boolean).join(" "), ge = (ce) => /* @__PURE__ */ U("div", { className: "ws-node-floating-meta", children: [
      /* @__PURE__ */ U("div", { className: "ws-node-floating-label", children: [
        /* @__PURE__ */ f(
          Fg,
          {
            power: r.power,
            kind: r.kind,
            outputType: r.outputType,
            size: 13,
            className: "ws-icon-violet"
          }
        ),
        /* @__PURE__ */ f(
          Yi,
          {
            className: "ws-node-floating-title",
            title: r.title,
            onRename: v && !V ? (ht) => v(r.id, { title: ht, titleMode: "manual" }) : void 0
          }
        )
      ] }),
      ce
    ] }), Ye = (ce, ht, Be) => /* @__PURE__ */ U(
      "div",
      {
        className: `${kn}${Be ? " is-running" : ct ? " is-error" : ""}`,
        children: [
          /* @__PURE__ */ f(
            Xn,
            {
              message: n,
              onDismiss: () => o("")
            }
          ),
          ge(ht),
          /* @__PURE__ */ U("div", { className: "ws-node-power-card", children: [
            Be ? /* @__PURE__ */ U("svg", { className: "ws-node-running-border is-spin", "aria-hidden": "true", children: [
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
            ce
          ] }),
          r.runError && !Be && !re ? /* @__PURE__ */ f(
            Rb,
            {
              projectId: a,
              node: r,
              onOpenDetail: l ? () => l(r) : void 0
            }
          ) : null,
          /* @__PURE__ */ f(
            Ge,
            {
              id: "input-0",
              type: "target",
              position: qe.Left,
              className: "is-in"
            }
          ),
          /* @__PURE__ */ f(
            Ge,
            {
              id: "output-0",
              type: "source",
              position: qe.Right,
              className: "is-out"
            }
          ),
          re || F || he || $ || X ? null : /* @__PURE__ */ f(
            cr,
            {
              node: r,
              onShowNodeDetail: l
            }
          ),
          /* @__PURE__ */ f(bn, { node: r, selected: t })
        ]
      }
    );
    return re ? /* @__PURE__ */ f(
      Me,
      {
        fallback: Ye(
          /* @__PURE__ */ f(Te, { label: "正在加载创作工作区", compact: !0 }),
          null,
          L
        ),
        children: /* @__PURE__ */ f(
          Om,
          {
            renderFrame: Ye,
            canvasRun: r.canvasRun,
            canvasRunStopping: r.canvasRunStopping,
            runningNode: u,
            onStopCanvasRun: () => r.onStopNodeCanvasRun(r.id),
            onCreateStorySetting: () => r.onCreateStorySetting(r.id),
            onCreateStoryboards: () => r.onCreateStoryboards(r.id),
            projectId: a,
            canvasId: r.canvasId,
            node: r,
            output: u?.streamOutput || Nn(r),
            running: L,
            readonly: !r.interactive,
            onAssetUpdated: (ce) => sb(r, ce),
            onOpenDetail: (ce) => l(
              ce ? { ...r, resultOutput: { writing: ce } } : r
            )
          }
        )
      }
    ) : Ye(
      /* @__PURE__ */ f(Vt, { children: X ? /* @__PURE__ */ f(
        Me,
        {
          fallback: /* @__PURE__ */ f(Te, { label: "正在加载视频合成" }),
          children: /* @__PURE__ */ f(
            Bm,
            {
              teamId: r.teamId,
              projectId: a,
              canvasId: r.canvasId,
              outputAssetId: _c(r),
              composition: r.composerDraft?.videoComposition,
              referenceItems: N.filter(
                (ce) => ce.source !== "current" || ce.id !== r.id
              ),
              connectedMediaReferences: I,
              running: L,
              onChange: M ? (ce) => M(r.id, {
                ...r.composerDraft || {},
                videoComposition: ce
              }) : void 0,
              onConnectedMediaEdgeRemove: x,
              onRun: A ? (ce) => {
                A({
                  ...r,
                  composerDraft: {
                    ...r.composerDraft || {},
                    videoComposition: ce
                  }
                }).catch(
                  (ht) => o(
                    ht instanceof Error ? ht.message : "视频合成失败"
                  )
                );
              } : void 0,
              onOpenDetail: l ? () => l(r) : void 0
            }
          )
        }
      ) : he ? /* @__PURE__ */ f(Me, { fallback: /* @__PURE__ */ f(Te, { label: "正在加载设定" }), children: /* @__PURE__ */ f(
        zm,
        {
          workspace: r.storyboardWorkspace,
          readonly: !r.interactive,
          node: r,
          onOpenDetail: l ? () => l(r) : void 0
        }
      ) }) : F ? /* @__PURE__ */ U(
        Me,
        {
          fallback: /* @__PURE__ */ f(Te, { label: "正在加载分镜内容", compact: !0 }),
          children: [
            r.settingUpdateReason && /* @__PURE__ */ f("p", { className: "ws-node-desc", role: "status", children: r.settingUpdateReason }),
            /* @__PURE__ */ f(
              Um,
              {
                output: L ? u?.streamOutput || u?.streamText || "" : ei(r),
                status: we,
                completedShotCount: Number(
                  u?.streamOutput?.meta?.completed_count || 0
                ),
                targetShotCount: u?.targetCount || 0,
                workspace: r.storyboardWorkspace,
                scriptEditContext: r.interactive && pe ? {
                  projectId: a,
                  canvasId: r.canvasId,
                  node: c,
                  onSaved: (ce) => r.onStoryboardScriptSaved(r.canvasId, r.id, ce)
                } : void 0,
                onOpenDetail: pe && l ? (ce, ht) => l(r, ht, ce) : void 0,
                onRegenerateScreenplay: r.interactive && !L ? () => {
                  r.onRunBackendNode(r.sourceNode, {
                    storyboardAction: "screenplay"
                  });
                } : void 0,
                onConfirm: r.interactive && pe ? () => y(r.id) : void 0
              }
            )
          ]
        }
      ) : $ ? /* @__PURE__ */ f(
        Me,
        {
          fallback: /* @__PURE__ */ f(Te, { label: "正在加载分镜宫格", compact: !0 }),
          children: /* @__PURE__ */ f(
            lm,
            {
              grid: de,
              aspectRatio: kv(r),
              running: L,
              layout: r.composerDraft?.storyboardGridLayout,
              onLayoutChange: M ? (ce) => M(r.id, {
                ...r.composerDraft || {},
                storyboardGridLayout: ce
              }) : void 0,
              onImport: P ? () => P(r.id) : void 0,
              onFrameImport: P ? (ce, ht) => P(r.id, ht) : void 0,
              onSlotImport: P ? (ce) => P(r.id, ce) : void 0,
              onEdit: de && l ? () => l(r) : void 0
            }
          )
        }
      ) : /* @__PURE__ */ U(Vt, { children: [
        ae ? /* @__PURE__ */ f(
          mf,
          {
            preview: ve,
            output: Oe,
            fallback: r.description,
            streaming: L && me,
            videoObjectFit: r.embedded ? "contain" : "cover",
            onMediaSize: be,
            compactMediaGrid: cf(
              r,
              ve
            )
          }
        ) : /* @__PURE__ */ f(xb, {}),
        r.settingUpdateReason && /* @__PURE__ */ f("div", { className: "ws-node-desc", role: "status", children: r.settingUpdateReason }),
        /* @__PURE__ */ f(
          ti,
          {
            active: L,
            message: u?.reconnecting ? "正在重新连接" : u?.statusText,
            compact: !0
          }
        )
      ] }) }),
      /* @__PURE__ */ f(
        Fm,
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
      Ge,
      {
        id: "input-0",
        type: "target",
        position: qe.Left,
        className: "is-in"
      }
    ),
    /* @__PURE__ */ f(
      Ge,
      {
        id: "output-0",
        type: "source",
        position: qe.Right,
        className: "is-out"
      }
    ),
    /* @__PURE__ */ f("div", { className: "ws-node-title", children: r.title }),
    /* @__PURE__ */ f("div", { className: "ws-node-desc", children: r.description }),
    /* @__PURE__ */ f(cr, { node: r, onShowNodeDetail: l }),
    /* @__PURE__ */ f(bn, { node: r, selected: t })
  ] });
}
function pf(e, t) {
  return Tc(e.data, t.data) && e.selected === t.selected;
}
function Tc(e, t) {
  return e === t || e.sourceNode === t.sourceNode && e.projectId === t.projectId && e.canvasId === t.canvasId && e.teamId === t.teamId && e.space === t.space && e.catalogCache === t.catalogCache && e.runningNode === t.runningNode && e.canvasRun === t.canvasRun && e.canvasRunStopping === t.canvasRunStopping && rf(e.groupMembers, t.groupMembers) && $v(e.groupRuntime, t.groupRuntime) && e.canvasReferenceItems === t.canvasReferenceItems && e.connectedMediaReferences === t.connectedMediaReferences && e.interactive === t.interactive && e.structureLocked === t.structureLocked && e.storyboardSourceNode === t.storyboardSourceNode && Ib(
    e.storyboardWorkspace,
    t.storyboardWorkspace
  ) && e.runBlockedReason === t.runBlockedReason && e.showNodeSettings === t.showNodeSettings && Dv(e.inputContext, t.inputContext);
}
function Ib(e, t) {
  return e === t ? !0 : !e || !t ? !1 : e.frameId === t.frameId && e.sourceNodeId === t.sourceNodeId && e.groupCount === t.groupCount && e.workNodeCount === t.workNodeCount && e.completedCount === t.completedCount && e.running === t.running && e.stopping === t.stopping && e.executionStatus === t.executionStatus && e.currentNodeTitle === t.currentNodeTitle && e.settingSource?.title === t.settingSource?.title && e.settingSource?.onOpen === t.settingSource?.onOpen && e.onReferenceResult === t.onReferenceResult && e.runBlockedReason === t.runBlockedReason && !!e.onStop == !!t.onStop && Cb(e.groups, t.groups);
}
function Cb(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => {
    const s = t[o];
    return n.id === s.id && n.title === s.title && n.materialType === s.materialType && n.memberCount === s.memberCount && n.runnableCount === s.runnableCount && n.completedCount === s.completedCount && n.failedCount === s.failedCount && n.status === s.status && n.runBlockedReason === s.runBlockedReason && n.stopping === s.stopping && !!n.onRun == !!s.onRun && !!n.onStop == !!s.onStop && Sb(n.results, s.results);
  });
}
function Sb(e, t) {
  return e === t || e.length === t.length && e.every((n, o) => {
    const s = t[o];
    return n.nodeId === s.nodeId && n.status === s.status && Tc(n.node, s.node);
  });
}
function _b(e, t) {
  return e === t || e.id === t.id && e.type === t.type && e.position.x === t.position.x && e.position.y === t.position.y && e.selected === t.selected && e.className === t.className && e.draggable === t.draggable && e.deletable === t.deletable && e.selectable === t.selectable && e.connectable === t.connectable && e.focusable === t.focusable && e.zIndex === t.zIndex && e.dragHandle === t.dragHandle && e.initialWidth === t.initialWidth && e.initialHeight === t.initialHeight && e.style?.width === t.style?.width && e.style?.height === t.style?.height ? e === t ? !0 : Tc(
    e.data,
    t.data
  ) : !1;
}
function Rb({
  projectId: e,
  node: t,
  onOpenDetail: n
}) {
  const { error: o } = Vm(e, t), { summary: s } = jm(o), r = Fo(t.resultOutput) ? t.resultOutput : {}, i = Fo(r.meta) ? r.meta : {}, c = t.kind === "video" || t.power?.kind === "video" ? "条视频" : "张", a = i.partial === !0 && i.requested_count ? `本次已生成 ${Number(i.generated_count) || 0}/${Number(i.requested_count)} ${c} · ` : t.asset ? "本次失败，显示上次结果 · " : "", u = /* @__PURE__ */ U(Vt, { children: [
    /* @__PURE__ */ f(Fu, { size: 14 }),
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
function mf({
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
  const u = ne(null), l = ne(!0), y = c ? vr(e) : "", v = gr(t, e), C = bs(e), N = !!(a && _u(t, C));
  return fe(() => {
    if (!o) {
      l.current = !0;
      return;
    }
    const I = u.current;
    !I || !l.current || (I.scrollTop = I.scrollHeight);
  }, [e.text, o]), !v && e.imageUrl ? /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-generated-media ${s ? "is-generating" : ""}`,
      children: [
        /* @__PURE__ */ f(
          Pa,
          {
            src: e.imageUrl,
            alt: y || "生成图片",
            onMediaSize: i
          }
        ),
        y ? /* @__PURE__ */ f("p", { children: y }) : null,
        /* @__PURE__ */ f(ti, { active: s })
      ]
    }
  ) : !v && e.videoUrl ? /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-generated-media ${s ? "is-generating" : ""}`,
      children: [
        /* @__PURE__ */ f(
          ai,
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
        /* @__PURE__ */ f(ti, { active: s })
      ]
    }
  ) : !v && e.audioUrl ? /* @__PURE__ */ U(
    "div",
    {
      className: `ws-node-generated-media is-audio ${s ? "is-generating" : ""}`,
      children: [
        /* @__PURE__ */ f(
          Me,
          {
            fallback: /* @__PURE__ */ f(Te, { label: "正在加载音频", compact: !0 }),
            children: /* @__PURE__ */ f(hu, { src: e.audioUrl, autoPlay: o })
          }
        ),
        /* @__PURE__ */ f(ti, { active: s })
      ]
    }
  ) : !v && e.fileUrl ? /* @__PURE__ */ U("div", { className: "ws-node-generated-file", children: [
    /* @__PURE__ */ f(Ha, { size: 16 }),
    /* @__PURE__ */ f("span", { children: y || "文件内容" })
  ] }) : /* @__PURE__ */ f(
    "div",
    {
      ref: u,
      className: `ws-node-generated-text ws-node-scroll-content nowheel ${N ? "is-compact-media-grid" : ""}`,
      onScroll: (I) => {
        const x = I.currentTarget;
        l.current = x.scrollHeight - x.scrollTop - x.clientHeight < 12;
      },
      children: /* @__PURE__ */ f(
        yr,
        {
          output: t,
          fallback: e.text || n,
          streaming: o,
          mediaGridKind: C,
          compactMediaGrid: N,
          className: "ws-canvas-content-view"
        }
      )
    }
  );
}
function Pa({
  src: e,
  alt: t,
  className: n,
  onMediaSize: o
}) {
  const [s, r] = q(e);
  return fe(() => {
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
function ti({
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
        /* @__PURE__ */ f(Oo, { size: n ? 12 : 18, className: "ws-spin", "aria-hidden": "true" }),
        /* @__PURE__ */ f("span", { children: t })
      ]
    }
  ) : null;
}
function vr(e) {
  const t = String(e.text || "").trim();
  return !t || _n(t) ? "" : t;
}
function kb(e, t) {
  if (!Number.isFinite(e) || !Number.isFinite(t) || e <= 0 || t <= 0)
    return null;
  const n = e / t, o = 330, s = 340;
  let r = o, i = r / n;
  return i > s && (i = s, r = i * n), {
    width: Math.round(Zd(r, 150, o)),
    height: Math.round(Zd(i, 150, s))
  };
}
function ni(e, t, n = 0) {
  if (!(e.groupId || !t || !Fa(e)))
    return (o, s) => {
      const r = kb(o, s);
      if (!r)
        return;
      const i = {
        width: r.width,
        height: r.height + n
      };
      Math.abs((e.width || 0) - i.width) <= 2 && Math.abs((e.height || 0) - i.height) <= 2 || t(e.id, { ...i, sizeMode: "auto" });
    };
}
function Zd(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function xb() {
  return /* @__PURE__ */ U("div", { className: "ws-node-power-empty", "aria-hidden": "true", children: [
    /* @__PURE__ */ f("span", {}),
    /* @__PURE__ */ f("span", {}),
    /* @__PURE__ */ f("span", {})
  ] });
}
function Tb(e) {
  return Mb(e.data);
}
function Mb(e) {
  return e.type === "group" ? "#e85d75" : e.type === "asset" ? "#23c483" : e.type === "power" ? "#8b5cf6" : e.type === "agent" ? "#f59e0b" : e.type === "flow" ? "#3b82f6" : "#e85d75";
}
function Ab() {
  if (typeof window > "u")
    return 0;
  const e = new URLSearchParams(window.location.search);
  return Number(e.get("project_id") || e.get("id") || 0);
}
function Db() {
  return typeof window > "u" ? 0 : Number(
    new URLSearchParams(window.location.search).get("canvas_id") || 0
  );
}
function dr(e) {
  if (typeof window > "u") return;
  const t = new URL(window.location.href);
  e > 0 ? t.searchParams.set("canvas_id", String(e)) : t.searchParams.delete("canvas_id"), window.History.prototype.replaceState.call(
    window.history,
    window.history.state,
    "",
    t
  );
}
function Pb(e) {
  if (typeof window > "u")
    return !1;
  try {
    return Tp(
      window.localStorage.getItem(
        `${cu}:${e}`
      )
    );
  } catch {
    return !1;
  }
}
function Eb() {
  if (typeof window > "u")
    return Vi;
  try {
    return du(
      Number(
        window.localStorage.getItem(uu) || Vi
      )
    );
  } catch {
    return Vi;
  }
}
function Qd(e, t) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(e, t);
    } catch {
    }
}
export {
  Qb as WorkSpacePage
};
