import { w as ue, r as _e, n as Le, x as pe, y as Ke } from "./react-Dn6t2o0C.js";
import { g as p, m as R, ac as te, am as $e, an as d, ao as w, ap as fe, aq as le, ar as me, a3 as ye, as as ge, at as Y, au as S, av as he, aw as we, ax as be, ay as Ie, az as Se, p as Ue, A as Ge, aA as Ye } from "./asset-preview-B757wQre.js";
import { a as Je } from "./auth-scope-oMmrYh9O.js";
import { n as Ze, f as He, g as ke, h as Xe, p as Qe } from "./space-story-setting-reference-C7BXY047.js";
import { v as M, s as b } from "./asset-upload-progress-DhzCB_GE.js";
const et = { width: 720, height: 420 }, Pr = { width: 360, height: 240 }, qr = { width: 2400, height: 1600 }, ve = 48, x = 16;
function tt(e, t) {
  return e.filter((r) => r.groupId === t);
}
function Br(e, t) {
  const r = e.find((n) => n.id === t);
  return r ? r.type === "group" ? tt(e, r.id) : [r] : [];
}
function Vr(e, t) {
  return !(!e || !t || e.id === t.id || e.type === "group" && t.groupId === e.id || t.type === "group" && e.groupId === t.id || e.groupId !== t.groupId && t.type !== "group" && t.groupId);
}
function Wr(e, t, r) {
  const n = e.find((i) => i.id === t);
  if (!n || n.x === r.x && n.y === r.y)
    return e;
  const o = r.x - n.x, s = r.y - n.y;
  return e.map((i) => i.id === t ? { ...i, ...r } : n.type === "group" && i.groupId === n.id ? {
    ...i,
    x: i.x + o,
    y: i.y + s
  } : i);
}
function Fr(e, t, r) {
  const n = e.find((u) => u.id === t), o = n ? Ne(e, n) : void 0;
  if (!n || !o)
    return r;
  const s = re(
    r.x,
    o.x + x,
    o.x + o.width - x - n.width
  ), i = re(
    r.y,
    o.y + ve,
    o.y + o.height - x - n.height
  );
  return s === r.x && i === r.y ? r : { x: s, y: i };
}
function Lr(e, t, r) {
  const n = e.find((i) => i.id === t);
  if (!n || n.type === "group" || Ne(e, n))
    return e;
  const o = { ...n, ...r }, s = ot(e, o);
  return (n.groupId || "") === s ? e : e.map(
    (i) => i.id === t ? { ...i, groupId: s || void 0 } : i
  );
}
function rt(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e)
    o.type === "group" && o.group?.origin === "script" && t.set(o.id, o.group.sourceNodeId || "");
  if (t.size === 0) return e;
  let r = !1;
  const n = e.map((o) => {
    const s = t.get(o.groupId || "");
    return s === void 0 || o.storyboardItem?.sourceNodeId === s ? o : (r = !0, { ...o, groupId: void 0 });
  });
  return r ? n : e;
}
function nt(e, t) {
  const r = new Map(e.map((s) => [s.id, s])), n = /* @__PURE__ */ new Set(), o = [];
  for (const s of t) {
    const i = s.logicalFrom || s.from, u = s.logicalTo || s.to, c = r.get(i), _ = r.get(u);
    if (!c || !_)
      continue;
    const y = c.groupId !== _.groupId, h = y && c.type !== "group" && c.groupId ? c.groupId : c.id, g = y && _.type !== "group" && _.groupId ? _.groupId : _.id;
    if (!h || !g || h === g)
      continue;
    const N = `${i}\0${u}\0${Je(s)}`;
    n.has(N) || (n.add(N), o.push({ ...s, from: h, to: g, logicalFrom: i, logicalTo: u }));
  }
  return o;
}
function ot(e, t) {
  const r = t.x + t.width / 2, n = t.y + t.height / 2;
  return e.filter(
    (s) => s.type === "group" && s.group?.origin !== "script" && s.id !== t.id && r >= s.x + x && r <= s.x + s.width - x && n >= s.y + ve && n <= s.y + s.height - x
  ).sort(
    (s, i) => s.width * s.height - i.width * i.height
  )[0]?.id || "";
}
function Ne(e, t) {
  if (!(!t.groupId || t.type === "group"))
    return e.find(
      (r) => r.id === t.groupId && r.type === "group" && r.group?.origin === "script"
    );
}
function re(e, t, r) {
  return Math.min(Math.max(e, t), Math.max(t, r));
}
const z = 30, it = 10, ne = 100;
function st(e) {
  return Number.isInteger(e) && e >= 1 && e <= ne ? "" : `正文章数须为 1 到 ${ne} 的整数`;
}
const oe = 20, F = 74, ie = /* @__PURE__ */ new WeakMap();
function at(e) {
  const t = e.map((r, n) => ({
    unit: r,
    ordinal: n + 1,
    label: `第 ${n + 1} 章`,
    searchTitle: r.title.toLocaleLowerCase()
  }));
  return {
    canonical: t,
    reversed: [...t].reverse(),
    byId: new Map(t.map((r) => [r.unit.id, r])),
    firstUnwritten: t.findIndex((r) => !r.unit.has_body),
    pendingPlans: t.filter(({ unit: r }) => !r.has_body && r.plan_stale)
  };
}
function D(e) {
  let t = ie.get(e);
  return t || (t = at(e), ie.set(e, t)), t;
}
function Kr(e, t) {
  const r = t.trim().toLocaleLowerCase();
  return r ? e.reversed.filter((n) => n.searchTitle.includes(r) || String(n.ordinal) === r) : e.reversed;
}
function $r(e, t) {
  const r = Math.max(1, Math.ceil(e.length / z)), n = Math.max(0, Math.min(r - 1, t));
  return {
    page: n,
    pages: r,
    rows: e.slice(
      n * z,
      (n + 1) * z
    ),
    start: e.length ? n * z + 1 : 0,
    end: Math.min(e.length, (n + 1) * z),
    total: e.length
  };
}
function Ur(e, t, r) {
  const n = Math.max(
    0,
    Math.floor(t / F) - 3
  ), o = Math.min(
    e,
    Math.ceil((t + r) / F) + 3
  );
  return {
    start: Math.min(n, e),
    end: o,
    height: e * F
  };
}
function Gr(e) {
  if (!e.length) return "";
  const t = e.map((r) => r.ordinal);
  return e.length === 1 ? `第 ${t[0]} 章` : `第 ${Math.min(...t)}—${Math.max(...t)} 章 · ${e.length} 章`;
}
function Yr(e, t = it) {
  if (st(t)) return [];
  const r = D(e), n = r.firstUnwritten;
  if (n < 0) return [];
  const o = [], s = t;
  for (let i = n; i < r.canonical.length && o.length < s; i += 1) {
    const u = r.canonical[i];
    if (u.unit.has_body) break;
    o.push(u);
  }
  return o;
}
function Jr(e) {
  return D(e).pendingPlans;
}
function Zr(e, t, r) {
  const n = t > 0 ? Math.max(0, t - e.length) : oe, o = r === void 0 ? Math.min(n, oe) : r;
  return { start: e.length + 1, end: e.length + o, count: o };
}
const dt = [
  { value: "natural", label: "自然流畅" },
  { value: "restrained", label: "冷峻克制" },
  { value: "vivid", label: "细腻沉浸" },
  { value: "humorous", label: "轻松诙谐" }
], ct = [
  { value: "first", label: "第一人称" },
  { value: "third_limited", label: "第三人称限定" },
  { value: "omniscient", label: "全知视角" }
], ut = [
  { value: "complete", label: "完整故事" },
  { value: "serial", label: "连载小说" }
];
function _t(e) {
  return p(e) ? typeof e.genre == "string" && typeof e.style_instructions == "string" && [
    ["style", dt],
    ["pov", ct],
    ["mode", ut]
  ].every(
    ([t, r]) => e[t] === "" || r.some((n) => n.value === e[t])
  ) && [e.chapter_words, e.planned_chapters].every(
    (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 0
  ) : !1;
}
const V = [
  { id: "overview", label: "故事总纲" },
  { id: "world", label: "环境与规则" }
];
function pt(e) {
  return V.some((t) => t.id === e);
}
function ft(e) {
  return V.every(({ id: t }) => !!e[t].trim()) && e.characters.length > 0 && e.locations.length > 0 && [e.characters, e.locations, e.props].every(
    (t) => t.every(
      (r) => !!(r.name.trim() && r.description.trim())
    )
  );
}
function lt(e) {
  return ft(e.outline);
}
const mt = {
  title: "故事",
  unit: "章",
  directory: "章节",
  append: "章节"
}, Ce = [
  { id: "inspiration", label: "灵感" },
  { id: "outline", label: "大纲" },
  { id: "characters", label: "人物" },
  { id: "locations", label: "地点" },
  { id: "props", label: "道具" }
], Hr = Ce.filter(
  (e) => e.id === "characters" || e.id === "locations" || e.id === "props"
);
function yt(e) {
  if (e.kind === "entity") return e.section;
  if (e.kind === "section")
    return e.id === "characters" || e.id === "locations" || e.id === "props" ? e.id : void 0;
}
function Xr(e, t) {
  return t.kind === "section" ? !0 : t.kind === "entity" ? e.outline[t.section].some(
    (r) => r.id === t.id
  ) : e.units.some((r) => r.id === t.id);
}
function Ae(e) {
  const t = R(e);
  if (!p(t)) return null;
  const r = R(t.json ?? t);
  return p(r) ? r : null;
}
function J(e, t) {
  return Object.keys(e).every((r) => t.includes(r));
}
function L(e) {
  return !p(e) || !J(e, ["id", "unit_type", "title", "plan", "children", "asset_id", "version_id", "has_body", "continuity_valid", "continuity_index", "continuity_status", "continuity_findings", "dependency_stale", "plan_stale"]) ? !1 : typeof e.id == "string" && typeof e.title == "string" && typeof e.plan == "string" && typeof e.has_body == "boolean" && (e.plan_stale === void 0 || typeof e.plan_stale == "boolean") && e.unit_type === "chapter" && Array.isArray(e.children) && e.children.length === 0;
}
function gt(e) {
  return !p(e) || !J(e, ["overview", "world", "characters", "locations", "props"]) ? !1 : V.every(({ id: t }) => typeof e[t] == "string") && ["characters", "locations", "props"].every(
    (t) => Array.isArray(e[t]) && e[t].every(
      (r) => p(r) && typeof r.id == "string" && typeof r.name == "string" && typeof r.description == "string"
    )
  );
}
function A(e) {
  const t = Ae(e);
  return !t || t.type !== "story" || t.schema_version !== 1 || typeof t.title != "string" || !J(t, ["type", "schema_version", "title", "preferences", "inspirations", "selected_inspiration_id", "outline", "units", "archived_units", "status", "active_run_id", "active_request_id"]) || !_t(t.preferences) || typeof t.selected_inspiration_id != "string" || !Array.isArray(t.inspirations) || !t.inspirations.every(
    (r) => p(r) && typeof r.id == "string" && typeof r.title == "string" && typeof r.content == "string"
  ) || !gt(t.outline) || !Array.isArray(t.units) || !t.units.every(L) || !Array.isArray(t.archived_units) || !t.archived_units.every(L) ? null : t;
}
function Qr(e) {
  const t = Ae(e);
  return t?.type === "writing_unit" && t.schema_version === 1 && typeof t.body == "string" ? t : null;
}
function en(e) {
  return xe(e.resultOutput) ? !0 : Number(e.asset?.id || e.resultRef?.asset_id) > 0 && !!(A(e.asset?.version?.content) || ue(e.power, e.kind, e.outputType));
}
function ht(e, t) {
  return D(e).byId.get(t)?.label || "";
}
function tn(e, t, r) {
  return e.map((n) => n.id === t ? { ...n, ...r } : n);
}
function rn(e, t) {
  if (t.kind === "unit") {
    const r = D(e.units).byId.get(
      t.id
    )?.unit;
    return r ? `${ht(e.units, r.id)} · ${r.title}` : "正文";
  }
  return t.kind === "entity" ? e.outline[t.section].find(
    (r) => r.id === t.id
  )?.name || "素材" : [...Ce, ...V].find(
    (r) => r.id === t.id
  )?.label || mt.directory;
}
function nn(e, t, r = "") {
  return t.kind === "unit" ? t.tab === "plan" ? D(e.units).byId.get(t.id)?.unit.plan || "" : r : t.kind === "entity" ? e.outline[t.section].find(
    (n) => n.id === t.id
  )?.description || "" : pt(t.id) ? e.outline[t.id] : "";
}
function on(e) {
  return e.has_body ? e.continuity_status === "raw_pending" && !e.dependency_stale ? "已写 · 记忆待补" : e.continuity_status === "pending" || e.dependency_stale ? "衔接待整理" : "已写" : e.plan_stale ? "剧情待同步" : "待写";
}
function sn(e) {
  return e ? JSON.stringify([e.kind, e.ids]) : "";
}
function wt(e) {
  return !p(e) || !["body", "unit_id", "request_id", "updated_at"].every(
    (t) => typeof e[t] == "string"
  ) || !Number.isSafeInteger(e.run_id) ? !1 : e.units === void 0 ? !0 : Array.isArray(e.units) && e.units.length > 0 && e.units.every(
    (t) => L(t) && t.title.trim() && t.plan.trim() && !t.asset_id && !t.version_id && !t.has_body && !t.continuity_valid && !t.dependency_stale && !t.plan_stale
  ) && Number.isSafeInteger(e.expected_count) && Number(e.expected_count) > 0 && typeof e.complete == "boolean" && (e.accepted_count === void 0 || Number.isSafeInteger(e.accepted_count) && Number(e.accepted_count) >= 0 && Number(e.accepted_count) <= e.units.length && Number(e.accepted_count) < Number(e.expected_count));
}
function an(e) {
  const t = e?.checkpoint, r = t?.draft;
  return !e || e.document.status === "running" || !r?.units?.length || r.run_id !== e.run_id || r.request_id !== t?.request_id || e.document.active_run_id !== e.run_id ? void 0 : t.action === "generate_chapters" || t.action === "append" || t.action === "generate_outline" && t.phase === "chapters" ? r : void 0;
}
function bt(e) {
  if (!p(e)) return;
  const t = e.unit_ids;
  if (!(typeof e.action != "string" || !["generate_inspirations", "generate_outline", "generate_chapters", "generate_units", "generate_section", "propose_edit", "append", "retry_continuity"].includes(e.action) || e.action === "generate_outline" && !["preferences", "direction", "characters", "background", "chapters"].includes(String(e.phase)) || e.action === "generate_units" && e.phase !== "body" && e.phase !== "continuity" || e.action === "retry_continuity" && e.phase !== "continuity" || typeof e.unit_id != "string" || !Array.isArray(t) || !t.every((r) => typeof r == "string" && !!r.trim()) || new Set(t).size !== t.length || !Number.isSafeInteger(e.completed) || Number(e.completed) < 0 || !Number.isSafeInteger(e.target) || Number(e.target) < 0 || typeof e.issued != "boolean" || e.correction_count !== void 0 && e.correction_count !== 0 && e.correction_count !== 1 || e.phase !== void 0 && !["preferences", "direction", "characters", "background", "chapters", "body", "continuity"].includes(String(e.phase)) || e.continuity_unit_id !== void 0 && typeof e.continuity_unit_id != "string" || ["history_completed", "history_total"].some((r) => e[r] !== void 0 && (!Number.isSafeInteger(e[r]) || Number(e[r]) < 0)) || e.draft !== void 0 && !wt(e.draft) || e.section_id !== void 0 && e.section_id !== "" && !["inspiration", "overview", "world", "characters", "locations", "props", "chapter_plan"].includes(String(e.section_id)) || [
    "instruction",
    "request_id",
    "selected_text",
    "section_id",
    "entity_id",
    "inspiration_id"
  ].some(
    (r) => e[r] !== void 0 && typeof e[r] != "string"
  ) || e.count !== void 0 && (!Number.isSafeInteger(e.count) || Number(e.count) < 0)))
    return {
      ...e,
      action: e.action,
      instruction: e.instruction,
      count: e.count,
      selected_text: e.selected_text,
      section_id: e.section_id,
      entity_id: e.entity_id,
      inspiration_id: e.inspiration_id,
      unit_id: e.unit_id,
      unit_ids: t,
      completed: Number(e.completed),
      target: Number(e.target),
      issued: e.issued
    };
}
function It(e) {
  const t = R(e);
  if (!p(t)) return null;
  const r = t, n = A(r.document);
  return n && Number(r.work_asset_id) > 0 && Number(r.work_version_id) > 0 && Number.isSafeInteger(r.work_revision) && Number(r.work_revision) >= 0 ? {
    ...r,
    document: n,
    checkpoint: bt(r.checkpoint),
    proposal: St(r.proposal)
  } : null;
}
function xe(e) {
  const t = R(e);
  return p(t) ? It(t.writing) : null;
}
function dn(e, t, r) {
  const n = xe(t), o = e.resultRef?.asset_id || e.asset?.id, s = Math.max(
    e.asset?.id === o && e.asset?.version_id || 0,
    e.resultRef?.asset_id === o && e.resultRef?.version_id || 0
  ), i = e.asset?.version, u = (e.asset?.id === o && i && i.id === s ? A(i.content) : null) || A(t);
  if (!u || !o || !s) return n;
  const c = E(i), _ = {
    work_asset_id: o,
    work_version_id: s,
    work_revision: c,
    work_version: i?.version,
    work_updated_at: i?.updated_at || i?.created_at,
    document: u,
    run_id: u.active_run_id,
    request_id: u.active_request_id,
    status: u.status,
    ...r?.work_asset_id === o && r.work_version_id === s && r.work_revision === c && r.run_id === u.active_run_id && r.request_id === u.active_request_id ? { checkpoint: r.checkpoint, proposal: r.proposal } : {}
  };
  return n && n.work_asset_id === o && n.work_version_id === s && n.work_revision >= c ? n : Ct(n, _);
}
function St(e) {
  if (!(!p(e) || typeof e.run_id != "number" || typeof e.work_asset_id != "number" || typeof e.work_version_id != "number" || !Number.isSafeInteger(e.work_revision) || Number(e.work_revision) < 0 || typeof e.replacement != "string") && ![
    "unit_id",
    "section_id",
    "entity_id",
    "inspiration_id",
    "selected_text"
  ].some((t) => e[t] !== void 0 && typeof e[t] != "string") && !(e.unit_version_id !== void 0 && typeof e.unit_version_id != "number"))
    return {
      run_id: e.run_id,
      work_asset_id: e.work_asset_id,
      work_version_id: e.work_version_id,
      work_revision: Number(e.work_revision),
      replacement: e.replacement,
      unit_id: e.unit_id,
      unit_version_id: e.unit_version_id,
      section_id: e.section_id,
      entity_id: e.entity_id,
      inspiration_id: e.inspiration_id,
      selected_text: e.selected_text
    };
}
function kt(e) {
  return p(e) ? Object.entries(e).every(([t, r]) => /^preferences\.(chapter_words|planned_chapters)$/.test(t) ? typeof r == "number" && Number.isSafeInteger(r) && r >= 0 : /^outline\.(characters|locations|props)\.\d+\.id$/.test(t) && typeof r == "string") : !1;
}
function cn(e) {
  const t = R(e);
  if (!p(t) || !p(t.writing_preview))
    return null;
  const r = t.writing_preview;
  return typeof r.work_asset_id != "number" || typeof r.run_id != "number" || typeof r.request_id != "string" || typeof r.step_request_id != "string" || typeof r.active_field != "string" || r.phase !== void 0 && r.phase !== "" && !["preferences", "direction", "characters", "background", "chapters", "body", "continuity"].includes(String(r.phase)) || !p(r.fields) || !Object.values(r.fields).every((n) => typeof n == "string") || r.values !== void 0 && !kt(r.values) || r.completed_sections !== void 0 && (!Array.isArray(r.completed_sections) || !r.completed_sections.every((n) => ["world", "locations", "props"].includes(n)) || new Set(r.completed_sections).size !== r.completed_sections.length) || (r.active_field === "" ? Object.keys(r.fields).length > 0 : !Object.prototype.hasOwnProperty.call(r.fields, r.active_field)) || ["unit_id", "section_id", "entity_id", "inspiration_id"].some(
    (n) => r[n] !== void 0 && typeof r[n] != "string"
  ) ? null : {
    work_asset_id: r.work_asset_id,
    run_id: r.run_id,
    request_id: r.request_id,
    step_request_id: r.step_request_id,
    phase: r.phase,
    active_field: r.active_field,
    fields: r.fields,
    values: r.values,
    completed_sections: r.completed_sections,
    unit_id: r.unit_id,
    section_id: r.section_id,
    entity_id: r.entity_id,
    inspiration_id: r.inspiration_id
  };
}
function K(e) {
  const t = e?.checkpoint, r = t?.draft, n = Number(r?.accepted_count);
  return !e || e.document.status !== "running" || !t || !r || !Number.isSafeInteger(n) || n <= 0 || !r.units || n > r.units.length || n >= Number(t.count) || r.expected_count !== t.count || r.run_id !== e.run_id || r.request_id !== t.request_id || t.work_asset_id !== e.work_asset_id || t.work_version_id !== e.work_version_id || t.work_revision !== e.work_revision || !(t.action === "generate_chapters" || t.action === "append" || t.action === "generate_outline" && t.phase === "chapters") ? 0 : n;
}
function un(e) {
  const t = K(e), r = e?.checkpoint, n = r?.draft;
  if (!e || !r || !n?.units || !t) return null;
  const o = {};
  for (const [s, i] of n.units.slice(0, t).entries())
    o[`units.${s}.title`] = i.title, o[`units.${s}.plan`] = i.plan;
  return {
    work_asset_id: e.work_asset_id,
    run_id: e.run_id,
    request_id: e.request_id,
    step_request_id: r.request_id || "",
    phase: r.phase,
    unit_id: r.unit_id,
    section_id: r.section_id,
    entity_id: r.entity_id,
    inspiration_id: r.inspiration_id,
    fields: o,
    active_field: `units.${t - 1}.plan`
  };
}
function _n(e, t) {
  if (!e || !t || t.document.status !== "running" || e.work_asset_id !== t.work_asset_id || e.run_id !== t.run_id || e.request_id !== t.request_id)
    return !1;
  const r = t.checkpoint;
  if (!r || !r.issued || (e.phase || "") !== (r.phase || "") || r.request_id && e.step_request_id !== r.request_id) return !1;
  const n = r.phase === "continuity" && r.continuity_unit_id || r.unit_id;
  return !n || e.unit_id === n;
}
function vt(e, t) {
  const r = e.checkpoint, n = t.checkpoint;
  return !r || !n ? !1 : e.document.status === "running" && t.document.status === "running" && t.work_asset_id === e.work_asset_id && t.work_version_id === e.work_version_id && t.work_revision === e.work_revision && t.run_id === e.run_id && t.request_id === e.request_id && n.action === r.action && n.phase === r.phase && n.completed === r.completed && n.target === r.target && JSON.stringify(n.unit_ids) === JSON.stringify(r.unit_ids) && ["unit_id", "continuity_unit_id", "section_id", "entity_id", "inspiration_id", "selected_text"].every(
    (o) => (n[o] || "") === (r[o] || "")
  );
}
function Nt(e, t) {
  const r = e.checkpoint, n = t.checkpoint, o = K(e), s = r?.correction_count || 0;
  if (!r || !n || !o && !s || !vt(e, t))
    return !1;
  const i = K(t), u = o > 0 && (!n.count || n.count === r.count), c = (n.count || 0) === (r.count || 0), _ = n.correction_count || 0;
  return u && i < o || c && _ < s ? !0 : i === o && _ === s && r.issued && !n.issued && (u || c && s > 0);
}
function Ct(e, t) {
  return !e || e.work_asset_id !== t.work_asset_id ? t : t.work_version_id < e.work_version_id || t.work_version_id === e.work_version_id && (t.work_revision < e.work_revision || t.work_revision === e.work_revision && e.run_id > t.run_id) || Nt(e, t) || JSON.stringify(e) === JSON.stringify(t) ? e : t;
}
function pn(e, t) {
  if (!e || !((e.outputType || e.power?.outputType) === "story" || A(e.asset?.version?.content)))
    return !1;
  const r = e.asset?.id || e.resultRef?.asset_id, n = t.asset?.id || t.resultRef?.asset_id, o = e.asset?.version_id || e.resultRef?.version_id || 0, s = t.asset?.version_id || t.resultRef?.version_id || 0;
  return !!(r && r === n && s > 0 && (s < o || s === o && A(t.asset?.version?.content) && E(t.asset?.version) < E(e.asset?.version)));
}
function fn(e, t) {
  return e.id === t.id && (e.version_id > t.version_id || e.version_id === t.version_id && !!A(t.version?.content) && E(e.version) > E(t.version)) && !!A(e.version?.content);
}
function E(e) {
  const t = R(e?.content);
  return p(t) ? Number(t.writing_revision || 0) : 0;
}
function ln(e, t, r) {
  const n = yt(t);
  let o;
  if (n)
    o = {
      ...e,
      outline: {
        ...e.outline,
        [n]: [
          ...e.outline[n],
          { id: `new:${crypto.randomUUID()}`, name: r.title, description: r.description }
        ]
      }
    };
  else {
    const s = {
      id: `new:${crypto.randomUUID()}`,
      unit_type: "chapter",
      title: r.title,
      plan: r.description,
      children: [],
      asset_id: 0,
      version_id: 0,
      has_body: !1,
      continuity_valid: !1,
      dependency_stale: !1
    };
    o = { ...e, units: [...e.units, s] };
  }
  return o;
}
function At(e) {
  return e.inspirations.find(
    (t) => t.id === e.selected_inspiration_id
  );
}
function xt(e) {
  return !!(e && (e.selected_inspiration_id || e.units.length || e.outline.overview.trim()));
}
function mn(e, t) {
  const r = e.inspirations.find((n) => n.id === t);
  return !!(r?.title.trim() && r.content.trim() && !e.selected_inspiration_id);
}
function yn(e) {
  return e.units.length ? "body" : !At(e) && !e.outline.overview.trim() ? "inspiration" : lt(e) ? e.units.length ? "body" : "chapters" : "outline";
}
function gn(e) {
  return { kind: "section", id: "overview" };
}
const $ = {
  id: 0,
  team_id: 0,
  name: "自由",
  kind: "richtext",
  cardinality: "multiple",
  status: 1,
  sort: 0,
  virtual: !0
}, Rt = { width: 180, height: 180 }, Mt = { width: 240, height: 160 }, se = { width: 620, height: 360 }, U = { width: 800, height: 460 }, ae = { width: 560, height: 520 };
function jt(e) {
  const t = f(e);
  return {
    project: Bt(t.project),
    team: Vt(t.team),
    release: Wt(t.release),
    assetCates: v(t.asset_cates).map(Ft),
    flows: v(t.flows).map(Kt),
    canvasList: v(t.canvas_list).map(W),
    canvases: Ut(t.canvas),
    assets: v(f(t.assets).items).map(Te),
    assistant: zt(t.assistant),
    initialCanvasId: d(t.active_canvas_id),
    initialAssetCateId: d(t.active_asset_cate_id)
  };
}
function W(e) {
  const t = f(e);
  return {
    id: d(t.id),
    projectId: d(t.project_id),
    assetCateId: d(t.asset_cate_id),
    name: a(t.name) || "第一幕",
    sort: d(t.sort),
    status: d(t.status),
    updatedAt: a(t.updated_at),
    deletedAt: a(t.deleted_at)
  };
}
function zt(e) {
  const t = f(e);
  return {
    available: !!t.available,
    reason: a(t.reason),
    releaseID: d(t.release_id),
    roleID: d(t.role_id),
    roleType: a(t.role_type),
    name: a(t.name) || "画布助手",
    assignment: a(t.assignment),
    agentID: d(t.agent_id),
    agentKey: a(t.agent_key),
    contextKey: a(t.context_key),
    openingEnabled: !!t.opening_enabled
  };
}
function hn(e, t = 0, r = "第一幕") {
  return {
    id: t,
    name: r,
    sort: 0,
    status: 1,
    assetCateId: e,
    nextNodeNo: 1,
    nodes: [],
    edges: [],
    viewport: {}
  };
}
function Z(e, t = 0) {
  const r = f(e), n = d(
    w(r.asset_cate_id, t)
  ), o = v(r.nodes).map(Yt).filter((u) => !!u), s = rt(o), i = v(r.edges).map(dr).filter((u) => !!u);
  return Ot({
    id: d(r.id),
    name: a(r.name) || "第一幕",
    sort: d(r.sort),
    status: d(r.status) || 1,
    assetCateId: n,
    nextNodeNo: Math.max(1, d(r.next_node_no)),
    nodes: s,
    edges: s === o ? i : nt(s, i),
    viewport: cr(r.viewport),
    updatedAt: a(r.updated_at),
    loadedBaseline: a(r.canvas_baseline)
  });
}
function Ot(e) {
  let t = Tt(e.nodes, e.nextNodeNo), r = t !== e.nextNodeNo;
  const n = e.nodes.map((o) => {
    if (!Et(o) || Number(o.nodeNo || 0) > 0)
      return o;
    const s = t++, i = o.titleMode || "manual";
    return r = !0, {
      ...o,
      nodeNo: s,
      titleMode: i,
      ...i === "auto" && !o.storyboardItem ? { title: Re(o, s) } : {}
    };
  });
  return r ? { ...e, nextNodeNo: t, nodes: n } : e;
}
function Tt(e, t = 1) {
  return Math.max(
    1,
    Number(t || 1),
    ...e.map((r) => Number(r.nodeNo || 0) + 1)
  );
}
function Et(e) {
  return e.type === "power" || e.type === "agent" || e.type === "flow";
}
function Re(e, t) {
  let r = "节点";
  return e.type === "power" ? r = e.power?.name.trim() || Me(e) : e.type === "agent" ? r = String(e.role?.name || "智能体").trim() || "智能体" : e.type === "flow" && (r = String(e.flow?.name || "流程").trim() || "流程"), `${r}-${t}`;
}
function wn(e) {
  const t = Number(e.nodeNo || 0);
  if (t <= 0)
    return !1;
  const r = e.title.trim();
  return r === Re(e, t).trim() ? !0 : e.type === "power" && r === `${Me(e)}-${t}`.trim();
}
function Me(e) {
  const t = _e(
    e.power,
    e.kind,
    e.outputType
  );
  return t.outputType !== "general" && t.outputName || t.kindName;
}
function Dt(e) {
  const t = f(e);
  return {
    roles: v(t.roles).map(Lt),
    powers: v(t.powers).map(je),
    powerCategories: v(t.power_cates).map(Le),
    powerKinds: v(t.power_kinds).map($t),
    outputTypes: v(t.output_types).map(Oe)
  };
}
function H(e) {
  return Te(f(e));
}
function Pt(e) {
  return e.assetCates.length > 0 ? e.assetCates : [$];
}
function bn(e) {
  return Pt(e)[0]?.id ?? 0;
}
function qt(e, t) {
  const r = e.length > 0 ? e : [$];
  return r.find((n) => n.id === t) || r[0] || $;
}
function In(e, t) {
  return qt(e.assetCates, t);
}
function Sn(e, t) {
  return t === 0 ? e.flows.slice(0, 4) : e.flows.filter((r) => ur(r).has(t)).slice(0, 4);
}
function kn(e) {
  return e.create_status !== 2;
}
function vn(e) {
  return e.createStatus !== 2;
}
function Nn(e, t, r, n, o) {
  const s = n?.x ?? 420 + r % 3 * 190, i = n?.y ?? 610 + Math.floor(r / 3) * 170, u = o?.asset, c = o?.flow, _ = o?.functionOption, y = o?.power, h = o?.role, g = y ? _e(y) : null, N = Number(u?.asset_cate_id || t.id), k = {
    asset: [
      u?.name || "资产引用",
      u ? te(u.kind) : te(t.kind),
      u && $e(u.version?.content) || "引用已有资产，作为其他节点的上下文。"
    ],
    power: [
      y?.name || _r(t.kind),
      g?.outputName || g?.kindName || "能力节点",
      y ? `调用 ${y.name} 能力，按参数生成内容。` : "输入提示词和参数，直接生成文本、图片、视频或音频。"
    ],
    agent: [
      h?.name || "智能体节点",
      h?.role_type || "角色执行",
      h?.assignment || "调用团队角色或指定智能体完成一段任务。"
    ],
    flow: [
      c?.name || "流程节点",
      "团队流程",
      c?.goal || "执行一组团队预设流程。"
    ],
    function: [
      _?.label || "保存节点",
      "功能",
      _?.description || "开始、引用、保存、展示等功能节点。"
    ],
    group: [
      "未命名分组",
      "分组",
      "拖入节点后，可统一接收上下文并执行组内节点。"
    ]
  }, [Ve, We, Fe] = k[e], ee = De(e, y);
  return {
    id: `local-${e}-${Date.now()}-${r}`,
    type: e,
    title: Ve,
    titleMode: e === "power" || e === "agent" || e === "flow" ? "auto" : void 0,
    subtitle: We,
    description: Fe,
    x: s,
    y: i,
    width: ee.width,
    height: ee.height,
    assetCateId: N,
    kind: u?.kind || y?.kind || t.kind,
    outputType: y?.outputType,
    cardinality: t.cardinality,
    asset: u,
    flow: c,
    functionOption: _,
    power: y,
    role: h,
    group: e === "group" ? { origin: "manual" } : void 0,
    local: !0
  };
}
function Bt(e) {
  const t = f(e), r = f(t.team);
  return {
    id: d(t.id),
    body_id: d(t.body_id),
    team_id: d(t.team_id),
    release_id: d(t.release_id),
    name: a(t.name) || "未命名作品",
    description: a(t.description),
    mode: a(t.mode) || "team",
    team: {
      id: d(r.id),
      name: a(r.name),
      version: d(r.version)
    }
  };
}
function Vt(e) {
  const t = f(e);
  return {
    id: d(t.id),
    name: a(t.name) || "自由团队",
    description: a(t.description)
  };
}
function Wt(e) {
  const t = f(e);
  return {
    id: d(t.id),
    team_id: d(t.team_id),
    version: d(t.version),
    status: a(t.status)
  };
}
function Ft(e) {
  return {
    id: d(e.id),
    team_id: d(e.team_id),
    name: a(e.name) || "未命名资产",
    kind: a(e.kind) || "text",
    cardinality: a(e.cardinality) || "single",
    status: d(e.status),
    sort: d(e.sort)
  };
}
function Lt(e) {
  return {
    id: d(e.id),
    team_id: d(e.team_id),
    role_type: a(e.role_type),
    role_key: a(e.role_key),
    name: a(e.name),
    agent_id: d(e.agent_id),
    assignment: a(e.assignment),
    create_status: ze(e.create_status)
  };
}
function Kt(e) {
  return {
    id: d(e.id),
    name: a(e.name),
    key: a(e.key),
    goal: a(e.goal),
    config: f(e.config),
    status: d(e.status),
    sort: d(e.sort),
    output_asset_cate_ids: Pe(e.output_asset_cate_ids)
  };
}
function je(e) {
  const t = a(e.kind) || "text", r = Oe(f(e.output)), n = a(e.output_type) || "general";
  return {
    id: d(e.id),
    cate_id: d(e.cate_id),
    name: a(e.name) || a(e.key) || "未命名能力",
    key: a(e.key),
    icon: a(e.icon),
    description: a(e.description),
    outputType: n,
    output: r.key ? r : void 0,
    kind: t,
    createStatus: ze(e.create_status)
  };
}
function ze(e) {
  return Number(e) === 2 ? 2 : 1;
}
function Oe(e) {
  return {
    key: a(e.key),
    name: a(e.name),
    allowedKinds: q(e.allowed_kinds),
    viewMode: a(e.view_mode),
    defaultWidth: d(e.default_width),
    defaultHeight: d(e.default_height),
    structured: !!e.structured,
    sort: d(e.sort)
  };
}
function $t(e) {
  return {
    id: a(e.id),
    value: a(e.value) || a(e.name) || a(e.id)
  };
}
function Te(e) {
  const t = X(f(e.version)), r = Q(e.versions);
  return {
    id: d(e.id),
    project_id: d(w(e.project_id, e.projectID)),
    body_id: d(w(e.body_id, e.bodyID)),
    team_id: d(w(e.team_id, e.teamID)),
    flow_id: d(w(e.flow_id, e.flowID)),
    canvas_id: d(w(e.canvas_id, e.canvasID)),
    asset_cate_id: d(
      w(e.asset_cate_id, e.assetCateID)
    ),
    node_key: a(w(e.node_key, e.nodeKey)),
    name: a(e.name),
    kind: a(e.kind) || "text",
    role: a(e.role),
    version_id: d(w(e.version_id, e.versionID)),
    status: a(e.status),
    sort: d(e.sort),
    created_at: a(w(e.created_at, e.createdAt)),
    version: t,
    versions: r.length ? r : void 0
  };
}
function X(e) {
  const t = d(e.id);
  if (!(!t && e.content == null))
    return {
      id: t,
      asset_id: d(w(e.asset_id, e.assetID)),
      run_id: d(w(e.run_id, e.runID)),
      node_run_id: d(w(e.node_run_id, e.nodeRunID)),
      release_id: d(w(e.release_id, e.releaseID)),
      request_id: a(w(e.request_id, e.requestID)),
      node_key: a(w(e.node_key, e.nodeKey)),
      source: f(e.source),
      version: d(e.version),
      summary: a(e.summary),
      content: e.content,
      created_at: a(w(e.created_at, e.createdAt)),
      updated_at: a(w(e.updated_at, e.updatedAt))
    };
}
function Q(e) {
  return v(e).map(X).filter((t) => !!t);
}
function Ut(e) {
  const t = f(e), r = {};
  for (const [n, o] of Object.entries(t)) {
    const s = Z(o), i = s.id || d(n);
    i > 0 && (r[String(i)] = { ...s, id: i });
  }
  return r;
}
function Gt(e, t) {
  const r = new Map(
    t.filter((o) => o.id > 0).map((o) => [o.id, o])
  ), n = new Map(
    t.filter((o) => o.key).map((o) => [o.key, o])
  );
  for (const o of Object.values(e))
    o.nodes = o.nodes.map((s) => {
      if (s.type !== "power" || !s.power)
        return s;
      const i = r.get(Number(s.power.id || 0)) || n.get(s.power.key);
      if (!i)
        return s;
      const u = s.outputType || s.power.outputType || i.outputType;
      return {
        ...s,
        outputType: u,
        power: {
          ...i,
          outputType: u,
          output: i.outputType === u ? i.output : s.power.output
        }
      };
    });
  return e;
}
function Cn(e, t) {
  const r = String(e.id);
  return Gt({ [r]: e }, t)[r];
}
function Yt(e) {
  const t = a(e.id), r = a(e.type);
  if (!t || !r)
    return null;
  const n = a(e.run_error), o = a(e.title), s = He(
    e.function_option,
    o
  ), i = a(e.description), u = s?.key === "import", c = {
    id: t,
    nodeNo: d(e.node_no) || void 0,
    type: r,
    title: u && o === "导入" ? "引用" : o,
    titleMode: a(e.title_mode) === "manual" ? "manual" : a(e.title_mode) === "auto" ? "auto" : void 0,
    subtitle: a(e.subtitle),
    description: u && (!i || i === "导入资产并连接到当前节点。") ? "选择资产并引用到当前节点。" : i,
    x: d(e.x),
    y: d(e.y),
    width: d(e.width),
    height: d(e.height),
    sizeMode: e.size_mode === "auto" || e.size_mode === "manual" ? e.size_mode : void 0,
    groupId: a(e.group_id),
    group: Zt(e.group),
    storyboardItem: Ht(e.storyboard_item),
    storyboardMaterializedSignature: a(
      e.storyboard_materialized_signature
    ),
    storyboardFramePlanVersion: ge(
      e.storyboard_frame_plan_version
    ),
    assetCateId: d(e.asset_cate_id),
    outputType: a(e.output_type),
    count: e.count == null ? void 0 : d(e.count),
    functionOption: s,
    composerDraft: ir(e.composer_draft),
    resultRef: ar(e.result_ref),
    runTiming: Xe(e.run_timing),
    resultOutput: e.result_output,
    resultView: Jt(e.result_view),
    runError: ke(n) ? "" : n,
    local: e.local !== !1
  }, _ = a(e.kind), y = a(
    e.cardinality
  ), h = Xt(e.flow), g = Qt(e.role), N = er(e.asset), k = tr(e.power);
  return _ && (c.kind = _), y && (c.cardinality = y), h && (c.flow = h), g && (c.role = g), N && (c.asset = N), k && (c.power = k, c.outputType = c.outputType || k.outputType, pe(k) && c.width === se.width && c.height === se.height && (c.width = U.width, c.height = U.height)), c;
}
function Jt(e) {
  const t = f(e), r = S(t.width), n = S(t.height);
  if (r == null || n == null || r <= 0 || n <= 0)
    return;
  const o = S(t.offset_x), s = S(t.offset_y);
  return {
    width: r,
    height: n,
    ...o == null ? {} : { offsetX: o },
    ...s == null ? {} : { offsetY: s }
  };
}
function Zt(e) {
  const t = f(e);
  if (Object.keys(t).length)
    return {
      origin: a(t.origin),
      sourceNodeId: a(t.source_node_id),
      syncKey: a(t.sync_key),
      layoutKey: a(t.layout_key),
      visualMode: a(t.visual_mode),
      stylePrompt: a(t.style_prompt),
      aspectRatio: a(t.aspect_ratio)
    };
}
function Ht(e) {
  const t = f(e), r = a(t.source_node_id), n = a(t.item_type), o = a(t.item_id);
  if (!r || !o || ![
    "character",
    "scene",
    "prop",
    "shot_image",
    "shot",
    "speech",
    "subtitle",
    "video_compose"
  ].includes(n))
    return;
  const s = p(t.generated_inputs) ? {
    referenceContent: G(
      t.generated_inputs.reference_content
    ),
    visualContext: typeof t.generated_inputs.visual_context == "string" ? t.generated_inputs.visual_context : void 0,
    voice: typeof t.generated_inputs.voice == "string" ? t.generated_inputs.voice : void 0
  } : void 0;
  return {
    sourceNodeId: r,
    itemType: n,
    itemId: o,
    generatedPrompt: a(t.generated_prompt),
    generatedInputs: s,
    dependencyNodeIds: q(t.dependency_node_ids),
    referenceNodeIds: q(t.reference_node_ids),
    externalReferenceAssetIds: Pe(t.external_reference_asset_ids),
    shotId: a(t.shot_id),
    shotImageMode: Se(t.shot_image_mode),
    frameRole: Ie(t.frame_role),
    frameMediaItems: be(t.frame_media_items),
    imageSequenceFrames: we(
      t.image_sequence_frames
    ),
    speechId: a(t.speech_id),
    speechIds: q(t.speech_ids),
    characterId: a(t.character_id),
    speechKind: a(t.speech_kind),
    speakerMode: a(t.speaker_mode),
    startTime: S(t.start_time),
    shotDuration: S(t.shot_duration),
    requiredDurationValues: he(
      t.required_duration_values
    ),
    continuityAnchor: a(t.continuity_anchor),
    sharedEndShotId: a(t.shared_end_shot_id),
    sharedStartShotId: a(t.shared_start_shot_id),
    cameraAnchorShotId: a(t.camera_anchor_shot_id),
    optional: t.optional === !0 || t.optional === 1 || String(t.optional || "").toLowerCase() === "true"
  };
}
function Xt(e) {
  const t = f(e), r = d(t.id), n = a(t.key), o = a(t.name);
  if (!(!r && !n && !o))
    return {
      id: r,
      key: n,
      name: o,
      goal: a(t.goal)
    };
}
function Qt(e) {
  const t = f(e), r = d(t.id), n = a(t.name);
  if (!(!r && !n))
    return {
      id: r,
      name: n,
      role_type: a(t.role_type),
      agent_id: d(t.agent_id)
    };
}
function er(e) {
  const t = f(e), r = d(t.id);
  if (r)
    return {
      id: r,
      project_id: 0,
      body_id: 0,
      team_id: 0,
      flow_id: 0,
      asset_cate_id: d(t.asset_cate_id),
      name: a(t.name),
      kind: a(t.kind),
      role: a(t.role),
      version_id: d(t.version_id),
      sort: 0
    };
}
function tr(e) {
  const t = f(e), r = d(t.id), n = a(t.key);
  if (!(!r && !n))
    return je({
      ...t,
      id: r,
      key: n,
      name: a(t.name)
    });
}
function Ee(e) {
  const t = f(e);
  if (!Object.keys(t).length)
    return;
  const r = a(t.storyboardGridLayout);
  return {
    prompt: a(t.prompt),
    storyboardPromptOverride: a(t.storyboardPromptOverride),
    promptContent: G(t.promptContent),
    paramValues: f(t.paramValues),
    paramBindings: Ze(t.paramBindings),
    selectedTargetId: d(t.selectedTargetId),
    videoComposition: ye(t.videoComposition),
    storyboardReferences: me(
      t.storyboardReferences
    ),
    storyboardWorkType: sr(t.storyboardWorkType),
    storyboardLyricsSourceNodeId: a(t.storyboardLyricsSourceNodeId),
    minShotDuration: le(t.minShotDuration),
    storyboardRangeStartMs: de(
      t.storyboardRangeStartMs,
      !0
    ),
    storyboardRangeEndMs: de(
      t.storyboardRangeEndMs,
      !1
    ),
    storyboardGridLayout: r ? fe(r) : void 0,
    multiImageMode: or(t.multiImageMode),
    mediaSelections: Object.fromEntries(
      Object.entries(f(t.mediaSelections)).flatMap(([n, o]) => {
        const s = G(o);
        return s ? [[n, s]] : [];
      })
    )
  };
}
function rr(e) {
  return Ee(e) || {
    prompt: "",
    paramValues: {},
    selectedTargetId: 0
  };
}
function An(e) {
  const t = rr(e), r = nr(t.promptContent);
  return r ? { ...t, prompt: r } : t;
}
function xn(e) {
  return JSON.stringify([
    e.prompt,
    e.storyboardPromptOverride || "",
    e.promptContent || null,
    e.paramValues || {},
    e.paramBindings || {},
    e.selectedTargetId || 0,
    e.storyboardReferences || [],
    e.storyboardWorkType || "",
    e.storyboardLyricsSourceNodeId || "",
    e.minShotDuration || "",
    e.storyboardRangeStartMs ?? "",
    e.storyboardRangeEndMs ?? "",
    e.storyboardGridLayout || "",
    e.multiImageMode || "",
    e.mediaSelections || {}
  ]);
}
function Rn(e) {
  return JSON.stringify(
    (e?.parts || []).filter((t) => t.type === "reference")
  );
}
function nr(e) {
  return e?.parts?.some((t) => t.type === "reference") ? e.parts.map((t) => {
    if (t.type === "text")
      return t.text;
    const r = String(t.label || "").trim();
    return r.startsWith("@") ? r : `@${r}`;
  }).join("") : "";
}
function or(e) {
  const t = a(e);
  return t === "per_image" || t === "shared_reference" ? t : void 0;
}
function ir(e) {
  const t = f(e);
  if (Object.keys(t).length)
    return Ee({
      prompt: t.prompt,
      storyboardPromptOverride: t.storyboard_prompt_override,
      promptContent: t.prompt_content,
      paramValues: t.param_values,
      paramBindings: t.param_bindings,
      selectedTargetId: t.selected_target_id,
      videoComposition: t.video_composition,
      storyboardReferences: t.storyboard_references,
      storyboardWorkType: t.storyboard_work_type,
      storyboardLyricsSourceNodeId: t.storyboard_lyrics_source_node_id,
      minShotDuration: t.min_shot_duration,
      storyboardRangeStartMs: t.storyboard_range_start_ms,
      storyboardRangeEndMs: t.storyboard_range_end_ms,
      storyboardGridLayout: t.storyboard_grid_layout,
      multiImageMode: t.multi_image_mode,
      mediaSelections: t.media_selections
    });
}
function sr(e) {
  const t = a(e);
  return Y(t) ? t : void 0;
}
function de(e, t) {
  const r = S(e);
  if (!(r == null || !Number.isInteger(r) || r < (t ? 0 : 1)))
    return r;
}
function G(e) {
  const t = f(e), r = Array.isArray(t.parts) ? t.parts.filter((n) => {
    const o = f(n);
    return o.type === "text" || o.type === "reference";
  }) : [];
  if (!(Number(t.version) !== 1 || r.length === 0))
    return { version: 1, parts: r };
}
function ar(e) {
  const t = f(e);
  if (Object.keys(t).length)
    return {
      run_id: d(t.run_id),
      request_id: a(t.request_id),
      flow_run_id: d(t.flow_run_id),
      node_run_id: d(t.node_run_id),
      asset_id: d(t.asset_id),
      version_id: d(t.version_id),
      release_id: d(t.release_id),
      role: a(t.role),
      status: a(t.status),
      updated_at: a(t.updated_at)
    };
}
function dr(e) {
  const t = a(e.from), r = a(e.to);
  if (!t || !r)
    return null;
  const n = a(e.purpose);
  return {
    id: a(e.id) || `edge-${t}-${r}`,
    from: t,
    to: r,
    logicalFrom: a(e.logical_from) || void 0,
    logicalTo: a(e.logical_to) || void 0,
    purpose: n === "media" || n === "structure" || n === "dependency" ? n : void 0,
    executionMode: a(e.execution_mode) === "manual" ? "manual" : void 0,
    mediaUsage: a(e.media_usage) || void 0
  };
}
function cr(e) {
  const t = f(e), r = {};
  return t.x != null && (r.x = d(t.x)), t.y != null && (r.y = d(t.y)), t.zoom != null && (r.zoom = d(t.zoom)), r;
}
function ur(e) {
  return new Set(e.output_asset_cate_ids);
}
function _r(e) {
  switch (e) {
    case "image":
      return "生图能力";
    case "video":
      return "生视频能力";
    case "audio":
      return "生音频能力";
    default:
      return "文生文能力";
  }
}
function De(e, t) {
  switch (e) {
    case "agent":
      return { width: 154, height: 154 };
    case "flow":
      return { width: 210, height: 160 };
    case "function":
      return { width: 128, height: 46 };
    case "group":
      return { ...et };
    case "power":
      return pr(t);
    default:
      return { width: 250, height: 170 };
  }
}
function pr(e) {
  if (ue(e))
    return fr();
  if (Ke(e))
    return { ...Mt };
  if (pe(e))
    return { ...U };
  const t = lr(e);
  return t || { ...Rt };
}
function fr(e) {
  return {
    ...ae,
    height: xt(e) ? 210 : ae.height
  };
}
function lr(e) {
  const t = Number(e?.output?.defaultWidth || 0), r = Number(e?.output?.defaultHeight || 0);
  return t > 0 && r > 0 ? { width: t, height: r } : null;
}
function mr(e) {
  return De(
    e.type,
    e.power || {
      kind: String(e.kind || ""),
      outputType: e.outputType || ""
    }
  );
}
function yr(e) {
  if (e.sizeMode === "manual")
    return !1;
  const t = mr(e);
  return e.width === t.width && e.height === t.height;
}
function Mn(e) {
  return e.sizeMode === "auto" || yr(e);
}
function q(e) {
  return Array.isArray(e) ? e.map(a).filter(Boolean) : [];
}
function Pe(e) {
  if (!Array.isArray(e))
    return [];
  const t = [], r = /* @__PURE__ */ new Set();
  for (const n of e) {
    const o = d(n);
    !o || o <= 0 || r.has(o) || (r.add(o), t.push(o));
  }
  return t;
}
function v(e) {
  return Array.isArray(e) ? e.filter(p) : [];
}
function f(e) {
  return p(e) ? e : {};
}
function a(e) {
  return e == null ? "" : String(e).trim();
}
function qe(e) {
  return {
    asset_cate_id: Number(e.assetCateId || 0),
    next_node_no: Math.max(1, Number(e.nextNodeNo || 1)),
    nodes: e.nodes.map(gr),
    edges: e.edges.map((t) => ({
      id: t.id,
      from: t.from,
      to: t.to,
      ...t.logicalFrom ? { logical_from: t.logicalFrom } : {},
      ...t.logicalTo ? { logical_to: t.logicalTo } : {},
      ...t.purpose ? { purpose: t.purpose } : {},
      ...t.executionMode === "manual" ? { execution_mode: "manual" } : {},
      ...t.mediaUsage ? { media_usage: t.mediaUsage } : {}
    })),
    viewport: {
      ...e.viewport.x == null ? {} : { x: e.viewport.x },
      ...e.viewport.y == null ? {} : { y: e.viewport.y },
      ...e.viewport.zoom == null ? {} : { zoom: e.viewport.zoom }
    }
  };
}
function gr(e) {
  const t = {
    id: e.id,
    type: e.type,
    title: e.title,
    subtitle: e.subtitle,
    description: e.description,
    x: e.x,
    y: e.y,
    width: e.width,
    height: e.height
  };
  if (O(t, "node_no", e.nodeNo), e.titleMode && (t.title_mode = e.titleMode), e.sizeMode && (t.size_mode = e.sizeMode), I(t, "group_id", e.groupId), e.group) {
    const i = {};
    I(i, "origin", e.group.origin), I(i, "source_node_id", e.group.sourceNodeId), I(i, "sync_key", e.group.syncKey), I(i, "layout_key", e.group.layoutKey), I(i, "visual_mode", e.group.visualMode), I(i, "style_prompt", e.group.stylePrompt), I(i, "aspect_ratio", e.group.aspectRatio), Object.keys(i).length > 0 && (t.group = i);
  }
  if (e.storyboardItem) {
    const i = e.storyboardItem, u = Se(i.shotImageMode), c = Ie(i.frameRole), _ = be(
      i.frameMediaItems
    ), y = we(
      i.imageSequenceFrames
    ), h = he(
      i.requiredDurationValues
    );
    t.storyboard_item = {
      source_node_id: i.sourceNodeId,
      item_type: i.itemType,
      item_id: i.itemId,
      ...i.generatedPrompt ? { generated_prompt: i.generatedPrompt } : {},
      ...i.generatedInputs ? {
        generated_inputs: {
          reference_content: i.generatedInputs.referenceContent,
          visual_context: i.generatedInputs.visualContext,
          voice: i.generatedInputs.voice
        }
      } : {},
      dependency_node_ids: i.dependencyNodeIds || [],
      reference_node_ids: i.referenceNodeIds || [],
      external_reference_asset_ids: i.externalReferenceAssetIds || [],
      ...i.shotId ? { shot_id: i.shotId } : {},
      ...u ? { shot_image_mode: u } : {},
      ...c ? { frame_role: c } : {},
      ..._.length ? {
        frame_media_items: _.map((g) => ({
          frame_role: g.frameRole,
          media_index: g.mediaIndex
        }))
      } : {},
      ...y.length ? { image_sequence_frames: y } : {},
      ...i.speechId ? { speech_id: i.speechId } : {},
      ...i.speechIds?.length ? { speech_ids: i.speechIds } : {},
      ...i.speechLineId ? { speech_line_id: i.speechLineId } : {},
      ...i.speechNodeId ? { speech_node_id: i.speechNodeId } : {},
      ...i.masterLines?.length ? {
        master_lines: i.masterLines.map((g) => ({
          line_id: g.lineId,
          shot_id: g.shotId,
          text: g.text,
          ...Number.isFinite(g.startTime) ? { start_time: g.startTime } : {},
          ...g.speakerMode ? { speaker_mode: g.speakerMode } : {}
        }))
      } : {},
      ...i.characterId ? { character_id: i.characterId } : {},
      ...i.speechKind ? { speech_kind: i.speechKind } : {},
      ...i.speakerMode ? { speaker_mode: i.speakerMode } : {},
      ...Number.isFinite(i.startTime) ? { start_time: i.startTime } : {},
      ...Number.isFinite(i.shotDuration) ? { shot_duration: i.shotDuration } : {},
      ...h.length > 0 ? { required_duration_values: h } : {},
      ...i.sharedEndShotId ? { shared_end_shot_id: i.sharedEndShotId } : {},
      ...i.sharedStartShotId ? { shared_start_shot_id: i.sharedStartShotId } : {},
      ...i.cameraAnchorShotId ? { camera_anchor_shot_id: i.cameraAnchorShotId } : {},
      ...i.continuityAnchor ? { continuity_anchor: i.continuityAnchor } : {},
      ...i.optional ? { optional: !0 } : {}
    };
  }
  I(
    t,
    "storyboard_materialized_signature",
    e.storyboardMaterializedSignature
  ), O(
    t,
    "storyboard_frame_plan_version",
    ge(e.storyboardFramePlanVersion)
  ), O(t, "asset_cate_id", e.assetCateId), I(t, "kind", e.kind), I(t, "output_type", e.outputType), I(t, "cardinality", e.cardinality), O(t, "count", e.count), e.flow && (t.flow = {
    id: e.flow.id,
    key: e.flow.key,
    name: e.flow.name,
    goal: e.flow.goal
  }), e.role && (t.role = {
    id: e.role.id,
    name: e.role.name,
    role_type: e.role.role_type,
    agent_id: e.role.agent_id
  }), e.asset && (t.asset = {
    id: e.asset.id,
    name: e.asset.name,
    kind: e.asset.kind,
    role: e.asset.role,
    asset_cate_id: e.asset.asset_cate_id,
    version_id: e.asset.version_id
  }), e.power && (t.power = {
    id: e.power.id,
    key: e.power.key,
    name: e.power.name,
    kind: e.power.kind,
    icon: e.power.icon,
    output_type: e.power.outputType,
    output: br(e.power.output)
  }), e.functionOption && (t.function_option = {
    key: e.functionOption.key,
    label: e.functionOption.label,
    description: e.functionOption.description
  });
  const r = wr(e.composerDraft);
  r && (t.composer_draft = r);
  const n = vr(e.resultRef);
  n && (t.result_ref = n), e.runTiming?.startedAt && e.runTiming.finishedAt && (t.run_timing = {
    started_at: e.runTiming.startedAt,
    finished_at: e.runTiming.finishedAt
  }), !(Number(n?.asset_id || 0) > 0 && Number(n?.version_id || 0) > 0) && e.resultOutput != null && C(e.resultOutput) && (t.result_output = e.resultOutput);
  const s = hr(e.resultView);
  return s && (t.result_view = s), ke(e.runError) || I(t, "run_error", e.runError), e.local != null && (t.local = e.local), t;
}
function hr(e) {
  if (!e)
    return;
  const t = S(e.width), r = S(e.height);
  if (t == null || r == null || t <= 0 || r <= 0)
    return;
  const n = { width: t, height: r }, o = S(e.offsetX), s = S(e.offsetY);
  return o != null && (n.offset_x = o), s != null && (n.offset_y = s), n;
}
function wr(e) {
  if (!p(e))
    return null;
  const t = {};
  I(t, "prompt", e.prompt), I(t, "storyboard_prompt_override", e.storyboardPromptOverride);
  const r = Ir(e.promptContent);
  r && C(r) && (t.prompt_content = r), O(t, "selected_target_id", e.selectedTargetId);
  const n = Sr(e.paramValues);
  n && (t.param_values = n);
  const o = Qe(e.paramBindings);
  o && (t.param_bindings = o);
  const s = ye(e.videoComposition);
  s && C(s) && (t.video_composition = s);
  const i = me(
    e.storyboardReferences
  );
  i.length > 0 && C(i) && (t.storyboard_references = i), Y(e.storyboardWorkType) && (t.storyboard_work_type = e.storyboardWorkType), I(
    t,
    "storyboard_lyrics_source_node_id",
    e.storyboardLyricsSourceNodeId
  );
  const u = le(e.minShotDuration);
  u != null && (t.min_shot_duration = u);
  const c = S(e.storyboardRangeStartMs);
  c != null && Number.isInteger(c) && c >= 0 && (t.storyboard_range_start_ms = c);
  const _ = S(e.storyboardRangeEndMs);
  return _ != null && Number.isInteger(_) && _ > 0 && (t.storyboard_range_end_ms = _), e.storyboardGridLayout && (t.storyboard_grid_layout = fe(
    e.storyboardGridLayout
  )), (e.multiImageMode === "per_image" || e.multiImageMode === "shared_reference") && (t.multi_image_mode = e.multiImageMode), e.mediaSelections && Object.keys(e.mediaSelections).length && (t.media_selections = e.mediaSelections), Object.keys(t).length ? t : null;
}
function br(e) {
  if (e)
    return {
      key: e.key,
      name: e.name,
      allowed_kinds: e.allowedKinds,
      view_mode: e.viewMode,
      default_width: e.defaultWidth,
      default_height: e.defaultHeight,
      structured: e.structured,
      sort: e.sort
    };
}
function Ir(e) {
  if (!(!p(e) || Number(e.version || 0) !== 1 || !Array.isArray(e.parts)))
    return e;
}
function Sr(e) {
  if (!p(e))
    return null;
  const t = {};
  for (const [r, n] of Object.entries(e))
    kr(n) || C(n) && (t[r] = n);
  return Object.keys(t).length ? t : null;
}
function kr(e) {
  return p(e) ? !!(e.file || e.blob || e.preview || e.progress != null || e.uploading != null) : !1;
}
function vr(e) {
  if (!p(e))
    return null;
  const t = {};
  for (const r of [
    "run_id",
    "request_id",
    "flow_run_id",
    "node_run_id",
    "asset_id",
    "version_id",
    "release_id",
    "role",
    "status",
    "updated_at"
  ]) {
    const n = e[r];
    n != null && C(n) && (t[r] = n);
  }
  return Object.keys(t).length ? t : null;
}
function I(e, t, r) {
  typeof r == "string" && r.trim() && (e[t] = r);
}
function O(e, t, r) {
  const n = Number(r || 0);
  n > 0 && (e[t] = n);
}
function C(e) {
  return e == null || ["string", "number", "boolean"].includes(typeof e) ? !0 : Array.isArray(e) ? e.every(C) : p(e) ? Object.values(e).every(C) : !1;
}
await window.DeverFront?.ensureCompat?.(["@/lib/request"]);
const B = window.DeverFront?.sdk?.getCompatModule("@/lib/request");
if (!B || Object.keys(B).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/lib/request");
const l = B.joinSiteApi, m = B.request;
async function jn(e, t = 0, r = 0) {
  const n = await m(l("workspace/bootstrap"), "get", {
    project_id: e,
    canvas_id: t,
    asset_cate_id: r
  });
  return jt(
    M(n, "加载创作空间失败")
  );
}
async function zn(e) {
  const t = await m(l("workspace/story_setting_image"), "post", {
    project_id: e.projectId,
    canvas_id: e.canvasId,
    node_id: e.nodeId,
    asset_id: e.assetId,
    version_id: e.versionId,
    request_id: e.requestId
  });
  return j(t, "替换设定形象失败", "替换结果为空");
}
async function On(e) {
  const t = await m(l("workspace/canvas"), "get", {
    project_id: e.projectId,
    canvas_id: e.canvasId,
    asset_cate_id: e.assetCateId || 0
  }), r = b(t, "加载分类画布失败"), n = r.assets || {}, o = Array.isArray(n.items) ? n.items : Array.isArray(n) ? n : [];
  return {
    canvas: Z(r.canvas, e.assetCateId || 0),
    assets: o.map(H),
    canvasList: Array.isArray(r.canvas_list) ? r.canvas_list.map(W) : []
  };
}
function P(e) {
  const t = p(e) ? e : {}, r = p(t.canvas) ? t.canvas : null;
  return {
    canvas: r && Array.isArray(r.nodes) ? Z(r) : void 0,
    canvasList: Array.isArray(t.canvas_list) ? t.canvas_list.map(W) : [],
    activeCanvasId: Number(t.active_canvas_id || 0) || void 0
  };
}
async function Tn(e) {
  const t = await m(l("workspace/canvas_create"), "post", {
    project_id: e.projectId,
    asset_cate_id: e.assetCateId,
    name: e.name || ""
  });
  return P(
    b(t, "创建画布失败")
  );
}
async function En(e) {
  const t = await m(l("workspace/canvas_rename"), "post", {
    project_id: e.projectId,
    canvas_id: e.canvasId,
    name: e.name
  });
  return P(
    b(t, "重命名画布失败")
  );
}
async function Dn(e) {
  const t = await m(
    l("workspace/canvas_reorder"),
    "post",
    {
      project_id: e.projectId,
      asset_cate_id: e.assetCateId,
      canvas_ids: e.canvasIds
    }
  );
  return P(
    b(t, "调整画布顺序失败")
  );
}
async function Pn(e) {
  const t = await m(l("workspace/canvas_delete"), "post", {
    project_id: e.projectId,
    canvas_id: e.canvasId
  });
  return P(
    b(t, "删除画布失败")
  );
}
async function qn(e) {
  const t = await m(l("workspace/canvas_deleted"), "get", {
    project_id: e.projectId,
    asset_cate_id: e.assetCateId
  }), r = b(t, "加载已删除画布失败");
  return Array.isArray(r.items) ? r.items.map(W) : [];
}
async function Bn(e) {
  const t = await m(
    l("workspace/canvas_restore"),
    "post",
    {
      project_id: e.projectId,
      canvas_id: e.canvasId
    }
  );
  return P(
    b(t, "恢复画布失败")
  );
}
async function Vn(e) {
  const t = await m(l("project/canvas_config"), "get", {
    project_id: e
  });
  return Dt(
    M(t, "加载能力列表失败")
  );
}
async function Wn(e) {
  const t = await m(
    l("project/canvas_power_form"),
    "get",
    {
      project_id: e.projectId,
      flow_id: e.flowId || 0,
      power_id: e.powerId,
      power_key: e.powerKey,
      target_id: e.targetId || 0
    }
  );
  return Cr(
    M(t, "加载能力参数失败")
  );
}
async function Fn(e) {
  const t = qe(e.canvas), r = e.canvas.nodes.find(
    (c) => c.id === e.startNodeId
  ), n = r?.group?.origin === "script" ? r.group : e.canvas.nodes.find((c) => c.id === r?.groupId)?.group, o = e.executionScope === "storyboard_frame" ? r?.id : r?.storyboardItem?.sourceNodeId || (n?.origin === "script" ? n.sourceNodeId : void 0), s = e.canvas.nodes.find(
    (c) => c.id === o
  ), i = [
    s?.asset?.version?.content,
    s?.resultOutput
  ].find((c) => {
    const _ = Ue(c);
    return _ && Ge(_);
  });
  if (i != null) {
    const c = t.nodes.find((_) => _.id === o);
    c && (c.result_output = i);
  }
  const u = await m(
    l("workspace/canvas_execute"),
    "post",
    {
      project_id: e.projectId,
      canvas_id: e.canvasId,
      asset_cate_id: e.assetCateId,
      start_node_id: e.startNodeId,
      request_id: e.requestId || "",
      single_node: !!e.singleNode,
      target_node_ids: e.targetNodeIds || [],
      execution_scope: e.executionScope || "",
      canvas: t,
      input: e.runInput || {}
    }
  );
  return b(u, "画布运行失败");
}
async function Ln(e) {
  const t = await m(
    l("workspace/canvas_node_title"),
    "post",
    {
      project_id: e.projectId,
      node_key: e.nodeKey,
      version_id: e.versionId,
      prompt: e.prompt || ""
    },
    { reportError: !1 }
  ), r = b(t, "生成节点标题失败");
  return {
    nodeKey: String(r.node_key || e.nodeKey),
    versionId: Number(r.version_id || e.versionId || 0),
    title: String(r.title || "").trim()
  };
}
function j(e, t, r) {
  const n = b(e, t).asset;
  if (!n)
    throw new Error(r);
  return H(n);
}
async function ce(e) {
  const t = await m(
    l("workspace/canvas_execution_list"),
    "get",
    {
      project_id: e.projectId,
      canvas_id: e.canvasId || 0,
      scope: e.scope,
      asset_cate_id: e.assetCateId || 0,
      run_ids: (e.runIds || []).filter((n) => n > 0).join(","),
      before_id: e.beforeId || 0,
      limit: e.limit || 20,
      summary_only: e.summaryOnly ? 1 : 0
    },
    // 恢复观察自行重试，历史列表在画布面板显示错误。
    { reportError: !1 }
  ), r = b(t, "读取画布运行记录失败");
  return {
    count: Number(r.count || 0),
    items: Array.isArray(r.items) ? r.items : [],
    hasMore: !!r.has_more,
    beforeId: Number(r.before_id || 0)
  };
}
async function Kn(e, t) {
  const r = [...new Set((e.runIds || []).filter((i) => i > 0))], n = [], o = 50;
  if (r.length > 0) {
    for (let i = 0; i < r.length; i += o) {
      t?.throwIfAborted();
      const u = await ce({
        ...e,
        runIds: r.slice(i, i + o),
        limit: o
      });
      t?.throwIfAborted(), n.push(...u.items);
    }
    return n;
  }
  let s = e.beforeId || 0;
  for (; ; ) {
    t?.throwIfAborted();
    const i = await ce({ ...e, beforeId: s, limit: o });
    if (t?.throwIfAborted(), n.push(...i.items), !i.hasMore) return n;
    if (i.beforeId <= 0 || s > 0 && i.beforeId >= s)
      throw new Error("读取画布运行记录的分页位置无效");
    s = i.beforeId;
  }
}
async function $n(e) {
  const t = Number(e.executionId || 0), r = String(e.requestId || "").trim(), n = Number(e.runId || 0), o = await m(
    l("workspace/canvas_execution"),
    "get",
    {
      project_id: e.projectId,
      execution_id: t,
      request_id: t > 0 ? "" : r,
      run_id: t > 0 || r ? 0 : n
    },
    { reportError: !1 }
  );
  return b(o, "读取画布运行详情失败");
}
async function Un(e) {
  const t = await m(l("run/approval"), "post", {
    project_id: e.projectId,
    run_id: e.runId,
    request_id: e.requestId,
    node_key: e.nodeKey,
    approval_id: e.approvalId || 0,
    data: e.feedback || {},
    decision: e.decision || "approved",
    comment: e.comment || ""
  });
  return M(t, "继续画布运行失败");
}
async function Gn(e) {
  const t = await m(
    l("run/status"),
    "get",
    {
      project_id: e.projectId,
      run_id: e.runId || 0,
      request_id: e.requestId || "",
      view: "summary"
    },
    { reportError: e.reportError }
  );
  return M(t, "读取流程状态失败");
}
async function Yn(e) {
  const t = await m(
    l("run/stop"),
    "post",
    {
      project_id: e.projectId,
      run_id: e.runId || 0,
      request_id: e.requestId || ""
    },
    { reportError: e.reportError }
  );
  return b(t, "停止画布运行失败");
}
async function Jn(e, t) {
  const r = await m(
    l("workspace/canvas_stop_all"),
    "post",
    { project_id: e, canvas_id: t }
  ), n = b(r, "停止全部画布运行失败");
  return {
    count: Number(n.count || 0),
    stoppedCount: Number(n.stopped_count || 0),
    failedCount: Number(n.failed_count || 0),
    items: Array.isArray(n.items) ? n.items : []
  };
}
async function Zn(e) {
  const t = await m(l("run/interaction"), "post", {
    project_id: e.projectId,
    run_id: e.runId,
    node_run_id: e.nodeRunId || 0,
    interaction_id: e.interactionId,
    data: e.data
  });
  return M(t, "提交信息失败");
}
async function Hn(e) {
  const t = await m(
    l("project/update_asset_version"),
    "post",
    {
      project_id: e.projectId,
      asset_id: e.assetId,
      version_id: e.versionId,
      expected_updated_at: e.expectedUpdatedAt || "",
      request_id: e.requestId || "",
      save_mode: e.saveMode || "",
      content: e.content
    }
  );
  return j(
    t,
    "保存资产版本失败",
    "资产版本保存结果为空"
  );
}
async function Xn(e) {
  const t = await m(
    l("project/restore_asset_version"),
    "post",
    {
      project_id: e.projectId,
      asset_id: e.assetId,
      version_id: e.versionId,
      request_id: e.requestId,
      node_key: e.nodeKey
    }
  );
  return j(
    t,
    "恢复资产版本失败",
    "资产版本恢复结果为空"
  );
}
async function Qn(e) {
  const t = await m(
    l("project/confirm_storyboard"),
    "post",
    {
      project_id: e.projectId,
      asset_id: e.assetId,
      version_id: e.versionId,
      expected_updated_at: e.expectedUpdatedAt,
      production_plan: e.productionPlan
    }
  );
  return j(t, "确认分镜失败", "确认分镜结果为空");
}
async function eo(e) {
  const t = await m(
    l("project/create_storyboard_revision"),
    "post",
    {
      project_id: e.projectId,
      asset_id: e.assetId,
      version_id: e.versionId,
      expected_current_version_id: e.expectedCurrentVersionId,
      request_id: e.requestId,
      node_key: e.nodeKey
    }
  );
  return j(
    t,
    "创建分镜修订稿失败",
    "创建分镜修订稿结果为空"
  );
}
async function to(e) {
  const t = await m(
    l("project/asset_detail"),
    "get",
    {
      project_id: e.projectId,
      asset_id: e.assetId,
      current_only: e.currentOnly ? 1 : 0
    },
    { reportError: e.reportError }
  ), r = b(t, "读取资产详情失败"), n = r.asset;
  if (!n)
    throw new Error("资产详情为空");
  const o = Q(r.versions);
  return {
    asset: H(n),
    versions: o,
    versionTotal: Number(r.version_total || o.length),
    hasMore: !!r.has_more
  };
}
async function ro(e) {
  const t = await m(
    l("project/asset_versions"),
    "get",
    {
      project_id: e.projectId,
      asset_id: e.assetId,
      page: e.page,
      page_size: e.pageSize || 20
    },
    { reportError: e.reportError }
  ), r = b(t, "读取资产版本失败"), n = Q(r.items);
  return {
    items: n,
    page: Number(r.page || e.page || 1),
    pageSize: Number(r.page_size || e.pageSize || 20),
    total: Number(r.total || n.length),
    hasMore: !!r.has_more
  };
}
async function no(e) {
  const t = await m(
    l("project/asset_version_detail"),
    "get",
    {
      project_id: e.projectId,
      asset_id: e.assetId,
      version_id: e.versionId
    },
    { reportError: e.reportError }
  ), r = b(t, "读取历史版本失败").version, n = X(
    r && typeof r == "object" && !Array.isArray(r) ? r : {}
  );
  if (!n?.id)
    throw new Error("历史版本内容为空");
  return n;
}
function Nr(e) {
  const t = {
    project_id: e.projectId,
    canvas_id: e.canvasId || 0,
    asset_cate_id: e.assetCateId,
    name: e.name,
    kind: e.kind,
    content: e.content,
    request_id: e.requestId || ""
  };
  if (e.runId && (t.run_id = e.runId), e.nodeRunId && (t.node_run_id = e.nodeRunId), e.releaseId && (t.release_id = e.releaseId), e.nodeKey && (t.node_key = e.nodeKey), e.source) {
    const r = e.source;
    r.sourceKey && (t.source_key = r.sourceKey), r.sourceRunId && (t.source_run_id = r.sourceRunId), r.sourceNodeRunId && (t.source_node_run_id = r.sourceNodeRunId), r.sourceAssetId && (t.source_asset_id = r.sourceAssetId), r.sourceVersionId && (t.source_version_id = r.sourceVersionId), r.sourceReleaseId && (t.source_release_id = r.sourceReleaseId), r.sourceRequestId && (t.source_request_id = r.sourceRequestId), r.sourceNodeKey && (t.source_node_key = r.sourceNodeKey), r.sourceNodeType && (t.source_node_type = r.sourceNodeType), r.sourceStatus && (t.source_status = r.sourceStatus);
  }
  return t;
}
async function Be(e, t) {
  const r = await m(l("project/save_asset"), "post", {
    ...Nr(t),
    role: e
  });
  return j(r, "保存资产失败", "保存资产结果为空");
}
function oo(e) {
  return Be("work", e);
}
function io(e) {
  return Be("material", e);
}
async function so(e) {
  const t = await m(
    l("workspace/canvas"),
    "post",
    {
      project_id: e.projectId,
      canvas_id: e.canvasId,
      asset_cate_id: e.assetCateId,
      canvas_baseline: e.baseline,
      canvas: qe(e.canvas)
    },
    // 保存状态、首次失败和重试由 useCanvasAutosave 统一处理。
    { reportError: !1 }
  ), r = b(t, "保存画布失败"), n = r.canvas_baseline;
  if (typeof n != "string" || !n)
    throw new Error("保存画布响应缺少版本信息");
  return {
    canvasId: Number(r.canvas_id || e.canvasId || 0),
    assetCateId: Number(r.asset_cate_id || e.assetCateId || 0),
    updatedAt: String(r.updated_at || e.canvas.updatedAt || ""),
    baseline: n
  };
}
function Cr(e) {
  const t = p(e) ? e : {}, r = p(t.power) ? t.power : {}, n = p(r.output) ? r.output : {}, o = Mr(
    t.storyboard_work_types
  ), s = jr(
    t.storyboard_reference_purposes,
    o
  ), i = Ye(
    t.storyboard_min_shot_durations
  ), u = String(r.output_type || r.outputType || "").trim(), c = String(
    n.view_mode || n.viewMode || ""
  ).trim();
  if ((u === "storyboard" || c === "storyboard") && (o.length === 0 || s.length === 0 || i.length === 0))
    throw new Error("分镜作品类型、参考用途或最短时长注册信息缺失");
  const _ = new Set(
    s.map((y) => y.key)
  );
  if (o.some(
    (y) => y.required_reference_purposes.some(
      (h) => !_.has(h)
    )
  ))
    throw new Error("分镜作品类型引用了未知的参考用途");
  return {
    ...t,
    sources: Ar(t.sources),
    params: Array.isArray(t.params) ? t.params : [],
    selected_target_id: Number(t.selected_target_id || 0),
    source_rule: Number(t.source_rule || 0),
    primary_param_key: String(t.primary_param_key || ""),
    storyboard_work_types: o,
    storyboard_reference_purposes: s,
    storyboard_min_shot_durations: i
  };
}
function Ar(e) {
  return Array.isArray(e) ? e.map((t) => {
    const r = p(t) ? t : {}, n = p(r.supported_options) ? Object.fromEntries(
      Object.entries(r.supported_options).map(([o, s]) => [o.trim(), T(s)]).filter(([o, s]) => o !== "" && s.length > 0)
    ) : void 0;
    return {
      ...r,
      supported_options: n && Object.keys(n).length > 0 ? n : void 0
    };
  }) : [];
}
const xr = /* @__PURE__ */ new Set(["image", "video", "audio"]), Rr = /* @__PURE__ */ new Set([
  "global",
  "material",
  "shot",
  "composition",
  "context"
]);
function Mr(e) {
  if (!Array.isArray(e))
    return [];
  const t = /* @__PURE__ */ new Set();
  return e.map((r) => {
    const n = p(r) ? r : {}, o = String(n.key || "").trim().toLowerCase();
    if (!Y(o) || t.has(o))
      throw new Error("分镜作品类型注册信息无效");
    const s = Number(n.sort || 0);
    if (!Number.isInteger(s))
      throw new Error("分镜作品类型注册信息无效");
    return t.add(o), {
      key: o,
      name: String(n.name || "").trim() || o,
      sort: s,
      required_reference_purposes: T(
        n.required_reference_purposes
      )
    };
  }).sort((r, n) => r.sort - n.sort);
}
function jr(e, t) {
  if (!Array.isArray(e))
    return [];
  const r = new Set(t.map((o) => o.key)), n = /* @__PURE__ */ new Set();
  return e.map((o) => {
    const s = p(o) ? o : {}, i = String(s.key || "").trim(), u = T(s.media_kinds), c = String(
      s.scope || ""
    ).trim(), _ = T(
      s.work_types
    ), y = T(
      s.default_media_kinds
    ), h = String(s.material_type || "").trim(), g = Number(s.max_count || 0), N = Number(s.sort || 0);
    if (!i || n.has(i) || u.length === 0 || u.some(
      (k) => !xr.has(k)
    ) || !Rr.has(c) || _.some((k) => !r.has(k)) || y.some((k) => !u.includes(k)) || c === "material" && h !== "character" && h !== "scene" && h !== "prop" || c !== "material" && h || !Number.isInteger(g) || g < 0 || !Number.isInteger(N))
      throw new Error("分镜参考用途注册信息无效");
    return n.add(i), {
      key: i,
      name: String(s.name || "").trim() || i,
      media_kinds: u,
      work_types: _,
      scope: c,
      material_type: h,
      default_media_kinds: y,
      max_count: g,
      sort: N
    };
  }).sort((o, s) => o.sort - s.sort);
}
function T(e) {
  return Array.isArray(e) ? e.map((t) => String(t || "").trim()).filter(Boolean) : [];
}
export {
  Tt as $,
  yt as A,
  ln as B,
  nn as C,
  tn as D,
  pt as E,
  z as F,
  Gr as G,
  on as H,
  dt as I,
  ct as J,
  ut as K,
  $r as L,
  Ce as M,
  rn as N,
  it as O,
  Jr as P,
  oe as Q,
  Zr as R,
  Yr as S,
  ne as T,
  st as U,
  F as V,
  Ur as W,
  Kr as X,
  an as Y,
  _n as Z,
  pr as _,
  Gn as a,
  Nn as a0,
  nt as a1,
  so as a2,
  Br as a3,
  Vr as a4,
  qr as a5,
  Pr as a6,
  Vn as a7,
  jn as a8,
  bn as a9,
  Tn as aA,
  io as aB,
  Kn as aC,
  Ot as aD,
  xe as aE,
  oo as aF,
  yr as aG,
  fr as aH,
  tt as aI,
  mr as aJ,
  Jn as aK,
  Yn as aL,
  zn as aM,
  Ct as aN,
  sn as aO,
  ht as aP,
  un as aQ,
  cn as aR,
  _t as aS,
  V as aT,
  Hr as aU,
  It as aV,
  bt as aW,
  fn as aX,
  Et as aY,
  $n as aZ,
  Pt as aa,
  In as ab,
  Sn as ac,
  kn as ad,
  vn as ae,
  hn as af,
  qn as ag,
  On as ah,
  Cn as ai,
  pn as aj,
  Mn as ak,
  qt as al,
  Ln as am,
  wn as an,
  Zn as ao,
  Un as ap,
  Fn as aq,
  Fr as ar,
  Wr as as,
  Lr as at,
  Qn as au,
  ce as av,
  Bn as aw,
  Pn as ax,
  Dn as ay,
  En as az,
  mn as b,
  eo as c,
  At as d,
  xt as e,
  to as f,
  mt as g,
  en as h,
  dn as i,
  Wn as j,
  no as k,
  ro as l,
  Rn as m,
  An as n,
  rr as o,
  xn as p,
  H as q,
  Xn as r,
  Hn as s,
  Qr as t,
  D as u,
  gn as v,
  yn as w,
  Xr as x,
  A as y,
  E as z
};
