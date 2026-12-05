import { j as i, a as l, F as U } from "./preloadable-vhYNggjA.js";
import { b as j, a as N, S as G, q as H } from "./file-kind-X0KKJPkQ.js";
import { q as cn, R as $, t as ln, z as dn, ae as un, ad as gn, b as V, r as pn } from "./vendor-icons-D8JzJ0rz.js";
import { s as T, a as Z } from "./node-detail-header-DyrOMAYX.js";
import { d as mn, e as wn, g as hn, h as fn, i as vn, f as _n, j as bn } from "./writing-reference-BMKfVV_u.js";
import { i as yn } from "./space-node-runtime-Dp8NLQNm.js";
import { u as kn, g as Pn, w as Nn, p as Sn, c as Rn } from "./writing-run-labels-CB0kceQe.js";
import { g as Cn, h as En, j as In } from "./space-assistant-layout-B9KyeCM0.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./writing-preview-BZ0tfNcI.css", import.meta.url).href]);
function Dn(n) {
  const e = kn({ ...n, readOnMount: !1 }), u = j(!1), [b, f] = N(!1), [v, h] = N(!1), a = j(n);
  a.current = n;
  const c = () => {
    const r = e.snapshotRef.current;
    return !!(r && !a.current.readonly && !a.current.running && r.document.status !== "running");
  }, m = async (r) => {
    if (u.current) throw new Error("正在处理其他操作，请稍后再试");
    u.current = !0, f(!0);
    try {
      return await r();
    } finally {
      u.current = !1, e.mounted.current && f(!1);
    }
  }, g = async (r, d = {}) => {
    if (!c() || u.current || e.snapshotRef.current?.document.selected_inspiration_id)
      return !1;
    try {
      return await m(async () => {
        e.clearPreview(), e.clearGenerationError();
        const p = await T(
          e.command(r, d)
        );
        return e.mounted.current ? (e.acceptSnapshot(p), e.setError(""), !0) : !1;
      });
    } catch (p) {
      return e.mounted.current && e.reportError(p), !1;
    }
  }, o = (r) => {
    const d = e.snapshotRef.current;
    if (r.project_id !== a.current.projectId || r.canvas_id !== a.current.canvasId || r.work_asset_id !== d.work_asset_id || r.expected_work_version_id !== d.work_version_id || r.expected_work_revision !== d.work_revision)
      throw new Error("作品已更新，请关闭弹窗后重新操作；当前内容已保留");
  }, y = async (r) => {
    if (!c()) throw new Error("当前作品只读或正在生成，请稍后重试");
    if (o(r), e.snapshotRef.current?.document.selected_inspiration_id)
      throw new Error("选定灵感后不能修改或重新生成");
    await m(async () => {
      const d = await T(r);
      e.clearPreview(), e.clearGenerationError(), e.acceptSnapshot(d), e.setError("");
    });
  };
  return {
    ...e,
    busy: b,
    stopping: v,
    action: g,
    stop: async () => {
      const r = e.snapshotRef.current;
      if (!(!r?.run_id || r.document.status !== "running" || u.current || a.current.readonly))
        try {
          await m(async () => {
            h(!0);
            try {
              await e.stopRun(), e.setError("");
            } finally {
              e.mounted.current && h(!1);
            }
          });
        } catch (d) {
          e.reportError(d);
        }
    },
    beginInspirationEdit: (r) => {
      if (!c() || u.current || e.snapshotRef.current?.document.selected_inspiration_id)
        return null;
      const d = e.snapshotRef.current.document, p = d.inspirations.find((w) => w.id === r);
      return p ? {
        command: { ...e.command("save_document"), document: d },
        inspiration: p
      } : null;
    },
    saveInspiration: async (r, d) => {
      if (!c()) throw new Error("当前作品只读或正在生成，输入内容已保留");
      if (e.snapshotRef.current?.document.selected_inspiration_id)
        throw new Error("选定灵感后不能修改");
      const p = r.command;
      o(p), !(d.title === r.inspiration.title && d.content === r.inspiration.content) && await m(async () => {
        const w = {
          ...p.document,
          inspirations: p.document.inspirations.map(
            (C) => C.id === r.inspiration.id ? { ...C, ...d } : C
          )
        };
        e.acceptSnapshot(
          await T({ ...p, document: w })
        ), e.setError("");
      });
    },
    regenerateInspiration: async (r) => {
      if (!r.inspiration.id) throw new Error("当前灵感尚未保存，请稍后重试");
      const { document: d, ...p } = r.command;
      await y({
        ...p,
        action: "generate_inspirations",
        inspiration_id: r.inspiration.id
      });
    }
  };
}
function Wn({
  document: n,
  disabled: e,
  onSelect: u,
  onRegenerate: b,
  onEdit: f,
  pending: v = !1
}) {
  const h = v ? Array.from(
    { length: Math.max(3, n.inspirations.length) },
    (a, c) => n.inspirations[c]
  ) : n.inspirations;
  return /* @__PURE__ */ i("div", { className: "writing-inspirations is-compact", children: /* @__PURE__ */ i("div", { className: "writing-inspiration-grid", children: h.map((a, c) => {
    if (!a)
      return /* @__PURE__ */ i(J, {}, `pending-${c}`);
    const m = /* @__PURE__ */ l("span", { className: "writing-inspiration-heading", children: [
      /* @__PURE__ */ i("span", { className: "writing-inspiration-number", children: String(c + 1).padStart(2, "0") }),
      /* @__PURE__ */ i("strong", { children: a.title || "正在构思…" })
    ] }), g = /* @__PURE__ */ i("span", { className: "writing-inspiration-description", children: a.content });
    return /* @__PURE__ */ l(
      "article",
      {
        className: "writing-inspiration-card",
        children: [
          /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              className: "writing-inspiration-open nodrag nopan",
              disabled: e || !a.id,
              "aria-label": `查看并编辑灵感 ${c + 1}：${a.title || "正在构思"}`,
              onPointerDown: (o) => o.stopPropagation(),
              onClick: (o) => {
                o.stopPropagation(), f(a.id);
              },
              children: [
                m,
                g
              ]
            }
          ),
          /* @__PURE__ */ l("footer", { children: [
            /* @__PURE__ */ l(
              "button",
              {
                className: "writing-inspiration-secondary nodrag nopan",
                type: "button",
                disabled: e || !a.id,
                "aria-label": `编辑灵感 ${c + 1}`,
                onPointerDown: (o) => o.stopPropagation(),
                onClick: (o) => {
                  o.stopPropagation(), f(a.id);
                },
                children: [
                  /* @__PURE__ */ i(cn, { size: 12 }),
                  " 编辑"
                ]
              }
            ),
            /* @__PURE__ */ l(
              "button",
              {
                className: "writing-inspiration-secondary nodrag nopan",
                type: "button",
                disabled: e || !a.id,
                "aria-label": `更换灵感 ${c + 1}`,
                onPointerDown: (o) => o.stopPropagation(),
                onClick: (o) => {
                  o.stopPropagation(), b(a.id);
                },
                children: [
                  /* @__PURE__ */ i($, { size: 12 }),
                  " 换一条"
                ]
              }
            ),
            /* @__PURE__ */ l(
              "button",
              {
                className: "nodrag nopan is-primary",
                type: "button",
                "aria-label": `选用灵感 ${c + 1}`,
                disabled: e || !mn(n, a.id),
                onPointerDown: (o) => o.stopPropagation(),
                onClick: (o) => {
                  o.stopPropagation(), u(a.id);
                },
                children: [
                  "选用",
                  /* @__PURE__ */ i(ln, { size: 13 })
                ]
              }
            )
          ] })
        ]
      },
      a.id || c
    );
  }) }) });
}
function J() {
  return /* @__PURE__ */ l(
    "article",
    {
      className: "writing-inspiration-card is-skeleton",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ i("i", { className: "writing-inspiration-skeleton-title" }),
        /* @__PURE__ */ l("div", { children: [
          /* @__PURE__ */ i("i", {}),
          /* @__PURE__ */ i("i", {}),
          /* @__PURE__ */ i("i", {})
        ] }),
        /* @__PURE__ */ i("i", { className: "writing-inspiration-skeleton-action" })
      ]
    }
  );
}
function Bn() {
  return /* @__PURE__ */ i(
    "div",
    {
      className: "writing-inspirations is-compact",
      "aria-label": "正在构思三个灵感",
      children: /* @__PURE__ */ i("div", { className: "writing-inspiration-grid", children: [0, 1, 2].map((n) => /* @__PURE__ */ i(J, {}, n)) })
    }
  );
}
function K(n) {
  const e = n ? wn(n) : "inspiration", u = n ? n.units : [], b = u.filter((c) => c.has_body).length, f = n ? hn(n) : void 0, v = n ? {
    title: n.title || f?.title || "未命名故事",
    content: f?.content || n.outline.overview.trim() || u.map((c) => c.plan.trim()).filter(Boolean).join(`
`) || u.map((c) => c.title).join(" · ")
  } : void 0;
  let h = "剧情已规划";
  return u.length > 0 && b === u.length && (h = "正文完成", (n?.preferences.planned_chapters || 0) > u.length ? h = "本批正文完成，待继续规划" : n?.preferences.mode === "serial" && (h = "本批正文完成")), {
    label: {
      inspiration: "选择灵感",
      outline: "准备大纲",
      chapters: "大纲完成",
      body: h
    }[e],
    inspiration: f,
    summary: v,
    leaves: u.length,
    completed: b
  };
}
function Tn({
  snapshot: n,
  canvasRun: e,
  runningNode: u,
  running: b,
  loading: f,
  failure: v,
  stopping: h
}) {
  const a = n?.document, c = !!(e?.status && (Cn(e.status) || En(e.status))), m = a?.status === "running" ? n : null, g = !!(b || m || c), o = e ? In(e.status) : "", y = K(a), _ = m?.checkpoint, E = _ && _.action === "generate_units" ? Math.max(0, _.target || 0) : 0, B = Math.max(0, Math.min(E, _?.completed || 0));
  let r = "待创作";
  return g ? h ? r = "正在停止" : m ? r = Pn(m) : c ? u?.status === "waiting" || o === "pending" ? r = "排队中" : r = "正在生成灵感" : r = "提交中" : v || a?.status === "failed" || !a && o === "fail" ? r = "生成未完成" : a?.status === "stopped" || !a && o === "canceled" ? r = "已停止" : a && (r = y.label), {
    active: g,
    canvasActive: c,
    usesWritingRun: !!m,
    label: r,
    target: E,
    committed: B,
    // 有新任务时旧错误不覆盖内容；终态错误完整文本只进系统弹窗。
    failure: g ? "" : v || (a ? "" : e?.error || "")
  };
}
const zn = H(
  () => import("./writing-dialog-CLijRQiR.js").then((n) => ({
    default: n.WritingDialog
  }))
), jn = H(
  () => import("./writing-dialog-CLijRQiR.js").then((n) => ({
    default: n.WritingInspirationDialog
  }))
);
function Un(n) {
  const [e, u] = N(!1), [b, f] = N(""), [v, h] = N(!1), a = j(!1), [c, m] = N(""), g = Dn(n), { snapshot: o, generationTiming: y, busy: _, error: W, stop: E } = g, [B, r] = N(!1), [d, p] = N(null), w = o?.document, C = !!w || fn(n.node), Q = bn, S = w?.status === "running" && (o?.run_id !== n.canvasRun?.run_id || o?.request_id !== n.canvasRun?.request_id) ? void 0 : n.canvasRun, A = !!(S && n.canvasRunStopping), s = Tn({
    snapshot: o,
    canvasRun: S,
    runningNode: n.runningNode,
    running: !!(n.running || _),
    loading: !1,
    failure: W || (w ? "" : n.node.runError) || "",
    stopping: A || g.stopping
  }), O = y && y.workAssetId === o?.work_asset_id && y.runId === o.run_id && y.requestId === o.request_id ? y : n.node.resultRef?.run_id === o?.run_id ? n.node.runTiming : void 0, X = !!(o?.run_id && (!s.active || s.usesWritingRun)), q = s.active && !yn(n.runningNode), Y = S ? S.node_runs?.find((t) => t.node_key === n.node.id)?.runTiming || S.node_results?.find((t) => t.node_key === n.node.id)?.runTiming || (n.node.resultRef?.run_id && n.node.resultRef.run_id === S.run_id ? n.node.runTiming : void 0) : n.node.runTiming, nn = X ? /* @__PURE__ */ i(
    Z,
    {
      runTiming: O,
      active: s.usesWritingRun,
      observed: O === y && y?.source === "observed",
      showEstimate: !1
    }
  ) : /* @__PURE__ */ i(
    Z,
    {
      runTiming: q ? void 0 : Y,
      active: q ? !0 : !s.active && S ? !1 : void 0,
      runningNode: n.runningNode,
      showEstimate: !1
    }
  ), tn = !!(o?.run_id && s.usesWritingRun), x = !!(s.canvasActive && n.onStopCanvasRun), en = s.active && (tn || x), k = !vn(w), rn = Nn(o), I = w && k && s.active ? Sn(
    w,
    g.preview,
    o?.checkpoint?.action
  ) : w, z = !!(I && !I.selected_inspiration_id && I.inspirations.length), R = K(w), D = w?.units.filter(
    (t) => t.has_body && t.asset_id && t.version_id
  ) || [], F = async (t) => {
    if (!(a.current || n.readonly || s.active)) {
      a.current = !0, h(!0), m("");
      try {
        await t();
      } catch (P) {
        m(String(P?.message || P));
      } finally {
        a.current = !1, h(!1);
      }
    }
  }, an = s.failure && /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "writing-preview-error nodrag nopan",
      onPointerDown: (t) => t.stopPropagation(),
      onClick: (t) => {
        t.stopPropagation(), r(!0);
      },
      children: "查看错误"
    }
  ), M = /* @__PURE__ */ l(
    "span",
    {
      className: `writing-preview-status${s.failure ? " is-error" : ""}`,
      role: "status",
      children: [
        s.active && /* @__PURE__ */ i(pn, { size: 13, className: "ws-spin", "aria-hidden": "true" }),
        /* @__PURE__ */ i("span", { title: s.label, children: z && !s.active && !s.failure ? "选择一个灵感" : s.label }),
        R.leaves > 0 && /* @__PURE__ */ l("span", { className: "writing-preview-count", children: [
          "已写 ",
          R.completed,
          "/",
          R.leaves,
          " 章",
          s.active && s.target > 1 ? ` · 本次 ${s.committed}/${s.target}` : ""
        ] })
      ]
    }
  ), L = /* @__PURE__ */ l(U, { children: [
    an,
    k && !s.active && rn?.action === "retry_generation" && /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        className: "nodrag nopan",
        disabled: _ || !!n.readonly,
        onPointerDown: (t) => t.stopPropagation(),
        onClick: (t) => {
          t.stopPropagation(), g.action("retry_generation");
        },
        children: [
          /* @__PURE__ */ i($, { size: 12 }),
          "重试生成"
        ]
      }
    ),
    en && /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        className: "nodrag nopan",
        disabled: _ || n.readonly || A,
        onPointerDown: (t) => t.stopPropagation(),
        onClick: (t) => {
          t.stopPropagation(), x ? n.onStopCanvasRun?.() : E();
        },
        children: [
          /* @__PURE__ */ i(dn, { size: 12 }),
          "停止"
        ]
      }
    )
  ] }), on = /* @__PURE__ */ l("section", { className: "writing-preview", "aria-label": `${Q.title}预览`, children: [
    /* @__PURE__ */ l("header", { className: "writing-preview-header", children: [
      k ? M : /* @__PURE__ */ l("span", { className: "writing-preview-eyebrow", children: [
        R.label,
        " · 正文 ",
        D.length,
        "/",
        w?.units.length || 0,
        " 章"
      ] }),
      /* @__PURE__ */ l("div", { className: "writing-preview-actions", children: [
        k && L,
        z && !s.active && /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            className: "writing-preview-batch nodrag nopan",
            disabled: _ || !!n.readonly,
            onPointerDown: (t) => t.stopPropagation(),
            onClick: (t) => {
              t.stopPropagation(), g.action("generate_inspirations");
            },
            children: [
              /* @__PURE__ */ i($, { size: 13 }),
              "换一批"
            ]
          }
        ),
        Rn(w) && /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            className: "nodrag nopan",
            disabled: !n.onOpenDetail,
            onPointerDown: (t) => t.stopPropagation(),
            onClick: (t) => {
              t.stopPropagation(), n.onOpenDetail?.(g.snapshotRef.current);
            },
            children: [
              /* @__PURE__ */ i(un, { size: 13 }),
              "编辑故事"
            ]
          }
        ),
        !k && n.onCreateStorySetting && /* @__PURE__ */ l(
          "button",
          {
            title: "打开已有设定或创建另一套视觉设定",
            type: "button",
            className: "nodrag nopan",
            disabled: !!n.readonly || s.active || v,
            onPointerDown: (t) => t.stopPropagation(),
            onClick: (t) => {
              t.stopPropagation(), F(() => n.onCreateStorySetting());
            },
            children: [
              /* @__PURE__ */ i(gn, { size: 13 }),
              "生成设定"
            ]
          }
        ),
        !k && n.onCreateStoryboards && /* @__PURE__ */ l(
          "button",
          {
            title: D.length ? "先选择视觉设定，再选章节" : "请先生成章节正文",
            type: "button",
            className: "nodrag nopan",
            disabled: !!n.readonly || s.active || v || !D.length,
            onPointerDown: (t) => t.stopPropagation(),
            onClick: (t) => {
              t.stopPropagation(), F(() => n.onCreateStoryboards());
            },
            children: [
              /* @__PURE__ */ i(V, { size: 13 }),
              "生成分镜"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i("div", { className: "writing-preview-content", children: I && z ? /* @__PURE__ */ i(
      Wn,
      {
        pending: s.active,
        document: I,
        disabled: s.active || _ || !!n.readonly,
        onEdit: (t) => p(g.beginInspirationEdit(t)),
        onRegenerate: (t) => {
          g.action(
            "generate_inspirations",
            t ? { inspiration_id: t } : {}
          );
        },
        onSelect: async (t) => {
          await g.action("select_inspiration", {
            inspiration_id: t
          }) && n.onOpenDetail?.(g.snapshotRef.current);
        }
      }
    ) : !k && R.summary ? /* @__PURE__ */ l("div", { className: "writing-preview-selected", children: [
      /* @__PURE__ */ i("h3", { children: R.summary.title }),
      /* @__PURE__ */ i("p", { children: R.summary.content })
    ] }) : s.active && k ? /* @__PURE__ */ i(Bn, {}) : /* @__PURE__ */ l("div", { className: "writing-preview-empty", children: [
      /* @__PURE__ */ i(V, { size: 24, strokeWidth: 1.3, "aria-hidden": "true" }),
      /* @__PURE__ */ i("p", { children: C ? k ? "暂无灵感，可重试生成" : D.length ? `${D.length} 章正文已保存，可以继续编辑故事或生成分镜。` : "编辑故事，直接写作或粘贴已有小说" : "填写提示词，开始创作" }),
      !C && !s.active && /* @__PURE__ */ i("button", { className: "nodrag nopan", disabled: e || n.readonly, onPointerDown: (t) => t.stopPropagation(), onClick: async (t) => {
        t.stopPropagation(), u(!0), f("");
        try {
          const P = await T({ project_id: n.projectId, canvas_id: n.canvasId, action: "create", node_key: n.node.id, title: n.node.title || "新的小说", work_asset_id: 0, expected_work_version_id: 0, expected_work_revision: 0 }), sn = await _n({ projectId: n.projectId, assetId: P.work_asset_id, currentOnly: !0 });
          n.onAssetUpdated?.(sn.asset), n.onOpenDetail?.(P);
        } catch (P) {
          f(String(P?.message || P));
        } finally {
          u(!1);
        }
      }, children: e ? "正在创建…" : "直接开始写／带入已有小说" }),
      b && /* @__PURE__ */ i("p", { role: "alert", children: b })
    ] }) }),
    c && /* @__PURE__ */ i("p", { className: "writing-preview-production-error", role: "alert", children: c }),
    v && /* @__PURE__ */ i("span", { role: "status", children: "正在生成，请稍候…" }),
    !k && /* @__PURE__ */ l("footer", { className: "writing-preview-footer", children: [
      M,
      /* @__PURE__ */ i("div", { className: "writing-preview-actions", children: L })
    ] })
  ] });
  return /* @__PURE__ */ l(U, { children: [
    n.renderFrame(on, nn, s.active),
    B && /* @__PURE__ */ i(G, { fallback: null, children: /* @__PURE__ */ i(zn, { title: "生成错误", onClose: () => r(!1), children: /* @__PURE__ */ i("div", { className: "writing-preview-error-detail", role: "alert", children: s.failure || W }) }) }),
    d && /* @__PURE__ */ i(G, { fallback: null, children: /* @__PURE__ */ i(
      jn,
      {
        edit: d,
        disabled: s.active || _ || !!n.readonly,
        onSave: (t) => g.saveInspiration(d, t),
        onRegenerate: () => g.regenerateInspiration(d),
        onClose: () => p(null)
      }
    ) })
  ] });
}
export {
  Un as WritingPreview
};
