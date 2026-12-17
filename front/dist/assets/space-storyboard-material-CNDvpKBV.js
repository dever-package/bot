import { s as m, a as b, e as k, S as y } from "./react-Dn6t2o0C.js";
function _(n) {
  return window.DeverFront?.sdk?.defineFrontPlugin?.(n) || n;
}
function s(n) {
  const e = window.DeverFront?.sdk;
  if (e?.lazyNode)
    return e.lazyNode(n);
  let t = null;
  const r = () => (t || (t = n().catch((S) => {
    throw t = null, S;
  })), t), c = m(r);
  return c.preload = r, c;
}
function D(...n) {
  return R().useNavigate(...n);
}
function R() {
  const n = window.DeverFront?.sdk;
  if (!n)
    throw new Error("Dever front plugin SDK is not ready");
  return n;
}
const w = window.React, h = w.Fragment;
function A(n, e) {
  return e == null ? n || {} : Object.assign({}, n || {}, { key: e });
}
function a(n, e, t) {
  return w.createElement(n, A(e, t));
}
const o = a, v = ".ws-startup-loading{display:grid;position:fixed;inset:0;z-index:9999;place-items:center;background:#f4f6f5;color:#18211d;font-family:Inter,PingFang SC,Microsoft YaHei,sans-serif}.ws-startup-loading-content{display:grid;justify-items:center;gap:10px}.ws-startup-loading-content>strong{font-size:18px;font-weight:650}.ws-startup-loading-content>span:last-child{color:#6b7670;font-size:14px}.ws-startup-loading-spinner{width:26px;height:26px;border:2px solid #d5dcda;border-top-color:#155b43;border-radius:50%;animation:ws-startup-loading-spin .8s linear infinite}@keyframes ws-startup-loading-spin{to{transform:rotate(360deg)}}.dark .ws-startup-loading{background:#111613;color:#f4f7f5}.dark .ws-startup-loading .ws-startup-loading-content>span:last-child{color:#a7b0ab}.dark .ws-startup-loading .ws-startup-loading-spinner{border-color:#38413d;border-top-color:#8cc7ad}";
function x() {
  return /* @__PURE__ */ o(h, { children: [
    /* @__PURE__ */ a("style", { children: v }),
    /* @__PURE__ */ a("main", { className: "ws-startup-loading", role: "status", "aria-live": "polite", children: /* @__PURE__ */ o("div", { className: "ws-startup-loading-content", children: [
      /* @__PURE__ */ a("span", { className: "ws-startup-loading-spinner", "aria-hidden": "true" }),
      /* @__PURE__ */ a("strong", { children: "正在加载创作空间" }),
      /* @__PURE__ */ a("span", { children: "正在准备画布与项目内容" })
    ] }) })
  ] });
}
const L = m(
  () => import("./space-page-BBua49r-.js").then((n) => ({
    default: n.WorkSpacePage
  }))
);
function N() {
  const [n, e] = b(!0), t = k(() => {
    e(!1);
  }, []);
  return /* @__PURE__ */ o(h, { children: [
    /* @__PURE__ */ a(y, { fallback: null, children: /* @__PURE__ */ a(L, { onInitialLoadComplete: t }) }),
    n ? /* @__PURE__ */ a(x, {}) : null
  ] });
}
const l = () => import("./agent-nodes-B_axjOfg.js"), F = Promise.resolve({ default: N }), P = {
  name: "bot",
  nodes: {
    "show-agent": s(
      () => l().then((n) => ({
        default: n.ShowAgent
      }))
    ),
    "show-agent-chat": s(
      () => import("./protected-8-nodes-show-agent-chat-tsx-em_ebj2W.js").then((n) => ({
        default: n.ShowAgentChat
      }))
    ),
    "show-skill-creator": s(
      () => l().then((n) => ({
        default: n.ShowSkillCreator
      }))
    ),
    "show-skill-test": s(
      () => import("./skill-test-DhFoI9rp.js").then((n) => ({
        default: n.ShowSkillTest
      }))
    ),
    "show-team-workspace": s(
      () => import("./team-workspace-DeTpKxxl.js").then((n) => ({
        default: n.ShowTeamWorkspace
      }))
    ),
    "show-stream-request": s(
      () => import("./show-stream-request-B6ZxD2Yn.js").then((n) => ({
        default: n.ShowStreamRequest
      }))
    ),
    "show-knowledge-file-manager": s(
      () => import("./protected-7-nodes-show-knowledge-file-manager-tsx-CtrjPOvW.js").then((n) => ({
        default: n.ShowKnowledgeFileManager
      }))
    ),
    "bot-body-work-login-page": s(
      () => import("./login-page-X8Hhuaos.js").then((n) => ({
        default: n.WorkLoginPage
      }))
    ),
    "bot-body-content-page": s(
      () => import("./standalone-content-page-DkjF_pJa.js").then(
        (n) => ({
          default: n.StandaloneContentPage
        })
      )
    ),
    "bot-body-work-home-shell": s(
      () => import("./home-shell-Cn1fJAYf.js").then((n) => n.h).then((n) => ({
        default: n.WorkHomeShell
      }))
    ),
    "bot-body-work-space-page": s(() => F)
  }
}, z = _(P);
window.DeverFront?.registerPlugin(z);
const C = {
  pending: "pending",
  queued: "pending",
  queue: "pending",
  running: "running",
  run: "running",
  started: "running",
  starting: "running",
  processing: "running",
  active: "running",
  executing: "running",
  execute: "running",
  in_progress: "running",
  "in-progress": "running",
  waiting: "waiting",
  wait: "waiting",
  success: "success",
  succeeded: "success",
  done: "success",
  completed: "success",
  complete: "success",
  fail: "fail",
  failed: "fail",
  failure: "fail",
  error: "fail",
  canceled: "canceled",
  cancelled: "canceled"
};
function i(n) {
  const e = String(n || "").trim().toLowerCase();
  return C[e] || "pending";
}
function q(n, e) {
  if (String(e || "").trim())
    return i(e);
  const t = String(n.event || n.type || "").trim().toLowerCase();
  return t.includes("cancel") ? "canceled" : t.includes("fail") || t.includes("error") ? "fail" : t.includes("wait") ? "waiting" : t.includes("finish") || t.includes("success") || t.includes("complete") ? "success" : t.includes("start") || t.includes("progress") || t.includes("running") ? "running" : "pending";
}
function T(n) {
  const e = i(n);
  return e === "pending" || e === "running";
}
function E(n) {
  return i(n) === "waiting";
}
function I(n) {
  const e = i(n);
  return e === "success" || e === "fail" || e === "canceled";
}
function d(n) {
  const e = n && typeof n == "object" ? n : {}, t = e.run && typeof e.run == "object" ? e.run : e, r = {
    ...t,
    id: Number(t.id || e.run_id || 0),
    request_id: String(t.request_id || e.request_id || ""),
    status: i(t.status || e.status),
    error: String(t.error || e.error || "")
  };
  return {
    ...e,
    view: String(e.view || ""),
    run: r,
    flow_runs: g(e.flow_runs, "status"),
    node_runs: g(e.node_runs, "status"),
    interactions: u(e.interactions),
    approvals: u(e.approvals),
    ...Array.isArray(e.agent_runs) ? { agent_runs: e.agent_runs } : {},
    ...Array.isArray(e.blackboard) ? { blackboard: e.blackboard } : {},
    ...Array.isArray(e.messages) ? { messages: e.messages } : {}
  };
}
function W(n, e) {
  const t = d(n), r = d(e);
  return {
    ...t,
    ...r,
    run: {
      ...t.run,
      ...r.run
    },
    flow_runs: p(t.flow_runs, r.flow_runs),
    node_runs: p(t.node_runs, r.node_runs),
    interactions: r.interactions || t.interactions || [],
    approvals: r.approvals || t.approvals || [],
    agent_runs: r.agent_runs || t.agent_runs,
    blackboard: r.blackboard || t.blackboard,
    messages: r.messages || t.messages
  };
}
function g(n, e) {
  return u(n).map((t) => ({
    ...t,
    [e]: i(t?.[e])
  }));
}
function p(n = [], e = []) {
  if (e.length === 0)
    return n;
  const t = new Map(
    n.map((r) => [f(r), r])
  );
  return e.map((r) => ({
    ...t.get(f(r)) || {},
    ...r
  }));
}
function f(n) {
  return String(
    n.id || n.node_run_id || n.flow_run_id || n.node_key || n.flow_id
  );
}
function u(n) {
  return Array.isArray(n) ? n.filter(
    (e) => !!e && typeof e == "object" && !Array.isArray(e)
  ) : [];
}
const B = {
  character: "角色",
  scene: "场景",
  prop: "道具"
};
export {
  h as F,
  B as S,
  o as a,
  E as b,
  I as c,
  T as i,
  a as j,
  W as m,
  i as n,
  q as r,
  D as u
};
