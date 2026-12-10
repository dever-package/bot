import { j as t, a as n } from "./preloadable-DkCFHwIj.js";
import { a as h, b as L } from "./file-kind-X0KKJPkQ.js";
import { X as T } from "./vendor-icons-uzUOeKcu.js";
import { D as W } from "./asset-preview-D6A7DyC5.js";
import { s as y } from "./space-content-view-BTouzMhP.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./writing-dialog-Ds3uc-Po.css", import.meta.url).href]);
await window.DeverFront?.ensureCompat?.(["@/components/ui/button", "@/components/ui/dialog"]);
const F = window.DeverFront?.sdk?.getCompatModule("@/components/ui/button");
if (!F || Object.keys(F).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/ui/button");
const _ = F.Button, w = window.DeverFront?.sdk?.getCompatModule("@/components/ui/dialog");
if (!w || Object.keys(w).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/ui/dialog");
const q = w.Dialog, O = w.DialogContent, z = w.DialogHeader, P = w.DialogDescription, U = w.DialogFooter, X = w.DialogTitle;
function K({ kind: d, settings: i, units: p, chapterIds: o, onClose: u, onSubmit: r }) {
  const [a, g] = h(""), [m, v] = h(""), [b, s] = h(o || []), [l, C] = h(!1), [c, N] = h(""), S = L(!1), f = d === "setting", E = f && (!i.length || a === "new"), D = i.find((e) => e.id === a), x = o ? p.filter((e) => o.includes(e.id)) : p, B = (e) => !!(e.has_body && e.asset_id && e.version_id), I = x.filter((e) => B(e) && b.includes(e.id)).map((e) => e.id), M = f ? E ? !!m.trim() : !!D : !!(D && y(D) && I.length), H = async () => {
    if (!(!M || S.current)) {
      S.current = !0, C(!0), N("");
      try {
        await r(f ? { kind: d, choice: E ? { style: m.trim() } : { settingId: a } } : { kind: d, settingId: a, unitIds: I }), u();
      } catch (e) {
        N(e instanceof Error ? e.message : String(e));
      } finally {
        S.current = !1, C(!1);
      }
    }
  };
  return /* @__PURE__ */ t(j, { title: f ? "生成设定" : "生成分镜", onClose: u, closeDisabled: l, className: "writing-production-dialog", children: /* @__PURE__ */ n("div", { className: "writing-dialog-scroll writing-production-fields", children: [
    i.length > 0 && /* @__PURE__ */ n("label", { children: [
      "视觉设定",
      /* @__PURE__ */ n("select", { value: a, disabled: l, onChange: (e) => g(e.target.value), children: [
        /* @__PURE__ */ t("option", { value: "", disabled: !0, children: "选择视觉设定" }),
        i.map((e) => {
          const k = !!y(e);
          return /* @__PURE__ */ n("option", { value: e.id, disabled: !f && !k, children: [
            e.title,
            k ? "" : "（未完成）"
          ] }, e.id);
        }),
        f && /* @__PURE__ */ t("option", { value: "new", children: "新建视觉设定" })
      ] })
    ] }),
    E && /* @__PURE__ */ n("label", { children: [
      "视觉风格",
      /* @__PURE__ */ t("input", { value: m, disabled: l, maxLength: 80, onChange: (e) => v(e.target.value), placeholder: "如二次元手绘、3D 动画、真人写实" })
    ] }),
    !f && !i.some(y) && /* @__PURE__ */ t("p", { children: "请先从故事节点生成一套视觉设定，不必先出设定图。" }),
    !f && D && y(D) && /* @__PURE__ */ n("fieldset", { disabled: l, children: [
      /* @__PURE__ */ t("legend", { children: o ? "当前章节" : "选择章节" }),
      x.map((e) => /* @__PURE__ */ n("label", { children: [
        !o && /* @__PURE__ */ t("input", { type: "checkbox", disabled: !B(e), checked: b.includes(e.id), onChange: (k) => s((A) => k.target.checked ? [...A, e.id] : A.filter((R) => R !== e.id)) }),
        e.title,
        !B(e) && "（请先生成正文）"
      ] }, e.id))
    ] }),
    c && /* @__PURE__ */ t("p", { role: "alert", children: c }),
    (f || i.some(y)) && /* @__PURE__ */ t(_, { type: "button", disabled: l || !M, onClick: () => {
      H();
    }, children: l ? "处理中…" : f ? E ? "生成设定" : D && !y(D) ? "继续生成" : "打开设定" : "生成分镜" })
  ] }) });
}
function j({
  title: d,
  titleStatus: i,
  children: p,
  onClose: o,
  closeDisabled: u = !1,
  className: r = "",
  described: a = !1
}) {
  const [g] = h(
    () => typeof document < "u" && document.activeElement instanceof HTMLElement ? document.activeElement : null
  ), m = L(!1), [v, b] = h(!1), s = async () => {
    if (!(u || m.current)) {
      m.current = !0, b(!0);
      try {
        await o();
      } finally {
        m.current = !1, b(!1);
      }
    }
  };
  return /* @__PURE__ */ t(q, { open: !0, onOpenChange: (l) => !l && void s(), children: /* @__PURE__ */ n(
    O,
    {
      className: `writing-editor writing-dialog nodrag nopan nowheel ${r}`,
      layerZIndex: W,
      showCloseButton: !1,
      ...a ? {} : { "aria-describedby": void 0 },
      onCloseAutoFocus: (l) => {
        g?.isConnected && (l.preventDefault(), g.focus({ preventScroll: !0 }));
      },
      children: [
        /* @__PURE__ */ n(z, { className: "writing-dialog-header", children: [
          /* @__PURE__ */ t(X, { children: d }),
          i && /* @__PURE__ */ t("div", { className: "writing-dialog-title-status", children: i }),
          /* @__PURE__ */ t(
            _,
            {
              type: "button",
              variant: "ghost",
              size: "icon",
              "aria-label": `关闭${d}`,
              disabled: u || v,
              onClick: () => {
                s();
              },
              children: /* @__PURE__ */ t(T, { size: 18 })
            }
          )
        ] }),
        p
      ]
    }
  ) });
}
function Q({
  title: d,
  description: i,
  confirmLabel: p,
  pending: o,
  disabled: u,
  error: r,
  onConfirm: a,
  onClose: g
}) {
  return /* @__PURE__ */ n(
    j,
    {
      title: d,
      closeDisabled: o,
      onClose: g,
      className: "writing-confirm-dialog",
      described: !0,
      children: [
        /* @__PURE__ */ n("div", { className: "writing-dialog-scroll", children: [
          /* @__PURE__ */ t(P, { children: i }),
          r && /* @__PURE__ */ t("p", { role: "alert", className: "writing-inspiration-form-error", children: r })
        ] }),
        /* @__PURE__ */ n(U, { className: "writing-confirm-footer", children: [
          /* @__PURE__ */ t(
            _,
            {
              type: "button",
              variant: "outline",
              disabled: o,
              onClick: g,
              children: "取消"
            }
          ),
          /* @__PURE__ */ t(
            _,
            {
              type: "button",
              disabled: o || u,
              onClick: () => {
                a();
              },
              children: o ? "正在提交…" : p
            }
          )
        ] })
      ]
    }
  );
}
function V({
  edit: d,
  disabled: i,
  onSave: p,
  onRegenerate: o,
  onClose: u
}) {
  const [r, a] = h(() => ({
    title: d.inspiration.title,
    content: d.inspiration.content
  })), [g, m] = h(""), [v, b] = h(
    null
  ), s = v !== null, l = L(!1), C = async (c) => {
    if (!(i || l.current)) {
      l.current = !0, b(c), m("");
      try {
        c === "save" ? await p(r) : await o(), u();
      } catch (N) {
        m(
          N instanceof Error ? N.message : c === "save" ? "保存灵感失败" : "重新生成灵感失败"
        );
      } finally {
        l.current = !1, b(null);
      }
    }
  };
  return /* @__PURE__ */ t(
    j,
    {
      title: "编辑灵感",
      className: "writing-inspiration-dialog",
      closeDisabled: s,
      onClose: u,
      children: /* @__PURE__ */ n(
        "form",
        {
          className: "writing-dialog-scroll writing-inspiration-form",
          onSubmit: (c) => {
            c.preventDefault(), C("save");
          },
          children: [
            /* @__PURE__ */ n("label", { children: [
              "标题",
              /* @__PURE__ */ t(
                "input",
                {
                  "aria-label": "灵感标题",
                  required: !0,
                  disabled: s,
                  value: r.title,
                  onChange: (c) => a({ ...r, title: c.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ n("label", { children: [
              "内容",
              /* @__PURE__ */ t(
                "textarea",
                {
                  "aria-label": "灵感内容",
                  rows: 7,
                  required: !0,
                  disabled: s,
                  value: r.content,
                  onChange: (c) => a({ ...r, content: c.target.value })
                }
              )
            ] }),
            (g || i && !s) && /* @__PURE__ */ t("p", { className: "writing-inspiration-form-error", role: "alert", children: g || "当前暂不可保存，输入内容已保留。" }),
            /* @__PURE__ */ n("div", { className: "writing-actions", children: [
              /* @__PURE__ */ t("button", { type: "button", disabled: s, onClick: u, children: "取消" }),
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  disabled: i || s,
                  onClick: () => {
                    C("regenerate");
                  },
                  children: v === "regenerate" ? "重新生成中…" : "重新生成"
                }
              ),
              /* @__PURE__ */ t(
                "button",
                {
                  className: "is-primary",
                  type: "submit",
                  disabled: i || s || !r.title.trim() || !r.content.trim(),
                  children: v === "save" ? "保存中…" : "保存"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
export {
  Q as WritingConfirmDialog,
  j as WritingDialog,
  V as WritingInspirationDialog,
  K as WritingProductionDialog
};
