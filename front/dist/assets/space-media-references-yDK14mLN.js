import { G as me, H as Pe } from "./asset-audio-preview-DmB65uGl.js";
import { l as be } from "./asset-preview-BUYs8nG7.js";
import { i as Se } from "./space-assistant-layout-B9KyeCM0.js";
const le = /* @__PURE__ */ new Set([
  "image",
  "video",
  "audio",
  "file"
]);
function nn(e) {
  return e.type === "file" || e.type === "files";
}
function Me(e) {
  return e.type === "prompt";
}
function rn(e) {
  return ![
    "hidden",
    "description",
    "prompt",
    "file",
    "files"
  ].includes(e.type);
}
function tn(e) {
  const n = Array.from(
    new Set(
      (e.accepted_kinds || e.asset_kinds || []).map(ee).filter((t) => !!t)
    )
  );
  return n.length > 0 ? n : [];
}
function Re(e) {
  return (e.accepted_kinds || []).map(ee).filter(
    (n) => !!n && le.has(n)
  );
}
function E(e) {
  const n = ee(e);
  return n && le.has(n) ? n : void 0;
}
function xe(e) {
  return e.type !== "files" ? 1 : Math.max(0, Number(e.max_files || 0));
}
function ee(e) {
  const n = String(e || "").toLowerCase();
  return n === "rich" ? "richtext" : n === "music" ? "audio" : [
    "collection",
    "text",
    "image",
    "audio",
    "video",
    "richtext",
    "file"
  ].includes(n) ? n : void 0;
}
function Ce(e, n) {
  return !!(e && Se(e.source_rule) && n > 0 && !e.sources.some(
    (t) => t.target_id === n || t.id === n
  ));
}
function on(e, n, t) {
  if (Ce(e, n.selectedTargetId || 0))
    return n.paramValues || {};
  const r = e.params || [];
  return Fe(r, Ue(r, n), t, n.paramValues?.referenceMode);
}
function Fe(e, n, t, r) {
  if (t?.itemType !== "shot") return n;
  const i = e.find((d) => d.key === "referenceMode")?.options || [];
  if (w(i, r)) return n;
  const s = w(i, "references");
  if (s && (t.externalReferenceAssetIds?.length ?? 0) > 0)
    return { ...n, referenceMode: b(s) };
  if (t.shotImageMode !== "first_last" || w(i, "frames")) return n;
  if (s && t.sharedStartShotId)
    return { ...n, referenceMode: b(s) };
  const a = w(i, "transition");
  return a ? { ...n, referenceMode: b(a) } : n;
}
function Oe(e) {
  const n = e.default_value ?? "";
  if (e.type === "switch")
    return Ie(n);
  if (e.type === "multi_option")
    return ne(e, ce(n));
  if (e.type === "files")
    return re(ce(n));
  if (e.type === "option" || e.type === "select") {
    const t = w(e.options || [], n) || e.options?.[0];
    return V(
      e,
      b(t) || n
    );
  }
  return V(e, n);
}
function ge(e) {
  const n = {};
  for (const t of e)
    !t.key || t.type === "description" || t.defer_default || (n[t.key] = Oe(t));
  return n;
}
function sn(e) {
  const n = [], t = /* @__PURE__ */ new Map();
  for (const r of e) {
    if (!r.group) {
      n.push({ key: `param:${r.key}`, param: r });
      continue;
    }
    let i = t.get(r.group.id);
    i || (i = { key: `group:${r.group.id}`, group: r.group, params: [] }, t.set(r.group.id, i), n.push(i)), i.params.push(r);
  }
  return n;
}
function an(e, n, t) {
  const r = ge(e), i = new Map(
    t.map((s) => [s.key, s])
  );
  for (const s of e) {
    const a = i.get(s.key);
    s.key && a && Object.prototype.hasOwnProperty.call(n, s.key) && Ke(s, a, n[s.key]) && (r[s.key] = ne(s, n[s.key]));
  }
  return r;
}
function Ue(e, n) {
  const t = ge(e), r = n.paramValues || {};
  for (const s of e)
    s.key && Object.prototype.hasOwnProperty.call(r, s.key) && (t[s.key] = ne(
      s,
      r[s.key]
    ));
  const i = e.find(Me);
  return i?.key && n.prompt?.trim() && (t[i.key] = n.prompt), $e(e, t, void 0, r);
}
function V(e, n) {
  if (e.value_type !== "number" || n === "")
    return n;
  const t = Number(n);
  return Number.isFinite(t) ? t : n;
}
function $e(e, n, t, r = n) {
  const i = { ...n };
  for (const s of e) {
    const a = s.option_filter_key;
    if (!a) continue;
    const d = e.find((f) => f.key === a);
    if (!d) continue;
    const o = w(s.options || [], n[s.key]);
    if (!Object.prototype.hasOwnProperty.call(r, a) && o?.group) {
      const f = w(d.options || [], o.group);
      f && (i[a] = b(f));
    }
    if ((t === a || !Object.prototype.hasOwnProperty.call(r, s.key)) && o?.group !== String(i[a] || "")) {
      const f = (s.options || []).find((l) => l.group === String(i[a] || ""));
      i[s.key] = f ? b(f) : "";
    }
  }
  return i;
}
function ne(e, n) {
  if (e.type === "option" || e.type === "select") {
    const t = w(e.options || [], n) || w(e.options || [], e.default_value) || e.options?.[0];
    return V(
      e,
      b(t) || n
    );
  }
  return e.type === "multi_option" ? re(n).map((t) => {
    const r = w(e.options || [], t);
    return V(
      e,
      b(r) || t
    );
  }) : V(e, n);
}
function Ke(e, n, t) {
  if (e.type !== n.type || e.value_type !== n.value_type)
    return !1;
  if (e.type === "option" || e.type === "select") {
    const r = e.options || [];
    return r.length === 0 || !!w(r, t);
  }
  if (e.type === "multi_option") {
    const r = e.options || [];
    return r.length === 0 || re(t).every(
      (i) => !!w(r, i)
    );
  }
  return e.value_type === "number" ? t === "" || Number.isFinite(Number(t)) : !0;
}
function b(e) {
  return e ? String(e.native_value || "").trim() || String(e.value || "").trim() || String(e.name || "").trim() || String(e.id || "") : "";
}
function w(e, n) {
  const t = String(n ?? "").trim();
  if (!t)
    return;
  const r = [
    (i) => i.native_value,
    (i) => i.value,
    (i) => i.name,
    (i) => i.id
  ];
  for (const i of r) {
    const s = e.find(
      (a) => String(i(a) ?? "").trim() === t
    );
    if (s)
      return s;
  }
}
function cn(e, n, t = [e]) {
  return n.some(
    (r) => w(t, r) === e
  );
}
function ce(e) {
  if (typeof e != "string")
    return e;
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function re(e) {
  return Array.isArray(e) ? e.map((n) => String(n)).filter(Boolean) : typeof e == "string" ? e ? [e] : [] : e ? [String(e)] : [];
}
function Ie(e) {
  if (typeof e == "boolean")
    return e;
  const n = String(e ?? "").trim().toLowerCase();
  return n === "1" || n === "true" || n === "yes" || n === "on";
}
await window.DeverFront?.ensureCompat?.(["@/components/agent/stream-request-params", "@/components/searchable-option-picker"]);
const J = window.DeverFront?.sdk?.getCompatModule("@/components/agent/stream-request-params");
if (!J || Object.keys(J).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/agent/stream-request-params");
const Q = window.DeverFront?.sdk?.getCompatModule("@/components/searchable-option-picker");
if (!Q || Object.keys(Q).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/searchable-option-picker");
const N = J, te = N.filterActivePowerParams || ((e) => e), un = N.isPowerParamConditionController || (() => !1), fn = N.shouldDisplayPowerParam || (() => !0), dn = Q.SearchableOptionPicker, mn = N.PowerParamOptionDialog, ln = N.normalizeParamPreviewType;
N.PowerParamField;
N.PowerParamPopover;
function z(e, n, t = []) {
  return (e?.parts || []).filter((r) => {
    if (r.type !== "reference") return !1;
    const i = t.find(
      ({ edge: s }) => s.id === r.ref_origin_id
    );
    return (i ? S(i.source) : E(
      D(n, r)?.kind
    )) === "image";
  });
}
function R(e) {
  return `${e.ref_type}:${e.ref_id}:${e.ref_version_id || 0}:${e.ref_origin_id || ""}`;
}
function ue(e, n, t) {
  const r = e.find(_e);
  return `${r ? b(
    w(r.options || [], n[r.key])
  ) : t === "shared_reference" && F(
    oe(te(e, n)),
    "image",
    t
  ).some(C) ? "frames" : "default"}:${t}`;
}
function Ne(e, n, t, r, i) {
  return {
    ...e,
    [n]: {
      version: 1,
      parts: z(t, r, i)
    }
  };
}
function gn({
  content: e,
  items: n,
  connections: t,
  params: r,
  previousParams: i = r,
  previousValues: s,
  nextValues: a,
  previousMode: d,
  nextMode: o,
  selections: f
}) {
  const l = Ne(
    f,
    ue(i, s, d),
    e,
    n,
    t
  ), u = ue(r, a, o), c = new Map(
    z(l[u], n, t).map((_) => [
      R(_),
      _
    ])
  ), m = new Set(
    z(e, n, t)
  ), h = oe(
    te(r, a)
  ), y = F(h, "image", o), v = o === "shared_reference" && y.some(C), g = v && d === "shared_reference" ? ie([...m]).filter(
    ({ media: _ }) => y.some((P) => P.key === _.usage)
  ) : [], k = y.find(
    (_) => I(_.key)
  )?.key;
  return { content: e && {
    ...e,
    parts: e.parts.map((_) => {
      if (_.type !== "reference" || !m.has(_)) return _;
      const P = c.get(R(_));
      if (P)
        return {
          ..._,
          usage: P.usage,
          ref_media_url: P.ref_media_url,
          ref_media_index: P.ref_media_index,
          ref_media_items: P.ref_media_items,
          ref_media_excluded: P.ref_media_excluded
        };
      if (l[u])
        return {
          ..._,
          usage: void 0,
          ref_media_url: void 0,
          ref_media_index: void 0,
          ref_media_items: [],
          ref_media_excluded: !0
        };
      if (v) {
        const O = g.filter((p) => p.part === _).map((p) => p.media);
        if (k && g.length === 0 && m.size === 1 && !_.ref_media_excluded) {
          const p = _.ref_media_items?.length === 1 ? _.ref_media_items[0] : _.ref_media_url || _.ref_media_index ? {
            url: _.ref_media_url || "",
            index: _.ref_media_index || 0
          } : _.ref_media_count === 1 ? { url: "", index: 1 } : void 0;
          p && O.push({ ...p, usage: k });
        }
        return {
          ..._,
          usage: void 0,
          ref_media_url: void 0,
          ref_media_index: void 0,
          ref_media_items: O,
          ref_media_excluded: O.length === 0
        };
      }
      const K = y[0]?.key;
      return {
        ..._,
        usage: K,
        ref_media_excluded: void 0,
        ref_media_items: _.ref_media_items?.map((O) => ({
          ...O,
          usage: void 0
        }))
      };
    })
  }, selections: l };
}
function ie(e) {
  return e.flatMap((n) => n.ref_media_excluded ? [] : (n.ref_media_items?.length ? n.ref_media_items : n.ref_media_url || n.ref_media_index ? [
    {
      url: n.ref_media_url || "",
      index: n.ref_media_index || 0,
      usage: n.usage
    }
  ] : n.ref_media_count === 1 && n.usage ? [{ url: "", index: 1, usage: n.usage }] : []).filter((r) => r.usage && pe(r.usage)).map((r) => ({ part: n, media: r })));
}
function _n(e, n, t) {
  return e.flatMap((r) => {
    const i = t.find(
      ({ edge: o }) => o.id === r.ref_origin_id
    )?.source, s = D(n, r), a = se(
      s?.output ?? i?.asset?.version?.content ?? i?.resultOutput,
      "image"
    ), d = a.length ? a : s?.preview.imageUrl ? [s.preview.imageUrl] : [];
    return d.map((o, f) => ({
      part: r,
      media: { url: o, index: f + 1 },
      label: d.length === 1 ? r.label : `${r.label} · 图 ${f + 1}`
    }));
  });
}
function pn(e, n, t, r) {
  const i = r && R(r.part), s = new Set(n.map(R));
  if (i && !s.has(i))
    throw new Error("引用图片已变化，请重新选择");
  const a = ie(n);
  if (r && a.find(
    (o) => o.media.usage !== t && R(o.part) === i && (o.media.url ? o.media.url === r.media.url : o.media.index === r.media.index)
  ))
    throw new Error("这张图片已用于另一个位置，请先取消原有选择");
  return {
    ...e,
    parts: e.parts.map((o) => {
      if (o.type !== "reference" || !s.has(R(o)))
        return o;
      const f = R(o), l = a.filter(
        (u) => R(u.part) === f && u.media.usage !== t
      ).map((u) => u.media);
      return r && f === i && l.push({ ...r.media, usage: t }), {
        ...o,
        usage: void 0,
        ref_media_url: void 0,
        ref_media_index: void 0,
        ref_media_items: l,
        ref_media_excluded: l.length === 0
      };
    })
  };
}
const Ae = "referencemode", Ee = "references";
function yn({
  node: e,
  content: n,
  items: t,
  connections: r,
  params: i,
  values: s,
  requestedMode: a,
  additionalSources: d = []
}) {
  const o = oe(
    te(i, s)
  ), f = e.outputType || e.power?.outputType;
  return ze({
    targetKind: f && f !== "general" ? void 0 : S(e) || e.power?.kind || e.kind,
    content: n,
    items: t,
    connections: r,
    mediaOptions: o,
    requestedMode: a,
    additionalSources: d
  });
}
function hn(e, n) {
  return e.flatMap(({ edge: t, source: r }) => {
    const i = ve(n, r), s = Number(
      i?.refId || r.asset?.id || r.resultRef?.asset_id || 0
    );
    return s <= 0 ? [] : [
      {
        refType: "asset",
        refId: s,
        versionId: Number(
          i?.versionID || r.asset?.version?.id || r.asset?.version_id || r.resultRef?.version_id || 0
        ),
        label: ke(r, i),
        usage: String(t.mediaUsage || ""),
        trigger: "@",
        origin: "edge",
        originID: t.id,
        contentSelection: i?.contentSelection,
        mediaCount: U(r)
      }
    ];
  });
}
function S(e) {
  if (!e)
    return;
  const n = [e.kind, e.asset?.kind, e.power?.kind], t = [e.asset?.version?.content, e.resultOutput];
  if (me(t)?.frames.some((s) => !!s.image))
    return "image";
  let i = !1;
  for (const s of n) {
    const a = E(s);
    if (a === "file") {
      i = !0;
      continue;
    }
    if (a)
      return a;
  }
  return i && Ve(t) ? "file" : void 0;
}
function De(e) {
  return !!S(e);
}
function Ve(e) {
  return e.some(
    (n) => Y(n, /* @__PURE__ */ new Set(), 0)
  );
}
function Y(e, n, t) {
  if (e == null || t > 10)
    return !1;
  if (typeof e == "string")
    return /^(?:https?:\/\/|\/|data:)/i.test(e.trim());
  if (Array.isArray(e))
    return e.some((i) => Y(i, n, t + 1));
  if (typeof e != "object" || n.has(e))
    return !1;
  n.add(e);
  const r = e;
  return [
    r.file,
    r.files,
    r.file_url,
    r.fileUrl,
    r.url,
    r.src,
    r.download,
    r.download_url,
    r.downloadUrl,
    r.open_url,
    r.path,
    r.output,
    r.result,
    r.data,
    r.content,
    r.body,
    r.value,
    r.json,
    r.media_files,
    r.mediaFiles
  ].some((i) => Y(i, n, t + 1));
}
function kn(e, n, t) {
  return t.some((i) => {
    const s = S(i);
    return s === "video" || s === "audio";
  }) && Be(
    e,
    n,
    Ee
  ) || n;
}
function _e(e) {
  return T(e.key) === Ae;
}
function Be(e, n, t) {
  const r = e.find(_e);
  if (!r?.key)
    return n;
  const i = w(
    r.options || [],
    t
  );
  if (!i)
    return;
  const s = w(
    r.options || [],
    n[r.key]
  );
  return b(s) === b(i) ? n : {
    ...n,
    [r.key]: b(i)
  };
}
function oe(e) {
  const n = e.flatMap((t) => {
    if (t.type !== "file" && t.type !== "files")
      return [];
    const r = String(t.key || "").trim(), i = Re(t);
    return !r || i.length === 0 ? [] : [
      {
        key: r,
        label: String(t.name || r),
        maxFiles: xe(t),
        acceptedKinds: i
      }
    ];
  });
  return B(
    n.map(
      (t) => C(t) ? { ...t, maxFiles: 1 } : t
    )
  );
}
function vn(e) {
  return e.find((n) => I(n.key))?.key || "firstFrame";
}
function ze({
  targetKind: e,
  content: n,
  items: t,
  connections: r,
  mediaOptions: i,
  requestedMode: s,
  additionalSources: a = []
}) {
  const d = Te(
    n,
    t,
    r,
    a
  ), o = d.reduce(
    (p, we) => p + we.amount,
    0
  ), f = d.some((p) => I(p.usage)) && d.some((p) => q(p.usage)), l = E(e) === "video" && i.some((p) => p.acceptedKinds.includes("image")), u = F(
    i,
    "image",
    "per_image"
  ), c = F(
    i,
    "image",
    "shared_reference"
  ), m = u.length > 0, h = c.some(C), y = (!h || d.every((p) => p.amount === 1)) && je(c, o), v = c.length > 0, g = h ? c.filter(C) : [], k = [
    {
      value: "per_image",
      label: "每图一条视频",
      enabled: m,
      reason: m ? void 0 : "当前能力没有可逐张接收图片的参数"
    },
    {
      value: "shared_reference",
      label: h ? g.some((p) => q(p.key)) ? "首尾帧生成" : "首帧生成" : "多图共同参考",
      enabled: v,
      reason: v ? void 0 : h ? "当前能力不能将这些图片作为同一次首尾帧输入" : "当前能力不能在一次请求中接收这些参考图片"
    }
  ];
  if (!l)
    return {
      active: !1,
      imageCount: o,
      structured: d.some((p) => p.structured),
      explicitFramePair: f,
      options: k,
      frameUsages: g,
      error: ""
    };
  const x = d.some((p) => p.structured), _ = f && v ? "shared_reference" : x && m ? "per_image" : v && y ? "shared_reference" : "per_image", P = k.find(
    (p) => p.value === s
  ), K = P?.value || _, O = k.some((p) => p.enabled);
  return {
    active: l,
    imageCount: o,
    structured: x,
    explicitFramePair: f,
    mode: O ? K : void 0,
    defaultMode: _,
    options: k,
    frameUsages: g,
    error: O ? P && !P.enabled ? P.reason || "当前能力不支持该生成方式" : K === "shared_reference" && h && d.some(
      (p) => p.amount > 0 && q(p.usage)
    ) && !d.some(
      (p) => p.amount > 0 && I(p.usage)
    ) ? "选择尾帧时请同时选择首帧" : K === "shared_reference" && h && o > 2 ? "首帧和尾帧各选择1张图片" : K === "shared_reference" && h && o === 0 && d.length > 0 ? "请选择首帧图片" : K === "per_image" && o === 0 && d.length > 0 ? "请选择用于生成视频的图片" : "" : "当前能力无法接收这组图片素材"
  };
}
function Te(e, n, t, r) {
  const i = new Map(
    t.map(
      (o) => [
        M(
          o.edge.id,
          $(o)
        ),
        o
      ]
    )
  ), s = /* @__PURE__ */ new Set(), a = [];
  for (const o of e?.parts || []) {
    if (o.type !== "reference" || !ae(o.ref_type))
      continue;
    const f = o.ref_type === "asset" && o.ref_origin_id ? i.get(
      M(o.ref_origin_id, o.ref_id)
    ) : void 0, l = f ? ve(n, f.source) : D(n, o);
    if ((f ? S(f.source) : E(l?.kind)) !== "image")
      continue;
    f && s.add(
      M(
        f.edge.id,
        $(f)
      )
    );
    const c = f ? U(f.source) : G(l, "image", o.ref_media_count);
    a.push(
      ...Z(
        o,
        c,
        f?.edge.mediaUsage
      ).map((m) => ({
        amount: m.amount,
        usage: m.usage,
        structured: H(f?.source, l)
      }))
    );
  }
  for (const o of t) {
    const f = M(
      o.edge.id,
      $(o)
    );
    s.has(f) || S(o.source) !== "image" || a.push({
      amount: U(o.source),
      usage: String(o.edge.mediaUsage || ""),
      structured: H(o.source)
    });
  }
  const d = new Set(
    t.map((o) => o.source.id)
  );
  for (const o of r)
    d.has(o.id) || S(o) !== "image" || a.push({
      amount: U(o),
      usage: "",
      structured: H(o)
    });
  return a;
}
function H(e, n) {
  return !!(e?.storyboardItem?.itemType === "shot_image" || me([
    e?.asset?.version?.content,
    e?.resultOutput,
    n?.output,
    n?.asset
  ]));
}
function qe(e, n) {
  return e.find((t) => t.key === n);
}
function I(e) {
  const n = T(e);
  return n === "firstframe" || n === "startframe";
}
function q(e) {
  const n = T(e);
  return n === "lastframe" || n === "endframe";
}
function pe(e) {
  const n = T(e);
  return n === "firstframe" || n === "startframe" || n === "lastframe" || n === "endframe";
}
function Le(e) {
  if (!e.acceptedKinds.includes("image"))
    return !1;
  const n = T(e.key);
  return ["images", "reference", "referenceimage", "referenceimages"].includes(
    n
  );
}
function B(e) {
  return e.map((n, t) => ({ option: n, index: t })).sort(
    (n, t) => fe(n.option) - fe(t.option) || n.index - t.index
  ).map(({ option: n }) => n);
}
function fe(e) {
  return Le(e) ? 0 : I(e.key) ? 1 : q(e.key) ? 2 : 3;
}
function C(e) {
  return pe(e.key);
}
function F(e, n, t) {
  const r = e.filter(
    (a) => a.acceptedKinds.includes(n)
  );
  if (n !== "image" || !t)
    return r;
  const i = r.filter((a) => !C(a));
  if (t === "shared_reference")
    return B(i.length > 0 ? i : r);
  const s = r.filter((a) => I(a.key));
  return s.length > 0 ? B(s) : B(i);
}
function wn(e, n) {
  if (!n)
    return e;
  const t = /* @__PURE__ */ new Set();
  for (const r of ["image", "video", "audio", "file"])
    for (const i of F(
      e,
      r,
      n
    ))
      t.add(i);
  return e.filter((r) => t.has(r));
}
function je(e, n) {
  let t = n;
  for (const r of e) {
    const i = A(r);
    if (i <= 0 || (t -= i, t <= 0))
      return !0;
  }
  return !1;
}
function T(e) {
  return String(e || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
}
function Pn(e, n, t, r, i = {}, s = !1, a) {
  const d = new Map(
    (n?.parts || []).flatMap(
      (u) => u.type === "reference" && u.ref_type === "asset" && u.ref_origin === "edge" && u.ref_origin_id ? [
        [
          M(u.ref_origin_id, u.ref_id),
          u
        ]
      ] : []
    )
  ), o = e.flatMap(
    (u) => {
      const c = S(u.source);
      if (!c)
        return [];
      const m = U(u.source), h = d.get(
        M(
          u.edge.id,
          $(u)
        )
      );
      return Z(
        h,
        m,
        He(u, i)
      ).map((y, v) => ({
        referenceKey: `${We(u)}:${v}`,
        label: Ye(u),
        kind: c,
        ...y,
        required: !0
      }));
    }
  );
  for (const [u, c] of (n?.parts || []).entries()) {
    if (c.type !== "reference" || !ae(c.ref_type) || c.ref_origin === "edge")
      continue;
    const m = D(t, c), h = E(m?.kind);
    h && o.push(
      ...Z(
        c,
        G(m, h, c.ref_media_count)
      ).map((y, v) => ({
        referenceKey: `${c.ref_type}:${c.ref_id}:${u}:${v}`,
        label: String(c.label || m?.title || "引用素材"),
        kind: h,
        ...y,
        required: s
      }))
    );
  }
  const f = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (const u of o) {
    if (u.amount === 0) continue;
    const c = `${u.referenceKey}:${u.usage}`;
    if (l.has(c))
      continue;
    l.add(c);
    const m = F(
      r,
      u.kind,
      a
    );
    if (m.length === 0) {
      if (u.required)
        return `当前能力未配置可接收${he(u.kind)}素材的参数`;
      continue;
    }
    const h = qe(m, u.usage);
    if (u.usage && !h)
      return `「${u.label}」的素材用途与当前能力参数不兼容`;
    const y = h || (m.length === 1 ? m[0] : void 0);
    if (!y)
      return `请为「${u.label}」选择素材用途`;
    const v = u.kind === "image" && a === "per_image", g = v ? 1 : u.amount, k = A(y) > 0 ? Math.max(
      A(y) - (f.get(y.key) || 0),
      0
    ) : 0;
    if (!v && !u.mediaSelected && u.mediaCount > 1 && A(y) > 0 && u.mediaCount > k)
      return `「${u.label}」包含 ${u.mediaCount} 项素材，请从引用中选择具体素材`;
    if (!L(y, f, g))
      return `${y.label}参数最多接收 ${A(y)} 个素材`;
    v || j(f, y.key, g);
  }
  return "";
}
function bn(e, n, t, r, i = [], s) {
  const a = t.filter(De), d = a.flatMap((c) => {
    const m = S(c);
    return m ? [m] : [];
  }), o = B(
    n.filter(
      (c) => d.every(
        (m) => F([c], m, s).includes(
          c
        )
      )
    )
  );
  if (d.length === 0 || o.length === 0) {
    const c = d[0];
    return {
      usage: void 0,
      options: [],
      error: d.length > 1 ? "当前能力未配置可同时接收该分组媒体素材的参数" : `当前能力未配置可接收${he(c || "file")}素材的参数`
    };
  }
  if (s === "shared_reference" && d.every((c) => c === "image") && o.some(C))
    return { usage: o[0].key, options: o, error: "" };
  const f = Ge(
    e,
    n,
    r,
    i,
    s
  ), l = s === "per_image" && d.every((c) => c === "image") ? 1 : a.reduce(
    (c, m) => c + U(m),
    0
  ), u = o.filter(
    (c) => L(c, f, l)
  );
  return u.length === 0 ? {
    usage: void 0,
    options: [],
    error: `${o[0].label}参数已达到素材数量上限`
  } : {
    usage: u[0].key,
    options: u,
    error: ""
  };
}
function Sn(e, n, t, r, i, s) {
  if (!n || r.length === 0)
    return { content: n, assignments: {} };
  if (s === "shared_reference" && F(r, "image", s).some(
    C
  )) {
    const c = z(
      e,
      t,
      i
    ), m = new Set(c.map(R)), h = new Set(z(n, t, i)), y = new Set(
      ie(c).map((g) => g.media.usage)
    ), v = n.parts.map((g) => {
      if (g.type !== "reference" || !h.has(g) || m.has(R(g)) || g.ref_media_excluded || g.ref_media_items?.length)
        return g;
      const k = g.usage || r.find((_) => I(_.key))?.key, x = G(
        D(t, g),
        "image",
        g.ref_media_count
      );
      return k && !y.has(k) && (g.ref_media_url || g.ref_media_index || x === 1) ? (y.add(k), { ...g, usage: k }) : {
        ...g,
        usage: void 0,
        ref_media_url: void 0,
        ref_media_index: void 0,
        ref_media_items: [],
        ref_media_excluded: !0
      };
    });
    return { content: { ...n, parts: v }, assignments: {} };
  }
  const a = new Map(
    W(
      e,
      t,
      i,
      s
    ).map((c) => [c.key, c])
  ), o = [...W(
    n,
    t,
    i,
    s
  )].sort((c, m) => {
    const h = de(
      c,
      a.get(c.key)
    ), y = de(
      m,
      a.get(m.key)
    );
    return h - y || c.partIndex - m.partIndex;
  }), f = n.parts.map((c) => ({ ...c })), l = {}, u = /* @__PURE__ */ new Map();
  for (const c of o) {
    if (c.amount === 0) continue;
    const m = a.get(c.key), h = F(
      r,
      c.kind,
      s
    ), y = c.usage && c.usage !== m?.usage ? c.usage : "", g = Je(
      h,
      u,
      c.kind === "image" && s === "per_image" ? 1 : c.amount,
      y,
      m?.usage || c.usage
    )?.key || "";
    g && (c.kind === "image" && s === "per_image" || j(u, g, c.amount));
    const k = f[c.partIndex];
    k?.type === "reference" && (k.usage = g || void 0, k.ref_media_items?.length && (k.ref_media_items = k.ref_media_items.map((x) => ({
      ...x,
      usage: h.some((_) => _.key === x.usage) ? x.usage : g || void 0
    })))), c.connection && g !== String(c.connection.edge.mediaUsage || "") && (l[c.connection.edge.id] = g || void 0);
  }
  return { content: { ...n, parts: f }, assignments: l };
}
function Ge(e, n, t, r = [], i) {
  const s = /* @__PURE__ */ new Map(), a = W(
    t,
    r,
    e,
    i
  ), d = /* @__PURE__ */ new Set();
  for (const o of a) {
    const f = n.find((l) => l.key === o.usage);
    f && !(o.kind === "image" && i === "per_image") && j(s, f.key, o.amount), o.connection && d.add(
      M(
        o.connection.edge.id,
        $(o.connection)
      )
    );
  }
  for (const o of e) {
    const f = M(
      o.edge.id,
      $(o)
    );
    if (d.has(f))
      continue;
    const l = String(o.edge.mediaUsage || ""), u = n.find((c) => c.key === l);
    u && !(S(o.source) === "image" && i === "per_image") && j(
      s,
      u.key,
      U(o.source)
    );
  }
  return s;
}
function He(e, n) {
  return String(
    Object.prototype.hasOwnProperty.call(n, e.edge.id) ? n[e.edge.id] || "" : e.edge.mediaUsage || ""
  );
}
function W(e, n, t, r) {
  if (!e)
    return [];
  const i = new Map(
    t.map((a) => [
      M(
        a.edge.id,
        $(a)
      ),
      a
    ])
  ), s = /* @__PURE__ */ new Map();
  return e.parts.flatMap((a, d) => {
    if (a.type !== "reference" || !ae(a.ref_type))
      return [];
    const o = a.ref_type === "asset" && a.ref_origin_id ? i.get(
      M(a.ref_origin_id, a.ref_id)
    ) : void 0, f = D(n, a), l = o ? S(o.source) : E(f?.kind);
    if (!l)
      return [];
    const u = o ? `edge:${M(
      o.edge.id,
      $(o)
    )}` : `${a.ref_type}:${a.ref_id}:${a.ref_version_id || 0}`, c = s.get(u) || 0;
    return s.set(u, c + 1), [
      {
        key: o ? u : `${u}:${c}`,
        partIndex: d,
        kind: l,
        amount: a.ref_media_excluded ? 0 : l === "image" && r === "per_image" ? 1 : o ? X(
          a,
          U(o.source)
        ) : X(
          a,
          G(
            f,
            l,
            a.ref_media_count
          )
        ),
        usage: String(a.usage || ""),
        connection: o
      }
    ];
  });
}
function de(e, n) {
  return e.usage && e.usage !== n?.usage ? 0 : n ? 1 : 2;
}
function Je(e, n, t, ...r) {
  for (const i of r) {
    const s = e.find((a) => a.key === i);
    if (s && L(s, n, t))
      return s;
  }
  return e.find(
    (i) => L(i, n, t)
  );
}
function A(e) {
  return C(e) ? 1 : e.maxFiles;
}
function L(e, n, t = 1) {
  const r = A(e);
  return r <= 0 || (n.get(e.key) || 0) + t <= r;
}
function j(e, n, t = 1) {
  e.set(n, (e.get(n) || 0) + t);
}
function se(e, n) {
  return Qe(e, n).map((t) => t.url);
}
function Qe(e, n) {
  if (n === "image") {
    const t = Pe(e);
    if (t.length > 0)
      return t.map((r) => ({ url: r, thumbnail: r }));
  }
  return be(e, n);
}
function U(e) {
  const n = S(e);
  return !e || !n || n === "file" ? 1 : Math.max(
    1,
    se(
      [e.asset?.version?.content, e.resultOutput],
      n
    ).length
  );
}
function G(e, n, t = 0) {
  return !e || n === "file" ? Math.max(1, t) : Math.max(
    1,
    t,
    se(e.output, n).length
  );
}
function ye(e) {
  return !!((e?.ref_media_items?.length || 0) > 0 || String(e?.ref_media_url || "").trim() || Number(e?.ref_media_index || 0) > 0);
}
function X(e, n) {
  return e?.ref_media_excluded ? 0 : (e?.ref_media_items?.length || 0) > 0 ? e?.ref_media_items?.length || 0 : ye(e) ? 1 : Math.max(1, n);
}
function Z(e, n, t = "") {
  const r = String(e?.usage || t || "");
  return e?.ref_media_excluded ? [{ amount: 0, mediaCount: n, mediaSelected: !0, usage: r }] : e?.ref_media_items?.length ? e.ref_media_items.map((i) => ({
    amount: 1,
    mediaCount: n,
    mediaSelected: !0,
    usage: i.usage || r
  })) : [
    {
      amount: X(e, n),
      mediaCount: n,
      mediaSelected: ye(e),
      usage: r
    }
  ];
}
function M(e, n) {
  return `${String(e || "")}:${Number(n || 0)}`;
}
function ae(e) {
  return e === "asset" || e === "material";
}
function D(e, n) {
  return e.find(
    (t) => (t.refType || "asset") === n.ref_type && Number(t.refId || 0) === Number(n.ref_id || 0) && (!n.ref_version_id || Number(t.versionID || 0) === Number(n.ref_version_id))
  );
}
function $(e) {
  return Number(
    e.source.asset?.id || e.source.resultRef?.asset_id || 0
  );
}
function he(e) {
  switch (e) {
    case "image":
      return "图片";
    case "video":
      return "视频";
    case "audio":
      return "音频";
    default:
      return "文件";
  }
}
function Ye(e) {
  return ke(e.source);
}
function ke(e, n) {
  for (const t of [e.asset?.name, n?.title, e.title]) {
    const r = String(t || "").trim();
    if (r)
      return r;
  }
  return "媒体素材";
}
function We(e) {
  const n = Number(
    e.source.asset?.id || e.source.resultRef?.asset_id || 0
  );
  return n > 0 ? `asset:${n}` : `node:${e.source.id}`;
}
function ve(e, n) {
  const t = Number(n.asset?.id || n.resultRef?.asset_id || 0), r = Number(
    n.asset?.version?.id || n.asset?.version_id || n.resultRef?.version_id || 0
  );
  return e.find(
    (i) => (i.refType || "asset") === "asset" && Number(i.refId || 0) === t && (!r || Number(i.versionID || 0) === r)
  ) || e.find((i) => i.id === n.id);
}
export {
  kn as A,
  yn as B,
  te as C,
  oe as D,
  wn as E,
  fn as F,
  Pn as G,
  Ne as H,
  ue as I,
  vn as J,
  gn as K,
  $e as L,
  an as M,
  Fe as N,
  De as O,
  mn as P,
  Ue as Q,
  bn as R,
  dn as S,
  ge as T,
  S as a,
  ve as b,
  se as c,
  Qe as d,
  tn as e,
  rn as f,
  un as g,
  sn as h,
  nn as i,
  _e as j,
  hn as k,
  z as l,
  ie as m,
  _n as n,
  X as o,
  ln as p,
  ne as q,
  Sn as r,
  pn as s,
  Ie as t,
  w as u,
  b as v,
  cn as w,
  Me as x,
  on as y,
  Ce as z
};
