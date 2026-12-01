import { a as s, j as n, S as K } from "./preloadable-Bb8h3OPm.js";
import { a as w, b as H, d as J, u as G } from "./file-kind-X0KKJPkQ.js";
import { a3 as V, a4 as W, r as R, x as E, z as U, c as Q, j as q, C as X, n as Z, a5 as k } from "./vendor-icons-B1zF1_4n.js";
import { x as ee, p as ne, y as te } from "./asset-audio-preview-C4yBsidb.js";
import { S as re, a as oe } from "./space-storyboard-material-dialog-BjxseXhM.js";
import { u as se, d as ie, b as ae, c as le, a as Y } from "./space-storyboard-workspace-LV2S7xV4.js";
import { s as de } from "./space-content-view-D2FDRyiW.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./space-storyboard-node-COpyCKeN.css", import.meta.url).href]);
function ce(e) {
  const t = A(e), i = A(A(t?.meta)?.storyboard_preview);
  if (i?.type !== "storyboard" || !Array.isArray(i.shots))
    return null;
  const u = [];
  for (const a of i.shots) {
    const o = A(a);
    if (!o || typeof o.id != "string" || !o.id.trim() || !Number.isInteger(o.order) || !Number.isFinite(o.duration) || Number(o.duration) <= 0 || typeof o.description != "string" || typeof o.beat != "string" || typeof o.camera_instruction != "string" || !Array.isArray(o.speech))
      continue;
    const c = [];
    for (const g of o.speech) {
      const p = A(g);
      p && typeof p.id == "string" && typeof p.text == "string" && (p.kind === "dialogue" || p.kind === "narration") && c.push({
        id: p.id,
        kind: p.kind,
        text: p.text,
        ...typeof p.character_id == "string" ? { character_id: p.character_id } : {}
      });
    }
    u.push({
      id: o.id,
      order: Number(o.order),
      duration: Number(o.duration),
      beat: o.beat,
      description: o.description,
      camera_instruction: o.camera_instruction,
      ...typeof o.start_framing == "string" ? { start_framing: o.start_framing } : {},
      speech: c
    });
  }
  const r = (Array.isArray(i.materials) ? i.materials : []).flatMap((a) => {
    const o = A(a);
    return o && typeof o.id == "string" && typeof o.name == "string" ? [{ id: o.id, name: o.name }] : [];
  });
  return {
    shots: u,
    materials: r,
    ...typeof i.title == "string" ? { title: i.title } : {},
    ...typeof i.aspect_ratio == "string" && /^\d+:\d+$/.test(i.aspect_ratio) ? { aspect_ratio: i.aspect_ratio } : {}
  };
}
function A(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
const ue = ["character", "scene", "prop"];
function we({ workspace: e, readonly: t, node: i, onOpenDetail: u }) {
  const [r, a] = w(null), [o, c] = w(!1), [g, p] = w(""), y = de(i), b = e?.groups || [], m = !!e?.running, f = t || m ? void 0 : i.onReplaceSettingImage, { selectedNodeId: _, openResult: M, editor: P } = se(
    b.flatMap((d) => d.results),
    f
  ), T = e ? e.workNodeCount - e.completedCount : 0, B = async (d, z) => {
    if (y) {
      c(!0), p("");
      try {
        await i.onSettingMaterials(i.id, z ? [...y.materials, d] : y.materials.map((v) => v.id === d.id ? d : v)), a(null);
      } catch (v) {
        p(v instanceof Error ? v.message : "保存设定失败");
      } finally {
        c(!1);
      }
    }
  }, h = m ? { text: e?.currentNodeTitle ? `正在生成 ${e.currentNodeTitle}…` : "正在生成形象…", tone: "running" } : g ? { text: g, tone: "error" } : e?.runBlockedReason && T > 0 ? { text: e.runBlockedReason, tone: "muted" } : null;
  return /* @__PURE__ */ s("section", { className: "ws-story-setting nodrag-content", "aria-label": "设定", children: [
    /* @__PURE__ */ s("header", { className: "ws-story-setting-header", children: [
      /* @__PURE__ */ s("span", { className: "ws-story-setting-title", children: [
        /* @__PURE__ */ n(V, { size: 15, "aria-hidden": "true" }),
        /* @__PURE__ */ n("strong", { children: "设定" }),
        e && e.workNodeCount > 0 ? /* @__PURE__ */ s("small", { children: [
          e.completedCount,
          "/",
          e.workNodeCount,
          " 已生成"
        ] }) : null
      ] }),
      /* @__PURE__ */ s("span", { className: "ws-story-setting-actions", children: [
        e ? /* @__PURE__ */ n(pe, { workspace: e, groups: b, pending: T, readonly: t }) : null,
        u && (y || e) ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button nodrag nopan",
            onMouseDown: (d) => d.stopPropagation(),
            onClick: C(u),
            children: [
              /* @__PURE__ */ n(W, { size: 13 }),
              /* @__PURE__ */ n("span", { children: "查看详情" })
            ]
          }
        ) : null
      ] })
    ] }),
    h ? /* @__PURE__ */ s("p", { className: `ws-story-setting-status is-${h.tone}`, role: h.tone === "error" ? "alert" : "status", children: [
      h.tone === "running" ? /* @__PURE__ */ n(R, { size: 12, className: "ws-spin" }) : null,
      h.tone === "error" ? /* @__PURE__ */ n(E, { size: 12 }) : null,
      /* @__PURE__ */ n("span", { children: h.text })
    ] }) : null,
    !y && !e ? /* @__PURE__ */ s("div", { className: "ws-story-setting-empty", children: [
      /* @__PURE__ */ n(V, { size: 20, "aria-hidden": "true" }),
      /* @__PURE__ */ n("strong", { children: "还没有设定" }),
      /* @__PURE__ */ n("span", { children: "在下方描述人物、场景和道具，AI 会整理设定并生成形象" })
    ] }) : /* @__PURE__ */ n(
      ie,
      {
        groups: b,
        variant: "canvas",
        renderNode: e?.renderNode || (() => null),
        selectedNodeId: _,
        onOpenResult: M,
        onReferenceResult: t ? void 0 : e?.onReferenceResult,
        materials: y?.materials,
        materialActions: y && !t ? {
          disabled: m || o,
          onEdit: (d) => a({ material: d, creating: !1 }),
          onAdd: (d) => a({ material: ee(y.materials, d), creating: !0 })
        } : void 0
      }
    ),
    r && y ? /* @__PURE__ */ n(
      re,
      {
        material: r.material,
        creating: r.creating,
        readonly: t || o,
        context: "setting",
        loadVoiceOptions: i.onLoadVoiceOptions,
        existingNames: y.materials.filter((d) => d.id !== r.material.id).map((d) => d.name),
        onClose: () => a(null),
        onSave: (d) => {
          B(d, r.creating);
        }
      }
    ) : null,
    P
  ] });
}
function pe({ workspace: e, groups: t, pending: i, readonly: u }) {
  const [r, a] = w(!1), o = H(null);
  if (J(() => {
    if (!r) return;
    const g = (p) => {
      o.current?.contains(p.target) || a(!1);
    };
    return document.addEventListener("pointerdown", g, !0), () => document.removeEventListener("pointerdown", g, !0);
  }, [r]), e.running)
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "ws-setting-gallery-action nodrag nopan",
        disabled: u || e.stopping || !e.onStop,
        onClick: C(() => e.onStop?.()),
        children: [
          e.stopping ? /* @__PURE__ */ n(R, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ n(U, { size: 11, fill: "currentColor" }),
          e.stopping ? "停止中" : "停止"
        ]
      }
    );
  if (i > 0)
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "ws-setting-gallery-action is-primary nodrag nopan",
        disabled: u || !!e.runBlockedReason,
        title: e.runBlockedReason || void 0,
        onClick: C(e.onRun),
        children: [
          /* @__PURE__ */ n(q, { size: 11, fill: "currentColor" }),
          "生成形象"
        ]
      }
    );
  const c = ue.flatMap((g) => {
    const p = t.find((y) => y.materialType === g)?.onRun;
    return p ? [{ type: g, onRun: p }] : [];
  });
  return c.length === 0 ? null : /* @__PURE__ */ s("div", { ref: o, className: "ws-setting-gallery-menu nodrag nopan", children: [
    /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "ws-setting-gallery-action",
        disabled: u,
        "aria-expanded": r,
        onClick: C(() => a((g) => !g)),
        children: [
          "重新生成",
          /* @__PURE__ */ n(Q, { size: 12 })
        ]
      }
    ),
    r ? /* @__PURE__ */ n("div", { role: "menu", children: c.map(({ type: g, onRun: p }) => /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        role: "menuitem",
        onClick: C(() => {
          a(!1), p();
        }),
        children: [
          "重做全部",
          K[g]
        ]
      },
      g
    )) }) : null
  ] });
}
function C(e) {
  return (t) => {
    t.preventDefault(), t.stopPropagation(), e();
  };
}
function Re({
  output: e,
  status: t,
  completedShotCount: i = 0,
  targetShotCount: u = 0,
  workspace: r,
  onOpenDetail: a,
  onConfirm: o,
  scriptEditContext: c,
  onRegenerateScreenplay: g
}) {
  const [p, y] = w(
    ae
  ), b = G(
    () => t !== "running" ? ne(e) : null,
    [e, t]
  ), m = G(
    () => t === "running" ? ce(e) : b,
    [e, t, b]
  ), [f, _] = w(!1), [M, P] = w(""), T = async (l, N) => {
    if (!c) return;
    const { onSaved: S, ...I } = c, { editCanvasStoryboardScript: D } = await import("./space-storyboard-shot-request-BJi0Rcof.js").then(($) => $.a);
    S(await D({ ...I, edit: { mode: "shot", shotId: l, instruction: N } }));
  }, B = async (l, N) => {
    if (!c) return;
    const { onSaved: S, ...I } = c, { editCanvasStoryboardScript: D } = await import("./space-storyboard-shot-request-BJi0Rcof.js").then(($) => $.a);
    S(await D({ ...I, edit: { mode: "save", previous: N, storyboard: l } }));
  }, h = async () => {
    if (!(!c || f)) {
      _(!0), P("");
      try {
        const { onSaved: l, ...N } = c, { editCanvasStoryboardScript: S } = await import("./space-storyboard-shot-request-BJi0Rcof.js").then((I) => I.a);
        l(await S({ ...N, edit: { mode: "revision" } }));
      } catch (l) {
        P(l instanceof Error ? l.message : "创建分镜修订稿失败");
      } finally {
        _(!1);
      }
    }
  };
  if (t === "running" && !m?.shots.length)
    return /* @__PURE__ */ s("div", { className: "ws-storyboard-node-state is-running", "aria-live": "polite", children: [
      /* @__PURE__ */ n(R, { size: 22, className: "ws-spin" }),
      /* @__PURE__ */ n("strong", { children: F(
        m?.shots.length || i,
        u
      ) })
    ] });
  if (t === "error")
    return /* @__PURE__ */ n(
      L,
      {
        icon: /* @__PURE__ */ n(E, { size: 28 }),
        title: "分镜生成失败",
        description: "请检查输入后重新生成",
        tone: "error"
      }
    );
  if (t === "empty")
    return /* @__PURE__ */ n(
      L,
      {
        icon: /* @__PURE__ */ n(k, { size: 28 }),
        title: "分镜等待生成",
        description: "运行后展示镜头描述"
      }
    );
  if (!m)
    return /* @__PURE__ */ n(
      L,
      {
        icon: /* @__PURE__ */ n(E, { size: 28 }),
        title: "分镜格式异常",
        description: "打开详情查看原始结果或重新生成",
        tone: "error",
        onOpenDetail: a
      }
    );
  if (m.screenplay && !m.shots.length)
    return /* @__PURE__ */ s("section", { className: "ws-storyboard-node", children: [
      /* @__PURE__ */ s("header", { className: "ws-storyboard-node-summary", children: [
        /* @__PURE__ */ s("strong", { children: [
          m.title,
          " · 剧本"
        ] }),
        /* @__PURE__ */ s("span", { children: [
          m.screenplay.parts.length,
          " 场"
        ] })
      ] }),
      /* @__PURE__ */ n("div", { style: { padding: 16, whiteSpace: "pre-wrap" }, children: m.screenplay.parts.map((l) => l.title + `
` + l.description).join(`

`) }),
      /* @__PURE__ */ s("div", { className: "ws-storyboard-node-summary-actions", children: [
        a && /* @__PURE__ */ n(j, { onOpenDetail: () => a() }),
        g && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button nodrag nopan",
            onClick: (l) => {
              l.stopPropagation(), g();
            },
            children: m.screenplay ? "重做剧本" : "重做分镜"
          }
        ),
        o && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button is-primary nodrag nopan",
            onClick: (l) => {
              l.stopPropagation(), o();
            },
            children: "继续生成分镜"
          }
        )
      ] })
    ] });
  const d = b ? te(b) : !1, z = !!(c && t === "complete" && !d && !r?.running), v = c?.node.resultRef?.asset_id || c?.node.asset?.id, O = c?.node.resultRef?.version_id || c?.node.asset?.version_id, x = m.shots.reduce(
    (l, N) => l + N.speech.filter((S) => S.text.trim()).length,
    0
  );
  return /* @__PURE__ */ s("section", { className: `ws-storyboard-node is-${t}`, children: [
    /* @__PURE__ */ s("header", { className: "ws-storyboard-node-summary", children: [
      /* @__PURE__ */ s("div", { className: "ws-storyboard-node-summary-copy", children: [
        /* @__PURE__ */ s("div", { children: [
          /* @__PURE__ */ n("strong", { children: m.title || "分镜脚本" }),
          t !== "running" ? /* @__PURE__ */ s("span", { className: `ws-storyboard-node-complete${d ? "" : " is-draft"}`, children: [
            d ? /* @__PURE__ */ n(X, { size: 14 }) : null,
            d ? "已确认" : "草稿"
          ] }) : null
        ] }),
        /* @__PURE__ */ s("span", { children: [
          m.shots.length,
          " 个镜头 ·",
          " ",
          m.shots.reduce((l, N) => l + N.duration, 0),
          " ",
          "秒",
          x > 0 ? ` · ${x} 条语音` : ""
        ] })
      ] }),
      /* @__PURE__ */ s("div", { className: "ws-storyboard-node-summary-actions", children: [
        m.screenplay && g && !f && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button nodrag nopan",
            onClick: (l) => {
              l.stopPropagation(), g();
            },
            children: "重做剧本"
          }
        ),
        r && t !== "running" ? /* @__PURE__ */ n(
          me,
          {
            data: r,
            onRemake: d && c ? h : void 0,
            remaking: f
          }
        ) : null,
        a && !f ? /* @__PURE__ */ n(
          j,
          {
            onOpenDetail: () => a()
          }
        ) : null,
        t !== "running" && !d && o ? /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            disabled: f,
            "aria-label": "确认脚本",
            className: "ws-storyboard-detail-button is-primary nodrag nopan",
            onMouseDown: (l) => l.stopPropagation(),
            onClick: (l) => {
              l.preventDefault(), l.stopPropagation(), o();
            },
            children: [
              /* @__PURE__ */ n(Z, { size: 13 }),
              /* @__PURE__ */ n("span", { children: "确认脚本" })
            ]
          }
        ) : null
      ] })
    ] }),
    t === "running" ? /* @__PURE__ */ s("div", { className: "ws-storyboard-node-production-status", role: "status", children: [
      /* @__PURE__ */ n(R, { size: 13, className: "ws-spin" }),
      /* @__PURE__ */ n("span", { children: F(
        m?.shots.length || i,
        u
      ) })
    ] }) : null,
    r?.running ? /* @__PURE__ */ s("div", { className: "ws-storyboard-node-production-status", role: "status", children: [
      /* @__PURE__ */ n(R, { size: 13, className: "ws-spin" }),
      /* @__PURE__ */ s("span", { children: [
        r.executionStatus,
        r.currentNodeTitle ? ` · ${r.currentNodeTitle}` : ""
      ] }),
      /* @__PURE__ */ s("strong", { children: [
        r.completedCount,
        "/",
        r.workNodeCount,
        " 已完成"
      ] })
    ] }) : null,
    /* @__PURE__ */ n(
      le,
      {
        activeSectionId: p,
        groups: r?.groups || [],
        settingSource: r?.settingSource,
        onReferenceResult: r?.onReferenceResult,
        settings: r?.settingSource ? void 0 : {
          materials: b?.materials,
          materialActions: z && a ? {
            disabled: f,
            onEdit: (l) => a(Y, { section: "materials", materialType: l.type, materialId: l.id }),
            onAdd: (l) => a(Y, { section: "materials", materialType: l, addMaterial: !0 })
          } : void 0
        },
        mediaAspect: m.aspect_ratio,
        scriptContent: /* @__PURE__ */ s("div", { className: "ws-storyboard-node-body nowheel", children: [
          /* @__PURE__ */ n(
            oe,
            {
              shots: m.shots,
              storyboard: b || void 0,
              groups: r?.groups,
              promptVersion: c && v && O ? {
                projectId: c.projectId,
                assetId: v,
                versionId: O
              } : void 0,
              onSave: z ? B : void 0,
              onGenerate: z ? T : void 0,
              onCreateRevision: d && !r?.running && c ? h : void 0,
              disabled: f,
              onBusyChange: _
            }
          ),
          M ? /* @__PURE__ */ n("p", { className: "ws-storyboard-shot-list-error", role: "alert", children: M }) : null
        ] }),
        renderNode: r?.renderNode || ge,
        onActiveSectionChange: y
      }
    )
  ] });
}
function me({
  data: e,
  onRemake: t,
  remaking: i = !1
}) {
  if (e.running)
    return /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "ws-storyboard-workspace-run is-stop nodrag nopan",
        "aria-label": "停止制作区执行",
        title: "停止制作区执行",
        disabled: e.stopping || !e.onStop,
        onMouseDown: (a) => a.stopPropagation(),
        onClick: (a) => {
          a.preventDefault(), a.stopPropagation(), e.onStop?.();
        },
        children: [
          e.stopping ? /* @__PURE__ */ n(R, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ n(U, { size: 12, fill: "currentColor" }),
          /* @__PURE__ */ n("span", { children: e.stopping ? "停止中" : "停止" })
        ]
      }
    );
  const u = e.workNodeCount > 0 && e.completedCount >= e.workNodeCount, r = u ? "" : e.runBlockedReason;
  return /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: "ws-storyboard-workspace-run nodrag nopan",
      "aria-label": u ? "重新制作" : r || "执行制作区",
      disabled: i || (u ? !t : !!r),
      title: u ? "基于当前分镜创建新草稿" : r || void 0,
      onMouseDown: (a) => a.stopPropagation(),
      onClick: (a) => {
        a.preventDefault(), a.stopPropagation(), u ? t?.() : e.onRun();
      },
      children: [
        i ? /* @__PURE__ */ n(R, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ n(q, { size: 13, fill: "currentColor" }),
        /* @__PURE__ */ n("span", { children: i ? "创建中" : u ? "重新制作" : "开始制作" })
      ]
    }
  );
}
function ge() {
  return null;
}
function F(e, t) {
  return t > 0 && e >= t ? `已完成 ${e} / ${t} 个镜头，正在整理脚本` : e > 0 && t > 0 ? `已完成 ${e} / ${t} 个镜头，正在继续` : e > 0 ? `已完成 ${e} 个镜头，正在继续` : t > 0 ? `分镜规划完成，共 ${t} 个分镜` : "正在规划分镜";
}
function L({
  icon: e,
  title: t,
  description: i,
  tone: u = "default",
  onOpenDetail: r
}) {
  return /* @__PURE__ */ s(
    "div",
    {
      className: `ws-storyboard-node-state is-${u}`,
      role: u === "error" ? "alert" : void 0,
      children: [
        /* @__PURE__ */ n("span", { className: "ws-storyboard-node-state-icon", children: e }),
        /* @__PURE__ */ n("strong", { children: t }),
        /* @__PURE__ */ n("span", { children: i }),
        r ? /* @__PURE__ */ n(j, { label: "打开详情", onOpenDetail: r }) : null
      ]
    }
  );
}
function j({
  label: e = "打开完整分镜",
  onOpenDetail: t
}) {
  return /* @__PURE__ */ s(
    "button",
    {
      type: "button",
      className: "ws-storyboard-detail-button nodrag nopan",
      onMouseDown: (i) => i.stopPropagation(),
      onClick: (i) => {
        i.preventDefault(), i.stopPropagation(), t();
      },
      children: [
        /* @__PURE__ */ n(W, { size: 13 }),
        /* @__PURE__ */ n("span", { children: e })
      ]
    }
  );
}
export {
  we as StorySettingNodeContent,
  Re as StoryboardNodeContent
};
