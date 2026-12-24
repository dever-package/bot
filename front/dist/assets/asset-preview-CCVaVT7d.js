import { j as f, a as w } from "./space-storyboard-material-CdxHZYDj.js";
import { r as st, c as Ze, n as Qe, X as tn, af as en, b as Zt, aI as nn, aF as rn, be as on, bf as sn, a6 as an, Q as cn } from "./vendor-icons-P0BZxc8N.js";
import { b as bt, d as St, a as K } from "./react-Dn6t2o0C.js";
import { c as un } from "./file-kind-BapwDkNh.js";
import { r as dn, R as fn, V as ln, M as zt } from "./media-inspector-gallery-DKsDeh-i.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./asset-preview-DrQ4NEW7.css", import.meta.url).href]);
function mn(t) {
  if (typeof t != "string")
    return t;
  const e = t.trim();
  if (!wt(e))
    return t;
  try {
    return JSON.parse(e);
  } catch {
    return t;
  }
}
function p(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function T(t) {
  return p(t) ? t : {};
}
function y(t) {
  return typeof t == "string" ? t.trim() : "";
}
function I(t) {
  const e = Number(t || 0);
  return Number.isFinite(e) ? e : 0;
}
function G(t) {
  if (t == null || t === "")
    return;
  const e = Number(t);
  return Number.isFinite(e) ? e : void 0;
}
function Qt(t) {
  const e = String(t || "").trim(), n = pn(e), r = bn(n);
  for (const i of ee([e, n, r])) {
    const o = mn(i);
    if (o !== i)
      return o;
    const s = hn(i);
    if (s !== i)
      return s;
  }
  return t;
}
function yi(t) {
  const e = String(t || "").trim();
  for (const n of te(e)) {
    const r = Qt(n);
    if (r !== n)
      return r;
  }
  return t;
}
function $(t) {
  const e = [];
  for (const n of te(
    String(t || "").trim()
  )) {
    const r = Qt(n);
    r !== n && e.push(r);
  }
  return e;
}
function pn(t) {
  let e = "", n = !1, r = !1;
  for (const i of t) {
    if (r) {
      e += i, r = !1;
      continue;
    }
    if (i === "\\") {
      e += i, r = n;
      continue;
    }
    if (i === '"') {
      n = !n, e += i;
      continue;
    }
    if (n && i.charCodeAt(0) < 32) {
      e += gn(i);
      continue;
    }
    e += i;
  }
  return e;
}
function te(t) {
  const e = [t];
  for (const n of t.matchAll(/```(?:json|storyboard)?\s*([\s\S]*?)```/gi))
    e.push(String(n[1] || "").trim());
  return e.push(..._n(t)), ee(e);
}
function _n(t) {
  const e = [];
  for (let n = 0; n < t.length; n += 1) {
    const r = t[n];
    if (r !== "{" && r !== "[")
      continue;
    const i = yn(t, n);
    i && (e.push(i), n += i.length - 1);
  }
  return e;
}
function yn(t, e) {
  const n = [];
  let r = !1, i = !1;
  for (let o = e; o < t.length; o += 1) {
    const s = t[o];
    if (i) {
      i = !1;
      continue;
    }
    if (r && s === "\\") {
      i = !0;
      continue;
    }
    if (s === '"') {
      r = !r;
      continue;
    }
    if (r)
      continue;
    if (s === "{" || s === "[") {
      n.push(s);
      continue;
    }
    if (s !== "}" && s !== "]")
      continue;
    const a = s === "}" ? "{" : "[";
    if (n.pop() !== a)
      return "";
    if (n.length === 0)
      return t.slice(e, o + 1).trim();
  }
  return "";
}
function wt(t) {
  return t.startsWith("{") && t.endsWith("}") || t.startsWith("[") && t.endsWith("]");
}
function hn(t) {
  if (!t.startsWith('"') || !t.endsWith('"'))
    return t;
  try {
    const e = JSON.parse(t);
    return typeof e == "string" ? e : t;
  } catch {
    return t;
  }
}
function gn(t) {
  switch (t) {
    case `
`:
      return "\\n";
    case "\r":
      return "\\r";
    case "	":
      return "\\t";
    default:
      return `\\u${t.charCodeAt(0).toString(16).padStart(4, "0")}`;
  }
}
function bn(t) {
  const e = t.trim();
  return !e.includes('\\"') || !e.startsWith("{") && !e.startsWith("[") ? t : e.replace(/\\"/g, '"');
}
function ee(t) {
  const e = /* @__PURE__ */ new Set();
  return t.filter((n) => {
    const r = String(n || "").trim();
    return !r || e.has(r) ? !1 : (e.add(r), !0);
  });
}
function hi(...t) {
  return t.find(
    (e) => e != null
  );
}
function gi(t) {
  try {
    return JSON.stringify(t);
  } catch {
    return "";
  }
}
const Sn = {
  audio: "editorMediaAudio",
  image: "editorMediaImage",
  mediaAudio: "editorMediaAudio",
  mediaImage: "editorMediaImage",
  mediaVideo: "editorMediaVideo",
  video: "editorMediaVideo"
}, ne = [
  "rich",
  "value",
  "doc",
  "document",
  "content",
  "data",
  "output",
  "result",
  "body"
];
function bi(t) {
  const e = re(t);
  return e.length > 120 ? `${e.slice(0, 120)}...` : e;
}
function re(t) {
  return v(t).replace(/\s+/g, " ").trim();
}
function wn(t) {
  if (typeof t != "string")
    return "";
  const e = t.trim();
  if (!xn(e))
    return "";
  const n = e.search(/"rich"\s*:/), r = n >= 0 ? e.slice(n) : e, i = [], o = /"text"\s*:\s*"((?:\\.|[^"\\])*)"/g;
  let s = null;
  for (; (s = o.exec(r)) !== null; ) {
    const a = Mn(s[1]).trim();
    a && i.push(a);
  }
  return i.join(" ").replace(/\s+/g, " ").trim();
}
function At(t) {
  const e = P(t, /* @__PURE__ */ new Set());
  return kt(e) ? e : null;
}
function Si(t) {
  try {
    return re(t);
  } catch {
    return "";
  }
}
function wi(t) {
  try {
    return At(t);
  } catch {
    return null;
  }
}
function v(t) {
  if (typeof t == "string") {
    const r = t.trim();
    if (wt(r)) {
      const i = ae(r);
      if (i !== void 0)
        return v(i).trim();
    }
    return wn(r) || t;
  }
  if (Array.isArray(t))
    return t.map(v).filter(Boolean).join(" ");
  if (!p(t))
    return "";
  const e = At(t);
  if (e)
    return se(e);
  const n = [
    typeof t.text == "string" ? t.text : "",
    typeof t.markdown == "string" ? t.markdown : ""
  ];
  for (const r of ne)
    t[r] != null && n.push(v(t[r]));
  return n.filter(Boolean).join(" ");
}
function P(t, e) {
  if (typeof t == "string") {
    const r = t.trim();
    if (!wt(r))
      return null;
    const i = ae(r);
    return i === void 0 ? null : P(i, e);
  }
  if (Array.isArray(t)) {
    const r = Pt({ type: "doc", content: t });
    if (kt(r))
      return r;
    for (const i of t) {
      const o = P(i, e);
      if (o)
        return o;
    }
    return null;
  }
  if (!p(t) || e.has(t))
    return null;
  e.add(t);
  const n = Pt(t);
  if (n)
    return n;
  if (String(t.format || "").toLowerCase() === "rich_json" && t.rich != null) {
    const r = P(t.rich, e);
    if (r)
      return r;
  }
  for (const r of ne) {
    if (t[r] == null)
      continue;
    const i = P(t[r], e);
    if (i)
      return i;
  }
  return null;
}
function Pt(t) {
  return !p(t) || oe(t.type) !== "doc" ? null : {
    type: "doc",
    attrs: p(t.attrs) ? t.attrs : void 0,
    content: ie(t.content)
  };
}
function ie(t) {
  return Array.isArray(t) ? t.map(An).filter((e) => !!e) : [];
}
function An(t) {
  if (!p(t))
    return null;
  const e = oe(t.type) || kn(t);
  if (!e)
    return null;
  const n = { type: e }, r = p(t.attrs) ? { ...t.attrs } : {};
  if (e === "heading" && q(r.level) <= 0) {
    const s = q(t.level);
    s > 0 && (r.level = s);
  }
  Object.keys(r).length > 0 && (n.attrs = r);
  const i = In(t.marks);
  if (i.length > 0 && (n.marks = i), e === "text") {
    const s = z(t.text);
    return s ? (n.text = s, n) : null;
  }
  const o = ie(t.content);
  return o.length > 0 && (n.content = o), n;
}
function kn(t) {
  if (typeof t.text == "string")
    return "text";
  const e = p(t.attrs) ? t.attrs : {};
  return q(e.level) > 0 || q(t.level) > 0 ? "heading" : "";
}
function In(t) {
  return Array.isArray(t) ? t.map((e) => {
    if (!p(e))
      return null;
    const n = z(e.type);
    return n ? {
      type: n,
      attrs: p(e.attrs) ? e.attrs : void 0
    } : null;
  }).filter(
    (e) => !!e
  ) : [];
}
function oe(t) {
  const e = z(t);
  return Sn[e] || e;
}
function se(t) {
  return t ? t.type === "text" ? t.text || "" : t.type === "editorMediaImage" || t.type === "editorMediaVideo" || t.type === "editorMediaAudio" ? z(t.attrs?.alt || t.attrs?.title || t.attrs?.src) : (t.content || []).map(se).filter(Boolean).join(" ") : "";
}
function kt(t) {
  return t ? t.type === "text" ? !!z(t.text) : t.type === "editorMediaImage" || t.type === "editorMediaVideo" || t.type === "editorMediaAudio" ? !!z(t.attrs?.src) : (t.content || []).some(kt) : !1;
}
function ae(t) {
  try {
    return JSON.parse(t);
  } catch {
    return;
  }
}
function xn(t) {
  return t.includes("rich_json") || t.includes('"rich"') || t.includes("agent_run_id") || t.includes("node_run_id");
}
function Mn(t) {
  try {
    return JSON.parse(`"${t}"`);
  } catch {
    return t.replace(/\\"/g, '"').replace(/\\n/g, `
`).replace(/\\t/g, "	").replace(/\\\\/g, "\\");
  }
}
function q(t) {
  const e = Number(t || 0);
  return Number.isFinite(e) ? e : 0;
}
function z(t) {
  return t == null ? "" : String(t).trim();
}
function It(t) {
  if (!Array.isArray(t))
    return [];
  const e = [], n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  for (const i of t) {
    if (!p(i))
      continue;
    const o = V(i.asset_id ?? i.assetId), s = de(i.kind), a = dt(i.purpose);
    if (!o || !s || !a || r.has(o))
      continue;
    let c = String(i.key || "").trim() || ut(o);
    if (n.has(c) && (c = ut(o)), n.has(c))
      continue;
    const u = V(i.version_id ?? i.versionId), d = String(i.label || "").trim() || `参考素材 ${e.length + 1}`;
    e.push({
      key: c,
      asset_id: o,
      ...u ? { version_id: u } : {},
      label: d,
      kind: s,
      purpose: a
    }), n.add(c), r.add(o);
  }
  return e;
}
function Ai(t, e, n, r, i, o) {
  const s = new Map(
    It(e).map((l) => [
      l.asset_id,
      l
    ])
  ), a = new Map(
    n.flatMap((l) => {
      const m = V(l.refId);
      return m ? [[m, l]] : [];
    })
  ), c = [], u = (t?.parts || []).map((l) => ({ ...l })), d = /* @__PURE__ */ new Set();
  for (const [l, m] of (t?.parts || []).entries()) {
    if (m.type !== "reference" || m.ref_type !== "asset")
      continue;
    const h = V(m.ref_id);
    if (!h || d.has(h))
      continue;
    const b = s.get(h), S = a.get(h), _ = de(S?.kind) || b?.kind;
    if (!_)
      continue;
    const A = V(S?.versionID || m.ref_version_id), M = String(S?.title || m.label || b?.label || "").trim() || `参考素材 ${c.length + 1}`, O = ce(
      _,
      i,
      o
    ), L = dt(m.purpose), k = dt(
      b?.purpose
    ), N = [L, k].find(
      (qe) => O.some((Xe) => Xe.value === qe)
    ) || Tn(_, i, o), ot = u[l];
    ot?.type === "reference" && (ot.purpose = N || void 0), c.push({
      key: b?.key || ut(h),
      asset_id: h,
      ...A ? { version_id: A } : {},
      label: M,
      kind: _,
      purpose: N
    }), d.add(h);
  }
  return {
    content: t ? { ...t, parts: u } : void 0,
    references: c
  };
}
function ki(t, e) {
  return e.filter(
    (n) => n.work_types.length === 0 || n.work_types.includes(t)
  ).map((n) => ({
    key: n.key,
    label: n.name,
    acceptedKinds: [...n.media_kinds]
  }));
}
function ce(t, e, n) {
  return n.filter(
    (r) => r.media_kinds.includes(t) && (r.work_types.length === 0 || r.work_types.includes(e))
  ).map((r) => ({ value: r.key, label: r.name }));
}
function ue(t, e) {
  return e.find((n) => n.key === t);
}
function Nn(t, e) {
  return ue(t, e)?.name || t;
}
function Ii(t, e, n, r) {
  const i = n.find((s) => s.key === e);
  if (!i || r.length === 0)
    return "分镜作品类型或参考用途配置无效";
  const o = /* @__PURE__ */ new Map();
  for (const s of t) {
    const a = ue(
      s.purpose,
      r
    );
    if (!a)
      return `参考素材“${s.label}”的用途无效`;
    if (!a.media_kinds.includes(s.kind))
      return `参考素材“${s.label}”的类型不支持用途“${a.name}”`;
    if (a.work_types.length > 0 && !a.work_types.includes(e))
      return `当前作品类型不支持“${s.label}”的用途“${a.name}”`;
    const c = (o.get(s.purpose) || 0) + 1;
    if (o.set(s.purpose, c), a.max_count > 0 && c > a.max_count)
      return `用途“${a.name}”最多只能选择 ${a.max_count} 个素材`;
  }
  for (const s of i.required_reference_purposes)
    if (!o.get(s))
      return `${i.name}必须添加“${Nn(
        s,
        r
      )}”`;
  return "";
}
function ut(t) {
  return `ref-${t}`;
}
function dt(t) {
  const e = String(t || "").trim();
  return e || void 0;
}
function Tn(t, e, n) {
  const r = ce(t, e, n);
  return n.find(
    (o) => o.default_media_kinds.includes(t) && (o.work_types.length === 0 || o.work_types.includes(e))
  )?.key || r[0]?.value || "";
}
function de(t) {
  const e = String(t || "").trim().toLowerCase();
  return e === "image" || e === "video" || e === "audio" ? e : void 0;
}
function V(t) {
  const e = Number(t || 0);
  return Number.isInteger(e) && e > 0 ? e : 0;
}
function On(t) {
  return typeof t == "string" && t.length > 0 && t.trim() === t;
}
const Cn = "素材库", Rn = [
  { key: "project", label: "创作" },
  { key: "tool", label: "工具" },
  { key: "dialogue", label: "对话" },
  { key: "upload", label: "上传" },
  { key: "import", label: "导入" },
  { key: "official", label: Cn }
], Dn = [
  { key: "work", label: "作品" },
  { key: "material", label: "素材" }
], En = [
  { key: "collection", label: "集合" },
  { key: "text", label: "文本" },
  { key: "image", label: "图片" },
  { key: "audio", label: "音频" },
  { key: "video", label: "视频" },
  { key: "richtext", label: "富文本" },
  { key: "file", label: "文件" }
];
function xi(t, e = {}) {
  const n = e.fallback || "资产", r = xt(Rn, t, n);
  return e[t] || r;
}
function Mi(t) {
  return xt(Dn, t, "素材");
}
function fe(t) {
  return xt(En, t, "资产");
}
function Ni(t) {
  if (t.length === 0 || t.some((r) => ["text", "richtext", "file"].includes(r)))
    return;
  const e = {
    image: "image/*",
    audio: "audio/*",
    video: "video/*"
  }, n = t.map((r) => e[r]).filter((r) => !!r);
  return n.length > 0 ? Array.from(new Set(n)).join(",") : void 0;
}
function Ti(t, e) {
  return t && (e.length === 0 || e.some((n) => ["richtext", "video"].includes(n)));
}
function Oi(t) {
  return t.id <= 0 ? !1 : t.libraryType === "material" ? t.version?.content != null : t.versionID > 0;
}
function xt(t, e, n) {
  return t.find((r) => r.key === e)?.label || n;
}
const ft = [
  { value: "auto", label: "自动", columns: 0, rows: 0, capacity: 9 },
  { value: "2x2", label: "2×2", columns: 2, rows: 2, capacity: 4 },
  { value: "3x2", label: "3×2", columns: 3, rows: 2, capacity: 6 },
  { value: "3x3", label: "3×3", columns: 3, rows: 3, capacity: 9 }
], Ln = new Set(
  ft.map((t) => t.value)
);
function Bn(t) {
  const e = String(t || "").trim().toLowerCase();
  return Ln.has(e) ? e : "auto";
}
function zn(t) {
  const e = Bn(t);
  return ft.find((n) => n.value === e) || ft[0];
}
function Ci(t, e) {
  const n = zn(t), r = Math.max(0, Math.trunc(Number(e) || 0));
  return n.value !== "auto" ? n : r === 0 || r > 6 ? { columns: 3, rows: 3, capacity: 9 } : r > 4 ? { columns: 3, rows: 2, capacity: 6 } : r > 2 ? { columns: 2, rows: 2, capacity: 4 } : { columns: 2, rows: 1, capacity: 2 };
}
function Ri(t) {
  const e = Math.max(0, Math.trunc(Number(t) || 0));
  return e <= 1 ? { columns: 1, rows: 1, capacity: 1 } : e === 2 ? { columns: 2, rows: 1, capacity: 2 } : { columns: 2, rows: 2, capacity: 4 };
}
function Di(t, e) {
  const n = Math.max(0, Math.trunc(Number(e) || 0) - 1);
  return Math.min(
    n,
    Math.max(0, Math.trunc(Number(t) || 0))
  );
}
const Pn = 50, Fn = [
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
function Ei(t) {
  const e = Math.round(t * 10) / 10;
  return Number.isInteger(e) ? e.toString() : e.toFixed(1);
}
const Li = {
  none: "原片",
  cool: "冷灰痛点",
  warm: "暖阳治愈",
  culinary: "美食焦糖",
  cinema: "电影胶片"
}, Bi = {
  none: "无包装",
  xhs_lifestyle: "小红书治愈竖屏",
  variety_promo: "综艺宣传片",
  mv_lyrics: "MV 动态歌词"
};
function zi() {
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
function Pi(t) {
  const e = T(t);
  if (Number(e.version || 0) !== 3)
    return;
  const n = Array.isArray(e.clips) ? e.clips.map(Ft).filter(Boolean) : [], r = T(e.settings), i = Array.isArray(e.audioTracks ?? e.audio_tracks) ? (e.audioTracks ?? e.audio_tracks).map(Vt).filter(Boolean) : [], o = T(e.storyboardBaseline);
  return {
    version: 3,
    ...Array.isArray(o.clips) && Array.isArray(o.audioTracks) ? {
      storyboardBaseline: {
        packaging: o.packaging,
        sfx_cues: o.sfx_cues ?? o.sfxCues,
        clips: o.clips.map(Ft).filter(Boolean),
        audioTracks: o.audioTracks.map(Vt).filter(Boolean)
      }
    } : {},
    ...e.broadcast_audio != null || e.broadcastAudio != null ? { broadcast_audio: x(e.broadcast_audio ?? e.broadcastAudio) } : {},
    ...e.preserve_ambience != null || e.preserveAmbience != null ? { preserve_ambience: x(e.preserve_ambience ?? e.preserveAmbience) } : {},
    ...e.packaging ? { packaging: { template: e.packaging.template, props: T(e.packaging.props) } } : {},
    ...Array.isArray(e.sfx_cues ?? e.sfxCues) ? { sfx_cues: (e.sfx_cues ?? e.sfxCues).map((s) => ({ type: s.type, time_sec: s.time_sec ?? s.timeSec, volume: s.volume })) } : {},
    clips: n,
    audioTracks: i,
    settings: {
      ...r.target_resolution != null || r.targetResolution != null ? { target_resolution: (r.target_resolution ?? r.targetResolution) === "1080p" ? "1080p" : "" } : {},
      ...r.quality_preset != null || r.qualityPreset != null ? { quality_preset: (r.quality_preset ?? r.qualityPreset) === "broadcast" ? "broadcast" : "" } : {},
      resolution: g(r.resolution) || "auto",
      fps: E(r.fps, 0, 120, 0)
    }
  };
}
function Fi(t) {
  const e = t.clips.reduce(
    (r, i) => r + Math.max(0, i.duration),
    0
  ), n = t.clips.reduce((r, i, o) => o >= t.clips.length - 1 || i.transitionToNext.type === "none" ? r : r + i.transitionToNext.durationMs / 1e3, 0);
  return Math.max(0, e - n);
}
function Vi(t) {
  const e = t.clips.flatMap(
    (r, i) => le(r).map(
      (o) => `${r.title || `镜头 ${i + 1}`}：${o}`
    )
  ), n = t.audioTracks.flatMap(
    (r, i) => r.audio ? [] : [`全片声音 ${i + 1}：缺少音频素材`]
  );
  return [...e, ...n];
}
function le(t) {
  const e = [];
  t.visualVideo || e.push("缺少镜头视频素材");
  for (const n of t.speechTracks)
    n.audio || e.push(`语音“${n.text}”缺少音频素材`);
  for (const n of t.subtitleTracks)
    n.speechId && !t.speechTracks.some((r) => r.id === n.speechId) && e.push(`字幕“${n.text}”未找到对应语音`);
  return [...new Set(e)];
}
function Vn(t) {
  return t ? `${t.assetId}:${t.versionId}` : "";
}
function Ui(t) {
  return t ? [
    Vn(t),
    Number(t.mediaIndex || 0),
    t.mediaUrl || ""
  ].join(":") : "";
}
function Ft(t) {
  const e = T(t), n = g(e.id);
  if (!n)
    return null;
  const r = X(
    e.visualVideo ?? e.visual_video
  ), i = X(
    e.originalAudioSource ?? e.original_audio_source
  ), o = T(
    e.transitionToNext ?? e.transition_to_next
  ), s = Array.isArray(e.speechTracks ?? e.speech_tracks) ? (e.speechTracks ?? e.speech_tracks).map(jn).filter(Boolean) : [], a = Array.isArray(
    e.subtitleTracks ?? e.subtitle_tracks
  ) ? (e.subtitleTracks ?? e.subtitle_tracks).map(Un).filter(Boolean) : [], c = pe(o.type), u = Math.round(E(o.soundLeadMs ?? o.sound_lead_ms, 0, 900, 0)), d = g(e.sourceEdgeId ?? e.source_edge_id), l = {
    id: n,
    ...e.flash_in != null || e.flashIn != null ? { flash_in: x(e.flash_in ?? e.flashIn) } : {},
    ...e.color_grade != null || e.colorGrade != null ? { color_grade: e.color_grade ?? e.colorGrade } : {},
    title: g(e.title) || r?.label || "镜头",
    ...d ? { sourceEdgeId: d } : {},
    ...I(e.sourceStart ?? e.source_start) > 0 ? { sourceStart: I(e.sourceStart ?? e.source_start) } : {},
    ...r ? { visualVideo: r } : {},
    ...i ? { originalAudioSource: i } : {},
    duration: $n(e.duration),
    originalVolume: E(
      e.originalVolume ?? e.original_volume,
      0,
      1,
      1
    ),
    ...x(e.adrAlign ?? e.adr_align) ? { adrAlign: !0 } : {},
    speechTracks: s,
    subtitleTracks: a,
    useOriginalVideo: x(
      e.useOriginalVideo ?? e.use_original_video
    ),
    blockingIssues: [],
    transitionToNext: {
      type: c,
      ...c === "none" && x(o.carryRoomTone ?? o.carry_room_tone) ? { carryRoomTone: !0, ...x(o.reactionCut ?? o.reaction_cut) ? { reactionCut: !0 } : {} } : {},
      ...c === "none" && x(o.matchColor ?? o.match_color) ? { matchColor: !0 } : {},
      ...c === "none" && x(o.seamlessContinuation ?? o.seamless_continuation) ? { seamlessContinuation: !0 } : {},
      ...c === "none" && x(o.matchAmbientLevel ?? o.match_ambient_level) ? { matchAmbientLevel: !0 } : {},
      ...c === "none" && u >= 100 ? { soundLeadMs: u } : {},
      durationMs: c === "none" ? 0 : E(
        o.durationMs ?? o.duration_ms,
        100,
        5e3,
        500
      )
    }
  };
  return l.blockingIssues = le(l), l;
}
function Un(t) {
  const e = T(t), n = g(e.id), r = g(e.text);
  if (!n || !r)
    return null;
  const i = g(e.source) === "speech" ? "speech" : "caption", o = g(e.speechId ?? e.speech_id), s = I(e.endTime ?? e.end_time);
  return {
    id: n,
    text: r,
    startTime: Math.max(0, I(e.startTime ?? e.start_time)),
    ...s > 0 ? { endTime: s } : {},
    ...o ? { speechId: o } : {},
    source: i
  };
}
function jn(t) {
  const e = T(t), n = g(e.id);
  if (!n)
    return null;
  const r = X(e.audio), i = g(e.kind) === "narration" ? "narration" : "dialogue", o = g(e.characterId ?? e.character_id), s = g(e.speechMasterId ?? e.speech_master_id), a = x(e.preNormalized ?? e.pre_normalized);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, I(e.startTime ?? e.start_time)),
    sourceStart: Math.max(0, I(e.sourceStart ?? e.source_start)),
    fit: me(e.fit, "trim"),
    kind: i,
    ...o ? { characterId: o } : {},
    ...s ? { speechMasterId: s } : {},
    ...a ? { preNormalized: !0 } : {},
    text: g(e.text),
    volume: E(e.volume, 0, 1, 1)
  };
}
function Vt(t) {
  const e = T(t), n = g(e.id);
  if (!n)
    return null;
  const r = X(e.audio), i = g(e.kind) === "narration" ? "narration" : "music", o = g(e.speechMasterId ?? e.speech_master_id);
  return {
    id: n,
    ...r ? { audio: r } : {},
    startTime: Math.max(0, I(e.startTime ?? e.start_time)),
    sourceStart: Math.max(0, I(e.sourceStart ?? e.source_start)),
    kind: i,
    ...o ? { speechMasterId: o } : {},
    volume: E(e.volume, 0, 1, i === "music" ? 0.35 : 1),
    fit: me(e.fit, i === "music" ? "trim" : "strict"),
    loop: i === "music" && x(e.loop),
    fadeOut: E(
      e.fadeOut ?? e.fade_out,
      0,
      10,
      i === "music" ? 1 : 0
    )
  };
}
function me(t, e) {
  return g(t) === "strict" ? "strict" : g(t) === "trim" ? "trim" : e;
}
function $n(t) {
  return Math.max(0, I(t));
}
function X(t) {
  const e = T(t), n = I(e.assetId ?? e.asset_id), r = I(e.versionId ?? e.version_id);
  if (!n || !r)
    return;
  const i = Gn(
    e.mediaItems ?? e.media_items ?? e.refMediaItems ?? e.ref_media_items
  );
  return {
    assetId: n,
    versionId: r,
    label: g(e.label),
    ...I(e.mediaIndex ?? e.media_index) > 0 ? { mediaIndex: I(e.mediaIndex ?? e.media_index) } : {},
    ...g(e.mediaUrl ?? e.media_url) ? { mediaUrl: g(e.mediaUrl ?? e.media_url) } : {},
    ...g(e.slicedLineId ?? e.sliced_line_id) ? { slicedLineId: g(e.slicedLineId ?? e.sliced_line_id) } : {},
    ...g(
      e.mediaThumbnail ?? e.media_thumbnail ?? e.thumbnail ?? e.poster
    ) ? {
      mediaThumbnail: g(
        e.mediaThumbnail ?? e.media_thumbnail ?? e.thumbnail ?? e.poster
      )
    } : {},
    ...i.length ? { mediaItems: i } : {}
  };
}
function Gn(t) {
  if (!Array.isArray(t))
    return [];
  const e = [], n = /* @__PURE__ */ new Set();
  for (const r of t) {
    const i = T(r), o = g(i.url), s = I(i.index);
    if (!o && s <= 0)
      continue;
    const a = s > 0 ? `index:${s}` : `url:${o}`;
    n.has(a) || (n.add(a), e.push({
      url: o,
      index: s > 0 ? s : 0,
      ...g(i.usage) ? { usage: g(i.usage) } : {}
    }));
  }
  return e;
}
function pe(t) {
  const e = g(t);
  return Fn.some(
    (n) => n.options.some((r) => r.key === e)
  ) ? e : "none";
}
function g(t) {
  return String(t ?? "").trim();
}
function E(t, e, n, r) {
  const i = Number(t);
  return Number.isFinite(i) ? Math.min(n, Math.max(e, i)) : r;
}
function x(t) {
  return t === !0 || t === 1 || t === "1" || t === "true";
}
const Kn = 15, vn = [
  "first_frame",
  "last_frame",
  "first_last",
  "next_first",
  "references",
  "none"
], Wn = "first_frame";
function _e(t) {
  return t === "first_last" ? "first_last" : "first_frame";
}
const ji = {
  first_frame: "首帧",
  last_frame: "尾帧",
  first_last: "首尾帧",
  next_first: "首帧 → 下一镜首帧",
  references: "参考图组",
  none: "无参考图"
};
function Yn(t) {
  const e = Number(t);
  return Number.isInteger(e) && e > 0 ? e : void 0;
}
function $i(t, e) {
  const n = Yn(t);
  return e ? Math.max(n || 0, Kn) : n;
}
function ye(t) {
  return t === "start" || t === "end" ? t : void 0;
}
function Hn(t) {
  return ye(t) || "start";
}
function Gi(t) {
  return Hn(t) === "end" ? "lastFrame" : "firstFrame";
}
function Ki(t) {
  return vn.includes(t) ? t : void 0;
}
function vi(t) {
  switch (t) {
    case "first_frame":
      return [{ frameRole: "start", mediaIndex: 1 }];
    case "last_frame":
      return [{ frameRole: "end", mediaIndex: 1 }];
    case "first_last":
      return Jn();
    default:
      return [];
  }
}
function Wi(t, e) {
  return e + ":" + t;
}
function at(t) {
  return typeof t == "string" ? t.trim() : "";
}
function Jn() {
  return [
    { frameRole: "start", mediaIndex: 1 },
    { frameRole: "end", mediaIndex: 2 }
  ];
}
function Yi(t) {
  if (!Array.isArray(t))
    return [];
  const e = [], n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  for (const i of t) {
    if (!i || typeof i != "object" || Array.isArray(i))
      continue;
    const o = i, s = ye(o.frameRole ?? o.frame_role), a = Number(o.mediaIndex ?? o.media_index);
    !s || !Number.isInteger(a) || a <= 0 || n.has(s) || r.has(a) || (n.add(s), r.add(a), e.push({ frameRole: s, mediaIndex: a }));
  }
  return e.sort((i, o) => i.mediaIndex - o.mediaIndex);
}
function Hi(t) {
  return Array.isArray(t) ? t.map((e) => {
    if (!e || typeof e != "object" || Array.isArray(e))
      return;
    const n = e, r = at(n.prompt);
    if (!r)
      return;
    const i = at(n.title);
    return {
      title: i || "画面",
      description: at(n.description) || i || r,
      prompt: r
    };
  }).filter((e) => !!e) : [];
}
function Ji(t, e) {
  return t?.find((n) => n.frameRole === e)?.mediaIndex || 0;
}
function qi(t, e, n) {
  const r = t[e], i = r.continue_previous ? t[e - 1] : void 0;
  return {
    start: e === 0 && n ? null : i ? { shotId: i.id, shotIndex: e - 1, role: "end" } : { shotId: r.id, shotIndex: e, role: "start" },
    end: { shotId: r.id, shotIndex: e, role: "end" }
  };
}
function Xi(t, e, n, r) {
  const i = t[e], o = qn(t, e, n, r), s = B(i?.frame_plan?.start_material_ids ?? i?.material_ids).filter(
    (c) => !i?.opening_hidden_props?.includes(c) && !i?.entering_material_ids?.includes(c)
  );
  if (!i || !o)
    return {
      anchorID: "",
      anchorFrameRole: "",
      anchorShotIndex: -1,
      materialIDs: n === "start" ? s.filter((c) => i?.frame_plan || !i?.match_previous || !t[e - 1]?.material_ids?.includes(c) || !r.some((u) => u.id === c && u.type === "prop")) : B(i?.material_ids),
      referenceKeys: B(i?.reference_keys),
      includeGlobalReferences: !0
    };
  const a = t[o.shotIndex];
  return {
    anchorID: o.id,
    anchorFrameRole: o.frameRole,
    anchorShotIndex: o.shotIndex,
    // A close-up may not show the whole subject or environment. A new
    // framing still needs the current identity, prop and scene references.
    materialIDs: n === "start" ? s : Ut(i.material_ids, s),
    referenceKeys: n === "start" ? B(i.reference_keys) : Ut(i.reference_keys, a?.reference_keys),
    includeGlobalReferences: !1
  };
}
function qn(t, e, n, r) {
  const i = t[e];
  if (i) {
    if (n === "end")
      return e > 0 && i.continue_previous ? void 0 : { id: i.id, shotIndex: e, frameRole: "start" };
    if (n === "start" && e > 0 && i.match_previous && !i.continue_previous) {
      const o = (i.frame_plan?.camera_anchor_shot_id || "").trim();
      if (o) {
        const a = t.findIndex((c, u) => u < e && c.id === o && !c.continue_previous);
        if (a >= 0)
          return { id: o, shotIndex: a, frameRole: "start" };
      }
      const s = (i.camera_setup_id || "").trim();
      if (s) {
        const a = t[e - 1]?.id || "", c = new Set(
          (i.material_ids || []).filter((d) => r?.some((l) => l.id === d && l.type === "scene"))
        );
        let u = -1;
        for (let d = e - 1; d >= 0; d--) {
          const l = t[d];
          if (c.size > 0) {
            const m = (l.material_ids || []).filter(
              (h) => r?.some((b) => b.id === h && b.type === "scene")
            );
            if (m.length > 0 && !m.some((h) => c.has(h)))
              break;
          }
          if (!l.continue_previous && l.id !== a && (l.camera_setup_id || "").trim() === s) {
            u = d;
            break;
          }
          if ((l.continuity_state?.time_jump || "").trim()) break;
        }
        if (u >= 0)
          return { id: t[u].id, shotIndex: u, frameRole: "start" };
      }
    }
  }
}
function Ut(t, e) {
  const n = new Set(B(e));
  return B(t).filter(
    (r) => !n.has(r)
  );
}
function B(t) {
  return [
    ...new Set((t || []).map((e) => e.trim()).filter(Boolean))
  ];
}
const he = 4, lt = /* @__PURE__ */ new Set([2, 3, 4, 5]);
function Mt(t) {
  if (t == null || String(t).trim() === "")
    return he;
  const e = Number(t);
  if (!Number.isInteger(e) || !lt.has(e))
    throw new Error("最短镜头时长必须是 2 到 5 秒");
  return e;
}
function Zi(t) {
  if (!(t == null || String(t).trim() === ""))
    try {
      return Mt(t);
    } catch {
      return;
    }
}
function Qi(t) {
  if (!Array.isArray(t))
    return [];
  const e = /* @__PURE__ */ new Set(), n = t.map((r) => {
    const i = p(r) ? r : {}, o = Mt(i.seconds), s = Number(i.sort);
    if (e.has(o) || !Number.isInteger(s))
      throw new Error("分镜最短时长注册信息无效");
    return e.add(o), {
      seconds: o,
      name: String(i.name || "").trim() || `${o} 秒`,
      sort: s
    };
  });
  if (n.length !== lt.size || [...lt].some(
    (r) => !e.has(r)
  ))
    throw new Error("分镜最短时长注册信息无效");
  return n.sort((r, i) => r.sort - i.sort);
}
function Xn(t) {
  return t.capture_duration ?? t.duration;
}
function to(t) {
  const e = t.shots.map(Xn);
  return [...new Set(e.filter(be))].sort(
    (n, r) => n - r
  );
}
function eo(t, e) {
  const n = ge(
    e
  );
  return n.length === 0 ? t : t.filter((r) => {
    const i = new Set(
      (r.supported_options?.duration || []).map(
        (o) => String(o).trim()
      )
    );
    return n.every((o) => i.has(String(o)));
  });
}
function no(t) {
  const e = ge(
    t
  );
  return e.length > 0 ? `没有同时支持 ${e.join("、")} 秒的可用视频模型` : "";
}
function ge(t) {
  const e = Array.isArray(t) ? t : [];
  return [
    ...new Set(e.map(Number).filter(be))
  ].sort((n, r) => n - r);
}
function be(t) {
  return Number.isInteger(t) && t >= 2;
}
const Zn = {
  image: {
    direct: ["image", "image_url", "imageUrl"],
    collections: ["images", "image_urls", "imageUrls"]
  },
  video: {
    direct: ["video", "video_url", "videoUrl"],
    collections: ["videos", "video_urls", "videoUrls"]
  },
  audio: {
    direct: ["audio", "audio_url", "audioUrl"],
    collections: ["audios", "audio_urls", "audioUrls"]
  },
  file: {
    direct: ["file", "file_url", "fileUrl"],
    collections: ["files", "file_urls", "fileUrls"]
  }
}, Qn = [
  "rich",
  "content",
  "output",
  "result",
  "data",
  "body",
  "value",
  "json",
  "media_files",
  "mediaFiles",
  "text"
];
function Nt(t) {
  return Object.fromEntries(
    t.map((e) => [e, /* @__PURE__ */ new Map()])
  );
}
function Z(t, e, n = {}) {
  const r = {
    media: t,
    enabledKinds: Object.keys(t),
    seen: n.seen || /* @__PURE__ */ new Set(),
    requestedKind: n.kind
  };
  C(e, r, 0, n.kind);
}
function tr(t, e) {
  const r = Nt(e === "audio" ? ["audio", "image"] : [e]);
  return Z(r, t, { kind: e }), Se(r), Array.from(r[e].values());
}
function Se(t) {
  const e = t.audio, n = t.image;
  if (!e || !n || e.size === 0 || e.size !== n.size)
    return;
  const r = Array.from(n.values());
  Array.from(e.values()).forEach((i, o) => {
    if (i.thumbnail)
      return;
    const s = we(
      "audio",
      i.url,
      r[o]?.url || ""
    );
    s && e.set(i.url, { ...i, thumbnail: s });
  });
}
function C(t, e, n, r, i = "") {
  if (t == null || n > 12)
    return;
  if (Array.isArray(t)) {
    const d = t.length > 1 ? "" : i;
    t.forEach(
      (l) => C(
        l,
        e,
        n + 1,
        r,
        d
      )
    );
    return;
  }
  if (typeof t == "string") {
    const d = $(t);
    if (d.length > 0) {
      d.forEach(
        (m) => C(
          m,
          e,
          n + 1,
          r,
          i
        )
      );
      return;
    }
    const l = r || e.requestedKind || ir(t);
    l && e.media[l] && Tt(t) && er(
      e.media,
      l,
      t.trim(),
      i
    );
    return;
  }
  if (typeof t != "object" || e.seen.has(t))
    return;
  e.seen.add(t);
  const o = t, s = p(o.attrs) ? o.attrs : void 0, a = rr(
    o.type,
    o.kind,
    o.media_type,
    o.mediaType,
    o.mime
  ), c = nr(
    o,
    s,
    i
  ), u = r || e.requestedKind;
  if (u && e.media[u] && (!a || a === u))
    for (const d of jt(o, u))
      C(
        d,
        e,
        n + 1,
        u,
        c
      );
  for (const d of e.enabledKinds) {
    const l = Zn[d];
    for (const m of l.direct)
      C(
        o[m],
        e,
        n + 1,
        d,
        c
      );
    for (const m of l.collections)
      C(
        o[m],
        e,
        n + 1,
        d,
        c
      );
  }
  if (a && e.media[a]) {
    for (const d of jt(o, a))
      C(
        d,
        e,
        n + 1,
        a,
        c
      );
    C(
      o.attrs,
      e,
      n + 1,
      a,
      c
    );
  }
  for (const d of Qn)
    C(
      o[d],
      e,
      n + 1
    );
}
function jt(t, e) {
  const n = [
    t.url,
    t.src,
    t.file_url,
    t.fileUrl,
    t.download_url,
    t.downloadUrl
  ];
  return e === "file" ? (n.push(t.download, t.open_url, t.openUrl, t.path), [
    n.find(
      (r) => typeof r == "string" && Tt(r)
    )
  ]) : n;
}
function er(t, e, n, r) {
  const i = t[e];
  if (!i)
    return;
  const o = we(
    e,
    n,
    r
  ), s = i.get(n);
  if (s?.thumbnail || !o) {
    s || i.set(n, { url: n });
    return;
  }
  i.set(n, { url: n, thumbnail: o });
}
function we(t, e, n) {
  const r = n.trim();
  return !r || t !== "image" && r === e.trim() ? "" : r;
}
function nr(t, e, n) {
  for (const r of [
    t.thumbnail,
    t.thumbnail_url,
    t.thumbnailUrl,
    t.poster,
    t.poster_url,
    t.posterUrl,
    t.cover,
    t.cover_url,
    t.coverUrl,
    t.first_frame_url,
    t.firstFrameUrl,
    e?.thumbnail,
    e?.thumbnail_url,
    e?.thumbnailUrl,
    e?.poster,
    e?.cover,
    n
  ])
    if (typeof r == "string" && Tt(r))
      return r.trim();
  return "";
}
function rr(...t) {
  for (const e of t) {
    const n = String(e || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
    if (["image", "mediaimage", "editormediaimage"].includes(n) || n.startsWith("image/"))
      return "image";
    if (["video", "mediavideo", "editormediavideo"].includes(n) || n.startsWith("video/"))
      return "video";
    if (["audio", "music", "voice", "mediaaudio", "editormediaaudio"].includes(
      n
    ) || n.startsWith("audio/"))
      return "audio";
    if (["file", "mediafile", "editormediafile"].includes(n) || n.startsWith("application/") || n.startsWith("text/"))
      return "file";
  }
}
function ir(t) {
  const e = t.trim();
  if (/^data:image\//i.test(e) || /\.(png|jpe?g|gif|webp|avif|svg)(?:[?#].*)?$/i.test(e))
    return "image";
  if (/^data:video\//i.test(e) || /\.(mp4|webm|mov|m4v)(?:[?#].*)?$/i.test(e))
    return "video";
  if (/^data:audio\//i.test(e) || /\.(mp3|wav|ogg|m4a|aac)(?:[?#].*)?$/i.test(e))
    return "audio";
}
function Tt(t) {
  return /^(https?:\/\/|\/|data:|blob:)/i.test(t.trim());
}
await window.DeverFront?.ensureCompat?.(["@/components/energon/content-view"]);
const mt = window.DeverFront?.sdk?.getCompatModule("@/components/energon/content-view");
if (!mt || Object.keys(mt).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/energon/content-view");
const Ot = ["image", "video", "audio"], or = 64, sr = 128 * 1024, Q = /* @__PURE__ */ Symbol("content-output-cache-miss"), $t = ke(), Gt = ke(), ar = mt, cr = ar.normalizeEnergonOutput;
function D(...t) {
  for (const e of t)
    if (typeof e == "string" && e.trim())
      return e.trim();
  return "";
}
function ur(t) {
  const e = U(
    t,
    ["lyrics", "lyric", "lrc", "song_lyrics", "songLyrics"],
    /* @__PURE__ */ new Set(),
    0
  );
  if (e)
    return { label: "歌词", text: e };
  const n = U(
    t,
    ["text"],
    /* @__PURE__ */ new Set(),
    0
  );
  return n ? { label: "创作内容", text: n } : null;
}
function U(t, e, n, r) {
  if (t == null || r > 12)
    return "";
  if (typeof t == "string") {
    for (const i of $(t)) {
      const o = U(i, e, n, r + 1);
      if (o)
        return o;
    }
    return "";
  }
  if (Array.isArray(t)) {
    for (const i of t) {
      const o = U(i, e, n, r + 1);
      if (o)
        return o;
    }
    return "";
  }
  if (!p(t) || n.has(t))
    return "";
  n.add(t);
  for (const i of e) {
    const o = W(t[i], r + 1);
    if (o)
      return o;
  }
  for (const i of [
    "output",
    "result",
    "data",
    "body",
    "value",
    "json",
    "rich",
    "content"
  ]) {
    const o = U(t[i], e, n, r + 1);
    if (o)
      return o;
  }
  return "";
}
function W(t, e) {
  if (t == null || e > 12)
    return "";
  if (typeof t == "string") {
    const n = t.trim();
    if (!n || /^(https?:\/\/|\/|data:|blob:)/i.test(n))
      return "";
    const r = $(n);
    return r.length > 0 ? r.map((i) => W(i, e + 1)).filter(Boolean).join(`
`) : n;
  }
  if (Array.isArray(t))
    return t.map((n) => W(n, e + 1)).filter(Boolean).join(`
`);
  if (!p(t))
    return "";
  for (const n of ["text", "content", "line", "lines", "value"]) {
    const r = W(t[n], e + 1);
    if (r)
      return r;
  }
  return "";
}
function dr(t) {
  const e = Ae(t);
  return !e || e.hasMedia ? "" : e.markdown;
}
function Ae(t) {
  const e = wr(t);
  return !e || !Ne(e) ? null : {
    markdown: e.content.map(Te).join(`

`).trim(),
    plainText: e.content.map(Oe).join(`

`).trim(),
    hasMedia: Ce(e)
  };
}
function fr(t) {
  return /(^|\n)\s*(#{1,6}\s|[-*+]\s|>\s|\d+\.\s|```)/m.test(t) || /(\*\*[^*]+\*\*|__[^_]+__|\[[^\]]+\]\([^)]+\)|`[^`]+`)/.test(t);
}
function ro(t) {
  return lr(t).length > 0;
}
function lr(t) {
  const e = nt(t);
  return Ot.filter((n) => e[n].size > 0);
}
function mr(t) {
  const e = nt(t);
  return Ot.reduce(
    (n, r) => n + e[r].size,
    0
  );
}
function io(t, e) {
  return Array.from(nt(t)[e].keys());
}
function oo(t, e) {
  return Array.from(nt(t)[e].values());
}
function pr(t) {
  const e = _r(t);
  return e ? Array.from(
    new Set(e.frames.map((n) => n.image.trim()).filter(Boolean))
  ) : [];
}
function _r(t) {
  const e = Ie(Gt, t);
  return e !== Q ? e : xe(
    Gt,
    t,
    H(t, /* @__PURE__ */ new Set(), 0)
  );
}
function yr(t, e) {
  const n = e.trim().toLowerCase();
  return n ? Y(t, n, /* @__PURE__ */ new Set(), 0) : !1;
}
function so(...t) {
  let e, n, r = 0;
  for (const i of t) {
    if (!Ct(i))
      continue;
    e === void 0 && (e = i);
    const o = mr(i);
    o > r && (n = i, r = o);
  }
  return r > 0 ? n : e;
}
function Ct(t) {
  return t == null || t === "" ? !1 : Array.isArray(t) ? t.length > 0 : typeof t == "object" ? Object.keys(t).length > 0 : !0;
}
function nt(t) {
  const e = Ie($t, t);
  if (e !== Q)
    return e;
  const n = Nt(Ot), r = pr(t), i = /* @__PURE__ */ new Set();
  for (const o of hr(t))
    Z(n, o, { seen: i });
  return Z(n, t), Se(n), r.length > 0 && (n.image = new Map(
    r.map((o) => [o, { url: o, thumbnail: o }])
  )), xe($t, t, n);
}
function ke() {
  return {
    objects: /* @__PURE__ */ new WeakMap(),
    strings: /* @__PURE__ */ new Map()
  };
}
function Ie(t, e) {
  if (e && typeof e == "object")
    return t.objects.has(e) ? t.objects.get(e) : Q;
  if (!Me(e) || !t.strings.has(e))
    return Q;
  const n = t.strings.get(e);
  return t.strings.delete(e), t.strings.set(e, n), n;
}
function xe(t, e, n) {
  if (e && typeof e == "object")
    return t.objects.set(e, n), n;
  if (!Me(e))
    return n;
  for (t.strings.delete(e), t.strings.set(e, n); t.strings.size > or; ) {
    const r = t.strings.keys().next().value;
    if (typeof r != "string")
      break;
    t.strings.delete(r);
  }
  return n;
}
function Me(t) {
  return typeof t == "string" && t.length <= sr;
}
function hr(t) {
  if (!Ct(t))
    return [];
  const e = cr?.(t);
  return Array.isArray(e) && e.length > 0 ? e : Array.isArray(t) ? t : [t];
}
function Y(t, e, n, r) {
  return t == null || r > 12 ? !1 : typeof t == "string" ? $(t).some(
    (i) => Y(i, e, n, r + 1)
  ) : Array.isArray(t) ? t.some(
    (i) => Y(i, e, n, r + 1)
  ) : !p(t) || n.has(t) ? !1 : (n.add(t), String(t.type || "").trim().toLowerCase() === e ? !0 : [
    t.json,
    t.output,
    t.result,
    t.data,
    t.content,
    t.body,
    t.value,
    t.text,
    t.finalOutput,
    t.final_output,
    t.rich
  ].some(
    (i) => Y(i, e, n, r + 1)
  ));
}
function H(t, e, n) {
  if (t == null || n > 12)
    return null;
  if (typeof t == "string") {
    const i = t.trim();
    if (!i || !i.startsWith("{") && !i.startsWith("["))
      return null;
    try {
      return H(JSON.parse(i), e, n + 1);
    } catch {
      return null;
    }
  }
  if (Array.isArray(t)) {
    for (const i of t) {
      const o = H(i, e, n + 1);
      if (o)
        return o;
    }
    return null;
  }
  if (!p(t) || e.has(t))
    return null;
  e.add(t);
  const r = gr(t);
  if (r)
    return r;
  for (const i of [
    "json",
    "storyboard_grid",
    "output",
    "result",
    "data",
    "content",
    "body",
    "value",
    "text",
    "rich"
  ]) {
    const o = H(t[i], e, n + 1);
    if (o)
      return o;
  }
  return null;
}
function gr(t) {
  if (String(t.type || "").trim().toLowerCase() !== "storyboard_grid" || !Array.isArray(t.frames))
    return null;
  const e = t.frames.map(br).filter((n) => !!n).sort((n, r) => n.order - r.order);
  return e.length < 2 || e.length > Pn ? null : {
    type: "storyboard_grid",
    version: Math.max(1, Math.trunc(Number(t.version) || 1)),
    title: D(t.title, "宫格图片"),
    summary: D(t.summary),
    frames: e
  };
}
function br(t, e) {
  if (!p(t))
    return null;
  const n = Math.max(1, Math.trunc(Number(t.order) || e + 1));
  return {
    id: D(t.id, `frame-${String(n).padStart(2, "0")}`),
    order: n,
    title: D(
      t.title,
      `画面 ${String(n).padStart(2, "0")}`
    ),
    description: D(t.description),
    prompt: D(t.prompt),
    status: D(t.status),
    image: Sr(
      t.image,
      t.image_url,
      t.imageUrl
    ),
    error: D(t.error),
    assetID: Kt(t.asset_id, t.assetId, t.assetID),
    assetVersionID: Kt(
      t.asset_version_id,
      t.assetVersionId,
      t.assetVersionID
    )
  };
}
function Sr(...t) {
  for (const e of t) {
    const n = Nt(["image"]);
    Z(n, e, { kind: "image" });
    const r = n.image.values().next().value;
    if (r?.url)
      return r.url;
  }
  return "";
}
function Kt(...t) {
  for (const e of t) {
    const n = Math.trunc(Number(e) || 0);
    if (n > 0)
      return n;
  }
  return 0;
}
function wr(t) {
  return p(t) ? t.type === "doc" && Array.isArray(t.content) ? t : p(t.rich) && t.rich.type === "doc" && Array.isArray(t.rich.content) ? t.rich : null : null;
}
function Ne(t) {
  return p(t) ? t.type === "text" ? !Array.isArray(t.marks) || t.marks.length === 0 : t.type === "hardBreak" ? !0 : rt(t) ? !!Re(t) : t.type !== "doc" && t.type !== "paragraph" ? !1 : Array.isArray(t.content) && t.content.every(Ne) : !1;
}
function Te(t) {
  return t.type === "text" ? String(t.text || "") : t.type === "hardBreak" ? `
` : rt(t) ? `![${Ar(
    String(t.attrs?.alt || t.attrs?.caption || "图片")
  )}](<${kr(Re(t))}>)` : Array.isArray(t.content) ? t.content.map(Te).join("") : "";
}
function Oe(t) {
  return t.type === "text" ? String(t.text || "") : t.type === "hardBreak" ? `
` : rt(t) ? "" : Array.isArray(t.content) ? t.content.map(Oe).join("") : "";
}
function Ce(t) {
  return rt(t) || !!t.content?.some((e) => Ce(e));
}
function rt(t) {
  return ["image", "mediaImage", "editorMediaImage"].includes(
    String(t.type || "")
  );
}
function Re(t) {
  return String(t.attrs?.src || "").trim();
}
function Ar(t) {
  return t.replace(/([\\\[\]])/g, "\\$1");
}
function kr(t) {
  return t.replace(/</g, "%3C").replace(/>/g, "%3E");
}
const pt = 9, De = 2, Ir = 50, vt = /* @__PURE__ */ new Set([
  "未命名",
  "未命名分镜",
  "分镜",
  "分镜脚本",
  "暂无内容简介",
  "围绕当前主题展开并完成一个连贯事件"
]), xr = ["photoreal", "stylized"], ao = {
  photoreal: "写实影像",
  stylized: "非写实影像"
}, Mr = [
  "16:9",
  "9:16",
  "1:1",
  "4:3",
  "3:4",
  "21:9"
], Nr = "16:9", Tr = [
  "shot_images",
  "final_video",
  "shot_videos",
  "storyboard_only"
], co = [
  "dialogue",
  "narration",
  "native",
  "off"
], uo = {
  dialogue: "角色对白配音",
  narration: "全片旁白配音",
  native: "视频原声",
  off: "无配音"
};
function Ee(t) {
  return t === "dialogue" || t === "narration" || t === "native" || t === "off";
}
function Le(t) {
  return t === "dialogue" || t === "narration";
}
function Be(t) {
  return t === "reading" || t === "short_video" || t === "promo" || t === "mashup" || t === "mv";
}
function Or(t) {
  return t === "mv" ? "off" : Be(t) ? "narration" : "native";
}
const Cr = {
  output_target: "final_video"
};
function Rt(t, e, n, r) {
  if (!p(t)) return;
  const i = y(t.outgoing), o = y(t.outgoing_motion), s = y(t.camera_through), a = e ? y(t.incoming) : "", c = y(t.sound_cue), u = n && t.match_action === !0, d = r ? y(t.camera_path) : "", l = Math.round(R(t.sound_lead_ms) ?? 0), m = n && !r && !u && l === 0 && t.reaction_cut === !0;
  if (!(!m && !i && !o && !s && !a && !c && !u && !d))
    return {
      outgoing: i,
      ...o ? { outgoing_motion: o } : {},
      ...s ? { camera_through: s } : {},
      incoming: a,
      sound_cue: c,
      sound_lead_ms: !m && e && c && l >= 100 ? Math.min(900, l) : 0,
      ...m ? { reaction_cut: !0 } : {},
      ...u ? { match_action: !0 } : {},
      ...d ? { camera_path: d } : {}
    };
}
function Rr(t, e) {
  return (e === "video" ? t.video_prompt : e === "start" ? t.start_framing : t.end_framing)?.trim() || "";
}
function fo(t, e) {
  return t.prompt_overrides?.[e] || Rr(t, e);
}
function Dr(t) {
  if (!p(t)) return;
  const e = y(t.start).trim(), n = y(t.end).trim(), r = y(t.video).trim();
  return e || n || r ? { ...e && { start: e }, ...n && { end: n }, ...r && { video: r } } : void 0;
}
function Er(t, e) {
  return e > 0 && t.continue_previous;
}
const Lr = [
  "storyboard",
  "json",
  "output",
  "result",
  "data",
  "content",
  "body",
  "value",
  "text",
  "finalOutput",
  "final_output",
  "rich"
];
function lo(t) {
  return Ue(t, Fr);
}
function mo(t, e) {
  if (!p(t) || !Array.isArray(t.materials))
    return null;
  const n = t.materials.map(Lt);
  if (n.some((s) => !s))
    return null;
  const r = n, i = new Set(
    r.map((s) => s.id)
  );
  if (i.size !== r.length)
    return null;
  const o = $e(t.shot, e, i);
  return o ? { shot: o, materials: r } : null;
}
function po(t) {
  return t.timeline_duration_ms && t.timeline_duration_ms > 0 ? Math.round(t.timeline_duration_ms) / 1e3 : ze(t.shots);
}
function ze(t) {
  return t.reduce(
    (e, n) => e + Math.max(0, Number(n.duration) || 0),
    0
  );
}
function Wt(t) {
  return Number.isInteger(t) && t >= De;
}
function _o(t, e) {
  const n = new Map(
    t.materials.map((r) => [r.id, r])
  );
  return e.material_ids.map((r) => n.get(r)).filter((r) => !!r);
}
function yo(t) {
  return {
    id: `shot-${t + 1}`,
    order: t + 1,
    duration: he,
    beat: "",
    transition: "",
    transition_type: "none",
    transition_duration_ms: 0,
    description: "",
    spatial_layout: "",
    start_framing: "",
    end_framing: "",
    camera_instruction: "",
    video_prompt: "",
    material_ids: [],
    reference_keys: [],
    shot_image_mode: Wn,
    match_previous: !1,
    continue_previous: !1,
    continuity_anchor: "",
    continuity_state: { entry: "", exit: "" },
    speech: [],
    captions: []
  };
}
function ho(t, e) {
  const n = new Set(t.map((o) => o.id));
  let r = t.filter((o) => o.type === e).length + 1, i = `${e}-${r}`;
  for (; n.has(i); )
    r += 1, i = `${e}-${r}`;
  return {
    id: i,
    type: e,
    name: "",
    prompt: "",
    voice: "",
    reference_keys: []
  };
}
function go(t, e) {
  const n = [], r = [];
  for (const i of t.shots) {
    i.material_ids.includes(e) && n.push(i.id);
    for (const o of i.speech)
      o.character_id === e && r.push(o.id);
  }
  return { shotIds: n, speechIds: r };
}
function bo(t) {
  let e = 0;
  const n = [];
  for (const r of t.shots) {
    for (const i of [...r.speech].sort((o, s) => o.start_time - s.start_time))
      i.kind === "narration" && i.text.trim() && n.push({ speech: i, startTime: e + i.start_time, shotId: r.id });
    e += r.duration;
  }
  return n;
}
function Br(t) {
  const e = Ke(t.workflow), n = It(t.references), r = new Set(n.map((s) => s.key)), i = new Set(
    t.materials.map((s) => s.id)
  ), o = t.shots.map((s, a) => {
    const c = a > 0 && !s.continuity_state.time_jump?.trim(), u = c && !!s.continue_previous, d = c && !u && !!s.match_previous;
    return {
      ...s,
      frame_plan: e.status === "confirmed" ? s.frame_plan : void 0,
      id: s.id || `shot-${a + 1}`,
      order: a + 1,
      transition: a > 0 ? s.transition.trim() : "",
      handoff: Rt(
        s.handoff,
        a > 0 || !!t.chapter_boundary,
        d,
        u || a === 0 && t.chapter_boundary?.connection === "continue"
      ),
      material_ids: j(s.material_ids).filter(
        (l) => i.has(l)
      ),
      reference_keys: j(s.reference_keys).filter(
        (l) => r.has(l)
      ),
      shot_image_mode: _e(s.shot_image_mode),
      shared_end_shot_id: "",
      match_previous: d,
      continue_previous: u,
      continuity_anchor: u ? s.continuity_anchor.trim() : "",
      continuity_state: Pe(
        s.continuity_state
      ),
      lyric_line_indexes: Ge(
        s.lyric_line_indexes
      )
    };
  });
  return o.forEach((s, a) => {
    const c = Er(s, a);
    if (a > 0 && (c || s.match_previous && s.handoff?.match_action)) {
      const u = o[a - 1];
      s.continuity_state.facts || (s.continuity_state.entry = u.continuity_state.exit || s.continuity_state.entry), c && (s.start_framing = u.end_framing || s.start_framing);
    }
  }), {
    ...t,
    version: pt,
    workflow: e,
    production_plan: Dt(
      t.production_plan,
      t.work_type
    ),
    target_duration: !o.length && t.screenplay ? t.target_duration : ze(o),
    target_shot_count: o.length,
    lyrics_lrc: t.work_type === "mv" ? String(t.lyrics_lrc || "") : "",
    narrator_voice: t.narrator_voice.trim(),
    aspect_ratio: Ve(t.aspect_ratio),
    references: n,
    materials: t.materials.map((s) => ({
      ...s,
      voice: s.type === "character" ? s.voice.trim() : "",
      reference_keys: j(s.reference_keys).filter(
        (a) => r.has(a)
      )
    })),
    shots: o
  };
}
function Pe(t) {
  const e = p(t) ? t : {};
  return {
    entry: y(e.entry).trim(),
    exit: y(e.exit).trim(),
    ...Array.isArray(e.facts) ? { facts: e.facts, time_jump: y(e.time_jump) } : {}
  };
}
function zr(t, e) {
  return t.material_ids.filter((n) => e.has(n)).sort().join(`
`);
}
function So(t, e) {
  const n = new Map(t.shots.map((o, s) => [o.id, s])), r = new Set([...t.materials, ...e.materials].filter((o) => o.type === "scene").map((o) => o.id)), i = (o) => zr(o, r);
  return {
    ...e,
    shots: e.shots.map((o, s) => {
      const a = n.get(o.id) ?? -1, c = t.shots[a], u = t.shots[a - 1], d = e.shots[s - 1], l = u?.id !== d?.id;
      let m = !!(d && o.continue_previous), h = !!(d && o.match_previous);
      const b = i(o), S = d ? i(d) : "", _ = !!(c && b !== i(c)) || !!(u && S !== i(u)), A = o.handoff?.camera_path, M = m && !!A && !l && (!_ || A !== c?.handoff?.camera_path);
      if (d) {
        const k = !!(b && b === S), N = !!(c && (o.start_framing !== c.start_framing || o.continuity_state.entry !== c.continuity_state.entry));
        !!o.continuity_state.time_jump?.trim() || !m && !h && (!!(c?.continue_previous || c?.match_previous) || o.scene_index != null && d.scene_index != null && o.scene_index !== d.scene_index) || !M && !k && (b || S || l || N) ? (m = !1, h = !1) : (l || _ || m && N) && (m = (k || M) && !!o.continuity_state.entry.trim() && o.continuity_state.entry.trim() === d.continuity_state.exit.trim() && (o.start_framing || "").trim() === (d.end_framing || "").trim(), h = k && !m);
      }
      let O = {};
      if (!m && (_ || l) && c?.continue_previous && u && (o.continuity_state.entry === c.continuity_state.entry && c.continuity_state.entry === u.continuity_state.exit && (O.continuity_state = { ...o.continuity_state, entry: "" }), o.start_framing === c.start_framing && c.start_framing === u.end_framing)) {
        const k = { ...o.reference_contents };
        delete k.start_framing, O = { ...O, start_framing: "", reference_contents: k };
      }
      const L = s === 0 && e.chapter_boundary?.connection === "continue";
      return {
        ...o,
        ...O,
        transition: !d || l ? "" : o.transition,
        handoff: l || _ && !M ? void 0 : Rt(
          o.handoff,
          !!(d || L),
          !m && h,
          m || L
        ),
        match_previous: !m && h,
        continue_previous: m,
        continuity_anchor: m ? o.continuity_anchor : ""
      };
    })
  };
}
function wo(t) {
  return t.workflow.status === "confirmed";
}
function Dt(t, e) {
  const n = p(t) ? t : {}, r = y(n.output_target).toLowerCase(), i = Or(e), o = {
    output_target: Tr.includes(
      r
    ) ? r : Cr.output_target,
    voice_mode: Ee(n.voice_mode) ? n.voice_mode : i,
    subtitle_mode: "off",
    shot_visual_strategy: "auto"
  };
  return e === "mv" ? {
    ...o,
    voice_mode: "off",
    subtitle_mode: "off"
  } : o;
}
function Ao(t) {
  const e = Dt(
    t.production_plan,
    t.work_type
  );
  if (it(t))
    return {
      ...e,
      output_target: "final_video",
      voice_mode: "off",
      subtitle_mode: "off"
    };
  const n = Fe(t) > 0, r = e.voice_mode === "native" ? "native" : n && Le(e.voice_mode) ? e.voice_mode : "off";
  return {
    ...e,
    output_target: "final_video",
    voice_mode: r,
    subtitle_mode: "off"
  };
}
function ko(t) {
  return t.production_plan.output_target !== "storyboard_only";
}
function Et(t) {
  return ["shot_videos", "final_video"].includes(
    t.production_plan.output_target
  );
}
function Io(t) {
  return t.production_plan.output_target === "final_video";
}
function it(t) {
  return t.work_type === "mv";
}
function xo(t) {
  return !it(t) && Et(t) && Le(t.production_plan.voice_mode) && Fe(t) > 0;
}
function Pr(t) {
  return !it(t) && Et(t) && t.production_plan.voice_mode === "native";
}
function Mo(t) {
  return !it(t) && Et(t) && (t.production_plan.voice_mode === "native" || t.production_plan.voice_mode === "off");
}
function No(t, e) {
  const n = t.shots[e], r = t.shots[e + 1], i = r?.handoff?.sound_lead_ms || 0;
  return !n || !r?.match_previous || r.continue_previous || r.handoff?.match_action || !i || !Pr(t) || n.speech.length > 0 || r.speech.some((o) => o.start_time * 1e3 < i) ? 0 : i;
}
function Fe(t) {
  return t.shots.reduce(
    (e, n) => e + n.speech.filter(qr).length,
    0
  );
}
function To(t) {
  return `${t.title.trim() || "分镜脚本"} · ${t.shots.length} 个镜头`;
}
function Oo(t) {
  return t.summary.trim() || je("", t.shots);
}
function Co(t, e) {
  return { ...t, style_prompt: e };
}
function Ve(t) {
  const e = y(t);
  return Mr.includes(e) ? e : Nr;
}
function Ue(t, e) {
  return F(t, /* @__PURE__ */ new Set(), 0, e);
}
function F(t, e, n, r) {
  if (t == null || n > 10)
    return null;
  if (typeof t == "string") {
    for (const a of $(t)) {
      const c = F(a, e, n + 1, r);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof t != "object" || e.has(t))
    return null;
  if (e.add(t), Array.isArray(t)) {
    for (const a of t) {
      const c = F(a, e, n + 1, r);
      if (c)
        return c;
    }
    return null;
  }
  const i = t, o = r(i);
  if (o)
    return o;
  const s = Yr(i);
  if (s) {
    const a = F(s, e, n + 1, r);
    if (a)
      return a;
  }
  for (const a of Lr) {
    const c = i[a];
    if (c == null || c === t)
      continue;
    const u = F(c, e, n + 1, r);
    if (u)
      return u;
  }
  return null;
}
function Fr(t) {
  const e = y(t.visual_mode).toLowerCase(), n = jr(t.work_type);
  let r;
  try {
    r = Mt(t.min_shot_duration);
  } catch {
    return null;
  }
  if (y(t.type).toLowerCase() !== "storyboard" || R(t.version) !== pt || typeof t.title != "string" || typeof t.narrator_voice != "string" || typeof t.style_prompt != "string" || !Kr(e) || !n || !Array.isArray(t.references) || !Array.isArray(t.materials) || !Array.isArray(t.shots))
    return null;
  const i = p(t.workflow) && t.workflow.status === "draft", o = t.screenplay == null ? void 0 : Vr(t.screenplay);
  if (o === null) return null;
  const s = $r(t.storyline);
  if (!s)
    return null;
  const a = It(t.references);
  if (a.length !== t.references.length)
    return null;
  const c = t.materials.map(Lt);
  if (c.some((k) => !k))
    return null;
  const u = c, d = /* @__PURE__ */ new Set();
  for (const k of u) {
    if (d.has(k.id))
      return null;
    d.add(k.id);
  }
  const l = /* @__PURE__ */ new Set(), m = p(t.chapter_boundary) && t.chapter_boundary.connection === "continue", h = t.shots.map(
    (k, N) => $e(k, N, d, i, N === 0 && m)
  );
  if (h.some((k) => !k))
    return null;
  const b = h;
  for (const [k, N] of b.entries()) {
    if (l.has(N.id))
      return null;
    l.add(N.id);
  }
  const S = R(t.target_duration), _ = R(t.target_shot_count);
  if (S == null || !Number.isInteger(S) || S < De || _ == null || !Number.isInteger(_) || _ < (o && i && !b.length ? 0 : 1) || _ > Ir)
    return null;
  const A = Ur(t, n);
  if (A === null)
    return null;
  const M = Ke(t.workflow), O = je(
    y(t.summary),
    b
  ), L = {
    ...t,
    type: "storyboard",
    version: pt,
    work_type: n,
    workflow: M,
    screenplay: o,
    production_plan: Dt(
      t.production_plan,
      n
    ),
    title: Gr(t.title, O, b),
    summary: O,
    target_duration: S,
    target_shot_count: _,
    min_shot_duration: r,
    ...A,
    lyrics_lrc: n === "mv" ? y(t.lyrics_lrc) : "",
    narrator_voice: t.narrator_voice.trim(),
    storyline: s,
    style_prompt: t.style_prompt,
    visual_mode: e,
    aspect_ratio: Ve(t.aspect_ratio),
    references: a,
    materials: u,
    shots: b
  };
  return Br(L);
}
function Vr(t) {
  if (!p(t)) return null;
  const { source: e, source_passages: n, parts: r } = t;
  return !p(e) || !Array.isArray(n) || !Array.isArray(r) || typeof e.unit_id != "string" || !e.unit_id || !["work_asset_id", "work_version_id", "asset_id", "version_id"].every(
    (i) => Number.isInteger(e[i]) && Number(e[i]) > 0
  ) || !n.length || !n.every(
    (i) => p(i) && typeof i.id == "string" && typeof i.text == "string"
  ) || !r.length || !r.every(
    (i) => p(i) && typeof i.title == "string" && typeof i.description == "string" && ["reset", "match", "continue"].includes(String(i.connection)) && Number.isInteger(i.source_start) && Number(i.source_start) > 0 && Number.isInteger(i.source_end) && Number(i.source_end) >= Number(i.source_start) && Number(i.source_end) <= n.length && Number.isInteger(i.target_duration) && Number(i.target_duration) > 0
  ) ? null : t;
}
function Ur(t, e) {
  if ([
    t.storyboard_range_start_ms,
    t.storyboard_range_end_ms,
    t.storyboard_soundtrack_duration_ms,
    t.timeline_duration_ms
  ].every((a) => a == null || a === ""))
    return {};
  const r = G(t.storyboard_range_start_ms), i = G(t.storyboard_range_end_ms), o = G(
    t.storyboard_soundtrack_duration_ms
  ), s = G(t.timeline_duration_ms);
  return !Be(e) || r == null || i == null || o == null || s == null || ![r, i, o, s].every(
    Number.isInteger
  ) || r < 0 || i <= r || i > o || s !== i - r ? null : {
    storyboard_range_start_ms: r,
    storyboard_range_end_ms: i,
    storyboard_soundtrack_duration_ms: o,
    timeline_duration_ms: s
  };
}
function jr(t) {
  const e = y(t).toLowerCase();
  return e ? On(e) ? e : null : "short";
}
function $r(t) {
  if (!p(t))
    return null;
  const e = y(t.setup), n = y(t.development), r = y(t.payoff);
  return { setup: e, development: n, payoff: r };
}
function je(t, e) {
  const n = t.trim();
  if (n)
    return n;
  const r = e.map((i) => i.description.trim()).filter(Boolean);
  return r.length > 0 ? r.join("；") : "暂无内容简介";
}
function Gr(t, e, n) {
  const r = t.trim();
  if (r && !vt.has(r))
    return r;
  const i = [e, n[0]?.beat, n[0]?.description].map((s) => String(s || "").trim()).find((s) => s && !vt.has(s));
  if (!i)
    return "分镜脚本";
  const o = i.split(/[\r\n。！？!?；;]/, 1)[0].trim();
  return Array.from(o).slice(0, 24).join("") || "分镜脚本";
}
function Kr(t) {
  return xr.includes(t);
}
function Lt(t) {
  if (!p(t))
    return null;
  const e = y(t.type).toLowerCase();
  return !Hr(e) || typeof t.id != "string" || !t.id.trim() || typeof t.name != "string" || typeof t.prompt != "string" || typeof t.voice != "string" || !Array.isArray(t.reference_keys) ? null : {
    ...t,
    id: t.id.trim(),
    type: e,
    name: t.name.trim().replace(/^[@#]+/, ""),
    prompt: t.prompt.trim(),
    voice: e === "character" ? t.voice.trim() : "",
    reference_keys: j(t.reference_keys.map(y))
  };
}
function $e(t, e, n, r = !1, i = !1) {
  if (!p(t) || typeof t.id != "string" || !t.id.trim() || typeof t.beat != "string" || !r && !t.beat.trim() || typeof t.transition != "string" || typeof t.match_previous != "boolean" || typeof t.description != "string" || t.spatial_layout != null && typeof t.spatial_layout != "string" || t.image_prompt != null && typeof t.image_prompt != "string" || t.start_framing != null && typeof t.start_framing != "string" || t.end_framing != null && typeof t.end_framing != "string" || typeof t.camera_instruction != "string" || typeof t.video_prompt != "string" || typeof t.continue_previous != "boolean" || typeof t.continuity_anchor != "string" || !p(t.continuity_state) || typeof t.continuity_state.entry != "string" || typeof t.continuity_state.exit != "string" || !Array.isArray(t.material_ids) || !Array.isArray(t.reference_keys) || !Array.isArray(t.speech) || !Array.isArray(t.captions))
    return null;
  const o = R(t.duration);
  if (o == null || !Wt(o))
    return null;
  const s = R(t.capture_duration);
  if (t.capture_duration != null && (s == null || !Wt(s) || s < o))
    return null;
  const a = t.material_ids.map(y);
  if (a.some((S) => !S || !n.has(S)) || new Set(a).size !== a.length)
    return null;
  const c = t.speech.map(vr);
  if (c.some((S) => !S))
    return null;
  const u = t.captions.map(Wr);
  if (u.some(
    (S) => !S || S.end_time > o
  ))
    return null;
  const d = e > 0 && t.continue_previous;
  if (e === 0 && (t.match_previous || t.continue_previous) || t.match_previous && t.continue_previous)
    return null;
  const l = e > 0 && !d && t.match_previous, m = t.transition.trim(), h = t.continuity_anchor.trim(), b = Pe(
    t.continuity_state
  );
  return {
    ...t,
    id: t.id.trim(),
    order: e + 1,
    duration: o,
    capture_duration: s ?? void 0,
    beat: t.beat.trim(),
    transition: e > 0 ? m : "",
    handoff: Rt(
      t.handoff,
      e > 0 || i,
      l,
      d || i
    ),
    transition_type: pe(t.transition_type),
    transition_duration_ms: Number(t.transition_duration_ms ?? 0),
    description: t.description,
    spatial_layout: y(t.spatial_layout),
    ...typeof t.image_prompt == "string" ? { image_prompt: t.image_prompt } : {},
    start_framing: y(t.image_prompt ?? t.start_framing),
    end_framing: y(t.end_framing),
    camera_instruction: t.camera_instruction,
    video_prompt: t.video_prompt,
    prompt_overrides: Dr(t.prompt_overrides),
    material_ids: a,
    reference_keys: j(t.reference_keys.map(y)),
    shot_image_mode: _e(t.shot_image_mode),
    shared_end_shot_id: "",
    match_previous: l,
    continue_previous: d,
    continuity_anchor: d ? h : "",
    continuity_state: b,
    lyric_line_indexes: Ge(
      t.lyric_line_indexes
    ),
    speech: c,
    captions: u
  };
}
function Ge(t) {
  return Array.isArray(t) ? [
    ...new Set(
      t.map(Number).filter((e) => Number.isInteger(e) && e > 0)
    )
  ].sort((e, n) => e - n) : [];
}
function vr(t) {
  if (!p(t) || typeof t.id != "string" || !t.id.trim() || typeof t.text != "string" || typeof t.subtitle_enabled != "boolean" || typeof t.subtitle_text != "string")
    return null;
  const e = y(t.kind).toLowerCase(), n = R(t.start_time);
  if (e !== "dialogue" && e !== "narration" || n == null || n < 0)
    return null;
  if (e === "narration") {
    const i = {
      ...t,
      id: t.id.trim(),
      kind: e,
      text: t.text,
      start_time: n,
      subtitle_enabled: t.subtitle_enabled,
      subtitle_text: t.subtitle_text
    };
    return delete i.character_id, delete i.speaker_mode, delete i.offscreen_speaker, i;
  }
  const r = y(t.speaker_mode).toLowerCase();
  return typeof t.character_id != "string" || r !== "visible" && r !== "offscreen" ? null : {
    ...t,
    id: t.id.trim(),
    kind: e,
    text: t.text,
    start_time: n,
    character_id: t.character_id.trim(),
    speaker_mode: r,
    offscreen_speaker: y(t.offscreen_speaker),
    subtitle_enabled: t.subtitle_enabled,
    subtitle_text: t.subtitle_text
  };
}
function Wr(t) {
  if (!p(t) || typeof t.id != "string" || !t.id.trim() || typeof t.text != "string")
    return null;
  const e = y(t.type).toLowerCase(), n = R(t.start_time), r = R(t.end_time);
  return !Jr(e) || n == null || r == null || n < 0 || r <= n ? null : {
    ...t,
    id: t.id.trim(),
    type: e,
    text: t.text,
    start_time: n,
    end_time: r
  };
}
function Ke(t) {
  const e = p(t) ? t : {}, n = y(e.status).toLowerCase() === "confirmed" ? "confirmed" : "draft";
  return {
    status: n,
    confirmed_at: n === "confirmed" ? y(e.confirmed_at) : ""
  };
}
function Yr(t) {
  const e = dr(t);
  if (e)
    return e;
  if (!p(t))
    return "";
  const n = t.type === "doc" ? t : p(t.rich) && t.rich.type === "doc" ? t.rich : null;
  return n ? ve(n).trim() : "";
}
function ve(t) {
  if (!p(t))
    return "";
  if (t.type === "text")
    return y(t.text);
  if (t.type === "hardBreak")
    return `
`;
  if (!Array.isArray(t.content))
    return "";
  const e = t.type === "doc" || t.type === "paragraph" || t.type === "codeBlock" ? `
` : "";
  return t.content.map(ve).join(e);
}
function Hr(t) {
  return t === "character" || t === "scene" || t === "prop";
}
function Jr(t) {
  return t === "caption" || t === "title" || t === "highlight";
}
function qr(t) {
  return t.text.trim().length > 0;
}
function j(t) {
  return [...new Set(t.map((e) => e.trim()).filter(Boolean))];
}
function R(t) {
  const e = typeof t == "number" ? t : Number.NaN;
  return Number.isFinite(e) ? e : null;
}
function Xr(t) {
  return Ue(t, (e) => {
    if (e.type !== "setting" || e.version !== 1 || !Array.isArray(e.materials)) return null;
    const n = e.materials.map(Lt);
    if (n.some((i) => !i)) return null;
    const r = Ee(e.voice_mode) ? e.voice_mode : void 0;
    return { ...e, ...r ? { voice_mode: r } : {}, materials: n };
  });
}
function Ro(t) {
  return Xr([t.asset?.version?.content, t.resultOutput]);
}
function Do(t, e, n, r, i) {
  if (!e || !n || e === n)
    return t;
  const o = t.findIndex((u) => i(u) === e);
  if (o < 0)
    return t;
  const s = [...t], [a] = s.splice(o, 1), c = s.findIndex((u) => i(u) === n);
  return c < 0 ? t : (s.splice(c + (r === "after" ? 1 : 0), 0, a), s);
}
function Eo(t, e, n) {
  if (!e.length)
    return t;
  const r = new Map(t.map((s) => [n(s), s])), i = [];
  for (const s of e)
    r.has(s) && i.push(r.get(s));
  const o = new Set(i.map(n));
  return [
    ...i,
    ...t.filter((s) => !o.has(n(s)))
  ];
}
function Lo(t, e) {
  return t.length === e.length && t.every((n, r) => n === e[r]);
}
const We = {
  image: "images",
  audio: "audios",
  video: "videos",
  file: "files"
};
function Ye(t, e) {
  const n = We[t], r = n ? Bt(e, t) : [];
  if (n && r.length > 0)
    return { [n]: r };
  const i = At(e);
  if (!i)
    return e;
  const o = Ae(i);
  return o && (t === "text" || fr(o.plainText)) ? { text: o.markdown } : { rich: i };
}
function Zr(t, e) {
  return Bt(t, e)[0] || "";
}
function Bt(t, e) {
  return _t(t, e).map((n) => n.url);
}
function _t(t, e) {
  return Qr(e) ? tr(t, e) : [];
}
function Bo(t, e) {
  if (!We[e])
    return 0;
  const n = Bt(t, e).length;
  if (!t || typeof t != "object" || Array.isArray(t))
    return n;
  const r = Number(
    t.media_count || 0
  );
  return Math.max(
    n,
    Number.isFinite(r) ? Math.trunc(r) : 0
  );
}
function Qr(t) {
  return t === "image" || t === "video" || t === "audio" || t === "file";
}
function tt(t, e = 0) {
  if (e > 8 || t == null) return "";
  if (typeof t == "string") return He(t) ? "" : t.trim();
  if (Array.isArray(t))
    return t.map((r) => tt(r, e + 1)).filter(Boolean)[0] || "";
  if (typeof t != "object") return "";
  const n = t;
  for (const r of [
    "summary",
    "title",
    "text",
    "caption",
    "content",
    "output",
    "result"
  ]) {
    const i = tt(n[r], e + 1);
    if (i) return i;
  }
  return "";
}
function zo(t) {
  const e = t?.source?.prompt;
  return typeof e == "string" ? e.trim() : "";
}
function ti(t) {
  const e = Zr(t, "file"), n = J(t) || dn(e), r = n.match(/\.([a-z0-9]{1,10})$/i)?.[1] || "";
  return { url: e, name: n, extension: r };
}
function J(t, e = 0) {
  if (t == null || e > 8) return "";
  if (typeof t == "string") {
    const r = t.trim();
    return He(r) ? "" : r;
  }
  if (Array.isArray(t)) {
    for (const r of t) {
      const i = J(r, e + 1);
      if (i) return i;
    }
    return "";
  }
  if (typeof t != "object") return "";
  const n = t;
  for (const r of [
    "name",
    "file_name",
    "fileName",
    "filename",
    "label",
    "title"
  ]) {
    const i = J(n[r], e + 1);
    if (i) return i;
  }
  for (const r of [
    "file",
    "files",
    "attrs",
    "data",
    "content",
    "output",
    "result"
  ]) {
    const i = J(n[r], e + 1);
    if (i) return i;
  }
  return "";
}
function He(t) {
  return /^(https?:\/\/|\/|data:|blob:)/.test(t.trim());
}
await window.DeverFront?.ensureCompat?.(["@/page/nodes/show/tooltip"]);
const yt = window.DeverFront?.sdk?.getCompatModule("@/page/nodes/show/tooltip");
if (!yt || Object.keys(yt).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/page/nodes/show/tooltip");
const ei = yt.HoverTip, ni = 12e3;
function et({
  label: t,
  side: e = "top",
  sideOffset: n = 7,
  className: r = "",
  children: i
}) {
  return /* @__PURE__ */ f(
    ei,
    {
      content: t,
      side: e,
      sideOffset: n,
      layerZIndex: ni,
      className: `max-w-80 whitespace-normal break-words ${r}`.trim(),
      children: i
    }
  );
}
await window.DeverFront?.ensureCompat?.(["@/components/energon/content-view"]);
const ht = window.DeverFront?.sdk?.getCompatModule("@/components/energon/content-view");
if (!ht || Object.keys(ht).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/energon/content-view");
const Yt = ht, Ht = Yt.ContentView || Yt.EnergonContentView;
function Je({
  output: t,
  fallback: e = "",
  streaming: n = !1,
  emptyText: r = "暂无内容",
  className: i,
  markdownClassName: o,
  richClassName: s,
  mediaLayout: a = "default"
}) {
  const c = ri(t, e);
  return Ht ? /* @__PURE__ */ f(ii, { className: i, children: /* @__PURE__ */ f(
    Ht,
    {
      output: c,
      streaming: n,
      emptyText: r,
      markdownClassName: o,
      richClassName: s,
      mediaLayout: a
    }
  ) }) : e ? /* @__PURE__ */ f("div", { className: i, children: e }) : null;
}
function ri(t, e = "") {
  return Ct(t) ? t : e ? { text: e } : t;
}
function ii({
  className: t,
  children: e
}) {
  const n = (r) => {
    oi(r.target) && r.stopPropagation();
  };
  return /* @__PURE__ */ f(
    "div",
    {
      className: t,
      onPointerDown: n,
      onClick: n,
      children: e
    }
  );
}
function oi(t) {
  return t instanceof Element && !!t.closest(
    "a, button, input, textarea, select, audio, video, [role='button']"
  );
}
function si(t) {
  if (!t) return !1;
  const e = document.querySelectorAll('[data-slot="dialog-layer"]');
  return e.item(e.length - 1)?.contains(t) || !1;
}
const Po = 10040;
function Fo({
  ariaLabel: t,
  header: e,
  children: n,
  onRequestClose: r,
  onEscape: i,
  layer: o = "default",
  className: s
}) {
  const a = bt(null);
  St(() => {
    const u = (d) => {
      d.key !== "Escape" || d.defaultPrevented || !si(a.current) || (d.preventDefault(), d.stopImmediatePropagation(), (i || r)());
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [i, r]);
  const c = /* @__PURE__ */ f(
    "div",
    {
      ref: a,
      className: ["wb-detail-backdrop", o === "nested" && "is-nested", s].filter(Boolean).join(" "),
      "data-slot": "dialog-layer",
      role: "presentation",
      onMouseDown: (u) => {
        u.stopPropagation(), u.target === u.currentTarget && r();
      },
      children: /* @__PURE__ */ w(
        "section",
        {
          className: "wb-detail-dialog",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": t,
          onMouseDown: (u) => u.stopPropagation(),
          children: [
            e,
            n
          ]
        }
      )
    }
  );
  return typeof document > "u" ? null : un(c, document.body);
}
function Vo({
  icon: t,
  title: e,
  subtitle: n,
  titleStatus: r,
  versionSelect: i,
  state: o,
  updatedAt: s,
  actions: a,
  downloadUrl: c,
  onClose: u
}) {
  return /* @__PURE__ */ w("header", { className: "wb-detail-head", children: [
    /* @__PURE__ */ w("div", { className: "wb-detail-heading", children: [
      /* @__PURE__ */ f("span", { className: "wb-detail-kind-icon", "aria-hidden": "true", children: t }),
      /* @__PURE__ */ w("div", { children: [
        /* @__PURE__ */ f("strong", { children: e || "详情" }),
        n ? /* @__PURE__ */ f("span", { children: n }) : null
      ] })
    ] }),
    r && /* @__PURE__ */ f("div", { className: "wb-detail-title-status", children: r }),
    /* @__PURE__ */ w("div", { className: "wb-detail-meta", children: [
      i,
      o,
      s ? /* @__PURE__ */ f("time", { children: s }) : null
    ] }),
    /* @__PURE__ */ w("div", { className: "wb-detail-actions", children: [
      a,
      c ? /* @__PURE__ */ f(et, { label: "下载内容", children: /* @__PURE__ */ f(
        fn,
        {
          url: c,
          name: e,
          className: "wb-detail-icon-button"
        }
      ) }) : null,
      /* @__PURE__ */ f(et, { label: "关闭", children: /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: "wb-detail-icon-button",
          onClick: u,
          "aria-label": "关闭详情",
          children: /* @__PURE__ */ f(tn, { size: 18 })
        }
      ) })
    ] })
  ] });
}
function Uo({
  options: t,
  currentVersionId: e,
  selectedVersionId: n,
  total: r,
  hasMore: i,
  loading: o,
  loadingMore: s,
  error: a,
  disabled: c = !1,
  onSelect: u,
  onLoadMore: d,
  onRetry: l
}) {
  const [m, h] = K(!1), b = bt(null), S = t.find((_) => _.id === n) || t.find((_) => _.id === e);
  return St(() => {
    if (!m) return;
    const _ = (A) => {
      b.current?.contains(A.target) || h(!1);
    };
    return document.addEventListener("mousedown", _), () => document.removeEventListener("mousedown", _);
  }, [m]), !n && !o ? null : /* @__PURE__ */ w("div", { className: "wb-detail-version-select", ref: b, children: [
    /* @__PURE__ */ w(
      "button",
      {
        type: "button",
        className: "wb-detail-version-trigger",
        "aria-haspopup": "listbox",
        "aria-expanded": m,
        disabled: c || o && t.length === 0,
        onClick: () => h((_) => !_),
        children: [
          o && t.length === 0 ? /* @__PURE__ */ f(st, { size: 12, className: "wb-detail-spin" }) : null,
          /* @__PURE__ */ f("span", { children: qt(S?.version) }),
          r > 0 ? /* @__PURE__ */ w("small", { children: [
            r,
            " 个版本"
          ] }) : null,
          /* @__PURE__ */ f(Ze, { size: 13 })
        ]
      }
    ),
    m ? /* @__PURE__ */ f("div", { className: "wb-detail-version-menu", role: "listbox", children: /* @__PURE__ */ w(
      "div",
      {
        className: "wb-detail-version-options",
        onScroll: (_) => {
          const A = _.currentTarget;
          i && !s && A.scrollHeight - A.scrollTop - A.clientHeight < 36 && d();
        },
        children: [
          t.length > 0 ? t.map((_) => {
            const A = _.id === n, M = _.id === e;
            return /* @__PURE__ */ w(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": A,
                className: A ? "is-selected" : "",
                onClick: () => {
                  h(!1), u(_.value);
                },
                children: [
                  /* @__PURE__ */ w("span", { children: [
                    /* @__PURE__ */ f("strong", { children: qt(_.version) }),
                    M ? /* @__PURE__ */ f("small", { children: "当前" }) : null
                  ] }),
                  /* @__PURE__ */ f("time", { children: ai(_.updatedAt) }),
                  A ? /* @__PURE__ */ f(Qe, { size: 13 }) : /* @__PURE__ */ f("i", { "aria-hidden": "true" })
                ]
              },
              _.id
            );
          }) : a ? /* @__PURE__ */ f(Jt, { error: a, onRetry: l }) : /* @__PURE__ */ w("div", { className: "wb-detail-version-message", children: [
            o ? /* @__PURE__ */ f(st, { size: 14, className: "wb-detail-spin" }) : null,
            /* @__PURE__ */ f("span", { children: o ? "正在读取版本" : "暂无版本" })
          ] }),
          a && t.length > 0 ? /* @__PURE__ */ f(Jt, { error: a, onRetry: l }) : null,
          s ? /* @__PURE__ */ w("div", { className: "wb-detail-version-loading", children: [
            /* @__PURE__ */ f(st, { size: 13, className: "wb-detail-spin" }),
            "正在加载更多"
          ] }) : null
        ]
      }
    ) }) : null
  ] });
}
function Jt({
  error: t,
  onRetry: e
}) {
  return /* @__PURE__ */ w("div", { className: "wb-detail-version-message is-error", children: [
    /* @__PURE__ */ f("span", { children: t }),
    /* @__PURE__ */ w("button", { type: "button", onClick: e, children: [
      /* @__PURE__ */ f(en, { size: 12 }),
      "重试"
    ] })
  ] });
}
function qt(t) {
  const e = Number(t || 0);
  return e > 0 ? `第${e}版` : "版本";
}
function ai(t) {
  const e = String(t || "").trim();
  return e ? e.replace("T", " ").replace(/\.\d+(Z)?$/, "").replace(/Z$/, "") : "";
}
await window.DeverFront?.ensureCompat?.(["@/components/energon/content-view"]);
const gt = window.DeverFront?.sdk?.getCompatModule("@/components/energon/content-view");
if (!gt || Object.keys(gt).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/energon/content-view");
const ci = gt.EnergonAudioPlayer;
function ui({
  src: t,
  autoPlay: e = !1
}) {
  return /* @__PURE__ */ f("div", { className: "wb-asset-audio-preview", children: /* @__PURE__ */ f(
    ci,
    {
      src: t,
      autoPlay: e,
      className: "h-full min-h-0 border-0 bg-transparent p-0 shadow-none"
    }
  ) });
}
function Xt({
  content: t,
  summary: e,
  compact: n = !1
}) {
  const r = ti(t), i = r.name || e || "文件", o = r.extension ? r.extension.toUpperCase() : "FILE", s = r.extension ? `${r.extension.toUpperCase()} 文件` : "文件";
  return n ? /* @__PURE__ */ w("div", { className: "wb-asset-file-card-preview", children: [
    /* @__PURE__ */ f("strong", { children: o }),
    /* @__PURE__ */ f(et, { label: i, children: /* @__PURE__ */ f("p", { children: i }) }),
    /* @__PURE__ */ f("span", { children: "文件" })
  ] }) : /* @__PURE__ */ w("section", { className: "wb-asset-file-preview", children: [
    /* @__PURE__ */ f("span", { className: "wb-asset-file-icon", children: /* @__PURE__ */ f(Zt, { "aria-hidden": "true" }) }),
    /* @__PURE__ */ w("div", { className: "wb-asset-file-copy", children: [
      /* @__PURE__ */ f(et, { label: i, children: /* @__PURE__ */ f("strong", { children: i }) }),
      /* @__PURE__ */ f("span", { children: s })
    ] }),
    r.url ? /* @__PURE__ */ w("a", { href: r.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ f(nn, { "aria-hidden": "true" }),
      /* @__PURE__ */ f("span", { children: "打开文件" })
    ] }) : /* @__PURE__ */ f("span", { className: "wb-asset-file-unavailable", children: "文件暂不可用" })
  ] });
}
function ct({
  kind: t,
  src: e,
  poster: n
}) {
  const r = bt(null), [i, o] = K(""), [s, a] = K(""), [c, u] = K(""), d = i === e, l = s === e, m = c === e;
  St(() => {
    const S = r.current;
    if (!e || !S || typeof IntersectionObserver > "u") {
      o(e);
      return;
    }
    const _ = new IntersectionObserver(
      (A) => {
        A.some((M) => M.isIntersecting) && (o(e), _.disconnect());
      },
      { rootMargin: "320px 0px" }
    );
    return _.observe(S), () => _.disconnect();
  }, [e]);
  function h() {
    a(e), u("");
  }
  function b() {
    a(""), u(e);
  }
  return /* @__PURE__ */ w(
    "div",
    {
      ref: r,
      className: [
        "wb-asset-lazy-cover",
        `is-${t}`,
        l ? "is-loaded" : "is-pending",
        m ? "is-failed" : ""
      ].filter(Boolean).join(" "),
      children: [
        d && (t === "video" || !m) ? t === "image" ? /* @__PURE__ */ f(
          "img",
          {
            src: e,
            alt: "",
            loading: "lazy",
            decoding: "async",
            onLoad: h,
            onError: b
          }
        ) : /* @__PURE__ */ f(
          ln,
          {
            src: e,
            poster: n,
            style: { position: "absolute", inset: 0 },
            ariaHidden: !0,
            onLoad: h,
            onError: b
          }
        ) : null,
        m ? /* @__PURE__ */ f("span", { children: "封面加载失败" }) : null
      ]
    }
  );
}
function di({
  kind: t,
  content: e,
  summary: n
}) {
  const r = Ye(t, e), i = n || tt(e) || fe(t), o = yr(r, "storyboard") ? { text: i } : r;
  return /* @__PURE__ */ f("div", { className: `wb-asset-card-text-preview is-${t}`, children: /* @__PURE__ */ f(
    Je,
    {
      output: o,
      fallback: i,
      emptyText: i,
      className: "wb-asset-card-text-content",
      markdownClassName: "wb-asset-card-prose",
      richClassName: "wb-asset-card-prose"
    }
  ) });
}
function jo({
  kind: t,
  content: e,
  summary: n,
  prompt: r,
  compact: i = !1
}) {
  const o = _t(e, t), s = o.map((c) => c.url), a = s[0] || "";
  if (!i) {
    const c = t === "audio" ? ur(e) : null;
    if ((t === "image" || t === "video") && s.length > 0)
      return /* @__PURE__ */ f(
        zt,
        {
          kind: t,
          mediaItems: o,
          downloadable: !0,
          className: "wb-asset-media-gallery"
        }
      );
    if (t === "audio")
      return /* @__PURE__ */ f(
        zt,
        {
          kind: "audio",
          mediaItems: o,
          downloadable: !0,
          className: "wb-asset-media-gallery",
          supplementalText: c || (r ? { label: "语音文本", text: r } : null),
          attachmentUrls: _t(e, "file").map(
            (d) => d.url
          )
        }
      );
    if (t === "file")
      return /* @__PURE__ */ f(Xt, { content: e, summary: n });
    const u = Ye(t, e);
    return /* @__PURE__ */ f(
      Je,
      {
        output: u,
        fallback: n || "",
        emptyText: "该版本暂无可预览内容",
        className: "wb-asset-preview-content",
        markdownClassName: "wb-asset-detail-prose",
        richClassName: "wb-asset-detail-prose",
        mediaLayout: "detail"
      }
    );
  }
  return t === "image" && a ? /* @__PURE__ */ f(ct, { kind: "image", src: a }) : t === "video" && a ? /* @__PURE__ */ f(
    ct,
    {
      kind: "video",
      src: a,
      poster: o[0]?.thumbnail
    }
  ) : t === "audio" ? o[0]?.thumbnail ? /* @__PURE__ */ f(ct, { kind: "image", src: o[0].thumbnail }) : /* @__PURE__ */ f(ui, { src: a }) : t === "file" ? /* @__PURE__ */ f(Xt, { content: e, summary: n, compact: !0 }) : t === "text" || t === "richtext" ? /* @__PURE__ */ f(di, { kind: t, content: e, summary: n }) : /* @__PURE__ */ f("div", { className: "wb-asset-card-fallback", children: /* @__PURE__ */ f("p", { children: n || tt(e) || fe(t) }) });
}
function $o({ kind: t }) {
  switch (t) {
    case "collection":
      return /* @__PURE__ */ f(cn, { "aria-hidden": "true" });
    case "image":
      return /* @__PURE__ */ f(an, { "aria-hidden": "true" });
    case "audio":
      return /* @__PURE__ */ f(sn, { "aria-hidden": "true" });
    case "video":
      return /* @__PURE__ */ f(on, { "aria-hidden": "true" });
    case "file":
      return /* @__PURE__ */ f(rn, { "aria-hidden": "true" });
    default:
      return /* @__PURE__ */ f(Zt, { "aria-hidden": "true" });
  }
}
export {
  Do as $,
  wo as A,
  et as B,
  qi as C,
  Po as D,
  Vo as E,
  Fo as F,
  Ir as G,
  Li as H,
  ai as I,
  Uo as J,
  zi as K,
  ce as L,
  De as M,
  Nn as N,
  ue as O,
  go as P,
  Eo as Q,
  Le as R,
  co as S,
  Oo as T,
  xr as U,
  ao as V,
  Mr as W,
  Be as X,
  po as Y,
  Co as Z,
  Lo as _,
  Ye as a,
  wn as a$,
  yo as a0,
  Ei as a1,
  Ui as a2,
  Pi as a3,
  Fi as a4,
  Vi as a5,
  Vn as a6,
  Bi as a7,
  Fn as a8,
  Ct as a9,
  Qi as aA,
  Mt as aB,
  he as aC,
  ki as aD,
  Ii as aE,
  eo as aF,
  no as aG,
  Ai as aH,
  Je as aI,
  it as aJ,
  xo as aK,
  Mo as aL,
  le as aM,
  bo as aN,
  No as aO,
  Kn as aP,
  $i as aQ,
  Io as aR,
  Wi as aS,
  Gi as aT,
  Ji as aU,
  D as aV,
  ro as aW,
  so as aX,
  Ie as aY,
  xe as aZ,
  Q as a_,
  Bo as aa,
  jo as ab,
  fe as ac,
  $o as ad,
  _r as ae,
  yr as af,
  zo as ag,
  Mi as ah,
  Rn as ai,
  En as aj,
  Dn as ak,
  Ti as al,
  bi as am,
  I as an,
  hi as ao,
  Bn as ap,
  Zi as aq,
  It as ar,
  Yn as as,
  On as at,
  G as au,
  ge as av,
  Hi as aw,
  Yi as ax,
  ye as ay,
  Ki as az,
  Ni as b,
  Si as b0,
  ke as b1,
  yi as b2,
  cr as b3,
  pn as b4,
  ee as b5,
  Oi as b6,
  Pn as b7,
  Ao as b8,
  ui as b9,
  mr as ba,
  hr as bb,
  Ci as bc,
  Di as bd,
  Ri as be,
  zn as bf,
  ft as bg,
  ri as bh,
  ii as bi,
  pr as bj,
  _t as bk,
  ko as bl,
  Et as bm,
  vi as bn,
  ji as bo,
  _o as bp,
  to as bq,
  Xn as br,
  Xi as bs,
  fo as bt,
  Pr as bu,
  To as bv,
  Ae as bw,
  fr as bx,
  At as by,
  y as bz,
  xi as c,
  lr as d,
  io as e,
  Bt as f,
  p as g,
  mo as h,
  si as i,
  wi as j,
  gi as k,
  re as l,
  mn as m,
  Br as n,
  dr as o,
  lo as p,
  Xr as q,
  So as r,
  Rr as s,
  tr as t,
  ur as u,
  oo as v,
  Ro as w,
  Zr as x,
  uo as y,
  ho as z
};
