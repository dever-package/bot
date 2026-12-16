import { j as i, a as l, i as cn, b as ln, n as dn, F as U } from "./space-storyboard-material-CjFVCfCD.js";
import { b as j, a as N, S as G, s as H } from "./react-Dn6t2o0C.js";
import { q as un, R as $, t as gn, z as pn, ad as mn, ae as wn, b as V, r as hn } from "./vendor-icons-P0BZxc8N.js";
import { s as T, a as Z } from "./node-detail-header-wtCWN88F.js";
import { b as fn, w as vn, d as _n, h as bn, e as yn, f as kn, g as Pn } from "./space-api-CuuGjvtf.js";
import { h as Nn } from "./file-kind-DckHbFGI.js";
import { u as Sn, g as Rn, w as Cn, p as En, c as In } from "./writing-run-labels-B9e7IMr6.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./writing-preview-BZ0tfNcI.css", import.meta.url).href]);
function Dn(n) {
  const e = Sn({ ...n, readOnMount: !1 }), u = j(!1), [b, f] = N(!1), [v, h] = N(!1), r = j(n);
  r.current = n;
  const c = () => {
    const a = e.snapshotRef.current;
    return !!(a && !r.current.readonly && !r.current.running && a.document.status !== "running");
  }, m = async (a) => {
    if (u.current) throw new Error("正在处理其他操作，请稍后再试");
    u.current = !0, f(!0);
    try {
      return await a();
    } finally {
      u.current = !1, e.mounted.current && f(!1);
    }
  }, g = async (a, d = {}) => {
    if (!c() || u.current || e.snapshotRef.current?.document.selected_inspiration_id)
      return !1;
    try {
      return await m(async () => {
        e.clearPreview(), e.clearGenerationError();
        const p = await T(
          e.command(a, d)
        );
        return e.mounted.current ? (e.acceptSnapshot(p), e.setError(""), !0) : !1;
      });
    } catch (p) {
      return e.mounted.current && e.reportError(p), !1;
    }
  }, o = (a) => {
    const d = e.snapshotRef.current;
    if (a.project_id !== r.current.projectId || a.canvas_id !== r.current.canvasId || a.work_asset_id !== d.work_asset_id || a.expected_work_version_id !== d.work_version_id || a.expected_work_revision !== d.work_revision)
      throw new Error("作品已更新，请关闭弹窗后重新操作；当前内容已保留");
  }, y = async (a) => {
    if (!c()) throw new Error("当前作品只读或正在生成，请稍后重试");
    if (o(a), e.snapshotRef.current?.document.selected_inspiration_id)
      throw new Error("选定灵感后不能修改或重新生成");
    await m(async () => {
      const d = await T(a);
      e.clearPreview(), e.clearGenerationError(), e.acceptSnapshot(d), e.setError("");
    });
  };
  return {
    ...e,
    busy: b,
    stopping: v,
    action: g,
    stop: async () => {
      const a = e.snapshotRef.current;
      if (!(!a?.run_id || a.document.status !== "running" || u.current || r.current.readonly))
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
    beginInspirationEdit: (a) => {
      if (!c() || u.current || e.snapshotRef.current?.document.selected_inspiration_id)
        return null;
      const d = e.snapshotRef.current.document, p = d.inspirations.find((w) => w.id === a);
      return p ? {
        command: { ...e.command("save_document"), document: d },
        inspiration: p
      } : null;
    },
    saveInspiration: async (a, d) => {
      if (!c()) throw new Error("当前作品只读或正在生成，输入内容已保留");
      if (e.snapshotRef.current?.document.selected_inspiration_id)
        throw new Error("选定灵感后不能修改");
      const p = a.command;
      o(p), !(d.title === a.inspiration.title && d.content === a.inspiration.content) && await m(async () => {
        const w = {
          ...p.document,
          inspirations: p.document.inspirations.map(
            (C) => C.id === a.inspiration.id ? { ...C, ...d } : C
          )
        };
        e.acceptSnapshot(
          await T({ ...p, document: w })
        ), e.setError("");
      });
    },
    regenerateInspiration: async (a) => {
      if (!a.inspiration.id) throw new Error("当前灵感尚未保存，请稍后重试");
      const { document: d, ...p } = a.command;
      await y({
        ...p,
        action: "generate_inspirations",
        inspiration_id: a.inspiration.id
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
    (r, c) => n.inspirations[c]
  ) : n.inspirations;
  return /* @__PURE__ */ i("div", { className: "writing-inspirations is-compact", children: /* @__PURE__ */ i("div", { className: "writing-inspiration-grid", children: h.map((r, c) => {
    if (!r)
      return /* @__PURE__ */ i(J, {}, `pending-${c}`);
    const m = /* @__PURE__ */ l("span", { className: "writing-inspiration-heading", children: [
      /* @__PURE__ */ i("span", { className: "writing-inspiration-number", children: String(c + 1).padStart(2, "0") }),
      /* @__PURE__ */ i("strong", { children: r.title || "正在构思…" })
    ] }), g = /* @__PURE__ */ i("span", { className: "writing-inspiration-description", children: r.content });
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
              disabled: e || !r.id,
              "aria-label": `查看并编辑灵感 ${c + 1}：${r.title || "正在构思"}`,
              onPointerDown: (o) => o.stopPropagation(),
              onClick: (o) => {
                o.stopPropagation(), f(r.id);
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
                disabled: e || !r.id,
                "aria-label": `编辑灵感 ${c + 1}`,
                onPointerDown: (o) => o.stopPropagation(),
                onClick: (o) => {
                  o.stopPropagation(), f(r.id);
                },
                children: [
                  /* @__PURE__ */ i(un, { size: 12 }),
                  " 编辑"
                ]
              }
            ),
            /* @__PURE__ */ l(
              "button",
              {
                className: "writing-inspiration-secondary nodrag nopan",
                type: "button",
                disabled: e || !r.id,
                "aria-label": `更换灵感 ${c + 1}`,
                onPointerDown: (o) => o.stopPropagation(),
                onClick: (o) => {
                  o.stopPropagation(), b(r.id);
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
                disabled: e || !fn(n, r.id),
                onPointerDown: (o) => o.stopPropagation(),
                onClick: (o) => {
                  o.stopPropagation(), u(r.id);
                },
                children: [
                  "选用",
                  /* @__PURE__ */ i(gn, { size: 13 })
                ]
              }
            )
          ] })
        ]
      },
      r.id || c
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
  const e = n ? vn(n) : "inspiration", u = n ? n.units : [], b = u.filter((c) => c.has_body).length, f = n ? _n(n) : void 0, v = n ? {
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
  const r = n?.document, c = !!(e?.status && (cn(e.status) || ln(e.status))), m = r?.status === "running" ? n : null, g = !!(b || m || c), o = e ? dn(e.status) : "", y = K(r), _ = m?.checkpoint, E = _ && _.action === "generate_units" ? Math.max(0, _.target || 0) : 0, B = Math.max(0, Math.min(E, _?.completed || 0));
  let a = "待创作";
  return g ? h ? a = "正在停止" : m ? a = Rn(m) : c ? u?.status === "waiting" || o === "pending" ? a = "排队中" : a = "正在生成灵感" : a = "提交中" : v || r?.status === "failed" || !r && o === "fail" ? a = "生成未完成" : r?.status === "stopped" || !r && o === "canceled" ? a = "已停止" : r && (a = y.label), {
    active: g,
    canvasActive: c,
    usesWritingRun: !!m,
    label: a,
    target: E,
    committed: B,
    // 有新任务时旧错误不覆盖内容；终态错误完整文本只进系统弹窗。
    failure: g ? "" : v || (r ? "" : e?.error || "")
  };
}
const zn = H(
  () => import("./writing-dialog-D71YW24c.js").then((n) => ({
    default: n.WritingDialog
  }))
), jn = H(
  () => import("./writing-dialog-D71YW24c.js").then((n) => ({
    default: n.WritingInspirationDialog
  }))
);
function Ln(n) {
  const [e, u] = N(!1), [b, f] = N(""), [v, h] = N(!1), r = j(!1), [c, m] = N(""), g = Dn(n), { snapshot: o, generationTiming: y, busy: _, error: W, stop: E } = g, [B, a] = N(!1), [d, p] = N(null), w = o?.document, C = !!w || bn(n.node), Q = Pn, S = w?.status === "running" && (o?.run_id !== n.canvasRun?.run_id || o?.request_id !== n.canvasRun?.request_id) ? void 0 : n.canvasRun, A = !!(S && n.canvasRunStopping), s = Tn({
    snapshot: o,
    canvasRun: S,
    runningNode: n.runningNode,
    running: !!(n.running || _),
    loading: !1,
    failure: W || (w ? "" : n.node.runError) || "",
    stopping: A || g.stopping
  }), O = y && y.workAssetId === o?.work_asset_id && y.runId === o.run_id && y.requestId === o.request_id ? y : n.node.resultRef?.run_id === o?.run_id ? n.node.runTiming : void 0, X = !!(o?.run_id && (!s.active || s.usesWritingRun)), x = s.active && !Nn(n.runningNode), Y = S ? S.node_runs?.find((t) => t.node_key === n.node.id)?.runTiming || S.node_results?.find((t) => t.node_key === n.node.id)?.runTiming || (n.node.resultRef?.run_id && n.node.resultRef.run_id === S.run_id ? n.node.runTiming : void 0) : n.node.runTiming, nn = X ? /* @__PURE__ */ i(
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
      runTiming: x ? void 0 : Y,
      active: x ? !0 : !s.active && S ? !1 : void 0,
      runningNode: n.runningNode,
      showEstimate: !1
    }
  ), tn = !!(o?.run_id && s.usesWritingRun), F = !!(s.canvasActive && n.onStopCanvasRun), en = s.active && (tn || F), k = !yn(w), an = Cn(o), I = w && k && s.active ? En(
    w,
    g.preview,
    o?.checkpoint?.action
  ) : w, z = !!(I && !I.selected_inspiration_id && I.inspirations.length), R = K(w), D = w?.units.filter(
    (t) => t.has_body && t.asset_id && t.version_id
  ) || [], q = async (t) => {
    if (!(r.current || n.readonly || s.active)) {
      r.current = !0, h(!0), m("");
      try {
        await t();
      } catch (P) {
        m(String(P?.message || P));
      } finally {
        r.current = !1, h(!1);
      }
    }
  }, rn = s.failure && /* @__PURE__ */ i(
    "button",
    {
      type: "button",
      className: "writing-preview-error nodrag nopan",
      onPointerDown: (t) => t.stopPropagation(),
      onClick: (t) => {
        t.stopPropagation(), a(!0);
      },
      children: "查看错误"
    }
  ), M = /* @__PURE__ */ l(
    "span",
    {
      className: `writing-preview-status${s.failure ? " is-error" : ""}`,
      role: "status",
      children: [
        s.active && /* @__PURE__ */ i(hn, { size: 13, className: "ws-spin", "aria-hidden": "true" }),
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
    rn,
    k && !s.active && an?.action === "retry_generation" && /* @__PURE__ */ l(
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
          t.stopPropagation(), F ? n.onStopCanvasRun?.() : E();
        },
        children: [
          /* @__PURE__ */ i(pn, { size: 12 }),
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
        In(w) && /* @__PURE__ */ l(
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
              /* @__PURE__ */ i(mn, { size: 13 }),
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
              t.stopPropagation(), q(() => n.onCreateStorySetting());
            },
            children: [
              /* @__PURE__ */ i(wn, { size: 13 }),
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
              t.stopPropagation(), q(() => n.onCreateStoryboards());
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
          const P = await T({ project_id: n.projectId, canvas_id: n.canvasId, action: "create", node_key: n.node.id, title: n.node.title || "新的小说", work_asset_id: 0, expected_work_version_id: 0, expected_work_revision: 0 }), sn = await kn({ projectId: n.projectId, assetId: P.work_asset_id, currentOnly: !0 });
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
    B && /* @__PURE__ */ i(G, { fallback: null, children: /* @__PURE__ */ i(zn, { title: "生成错误", onClose: () => a(!1), children: /* @__PURE__ */ i("div", { className: "writing-preview-error-detail", role: "alert", children: s.failure || W }) }) }),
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
  Ln as WritingPreview
};
