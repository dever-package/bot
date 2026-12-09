import { j as st } from "./preloadable-DrOjUpS5.js";
function Zt(t) {
  if (typeof t != "string")
    return t;
  const n = t.trim();
  if (!rn(n))
    return t;
  try {
    return JSON.parse(n);
  } catch {
    return t;
  }
}
function _(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function kr(t) {
  return _(t) ? t : {};
}
function l(t) {
  return typeof t == "string" ? t.trim() : "";
}
function Mr(t) {
  const n = Number(t || 0);
  return Number.isFinite(n) ? n : 0;
}
function B(t) {
  if (t == null || t === "")
    return;
  const n = Number(t);
  return Number.isFinite(n) ? n : void 0;
}
function _t(t) {
  const n = String(t || "").trim(), r = vt(n), e = sn(r);
  for (const o of yt([n, r, e])) {
    const i = Zt(o);
    if (i !== o)
      return i;
    const s = en(o);
    if (s !== o)
      return s;
  }
  return t;
}
function wr(t) {
  const n = String(t || "").trim();
  for (const r of pt(n)) {
    const e = _t(r);
    if (e !== r)
      return e;
  }
  return t;
}
function E(t) {
  const n = [];
  for (const r of pt(
    String(t || "").trim()
  )) {
    const e = _t(r);
    e !== r && n.push(e);
  }
  return n;
}
function vt(t) {
  let n = "", r = !1, e = !1;
  for (const o of t) {
    if (e) {
      n += o, e = !1;
      continue;
    }
    if (o === "\\") {
      n += o, e = r;
      continue;
    }
    if (o === '"') {
      r = !r, n += o;
      continue;
    }
    if (r && o.charCodeAt(0) < 32) {
      n += on(o);
      continue;
    }
    n += o;
  }
  return n;
}
function pt(t) {
  const n = [t];
  for (const r of t.matchAll(/```(?:json|storyboard)?\s*([\s\S]*?)```/gi))
    n.push(String(r[1] || "").trim());
  return n.push(...tn(t)), yt(n);
}
function tn(t) {
  const n = [];
  for (let r = 0; r < t.length; r += 1) {
    const e = t[r];
    if (e !== "{" && e !== "[")
      continue;
    const o = nn(t, r);
    o && (n.push(o), r += o.length - 1);
  }
  return n;
}
function nn(t, n) {
  const r = [];
  let e = !1, o = !1;
  for (let i = n; i < t.length; i += 1) {
    const s = t[i];
    if (o) {
      o = !1;
      continue;
    }
    if (e && s === "\\") {
      o = !0;
      continue;
    }
    if (s === '"') {
      e = !e;
      continue;
    }
    if (e)
      continue;
    if (s === "{" || s === "[") {
      r.push(s);
      continue;
    }
    if (s !== "}" && s !== "]")
      continue;
    const a = s === "}" ? "{" : "[";
    if (r.pop() !== a)
      return "";
    if (r.length === 0)
      return t.slice(n, i + 1).trim();
  }
  return "";
}
function rn(t) {
  return t.startsWith("{") && t.endsWith("}") || t.startsWith("[") && t.endsWith("]");
}
function en(t) {
  if (!t.startsWith('"') || !t.endsWith('"'))
    return t;
  try {
    const n = JSON.parse(t);
    return typeof n == "string" ? n : t;
  } catch {
    return t;
  }
}
function on(t) {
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
function sn(t) {
  const n = t.trim();
  return !n.includes('\\"') || !n.startsWith("{") && !n.startsWith("[") ? t : n.replace(/\\"/g, '"');
}
function yt(t) {
  const n = /* @__PURE__ */ new Set();
  return t.filter((r) => {
    const e = String(r || "").trim();
    return !e || n.has(e) ? !1 : (n.add(e), !0);
  });
}
function xr(...t) {
  return t.find(
    (n) => n != null
  );
}
function Cr(t) {
  try {
    return JSON.stringify(t);
  } catch {
    return "";
  }
}
function Z(t) {
  if (!Array.isArray(t))
    return [];
  const n = [], r = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const o of t) {
    if (!_(o))
      continue;
    const i = T(o.asset_id ?? o.assetId), s = bt(o.kind), a = W(o.purpose);
    if (!i || !s || !a || e.has(i))
      continue;
    let c = String(o.key || "").trim() || Y(i);
    if (r.has(c) && (c = Y(i)), r.has(c))
      continue;
    const d = T(o.version_id ?? o.versionId), u = String(o.label || "").trim() || `参考素材 ${n.length + 1}`;
    n.push({
      key: c,
      asset_id: i,
      ...d ? { version_id: d } : {},
      label: u,
      kind: s,
      purpose: a
    }), r.add(c), e.add(i);
  }
  return n;
}
function Rr(t, n, r, e, o, i) {
  const s = new Map(
    Z(n).map((m) => [
      m.asset_id,
      m
    ])
  ), a = new Map(
    r.flatMap((m) => {
      const f = T(m.refId);
      return f ? [[f, m]] : [];
    })
  ), c = [], d = (t?.parts || []).map((m) => ({ ...m })), u = /* @__PURE__ */ new Set();
  for (const [m, f] of (t?.parts || []).entries()) {
    if (f.type !== "reference" || f.ref_type !== "asset")
      continue;
    const p = T(f.ref_id);
    if (!p || u.has(p))
      continue;
    const g = s.get(p), y = a.get(p), h = bt(y?.kind) || g?.kind;
    if (!h)
      continue;
    const S = T(y?.versionID || f.ref_version_id), w = String(y?.title || f.label || g?.label || "").trim() || `参考素材 ${c.length + 1}`, I = gt(
      h,
      o,
      i
    ), x = W(f.purpose), b = W(
      g?.purpose
    ), A = [x, b].find(
      (Xt) => I.some((Qt) => Qt.value === Xt)
    ) || cn(h, o, i), G = d[m];
    G?.type === "reference" && (G.purpose = A || void 0), c.push({
      key: g?.key || Y(p),
      asset_id: p,
      ...S ? { version_id: S } : {},
      label: w,
      kind: h,
      purpose: A
    }), u.add(p);
  }
  return {
    content: t ? { ...t, parts: d } : void 0,
    references: c
  };
}
function Tr(t, n) {
  return n.filter(
    (r) => r.work_types.length === 0 || r.work_types.includes(t)
  ).map((r) => ({
    key: r.key,
    label: r.name,
    acceptedKinds: [...r.media_kinds]
  }));
}
function gt(t, n, r) {
  return r.filter(
    (e) => e.media_kinds.includes(t) && (e.work_types.length === 0 || e.work_types.includes(n))
  ).map((e) => ({ value: e.key, label: e.name }));
}
function ht(t, n) {
  return n.find((r) => r.key === t);
}
function an(t, n) {
  return ht(t, n)?.name || t;
}
function Nr(t, n, r, e) {
  const o = r.find((s) => s.key === n);
  if (!o || e.length === 0)
    return "分镜作品类型或参考用途配置无效";
  const i = /* @__PURE__ */ new Map();
  for (const s of t) {
    const a = ht(
      s.purpose,
      e
    );
    if (!a)
      return `参考素材“${s.label}”的用途无效`;
    if (!a.media_kinds.includes(s.kind))
      return `参考素材“${s.label}”的类型不支持用途“${a.name}”`;
    if (a.work_types.length > 0 && !a.work_types.includes(n))
      return `当前作品类型不支持“${s.label}”的用途“${a.name}”`;
    const c = (i.get(s.purpose) || 0) + 1;
    if (i.set(s.purpose, c), a.max_count > 0 && c > a.max_count)
      return `用途“${a.name}”最多只能选择 ${a.max_count} 个素材`;
  }
  for (const s of o.required_reference_purposes)
    if (!i.get(s))
      return `${o.name}必须添加“${an(
        s,
        e
      )}”`;
  return "";
}
function Y(t) {
  return `ref-${t}`;
}
function W(t) {
  const n = String(t || "").trim();
  return n || void 0;
}
function cn(t, n, r) {
  const e = gt(t, n, r);
  return r.find(
    (i) => i.default_media_kinds.includes(t) && (i.work_types.length === 0 || i.work_types.includes(n))
  )?.key || e[0]?.value || "";
}
function bt(t) {
  const n = String(t || "").trim().toLowerCase();
  return n === "image" || n === "video" || n === "audio" ? n : void 0;
}
function T(t) {
  const n = Number(t || 0);
  return Number.isInteger(n) && n > 0 ? n : 0;
}
function un(t) {
  return typeof t == "string" && t.length > 0 && t.trim() === t;
}
const J = [
  { value: "auto", label: "自动", columns: 0, rows: 0, capacity: 9 },
  { value: "2x2", label: "2×2", columns: 2, rows: 2, capacity: 4 },
  { value: "3x2", label: "3×2", columns: 3, rows: 2, capacity: 6 },
  { value: "3x3", label: "3×3", columns: 3, rows: 3, capacity: 9 }
], fn = new Set(
  J.map((t) => t.value)
);
function dn(t) {
  const n = String(t || "").trim().toLowerCase();
  return fn.has(n) ? n : "auto";
}
function mn(t) {
  const n = dn(t);
  return J.find((r) => r.value === n) || J[0];
}
function Dr(t, n) {
  const r = mn(t), e = Math.max(0, Math.trunc(Number(n) || 0));
  return r.value !== "auto" ? r : e === 0 || e > 6 ? { columns: 3, rows: 3, capacity: 9 } : e > 4 ? { columns: 3, rows: 2, capacity: 6 } : e > 2 ? { columns: 2, rows: 2, capacity: 4 } : { columns: 2, rows: 1, capacity: 2 };
}
function Er(t) {
  const n = Math.max(0, Math.trunc(Number(t) || 0));
  return n <= 1 ? { columns: 1, rows: 1, capacity: 1 } : n === 2 ? { columns: 2, rows: 1, capacity: 2 } : { columns: 2, rows: 2, capacity: 4 };
}
function Br(t, n) {
  const r = Math.max(0, Math.trunc(Number(n) || 0) - 1);
  return Math.min(
    r,
    Math.max(0, Math.trunc(Number(t) || 0))
  );
}
const ln = 50, _n = 14, pn = [
  "first_frame",
  "last_frame",
  "first_last",
  "next_first",
  "references",
  "none"
], yn = "first_frame";
function St(t) {
  return t === "first_last" ? "first_last" : "first_frame";
}
const Lr = {
  first_frame: "首帧",
  last_frame: "尾帧",
  first_last: "首尾帧",
  next_first: "首帧 → 下一镜首帧",
  references: "参考图组",
  none: "无参考图"
};
function gn(t) {
  const n = Number(t);
  return Number.isInteger(n) && n > 0 ? n : void 0;
}
function Pr(t, n) {
  const r = gn(t);
  return n ? Math.max(r || 0, _n) : r;
}
function At(t) {
  return t === "start" || t === "end" ? t : void 0;
}
function hn(t) {
  return At(t) || "start";
}
function Ur(t) {
  return hn(t) === "end" ? "lastFrame" : "firstFrame";
}
function zr(t) {
  return pn.includes(t) ? t : void 0;
}
function Fr(t) {
  switch (t) {
    case "first_frame":
      return [{ frameRole: "start", mediaIndex: 1 }];
    case "last_frame":
      return [{ frameRole: "end", mediaIndex: 1 }];
    case "first_last":
      return bn();
    default:
      return [];
  }
}
function jr(t, n) {
  return n + ":" + t;
}
function K(t) {
  return typeof t == "string" ? t.trim() : "";
}
function bn() {
  return [
    { frameRole: "start", mediaIndex: 1 },
    { frameRole: "end", mediaIndex: 2 }
  ];
}
function $r(t) {
  if (!Array.isArray(t))
    return [];
  const n = [], r = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const o of t) {
    if (!o || typeof o != "object" || Array.isArray(o))
      continue;
    const i = o, s = At(i.frameRole ?? i.frame_role), a = Number(i.mediaIndex ?? i.media_index);
    !s || !Number.isInteger(a) || a <= 0 || r.has(s) || e.has(a) || (r.add(s), e.add(a), n.push({ frameRole: s, mediaIndex: a }));
  }
  return n.sort((o, i) => o.mediaIndex - i.mediaIndex);
}
function Vr(t) {
  return Array.isArray(t) ? t.map((n) => {
    if (!n || typeof n != "object" || Array.isArray(n))
      return;
    const r = n, e = K(r.prompt);
    if (!e)
      return;
    const o = K(r.title);
    return {
      title: o || "画面",
      description: K(r.description) || o || e,
      prompt: e
    };
  }).filter((n) => !!n) : [];
}
function Gr(t, n) {
  return t?.find((r) => r.frameRole === n)?.mediaIndex || 0;
}
function Kr(t, n, r) {
  const e = t[n], o = e.continue_previous ? t[n - 1] : void 0;
  return {
    start: n === 0 && r ? null : o ? { shotId: o.id, shotIndex: n - 1, role: "end" } : { shotId: e.id, shotIndex: n, role: "start" },
    end: { shotId: e.id, shotIndex: n, role: "end" }
  };
}
function Yr(t, n, r, e) {
  const o = t[n], i = Sn(t, n, r, e);
  if (!o || !i)
    return {
      anchorID: "",
      anchorFrameRole: "",
      anchorShotIndex: -1,
      materialIDs: C(o?.material_ids),
      referenceKeys: C(o?.reference_keys),
      includeGlobalReferences: !0
    };
  const s = t[i.shotIndex];
  return {
    anchorID: i.id,
    anchorFrameRole: i.frameRole,
    anchorShotIndex: i.shotIndex,
    // A close-up may not show the whole subject or environment. A new
    // framing still needs the current identity, prop and scene references.
    materialIDs: C(o.material_ids).filter(
      (a) => r === "start" || !s?.material_ids?.includes(a)
    ),
    referenceKeys: r === "start" ? C(o.reference_keys) : An(o.reference_keys, s?.reference_keys),
    includeGlobalReferences: !1
  };
}
function Sn(t, n, r, e) {
  const o = t[n];
  if (!o)
    return;
  if (r === "end")
    return n > 0 && o.continue_previous ? { id: t[n - 1].id, shotIndex: n - 1, frameRole: "end" } : { id: o.id, shotIndex: n, frameRole: "start" };
  if (!o.match_previous || n <= 0) return;
  if (o.handoff?.match_action)
    return { id: t[n - 1].id, shotIndex: n - 1, frameRole: "end" };
  const i = new Set(o.material_ids || []), s = (f) => e.filter((p) => p.type === f && i.has(p.id)).map((p) => p.id), a = s("character"), c = s("prop"), d = s("scene"), u = new Set(e.filter((f) => f.type === "scene").map((f) => f.id)), m = a.length ? a : c.length ? c : d;
  for (let f = n - 1; f >= 0; f -= 1) {
    const p = t[f], g = t[f + 1];
    if (g.scene_index != null && p.scene_index != null && g.scene_index !== p.scene_index && !g.match_previous && !g.continue_previous) break;
    const y = p.material_ids || [], h = y.filter((S) => u.has(S));
    if (d.length && h.length && (d.length !== h.length || !d.every((S) => h.includes(S)))) break;
    if (!(!d.every((S) => y.includes(S)) || !m.some((S) => y.includes(S))))
      return { id: p.id, shotIndex: f, frameRole: "end" };
  }
}
function An(t, n) {
  const r = new Set(C(n));
  return C(t).filter(
    (e) => !r.has(e)
  );
}
function C(t) {
  return [
    ...new Set((t || []).map((n) => n.trim()).filter(Boolean))
  ];
}
const It = 4, H = /* @__PURE__ */ new Set([2, 3, 4, 5]);
function v(t) {
  if (t == null || String(t).trim() === "")
    return It;
  const n = Number(t);
  if (!Number.isInteger(n) || !H.has(n))
    throw new Error("最短镜头时长必须是 2 到 5 秒");
  return n;
}
function Wr(t) {
  if (!(t == null || String(t).trim() === ""))
    try {
      return v(t);
    } catch {
      return;
    }
}
function Jr(t) {
  if (!Array.isArray(t))
    return [];
  const n = /* @__PURE__ */ new Set(), r = t.map((e) => {
    const o = _(e) ? e : {}, i = v(o.seconds), s = Number(o.sort);
    if (n.has(i) || !Number.isInteger(s))
      throw new Error("分镜最短时长注册信息无效");
    return n.add(i), {
      seconds: i,
      name: String(o.name || "").trim() || `${i} 秒`,
      sort: s
    };
  });
  if (r.length !== H.size || [...H].some(
    (e) => !n.has(e)
  ))
    throw new Error("分镜最短时长注册信息无效");
  return r.sort((e, o) => e.sort - o.sort);
}
function In(t) {
  return t.capture_duration ?? t.duration;
}
function Hr(t) {
  const n = t.shots.map(In);
  return [...new Set(n.filter(kt))].sort(
    (r, e) => r - e
  );
}
function qr(t, n) {
  const r = Ot(
    n
  );
  return r.length === 0 ? t : t.filter((e) => {
    const o = new Set(
      (e.supported_options?.duration || []).map(
        (i) => String(i).trim()
      )
    );
    return r.every((i) => o.has(String(i)));
  });
}
function Xr(t) {
  const n = Ot(
    t
  );
  return n.length > 0 ? `没有同时支持 ${n.join("、")} 秒的可用视频模型` : "";
}
function Ot(t) {
  const n = Array.isArray(t) ? t : [];
  return [
    ...new Set(n.map(Number).filter(kt))
  ].sort((r, e) => r - e);
}
function kt(t) {
  return Number.isInteger(t) && t >= 2;
}
const On = {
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
}, kn = [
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
function tt(t) {
  return Object.fromEntries(
    t.map((n) => [n, /* @__PURE__ */ new Map()])
  );
}
function z(t, n, r = {}) {
  const e = {
    media: t,
    enabledKinds: Object.keys(t),
    seen: r.seen || /* @__PURE__ */ new Set(),
    requestedKind: r.kind
  };
  O(n, e, 0, r.kind);
}
function Qr(t, n) {
  const e = tt(n === "audio" ? ["audio", "image"] : [n]);
  return z(e, t, { kind: n }), Mt(e), Array.from(e[n].values());
}
function Mt(t) {
  const n = t.audio, r = t.image;
  if (!n || !r || n.size === 0 || n.size !== r.size)
    return;
  const e = Array.from(r.values());
  Array.from(n.values()).forEach((o, i) => {
    if (o.thumbnail)
      return;
    const s = wt(
      "audio",
      o.url,
      e[i]?.url || ""
    );
    s && n.set(o.url, { ...o, thumbnail: s });
  });
}
function O(t, n, r, e, o = "") {
  if (t == null || r > 12)
    return;
  if (Array.isArray(t)) {
    const u = t.length > 1 ? "" : o;
    t.forEach(
      (m) => O(
        m,
        n,
        r + 1,
        e,
        u
      )
    );
    return;
  }
  if (typeof t == "string") {
    const u = E(t);
    if (u.length > 0) {
      u.forEach(
        (f) => O(
          f,
          n,
          r + 1,
          e,
          o
        )
      );
      return;
    }
    const m = e || n.requestedKind || Cn(t);
    m && n.media[m] && nt(t) && Mn(
      n.media,
      m,
      t.trim(),
      o
    );
    return;
  }
  if (typeof t != "object" || n.seen.has(t))
    return;
  n.seen.add(t);
  const i = t, s = _(i.attrs) ? i.attrs : void 0, a = xn(
    i.type,
    i.kind,
    i.media_type,
    i.mediaType,
    i.mime
  ), c = wn(
    i,
    s,
    o
  ), d = e || n.requestedKind;
  if (d && n.media[d] && (!a || a === d))
    for (const u of at(i, d))
      O(
        u,
        n,
        r + 1,
        d,
        c
      );
  for (const u of n.enabledKinds) {
    const m = On[u];
    for (const f of m.direct)
      O(
        i[f],
        n,
        r + 1,
        u,
        c
      );
    for (const f of m.collections)
      O(
        i[f],
        n,
        r + 1,
        u,
        c
      );
  }
  if (a && n.media[a]) {
    for (const u of at(i, a))
      O(
        u,
        n,
        r + 1,
        a,
        c
      );
    O(
      i.attrs,
      n,
      r + 1,
      a,
      c
    );
  }
  for (const u of kn)
    O(
      i[u],
      n,
      r + 1
    );
}
function at(t, n) {
  const r = [
    t.url,
    t.src,
    t.file_url,
    t.fileUrl,
    t.download_url,
    t.downloadUrl
  ];
  return n === "file" ? (r.push(t.download, t.open_url, t.openUrl, t.path), [
    r.find(
      (e) => typeof e == "string" && nt(e)
    )
  ]) : r;
}
function Mn(t, n, r, e) {
  const o = t[n];
  if (!o)
    return;
  const i = wt(
    n,
    r,
    e
  ), s = o.get(r);
  if (s?.thumbnail || !i) {
    s || o.set(r, { url: r });
    return;
  }
  o.set(r, { url: r, thumbnail: i });
}
function wt(t, n, r) {
  const e = r.trim();
  return !e || t !== "image" && e === n.trim() ? "" : e;
}
function wn(t, n, r) {
  for (const e of [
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
    n?.thumbnail,
    n?.thumbnail_url,
    n?.thumbnailUrl,
    n?.poster,
    n?.cover,
    r
  ])
    if (typeof e == "string" && nt(e))
      return e.trim();
  return "";
}
function xn(...t) {
  for (const n of t) {
    const r = String(n || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
    if (["image", "mediaimage", "editormediaimage"].includes(r) || r.startsWith("image/"))
      return "image";
    if (["video", "mediavideo", "editormediavideo"].includes(r) || r.startsWith("video/"))
      return "video";
    if (["audio", "music", "voice", "mediaaudio", "editormediaaudio"].includes(
      r
    ) || r.startsWith("audio/"))
      return "audio";
    if (["file", "mediafile", "editormediafile"].includes(r) || r.startsWith("application/") || r.startsWith("text/"))
      return "file";
  }
}
function Cn(t) {
  const n = t.trim();
  if (/^data:image\//i.test(n) || /\.(png|jpe?g|gif|webp|avif|svg)(?:[?#].*)?$/i.test(n))
    return "image";
  if (/^data:video\//i.test(n) || /\.(mp4|webm|mov|m4v)(?:[?#].*)?$/i.test(n))
    return "video";
  if (/^data:audio\//i.test(n) || /\.(mp3|wav|ogg|m4a|aac)(?:[?#].*)?$/i.test(n))
    return "audio";
}
function nt(t) {
  return /^(https?:\/\/|\/|data:|blob:)/i.test(t.trim());
}
await window.DeverFront?.ensureCompat?.(["@/components/energon/content-view"]);
const q = window.DeverFront?.sdk?.getCompatModule("@/components/energon/content-view");
if (!q || Object.keys(q).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/energon/content-view");
const rt = ["image", "video", "audio"], Rn = 64, Tn = 128 * 1024, F = /* @__PURE__ */ Symbol("content-output-cache-miss"), ct = Ct(), ut = Ct(), Nn = q, Dn = Nn.normalizeEnergonOutput;
function M(...t) {
  for (const n of t)
    if (typeof n == "string" && n.trim())
      return n.trim();
  return "";
}
function Zr(t) {
  const n = N(
    t,
    ["lyrics", "lyric", "lrc", "song_lyrics", "songLyrics"],
    /* @__PURE__ */ new Set(),
    0
  );
  if (n)
    return { label: "歌词", text: n };
  const r = N(
    t,
    ["text"],
    /* @__PURE__ */ new Set(),
    0
  );
  return r ? { label: "创作内容", text: r } : null;
}
function N(t, n, r, e) {
  if (t == null || e > 12)
    return "";
  if (typeof t == "string") {
    for (const o of E(t)) {
      const i = N(o, n, r, e + 1);
      if (i)
        return i;
    }
    return "";
  }
  if (Array.isArray(t)) {
    for (const o of t) {
      const i = N(o, n, r, e + 1);
      if (i)
        return i;
    }
    return "";
  }
  if (!_(t) || r.has(t))
    return "";
  r.add(t);
  for (const o of n) {
    const i = L(t[o], e + 1);
    if (i)
      return i;
  }
  for (const o of [
    "output",
    "result",
    "data",
    "body",
    "value",
    "json",
    "rich",
    "content"
  ]) {
    const i = N(t[o], n, r, e + 1);
    if (i)
      return i;
  }
  return "";
}
function L(t, n) {
  if (t == null || n > 12)
    return "";
  if (typeof t == "string") {
    const r = t.trim();
    if (!r || /^(https?:\/\/|\/|data:|blob:)/i.test(r))
      return "";
    const e = E(r);
    return e.length > 0 ? e.map((o) => L(o, n + 1)).filter(Boolean).join(`
`) : r;
  }
  if (Array.isArray(t))
    return t.map((r) => L(r, n + 1)).filter(Boolean).join(`
`);
  if (!_(t))
    return "";
  for (const r of ["text", "content", "line", "lines", "value"]) {
    const e = L(t[r], n + 1);
    if (e)
      return e;
  }
  return "";
}
function En(t) {
  const n = Bn(t);
  return !n || n.hasMedia ? "" : n.markdown;
}
function Bn(t) {
  const n = Gn(t);
  return !n || !Dt(n) ? null : {
    markdown: n.content.map(Et).join(`

`).trim(),
    plainText: n.content.map(Bt).join(`

`).trim(),
    hasMedia: Lt(n)
  };
}
function vr(t) {
  return /(^|\n)\s*(#{1,6}\s|[-*+]\s|>\s|\d+\.\s|```)/m.test(t) || /(\*\*[^*]+\*\*|__[^_]+__|\[[^\]]+\]\([^)]+\)|`[^`]+`)/.test(t);
}
function te(t) {
  return Ln(t).length > 0;
}
function Ln(t) {
  const n = j(t);
  return rt.filter((r) => n[r].size > 0);
}
function Pn(t) {
  const n = j(t);
  return rt.reduce(
    (r, e) => r + n[e].size,
    0
  );
}
function ne(t, n) {
  return Array.from(j(t)[n].keys());
}
function re(t, n) {
  return Array.from(j(t)[n].values());
}
function Un(t) {
  const n = zn(t);
  return n ? Array.from(
    new Set(n.frames.map((r) => r.image.trim()).filter(Boolean))
  ) : [];
}
function zn(t) {
  const n = Rt(ut, t);
  return n !== F ? n : Tt(
    ut,
    t,
    U(t, /* @__PURE__ */ new Set(), 0)
  );
}
function ee(t, n) {
  const r = n.trim().toLowerCase();
  return r ? P(t, r, /* @__PURE__ */ new Set(), 0) : !1;
}
function oe(...t) {
  let n, r, e = 0;
  for (const o of t) {
    if (!xt(o))
      continue;
    n === void 0 && (n = o);
    const i = Pn(o);
    i > e && (r = o, e = i);
  }
  return e > 0 ? r : n;
}
function xt(t) {
  return t == null || t === "" ? !1 : Array.isArray(t) ? t.length > 0 : typeof t == "object" ? Object.keys(t).length > 0 : !0;
}
function j(t) {
  const n = Rt(ct, t);
  if (n !== F)
    return n;
  const r = tt(rt), e = Un(t), o = /* @__PURE__ */ new Set();
  for (const i of Fn(t))
    z(r, i, { seen: o });
  return z(r, t), Mt(r), e.length > 0 && (r.image = new Map(
    e.map((i) => [i, { url: i, thumbnail: i }])
  )), Tt(ct, t, r);
}
function Ct() {
  return {
    objects: /* @__PURE__ */ new WeakMap(),
    strings: /* @__PURE__ */ new Map()
  };
}
function Rt(t, n) {
  if (n && typeof n == "object")
    return t.objects.has(n) ? t.objects.get(n) : F;
  if (!Nt(n) || !t.strings.has(n))
    return F;
  const r = t.strings.get(n);
  return t.strings.delete(n), t.strings.set(n, r), r;
}
function Tt(t, n, r) {
  if (n && typeof n == "object")
    return t.objects.set(n, r), r;
  if (!Nt(n))
    return r;
  for (t.strings.delete(n), t.strings.set(n, r); t.strings.size > Rn; ) {
    const e = t.strings.keys().next().value;
    if (typeof e != "string")
      break;
    t.strings.delete(e);
  }
  return r;
}
function Nt(t) {
  return typeof t == "string" && t.length <= Tn;
}
function Fn(t) {
  if (!xt(t))
    return [];
  const n = Dn?.(t);
  return Array.isArray(n) && n.length > 0 ? n : Array.isArray(t) ? t : [t];
}
function P(t, n, r, e) {
  return t == null || e > 12 ? !1 : typeof t == "string" ? E(t).some(
    (o) => P(o, n, r, e + 1)
  ) : Array.isArray(t) ? t.some(
    (o) => P(o, n, r, e + 1)
  ) : !_(t) || r.has(t) ? !1 : (r.add(t), String(t.type || "").trim().toLowerCase() === n ? !0 : [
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
    (o) => P(o, n, r, e + 1)
  ));
}
function U(t, n, r) {
  if (t == null || r > 12)
    return null;
  if (typeof t == "string") {
    const o = t.trim();
    if (!o || !o.startsWith("{") && !o.startsWith("["))
      return null;
    try {
      return U(JSON.parse(o), n, r + 1);
    } catch {
      return null;
    }
  }
  if (Array.isArray(t)) {
    for (const o of t) {
      const i = U(o, n, r + 1);
      if (i)
        return i;
    }
    return null;
  }
  if (!_(t) || n.has(t))
    return null;
  n.add(t);
  const e = jn(t);
  if (e)
    return e;
  for (const o of [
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
    const i = U(t[o], n, r + 1);
    if (i)
      return i;
  }
  return null;
}
function jn(t) {
  if (String(t.type || "").trim().toLowerCase() !== "storyboard_grid" || !Array.isArray(t.frames))
    return null;
  const n = t.frames.map($n).filter((r) => !!r).sort((r, e) => r.order - e.order);
  return n.length < 2 || n.length > ln ? null : {
    type: "storyboard_grid",
    version: Math.max(1, Math.trunc(Number(t.version) || 1)),
    title: M(t.title, "宫格图片"),
    summary: M(t.summary),
    frames: n
  };
}
function $n(t, n) {
  if (!_(t))
    return null;
  const r = Math.max(1, Math.trunc(Number(t.order) || n + 1));
  return {
    id: M(t.id, `frame-${String(r).padStart(2, "0")}`),
    order: r,
    title: M(
      t.title,
      `画面 ${String(r).padStart(2, "0")}`
    ),
    description: M(t.description),
    prompt: M(t.prompt),
    status: M(t.status),
    image: Vn(
      t.image,
      t.image_url,
      t.imageUrl
    ),
    error: M(t.error),
    assetID: ft(t.asset_id, t.assetId, t.assetID),
    assetVersionID: ft(
      t.asset_version_id,
      t.assetVersionId,
      t.assetVersionID
    )
  };
}
function Vn(...t) {
  for (const n of t) {
    const r = tt(["image"]);
    z(r, n, { kind: "image" });
    const e = r.image.values().next().value;
    if (e?.url)
      return e.url;
  }
  return "";
}
function ft(...t) {
  for (const n of t) {
    const r = Math.trunc(Number(n) || 0);
    if (r > 0)
      return r;
  }
  return 0;
}
function Gn(t) {
  return _(t) ? t.type === "doc" && Array.isArray(t.content) ? t : _(t.rich) && t.rich.type === "doc" && Array.isArray(t.rich.content) ? t.rich : null : null;
}
function Dt(t) {
  return _(t) ? t.type === "text" ? !Array.isArray(t.marks) || t.marks.length === 0 : t.type === "hardBreak" ? !0 : $(t) ? !!Pt(t) : t.type !== "doc" && t.type !== "paragraph" ? !1 : Array.isArray(t.content) && t.content.every(Dt) : !1;
}
function Et(t) {
  return t.type === "text" ? String(t.text || "") : t.type === "hardBreak" ? `
` : $(t) ? `![${Kn(
    String(t.attrs?.alt || t.attrs?.caption || "图片")
  )}](<${Yn(Pt(t))}>)` : Array.isArray(t.content) ? t.content.map(Et).join("") : "";
}
function Bt(t) {
  return t.type === "text" ? String(t.text || "") : t.type === "hardBreak" ? `
` : $(t) ? "" : Array.isArray(t.content) ? t.content.map(Bt).join("") : "";
}
function Lt(t) {
  return $(t) || !!t.content?.some((n) => Lt(n));
}
function $(t) {
  return ["image", "mediaImage", "editorMediaImage"].includes(
    String(t.type || "")
  );
}
function Pt(t) {
  return String(t.attrs?.src || "").trim();
}
function Kn(t) {
  return t.replace(/([\\\[\]])/g, "\\$1");
}
function Yn(t) {
  return t.replace(/</g, "%3C").replace(/>/g, "%3E");
}
const X = 9, Ut = 2, Wn = 50, dt = /* @__PURE__ */ new Set([
  "未命名",
  "未命名分镜",
  "分镜",
  "分镜脚本",
  "暂无内容简介",
  "围绕当前主题展开并完成一个连贯事件"
]), Jn = ["photoreal", "stylized"], ie = {
  photoreal: "写实影像",
  stylized: "非写实影像"
}, Hn = [
  "16:9",
  "9:16",
  "1:1",
  "4:3",
  "3:4",
  "21:9"
], qn = "16:9", Xn = [
  "shot_images",
  "final_video",
  "shot_videos",
  "storyboard_only"
], se = [
  "dialogue",
  "narration",
  "native",
  "off"
], ae = {
  dialogue: "角色对白配音",
  narration: "全片旁白配音",
  native: "视频原声",
  off: "无配音"
};
function Qn(t) {
  return t === "dialogue" || t === "narration" || t === "native" || t === "off";
}
function zt(t) {
  return t === "dialogue" || t === "narration";
}
function Zn(t) {
  return t === "mv" ? "off" : t === "ad" ? "narration" : t === "drama" ? "dialogue" : "native";
}
const mt = {
  output_target: "final_video",
  subtitle_mode: "auto"
};
function et(t, n, r, e) {
  if (!_(t)) return;
  const o = l(t.outgoing), i = l(t.outgoing_motion), s = l(t.camera_through), a = n ? l(t.incoming) : "", c = l(t.sound_cue), d = r && t.match_action === !0, u = e ? l(t.camera_path) : "", m = r && !e && !d && t.reaction_cut === !0;
  if (!m && !o && !i && !s && !a && !c && !d && !u) return;
  const f = Math.round(k(t.sound_lead_ms) ?? 0);
  return {
    outgoing: o,
    ...i ? { outgoing_motion: i } : {},
    ...s ? { camera_through: s } : {},
    incoming: a,
    sound_cue: c,
    sound_lead_ms: !m && n && c && f >= 100 ? Math.min(900, f) : 0,
    ...m ? { reaction_cut: !0 } : {},
    ...d ? { match_action: !0 } : {},
    ...u ? { camera_path: u } : {}
  };
}
function vn(t, n) {
  return (n === "video" ? t.video_prompt : n === "start" ? t.start_framing : t.end_framing)?.trim() || "";
}
function ce(t, n) {
  return t.prompt_overrides?.[n] || vn(t, n);
}
function tr(t) {
  if (!_(t)) return;
  const n = l(t.start).trim(), r = l(t.end).trim(), e = l(t.video).trim();
  return n || r || e ? { ...n && { start: n }, ...r && { end: r }, ...e && { video: e } } : void 0;
}
function nr(t, n) {
  return n > 0 && t.continue_previous;
}
const rr = [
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
function ue(t) {
  return ar(t, cr);
}
function fe(t, n) {
  if (!_(t) || !Array.isArray(t.materials))
    return null;
  const r = t.materials.map(Yt);
  if (r.some((s) => !s))
    return null;
  const e = r, o = new Set(
    e.map((s) => s.id)
  );
  if (o.size !== e.length)
    return null;
  const i = Wt(t.shot, n, o);
  return i ? { shot: i, materials: e } : null;
}
function de(t) {
  return t.timeline_duration_ms && t.timeline_duration_ms > 0 ? Math.round(t.timeline_duration_ms) / 1e3 : Ft(t.shots);
}
function Ft(t) {
  return t.reduce(
    (n, r) => n + Math.max(0, Number(r.duration) || 0),
    0
  );
}
function lt(t) {
  return Number.isInteger(t) && t >= Ut;
}
function me(t, n) {
  const r = new Map(
    t.materials.map((e) => [e.id, e])
  );
  return n.material_ids.map((e) => r.get(e)).filter((e) => !!e);
}
function le(t) {
  return {
    id: `shot-${t + 1}`,
    order: t + 1,
    duration: It,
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
    shot_image_mode: yn,
    match_previous: !1,
    continue_previous: !1,
    continuity_anchor: "",
    continuity_state: { entry: "", exit: "" },
    speech: [],
    captions: []
  };
}
function _e(t, n) {
  const r = new Set(t.map((i) => i.id));
  let e = t.filter((i) => i.type === n).length + 1, o = `${n}-${e}`;
  for (; r.has(o); )
    e += 1, o = `${n}-${e}`;
  return {
    id: o,
    type: n,
    name: "",
    prompt: "",
    voice: "",
    reference_keys: []
  };
}
function pe(t, n) {
  const r = [], e = [];
  for (const o of t.shots) {
    o.material_ids.includes(n) && r.push(o.id);
    for (const i of o.speech)
      i.character_id === n && e.push(i.id);
  }
  return { shotIds: r, speechIds: e };
}
function ye(t) {
  let n = 0;
  const r = [];
  for (const e of t.shots) {
    for (const o of [...e.speech].sort((i, s) => i.start_time - s.start_time))
      o.kind === "narration" && o.text.trim() && r.push({ speech: o, startTime: n + o.start_time, shotId: e.id });
    n += e.duration;
  }
  return r;
}
function er(t) {
  const n = Ht(t.workflow), r = Z(t.references), e = new Set(r.map((s) => s.key)), o = new Set(
    t.materials.map((s) => s.id)
  ), i = t.shots.map((s, a) => {
    const c = a > 0 && !s.continuity_state.time_jump?.trim(), d = c && !!s.continue_previous, u = c && !d && !!s.match_previous;
    return {
      ...s,
      id: s.id || `shot-${a + 1}`,
      order: a + 1,
      transition: a > 0 ? s.transition.trim() : "",
      handoff: et(
        s.handoff,
        a > 0 || !!t.chapter_boundary,
        u,
        d || a === 0 && t.chapter_boundary?.connection === "continue"
      ),
      transition_type: "none",
      transition_duration_ms: 0,
      material_ids: D(s.material_ids).filter(
        (m) => o.has(m)
      ),
      reference_keys: D(s.reference_keys).filter(
        (m) => e.has(m)
      ),
      shot_image_mode: St(s.shot_image_mode),
      shared_end_shot_id: "",
      match_previous: u,
      continue_previous: d,
      continuity_anchor: d ? s.continuity_anchor.trim() : "",
      continuity_state: jt(
        s.continuity_state
      ),
      lyric_line_indexes: Jt(
        s.lyric_line_indexes
      )
    };
  });
  return i.forEach((s, a) => {
    const c = nr(s, a);
    if (a > 0 && (c || s.match_previous && s.handoff?.match_action)) {
      const d = i[a - 1];
      s.continuity_state.facts || (s.continuity_state.entry = d.continuity_state.exit || s.continuity_state.entry), c && (s.start_framing = d.end_framing || s.start_framing);
    }
  }), {
    ...t,
    version: X,
    workflow: n,
    production_plan: ot(
      t.production_plan,
      t.work_type
    ),
    target_duration: !i.length && t.screenplay ? t.target_duration : Ft(i),
    target_shot_count: i.length,
    lyrics_lrc: t.work_type === "mv" ? String(t.lyrics_lrc || "") : "",
    narrator_voice: t.narrator_voice.trim(),
    aspect_ratio: Gt(t.aspect_ratio),
    references: r,
    materials: t.materials.map((s) => ({
      ...s,
      voice: s.type === "character" ? s.voice.trim() : "",
      reference_keys: D(s.reference_keys).filter(
        (a) => e.has(a)
      )
    })),
    shots: i
  };
}
function jt(t) {
  const n = _(t) ? t : {};
  return {
    entry: l(n.entry).trim(),
    exit: l(n.exit).trim(),
    ...Array.isArray(n.facts) ? { facts: n.facts, time_jump: l(n.time_jump) } : {}
  };
}
function or(t, n) {
  return t.material_ids.filter((r) => n.has(r)).sort().join(`
`);
}
function ge(t, n) {
  const r = new Map(t.shots.map((i, s) => [i.id, s])), e = new Set([...t.materials, ...n.materials].filter((i) => i.type === "scene").map((i) => i.id)), o = (i) => or(i, e);
  return {
    ...n,
    shots: n.shots.map((i, s) => {
      const a = r.get(i.id) ?? -1, c = t.shots[a], d = t.shots[a - 1], u = n.shots[s - 1], m = d?.id !== u?.id;
      let f = !!(u && i.continue_previous), p = !!(u && i.match_previous);
      const g = o(i), y = u ? o(u) : "", h = !!(c && g !== o(c)) || !!(d && y !== o(d)), S = i.handoff?.camera_path, w = f && !!S && !m && (!h || S !== c?.handoff?.camera_path);
      if (u) {
        const b = !!(g && g === y), A = !!(c && (i.start_framing !== c.start_framing || i.continuity_state.entry !== c.continuity_state.entry));
        !!i.continuity_state.time_jump?.trim() || !f && !p && (!!(c?.continue_previous || c?.match_previous) || i.scene_index != null && u.scene_index != null && i.scene_index !== u.scene_index) || !w && !b && (g || y || m || A) ? (f = !1, p = !1) : (m || h || f && A) && (f = (b || w) && !!i.continuity_state.entry.trim() && i.continuity_state.entry.trim() === u.continuity_state.exit.trim() && (i.start_framing || "").trim() === (u.end_framing || "").trim(), p = b && !f);
      }
      let I = {};
      if (!f && (h || m) && c?.continue_previous && d && (i.continuity_state.entry === c.continuity_state.entry && c.continuity_state.entry === d.continuity_state.exit && (I.continuity_state = { ...i.continuity_state, entry: "" }), i.start_framing === c.start_framing && c.start_framing === d.end_framing)) {
        const b = { ...i.reference_contents };
        delete b.start_framing, I = { ...I, start_framing: "", reference_contents: b };
      }
      const x = s === 0 && n.chapter_boundary?.connection === "continue";
      return {
        ...i,
        ...I,
        transition: !u || m ? "" : i.transition,
        handoff: m || h && !w ? void 0 : et(
          i.handoff,
          !!(u || x),
          !f && p,
          f || x
        ),
        match_previous: !f && p,
        continue_previous: f,
        continuity_anchor: f ? i.continuity_anchor : ""
      };
    })
  };
}
function he(t) {
  return t.workflow.status === "confirmed";
}
function ot(t, n) {
  const r = _(t) ? t : {}, e = l(r.output_target).toLowerCase(), o = Zn(n), i = {
    output_target: Xn.includes(
      e
    ) ? e : mt.output_target,
    voice_mode: Qn(r.voice_mode) ? r.voice_mode : o,
    subtitle_mode: gr(
      r.subtitle_mode,
      mt.subtitle_mode
    ),
    shot_visual_strategy: "auto"
  };
  return n === "mv" ? {
    ...i,
    voice_mode: "off",
    subtitle_mode: "off"
  } : i;
}
function be(t) {
  const n = ot(
    t.production_plan,
    t.work_type
  );
  if (V(t))
    return {
      ...n,
      output_target: "final_video",
      voice_mode: "off",
      subtitle_mode: "off"
    };
  const r = $t(t) > 0, e = Vt(t) > 0, o = n.voice_mode === "native" ? "native" : r && zt(n.voice_mode) ? n.voice_mode : "off";
  return {
    ...n,
    output_target: "final_video",
    voice_mode: o,
    subtitle_mode: e && n.subtitle_mode === "auto" ? "auto" : "off"
  };
}
function Se(t) {
  return t.production_plan.output_target !== "storyboard_only";
}
function it(t) {
  return ["shot_videos", "final_video"].includes(
    t.production_plan.output_target
  );
}
function Ae(t) {
  return t.production_plan.output_target === "final_video";
}
function V(t) {
  return t.work_type === "mv";
}
function Ie(t) {
  return !V(t) && it(t) && zt(t.production_plan.voice_mode) && $t(t) > 0;
}
function ir(t) {
  return !V(t) && it(t) && t.production_plan.voice_mode === "native";
}
function Oe(t, n) {
  const r = t.shots[n], e = t.shots[n + 1], o = e?.handoff?.sound_lead_ms || 0;
  return !r || !e?.match_previous || e.continue_previous || e.handoff?.match_action || e.handoff?.reaction_cut || !o || !ir(t) || r.speech.length > 0 || e.speech.some((i) => i.start_time * 1e3 < o) ? 0 : o;
}
function ke(t) {
  return !V(t) && it(t) && t.production_plan.subtitle_mode === "auto" && Vt(t) > 0;
}
function $t(t) {
  return t.shots.reduce(
    (n, r) => n + r.speech.filter(Ar).length,
    0
  );
}
function Vt(t) {
  return t.shots.reduce(
    (n, r) => n + sr(r).length,
    0
  );
}
function sr(t) {
  const n = t.speech.filter((e) => e.subtitle_enabled && !!e.text.trim()).map((e) => ({
    id: `subtitle-${e.id}`,
    text: e.subtitle_text.trim() || e.text.trim(),
    start_time: e.start_time,
    speech_id: e.id,
    source: "speech"
  })), r = t.captions.filter((e) => !!e.text.trim()).map((e) => ({
    id: e.id,
    text: e.text.trim(),
    start_time: e.start_time,
    end_time: e.end_time,
    source: "caption"
  }));
  return [...n, ...r].sort(
    (e, o) => e.start_time - o.start_time
  );
}
function Me(t) {
  return `${t.title.trim() || "分镜脚本"} · ${t.shots.length} 个镜头`;
}
function we(t) {
  return t.summary.trim() || Kt("", t.shots);
}
function xe(t, n) {
  return { ...t, style_prompt: n };
}
function Gt(t) {
  const n = l(t);
  return Hn.includes(n) ? n : qn;
}
function ar(t, n) {
  return R(t, /* @__PURE__ */ new Set(), 0, n);
}
function R(t, n, r, e) {
  if (t == null || r > 10)
    return null;
  if (typeof t == "string") {
    for (const a of E(t)) {
      const c = R(a, n, r + 1, e);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof t != "object" || n.has(t))
    return null;
  if (n.add(t), Array.isArray(t)) {
    for (const a of t) {
      const c = R(a, n, r + 1, e);
      if (c)
        return c;
    }
    return null;
  }
  const o = t, i = e(o);
  if (i)
    return i;
  const s = hr(o);
  if (s) {
    const a = R(s, n, r + 1, e);
    if (a)
      return a;
  }
  for (const a of rr) {
    const c = o[a];
    if (c == null || c === t)
      continue;
    const d = R(c, n, r + 1, e);
    if (d)
      return d;
  }
  return null;
}
function cr(t) {
  const n = l(t.visual_mode).toLowerCase(), r = dr(t.work_type);
  let e;
  try {
    e = v(t.min_shot_duration);
  } catch {
    return null;
  }
  if (l(t.type).toLowerCase() !== "storyboard" || k(t.version) !== X || typeof t.title != "string" || typeof t.narrator_voice != "string" || typeof t.style_prompt != "string" || !_r(n) || !r || !Array.isArray(t.references) || !Array.isArray(t.materials) || !Array.isArray(t.shots))
    return null;
  const o = _(t.workflow) && t.workflow.status === "draft", i = t.screenplay == null ? void 0 : ur(t.screenplay);
  if (i === null) return null;
  const s = mr(t.storyline);
  if (!s)
    return null;
  const a = Z(t.references);
  if (a.length !== t.references.length)
    return null;
  const c = t.materials.map(Yt);
  if (c.some((b) => !b))
    return null;
  const d = c, u = /* @__PURE__ */ new Set();
  for (const b of d) {
    if (u.has(b.id))
      return null;
    u.add(b.id);
  }
  const m = /* @__PURE__ */ new Set(), f = _(t.chapter_boundary) && t.chapter_boundary.connection === "continue", p = t.shots.map(
    (b, A) => Wt(b, A, u, o, A === 0 && f)
  );
  if (p.some((b) => !b))
    return null;
  const g = p;
  for (const [b, A] of g.entries()) {
    if (m.has(A.id))
      return null;
    m.add(A.id);
  }
  const y = k(t.target_duration), h = k(t.target_shot_count);
  if (y == null || !Number.isInteger(y) || y < Ut || h == null || !Number.isInteger(h) || h < (i && o && !g.length ? 0 : 1) || h > Wn)
    return null;
  const S = fr(t, r);
  if (S === null)
    return null;
  const w = Ht(t.workflow), I = Kt(
    l(t.summary),
    g
  ), x = {
    ...t,
    type: "storyboard",
    version: X,
    work_type: r,
    workflow: w,
    screenplay: i,
    production_plan: ot(
      t.production_plan,
      r
    ),
    title: lr(t.title, I, g),
    summary: I,
    target_duration: y,
    target_shot_count: h,
    min_shot_duration: e,
    ...S,
    lyrics_lrc: r === "mv" ? l(t.lyrics_lrc) : "",
    narrator_voice: t.narrator_voice.trim(),
    storyline: s,
    style_prompt: t.style_prompt,
    visual_mode: n,
    aspect_ratio: Gt(t.aspect_ratio),
    references: a,
    materials: d,
    shots: g
  };
  return er(x);
}
function ur(t) {
  if (!_(t)) return null;
  const { source: n, source_passages: r, parts: e } = t;
  return !_(n) || !Array.isArray(r) || !Array.isArray(e) || typeof n.unit_id != "string" || !n.unit_id || !["work_asset_id", "work_version_id", "asset_id", "version_id"].every(
    (o) => Number.isInteger(n[o]) && Number(n[o]) > 0
  ) || !r.length || !r.every(
    (o) => _(o) && typeof o.id == "string" && typeof o.text == "string"
  ) || !e.length || !e.every(
    (o) => _(o) && typeof o.title == "string" && typeof o.description == "string" && ["reset", "match", "continue"].includes(String(o.connection)) && Number.isInteger(o.source_start) && Number(o.source_start) > 0 && Number.isInteger(o.source_end) && Number(o.source_end) >= Number(o.source_start) && Number(o.source_end) <= r.length && Number.isInteger(o.target_duration) && Number(o.target_duration) > 0
  ) ? null : t;
}
function fr(t, n) {
  if ([
    t.storyboard_range_start_ms,
    t.storyboard_range_end_ms,
    t.storyboard_soundtrack_duration_ms,
    t.timeline_duration_ms
  ].every((a) => a == null || a === ""))
    return {};
  const e = B(t.storyboard_range_start_ms), o = B(t.storyboard_range_end_ms), i = B(
    t.storyboard_soundtrack_duration_ms
  ), s = B(t.timeline_duration_ms);
  return n !== "mv" || e == null || o == null || i == null || s == null || ![e, o, i, s].every(
    Number.isInteger
  ) || e < 0 || o <= e || o > i || s !== o - e ? null : {
    storyboard_range_start_ms: e,
    storyboard_range_end_ms: o,
    storyboard_soundtrack_duration_ms: i,
    timeline_duration_ms: s
  };
}
function dr(t) {
  const n = l(t).toLowerCase();
  return n ? un(n) ? n : null : "short";
}
function mr(t) {
  if (!_(t))
    return null;
  const n = l(t.setup), r = l(t.development), e = l(t.payoff);
  return { setup: n, development: r, payoff: e };
}
function Kt(t, n) {
  const r = t.trim();
  if (r)
    return r;
  const e = n.map((o) => o.description.trim()).filter(Boolean);
  return e.length > 0 ? e.join("；") : "暂无内容简介";
}
function lr(t, n, r) {
  const e = t.trim();
  if (e && !dt.has(e))
    return e;
  const o = [n, r[0]?.beat, r[0]?.description].map((s) => String(s || "").trim()).find((s) => s && !dt.has(s));
  if (!o)
    return "分镜脚本";
  const i = o.split(/[\r\n。！？!?；;]/, 1)[0].trim();
  return Array.from(i).slice(0, 24).join("") || "分镜脚本";
}
function _r(t) {
  return Jn.includes(t);
}
function Yt(t) {
  if (!_(t))
    return null;
  const n = l(t.type).toLowerCase();
  return !br(n) || typeof t.id != "string" || !t.id.trim() || typeof t.name != "string" || typeof t.prompt != "string" || typeof t.voice != "string" || !Array.isArray(t.reference_keys) ? null : {
    ...t,
    id: t.id.trim(),
    type: n,
    name: t.name.trim().replace(/^[@#]+/, ""),
    prompt: t.prompt.trim(),
    voice: n === "character" ? t.voice.trim() : "",
    reference_keys: D(t.reference_keys.map(l))
  };
}
function Wt(t, n, r, e = !1, o = !1) {
  if (!_(t) || typeof t.id != "string" || !t.id.trim() || typeof t.beat != "string" || !e && !t.beat.trim() || typeof t.transition != "string" || typeof t.match_previous != "boolean" || typeof t.description != "string" || t.spatial_layout != null && typeof t.spatial_layout != "string" || t.start_framing != null && typeof t.start_framing != "string" || t.end_framing != null && typeof t.end_framing != "string" || typeof t.camera_instruction != "string" || typeof t.video_prompt != "string" || typeof t.continue_previous != "boolean" || typeof t.continuity_anchor != "string" || !_(t.continuity_state) || typeof t.continuity_state.entry != "string" || typeof t.continuity_state.exit != "string" || !Array.isArray(t.material_ids) || !Array.isArray(t.reference_keys) || !Array.isArray(t.speech) || !Array.isArray(t.captions))
    return null;
  const i = k(t.duration);
  if (i == null || !lt(i))
    return null;
  const s = k(t.capture_duration);
  if (t.capture_duration != null && (s == null || !lt(s) || s < i))
    return null;
  const a = t.material_ids.map(l);
  if (a.some((y) => !y || !r.has(y)) || new Set(a).size !== a.length)
    return null;
  const c = t.speech.map(pr);
  if (c.some((y) => !y))
    return null;
  const d = t.captions.map(yr);
  if (d.some(
    (y) => !y || y.end_time > i
  ))
    return null;
  const u = n > 0 && t.continue_previous;
  if (n === 0 && (t.match_previous || t.continue_previous) || t.match_previous && t.continue_previous)
    return null;
  const m = n > 0 && !u && t.match_previous, f = t.transition.trim(), p = t.continuity_anchor.trim(), g = jt(
    t.continuity_state
  );
  return {
    ...t,
    id: t.id.trim(),
    order: n + 1,
    duration: i,
    capture_duration: s ?? void 0,
    beat: t.beat.trim(),
    transition: n > 0 ? f : "",
    handoff: et(
      t.handoff,
      n > 0 || o,
      m,
      u || o
    ),
    transition_type: "none",
    transition_duration_ms: 0,
    description: t.description,
    spatial_layout: l(t.spatial_layout),
    start_framing: l(t.start_framing),
    end_framing: l(t.end_framing),
    camera_instruction: t.camera_instruction,
    video_prompt: t.video_prompt,
    prompt_overrides: tr(t.prompt_overrides),
    material_ids: a,
    reference_keys: D(t.reference_keys.map(l)),
    shot_image_mode: St(t.shot_image_mode),
    shared_end_shot_id: "",
    match_previous: m,
    continue_previous: u,
    continuity_anchor: u ? p : "",
    continuity_state: g,
    lyric_line_indexes: Jt(
      t.lyric_line_indexes
    ),
    speech: c,
    captions: d
  };
}
function Jt(t) {
  return Array.isArray(t) ? [
    ...new Set(
      t.map(Number).filter((n) => Number.isInteger(n) && n > 0)
    )
  ].sort((n, r) => n - r) : [];
}
function pr(t) {
  if (!_(t) || typeof t.id != "string" || !t.id.trim() || typeof t.text != "string" || typeof t.subtitle_enabled != "boolean" || typeof t.subtitle_text != "string")
    return null;
  const n = l(t.kind).toLowerCase(), r = k(t.start_time);
  if (n !== "dialogue" && n !== "narration" || r == null || r < 0)
    return null;
  if (n === "narration") {
    const o = {
      ...t,
      id: t.id.trim(),
      kind: n,
      text: t.text,
      start_time: r,
      subtitle_enabled: t.subtitle_enabled,
      subtitle_text: t.subtitle_text
    };
    return delete o.character_id, delete o.speaker_mode, delete o.offscreen_speaker, o;
  }
  const e = l(t.speaker_mode).toLowerCase();
  return typeof t.character_id != "string" || e !== "visible" && e !== "offscreen" ? null : {
    ...t,
    id: t.id.trim(),
    kind: n,
    text: t.text,
    start_time: r,
    character_id: t.character_id.trim(),
    speaker_mode: e,
    offscreen_speaker: l(t.offscreen_speaker),
    subtitle_enabled: t.subtitle_enabled,
    subtitle_text: t.subtitle_text
  };
}
function yr(t) {
  if (!_(t) || typeof t.id != "string" || !t.id.trim() || typeof t.text != "string")
    return null;
  const n = l(t.type).toLowerCase(), r = k(t.start_time), e = k(t.end_time);
  return !Sr(n) || r == null || e == null || r < 0 || e <= r ? null : {
    ...t,
    id: t.id.trim(),
    type: n,
    text: t.text,
    start_time: r,
    end_time: e
  };
}
function Ht(t) {
  const n = _(t) ? t : {}, r = l(n.status).toLowerCase() === "confirmed" ? "confirmed" : "draft";
  return {
    status: r,
    confirmed_at: r === "confirmed" ? l(n.confirmed_at) : ""
  };
}
function gr(t, n) {
  const r = l(t).toLowerCase();
  return r === "auto" || r === "off" ? r : n;
}
function hr(t) {
  const n = En(t);
  if (n)
    return n;
  if (!_(t))
    return "";
  const r = t.type === "doc" ? t : _(t.rich) && t.rich.type === "doc" ? t.rich : null;
  return r ? qt(r).trim() : "";
}
function qt(t) {
  if (!_(t))
    return "";
  if (t.type === "text")
    return l(t.text);
  if (t.type === "hardBreak")
    return `
`;
  if (!Array.isArray(t.content))
    return "";
  const n = t.type === "doc" || t.type === "paragraph" || t.type === "codeBlock" ? `
` : "";
  return t.content.map(qt).join(n);
}
function br(t) {
  return t === "character" || t === "scene" || t === "prop";
}
function Sr(t) {
  return t === "caption" || t === "title" || t === "highlight";
}
function Ar(t) {
  return t.text.trim().length > 0;
}
function D(t) {
  return [...new Set(t.map((n) => n.trim()).filter(Boolean))];
}
function k(t) {
  const n = typeof t == "number" ? t : Number.NaN;
  return Number.isFinite(n) ? n : null;
}
await window.DeverFront?.ensureCompat?.(["@/components/energon/content-view"]);
const Q = window.DeverFront?.sdk?.getCompatModule("@/components/energon/content-view");
if (!Q || Object.keys(Q).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/energon/content-view");
const Ir = Q.EnergonAudioPlayer;
function Ce({
  src: t,
  autoPlay: n = !1
}) {
  return /* @__PURE__ */ st("div", { className: "wb-asset-audio-preview", children: /* @__PURE__ */ st(
    Ir,
    {
      src: t,
      autoPlay: n,
      className: "h-full min-h-0 border-0 bg-transparent p-0 shadow-none"
    }
  ) });
}
export {
  gn as $,
  ie as A,
  Hn as B,
  de as C,
  xe as D,
  le as E,
  xt as F,
  zn as G,
  Un as H,
  ee as I,
  v as J,
  It as K,
  Tr as L,
  Ut as M,
  Nr as N,
  qr as O,
  Xr as P,
  Rr as Q,
  V as R,
  se as S,
  Ie as T,
  ke as U,
  ir as V,
  ye as W,
  Oe as X,
  kr as Y,
  l as Z,
  _n as _,
  ne as a,
  Pr as a0,
  Ae as a1,
  jr as a2,
  $r as a3,
  zr as a4,
  Ur as a5,
  Gr as a6,
  M as a7,
  xr as a8,
  te as a9,
  me as aA,
  Hr as aB,
  In as aC,
  sr as aD,
  Yr as aE,
  ce as aF,
  rn as aG,
  Bn as aH,
  vr as aI,
  ar as aJ,
  Yt as aK,
  Qn as aL,
  Pn as aM,
  Fn as aN,
  Dr as aO,
  Br as aP,
  Er as aQ,
  mn as aR,
  J as aS,
  Me as aT,
  oe as aa,
  Rt as ab,
  Tt as ac,
  F as ad,
  Ct as ae,
  wr as af,
  Dn as ag,
  vt as ah,
  yt as ai,
  ln as aj,
  be as ak,
  Ce as al,
  Mr as am,
  dn as an,
  Wr as ao,
  Z as ap,
  un as aq,
  B as ar,
  Ot as as,
  Vr as at,
  At as au,
  Jr as av,
  Se as aw,
  it as ax,
  Fr as ay,
  Lr as az,
  fe as b,
  Ln as c,
  Cr as d,
  Zt as e,
  En as f,
  Qr as g,
  Zr as h,
  _ as i,
  re as j,
  ae as k,
  _e as l,
  he as m,
  er as n,
  Kr as o,
  ue as p,
  Wn as q,
  ge as r,
  vn as s,
  gt as t,
  an as u,
  ht as v,
  pe as w,
  zt as x,
  we as y,
  Jn as z
};
