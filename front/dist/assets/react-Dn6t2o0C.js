const n = window.React, v = n.Children, E = n.Component, M = n.Fragment, _ = n.Profiler, O = n.PureComponent, R = n.StrictMode, C = n.Suspense, T = n.cloneElement, I = n.createContext, h = n.createElement, j = n.createRef, x = n.forwardRef, D = n.isValidElement, A = n.lazy, L = n.memo, V = n.startTransition, N = n.use, z = n.useCallback, k = n.useContext, B = n.useDebugValue, F = n.useDeferredValue, G = n.useEffect, K = n.useId, U = n.useImperativeHandle, W = n.useInsertionEffect, Y = n.useLayoutEffect, q = n.useMemo, H = n.useOptimistic, J = n.useReducer, $ = n.useRef, Q = n.useState, X = n.useSyncExternalStore, Z = n.useTransition, ee = n.version, le = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Children: v,
  Component: E,
  Fragment: M,
  Profiler: _,
  PureComponent: O,
  StrictMode: R,
  Suspense: C,
  cloneElement: T,
  createContext: I,
  createElement: h,
  createRef: j,
  default: n,
  forwardRef: x,
  isValidElement: D,
  lazy: A,
  memo: L,
  startTransition: V,
  use: N,
  useCallback: z,
  useContext: k,
  useDebugValue: B,
  useDeferredValue: F,
  useEffect: G,
  useId: K,
  useImperativeHandle: U,
  useInsertionEffect: W,
  useLayoutEffect: Y,
  useMemo: q,
  useOptimistic: H,
  useReducer: J,
  useRef: $,
  useState: Q,
  useSyncExternalStore: X,
  useTransition: Z,
  version: ee
}, Symbol.toStringTag, { value: "Module" })), te = 1, m = 2;
function fe(e) {
  const t = ne(e) ? e : {};
  return {
    id: p(t.id),
    name: oe(t.name || t.value) || "未命名分组",
    type: p(t.type) === m ? m : te,
    status: p(t.status) === 2 ? 2 : 1,
    sort: p(t.sort, 100)
  };
}
function pe(e, t, o) {
  const i = new Map(
    t.filter((r) => r.id > 0).map((r) => [r.id, r])
  ), s = /* @__PURE__ */ new Map(), c = [];
  for (const r of e) {
    const a = i.get(o(r));
    if (a?.status !== 2 && a?.type === m) {
      const u = s.get(a.id) || [];
      u.push(r), s.set(a.id, u);
      continue;
    }
    c.push(r);
  }
  const l = t.filter(
    (r) => r.status !== 2 && r.type === m && (s.get(r.id)?.length || 0) > 0
  ).sort((r, a) => r.sort - a.sort || r.id - a.id).map((r) => ({
    category: r,
    powers: s.get(r.id) || []
  }));
  return { basicPowers: c, groups: l };
}
function me(e) {
  return [
    ...e.basicPowers,
    ...e.groups.flatMap((t) => t.powers)
  ];
}
function ne(e) {
  return !!(e && typeof e == "object" && !Array.isArray(e));
}
function oe(e) {
  return typeof e == "string" ? e.trim() : "";
}
function p(e, t = 0) {
  const o = Number(e);
  return Number.isFinite(o) ? o : t;
}
const se = {
  general: { name: "通用", viewMode: "content" },
  setting: { name: "设定", viewMode: "setting" },
  storyboard: { name: "分镜脚本", viewMode: "storyboard" },
  story: { name: "故事", viewMode: "writing" },
  storyboard_grid: { name: "宫格", viewMode: "storyboard_grid" },
  speech: { name: "语音合成", viewMode: "content" },
  video_compose: { name: "视频合成", viewMode: "video_compose" }
}, re = {
  text: "文本",
  llm: "文本",
  image: "图片",
  audio: "音频",
  music: "音频",
  video: "视频",
  file: "文件",
  mixed: "图文",
  role: "角色",
  multi: "多模态",
  embeddings: "向量",
  workflow: "工作流"
};
function y(e, t = "", o = "") {
  const i = d(e?.kind || t) || "text", s = d(o || e?.outputType) || "general", c = se[s], l = d(e?.output?.key) === s ? e?.output : void 0;
  return {
    outputType: s,
    outputName: i === "text" || i === "llm" || s !== "general" ? String(l?.name || "").trim() || c?.name || s : "",
    kindName: ie(i),
    viewMode: d(l?.viewMode) || c?.viewMode || "content"
  };
}
function ye(e, t = "", o = "") {
  return y(e, t, o).viewMode === "storyboard";
}
function ge(e, t = "", o = "") {
  return y(e, t, o).viewMode === "video_compose";
}
function we(e, t = "", o = "") {
  return y(e, t, o).viewMode === "storyboard_grid";
}
function be(e, t = "") {
  const o = d(e?.kind || t);
  return o === "audio" || o === "music";
}
function ie(e) {
  const t = d(e) || "text";
  return re[t] || "文本";
}
function d(e) {
  return String(e || "").trim().toLowerCase();
}
function Se(e, t = "", o = "") {
  return y(e, t, o).viewMode === "writing";
}
function Pe(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function ve(e) {
  if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
  var t = e.default;
  if (typeof t == "function") {
    var o = function i() {
      var s = !1;
      try {
        s = this instanceof i;
      } catch {
      }
      return s ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments);
    };
    o.prototype = t.prototype;
  } else o = {};
  return Object.defineProperty(o, "__esModule", { value: !0 }), Object.keys(e).forEach(function(i) {
    var s = Object.getOwnPropertyDescriptor(e, i);
    Object.defineProperty(o, i, s.get ? s : {
      enumerable: !0,
      get: function() {
        return e[i];
      }
    });
  }), o;
}
const w = (e) => {
  let t;
  const o = /* @__PURE__ */ new Set(), i = (u, g) => {
    const f = typeof u == "function" ? u(t) : u;
    if (!Object.is(f, t)) {
      const S = t;
      t = g ?? (typeof f != "object" || f === null) ? f : Object.assign({}, t, f), o.forEach((P) => P(t, S));
    }
  }, s = () => t, r = { setState: i, getState: s, getInitialState: () => a, subscribe: (u) => (o.add(u), () => o.delete(u)) }, a = t = e(i, s, r);
  return r;
}, ae = ((e) => e ? w(e) : w), ue = 2;
function Ee(e) {
  return Number(e) === ue;
}
function Me(e, t, o) {
  const i = String(e ?? "").trim(), s = String(t ?? "").trim();
  return i || s || o;
}
function _e() {
  const e = /* @__PURE__ */ new Map();
  return (t, o) => {
    const i = e.get(t);
    if (i)
      return i;
    let s;
    return s = Promise.resolve().then(o).finally(() => {
      e.get(t) === s && e.delete(t);
    }), e.set(t, s), s;
  };
}
const ce = (e) => e;
function de(e, t = ce) {
  const o = n.useSyncExternalStore(
    e.subscribe,
    n.useCallback(() => t(e.getState()), [e, t]),
    () => t(e.getInitialState())
  );
  return n.useDebugValue(o), o;
}
const b = (e) => {
  const t = ae(e), o = (i) => de(t, i);
  return Object.assign(o, t), o;
}, Oe = ((e) => e ? b(e) : b);
export {
  we as A,
  W as B,
  Pe as C,
  Oe as D,
  v as E,
  M as F,
  T as G,
  D as H,
  le as I,
  ve as J,
  ae as K,
  X as L,
  E as M,
  n as R,
  C as S,
  Q as a,
  $ as b,
  h as c,
  G as d,
  z as e,
  x as f,
  Y as g,
  pe as h,
  _e as i,
  de as j,
  K as k,
  me as l,
  Me as m,
  fe as n,
  Ee as o,
  k as p,
  I as q,
  y as r,
  A as s,
  ge as t,
  q as u,
  L as v,
  Se as w,
  ye as x,
  be as y,
  U as z
};
