import { p as Be } from "./space-content-view-BTouzMhP.js";
import { a7 as Oe, e as w, G as re, f as Ue, a6 as je, i as k, aK as ne, p as Ve, aQ as oe, aE as W, aF as Le, d as se, a5 as ie, a4 as h, ac as qe, aR as S } from "./asset-audio-preview-Yb9NJ4pb.js";
import { d as L, s as D, G as ze, B as ae, g as Fe } from "./asset-preview-D6A7DyC5.js";
import { s as ue } from "./asset-upload-progress-DID-32U3.js";
import { b3 as We, b4 as Ke, b5 as ce, J as He, K, b6 as Je, b7 as Ge, b8 as Qe } from "./writing-reference-SbH_4vUh.js";
import { x as Ze, a3 as Xe, a4 as Ye, b as et, e as tt, F as rt, a5 as nt } from "./space-story-setting-reference-DGjveYFG.js";
import { w as ot } from "./interaction-1v9wPp_0.js";
import { a as E, d as de, E as st, G as it, S as at } from "./file-kind-X0KKJPkQ.js";
import { u as ut, i as ct } from "./space-node-runtime-BwAb0HnU.js";
import { a as dt, r as lt } from "./space-assistant-layout-B9KyeCM0.js";
import { j as v, a as x, b as f, c as y } from "./preloadable-DkCFHwIj.js";
import { y as pt, r as le, af as mt, aQ as ft, W as vt, k as gt, a6 as yt, a7 as wt, M as kt, b as bt } from "./vendor-icons-uzUOeKcu.js";
import "./media-inspector-gallery-Cok8gf7o.js";
import { P as Ct } from "./power-icon-DUEoWglm.js";
function Tr(e, t, r) {
  const o = St(e, t), n = r || e.kind, i = re(o);
  if (i)
    return {
      mode: "storyboard_grid",
      value: i,
      format: "json",
      summary: me(i),
      downloadUrl: ""
    };
  const a = Ve(o);
  if (a)
    return {
      mode: "storyboard",
      value: a,
      format: "json",
      summary: oe(a),
      downloadUrl: ""
    };
  const u = Be(o);
  if (u) return { mode: "setting", value: u, format: "json", summary: u.title, downloadUrl: "" };
  const d = ve(o);
  if (d) {
    if (n === "text") {
      const g = W(d);
      return N(g?.markdown || L(d));
    }
    const m = xt(o) ? null : W(d);
    return m && Le(m.plainText) ? N(m.markdown) : H(d);
  }
  const l = $(o);
  if (l)
    return {
      mode: "file",
      value: l,
      format: "json",
      summary: l.description || l.name || "文件内容",
      downloadUrl: l.url
    };
  const p = Nt(o);
  if (p)
    return N(p);
  const s = At(o);
  if (s)
    return H(s);
  const c = B(o) || e.description || "";
  return N(c);
}
function _r(e, t, r = {}) {
  const o = r.includeNodeResult === !1 ? t?.content : Oe(
    t?.content,
    e.asset?.version?.content,
    e.resultOutput,
    ge(e, "result", "output")
  ), n = w(o);
  if (re(n))
    return;
  const i = Ue(n);
  for (const u of [n, w(i)])
    if (je(u))
      return ht(u);
  const a = It(e.kind, n);
  if (a)
    return a;
}
function ht(e) {
  const r = ne(e).map((o) => {
    if (!k(o) || o.json === void 0)
      return o;
    const n = { ...o };
    return delete n.json, n;
  });
  return r.length === 1 ? r[0] : r;
}
function St(e, t) {
  return ie(
    t?.content,
    e.asset?.version?.content,
    e.resultOutput,
    ge(e, "result", "output"),
    e.description
  );
}
function pe(e) {
  if (e.mode === "storyboard" || e.mode === "storyboard_grid" || e.mode === "setting")
    return e.value;
  if (e.mode === "file")
    return Rt(e.value);
  const t = String(e.value || "");
  return e.format === "markdown" ? { format: "markdown", text: t } : D(w(t)) || Mt(t);
}
function Er(e) {
  return se(pe(e));
}
function Pr(e, t) {
  const r = { ...e, value: t };
  if (r.mode === "storyboard")
    r.summary = oe(t);
  else if (r.mode === "setting")
    r.summary = t.title;
  else if (r.mode === "storyboard_grid")
    r.summary = me(t);
  else if (r.mode === "file") {
    const o = t;
    r.summary = o.description || o.name || "文件内容", r.downloadUrl = o.url;
  } else
    r.summary = q(L(pe(r)));
  return r;
}
function me(e) {
  return h(
    e.summary,
    `${e.title || "宫格图片"} · ${e.frames.length} 张`
  );
}
function H(e) {
  const t = L(e);
  return {
    mode: "rich",
    value: se(e),
    format: "json",
    summary: q(t),
    downloadUrl: fe(e)
  };
}
function N(e) {
  return {
    mode: "rich",
    value: e,
    format: "markdown",
    summary: q(e),
    downloadUrl: ""
  };
}
function At(e) {
  if (typeof e == "string" && w(e) === e)
    return null;
  const t = ne(e), r = [];
  return P(
    t,
    r,
    /* @__PURE__ */ new Set(),
    /* @__PURE__ */ new Set(),
    /* @__PURE__ */ new Set(),
    0
  ), r.length === 0 ? null : D({ type: "doc", content: r });
}
function P(e, t, r, o, n, i) {
  if (e == null || i > 12)
    return;
  const a = w(e);
  if (typeof a == "string") {
    J(t, a, o);
    return;
  }
  if (Array.isArray(a)) {
    a.forEach(
      (d) => P(
        d,
        t,
        r,
        o,
        n,
        i + 1
      )
    );
    return;
  }
  if (!k(a) || r.has(a))
    return;
  r.add(a);
  const u = ve(a);
  if (u) {
    for (const d of u.content || [])
      t.push(d);
    return;
  }
  J(
    t,
    h(a.title, a.text),
    o
  ), Dt(a, t, n);
  for (const d of [
    "rich",
    "content",
    "output",
    "result",
    "data",
    "body",
    "value"
  ])
    a[d] !== void 0 && P(
      a[d],
      t,
      r,
      o,
      n,
      i + 1
    );
}
function Dt(e, t, r) {
  const o = [
    { kind: "image", values: [e.image, e.image_url, e.imageUrl, e.images] },
    { kind: "video", values: [e.video, e.video_url, e.videoUrl, e.videos] },
    { kind: "audio", values: [e.audio, e.audio_url, e.audioUrl, e.audios] }
  ];
  for (const n of o)
    for (const i of n.values)
      for (const a of I(i)) {
        const u = `${n.kind}:${a}`;
        r.has(u) || (r.add(u), t.push({
          type: Tt(n.kind),
          attrs: { src: a }
        }));
      }
}
function J(e, t, r) {
  const o = String(t || "").trim();
  !o || we(o) || z(o) || r.has(o) || (r.add(o), e.push({
    type: "paragraph",
    content: [{ type: "text", text: o }]
  }));
}
function I(e) {
  return Array.isArray(e) ? e.flatMap(I) : typeof e == "string" ? we(e.trim()) ? [e.trim()] : [] : k(e) ? [
    e.url,
    e.src,
    e.path,
    e.download_url,
    e.downloadUrl
  ].flatMap(I) : [];
}
function $(e) {
  const t = w(e);
  if (Array.isArray(t)) {
    for (const o of t) {
      const n = $(o);
      if (n)
        return n;
    }
    return null;
  }
  if (!k(t))
    return null;
  const r = _t(
    t.file,
    t.file_url,
    t.fileUrl,
    t.files
  );
  if (r)
    return {
      url: r,
      name: h(t.name, t.filename, t.title) || ye(r),
      description: h(
        t.description,
        t.text,
        t.summary
      )
    };
  for (const o of ["content", "output", "result", "data", "body", "value"])
    if (t[o] !== void 0) {
      const n = $(t[o]);
      if (n)
        return n;
    }
  return null;
}
function Rt(e) {
  return {
    type: "file",
    file_url: e.url,
    name: e.name || ye(e.url),
    description: e.description.trim()
  };
}
function It(e, t) {
  if (e !== "image" && e !== "video" && e !== "audio")
    return;
  const r = I(t);
  if (r.length !== 0)
    return {
      [`${e}s`]: r
    };
}
function B(e) {
  const t = w(e);
  if (typeof t == "string")
    return z(t) ? "" : t;
  if (Array.isArray(t))
    return t.map(B).filter(Boolean).join(`

`);
  if (!k(t))
    return "";
  const r = h(
    t.text,
    t.summary,
    t.description
  );
  if (r)
    return r;
  for (const o of ["content", "output", "result", "data", "body", "value"])
    if (t[o] !== void 0) {
      const n = B(t[o]);
      if (n)
        return n;
    }
  return "";
}
function Nt(e) {
  const t = w(e);
  return typeof t == "string" ? z(t) ? "" : t : k(t) && String(t.format || "").trim().toLowerCase() === "markdown" ? h(t.text, t.markdown) : "";
}
function Mt(e) {
  const t = e.split(/\n{2,}/).map((r) => r.trim());
  return {
    type: "doc",
    content: (t.length ? t : [""]).map((r) => ({
      type: "paragraph",
      content: r ? [{ type: "text", text: r }] : []
    }))
  };
}
function fe(e) {
  if (!e || typeof e != "object")
    return "";
  if (["editorMediaImage", "editorMediaVideo", "editorMediaAudio"].includes(
    String(e.type || "")
  ))
    return String(e.attrs?.src || "").trim();
  for (const t of Array.isArray(e.content) ? e.content : []) {
    const r = fe(t);
    if (r)
      return r;
  }
  return "";
}
function ve(e) {
  const t = w(e);
  if (!k(t))
    return null;
  if (String(t.type || "") === "doc")
    return D(t);
  const r = Object.keys(t).filter((o) => o !== "format");
  return r.length === 1 && r[0] === "rich" ? D(t.rich) : String(t.format || "").trim().toLowerCase() === "rich_json" ? D(t.rich ?? t.content) : null;
}
function xt(e) {
  const t = w(e);
  return k(t) && String(t.format || "").trim().toLowerCase() === "rich_json";
}
function Tt(e) {
  return {
    image: "editorMediaImage",
    video: "editorMediaVideo",
    audio: "editorMediaAudio"
  }[e];
}
function _t(...e) {
  for (const t of e) {
    const r = I(t)[0];
    if (r)
      return r;
  }
  return "";
}
function ge(e, ...t) {
  let r = e;
  for (const o of t) {
    if (!k(r))
      return;
    r = r[o];
  }
  return r;
}
function ye(e) {
  const r = (e.split(/[?#]/)[0] || "").split("/").pop() || "";
  try {
    return decodeURIComponent(r) || "文件";
  } catch {
    return r || "文件";
  }
}
function q(e) {
  const t = String(e || "").replace(/\s+/g, " ").trim();
  return t.length > 120 ? `${t.slice(0, 120)}…` : t || "暂无内容";
}
function we(e) {
  return /^(https?:\/\/|\/|data:)/i.test(e);
}
function z(e) {
  const t = e.trim();
  return t.startsWith("{") && t.endsWith("}") || t.startsWith("[") && t.endsWith("]");
}
function Et(e, t) {
  const r = String(e || "");
  return r.trim() && r.trim() === String(t || "").trim() ? "" : r;
}
function Pt(e) {
  return e?.itemType === "shot" || e?.itemType === "shot_image";
}
function $r(e, t) {
  return Pt(t) ? e?.storyboardPromptOverride || "" : Et(e?.prompt, t?.generatedPrompt);
}
await window.DeverFront?.ensureCompat?.(["@/lib/request"]);
const T = window.DeverFront?.sdk?.getCompatModule("@/lib/request");
if (!T || Object.keys(T).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/lib/request");
const ke = T.joinSiteApi, be = T.request;
async function Br(e) {
  const t = ue(
    await be(ke("project/writing_command"), "post", e, {
      reportError: !1
    }),
    "保存创作内容失败"
  ), r = We(t);
  if (!r) throw new Error("创作响应缺少已保存版本");
  return r;
}
async function Or(e) {
  const t = ue(
    await be(
      ke("project/writing_runs"),
      "get",
      {
        project_id: e.projectId,
        canvas_id: e.canvasId,
        work_asset_id: e.workAssetId,
        before_id: e.beforeId || 0
      },
      { reportError: !1 }
    ),
    "读取创作运行记录失败"
  );
  return {
    items: (Array.isArray(t.items) ? t.items : []).map(
      (r) => ({
        ...r,
        checkpoint: Ke(r.checkpoint)
      })
    ),
    hasMore: !!t.has_more,
    beforeId: Number(t.before_id || 0)
  };
}
function Ur(e) {
  const t = ie(e.result?.asset, e.result?.data?.asset);
  if (!t || Number(t.id || 0) <= 0 || !t.version?.id)
    return null;
  const o = e.previousAssets?.find(
    (a) => a.id === Number(t.id || 0)
  ), n = o ? R(o, e.previousAsset) : e.previousAsset || null, i = R(
    t,
    n
  );
  return n && ce(n, i) ? n : n?.version?.content != null && Number(n.version.id || 0) === Number(i.version?.id || 0) && (!He(i.version?.content) || K(n.version) >= K(i.version)) ? R(n, i) : i.version?.id ? i : null;
}
function jr(e, t) {
  const r = $t(e);
  return t ? {
    ...r,
    asset: t
  } : r;
}
function Vr(e, t = "") {
  return String(e.kind || e.power?.kind || t || "richtext");
}
function R(e, t) {
  const r = G(e), o = t ? G(t) : null, n = [
    ...r.versions || [],
    ...o?.versions || []
  ], i = Bt(
    [Ut(r.version)].filter(
      (a) => !!a
    ),
    n
  );
  return {
    ...o,
    ...r,
    version: r.version || o?.version,
    versions: i.length ? i : void 0
  };
}
function Lr(e, t) {
  if (t.length === 0)
    return e;
  const r = new Map(t.map((n) => [n.id, n])), o = e.map((n) => {
    const i = r.get(n.id);
    return i ? (r.delete(n.id), ce(n, i) ? n : R(i, n)) : n;
  });
  return [
    ...[...r.values()].map(
      (n) => R(n)
    ),
    ...o
  ];
}
function $t(e) {
  if (!e || typeof e != "object" || Array.isArray(e))
    return e;
  const { version: t, ...r } = e;
  return r;
}
function G(e) {
  const t = Q(e.version), r = (e.versions || []).map(Q).filter((o) => !!o);
  return {
    ...e,
    version: t,
    versions: r.length ? r : e.versions
  };
}
function Q(e) {
  if (!e)
    return;
  const t = ze(e.content);
  return t ? {
    ...e,
    content: { rich: t }
  } : e;
}
function Bt(...e) {
  const t = e.flat(), r = [], o = /* @__PURE__ */ new Map();
  for (const i of t) {
    if (!i || Number(i.id || 0) <= 0)
      continue;
    const a = String(i.id), u = o.get(a);
    if (u !== void 0) {
      r[u] = Ot(
        r[u],
        i
      );
      continue;
    }
    o.set(a, r.length), r.push(i);
  }
  let n = !1;
  return r.sort(
    (i, a) => Number(_(a)) - Number(_(i)) || Number(a.version || a.id || 0) - Number(i.version || i.id || 0)
  ).map((i) => _(i) ? n ? jt(i) : (n = !0, i) : i);
}
function Ot(e, t) {
  const r = { ...e };
  for (const [o, n] of Object.entries(t))
    n !== void 0 && n !== "" && (r[o] = n);
  return r;
}
function _(e) {
  return !!(e.is_current || e.current);
}
function Ut(e) {
  return e ? { ...e, current: !0 } : void 0;
}
function jt(e) {
  const { current: t, is_current: r, ...o } = e;
  return o;
}
const Vt = [
  { key: "all", label: "全部" },
  { key: "text", label: "文本" },
  { key: "richtext", label: "富文本" },
  { key: "image", label: "图片" },
  { key: "audio", label: "音频" },
  { key: "video", label: "视频" },
  { key: "storyboard", label: "分镜" },
  { key: "agent", label: "智能体" },
  { key: "flow", label: "流程" }
], Lt = Object.fromEntries(
  Vt.filter((e) => e.key !== "all").map((e) => [e.key, e.label])
);
function qt(e) {
  return Lt[e] || "文本";
}
function qr(e, t = []) {
  const r = new Map(
    t.map((s) => [s.key, s])
  ), o = new Map(e.nodes.map((s) => [s.id, s])), n = new Map(
    e.nodes.filter((s) => s.type === "group").map((s) => [s.id, s])
  ), i = Ft(
    e.assets,
    e.canvasId,
    e.assetCateId
  ), a = e.nodes.filter((s) => Je(s) || Ze(s, "import")).map((s) => {
    const c = r.get(`node:${s.id}`), m = i.get(s.id) || s.asset, g = s.groupId ? n.get(s.groupId) : void 0, b = g?.group?.sourceNodeId ? o.get(g.group.sourceNodeId) : void 0, C = c?.node === s && c?.asset === m, $e = C ? c.output : e.nodeOutput(s);
    return {
      key: `node:${s.id}`,
      role: "material",
      title: s.title || qt(Z(s)),
      sourcePath: b?.title && g?.title ? `${b.title} / ${g.title}` : g?.title,
      nodeType: Z(s),
      status: C ? c.status : Wt(s, m, e.nodeHasResult(s)),
      preview: C ? c.preview : e.nodePreview(s),
      output: $e,
      node: s,
      nodeId: s.id,
      nodeNo: s.nodeNo,
      groupId: s.groupId,
      groupTitle: g?.title,
      asset: m,
      assetId: m?.id,
      versionId: m?.version?.id || m?.version_id
    };
  }).filter((s) => !!(s.assetId && s.versionId)), u = new Set(a.map((s) => s.assetId)), d = new Set(
    e.nodes.flatMap((s) => {
      const c = s.composerDraft?.videoComposition;
      return c ? [
        ...c.clips.flatMap((m) => [
          m.visualVideo?.assetId,
          m.originalAudioSource?.assetId,
          ...m.speechTracks.map((g) => g.audio?.assetId)
        ]),
        ...c.audioTracks.map((m) => m.audio?.assetId)
      ] : [];
    })
  ), p = [...e.assets.filter(
    (s) => (Number(s.canvas_id || 0) === e.canvasId && Number(s.asset_cate_id || 0) === e.assetCateId && String(s.role || "material") === "work" || d.has(s.id) && !u.has(s.id)) && String(s.status || "") !== "archived"
  ).map((s) => {
    const c = r.get(`asset:${s.id}`);
    return {
      key: `asset:${s.id}`,
      role: s.role === "work" ? "work" : "material",
      title: s.name || `作品 ${s.id}`,
      nodeType: he(s.kind),
      status: s.version?.id || s.version_id ? "ready" : "empty",
      preview: c?.asset === s ? c.preview : e.assetPreview(s),
      output: s.version?.content,
      asset: s,
      assetId: s.id,
      versionId: s.version?.id || s.version_id
    };
  }), ...a].filter((s) => !!(s.assetId && s.versionId)).map((s) => {
    const c = r.get(s.key);
    return c && zt(c, s) ? c : s;
  });
  return p.length === t.length && p.every((s, c) => s === t[c]) ? t : p;
}
function Ce(e, t) {
  return e === t || e.text === t.text && e.imageUrl === t.imageUrl && e.videoUrl === t.videoUrl && e.videoPosterUrl === t.videoPosterUrl && e.audioUrl === t.audioUrl && e.fileUrl === t.fileUrl;
}
function zt(e, t) {
  return e.key === t.key && e.role === t.role && e.title === t.title && e.sourcePath === t.sourcePath && e.nodeType === t.nodeType && e.status === t.status && Ce(e.preview, t.preview) && e.output === t.output && e.node === t.node && e.nodeId === t.nodeId && e.nodeNo === t.nodeNo && e.groupId === t.groupId && e.groupTitle === t.groupTitle && e.asset === t.asset && e.assetId === t.assetId && e.versionId === t.versionId;
}
function Z(e) {
  if (e.type === "agent") return "agent";
  if (e.type === "flow") return "flow";
  const t = String(
    e.outputType || e.power?.outputType || e.power?.output?.key || ""
  ).toLowerCase(), r = String(e.power?.output?.viewMode || "").toLowerCase();
  return t === "storyboard" || r === "storyboard" ? "storyboard" : he(e.power?.kind || e.kind);
}
function he(e) {
  switch (String(e || "text").toLowerCase()) {
    case "rich":
    case "richtext":
      return "richtext";
    case "image":
      return "image";
    case "audio":
      return "audio";
    case "video":
      return "video";
    default:
      return "text";
  }
}
function Ft(e, t, r) {
  const o = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (Number(n.canvas_id || 0) !== t || Number(n.asset_cate_id || 0) !== r || String(n.role || "") !== "material" || String(n.status || "") === "archived")
      continue;
    const i = String(
      n.node_key || n.version?.node_key || ""
    ).trim();
    i && !o.has(i) && o.set(i, n);
  }
  return o;
}
function Wt(e, t, r) {
  const o = String(
    e.running?.status || e.resultRef?.status || ""
  ).toLowerCase();
  return o === "running" || o === "waiting" || e.running === !0 ? "running" : o === "error" || o === "failed" || o === "failure" ? "failed" : r || (t?.version?.id || t?.version_id) ? "ready" : "empty";
}
function zr(e, t = []) {
  return {
    current: Ht([
      ...t,
      ...(e?.sources || []).map((r) => ({
        id: r.nodeId,
        title: r.title,
        kind: Se(
          r.preview,
          String(r.kind || r.type || "")
        ),
        source: "current",
        output: r.output,
        preview: r.preview
      }))
    ])
  };
}
const X = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap();
function Fr(e, t = []) {
  const r = new Map(
    t.map((n) => [`${n.source}:${n.id}`, n])
  ), o = e.flatMap((n) => {
    const i = X.get(n);
    if (i) return i;
    const a = {
      id: n.nodeId || String(n.assetId || n.key),
      title: n.title,
      kind: Se(n.preview, n.nodeType),
      role: n.role,
      source: n.nodeId ? "current" : "asset",
      refType: "asset",
      refId: n.assetId,
      versionID: n.versionId,
      output: n.output,
      preview: n.preview,
      asset: n.asset
    }, u = r.get(`${a.source}:${a.id}`), l = (u && ee(u, a) ? Y.get(u) : void 0) || Ge(a).map((p) => {
      const s = r.get(
        `${p.source}:${p.id}`
      );
      return s && ee(s, p) ? s : p;
    });
    return X.set(n, l), Y.set(l[0], l), l;
  });
  return o.length === t.length && o.every((n, i) => n === t[i]) ? t : o;
}
function ee(e, t) {
  return e.id === t.id && e.title === t.title && e.kind === t.kind && e.role === t.role && e.source === t.source && e.refType === t.refType && e.refId === t.refId && e.versionID === t.versionID && e.output === t.output && e.asset === t.asset && Ce(e.preview, t.preview) && Kt(e.contentSelection, t.contentSelection);
}
function Kt(e, t) {
  return e === t || !!(e && t && e.kind === t.kind && e.ids.length === t.ids.length && e.ids.every((r, o) => r === t.ids[o]));
}
function Ht(e) {
  const t = [], r = /* @__PURE__ */ new Set();
  for (const o of e) {
    const n = `${o.source}:${o.id}`;
    r.has(n) || (r.add(n), t.push(o));
  }
  return t;
}
function Se(e, t) {
  const r = String(t || "").trim().toLowerCase();
  return ["image", "video", "audio", "file"].includes(r) ? r : e.imageUrl ? "image" : e.videoUrl ? "video" : e.audioUrl ? "audio" : e.fileUrl ? "file" : e.text ? "text" : r || "file";
}
await window.DeverFront?.ensureCompat?.(["@/lib/request"]);
const O = window.DeverFront?.sdk?.getCompatModule("@/lib/request");
if (!O || Object.keys(O).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/lib/request");
const Jt = O.joinSiteApi;
async function Wr(e) {
  const t = String(e.requestId || "").trim();
  if (!t)
    throw new Error("request_id 不能为空");
  return ot({
    streamApi: Gt(e.projectId),
    requestID: t,
    lastID: e.lastId || "0-0",
    blockMs: 15e3,
    signal: e.signal,
    acceptErrorResult: !0,
    // 画布由页面统一核对状态并恢复 SSE，避免 SDK 隐式切成逐运行轮询。
    recoverOnError: e.recoverOnError ?? !1,
    fallbackToPoll: !1,
    initialState: null,
    reduceFrame: (r, o) => (e.onFrame(o), r)
  });
}
function Gt(e) {
  const t = new URL(Jt("run/stream"), window.location.origin);
  return t.searchParams.set("project_id", String(e || 0)), t.toString();
}
await window.DeverFront?.ensureCompat?.(["@/lib/request", "@/stores/auth-store"]);
const U = window.DeverFront?.sdk?.getCompatModule("@/lib/request");
if (!U || Object.keys(U).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/lib/request");
const Qt = U.joinSiteApi, j = window.DeverFront?.sdk?.getCompatModule("@/stores/auth-store");
if (!j || Object.keys(j).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/stores/auth-store");
const Zt = j.useAuthStore, Xt = dt();
function Kr(e, t) {
  const r = ut(), o = Zt(
    (b) => b.auth?.accessToken || ""
  ), n = JSON.stringify([
    Qt("workspace/canvas_execution"),
    r,
    o
  ]), i = String(t.runError || "").trim(), a = t.id, u = Number(t.resultRef?.execution_id || 0), d = String(t.resultRef?.request_id || "").trim(), l = Number(t.resultRef?.run_id || 0), p = Ae(
    e,
    a,
    u,
    d,
    l
  ), [s, c] = E(i), [m, g] = E(!1);
  return de(() => {
    if (c(i), !i || !p || !Xe(i)) {
      g(!1);
      return;
    }
    let b = !0;
    return g(!0), Yt({
      projectId: e,
      nodeId: a,
      executionId: u,
      requestId: d,
      runId: l,
      requestScopeKey: n,
      fallback: i
    }).then((C) => {
      b && C && c(C);
    }).catch(() => {
    }).finally(() => {
      b && g(!1);
    }), () => {
      b = !1;
    };
  }, [
    u,
    i,
    a,
    e,
    p,
    n,
    d,
    l
  ]), { error: s || i, loading: m };
}
function Yt({
  projectId: e,
  nodeId: t,
  executionId: r,
  requestId: o,
  runId: n,
  requestScopeKey: i,
  fallback: a
}) {
  const u = JSON.stringify([
    i,
    Ae(e, "", r, o, n)
  ]);
  return Xt(
    u,
    () => Qe({
      projectId: e,
      executionId: r,
      requestId: o,
      runId: n
    }).then(rt)
  ).then((l) => {
    const p = [...l.node_results || []].reverse().find((c) => c.node_key === t), s = Ye(p) || et(l);
    return tt(s, a);
  });
}
function Ae(e, t, r, o, n) {
  const i = r ? `execution:${r}` : o ? `request:${o}` : n ? `run:${n}` : "";
  return e > 0 && i ? `${e}:${i}:${t}` : "";
}
function Hr(e) {
  const t = er(e.trim()), r = qe(t), o = De(r), n = t.match(/\bstatus=(\d{3})\b/), a = (o || (n && t.includes("body=") ? `请求失败（HTTP ${n[1]}），请打开详情查看原因` : t) || "节点运行失败").replace(/\s+/g, " ").trim();
  return {
    summary: a.length > 96 ? `${a.slice(0, 95)}…` : a,
    details: t
  };
}
function De(e) {
  return k(e) ? De(e.error) || S(e.message) || S(e.msg) || S(e.detail) || S(e.details) || S(e.error) : "";
}
function er(e) {
  return e.replace(
    /\b((?:authorization|cookie|set-cookie)\s*:\s*)[^\r\n]*/gi,
    "$1REDACTED"
  ).replace(/https?:\/\/[^\s"<>]+/gi, (t) => t.replace(/^(https?:\/\/)[^/]*@/i, "$1REDACTED@").replace(/[?#].*$/, "?REDACTED")).replace(
    /((?:["']?)(?:authorization|cookie|set-cookie|(?:access[_-]?|refresh[_-]?)?token|api[_-]?key|password|passwd|pwd|secret)["']?\s*[:=]\s*)(?:"(?:\\.|[^"\\])*"|'[^']*'|(?:Bearer|Basic)\s+[^\s,;}]+|[^\s,;}]+)/gi,
    '$1"REDACTED"'
  ).replace(/\b(Bearer|Basic)\s+[A-Za-z0-9+/_=.-]+/gi, "$1 REDACTED");
}
const M = /* @__PURE__ */ new Set();
let V = Date.now(), A;
function tr(e) {
  return M.add(e), A == null && typeof window < "u" && (V = Date.now(), A = window.setInterval(() => {
    V = Date.now(), M.forEach((t) => t());
  }, 1e3)), () => {
    M.delete(e), M.size === 0 && A != null && (window.clearInterval(A), A = void 0);
  };
}
function rr() {
  return () => {
  };
}
function te() {
  return V;
}
function nr(e) {
  return st(
    e ? tr : rr,
    te,
    te
  );
}
function Jr({
  runTiming: e,
  runningNode: t,
  showEstimate: r = !0,
  active: o,
  observed: n = !1
}) {
  const i = o ?? ct(t), a = o !== void 0 ? e : i ? { startedAt: t?.startedAt || 0, finishedAt: void 0 } : or(t) || e, u = nr(!!(i && a?.startedAt));
  if (!a?.startedAt || !i && (!a.finishedAt || a.finishedAt < a.startedAt))
    return null;
  const d = Math.max(
    0,
    (i ? u : a.finishedAt || a.startedAt) - a.startedAt
  ), l = nt(
    d,
    i,
    t?.estimatedDurationMs
  ), p = `${n ? "本次查看" : ""}${l.elapsed}`, s = n ? p : r ? l.tooltip : p;
  return /* @__PURE__ */ v(ae, { label: s, side: "top", sideOffset: 6, children: /* @__PURE__ */ x(
    "span",
    {
      className: `ws-node-run-timing${i ? " is-active" : ""}`,
      "aria-label": s,
      children: [
        /* @__PURE__ */ v(pt, { size: 11, "aria-hidden": "true" }),
        /* @__PURE__ */ v("span", { children: p })
      ]
    }
  ) });
}
function or(e) {
  if (!(!e?.startedAt || !e.finishedAt))
    return {
      startedAt: e.startedAt,
      finishedAt: e.finishedAt
    };
}
class Gr extends it {
  state = { failed: !1 };
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : /* @__PURE__ */ v(at, { fallback: /* @__PURE__ */ v(sr, { label: "正在加载节点详情", overlay: !0 }), children: this.props.children });
  }
}
function sr({
  label: e,
  overlay: t = !1,
  compact: r = !1,
  delay: o = 160
}) {
  const [n, i] = E(o <= 0);
  return de(() => {
    if (o <= 0) {
      i(!0);
      return;
    }
    const a = window.setTimeout(() => i(!0), o);
    return () => window.clearTimeout(a);
  }, [o]), n ? /* @__PURE__ */ x(
    "div",
    {
      className: `ws-module-loading ${t ? "is-overlay" : ""} ${r ? "is-compact" : ""}`,
      role: "status",
      "aria-live": "polite",
      children: [
        /* @__PURE__ */ v(le, { size: 20, "aria-hidden": "true" }),
        /* @__PURE__ */ v("span", { children: e })
      ]
    }
  ) : null;
}
const Re = y(() => import("./space-agent-tools-CJXnO231.js")), F = y(() => import("./space-asset-tools-B05Ty_00.js")), ir = f(
  Re,
  (e) => e.AgentInteractionPanel
), Qr = ir.Component, Ie = f(
  y(() => import("./protected-6-nodes-body-work-space-space-add-node-menu-tsx-BzZ1YQjE.js")),
  (e) => e.AddNodeMenu
), Zr = Ie.Component, Xr = Ie.preload, Ne = f(
  F,
  (e) => e.AssetBrowser
), Yr = Ne.Component, en = Ne.preload, Me = f(
  F,
  (e) => e.AssetDetailDialog
), tn = Me.Component, rn = Me.preload, xe = f(
  F,
  (e) => e.AssetPickerDialog
), nn = xe.Component, on = xe.preload, Te = f(
  y(() => import("./space-run-history-BRGTB8iE.js")),
  (e) => e.CanvasRunHistoryDrawer
), sn = Te.Component, an = Te.preload, ar = f(
  y(() => import("./protected-4-nodes-body-work-space-space-canvas-switcher-tsx-rHatzZxh.js")),
  (e) => e.SpaceCanvasManagerDialog
), un = ar.Component, ur = f(
  y(() => import("./protected-2-nodes-body-work-space-space-param-binding-dialog-tsx-DOuzrvY-.js")),
  (e) => e.CanvasParamBindingDialog
), cn = ur.Component, _e = f(
  y(() => import("./space-assistant-CaNWxa3z.js")),
  (e) => e.SpaceAssistant
), dn = _e.Component, ln = _e.preload, cr = f(
  Re,
  (e) => e.CanvasAgentResultContent
), pn = cr.Component, Ee = f(
  y(() => import("./node-detail-dialog-LyTFQJiL.js")),
  (e) => e.NodeDetailDialog
), mn = Ee.Component, fn = Ee.preload, Pe = f(
  y(() => import("./space-node-settings-vBKEkg60.js")),
  (e) => e.CanvasNodeSettings
), vn = Pe.Component, gn = Pe.preload, dr = f(
  y(() => import("./space-storyboard-node-Skx-TL4Z.js")),
  (e) => e.StoryboardNodeContent
), yn = dr.Component, lr = f(
  y(() => import("./space-storyboard-node-Skx-TL4Z.js")),
  (e) => e.StorySettingNodeContent
), wn = lr.Component, pr = f(
  y(() => import("./space-video-compose-view-BTXSpy6w.js")),
  (e) => e.VideoComposeView
), kn = pr.Component, mr = f(
  y(() => import("./writing-preview-BXdW6GQJ.js")),
  (e) => e.WritingPreview
), bn = mr.Component, Cn = f(
  y(() => import("./writing-dialog-oJT8KeXB.js")),
  (e) => e.WritingProductionDialog
).Component;
function hn({
  node: e,
  contentLabel: t,
  titleStatus: r,
  versionSelect: o,
  updatedAt: n,
  status: i,
  readonly: a,
  actions: u,
  downloadUrl: d,
  onRetry: l,
  onClose: p
}) {
  const s = e.type === "power" ? lt(e.power, e.kind, e.outputType) : null, c = s && s.outputName !== t ? `${s.outputName} · ${t}` : s?.outputName || t;
  return /* @__PURE__ */ v(
    Fe,
    {
      icon: /* @__PURE__ */ v(vr, { node: e }),
      title: e.title || "节点详情",
      subtitle: c,
      titleStatus: r,
      versionSelect: o,
      state: a ? /* @__PURE__ */ v("span", { className: "wb-detail-state", children: "只读预览" }) : i === "error" ? /* @__PURE__ */ v(ae, { label: "重试保存", children: /* @__PURE__ */ x(
        "button",
        {
          type: "button",
          className: "wb-detail-state is-error",
          onClick: l,
          children: [
            /* @__PURE__ */ v(mt, { size: 12 }),
            "保存失败"
          ]
        }
      ) }) : /* @__PURE__ */ x("span", { className: `wb-detail-state is-${i}`, children: [
        i === "saving" ? /* @__PURE__ */ v(le, { size: 12, className: "wb-detail-spin" }) : null,
        fr(i)
      ] }),
      updatedAt: n,
      actions: u,
      downloadUrl: d,
      onClose: p
    }
  );
}
function fr(e) {
  return e === "dirty" ? "未保存" : e === "saving" ? "保存中" : "已保存";
}
function vr({ node: e }) {
  if (e.type === "power")
    return /* @__PURE__ */ v(
      Ct,
      {
        power: e.power,
        kind: e.kind,
        outputType: e.outputType,
        size: 16
      }
    );
  const t = gr(e);
  return /* @__PURE__ */ v(t, { size: 16 });
}
function gr(e) {
  return e.type === "agent" ? ft : e.type === "flow" ? vt : e.type === "function" ? gt : e.kind === "image" ? yt : e.kind === "video" ? wt : e.kind === "audio" ? kt : bt;
}
export {
  nn as A,
  sn as B,
  sr as C,
  en as D,
  Yr as E,
  Zr as F,
  cn as G,
  Gr as H,
  mn as I,
  tn as J,
  rn as K,
  fn as L,
  Vr as M,
  hn as N,
  Wr as O,
  Qr as P,
  Xr as Q,
  Ur as R,
  un as S,
  jr as T,
  bn as U,
  kn as V,
  Cn as W,
  wn as X,
  yn as Y,
  pn as Z,
  Jr as a,
  vn as b,
  Hr as c,
  Bt as d,
  _r as e,
  pe as f,
  Er as g,
  $r as h,
  Pt as i,
  Et as j,
  zr as k,
  nr as l,
  R as m,
  Pr as n,
  Or as o,
  gn as p,
  Lr as q,
  Tr as r,
  Br as s,
  qr as t,
  Kr as u,
  Fr as v,
  on as w,
  an as x,
  dn as y,
  ln as z
};
