import { j as it } from "./preloadable-DkCFHwIj.js";
function Xt(t) {
  if (typeof t != "string")
    return t;
  const n = t.trim();
  if (!tn(n))
    return t;
  try {
    return JSON.parse(n);
  } catch {
    return t;
  }
}
function l(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function Ar(t) {
  return l(t) ? t : {};
}
function m(t) {
  return typeof t == "string" ? t.trim() : "";
}
function Ir(t) {
  const n = Number(t || 0);
  return Number.isFinite(n) ? n : 0;
}
function B(t) {
  if (t == null || t === "")
    return;
  const n = Number(t);
  return Number.isFinite(n) ? n : void 0;
}
function mt(t) {
  const n = String(t || "").trim(), r = Qt(n), e = en(r);
  for (const o of lt([n, r, e])) {
    const i = Xt(o);
    if (i !== o)
      return i;
    const s = nn(o);
    if (s !== o)
      return s;
  }
  return t;
}
function Or(t) {
  const n = String(t || "").trim();
  for (const r of _t(n)) {
    const e = mt(r);
    if (e !== r)
      return e;
  }
  return t;
}
function E(t) {
  const n = [];
  for (const r of _t(
    String(t || "").trim()
  )) {
    const e = mt(r);
    e !== r && n.push(e);
  }
  return n;
}
function Qt(t) {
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
      n += rn(o);
      continue;
    }
    n += o;
  }
  return n;
}
function _t(t) {
  const n = [t];
  for (const r of t.matchAll(/```(?:json|storyboard)?\s*([\s\S]*?)```/gi))
    n.push(String(r[1] || "").trim());
  return n.push(...Zt(t)), lt(n);
}
function Zt(t) {
  const n = [];
  for (let r = 0; r < t.length; r += 1) {
    const e = t[r];
    if (e !== "{" && e !== "[")
      continue;
    const o = vt(t, r);
    o && (n.push(o), r += o.length - 1);
  }
  return n;
}
function vt(t, n) {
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
function tn(t) {
  return t.startsWith("{") && t.endsWith("}") || t.startsWith("[") && t.endsWith("]");
}
function nn(t) {
  if (!t.startsWith('"') || !t.endsWith('"'))
    return t;
  try {
    const n = JSON.parse(t);
    return typeof n == "string" ? n : t;
  } catch {
    return t;
  }
}
function rn(t) {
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
function en(t) {
  const n = t.trim();
  return !n.includes('\\"') || !n.startsWith("{") && !n.startsWith("[") ? t : n.replace(/\\"/g, '"');
}
function lt(t) {
  const n = /* @__PURE__ */ new Set();
  return t.filter((r) => {
    const e = String(r || "").trim();
    return !e || n.has(e) ? !1 : (n.add(e), !0);
  });
}
function kr(...t) {
  return t.find(
    (n) => n != null
  );
}
function Mr(t) {
  try {
    return JSON.stringify(t);
  } catch {
    return "";
  }
}
function Q(t) {
  if (!Array.isArray(t))
    return [];
  const n = [], r = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const o of t) {
    if (!l(o))
      continue;
    const i = R(o.asset_id ?? o.assetId), s = gt(o.kind), a = Y(o.purpose);
    if (!i || !s || !a || e.has(i))
      continue;
    let c = String(o.key || "").trim() || K(i);
    if (r.has(c) && (c = K(i)), r.has(c))
      continue;
    const f = R(o.version_id ?? o.versionId), u = String(o.label || "").trim() || `参考素材 ${n.length + 1}`;
    n.push({
      key: c,
      asset_id: i,
      ...f ? { version_id: f } : {},
      label: u,
      kind: s,
      purpose: a
    }), r.add(c), e.add(i);
  }
  return n;
}
function wr(t, n, r, e, o, i) {
  const s = new Map(
    Q(n).map((d) => [
      d.asset_id,
      d
    ])
  ), a = new Map(
    r.flatMap((d) => {
      const _ = R(d.refId);
      return _ ? [[_, d]] : [];
    })
  ), c = [], f = (t?.parts || []).map((d) => ({ ...d })), u = /* @__PURE__ */ new Set();
  for (const [d, _] of (t?.parts || []).entries()) {
    if (_.type !== "reference" || _.ref_type !== "asset")
      continue;
    const y = R(_.ref_id);
    if (!y || u.has(y))
      continue;
    const h = s.get(y), p = a.get(y), S = gt(p?.kind) || h?.kind;
    if (!S)
      continue;
    const k = R(p?.versionID || _.ref_version_id), w = String(p?.title || _.label || h?.label || "").trim() || `参考素材 ${c.length + 1}`, A = pt(
      S,
      o,
      i
    ), x = Y(_.purpose), g = Y(
      h?.purpose
    ), b = [x, g].find(
      (Ht) => A.some((qt) => qt.value === Ht)
    ) || sn(S, o, i), V = f[d];
    V?.type === "reference" && (V.purpose = b || void 0), c.push({
      key: h?.key || K(y),
      asset_id: y,
      ...k ? { version_id: k } : {},
      label: w,
      kind: S,
      purpose: b
    }), u.add(y);
  }
  return {
    content: t ? { ...t, parts: f } : void 0,
    references: c
  };
}
function Cr(t, n) {
  return n.filter(
    (r) => r.work_types.length === 0 || r.work_types.includes(t)
  ).map((r) => ({
    key: r.key,
    label: r.name,
    acceptedKinds: [...r.media_kinds]
  }));
}
function pt(t, n, r) {
  return r.filter(
    (e) => e.media_kinds.includes(t) && (e.work_types.length === 0 || e.work_types.includes(n))
  ).map((e) => ({ value: e.key, label: e.name }));
}
function yt(t, n) {
  return n.find((r) => r.key === t);
}
function on(t, n) {
  return yt(t, n)?.name || t;
}
function xr(t, n, r, e) {
  const o = r.find((s) => s.key === n);
  if (!o || e.length === 0)
    return "分镜作品类型或参考用途配置无效";
  const i = /* @__PURE__ */ new Map();
  for (const s of t) {
    const a = yt(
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
      return `${o.name}必须添加“${on(
        s,
        e
      )}”`;
  return "";
}
function K(t) {
  return `ref-${t}`;
}
function Y(t) {
  const n = String(t || "").trim();
  return n || void 0;
}
function sn(t, n, r) {
  const e = pt(t, n, r);
  return r.find(
    (i) => i.default_media_kinds.includes(t) && (i.work_types.length === 0 || i.work_types.includes(n))
  )?.key || e[0]?.value || "";
}
function gt(t) {
  const n = String(t || "").trim().toLowerCase();
  return n === "image" || n === "video" || n === "audio" ? n : void 0;
}
function R(t) {
  const n = Number(t || 0);
  return Number.isInteger(n) && n > 0 ? n : 0;
}
function an(t) {
  return typeof t == "string" && t.length > 0 && t.trim() === t;
}
const W = [
  { value: "auto", label: "自动", columns: 0, rows: 0, capacity: 9 },
  { value: "2x2", label: "2×2", columns: 2, rows: 2, capacity: 4 },
  { value: "3x2", label: "3×2", columns: 3, rows: 2, capacity: 6 },
  { value: "3x3", label: "3×3", columns: 3, rows: 3, capacity: 9 }
], cn = new Set(
  W.map((t) => t.value)
);
function un(t) {
  const n = String(t || "").trim().toLowerCase();
  return cn.has(n) ? n : "auto";
}
function fn(t) {
  const n = un(t);
  return W.find((r) => r.value === n) || W[0];
}
function Nr(t, n) {
  const r = fn(t), e = Math.max(0, Math.trunc(Number(n) || 0));
  return r.value !== "auto" ? r : e === 0 || e > 6 ? { columns: 3, rows: 3, capacity: 9 } : e > 4 ? { columns: 3, rows: 2, capacity: 6 } : e > 2 ? { columns: 2, rows: 2, capacity: 4 } : { columns: 2, rows: 1, capacity: 2 };
}
function Rr(t) {
  const n = Math.max(0, Math.trunc(Number(t) || 0));
  return n <= 1 ? { columns: 1, rows: 1, capacity: 1 } : n === 2 ? { columns: 2, rows: 1, capacity: 2 } : { columns: 2, rows: 2, capacity: 4 };
}
function Tr(t, n) {
  const r = Math.max(0, Math.trunc(Number(n) || 0) - 1);
  return Math.min(
    r,
    Math.max(0, Math.trunc(Number(t) || 0))
  );
}
const dn = 50, mn = 15, _n = [
  "first_frame",
  "last_frame",
  "first_last",
  "next_first",
  "references",
  "none"
], ln = "first_frame";
function ht(t) {
  return t === "first_last" ? "first_last" : "first_frame";
}
const Dr = {
  first_frame: "首帧",
  last_frame: "尾帧",
  first_last: "首尾帧",
  next_first: "首帧 → 下一镜首帧",
  references: "参考图组",
  none: "无参考图"
};
function pn(t) {
  const n = Number(t);
  return Number.isInteger(n) && n > 0 ? n : void 0;
}
function Er(t, n) {
  const r = pn(t);
  return n ? Math.max(r || 0, mn) : r;
}
function St(t) {
  return t === "start" || t === "end" ? t : void 0;
}
function yn(t) {
  return St(t) || "start";
}
function Br(t) {
  return yn(t) === "end" ? "lastFrame" : "firstFrame";
}
function Lr(t) {
  return _n.includes(t) ? t : void 0;
}
function Pr(t) {
  switch (t) {
    case "first_frame":
      return [{ frameRole: "start", mediaIndex: 1 }];
    case "last_frame":
      return [{ frameRole: "end", mediaIndex: 1 }];
    case "first_last":
      return gn();
    default:
      return [];
  }
}
function Ur(t, n) {
  return n + ":" + t;
}
function G(t) {
  return typeof t == "string" ? t.trim() : "";
}
function gn() {
  return [
    { frameRole: "start", mediaIndex: 1 },
    { frameRole: "end", mediaIndex: 2 }
  ];
}
function zr(t) {
  if (!Array.isArray(t))
    return [];
  const n = [], r = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const o of t) {
    if (!o || typeof o != "object" || Array.isArray(o))
      continue;
    const i = o, s = St(i.frameRole ?? i.frame_role), a = Number(i.mediaIndex ?? i.media_index);
    !s || !Number.isInteger(a) || a <= 0 || r.has(s) || e.has(a) || (r.add(s), e.add(a), n.push({ frameRole: s, mediaIndex: a }));
  }
  return n.sort((o, i) => o.mediaIndex - i.mediaIndex);
}
function Fr(t) {
  return Array.isArray(t) ? t.map((n) => {
    if (!n || typeof n != "object" || Array.isArray(n))
      return;
    const r = n, e = G(r.prompt);
    if (!e)
      return;
    const o = G(r.title);
    return {
      title: o || "画面",
      description: G(r.description) || o || e,
      prompt: e
    };
  }).filter((n) => !!n) : [];
}
function jr(t, n) {
  return t?.find((r) => r.frameRole === n)?.mediaIndex || 0;
}
function $r(t, n, r) {
  const e = t[n], o = e.continue_previous ? t[n - 1] : void 0;
  return {
    start: n === 0 && r ? null : o ? { shotId: o.id, shotIndex: n - 1, role: "end" } : { shotId: e.id, shotIndex: n, role: "start" },
    end: { shotId: e.id, shotIndex: n, role: "end" }
  };
}
function Vr(t, n, r, e) {
  const o = t[n], i = hn(t, n, r);
  if (!o || !i)
    return {
      anchorID: "",
      anchorFrameRole: "",
      anchorShotIndex: -1,
      materialIDs: r === "start" ? C(o?.frame_plan?.start_material_ids ?? o?.material_ids).filter((a) => !o?.opening_hidden_props?.includes(a) && (o?.frame_plan || !o?.match_previous || !t[n - 1]?.material_ids?.includes(a) || !e.some((c) => c.id === a && c.type === "prop"))) : C(o?.material_ids),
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
    referenceKeys: r === "start" ? C(o.reference_keys) : Sn(o.reference_keys, s?.reference_keys),
    includeGlobalReferences: !1
  };
}
function hn(t, n, r) {
  const e = t[n];
  if (e && r === "end")
    return n > 0 && e.continue_previous ? void 0 : { id: e.id, shotIndex: n, frameRole: "start" };
}
function Sn(t, n) {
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
const bt = 4, J = /* @__PURE__ */ new Set([2, 3, 4, 5]);
function Z(t) {
  if (t == null || String(t).trim() === "")
    return bt;
  const n = Number(t);
  if (!Number.isInteger(n) || !J.has(n))
    throw new Error("最短镜头时长必须是 2 到 5 秒");
  return n;
}
function Gr(t) {
  if (!(t == null || String(t).trim() === ""))
    try {
      return Z(t);
    } catch {
      return;
    }
}
function Kr(t) {
  if (!Array.isArray(t))
    return [];
  const n = /* @__PURE__ */ new Set(), r = t.map((e) => {
    const o = l(e) ? e : {}, i = Z(o.seconds), s = Number(o.sort);
    if (n.has(i) || !Number.isInteger(s))
      throw new Error("分镜最短时长注册信息无效");
    return n.add(i), {
      seconds: i,
      name: String(o.name || "").trim() || `${i} 秒`,
      sort: s
    };
  });
  if (r.length !== J.size || [...J].some(
    (e) => !n.has(e)
  ))
    throw new Error("分镜最短时长注册信息无效");
  return r.sort((e, o) => e.sort - o.sort);
}
function bn(t) {
  return t.capture_duration ?? t.duration;
}
function Yr(t) {
  const n = t.shots.map(bn);
  return [...new Set(n.filter(It))].sort(
    (r, e) => r - e
  );
}
function Wr(t, n) {
  const r = At(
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
function Jr(t) {
  const n = At(
    t
  );
  return n.length > 0 ? `没有同时支持 ${n.join("、")} 秒的可用视频模型` : "";
}
function At(t) {
  const n = Array.isArray(t) ? t : [];
  return [
    ...new Set(n.map(Number).filter(It))
  ].sort((r, e) => r - e);
}
function It(t) {
  return Number.isInteger(t) && t >= 2;
}
const An = {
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
}, In = [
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
function v(t) {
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
  I(n, e, 0, r.kind);
}
function Hr(t, n) {
  const e = v(n === "audio" ? ["audio", "image"] : [n]);
  return z(e, t, { kind: n }), Ot(e), Array.from(e[n].values());
}
function Ot(t) {
  const n = t.audio, r = t.image;
  if (!n || !r || n.size === 0 || n.size !== r.size)
    return;
  const e = Array.from(r.values());
  Array.from(n.values()).forEach((o, i) => {
    if (o.thumbnail)
      return;
    const s = kt(
      "audio",
      o.url,
      e[i]?.url || ""
    );
    s && n.set(o.url, { ...o, thumbnail: s });
  });
}
function I(t, n, r, e, o = "") {
  if (t == null || r > 12)
    return;
  if (Array.isArray(t)) {
    const u = t.length > 1 ? "" : o;
    t.forEach(
      (d) => I(
        d,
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
        (_) => I(
          _,
          n,
          r + 1,
          e,
          o
        )
      );
      return;
    }
    const d = e || n.requestedKind || wn(t);
    d && n.media[d] && tt(t) && On(
      n.media,
      d,
      t.trim(),
      o
    );
    return;
  }
  if (typeof t != "object" || n.seen.has(t))
    return;
  n.seen.add(t);
  const i = t, s = l(i.attrs) ? i.attrs : void 0, a = Mn(
    i.type,
    i.kind,
    i.media_type,
    i.mediaType,
    i.mime
  ), c = kn(
    i,
    s,
    o
  ), f = e || n.requestedKind;
  if (f && n.media[f] && (!a || a === f))
    for (const u of st(i, f))
      I(
        u,
        n,
        r + 1,
        f,
        c
      );
  for (const u of n.enabledKinds) {
    const d = An[u];
    for (const _ of d.direct)
      I(
        i[_],
        n,
        r + 1,
        u,
        c
      );
    for (const _ of d.collections)
      I(
        i[_],
        n,
        r + 1,
        u,
        c
      );
  }
  if (a && n.media[a]) {
    for (const u of st(i, a))
      I(
        u,
        n,
        r + 1,
        a,
        c
      );
    I(
      i.attrs,
      n,
      r + 1,
      a,
      c
    );
  }
  for (const u of In)
    I(
      i[u],
      n,
      r + 1
    );
}
function st(t, n) {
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
      (e) => typeof e == "string" && tt(e)
    )
  ]) : r;
}
function On(t, n, r, e) {
  const o = t[n];
  if (!o)
    return;
  const i = kt(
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
function kt(t, n, r) {
  const e = r.trim();
  return !e || t !== "image" && e === n.trim() ? "" : e;
}
function kn(t, n, r) {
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
    if (typeof e == "string" && tt(e))
      return e.trim();
  return "";
}
function Mn(...t) {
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
function wn(t) {
  const n = t.trim();
  if (/^data:image\//i.test(n) || /\.(png|jpe?g|gif|webp|avif|svg)(?:[?#].*)?$/i.test(n))
    return "image";
  if (/^data:video\//i.test(n) || /\.(mp4|webm|mov|m4v)(?:[?#].*)?$/i.test(n))
    return "video";
  if (/^data:audio\//i.test(n) || /\.(mp3|wav|ogg|m4a|aac)(?:[?#].*)?$/i.test(n))
    return "audio";
}
function tt(t) {
  return /^(https?:\/\/|\/|data:|blob:)/i.test(t.trim());
}
await window.DeverFront?.ensureCompat?.(["@/components/energon/content-view"]);
const H = window.DeverFront?.sdk?.getCompatModule("@/components/energon/content-view");
if (!H || Object.keys(H).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/energon/content-view");
const nt = ["image", "video", "audio"], Cn = 64, xn = 128 * 1024, F = /* @__PURE__ */ Symbol("content-output-cache-miss"), at = wt(), ct = wt(), Nn = H, Rn = Nn.normalizeEnergonOutput;
function M(...t) {
  for (const n of t)
    if (typeof n == "string" && n.trim())
      return n.trim();
  return "";
}
function qr(t) {
  const n = T(
    t,
    ["lyrics", "lyric", "lrc", "song_lyrics", "songLyrics"],
    /* @__PURE__ */ new Set(),
    0
  );
  if (n)
    return { label: "歌词", text: n };
  const r = T(
    t,
    ["text"],
    /* @__PURE__ */ new Set(),
    0
  );
  return r ? { label: "创作内容", text: r } : null;
}
function T(t, n, r, e) {
  if (t == null || e > 12)
    return "";
  if (typeof t == "string") {
    for (const o of E(t)) {
      const i = T(o, n, r, e + 1);
      if (i)
        return i;
    }
    return "";
  }
  if (Array.isArray(t)) {
    for (const o of t) {
      const i = T(o, n, r, e + 1);
      if (i)
        return i;
    }
    return "";
  }
  if (!l(t) || r.has(t))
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
    const i = T(t[o], n, r, e + 1);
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
  if (!l(t))
    return "";
  for (const r of ["text", "content", "line", "lines", "value"]) {
    const e = L(t[r], n + 1);
    if (e)
      return e;
  }
  return "";
}
function Tn(t) {
  const n = Dn(t);
  return !n || n.hasMedia ? "" : n.markdown;
}
function Dn(t) {
  const n = $n(t);
  return !n || !Rt(n) ? null : {
    markdown: n.content.map(Tt).join(`

`).trim(),
    plainText: n.content.map(Dt).join(`

`).trim(),
    hasMedia: Et(n)
  };
}
function Xr(t) {
  return /(^|\n)\s*(#{1,6}\s|[-*+]\s|>\s|\d+\.\s|```)/m.test(t) || /(\*\*[^*]+\*\*|__[^_]+__|\[[^\]]+\]\([^)]+\)|`[^`]+`)/.test(t);
}
function Qr(t) {
  return En(t).length > 0;
}
function En(t) {
  const n = j(t);
  return nt.filter((r) => n[r].size > 0);
}
function Bn(t) {
  const n = j(t);
  return nt.reduce(
    (r, e) => r + n[e].size,
    0
  );
}
function Zr(t, n) {
  return Array.from(j(t)[n].keys());
}
function vr(t, n) {
  return Array.from(j(t)[n].values());
}
function Ln(t) {
  const n = Pn(t);
  return n ? Array.from(
    new Set(n.frames.map((r) => r.image.trim()).filter(Boolean))
  ) : [];
}
function Pn(t) {
  const n = Ct(ct, t);
  return n !== F ? n : xt(
    ct,
    t,
    U(t, /* @__PURE__ */ new Set(), 0)
  );
}
function te(t, n) {
  const r = n.trim().toLowerCase();
  return r ? P(t, r, /* @__PURE__ */ new Set(), 0) : !1;
}
function ne(...t) {
  let n, r, e = 0;
  for (const o of t) {
    if (!Mt(o))
      continue;
    n === void 0 && (n = o);
    const i = Bn(o);
    i > e && (r = o, e = i);
  }
  return e > 0 ? r : n;
}
function Mt(t) {
  return t == null || t === "" ? !1 : Array.isArray(t) ? t.length > 0 : typeof t == "object" ? Object.keys(t).length > 0 : !0;
}
function j(t) {
  const n = Ct(at, t);
  if (n !== F)
    return n;
  const r = v(nt), e = Ln(t), o = /* @__PURE__ */ new Set();
  for (const i of Un(t))
    z(r, i, { seen: o });
  return z(r, t), Ot(r), e.length > 0 && (r.image = new Map(
    e.map((i) => [i, { url: i, thumbnail: i }])
  )), xt(at, t, r);
}
function wt() {
  return {
    objects: /* @__PURE__ */ new WeakMap(),
    strings: /* @__PURE__ */ new Map()
  };
}
function Ct(t, n) {
  if (n && typeof n == "object")
    return t.objects.has(n) ? t.objects.get(n) : F;
  if (!Nt(n) || !t.strings.has(n))
    return F;
  const r = t.strings.get(n);
  return t.strings.delete(n), t.strings.set(n, r), r;
}
function xt(t, n, r) {
  if (n && typeof n == "object")
    return t.objects.set(n, r), r;
  if (!Nt(n))
    return r;
  for (t.strings.delete(n), t.strings.set(n, r); t.strings.size > Cn; ) {
    const e = t.strings.keys().next().value;
    if (typeof e != "string")
      break;
    t.strings.delete(e);
  }
  return r;
}
function Nt(t) {
  return typeof t == "string" && t.length <= xn;
}
function Un(t) {
  if (!Mt(t))
    return [];
  const n = Rn?.(t);
  return Array.isArray(n) && n.length > 0 ? n : Array.isArray(t) ? t : [t];
}
function P(t, n, r, e) {
  return t == null || e > 12 ? !1 : typeof t == "string" ? E(t).some(
    (o) => P(o, n, r, e + 1)
  ) : Array.isArray(t) ? t.some(
    (o) => P(o, n, r, e + 1)
  ) : !l(t) || r.has(t) ? !1 : (r.add(t), String(t.type || "").trim().toLowerCase() === n ? !0 : [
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
  if (!l(t) || n.has(t))
    return null;
  n.add(t);
  const e = zn(t);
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
function zn(t) {
  if (String(t.type || "").trim().toLowerCase() !== "storyboard_grid" || !Array.isArray(t.frames))
    return null;
  const n = t.frames.map(Fn).filter((r) => !!r).sort((r, e) => r.order - e.order);
  return n.length < 2 || n.length > dn ? null : {
    type: "storyboard_grid",
    version: Math.max(1, Math.trunc(Number(t.version) || 1)),
    title: M(t.title, "宫格图片"),
    summary: M(t.summary),
    frames: n
  };
}
function Fn(t, n) {
  if (!l(t))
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
    image: jn(
      t.image,
      t.image_url,
      t.imageUrl
    ),
    error: M(t.error),
    assetID: ut(t.asset_id, t.assetId, t.assetID),
    assetVersionID: ut(
      t.asset_version_id,
      t.assetVersionId,
      t.assetVersionID
    )
  };
}
function jn(...t) {
  for (const n of t) {
    const r = v(["image"]);
    z(r, n, { kind: "image" });
    const e = r.image.values().next().value;
    if (e?.url)
      return e.url;
  }
  return "";
}
function ut(...t) {
  for (const n of t) {
    const r = Math.trunc(Number(n) || 0);
    if (r > 0)
      return r;
  }
  return 0;
}
function $n(t) {
  return l(t) ? t.type === "doc" && Array.isArray(t.content) ? t : l(t.rich) && t.rich.type === "doc" && Array.isArray(t.rich.content) ? t.rich : null : null;
}
function Rt(t) {
  return l(t) ? t.type === "text" ? !Array.isArray(t.marks) || t.marks.length === 0 : t.type === "hardBreak" ? !0 : $(t) ? !!Bt(t) : t.type !== "doc" && t.type !== "paragraph" ? !1 : Array.isArray(t.content) && t.content.every(Rt) : !1;
}
function Tt(t) {
  return t.type === "text" ? String(t.text || "") : t.type === "hardBreak" ? `
` : $(t) ? `![${Vn(
    String(t.attrs?.alt || t.attrs?.caption || "图片")
  )}](<${Gn(Bt(t))}>)` : Array.isArray(t.content) ? t.content.map(Tt).join("") : "";
}
function Dt(t) {
  return t.type === "text" ? String(t.text || "") : t.type === "hardBreak" ? `
` : $(t) ? "" : Array.isArray(t.content) ? t.content.map(Dt).join("") : "";
}
function Et(t) {
  return $(t) || !!t.content?.some((n) => Et(n));
}
function $(t) {
  return ["image", "mediaImage", "editorMediaImage"].includes(
    String(t.type || "")
  );
}
function Bt(t) {
  return String(t.attrs?.src || "").trim();
}
function Vn(t) {
  return t.replace(/([\\\[\]])/g, "\\$1");
}
function Gn(t) {
  return t.replace(/</g, "%3C").replace(/>/g, "%3E");
}
const q = 9, Lt = 2, Kn = 50, ft = /* @__PURE__ */ new Set([
  "未命名",
  "未命名分镜",
  "分镜",
  "分镜脚本",
  "暂无内容简介",
  "围绕当前主题展开并完成一个连贯事件"
]), Yn = ["photoreal", "stylized"], re = {
  photoreal: "写实影像",
  stylized: "非写实影像"
}, Wn = [
  "16:9",
  "9:16",
  "1:1",
  "4:3",
  "3:4",
  "21:9"
], Jn = "16:9", Hn = [
  "shot_images",
  "final_video",
  "shot_videos",
  "storyboard_only"
], ee = [
  "dialogue",
  "narration",
  "native",
  "off"
], oe = {
  dialogue: "角色对白配音",
  narration: "全片旁白配音",
  native: "视频原声",
  off: "无配音"
};
function qn(t) {
  return t === "dialogue" || t === "narration" || t === "native" || t === "off";
}
function Pt(t) {
  return t === "dialogue" || t === "narration";
}
function Xn(t) {
  return t === "mv" ? "off" : t === "ad" ? "narration" : t === "drama" ? "dialogue" : "native";
}
const Qn = {
  output_target: "final_video"
};
function rt(t, n, r, e) {
  if (!l(t)) return;
  const o = m(t.outgoing), i = m(t.outgoing_motion), s = m(t.camera_through), a = n ? m(t.incoming) : "", c = m(t.sound_cue), f = r && t.match_action === !0, u = e ? m(t.camera_path) : "", d = r && !e && !f && t.reaction_cut === !0;
  if (!d && !o && !i && !s && !a && !c && !f && !u) return;
  const _ = Math.round(O(t.sound_lead_ms) ?? 0);
  return {
    outgoing: o,
    ...i ? { outgoing_motion: i } : {},
    ...s ? { camera_through: s } : {},
    incoming: a,
    sound_cue: c,
    sound_lead_ms: !d && n && c && _ >= 100 ? Math.min(900, _) : 0,
    ...d ? { reaction_cut: !0 } : {},
    ...f ? { match_action: !0 } : {},
    ...u ? { camera_path: u } : {}
  };
}
function Zn(t, n) {
  return (n === "video" ? t.video_prompt : n === "start" ? t.start_framing : t.end_framing)?.trim() || "";
}
function ie(t, n) {
  return t.prompt_overrides?.[n] || Zn(t, n);
}
function vn(t) {
  if (!l(t)) return;
  const n = m(t.start).trim(), r = m(t.end).trim(), e = m(t.video).trim();
  return n || r || e ? { ...n && { start: n }, ...r && { end: r }, ...e && { video: e } } : void 0;
}
function tr(t, n) {
  return n > 0 && t.continue_previous;
}
const nr = [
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
function se(t) {
  return ir(t, sr);
}
function ae(t, n) {
  if (!l(t) || !Array.isArray(t.materials))
    return null;
  const r = t.materials.map(Gt);
  if (r.some((s) => !s))
    return null;
  const e = r, o = new Set(
    e.map((s) => s.id)
  );
  if (o.size !== e.length)
    return null;
  const i = Kt(t.shot, n, o);
  return i ? { shot: i, materials: e } : null;
}
function ce(t) {
  return t.timeline_duration_ms && t.timeline_duration_ms > 0 ? Math.round(t.timeline_duration_ms) / 1e3 : Ut(t.shots);
}
function Ut(t) {
  return t.reduce(
    (n, r) => n + Math.max(0, Number(r.duration) || 0),
    0
  );
}
function dt(t) {
  return Number.isInteger(t) && t >= Lt;
}
function ue(t, n) {
  const r = new Map(
    t.materials.map((e) => [e.id, e])
  );
  return n.material_ids.map((e) => r.get(e)).filter((e) => !!e);
}
function fe(t) {
  return {
    id: `shot-${t + 1}`,
    order: t + 1,
    duration: bt,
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
    shot_image_mode: ln,
    match_previous: !1,
    continue_previous: !1,
    continuity_anchor: "",
    continuity_state: { entry: "", exit: "" },
    speech: [],
    captions: []
  };
}
function de(t, n) {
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
function me(t, n) {
  const r = [], e = [];
  for (const o of t.shots) {
    o.material_ids.includes(n) && r.push(o.id);
    for (const i of o.speech)
      i.character_id === n && e.push(i.id);
  }
  return { shotIds: r, speechIds: e };
}
function _e(t) {
  let n = 0;
  const r = [];
  for (const e of t.shots) {
    for (const o of [...e.speech].sort((i, s) => i.start_time - s.start_time))
      o.kind === "narration" && o.text.trim() && r.push({ speech: o, startTime: n + o.start_time, shotId: e.id });
    n += e.duration;
  }
  return r;
}
function rr(t) {
  const n = Wt(t.workflow), r = Q(t.references), e = new Set(r.map((s) => s.key)), o = new Set(
    t.materials.map((s) => s.id)
  ), i = t.shots.map((s, a) => {
    const c = a > 0 && !s.continuity_state.time_jump?.trim(), f = c && !!s.continue_previous, u = c && !f && !!s.match_previous;
    return {
      ...s,
      frame_plan: n.status === "confirmed" ? s.frame_plan : void 0,
      id: s.id || `shot-${a + 1}`,
      order: a + 1,
      transition: a > 0 ? s.transition.trim() : "",
      handoff: rt(
        s.handoff,
        a > 0 || !!t.chapter_boundary,
        u,
        f || a === 0 && t.chapter_boundary?.connection === "continue"
      ),
      transition_type: "none",
      transition_duration_ms: 0,
      material_ids: D(s.material_ids).filter(
        (d) => o.has(d)
      ),
      reference_keys: D(s.reference_keys).filter(
        (d) => e.has(d)
      ),
      shot_image_mode: ht(s.shot_image_mode),
      shared_end_shot_id: "",
      match_previous: u,
      continue_previous: f,
      continuity_anchor: f ? s.continuity_anchor.trim() : "",
      continuity_state: zt(
        s.continuity_state
      ),
      lyric_line_indexes: Yt(
        s.lyric_line_indexes
      )
    };
  });
  return i.forEach((s, a) => {
    const c = tr(s, a);
    if (a > 0 && (c || s.match_previous && s.handoff?.match_action)) {
      const f = i[a - 1];
      s.continuity_state.facts || (s.continuity_state.entry = f.continuity_state.exit || s.continuity_state.entry), c && (s.start_framing = f.end_framing || s.start_framing);
    }
  }), {
    ...t,
    version: q,
    workflow: n,
    production_plan: et(
      t.production_plan,
      t.work_type
    ),
    target_duration: !i.length && t.screenplay ? t.target_duration : Ut(i),
    target_shot_count: i.length,
    lyrics_lrc: t.work_type === "mv" ? String(t.lyrics_lrc || "") : "",
    narrator_voice: t.narrator_voice.trim(),
    aspect_ratio: $t(t.aspect_ratio),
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
function zt(t) {
  const n = l(t) ? t : {};
  return {
    entry: m(n.entry).trim(),
    exit: m(n.exit).trim(),
    ...Array.isArray(n.facts) ? { facts: n.facts, time_jump: m(n.time_jump) } : {}
  };
}
function er(t, n) {
  return t.material_ids.filter((r) => n.has(r)).sort().join(`
`);
}
function le(t, n) {
  const r = new Map(t.shots.map((i, s) => [i.id, s])), e = new Set([...t.materials, ...n.materials].filter((i) => i.type === "scene").map((i) => i.id)), o = (i) => er(i, e);
  return {
    ...n,
    shots: n.shots.map((i, s) => {
      const a = r.get(i.id) ?? -1, c = t.shots[a], f = t.shots[a - 1], u = n.shots[s - 1], d = f?.id !== u?.id;
      let _ = !!(u && i.continue_previous), y = !!(u && i.match_previous);
      const h = o(i), p = u ? o(u) : "", S = !!(c && h !== o(c)) || !!(f && p !== o(f)), k = i.handoff?.camera_path, w = _ && !!k && !d && (!S || k !== c?.handoff?.camera_path);
      if (u) {
        const g = !!(h && h === p), b = !!(c && (i.start_framing !== c.start_framing || i.continuity_state.entry !== c.continuity_state.entry));
        !!i.continuity_state.time_jump?.trim() || !_ && !y && (!!(c?.continue_previous || c?.match_previous) || i.scene_index != null && u.scene_index != null && i.scene_index !== u.scene_index) || !w && !g && (h || p || d || b) ? (_ = !1, y = !1) : (d || S || _ && b) && (_ = (g || w) && !!i.continuity_state.entry.trim() && i.continuity_state.entry.trim() === u.continuity_state.exit.trim() && (i.start_framing || "").trim() === (u.end_framing || "").trim(), y = g && !_);
      }
      let A = {};
      if (!_ && (S || d) && c?.continue_previous && f && (i.continuity_state.entry === c.continuity_state.entry && c.continuity_state.entry === f.continuity_state.exit && (A.continuity_state = { ...i.continuity_state, entry: "" }), i.start_framing === c.start_framing && c.start_framing === f.end_framing)) {
        const g = { ...i.reference_contents };
        delete g.start_framing, A = { ...A, start_framing: "", reference_contents: g };
      }
      const x = s === 0 && n.chapter_boundary?.connection === "continue";
      return {
        ...i,
        ...A,
        transition: !u || d ? "" : i.transition,
        handoff: d || S && !w ? void 0 : rt(
          i.handoff,
          !!(u || x),
          !_ && y,
          _ || x
        ),
        match_previous: !_ && y,
        continue_previous: _,
        continuity_anchor: _ ? i.continuity_anchor : ""
      };
    })
  };
}
function pe(t) {
  return t.workflow.status === "confirmed";
}
function et(t, n) {
  const r = l(t) ? t : {}, e = m(r.output_target).toLowerCase(), o = Xn(n), i = {
    output_target: Hn.includes(
      e
    ) ? e : Qn.output_target,
    voice_mode: qn(r.voice_mode) ? r.voice_mode : o,
    subtitle_mode: "off",
    shot_visual_strategy: "auto"
  };
  return n === "mv" ? {
    ...i,
    voice_mode: "off",
    subtitle_mode: "off"
  } : i;
}
function ye(t) {
  const n = et(
    t.production_plan,
    t.work_type
  );
  if (ot(t))
    return {
      ...n,
      output_target: "final_video",
      voice_mode: "off",
      subtitle_mode: "off"
    };
  const r = jt(t) > 0, e = n.voice_mode === "native" ? "native" : r && Pt(n.voice_mode) ? n.voice_mode : "off";
  return {
    ...n,
    output_target: "final_video",
    voice_mode: e,
    subtitle_mode: "off"
  };
}
function ge(t) {
  return t.production_plan.output_target !== "storyboard_only";
}
function Ft(t) {
  return ["shot_videos", "final_video"].includes(
    t.production_plan.output_target
  );
}
function he(t) {
  return t.production_plan.output_target === "final_video";
}
function ot(t) {
  return t.work_type === "mv";
}
function Se(t) {
  return !ot(t) && Ft(t) && Pt(t.production_plan.voice_mode) && jt(t) > 0;
}
function or(t) {
  return !ot(t) && Ft(t) && t.production_plan.voice_mode === "native";
}
function be(t, n) {
  const r = t.shots[n], e = t.shots[n + 1], o = e?.handoff?.sound_lead_ms || 0;
  return !r || !e?.match_previous || e.continue_previous || e.handoff?.match_action || e.handoff?.reaction_cut || !o || !or(t) || r.speech.length > 0 || e.speech.some((i) => i.start_time * 1e3 < o) ? 0 : o;
}
function jt(t) {
  return t.shots.reduce(
    (n, r) => n + r.speech.filter(hr).length,
    0
  );
}
function Ae(t) {
  return `${t.title.trim() || "分镜脚本"} · ${t.shots.length} 个镜头`;
}
function Ie(t) {
  return t.summary.trim() || Vt("", t.shots);
}
function Oe(t, n) {
  return { ...t, style_prompt: n };
}
function $t(t) {
  const n = m(t);
  return Wn.includes(n) ? n : Jn;
}
function ir(t, n) {
  return N(t, /* @__PURE__ */ new Set(), 0, n);
}
function N(t, n, r, e) {
  if (t == null || r > 10)
    return null;
  if (typeof t == "string") {
    for (const a of E(t)) {
      const c = N(a, n, r + 1, e);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof t != "object" || n.has(t))
    return null;
  if (n.add(t), Array.isArray(t)) {
    for (const a of t) {
      const c = N(a, n, r + 1, e);
      if (c)
        return c;
    }
    return null;
  }
  const o = t, i = e(o);
  if (i)
    return i;
  const s = pr(o);
  if (s) {
    const a = N(s, n, r + 1, e);
    if (a)
      return a;
  }
  for (const a of nr) {
    const c = o[a];
    if (c == null || c === t)
      continue;
    const f = N(c, n, r + 1, e);
    if (f)
      return f;
  }
  return null;
}
function sr(t) {
  const n = m(t.visual_mode).toLowerCase(), r = ur(t.work_type);
  let e;
  try {
    e = Z(t.min_shot_duration);
  } catch {
    return null;
  }
  if (m(t.type).toLowerCase() !== "storyboard" || O(t.version) !== q || typeof t.title != "string" || typeof t.narrator_voice != "string" || typeof t.style_prompt != "string" || !mr(n) || !r || !Array.isArray(t.references) || !Array.isArray(t.materials) || !Array.isArray(t.shots))
    return null;
  const o = l(t.workflow) && t.workflow.status === "draft", i = t.screenplay == null ? void 0 : ar(t.screenplay);
  if (i === null) return null;
  const s = fr(t.storyline);
  if (!s)
    return null;
  const a = Q(t.references);
  if (a.length !== t.references.length)
    return null;
  const c = t.materials.map(Gt);
  if (c.some((g) => !g))
    return null;
  const f = c, u = /* @__PURE__ */ new Set();
  for (const g of f) {
    if (u.has(g.id))
      return null;
    u.add(g.id);
  }
  const d = /* @__PURE__ */ new Set(), _ = l(t.chapter_boundary) && t.chapter_boundary.connection === "continue", y = t.shots.map(
    (g, b) => Kt(g, b, u, o, b === 0 && _)
  );
  if (y.some((g) => !g))
    return null;
  const h = y;
  for (const [g, b] of h.entries()) {
    if (d.has(b.id))
      return null;
    d.add(b.id);
  }
  const p = O(t.target_duration), S = O(t.target_shot_count);
  if (p == null || !Number.isInteger(p) || p < Lt || S == null || !Number.isInteger(S) || S < (i && o && !h.length ? 0 : 1) || S > Kn)
    return null;
  const k = cr(t, r);
  if (k === null)
    return null;
  const w = Wt(t.workflow), A = Vt(
    m(t.summary),
    h
  ), x = {
    ...t,
    type: "storyboard",
    version: q,
    work_type: r,
    workflow: w,
    screenplay: i,
    production_plan: et(
      t.production_plan,
      r
    ),
    title: dr(t.title, A, h),
    summary: A,
    target_duration: p,
    target_shot_count: S,
    min_shot_duration: e,
    ...k,
    lyrics_lrc: r === "mv" ? m(t.lyrics_lrc) : "",
    narrator_voice: t.narrator_voice.trim(),
    storyline: s,
    style_prompt: t.style_prompt,
    visual_mode: n,
    aspect_ratio: $t(t.aspect_ratio),
    references: a,
    materials: f,
    shots: h
  };
  return rr(x);
}
function ar(t) {
  if (!l(t)) return null;
  const { source: n, source_passages: r, parts: e } = t;
  return !l(n) || !Array.isArray(r) || !Array.isArray(e) || typeof n.unit_id != "string" || !n.unit_id || !["work_asset_id", "work_version_id", "asset_id", "version_id"].every(
    (o) => Number.isInteger(n[o]) && Number(n[o]) > 0
  ) || !r.length || !r.every(
    (o) => l(o) && typeof o.id == "string" && typeof o.text == "string"
  ) || !e.length || !e.every(
    (o) => l(o) && typeof o.title == "string" && typeof o.description == "string" && ["reset", "match", "continue"].includes(String(o.connection)) && Number.isInteger(o.source_start) && Number(o.source_start) > 0 && Number.isInteger(o.source_end) && Number(o.source_end) >= Number(o.source_start) && Number(o.source_end) <= r.length && Number.isInteger(o.target_duration) && Number(o.target_duration) > 0
  ) ? null : t;
}
function cr(t, n) {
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
function ur(t) {
  const n = m(t).toLowerCase();
  return n ? an(n) ? n : null : "short";
}
function fr(t) {
  if (!l(t))
    return null;
  const n = m(t.setup), r = m(t.development), e = m(t.payoff);
  return { setup: n, development: r, payoff: e };
}
function Vt(t, n) {
  const r = t.trim();
  if (r)
    return r;
  const e = n.map((o) => o.description.trim()).filter(Boolean);
  return e.length > 0 ? e.join("；") : "暂无内容简介";
}
function dr(t, n, r) {
  const e = t.trim();
  if (e && !ft.has(e))
    return e;
  const o = [n, r[0]?.beat, r[0]?.description].map((s) => String(s || "").trim()).find((s) => s && !ft.has(s));
  if (!o)
    return "分镜脚本";
  const i = o.split(/[\r\n。！？!?；;]/, 1)[0].trim();
  return Array.from(i).slice(0, 24).join("") || "分镜脚本";
}
function mr(t) {
  return Yn.includes(t);
}
function Gt(t) {
  if (!l(t))
    return null;
  const n = m(t.type).toLowerCase();
  return !yr(n) || typeof t.id != "string" || !t.id.trim() || typeof t.name != "string" || typeof t.prompt != "string" || typeof t.voice != "string" || !Array.isArray(t.reference_keys) ? null : {
    ...t,
    id: t.id.trim(),
    type: n,
    name: t.name.trim().replace(/^[@#]+/, ""),
    prompt: t.prompt.trim(),
    voice: n === "character" ? t.voice.trim() : "",
    reference_keys: D(t.reference_keys.map(m))
  };
}
function Kt(t, n, r, e = !1, o = !1) {
  if (!l(t) || typeof t.id != "string" || !t.id.trim() || typeof t.beat != "string" || !e && !t.beat.trim() || typeof t.transition != "string" || typeof t.match_previous != "boolean" || typeof t.description != "string" || t.spatial_layout != null && typeof t.spatial_layout != "string" || t.start_framing != null && typeof t.start_framing != "string" || t.end_framing != null && typeof t.end_framing != "string" || typeof t.camera_instruction != "string" || typeof t.video_prompt != "string" || typeof t.continue_previous != "boolean" || typeof t.continuity_anchor != "string" || !l(t.continuity_state) || typeof t.continuity_state.entry != "string" || typeof t.continuity_state.exit != "string" || !Array.isArray(t.material_ids) || !Array.isArray(t.reference_keys) || !Array.isArray(t.speech) || !Array.isArray(t.captions))
    return null;
  const i = O(t.duration);
  if (i == null || !dt(i))
    return null;
  const s = O(t.capture_duration);
  if (t.capture_duration != null && (s == null || !dt(s) || s < i))
    return null;
  const a = t.material_ids.map(m);
  if (a.some((p) => !p || !r.has(p)) || new Set(a).size !== a.length)
    return null;
  const c = t.speech.map(_r);
  if (c.some((p) => !p))
    return null;
  const f = t.captions.map(lr);
  if (f.some(
    (p) => !p || p.end_time > i
  ))
    return null;
  const u = n > 0 && t.continue_previous;
  if (n === 0 && (t.match_previous || t.continue_previous) || t.match_previous && t.continue_previous)
    return null;
  const d = n > 0 && !u && t.match_previous, _ = t.transition.trim(), y = t.continuity_anchor.trim(), h = zt(
    t.continuity_state
  );
  return {
    ...t,
    id: t.id.trim(),
    order: n + 1,
    duration: i,
    capture_duration: s ?? void 0,
    beat: t.beat.trim(),
    transition: n > 0 ? _ : "",
    handoff: rt(
      t.handoff,
      n > 0 || o,
      d,
      u || o
    ),
    transition_type: "none",
    transition_duration_ms: 0,
    description: t.description,
    spatial_layout: m(t.spatial_layout),
    start_framing: m(t.start_framing),
    end_framing: m(t.end_framing),
    camera_instruction: t.camera_instruction,
    video_prompt: t.video_prompt,
    prompt_overrides: vn(t.prompt_overrides),
    material_ids: a,
    reference_keys: D(t.reference_keys.map(m)),
    shot_image_mode: ht(t.shot_image_mode),
    shared_end_shot_id: "",
    match_previous: d,
    continue_previous: u,
    continuity_anchor: u ? y : "",
    continuity_state: h,
    lyric_line_indexes: Yt(
      t.lyric_line_indexes
    ),
    speech: c,
    captions: f
  };
}
function Yt(t) {
  return Array.isArray(t) ? [
    ...new Set(
      t.map(Number).filter((n) => Number.isInteger(n) && n > 0)
    )
  ].sort((n, r) => n - r) : [];
}
function _r(t) {
  if (!l(t) || typeof t.id != "string" || !t.id.trim() || typeof t.text != "string" || typeof t.subtitle_enabled != "boolean" || typeof t.subtitle_text != "string")
    return null;
  const n = m(t.kind).toLowerCase(), r = O(t.start_time);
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
  const e = m(t.speaker_mode).toLowerCase();
  return typeof t.character_id != "string" || e !== "visible" && e !== "offscreen" ? null : {
    ...t,
    id: t.id.trim(),
    kind: n,
    text: t.text,
    start_time: r,
    character_id: t.character_id.trim(),
    speaker_mode: e,
    offscreen_speaker: m(t.offscreen_speaker),
    subtitle_enabled: t.subtitle_enabled,
    subtitle_text: t.subtitle_text
  };
}
function lr(t) {
  if (!l(t) || typeof t.id != "string" || !t.id.trim() || typeof t.text != "string")
    return null;
  const n = m(t.type).toLowerCase(), r = O(t.start_time), e = O(t.end_time);
  return !gr(n) || r == null || e == null || r < 0 || e <= r ? null : {
    ...t,
    id: t.id.trim(),
    type: n,
    text: t.text,
    start_time: r,
    end_time: e
  };
}
function Wt(t) {
  const n = l(t) ? t : {}, r = m(n.status).toLowerCase() === "confirmed" ? "confirmed" : "draft";
  return {
    status: r,
    confirmed_at: r === "confirmed" ? m(n.confirmed_at) : ""
  };
}
function pr(t) {
  const n = Tn(t);
  if (n)
    return n;
  if (!l(t))
    return "";
  const r = t.type === "doc" ? t : l(t.rich) && t.rich.type === "doc" ? t.rich : null;
  return r ? Jt(r).trim() : "";
}
function Jt(t) {
  if (!l(t))
    return "";
  if (t.type === "text")
    return m(t.text);
  if (t.type === "hardBreak")
    return `
`;
  if (!Array.isArray(t.content))
    return "";
  const n = t.type === "doc" || t.type === "paragraph" || t.type === "codeBlock" ? `
` : "";
  return t.content.map(Jt).join(n);
}
function yr(t) {
  return t === "character" || t === "scene" || t === "prop";
}
function gr(t) {
  return t === "caption" || t === "title" || t === "highlight";
}
function hr(t) {
  return t.text.trim().length > 0;
}
function D(t) {
  return [...new Set(t.map((n) => n.trim()).filter(Boolean))];
}
function O(t) {
  const n = typeof t == "number" ? t : Number.NaN;
  return Number.isFinite(n) ? n : null;
}
await window.DeverFront?.ensureCompat?.(["@/components/energon/content-view"]);
const X = window.DeverFront?.sdk?.getCompatModule("@/components/energon/content-view");
if (!X || Object.keys(X).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/energon/content-view");
const Sr = X.EnergonAudioPlayer;
function ke({
  src: t,
  autoPlay: n = !1
}) {
  return /* @__PURE__ */ it("div", { className: "wb-asset-audio-preview", children: /* @__PURE__ */ it(
    Sr,
    {
      src: t,
      autoPlay: n,
      className: "h-full min-h-0 border-0 bg-transparent p-0 shadow-none"
    }
  ) });
}
export {
  Ur as $,
  re as A,
  Wn as B,
  ce as C,
  Oe as D,
  fe as E,
  Mt as F,
  Pn as G,
  Ln as H,
  te as I,
  Z as J,
  bt as K,
  Cr as L,
  Lt as M,
  xr as N,
  Wr as O,
  Jr as P,
  wr as Q,
  ot as R,
  ee as S,
  Se as T,
  or as U,
  _e as V,
  be as W,
  mn as X,
  pn as Y,
  Er as Z,
  he as _,
  Zr as a,
  zr as a0,
  Lr as a1,
  Br as a2,
  jr as a3,
  M as a4,
  kr as a5,
  Qr as a6,
  ne as a7,
  Ct as a8,
  xt as a9,
  bn as aA,
  Vr as aB,
  ie as aC,
  tn as aD,
  Dn as aE,
  Xr as aF,
  ir as aG,
  Gt as aH,
  qn as aI,
  Bn as aJ,
  Un as aK,
  Nr as aL,
  Tr as aM,
  Rr as aN,
  fn as aO,
  W as aP,
  Ae as aQ,
  m as aR,
  F as aa,
  wt as ab,
  Or as ac,
  Rn as ad,
  Qt as ae,
  lt as af,
  dn as ag,
  ye as ah,
  ke as ai,
  Ir as aj,
  un as ak,
  Gr as al,
  Q as am,
  an,
  B as ao,
  At as ap,
  Fr as aq,
  St as ar,
  Kr as as,
  Ar as at,
  ge as au,
  Ft as av,
  Pr as aw,
  Dr as ax,
  ue as ay,
  Yr as az,
  ae as b,
  En as c,
  Mr as d,
  Xt as e,
  Tn as f,
  Hr as g,
  qr as h,
  l as i,
  vr as j,
  oe as k,
  de as l,
  pe as m,
  rr as n,
  $r as o,
  se as p,
  Kn as q,
  le as r,
  Zn as s,
  pt as t,
  on as u,
  yt as v,
  me as w,
  Pt as x,
  Ie as y,
  Yn as z
};
