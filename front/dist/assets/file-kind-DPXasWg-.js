import { a as S, j as u } from "./space-storyboard-material-BTkf6E2U.js";
import { X as g } from "./vendor-icons-P0BZxc8N.js";
import { s as w, b as m, e as l, d as x } from "./react-Dn6t2o0C.js";
function L({
  message: e,
  onDismiss: t,
  floating: n = !1
}) {
  return e ? /* @__PURE__ */ S(
    "div",
    {
      className: `ws-operation-error nodrag nowheel${n ? " is-floating" : ""}`,
      role: "alert",
      onPointerDown: (o) => o.stopPropagation(),
      children: [
        /* @__PURE__ */ u("span", { children: e }),
        /* @__PURE__ */ u("button", { type: "button", "aria-label": "关闭错误提示", onClick: t, children: /* @__PURE__ */ u(g, { size: 14 }) })
      ]
    }
  ) : null;
}
const s = window.ReactDOM || {}, q = s.createPortal, H = s.flushSync;
s.preconnect;
s.prefetchDNS;
s.preinit;
s.preinitModule;
s.preload;
s.preloadModule;
s.requestFormReset;
s.unstable_batchedUpdates;
s.useFormState;
s.useFormStatus;
s.version;
function G(e, t) {
  if (!Object.prototype.hasOwnProperty.call(e, t))
    return e;
  const n = { ...e };
  return delete n[t], n;
}
function v(e) {
  return e?.status === "running" || e?.status === "waiting";
}
function K(e) {
  return v(e) ? {} : {
    statusText: void 0,
    executionPhase: void 0,
    queuePosition: void 0,
    reconnecting: void 0,
    generatedCount: void 0,
    targetCount: void 0
  };
}
function U(e) {
  let t;
  const n = () => (t || (t = e().catch((o) => {
    throw t = void 0, o;
  })), t);
  return {
    load: n,
    preload: () => n().then(
      () => {
      },
      () => {
      }
    )
  };
}
function V(e, t) {
  return {
    Component: w(
      () => e.load().then((n) => ({ default: t(n) }))
    ),
    preload: e.preload
  };
}
function X(e, t = 140) {
  const n = m(0), o = m(e);
  o.current = e;
  const r = l(() => {
    n.current && (window.clearTimeout(n.current), n.current = 0);
  }, []), c = l(() => {
    r(), o.current?.();
  }, [r]), i = l(() => {
    r(), o.current && (n.current = window.setTimeout(() => {
      n.current = 0, o.current?.();
    }, t));
  }, [r, t]);
  return x(() => r, [r]), { schedule: i, cancel: r, preloadNow: c };
}
const A = 520, b = 440, E = 720, Y = "bot.canvasAssistant.width", B = "bot.canvasAssistant.open";
function J(e) {
  return Number.isFinite(e) ? Math.min(
    E,
    Math.max(b, Math.round(e))
  ) : A;
}
function Q(e, t) {
  const n = e && t;
  return {
    launcherVisible: e && !n,
    panelVisible: n
  };
}
function Z(e) {
  return e === "1";
}
function ee(e) {
  return T(e);
}
function T(e) {
  const t = _(e), n = t.lastIndexOf("/");
  return n > 0 ? t.slice(0, n) : "/";
}
function _(e) {
  const t = String(e || "").trim().replace(/\\/g, "/").replace(/\/+/g, "/");
  return !t || t === "." ? "/" : t.replace(/^\/+/, "") || "/";
}
function te(e, t, n, o = /* @__PURE__ */ new Set()) {
  const r = h(n) || "附件", c = new Set(
    e.filter((a) => a.parent_id === t && a.type === "file").map((a) => String(a.name || "").toLowerCase())
  );
  for (const a of o)
    c.add(a.toLowerCase());
  if (!c.has(r.toLowerCase()))
    return r;
  const i = r.lastIndexOf("."), d = i > 0 ? r.slice(0, i) : r, f = i > 0 ? r.slice(i) : "";
  for (let a = 1; a < 1e3; a += 1) {
    const p = `${d} ${a}${f}`;
    if (!c.has(p.toLowerCase()))
      return p;
  }
  return `${d} ${Date.now()}${f}`;
}
function ne(e, t) {
  const n = h(e);
  if (!n)
    return "";
  const o = C(n), r = I(n);
  return t === "image" ? `![${r}](<${o}>)` : `[${r}](<${o}>)`;
}
function re(e) {
  return /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(e);
}
function h(e) {
  return String(e || "").trim().replace(/\\/g, "-").replace(/\//g, "-").replace(/[\u0000-\u001f]/g, "");
}
function C(e) {
  return e.split("/").map((t) => encodeURIComponent(t)).join("/");
}
function I(e) {
  return e.replace(/([\\\]])/g, "\\$1");
}
const N = /* @__PURE__ */ new Set(["md", "markdown", "mdown", "mkd"]), P = /* @__PURE__ */ new Set(["txt", "log"]), D = /* @__PURE__ */ new Set([
  "css",
  "csv",
  "go",
  "graphql",
  "ini",
  "java",
  "js",
  "json",
  "jsx",
  "less",
  "php",
  "py",
  "rb",
  "rs",
  "scss",
  "sql",
  "toml",
  "ts",
  "tsx",
  "vue",
  "xml",
  "yaml",
  "yml"
]), M = /* @__PURE__ */ new Set(["avif", "bmp", "gif", "jpeg", "jpg", "png", "svg", "webp"]), O = /* @__PURE__ */ new Set(["avi", "m4v", "mkv", "mov", "mp4", "mpeg", "mpg", "webm"]), j = /* @__PURE__ */ new Set(["aac", "flac", "m4a", "mp3", "ogg", "wav", "weba"]), k = /* @__PURE__ */ new Set([
  "doc",
  "docx",
  "odp",
  "ods",
  "odt",
  "ppt",
  "pptx",
  "xls",
  "xlsx"
]), R = /* @__PURE__ */ new Set(["7z", "gz", "rar", "tar", "zip"]);
function oe(e) {
  const t = $(e.name), n = String(e.mime_type || "").toLowerCase();
  return N.has(t) ? "markdown" : t === "html" || t === "htm" || n.includes("text/html") ? "html" : D.has(t) ? "code" : P.has(t) || n.startsWith("text/") ? "text" : t === "pdf" || n.includes("pdf") ? "pdf" : M.has(t) || n.startsWith("image/") ? "image" : O.has(t) || n.startsWith("video/") ? "video" : j.has(t) || n.startsWith("audio/") ? "audio" : k.has(t) || y(n) ? "office" : R.has(t) ? "archive" : "unknown";
}
function $(e) {
  const t = String(e || "").trim().toLowerCase(), n = t.lastIndexOf(".");
  return n >= 0 ? t.slice(n + 1) : "";
}
function y(e) {
  return e.includes("msword") || e.includes("ms-excel") || e.includes("ms-powerpoint") || e.includes("officedocument") || e.includes("opendocument");
}
export {
  s as R,
  L as S,
  U as a,
  ne as b,
  q as c,
  ee as d,
  V as e,
  $ as f,
  J as g,
  v as h,
  re as i,
  K as j,
  Q as k,
  B as l,
  A as m,
  Y as n,
  G as o,
  H as p,
  X as q,
  oe as r,
  Z as s,
  te as u
};
