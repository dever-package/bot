function f(t, e) {
  return (t?.outputType === "setting" || t?.outputType === "storyboard") && e?.outputType === "storyboard" ? "structure" : "media";
}
const i = "story-compose-";
function c(t) {
  return t.purpose ? t.purpose : t.id.startsWith("script-item-edge-") || t.id.startsWith("script-compose-edge-") || t.id.startsWith(i) ? "dependency" : t.id.startsWith("script-edge-") ? "structure" : "media";
}
function h(t) {
  return c(t) === "media";
}
function m(t, e, s) {
  const n = new Map(s.map((r) => [r.id, r])), a = new Set(t.map((r) => r.id));
  return [
    ...t.flatMap((r) => {
      if (!e.has(r.id))
        return [r];
      const u = n.get(r.id);
      return u ? [u] : [];
    }),
    ...s.filter((r) => !a.has(r.id))
  ];
}
await window.DeverFront?.ensureCompat?.(["@/stores/auth-store"]);
const o = window.DeverFront?.sdk?.getCompatModule("@/stores/auth-store");
if (!o || Object.keys(o).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/stores/auth-store");
const p = o.useAuthStore;
function y() {
  const t = p((e) => e.auth?.user);
  return d(t);
}
function d(t) {
  if (!t || typeof t != "object" || Array.isArray(t))
    return "";
  const e = t, s = Number(e.id || 0);
  if (Number.isFinite(s) && s > 0)
    return `user:${s}`;
  const n = String(e.account || "").trim();
  return n ? `account:${n}` : "";
}
export {
  i as S,
  c as a,
  f as b,
  h as c,
  m as r,
  y as u
};
