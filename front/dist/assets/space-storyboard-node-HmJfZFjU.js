import { a as o, j as n, S as J } from "./space-storyboard-material-MiXR0kbT.js";
import { a as R, b as H, d as K, u as x } from "./react-Dn6t2o0C.js";
import { ae as Y, ad as F, r as _, x as L, z as U, c as Q, j as q, C as X, n as Z, a4 as k } from "./vendor-icons-P0BZxc8N.js";
import { w as ee, S as ne, y as te, z as re, p as oe, A as se } from "./asset-preview-BSLHKW0F.js";
import { S as ie, a as ae } from "./space-storyboard-material-dialog-B5Ib1UJk.js";
import { u as le, d as de, b as ce, c as ue, a as G } from "./space-storyboard-workspace-D7D1w4dP.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./space-storyboard-node-C1WJO4lk.css", import.meta.url).href]);
function pe(e) {
  const r = A(e), i = A(A(r?.meta)?.storyboard_preview);
  if (i?.type !== "storyboard" || !Array.isArray(i.shots))
    return null;
  const p = [];
  for (const a of i.shots) {
    const t = A(a);
    if (!t || typeof t.id != "string" || !t.id.trim() || !Number.isInteger(t.order) || !Number.isFinite(t.duration) || Number(t.duration) <= 0 || typeof t.description != "string" || typeof t.beat != "string" || typeof t.camera_instruction != "string" || !Array.isArray(t.speech))
      continue;
    const c = [];
    for (const g of t.speech) {
      const u = A(g);
      u && typeof u.id == "string" && typeof u.text == "string" && (u.kind === "dialogue" || u.kind === "narration") && c.push({
        id: u.id,
        kind: u.kind,
        text: u.text,
        ...typeof u.character_id == "string" ? { character_id: u.character_id } : {}
      });
    }
    p.push({
      id: t.id,
      order: Number(t.order),
      duration: Number(t.duration),
      beat: t.beat,
      description: t.description,
      camera_instruction: t.camera_instruction,
      ...typeof t.continue_previous == "boolean" ? { continue_previous: t.continue_previous } : {},
      ...typeof t.image_prompt == "string" ? { image_prompt: t.image_prompt } : {},
      ...typeof t.video_prompt == "string" ? { video_prompt: t.video_prompt } : {},
      ...typeof t.start_framing == "string" ? { start_framing: t.start_framing } : {},
      speech: c
    });
  }
  const s = (Array.isArray(i.materials) ? i.materials : []).flatMap((a) => {
    const t = A(a);
    return t && typeof t.id == "string" && typeof t.name == "string" ? [{ id: t.id, name: t.name }] : [];
  });
  return {
    shots: p,
    materials: s,
    ...typeof i.title == "string" ? { title: i.title } : {},
    ...typeof i.aspect_ratio == "string" && /^\d+:\d+$/.test(i.aspect_ratio) ? { aspect_ratio: i.aspect_ratio } : {}
  };
}
function A(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : null;
}
const me = ["character", "scene", "prop"];
function Re({ workspace: e, readonly: r, node: i, onOpenDetail: p }) {
  const [s, a] = R(null), [t, c] = R(!1), [g, u] = R(""), y = ee(i), f = e?.groups || [], m = !!e?.running, h = r || m ? void 0 : i.onReplaceSettingImage, { selectedNodeId: z, openResult: M, editor: D } = le(
    f.flatMap((l) => l.results),
    h
  ), T = e ? e.workNodeCount - e.completedCount : 0, B = async (l, S) => {
    if (y) {
      c(!0), u("");
      try {
        await i.onSettingMaterials(i.id, S ? [...y.materials, l] : y.materials.map((N) => N.id === l.id ? l : N)), a(null);
      } catch (N) {
        u(N instanceof Error ? N.message : "保存设定失败");
      } finally {
        c(!1);
      }
    }
  }, P = async (l) => {
    if (y) {
      c(!0), u("");
      try {
        await i.onSettingVoiceMode(i.id, l);
      } catch (S) {
        u(S instanceof Error ? S.message : "保存默认配音方式失败");
      } finally {
        c(!1);
      }
    }
  }, b = m ? { text: e?.currentNodeTitle ? `正在生成 ${e.currentNodeTitle}…` : "正在生成形象…", tone: "running" } : g ? { text: g, tone: "error" } : e?.runBlockedReason && T > 0 ? { text: e.runBlockedReason, tone: "muted" } : null;
  return /* @__PURE__ */ o("section", { className: "ws-story-setting nodrag-content", "aria-label": "设定", children: [
    /* @__PURE__ */ o("header", { className: "ws-story-setting-header", children: [
      /* @__PURE__ */ o("span", { className: "ws-story-setting-title", children: [
        /* @__PURE__ */ n(Y, { size: 15, "aria-hidden": "true" }),
        /* @__PURE__ */ n("strong", { children: "设定" }),
        e && e.workNodeCount > 0 ? /* @__PURE__ */ o("small", { children: [
          e.completedCount,
          "/",
          e.workNodeCount,
          " 已生成"
        ] }) : null
      ] }),
      /* @__PURE__ */ o("span", { className: "ws-story-setting-actions", children: [
        y ? /* @__PURE__ */ o(
          "label",
          {
            className: "ws-story-setting-voice nodrag nopan",
            onMouseDown: (l) => l.stopPropagation(),
            children: [
              /* @__PURE__ */ n("span", { children: "配音" }),
              /* @__PURE__ */ o(
                "select",
                {
                  "aria-label": "默认配音方式",
                  value: y.voice_mode || "",
                  disabled: r || m || t,
                  onChange: (l) => {
                    P(l.target.value);
                  },
                  children: [
                    /* @__PURE__ */ n("option", { value: "", disabled: !0, children: "按作品类型" }),
                    ne.map((l) => /* @__PURE__ */ n("option", { value: l, children: te[l] }, l))
                  ]
                }
              )
            ]
          }
        ) : null,
        e ? /* @__PURE__ */ n(ge, { workspace: e, groups: f, pending: T, readonly: r }) : null,
        p && (y || e) ? /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button nodrag nopan",
            onMouseDown: (l) => l.stopPropagation(),
            onClick: C(p),
            children: [
              /* @__PURE__ */ n(F, { size: 13 }),
              /* @__PURE__ */ n("span", { children: "查看详情" })
            ]
          }
        ) : null
      ] })
    ] }),
    b ? /* @__PURE__ */ o("p", { className: `ws-story-setting-status is-${b.tone}`, role: b.tone === "error" ? "alert" : "status", children: [
      b.tone === "running" ? /* @__PURE__ */ n(_, { size: 12, className: "ws-spin" }) : null,
      b.tone === "error" ? /* @__PURE__ */ n(L, { size: 12 }) : null,
      /* @__PURE__ */ n("span", { children: b.text })
    ] }) : null,
    !y && !e ? /* @__PURE__ */ o("div", { className: "ws-story-setting-empty", children: [
      /* @__PURE__ */ n(Y, { size: 20, "aria-hidden": "true" }),
      /* @__PURE__ */ n("strong", { children: "还没有设定" }),
      /* @__PURE__ */ n("span", { children: "在下方描述人物、场景和道具，AI 会整理设定并生成形象" })
    ] }) : /* @__PURE__ */ n(
      de,
      {
        groups: f,
        variant: "canvas",
        renderNode: e?.renderNode || (() => null),
        selectedNodeId: z,
        onOpenResult: M,
        onReferenceResult: r ? void 0 : e?.onReferenceResult,
        materials: y?.materials,
        materialActions: y && !r ? {
          disabled: m || t,
          onEdit: (l) => a({ material: l, creating: !1 }),
          onAdd: (l) => a({ material: re(y.materials, l), creating: !0 })
        } : void 0
      }
    ),
    s && y ? /* @__PURE__ */ n(
      ie,
      {
        material: s.material,
        creating: s.creating,
        readonly: r || t,
        context: "setting",
        loadVoiceOptions: i.onLoadVoiceOptions,
        existingNames: y.materials.filter((l) => l.id !== s.material.id).map((l) => l.name),
        onClose: () => a(null),
        onSave: (l) => {
          B(l, s.creating);
        }
      }
    ) : null,
    D
  ] });
}
function ge({ workspace: e, groups: r, pending: i, readonly: p }) {
  const [s, a] = R(!1), t = H(null);
  if (K(() => {
    if (!s) return;
    const g = (u) => {
      t.current?.contains(u.target) || a(!1);
    };
    return document.addEventListener("pointerdown", g, !0), () => document.removeEventListener("pointerdown", g, !0);
  }, [s]), e.running)
    return /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: "ws-setting-gallery-action nodrag nopan",
        disabled: p || e.stopping || !e.onStop,
        onClick: C(() => e.onStop?.()),
        children: [
          e.stopping ? /* @__PURE__ */ n(_, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ n(U, { size: 11, fill: "currentColor" }),
          e.stopping ? "停止中" : "停止"
        ]
      }
    );
  if (i > 0)
    return /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: "ws-setting-gallery-action is-primary nodrag nopan",
        disabled: p || !!e.runBlockedReason,
        title: e.runBlockedReason || void 0,
        onClick: C(e.onRun),
        children: [
          /* @__PURE__ */ n(q, { size: 11, fill: "currentColor" }),
          "生成形象"
        ]
      }
    );
  const c = me.flatMap((g) => {
    const u = r.find((y) => y.materialType === g)?.onRun;
    return u ? [{ type: g, onRun: u }] : [];
  });
  return c.length === 0 ? null : /* @__PURE__ */ o("div", { ref: t, className: "ws-setting-gallery-menu nodrag nopan", children: [
    /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: "ws-setting-gallery-action",
        disabled: p,
        "aria-expanded": s,
        onClick: C(() => a((g) => !g)),
        children: [
          "重新生成",
          /* @__PURE__ */ n(Q, { size: 12 })
        ]
      }
    ),
    s ? /* @__PURE__ */ n("div", { role: "menu", children: c.map(({ type: g, onRun: u }) => /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        role: "menuitem",
        onClick: C(() => {
          a(!1), u();
        }),
        children: [
          "重做全部",
          J[g]
        ]
      },
      g
    )) }) : null
  ] });
}
function C(e) {
  return (r) => {
    r.preventDefault(), r.stopPropagation(), e();
  };
}
function _e({
  output: e,
  status: r,
  completedShotCount: i = 0,
  targetShotCount: p = 0,
  workspace: s,
  onOpenDetail: a,
  onConfirm: t,
  scriptEditContext: c,
  onRegenerateScreenplay: g
}) {
  const [u, y] = R(
    ce
  ), f = x(
    () => r !== "running" ? oe(e) : null,
    [e, r]
  ), m = x(
    () => r === "running" ? pe(e) : f,
    [e, r, f]
  ), [h, z] = R(!1), [M, D] = R(""), T = async (d, v) => {
    if (!c) return;
    const { onSaved: w, ...I } = c, { editCanvasStoryboardScript: O } = await import("./space-storyboard-shot-request-DGkAhjoM.js").then((E) => E.a);
    w(await O({ ...I, edit: { mode: "shot", shotId: d, instruction: v } }));
  }, B = async (d, v) => {
    if (!c) return;
    const { onSaved: w, ...I } = c, { editCanvasStoryboardScript: O } = await import("./space-storyboard-shot-request-DGkAhjoM.js").then((E) => E.a);
    w(await O({ ...I, edit: { mode: "save", previous: v, storyboard: d } }));
  }, P = async () => {
    if (!(!c || h)) {
      z(!0), D("");
      try {
        const { onSaved: d, ...v } = c, { editCanvasStoryboardScript: w } = await import("./space-storyboard-shot-request-DGkAhjoM.js").then((I) => I.a);
        d(await w({ ...v, edit: { mode: "revision" } }));
      } catch (d) {
        D(d instanceof Error ? d.message : "创建分镜修订稿失败");
      } finally {
        z(!1);
      }
    }
  };
  if (r === "running" && !m?.shots.length)
    return /* @__PURE__ */ o("div", { className: "ws-storyboard-node-state is-running", "aria-live": "polite", children: [
      /* @__PURE__ */ n(_, { size: 22, className: "ws-spin" }),
      /* @__PURE__ */ n("strong", { children: W(
        m?.shots.length || i,
        p
      ) })
    ] });
  if (r === "error")
    return /* @__PURE__ */ n(
      $,
      {
        icon: /* @__PURE__ */ n(L, { size: 28 }),
        title: "分镜生成失败",
        description: "请检查输入后重新生成",
        tone: "error"
      }
    );
  if (r === "empty")
    return /* @__PURE__ */ n(
      $,
      {
        icon: /* @__PURE__ */ n(k, { size: 28 }),
        title: "分镜等待生成",
        description: "运行后展示镜头描述"
      }
    );
  if (!m)
    return /* @__PURE__ */ n(
      $,
      {
        icon: /* @__PURE__ */ n(L, { size: 28 }),
        title: "分镜格式异常",
        description: "打开详情查看原始结果或重新生成",
        tone: "error",
        onOpenDetail: a
      }
    );
  if (m.screenplay && !m.shots.length)
    return /* @__PURE__ */ o("section", { className: "ws-storyboard-node", children: [
      /* @__PURE__ */ o("header", { className: "ws-storyboard-node-summary", children: [
        /* @__PURE__ */ o("strong", { children: [
          m.title,
          " · 剧本"
        ] }),
        /* @__PURE__ */ o("span", { children: [
          m.screenplay.parts.length,
          " 场"
        ] })
      ] }),
      /* @__PURE__ */ n("div", { style: { padding: 16, whiteSpace: "pre-wrap" }, children: m.screenplay.parts.map((d) => d.title + `
` + d.description).join(`

`) }),
      /* @__PURE__ */ o("div", { className: "ws-storyboard-node-summary-actions", children: [
        a && /* @__PURE__ */ n(j, { onOpenDetail: () => a() }),
        g && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button nodrag nopan",
            onClick: (d) => {
              d.stopPropagation(), g();
            },
            children: m.screenplay ? "重做剧本" : "重做分镜"
          }
        ),
        t && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button is-primary nodrag nopan",
            onClick: (d) => {
              d.stopPropagation(), t();
            },
            children: "继续生成分镜"
          }
        )
      ] })
    ] });
  const b = f ? se(f) : !1, l = !!(c && r === "complete" && !b && !s?.running), S = c?.node.resultRef?.asset_id || c?.node.asset?.id, N = c?.node.resultRef?.version_id || c?.node.asset?.version_id, V = m.shots.reduce(
    (d, v) => d + v.speech.filter((w) => w.text.trim()).length,
    0
  );
  return /* @__PURE__ */ o("section", { className: `ws-storyboard-node is-${r}`, children: [
    /* @__PURE__ */ o("header", { className: "ws-storyboard-node-summary", children: [
      /* @__PURE__ */ o("div", { className: "ws-storyboard-node-summary-copy", children: [
        /* @__PURE__ */ o("div", { children: [
          /* @__PURE__ */ n("strong", { children: m.title || "分镜脚本" }),
          r !== "running" ? /* @__PURE__ */ o("span", { className: `ws-storyboard-node-complete${b ? "" : " is-draft"}`, children: [
            b ? /* @__PURE__ */ n(X, { size: 14 }) : null,
            b ? "已确认" : "草稿"
          ] }) : null
        ] }),
        /* @__PURE__ */ o("span", { children: [
          m.shots.length,
          " 个镜头 ·",
          " ",
          m.shots.reduce((d, v) => d + v.duration, 0),
          " ",
          "秒",
          V > 0 ? ` · ${V} 条语音` : ""
        ] })
      ] }),
      /* @__PURE__ */ o("div", { className: "ws-storyboard-node-summary-actions", children: [
        m.screenplay && g && !h && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "ws-storyboard-detail-button nodrag nopan",
            onClick: (d) => {
              d.stopPropagation(), g();
            },
            children: "重做剧本"
          }
        ),
        s && r !== "running" ? /* @__PURE__ */ n(
          ye,
          {
            data: s,
            onRemake: b && c ? P : void 0,
            remaking: h
          }
        ) : null,
        a && !h ? /* @__PURE__ */ n(
          j,
          {
            onOpenDetail: () => a()
          }
        ) : null,
        r !== "running" && !b && t ? /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            disabled: h,
            "aria-label": "确认脚本",
            className: "ws-storyboard-detail-button is-primary nodrag nopan",
            onMouseDown: (d) => d.stopPropagation(),
            onClick: (d) => {
              d.preventDefault(), d.stopPropagation(), t();
            },
            children: [
              /* @__PURE__ */ n(Z, { size: 13 }),
              /* @__PURE__ */ n("span", { children: "确认脚本" })
            ]
          }
        ) : null
      ] })
    ] }),
    r === "running" ? /* @__PURE__ */ o("div", { className: "ws-storyboard-node-production-status", role: "status", children: [
      /* @__PURE__ */ n(_, { size: 13, className: "ws-spin" }),
      /* @__PURE__ */ n("span", { children: W(
        m?.shots.length || i,
        p
      ) })
    ] }) : null,
    s?.running ? /* @__PURE__ */ o("div", { className: "ws-storyboard-node-production-status", role: "status", children: [
      /* @__PURE__ */ n(_, { size: 13, className: "ws-spin" }),
      /* @__PURE__ */ o("span", { children: [
        s.executionStatus,
        s.currentNodeTitle ? ` · ${s.currentNodeTitle}` : ""
      ] }),
      /* @__PURE__ */ o("strong", { children: [
        s.completedCount,
        "/",
        s.workNodeCount,
        " 已完成"
      ] })
    ] }) : null,
    /* @__PURE__ */ n(
      ue,
      {
        activeSectionId: u,
        groups: s?.groups || [],
        settingSource: s?.settingSource,
        onReferenceResult: s?.onReferenceResult,
        settings: s?.settingSource ? void 0 : {
          materials: f?.materials,
          materialActions: l && a ? {
            disabled: h,
            onEdit: (d) => a(G, { section: "materials", materialType: d.type, materialId: d.id }),
            onAdd: (d) => a(G, { section: "materials", materialType: d, addMaterial: !0 })
          } : void 0
        },
        mediaAspect: m.aspect_ratio,
        scriptContent: /* @__PURE__ */ o("div", { className: "ws-storyboard-node-body nowheel", children: [
          /* @__PURE__ */ n(
            ae,
            {
              shots: m.shots,
              storyboard: f || void 0,
              groups: s?.groups,
              promptVersion: c && S && N ? {
                projectId: c.projectId,
                assetId: S,
                versionId: N
              } : void 0,
              onSave: l ? B : void 0,
              onGenerate: l ? T : void 0,
              onCreateRevision: b && !s?.running && c ? P : void 0,
              disabled: h,
              onBusyChange: z
            }
          ),
          M ? /* @__PURE__ */ n("p", { className: "ws-storyboard-shot-list-error", role: "alert", children: M }) : null
        ] }),
        renderNode: s?.renderNode || be,
        onActiveSectionChange: y
      }
    )
  ] });
}
function ye({
  data: e,
  onRemake: r,
  remaking: i = !1
}) {
  if (e.running)
    return /* @__PURE__ */ o(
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
          e.stopping ? /* @__PURE__ */ n(_, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ n(U, { size: 12, fill: "currentColor" }),
          /* @__PURE__ */ n("span", { children: e.stopping ? "停止中" : "停止" })
        ]
      }
    );
  const p = e.workNodeCount > 0 && e.completedCount >= e.workNodeCount, s = p ? "" : e.runBlockedReason;
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: "ws-storyboard-workspace-run nodrag nopan",
      "aria-label": p ? "重新制作" : s || "执行制作区",
      disabled: i || (p ? !r : !!s),
      title: p ? "基于当前分镜创建新草稿" : s || void 0,
      onMouseDown: (a) => a.stopPropagation(),
      onClick: (a) => {
        a.preventDefault(), a.stopPropagation(), p ? r?.() : e.onRun();
      },
      children: [
        i ? /* @__PURE__ */ n(_, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ n(q, { size: 13, fill: "currentColor" }),
        /* @__PURE__ */ n("span", { children: i ? "创建中" : p ? "重新制作" : "开始制作" })
      ]
    }
  );
}
function be() {
  return null;
}
function W(e, r) {
  return r > 0 && e >= r ? `已完成 ${e} / ${r} 个镜头，正在整理脚本` : e > 0 && r > 0 ? `已完成 ${e} / ${r} 个镜头，正在继续` : e > 0 ? `已完成 ${e} 个镜头，正在继续` : r > 0 ? `分镜规划完成，共 ${r} 个分镜` : "正在规划分镜";
}
function $({
  icon: e,
  title: r,
  description: i,
  tone: p = "default",
  onOpenDetail: s
}) {
  return /* @__PURE__ */ o(
    "div",
    {
      className: `ws-storyboard-node-state is-${p}`,
      role: p === "error" ? "alert" : void 0,
      children: [
        /* @__PURE__ */ n("span", { className: "ws-storyboard-node-state-icon", children: e }),
        /* @__PURE__ */ n("strong", { children: r }),
        /* @__PURE__ */ n("span", { children: i }),
        s ? /* @__PURE__ */ n(j, { label: "打开详情", onOpenDetail: s }) : null
      ]
    }
  );
}
function j({
  label: e = "打开完整分镜",
  onOpenDetail: r
}) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: "button",
      className: "ws-storyboard-detail-button nodrag nopan",
      onMouseDown: (i) => i.stopPropagation(),
      onClick: (i) => {
        i.preventDefault(), i.stopPropagation(), r();
      },
      children: [
        /* @__PURE__ */ n(F, { size: 13 }),
        /* @__PURE__ */ n("span", { children: e })
      ]
    }
  );
}
export {
  Re as StorySettingNodeContent,
  _e as StoryboardNodeContent
};
