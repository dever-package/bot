import { aO as ie, y as Oe, M as Te, aP as Ke } from "./space-api-DHGfPl6C.js";
import { ae as he, bj as De, bk as Ee } from "./asset-preview-5jV7YERl.js";
import { o as Ne } from "./react-Dn6t2o0C.js";
function oe(e, n) {
  const t = String(e || ""), r = Ve(n);
  if (!t || r.length === 0)
    return {
      version: 1,
      parts: t ? [{ type: "text", text: t }] : []
    };
  const i = [];
  let o = 0;
  for (; o < t.length; ) {
    const s = Le(t, o, r);
    if (!s) {
      L(i, t.slice(o));
      break;
    }
    s.index > o && L(i, t.slice(o, s.index)), i.push({
      type: "reference",
      ref_type: s.target.refType,
      ref_id: s.target.refId,
      label: K(s.target.label),
      usage: s.target.usage,
      purpose: s.target.purpose,
      ref_trigger: s.target.trigger || "@",
      ref_version_id: s.target.versionId,
      ref_origin: s.target.origin,
      ref_origin_id: s.target.originID,
      ref_media_url: s.target.mediaURL,
      ref_media_index: s.target.mediaIndex,
      ref_media_count: s.target.mediaCount,
      ref_media_items: s.target.mediaItems,
      ref_media_excluded: s.target.mediaExcluded,
      ref_content_selection: s.target.contentSelection
    }), o = s.index + s.target.mention.length;
  }
  return { version: 1, parts: i };
}
function wn(e, n) {
  return oe(
    e,
    ze(n)
  );
}
function xn(e, n) {
  const t = be(
    n,
    G
  ), r = oe(e, t), i = new Set(
    ve(r).map(
      G
    )
  ), o = t.filter(
    (u) => !i.has(G(u))
  );
  if (!o.length)
    return r;
  const s = [];
  for (let u = 0; u < o.length; u += 1)
    xe(
      s,
      o[u],
      u === o.length - 1 ? r.parts[0] : void 0
    );
  return { version: 1, parts: [...s, ...r.parts] };
}
function Ae(e) {
  return !!e?.parts.some((n) => n.type === "reference");
}
function Sn(e, n, t) {
  if (!n || !e.includes("@") && !e.includes("#"))
    return n;
  const r = oe(e, [
    ...ve(n),
    ...t
  ]);
  return Ae(r) ? r : n;
}
function ve(e) {
  return e ? e.parts.filter((n) => n.type === "reference").map(
    (n) => ({
      refType: n.ref_type,
      refId: n.ref_id,
      label: K(n.label),
      usage: n.usage,
      purpose: n.purpose,
      trigger: n.ref_trigger === "#" ? "#" : "@",
      versionId: n.ref_version_id,
      origin: n.ref_origin,
      originID: n.ref_origin_id,
      mediaURL: n.ref_media_url,
      mediaIndex: n.ref_media_index,
      mediaCount: n.ref_media_count,
      mediaItems: n.ref_media_items,
      mediaExcluded: n.ref_media_excluded,
      contentSelection: n.ref_content_selection
    })
  ) : [];
}
function Be(e) {
  return e ? e.parts.map(
    (n) => n.type === "text" ? n.text : `${n.ref_trigger === "#" ? "#" : "@"}${K(n.label)}`
  ).join("") : "";
}
function Pn(e, n, t) {
  const r = be(
    t.filter(
      (c) => c.origin === "edge" && !!c.originID
    ),
    j
  ), i = new Map(
    r.map((c) => [
      j(c),
      c
    ])
  ), o = n?.version === 1 ? n.parts : e ? [{ type: "text", text: e }] : [], s = [], u = /* @__PURE__ */ new Set();
  let a = !1;
  for (const c of o) {
    if (c.type === "reference" && c.ref_origin === "edge" && c.ref_origin_id) {
      const f = j({
        refId: c.ref_id,
        originID: c.ref_origin_id
      }), m = i.get(f);
      if (!m) {
        a = !0;
        continue;
      }
      we(s, {
        ...m,
        usage: c.usage,
        purpose: c.purpose,
        mediaURL: c.ref_media_url,
        mediaIndex: c.ref_media_index,
        mediaCount: c.ref_media_count,
        mediaItems: c.ref_media_items,
        mediaExcluded: c.ref_media_excluded,
        contentSelection: c.ref_content_selection,
        ...c.ref_content_selection ? { versionId: c.ref_version_id, label: c.label } : {}
      }), u.add(f), a = !1;
      continue;
    }
    if (c.type === "text") {
      let f = c.text;
      if (a && /^\s/.test(f)) {
        const m = s[s.length - 1];
        (!m || m.type === "text" && /\s$/.test(m.text)) && (f = f.slice(1));
      }
      L(s, f), a = !1;
      continue;
    }
    s.push({ ...c }), a = !1;
  }
  const d = r.filter(
    (c) => !u.has(j(c))
  );
  if (d.length > 0) {
    const c = s[s.length - 1];
    c && (c.type !== "text" || !/\s$/.test(c.text)) && L(s, " ");
    for (const f of d)
      xe(s, f);
  }
  const l = { version: 1, parts: s };
  return {
    value: Be(l),
    content: l
  };
}
function K(e) {
  return e.trim().replace(/^[@#]+/, "").trim();
}
function Ve(e) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e) {
    if (t.refId <= 0)
      continue;
    const r = t.trigger || "@", i = K(t.label);
    if (!i)
      continue;
    const o = `${r}${i}`;
    n.has(o) || n.set(o, { ...t, mention: o });
  }
  return [...n.values()].sort(
    (t, r) => r.mention.length - t.mention.length
  );
}
function Le(e, n, t) {
  let r;
  for (const i of t) {
    const o = e.indexOf(i.mention, n);
    o < 0 || (!r || o < r.index || o === r.index && i.mention.length > r.target.mention.length) && (r = { index: o, target: i });
  }
  return r;
}
function L(e, n) {
  if (!n)
    return;
  const t = e[e.length - 1];
  if (t?.type === "text") {
    t.text += n;
    return;
  }
  e.push({ type: "text", text: n });
}
function be(e, n = ke) {
  const t = [], r = /* @__PURE__ */ new Set();
  for (const i of e) {
    if (i.refId <= 0 || !K(i.label))
      continue;
    const o = n(i);
    r.has(o) || (r.add(o), t.push(i));
  }
  return t;
}
function ze(e) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e) {
    const r = K(t.label);
    if (t.refId <= 0 || !r)
      continue;
    const i = `${t.trigger || "@"}${r}`, o = G(t), s = n.get(i);
    if (!s) {
      n.set(i, {
        target: t,
        targetKey: o,
        ambiguous: !1
      });
      continue;
    }
    s.targetKey !== o && (s.ambiguous = !0);
  }
  return [...n.values()].filter((t) => !t.ambiguous).map((t) => t.target);
}
function G(e) {
  return `${ke(e)}:${e.usage || ""}:${e.purpose || ""}`;
}
function ke(e) {
  const n = e.originID ? `${e.refType}:${e.refId}:${e.origin || ""}:${e.originID}` : `${e.refType}:${e.refId}`;
  return e.contentSelection ? `${n}:${e.versionId || 0}:${ie(e.contentSelection)}` : n;
}
function j(e) {
  return `${String(e.originID || "")}:${Number(e.refId || 0)}`;
}
function we(e, n) {
  e.push({
    type: "reference",
    ref_type: n.refType,
    ref_id: n.refId,
    label: K(n.label),
    usage: n.usage,
    purpose: n.purpose,
    ref_trigger: n.trigger || "@",
    ref_version_id: n.versionId,
    ref_origin: n.origin,
    ref_origin_id: n.originID,
    ref_media_url: n.mediaURL,
    ref_media_index: n.mediaIndex,
    ref_media_count: n.mediaCount,
    ref_media_items: n.mediaItems,
    ref_media_excluded: n.mediaExcluded,
    ref_content_selection: n.contentSelection
  });
}
function xe(e, n, t) {
  we(e, n), qe(e, t);
}
function qe(e, n) {
  n?.type === "text" && /^\s/.test(n.text) || L(e, " ");
}
const Se = /* @__PURE__ */ new Set([
  "image",
  "video",
  "audio",
  "file"
]);
function Rn(e) {
  return e.type === "file" || e.type === "files";
}
function je(e) {
  return e.type === "prompt";
}
function Mn(e) {
  return ![
    "hidden",
    "description",
    "prompt",
    "file",
    "files"
  ].includes(e.type);
}
function $n(e) {
  const n = Array.from(
    new Set(
      (e.accepted_kinds || e.asset_kinds || []).map(se).filter((t) => !!t)
    )
  );
  return n.length > 0 ? n : [];
}
function Ge(e) {
  return (e.accepted_kinds || []).map(se).filter(
    (n) => !!n && Se.has(n)
  );
}
function N(e) {
  const n = se(e);
  return n && Se.has(n) ? n : void 0;
}
function We(e) {
  return e.type !== "files" ? 1 : Math.max(0, Number(e.max_files || 0));
}
function se(e) {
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
function He(e, n) {
  return !!(e && Ne(e.source_rule) && n > 0 && !e.sources.some(
    (t) => t.target_id === n || t.id === n
  ));
}
function Cn(e, n, t) {
  if (He(e, n.selectedTargetId || 0))
    return n.paramValues || {};
  const r = e.params || [];
  return Je(r, Qe(r, n), t, n.paramValues?.referenceMode);
}
function Je(e, n, t, r) {
  if (t?.itemType !== "shot") return n;
  const i = e.find((u) => u.key === "referenceMode")?.options || [];
  if (k(i, r)) return n;
  const o = k(i, "references");
  if (o && (t.externalReferenceAssetIds?.length ?? 0) > 0)
    return { ...n, referenceMode: x(o) };
  if (t.shotImageMode !== "first_last" || k(i, "frames")) return n;
  if (o && t.sharedStartShotId)
    return { ...n, referenceMode: x(o) };
  const s = k(i, "transition");
  return s ? { ...n, referenceMode: x(s) } : n;
}
function Ye(e) {
  const n = e.default_value ?? "";
  if (e.type === "switch")
    return en(n);
  if (e.type === "multi_option")
    return ae(e, ge(n));
  if (e.type === "files")
    return ce(ge(n));
  if (e.type === "option" || e.type === "select") {
    const t = k(e.options || [], n) || e.options?.[0];
    return B(
      e,
      x(t) || n
    );
  }
  return B(e, n);
}
function Pe(e) {
  const n = {};
  for (const t of e)
    !t.key || t.type === "description" || t.defer_default || (n[t.key] = Ye(t));
  return n;
}
function In(e) {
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
function Un(e, n, t) {
  const r = Pe(e), i = new Map(
    t.map((o) => [o.key, o])
  );
  for (const o of e) {
    const s = i.get(o.key);
    o.key && s && Object.prototype.hasOwnProperty.call(n, o.key) && Ze(o, s, n[o.key]) && (r[o.key] = ae(o, n[o.key]));
  }
  return r;
}
function Qe(e, n) {
  const t = Pe(e), r = n.paramValues || {};
  for (const o of e)
    o.key && Object.prototype.hasOwnProperty.call(r, o.key) && (t[o.key] = ae(
      o,
      r[o.key]
    ));
  const i = e.find(je);
  return i?.key && n.prompt?.trim() && (t[i.key] = n.prompt), Xe(e, t, void 0, r);
}
function B(e, n) {
  if (e.value_type !== "number" || n === "")
    return n;
  const t = Number(n);
  return Number.isFinite(t) ? t : n;
}
function Xe(e, n, t, r = n) {
  const i = { ...n };
  for (const o of e) {
    const s = o.option_filter_key;
    if (!s) continue;
    const u = e.find((d) => d.key === s);
    if (!u) continue;
    const a = k(o.options || [], n[o.key]);
    if (!Object.prototype.hasOwnProperty.call(r, s) && a?.group) {
      const d = k(u.options || [], a.group);
      d && (i[s] = x(d));
    }
    if ((t === s || !Object.prototype.hasOwnProperty.call(r, o.key)) && a?.group !== String(i[s] || "")) {
      const d = (o.options || []).find((l) => l.group === String(i[s] || ""));
      i[o.key] = d ? x(d) : "";
    }
  }
  return i;
}
function ae(e, n) {
  if (e.type === "option" || e.type === "select") {
    const t = k(e.options || [], n) || k(e.options || [], e.default_value) || e.options?.[0];
    return B(
      e,
      x(t) || n
    );
  }
  return e.type === "multi_option" ? ce(n).map((t) => {
    const r = k(e.options || [], t);
    return B(
      e,
      x(r) || t
    );
  }) : B(e, n);
}
function Ze(e, n, t) {
  if (e.type !== n.type || e.value_type !== n.value_type)
    return !1;
  if (e.type === "option" || e.type === "select") {
    const r = e.options || [];
    return r.length === 0 || !!k(r, t);
  }
  if (e.type === "multi_option") {
    const r = e.options || [];
    return r.length === 0 || ce(t).every(
      (i) => !!k(r, i)
    );
  }
  return e.value_type === "number" ? t === "" || Number.isFinite(Number(t)) : !0;
}
function x(e) {
  return e ? String(e.native_value || "").trim() || String(e.value || "").trim() || String(e.name || "").trim() || String(e.id || "") : "";
}
function k(e, n) {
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
    const o = e.find(
      (s) => String(i(s) ?? "").trim() === t
    );
    if (o)
      return o;
  }
}
function Fn(e, n, t = [e]) {
  return n.some(
    (r) => k(t, r) === e
  );
}
function ge(e) {
  if (typeof e != "string")
    return e;
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function ce(e) {
  return Array.isArray(e) ? e.map((n) => String(n)).filter(Boolean) : typeof e == "string" ? e ? [e] : [] : e ? [String(e)] : [];
}
function en(e) {
  if (typeof e == "boolean")
    return e;
  const n = String(e ?? "").trim().toLowerCase();
  return n === "1" || n === "true" || n === "yes" || n === "on";
}
await window.DeverFront?.ensureCompat?.(["@/components/agent/stream-request-params", "@/components/searchable-option-picker"]);
const X = window.DeverFront?.sdk?.getCompatModule("@/components/agent/stream-request-params");
if (!X || Object.keys(X).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/agent/stream-request-params");
const Z = window.DeverFront?.sdk?.getCompatModule("@/components/searchable-option-picker");
if (!Z || Object.keys(Z).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/searchable-option-picker");
const D = X, fe = D.filterActivePowerParams || ((e) => e), On = D.isPowerParamConditionController || (() => !1), Tn = D.shouldDisplayPowerParam || (() => !0), Kn = Z.SearchableOptionPicker, Dn = D.PowerParamOptionDialog, En = D.normalizeParamPreviewType;
D.PowerParamField;
D.PowerParamPopover;
function z(e, n, t = []) {
  return (e?.parts || []).filter((r) => {
    if (r.type !== "reference") return !1;
    const i = t.find(
      ({ edge: o }) => o.id === r.ref_origin_id
    );
    return (i ? S(i.source) : N(
      A(n, r)?.kind
    )) === "image";
  });
}
function R(e) {
  return `${e.ref_type}:${e.ref_id}:${e.ref_version_id || 0}:${e.ref_origin_id || ""}`;
}
function _e(e, n, t) {
  const r = e.find(Re);
  return `${r ? x(
    k(r.options || [], n[r.key])
  ) : t === "shared_reference" && C(
    de(fe(e, n)),
    "image",
    t
  ).some($) ? "frames" : "default"}:${t}`;
}
function nn(e, n, t, r, i) {
  return {
    ...e,
    [n]: {
      version: 1,
      parts: z(t, r, i)
    }
  };
}
function Nn({
  content: e,
  items: n,
  connections: t,
  params: r,
  previousParams: i = r,
  previousValues: o,
  nextValues: s,
  previousMode: u,
  nextMode: a,
  selections: d
}) {
  const l = nn(
    d,
    _e(i, o, u),
    e,
    n,
    t
  ), c = _e(r, s, a), f = new Map(
    z(l[c], n, t).map((_) => [
      R(_),
      _
    ])
  ), m = new Set(
    z(e, n, t)
  ), h = de(
    fe(r, s)
  ), y = C(h, "image", a), b = a === "shared_reference" && y.some($), g = b && u === "shared_reference" ? ue([...m]).filter(
    ({ media: _ }) => y.some((w) => w.key === _.usage)
  ) : [], v = y.find(
    (_) => T(_.key)
  )?.key;
  return { content: e && {
    ...e,
    parts: e.parts.map((_) => {
      if (_.type !== "reference" || !m.has(_)) return _;
      const w = f.get(R(_));
      if (w)
        return {
          ..._,
          usage: w.usage,
          ref_media_url: w.ref_media_url,
          ref_media_index: w.ref_media_index,
          ref_media_items: w.ref_media_items,
          ref_media_excluded: w.ref_media_excluded
        };
      if (l[c])
        return {
          ..._,
          usage: void 0,
          ref_media_url: void 0,
          ref_media_index: void 0,
          ref_media_items: [],
          ref_media_excluded: !0
        };
      if (b) {
        const I = g.filter((p) => p.part === _).map((p) => p.media);
        if (v && g.length === 0 && m.size === 1 && !_.ref_media_excluded) {
          const p = _.ref_media_items?.length === 1 ? _.ref_media_items[0] : _.ref_media_url || _.ref_media_index ? {
            url: _.ref_media_url || "",
            index: _.ref_media_index || 0
          } : _.ref_media_count === 1 ? { url: "", index: 1 } : void 0;
          p && I.push({ ...p, usage: v });
        }
        return {
          ..._,
          usage: void 0,
          ref_media_url: void 0,
          ref_media_index: void 0,
          ref_media_items: I,
          ref_media_excluded: I.length === 0
        };
      }
      const O = y[0]?.key;
      return {
        ..._,
        usage: O,
        ref_media_excluded: void 0,
        ref_media_items: _.ref_media_items?.map((I) => ({
          ...I,
          usage: void 0
        }))
      };
    })
  }, selections: l };
}
function ue(e) {
  return e.flatMap((n) => n.ref_media_excluded ? [] : (n.ref_media_items?.length ? n.ref_media_items : n.ref_media_url || n.ref_media_index ? [
    {
      url: n.ref_media_url || "",
      index: n.ref_media_index || 0,
      usage: n.usage
    }
  ] : n.ref_media_count === 1 && n.usage ? [{ url: "", index: 1, usage: n.usage }] : []).filter((r) => r.usage && Me(r.usage)).map((r) => ({ part: n, media: r })));
}
function An(e, n, t) {
  return e.flatMap((r) => {
    const i = t.find(
      ({ edge: a }) => a.id === r.ref_origin_id
    )?.source, o = A(n, r), s = me(
      o?.output ?? i?.asset?.version?.content ?? i?.resultOutput,
      "image"
    ), u = s.length ? s : o?.preview.imageUrl ? [o.preview.imageUrl] : [];
    return u.map((a, d) => ({
      part: r,
      media: { url: a, index: d + 1 },
      label: u.length === 1 ? r.label : `${r.label} · 图 ${d + 1}`
    }));
  });
}
function Bn(e, n, t, r) {
  const i = r && R(r.part), o = new Set(n.map(R));
  if (i && !o.has(i))
    throw new Error("引用图片已变化，请重新选择");
  const s = ue(n);
  if (r && s.find(
    (a) => a.media.usage !== t && R(a.part) === i && (a.media.url ? a.media.url === r.media.url : a.media.index === r.media.index)
  ))
    throw new Error("这张图片已用于另一个位置，请先取消原有选择");
  return {
    ...e,
    parts: e.parts.map((a) => {
      if (a.type !== "reference" || !o.has(R(a)))
        return a;
      const d = R(a), l = s.filter(
        (c) => R(c.part) === d && c.media.usage !== t
      ).map((c) => c.media);
      return r && d === i && l.push({ ...r.media, usage: t }), {
        ...a,
        usage: void 0,
        ref_media_url: void 0,
        ref_media_index: void 0,
        ref_media_items: l,
        ref_media_excluded: l.length === 0
      };
    })
  };
}
const rn = "referencemode", tn = "references";
function Vn({
  node: e,
  content: n,
  items: t,
  connections: r,
  params: i,
  values: o,
  requestedMode: s,
  additionalSources: u = []
}) {
  const a = de(
    fe(i, o)
  ), d = e.outputType || e.power?.outputType;
  return cn({
    targetKind: d && d !== "general" ? void 0 : S(e) || e.power?.kind || e.kind,
    content: n,
    items: t,
    connections: r,
    mediaOptions: a,
    requestedMode: s,
    additionalSources: u
  });
}
function Ln(e, n) {
  return e.flatMap(({ edge: t, source: r }) => {
    const i = Ue(n, r), o = Number(
      i?.refId || r.asset?.id || r.resultRef?.asset_id || 0
    );
    return o <= 0 ? [] : [
      {
        refType: "asset",
        refId: o,
        versionId: Number(
          i?.versionID || r.asset?.version?.id || r.asset?.version_id || r.resultRef?.version_id || 0
        ),
        label: Ie(r, i),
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
  if (he(t)?.frames.some((o) => !!o.image))
    return "image";
  let i = !1;
  for (const o of n) {
    const s = N(o);
    if (s === "file") {
      i = !0;
      continue;
    }
    if (s)
      return s;
  }
  return i && sn(t) ? "file" : void 0;
}
function on(e) {
  return !!S(e);
}
function sn(e) {
  return e.some(
    (n) => ee(n, /* @__PURE__ */ new Set(), 0)
  );
}
function ee(e, n, t) {
  if (e == null || t > 10)
    return !1;
  if (typeof e == "string")
    return /^(?:https?:\/\/|\/|data:)/i.test(e.trim());
  if (Array.isArray(e))
    return e.some((i) => ee(i, n, t + 1));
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
  ].some((i) => ee(i, n, t + 1));
}
function zn(e, n, t) {
  return t.some((i) => {
    const o = S(i);
    return o === "video" || o === "audio";
  }) && an(
    e,
    n,
    tn
  ) || n;
}
function Re(e) {
  return q(e.key) === rn;
}
function an(e, n, t) {
  const r = e.find(Re);
  if (!r?.key)
    return n;
  const i = k(
    r.options || [],
    t
  );
  if (!i)
    return;
  const o = k(
    r.options || [],
    n[r.key]
  );
  return x(o) === x(i) ? n : {
    ...n,
    [r.key]: x(i)
  };
}
function de(e) {
  const n = e.flatMap((t) => {
    if (t.type !== "file" && t.type !== "files")
      return [];
    const r = String(t.key || "").trim(), i = Ge(t);
    return !r || i.length === 0 ? [] : [
      {
        key: r,
        label: String(t.name || r),
        maxFiles: We(t),
        acceptedKinds: i
      }
    ];
  });
  return V(
    n.map(
      (t) => $(t) ? { ...t, maxFiles: 1 } : t
    )
  );
}
function qn(e) {
  return e.find((n) => T(n.key))?.key || "firstFrame";
}
function cn({
  targetKind: e,
  content: n,
  items: t,
  connections: r,
  mediaOptions: i,
  requestedMode: o,
  additionalSources: s = []
}) {
  const u = fn(
    n,
    t,
    r,
    s
  ), a = u.reduce(
    (p, Fe) => p + Fe.amount,
    0
  ), d = u.some((p) => T(p.usage)) && u.some((p) => W(p.usage)), l = N(e) === "video" && i.some((p) => p.acceptedKinds.includes("image")), c = C(
    i,
    "image",
    "per_image"
  ), f = C(
    i,
    "image",
    "shared_reference"
  ), m = c.length > 0, h = f.some($), y = (!h || u.every((p) => p.amount === 1)) && mn(f, a), b = f.length > 0, g = h ? f.filter($) : [], v = [
    {
      value: "per_image",
      label: "每图一条视频",
      enabled: m,
      reason: m ? void 0 : "当前能力没有可逐张接收图片的参数"
    },
    {
      value: "shared_reference",
      label: h ? g.some((p) => W(p.key)) ? "首尾帧生成" : "首帧生成" : "多图共同参考",
      enabled: b,
      reason: b ? void 0 : h ? "当前能力不能将这些图片作为同一次首尾帧输入" : "当前能力不能在一次请求中接收这些参考图片"
    }
  ];
  if (!l)
    return {
      active: !1,
      imageCount: a,
      structured: u.some((p) => p.structured),
      explicitFramePair: d,
      options: v,
      frameUsages: g,
      error: ""
    };
  const M = u.some((p) => p.structured), _ = d && b ? "shared_reference" : M && m ? "per_image" : b && y ? "shared_reference" : "per_image", w = v.find(
    (p) => p.value === o
  ), O = w?.value || _, I = v.some((p) => p.enabled);
  return {
    active: l,
    imageCount: a,
    structured: M,
    explicitFramePair: d,
    mode: I ? O : void 0,
    defaultMode: _,
    options: v,
    frameUsages: g,
    error: I ? w && !w.enabled ? w.reason || "当前能力不支持该生成方式" : O === "shared_reference" && h && u.some(
      (p) => p.amount > 0 && W(p.usage)
    ) && !u.some(
      (p) => p.amount > 0 && T(p.usage)
    ) ? "选择尾帧时请同时选择首帧" : O === "shared_reference" && h && a > 2 ? "首帧和尾帧各选择1张图片" : O === "shared_reference" && h && a === 0 && u.length > 0 ? "请选择首帧图片" : O === "per_image" && a === 0 && u.length > 0 ? "请选择用于生成视频的图片" : "" : "当前能力无法接收这组图片素材"
  };
}
function fn(e, n, t, r) {
  const i = new Map(
    t.map(
      (a) => [
        P(
          a.edge.id,
          F(a)
        ),
        a
      ]
    )
  ), o = /* @__PURE__ */ new Set(), s = [];
  for (const a of e?.parts || []) {
    if (a.type !== "reference" || !le(a.ref_type))
      continue;
    const d = a.ref_type === "asset" && a.ref_origin_id ? i.get(
      P(a.ref_origin_id, a.ref_id)
    ) : void 0, l = d ? Ue(n, d.source) : A(n, a);
    if ((d ? S(d.source) : N(l?.kind)) !== "image")
      continue;
    d && o.add(
      P(
        d.edge.id,
        F(d)
      )
    );
    const f = d ? U(d.source) : Y(l, "image", a.ref_media_count);
    s.push(
      ...te(
        a,
        f,
        d?.edge.mediaUsage
      ).map((m) => ({
        amount: m.amount,
        usage: m.usage,
        structured: Q(d?.source, l)
      }))
    );
  }
  for (const a of t) {
    const d = P(
      a.edge.id,
      F(a)
    );
    o.has(d) || S(a.source) !== "image" || s.push({
      amount: U(a.source),
      usage: String(a.edge.mediaUsage || ""),
      structured: Q(a.source)
    });
  }
  const u = new Set(
    t.map((a) => a.source.id)
  );
  for (const a of r)
    u.has(a.id) || S(a) !== "image" || s.push({
      amount: U(a),
      usage: "",
      structured: Q(a)
    });
  return s;
}
function Q(e, n) {
  return !!(e?.storyboardItem?.itemType === "shot_image" || he([
    e?.asset?.version?.content,
    e?.resultOutput,
    n?.output,
    n?.asset
  ]));
}
function un(e, n) {
  return e.find((t) => t.key === n);
}
function T(e) {
  const n = q(e);
  return n === "firstframe" || n === "startframe";
}
function W(e) {
  const n = q(e);
  return n === "lastframe" || n === "endframe";
}
function Me(e) {
  const n = q(e);
  return n === "firstframe" || n === "startframe" || n === "lastframe" || n === "endframe";
}
function dn(e) {
  if (!e.acceptedKinds.includes("image"))
    return !1;
  const n = q(e.key);
  return ["images", "reference", "referenceimage", "referenceimages"].includes(
    n
  );
}
function V(e) {
  return e.map((n, t) => ({ option: n, index: t })).sort(
    (n, t) => pe(n.option) - pe(t.option) || n.index - t.index
  ).map(({ option: n }) => n);
}
function pe(e) {
  return dn(e) ? 0 : T(e.key) ? 1 : W(e.key) ? 2 : 3;
}
function $(e) {
  return Me(e.key);
}
function C(e, n, t) {
  const r = e.filter(
    (s) => s.acceptedKinds.includes(n)
  );
  if (n !== "image" || !t)
    return r;
  const i = r.filter((s) => !$(s));
  if (t === "shared_reference")
    return V(i.length > 0 ? i : r);
  const o = r.filter((s) => T(s.key));
  return o.length > 0 ? V(o) : V(i);
}
function jn(e, n) {
  if (!n)
    return e;
  const t = /* @__PURE__ */ new Set();
  for (const r of ["image", "video", "audio", "file"])
    for (const i of C(
      e,
      r,
      n
    ))
      t.add(i);
  return e.filter((r) => t.has(r));
}
function mn(e, n) {
  let t = n;
  for (const r of e) {
    const i = E(r);
    if (i <= 0 || (t -= i, t <= 0))
      return !0;
  }
  return !1;
}
function q(e) {
  return String(e || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
}
function Gn(e, n, t, r, i = {}, o = !1, s) {
  const u = new Map(
    (n?.parts || []).flatMap(
      (c) => c.type === "reference" && c.ref_type === "asset" && c.ref_origin === "edge" && c.ref_origin_id ? [
        [
          P(c.ref_origin_id, c.ref_id),
          c
        ]
      ] : []
    )
  ), a = e.flatMap(
    (c) => {
      const f = S(c.source);
      if (!f)
        return [];
      const m = U(c.source), h = u.get(
        P(
          c.edge.id,
          F(c)
        )
      );
      return te(
        h,
        m,
        gn(c, i)
      ).map((y, b) => ({
        referenceKey: `${hn(c)}:${b}`,
        label: yn(c),
        kind: f,
        ...y,
        required: !0
      }));
    }
  );
  for (const [c, f] of (n?.parts || []).entries()) {
    if (f.type !== "reference" || !le(f.ref_type) || f.ref_origin === "edge")
      continue;
    const m = A(t, f), h = N(m?.kind);
    h && a.push(
      ...te(
        f,
        Y(m, h, f.ref_media_count)
      ).map((y, b) => ({
        referenceKey: `${f.ref_type}:${f.ref_id}:${c}:${b}`,
        label: String(f.label || m?.title || "引用素材"),
        kind: h,
        ...y,
        required: o
      }))
    );
  }
  const d = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  for (const c of a) {
    if (c.amount === 0) continue;
    const f = `${c.referenceKey}:${c.usage}`;
    if (l.has(f))
      continue;
    l.add(f);
    const m = C(
      r,
      c.kind,
      s
    );
    if (m.length === 0) {
      if (c.required)
        return `当前能力未配置可接收${Ce(c.kind)}素材的参数`;
      continue;
    }
    const h = un(m, c.usage);
    if (c.usage && !h)
      return `「${c.label}」的素材用途与当前能力参数不兼容`;
    const y = h || (m.length === 1 ? m[0] : void 0);
    if (!y)
      return `请为「${c.label}」选择素材用途`;
    const b = c.kind === "image" && s === "per_image", g = b ? 1 : c.amount, v = E(y) > 0 ? Math.max(
      E(y) - (d.get(y.key) || 0),
      0
    ) : 0;
    if (!b && !c.mediaSelected && c.mediaCount > 1 && E(y) > 0 && c.mediaCount > v)
      return `「${c.label}」包含 ${c.mediaCount} 项素材，请从引用中选择具体素材`;
    if (!H(y, d, g))
      return `${y.label}参数最多接收 ${E(y)} 个素材`;
    b || J(d, y.key, g);
  }
  return "";
}
function Wn(e, n, t, r, i = [], o) {
  const s = t.filter(on), u = s.flatMap((f) => {
    const m = S(f);
    return m ? [m] : [];
  }), a = V(
    n.filter(
      (f) => u.every(
        (m) => C([f], m, o).includes(
          f
        )
      )
    )
  );
  if (u.length === 0 || a.length === 0) {
    const f = u[0];
    return {
      usage: void 0,
      options: [],
      error: u.length > 1 ? "当前能力未配置可同时接收该分组媒体素材的参数" : `当前能力未配置可接收${Ce(f || "file")}素材的参数`
    };
  }
  if (o === "shared_reference" && u.every((f) => f === "image") && a.some($))
    return { usage: a[0].key, options: a, error: "" };
  const d = ln(
    e,
    n,
    r,
    i,
    o
  ), l = o === "per_image" && u.every((f) => f === "image") ? 1 : s.reduce(
    (f, m) => f + U(m),
    0
  ), c = a.filter(
    (f) => H(f, d, l)
  );
  return c.length === 0 ? {
    usage: void 0,
    options: [],
    error: `${a[0].label}参数已达到素材数量上限`
  } : {
    usage: c[0].key,
    options: c,
    error: ""
  };
}
function Hn(e, n, t, r, i, o) {
  if (!n || r.length === 0)
    return { content: n, assignments: {} };
  if (o === "shared_reference" && C(r, "image", o).some(
    $
  )) {
    const f = z(
      e,
      t,
      i
    ), m = new Set(f.map(R)), h = new Set(z(n, t, i)), y = new Set(
      ue(f).map((g) => g.media.usage)
    ), b = n.parts.map((g) => {
      if (g.type !== "reference" || !h.has(g) || m.has(R(g)) || g.ref_media_excluded || g.ref_media_items?.length)
        return g;
      const v = g.usage || r.find((_) => T(_.key))?.key, M = Y(
        A(t, g),
        "image",
        g.ref_media_count
      );
      return v && !y.has(v) && (g.ref_media_url || g.ref_media_index || M === 1) ? (y.add(v), { ...g, usage: v }) : {
        ...g,
        usage: void 0,
        ref_media_url: void 0,
        ref_media_index: void 0,
        ref_media_items: [],
        ref_media_excluded: !0
      };
    });
    return { content: { ...n, parts: b }, assignments: {} };
  }
  const s = new Map(
    ne(
      e,
      t,
      i,
      o
    ).map((f) => [f.key, f])
  ), a = [...ne(
    n,
    t,
    i,
    o
  )].sort((f, m) => {
    const h = ye(
      f,
      s.get(f.key)
    ), y = ye(
      m,
      s.get(m.key)
    );
    return h - y || f.partIndex - m.partIndex;
  }), d = n.parts.map((f) => ({ ...f })), l = {}, c = /* @__PURE__ */ new Map();
  for (const f of a) {
    if (f.amount === 0) continue;
    const m = s.get(f.key), h = C(
      r,
      f.kind,
      o
    ), y = f.usage && f.usage !== m?.usage ? f.usage : "", g = _n(
      h,
      c,
      f.kind === "image" && o === "per_image" ? 1 : f.amount,
      y,
      m?.usage || f.usage
    )?.key || "";
    g && (f.kind === "image" && o === "per_image" || J(c, g, f.amount));
    const v = d[f.partIndex];
    v?.type === "reference" && (v.usage = g || void 0, v.ref_media_items?.length && (v.ref_media_items = v.ref_media_items.map((M) => ({
      ...M,
      usage: h.some((_) => _.key === M.usage) ? M.usage : g || void 0
    })))), f.connection && g !== String(f.connection.edge.mediaUsage || "") && (l[f.connection.edge.id] = g || void 0);
  }
  return { content: { ...n, parts: d }, assignments: l };
}
function ln(e, n, t, r = [], i) {
  const o = /* @__PURE__ */ new Map(), s = ne(
    t,
    r,
    e,
    i
  ), u = /* @__PURE__ */ new Set();
  for (const a of s) {
    const d = n.find((l) => l.key === a.usage);
    d && !(a.kind === "image" && i === "per_image") && J(o, d.key, a.amount), a.connection && u.add(
      P(
        a.connection.edge.id,
        F(a.connection)
      )
    );
  }
  for (const a of e) {
    const d = P(
      a.edge.id,
      F(a)
    );
    if (u.has(d))
      continue;
    const l = String(a.edge.mediaUsage || ""), c = n.find((f) => f.key === l);
    c && !(S(a.source) === "image" && i === "per_image") && J(
      o,
      c.key,
      U(a.source)
    );
  }
  return o;
}
function gn(e, n) {
  return String(
    Object.prototype.hasOwnProperty.call(n, e.edge.id) ? n[e.edge.id] || "" : e.edge.mediaUsage || ""
  );
}
function ne(e, n, t, r) {
  if (!e)
    return [];
  const i = new Map(
    t.map((s) => [
      P(
        s.edge.id,
        F(s)
      ),
      s
    ])
  ), o = /* @__PURE__ */ new Map();
  return e.parts.flatMap((s, u) => {
    if (s.type !== "reference" || !le(s.ref_type))
      return [];
    const a = s.ref_type === "asset" && s.ref_origin_id ? i.get(
      P(s.ref_origin_id, s.ref_id)
    ) : void 0, d = A(n, s), l = a ? S(a.source) : N(d?.kind);
    if (!l)
      return [];
    const c = a ? `edge:${P(
      a.edge.id,
      F(a)
    )}` : `${s.ref_type}:${s.ref_id}:${s.ref_version_id || 0}`, f = o.get(c) || 0;
    return o.set(c, f + 1), [
      {
        key: a ? c : `${c}:${f}`,
        partIndex: u,
        kind: l,
        amount: s.ref_media_excluded ? 0 : l === "image" && r === "per_image" ? 1 : a ? re(
          s,
          U(a.source)
        ) : re(
          s,
          Y(
            d,
            l,
            s.ref_media_count
          )
        ),
        usage: String(s.usage || ""),
        connection: a
      }
    ];
  });
}
function ye(e, n) {
  return e.usage && e.usage !== n?.usage ? 0 : n ? 1 : 2;
}
function _n(e, n, t, ...r) {
  for (const i of r) {
    const o = e.find((s) => s.key === i);
    if (o && H(o, n, t))
      return o;
  }
  return e.find(
    (i) => H(i, n, t)
  );
}
function E(e) {
  return $(e) ? 1 : e.maxFiles;
}
function H(e, n, t = 1) {
  const r = E(e);
  return r <= 0 || (n.get(e.key) || 0) + t <= r;
}
function J(e, n, t = 1) {
  e.set(n, (e.get(n) || 0) + t);
}
function me(e, n) {
  return pn(e, n).map((t) => t.url);
}
function pn(e, n) {
  if (n === "image") {
    const t = De(e);
    if (t.length > 0)
      return t.map((r) => ({ url: r, thumbnail: r }));
  }
  return Ee(e, n);
}
function U(e) {
  const n = S(e);
  return !e || !n || n === "file" ? 1 : Math.max(
    1,
    me(
      [e.asset?.version?.content, e.resultOutput],
      n
    ).length
  );
}
function Y(e, n, t = 0) {
  return !e || n === "file" ? Math.max(1, t) : Math.max(
    1,
    t,
    me(e.output, n).length
  );
}
function $e(e) {
  return !!((e?.ref_media_items?.length || 0) > 0 || String(e?.ref_media_url || "").trim() || Number(e?.ref_media_index || 0) > 0);
}
function re(e, n) {
  return e?.ref_media_excluded ? 0 : (e?.ref_media_items?.length || 0) > 0 ? e?.ref_media_items?.length || 0 : $e(e) ? 1 : Math.max(1, n);
}
function te(e, n, t = "") {
  const r = String(e?.usage || t || "");
  return e?.ref_media_excluded ? [{ amount: 0, mediaCount: n, mediaSelected: !0, usage: r }] : e?.ref_media_items?.length ? e.ref_media_items.map((i) => ({
    amount: 1,
    mediaCount: n,
    mediaSelected: !0,
    usage: i.usage || r
  })) : [
    {
      amount: re(e, n),
      mediaCount: n,
      mediaSelected: $e(e),
      usage: r
    }
  ];
}
function P(e, n) {
  return `${String(e || "")}:${Number(n || 0)}`;
}
function le(e) {
  return e === "asset" || e === "material";
}
function A(e, n) {
  return e.find(
    (t) => (t.refType || "asset") === n.ref_type && Number(t.refId || 0) === Number(n.ref_id || 0) && (!n.ref_version_id || Number(t.versionID || 0) === Number(n.ref_version_id))
  );
}
function F(e) {
  return Number(
    e.source.asset?.id || e.source.resultRef?.asset_id || 0
  );
}
function Ce(e) {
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
function yn(e) {
  return Ie(e.source);
}
function Ie(e, n) {
  for (const t of [e.asset?.name, n?.title, e.title]) {
    const r = String(t || "").trim();
    if (r)
      return r;
  }
  return "媒体素材";
}
function hn(e) {
  const n = Number(
    e.source.asset?.id || e.source.resultRef?.asset_id || 0
  );
  return n > 0 ? `asset:${n}` : `node:${e.source.id}`;
}
function Ue(e, n) {
  const t = Number(n.asset?.id || n.resultRef?.asset_id || 0), r = Number(
    n.asset?.version?.id || n.asset?.version_id || n.resultRef?.version_id || 0
  );
  return e.find(
    (i) => (i.refType || "asset") === "asset" && Number(i.refId || 0) === t && (!r || Number(i.versionID || 0) === r)
  ) || e.find((i) => i.id === n.id);
}
function Jn(e) {
  const n = Oe(e.output);
  if (!n) return [e];
  const t = [
    ...Te.map((r) => ({
      kind: "section",
      id: r.id,
      title: r.label
    })),
    ...n.units.filter((r) => r.has_body).map((r) => ({
      kind: "unit",
      id: r.id,
      title: `${Ke(n.units, r.id)} ${r.title}`
    }))
  ];
  return [
    e,
    ...t.map((r) => ({
      ...e,
      id: `${e.id}:${r.kind}:${r.id}`,
      title: `${e.title} · ${r.title}`,
      contentSelection: { kind: r.kind, ids: [r.id] },
      preview: { ...e.preview, text: r.title },
      output: void 0
    }))
  ];
}
function Yn(e, n) {
  const t = (n?.parts || []).flatMap(
    (r) => r.type === "reference" && r.ref_content_selection && r.ref_version_id ? [
      {
        key: `writing-pinned:${r.ref_id}:${r.ref_version_id}:${ie(r.ref_content_selection)}`,
        refType: r.ref_type,
        refId: r.ref_id,
        label: r.label,
        versionID: r.ref_version_id,
        origin: r.ref_origin,
        originID: r.ref_origin_id,
        contentSelection: r.ref_content_selection
      }
    ] : []
  );
  return [...e, ...t];
}
function Qn(e, n, t) {
  return {
    ...e,
    parts: e.parts.map((r) => {
      if (r.type !== "reference" || r.ref_content_selection) return r;
      const i = n?.parts.find(
        (u) => u.type === "reference" && u.ref_type === r.ref_type && u.ref_id === r.ref_id && u.ref_version_id === r.ref_version_id && u.ref_origin_id === r.ref_origin_id && u.label === r.label
      ), o = t.find(
        (u) => u.refType === r.ref_type && u.refId === r.ref_id && u.versionID === r.ref_version_id && u.label === r.label
      ), s = i?.type === "reference" ? i.ref_content_selection : o?.contentSelection;
      return s ? { ...r, ref_content_selection: s } : r;
    })
  };
}
function Xn(e) {
  return `writing:${ie(e)}`;
}
export {
  Ae as $,
  en as A,
  k as B,
  x as C,
  Fn as D,
  ve as E,
  xn as F,
  Be as G,
  oe as H,
  je as I,
  Cn as J,
  He as K,
  zn as L,
  Vn as M,
  fe as N,
  de as O,
  Dn as P,
  jn as Q,
  Tn as R,
  Kn as S,
  Gn as T,
  nn as U,
  _e as V,
  qn as W,
  Nn as X,
  Xe as Y,
  Un as Z,
  Je as _,
  me as a,
  on as a0,
  Qe as a1,
  Wn as a2,
  Pe as a3,
  Jn as a4,
  Sn as b,
  wn as c,
  S as d,
  Ue as e,
  pn as f,
  $n as g,
  Mn as h,
  Rn as i,
  On as j,
  In as k,
  Re as l,
  Pn as m,
  K as n,
  Ln as o,
  Yn as p,
  Hn as q,
  Qn as r,
  z as s,
  ue as t,
  An as u,
  Bn as v,
  Xn as w,
  re as x,
  En as y,
  ae as z
};
