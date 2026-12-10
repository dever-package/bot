import { a as o, j as e, S as be } from "./preloadable-B1T3VoY7.js";
import { r as te, af as ye, c as ge, a4 as ve, d as fe, ag as we, h as le, P as Ne, X as De, n as Ce } from "./vendor-icons-uzUOeKcu.js";
import { a as d, n as Se, b as de, d as ce } from "./file-kind-X0KKJPkQ.js";
import { M as _e, o as Ie, a as Ee, s as ae, q as ke } from "./asset-audio-preview-DGbUE9x_.js";
import { D as ue, g as Oe, h as Le, B as Te } from "./asset-preview-CQng4JE5.js";
import { w as ne, s as Re, f as Pe } from "./space-storyboard-shot-request-CbbwT7j8.js";
import { S as Ae } from "./space-sequence-card-5ex1Xnm_.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./space-storyboard-material-dialog-BRJT4Jl-.css", import.meta.url).href]);
await window.DeverFront?.ensureCompat?.(["@/components/ui/dialog"]);
const J = window.DeverFront?.sdk?.getCompatModule("@/components/ui/dialog");
if (!J || Object.keys(J).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/ui/dialog");
const Fe = J.Dialog, ze = J.DialogContent, Me = J.DialogDescription, Be = J.DialogTitle, xe = [
  { key: "camera", label: "镜头语言" },
  { key: "image", label: "图片提示词" },
  { key: "video", label: "视频提示词" }
];
function $e({ storyboard: l, index: n, groups: F, promptVersion: h, onSave: c, onGenerate: L, onCreateRevision: T, onClose: S }) {
  const [p, E] = d(l), [g] = d(l), [_, H] = d(""), [R, y] = d("camera"), w = Se(), N = g.shots[n], b = p.shots[n], [k, j] = d(String(b.duration)), [D, v] = d(""), [B, z] = d(""), [P, x] = d(!1), s = de(null), m = !c, f = ie(n), I = k !== String(N.duration) || JSON.stringify(p.shots) !== JSON.stringify(g.shots), r = Number(k), M = Math.max(_e, ...b.captions.map((t) => Math.ceil(t.end_time))), V = Number.isSafeInteger(r) && r >= M, { start: O, end: $ } = Ie(p.shots, n, p.chapter_boundary?.connection === "continue"), K = F?.flatMap((t) => t.results) || [], he = n > 0 && K.some(({ node: t, status: i }) => i === "complete" && t.storyboardItem?.itemType === "shot" && t.storyboardItem.shotId === p.shots[n - 1].id), me = K.find(({ node: t }) => t.storyboardItem?.itemType === "shot" && t.storyboardItem.shotId === b.id)?.node;
  ce(() => {
    const t = document.activeElement;
    return () => {
      t instanceof HTMLElement && t.isConnected && t.focus({ preventScroll: !0 });
    };
  }, []);
  const X = (t, i) => {
    E((a) => ({ ...a, shots: a.shots.map((u, C) => C === t ? i(u) : u) }));
  }, W = (t, i) => {
    X(n, (a) => ({ ...a, ...Re(a, t, i) }));
  }, A = !!D, Q = async (t, i) => {
    if (!A) {
      v(t), z("");
      try {
        await i(), S();
      } catch (a) {
        z(a instanceof Error ? a.message : "操作失败，请重试");
      } finally {
        v("");
      }
    }
  }, oe = D === "save" || D === "revision", G = () => {
    if (!oe) {
      if (!I) {
        S();
        return;
      }
      s.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, x(!0);
    }
  }, Z = (t, i, a, u = 3) => /* @__PURE__ */ o("label", { className: "ws-storyboard-shot-field", children: [
    /* @__PURE__ */ e("span", { children: t }),
    /* @__PURE__ */ e("textarea", { rows: u, value: i, readOnly: m || A, onChange: (C) => a(C.target.value) })
  ] }), ee = (t, i, a, u) => {
    const C = p.shots[i];
    return /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-prompt", children: [
      u ? /* @__PURE__ */ e("small", { children: u }) : null,
      /* @__PURE__ */ o("label", { className: "ws-storyboard-shot-field", children: [
        /* @__PURE__ */ e("span", { children: t }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 4,
            value: C.prompt_overrides?.[a] ?? ae(C, a),
            readOnly: m || A,
            onChange: (q) => {
              const Y = q.target.value;
              X(i, (se) => ({ ...se, prompt_overrides: { ...se.prompt_overrides, [a]: Y } }));
            }
          }
        )
      ] }),
      !m && C.prompt_overrides?.[a] !== void 0 ? /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "ws-storyboard-shot-action",
          disabled: A,
          onClick: () => X(i, (q) => ne(q, a, ae(q, a))),
          children: "恢复自动"
        }
      ) : null
    ] });
  }, re = (t, i) => {
    const a = t === "entry" ? O : $;
    a && X(a.shotIndex, (u) => ({ ...u, continuity_state: {
      ...u.continuity_state,
      [a.role === "start" ? "entry" : "exit"]: i
    } }));
  }, pe = () => {
    !c || !I || !V || Q("save", async () => {
      const t = p.shots.map((i, a) => {
        let u = a === n ? {
          ...i,
          duration: r,
          capture_duration: i.capture_duration != null && i.capture_duration >= r ? i.capture_duration : void 0
        } : i;
        for (const C of ["start", "end", "video"])
          u.prompt_overrides?.[C] !== void 0 && (u = ne(u, C, u.prompt_overrides[C]));
        return u;
      });
      await c({ ...p, shots: t }, g);
    });
  };
  return /* @__PURE__ */ o(
    Le,
    {
      ariaLabel: f + "编辑",
      layer: "nested",
      className: "ws-storyboard-shot-edit-layer",
      onRequestClose: G,
      header: /* @__PURE__ */ e(Oe, { icon: /* @__PURE__ */ e(ve, { size: 16 }), title: f, subtitle: m ? b.duration + " 秒" : "微调镜头", onClose: G }),
      children: [
        /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-editor", children: [
          /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-editor-body", children: [
            /* @__PURE__ */ o("section", { className: "ws-storyboard-shot-brief", "aria-label": "镜头概况", children: [
              /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-brief-head", children: [
                m ? /* @__PURE__ */ e("span", { children: "镜头描述" }) : /* @__PURE__ */ e("label", { htmlFor: w + "-description", children: "镜头描述" }),
                m ? null : /* @__PURE__ */ o("label", { className: "ws-storyboard-shot-duration", children: [
                  "时长",
                  /* @__PURE__ */ e(
                    "input",
                    {
                      type: "number",
                      "aria-label": "时长（秒）",
                      min: M,
                      step: 1,
                      value: k,
                      disabled: A,
                      onChange: (t) => j(t.target.value)
                    }
                  ),
                  "秒"
                ] })
              ] }),
              m ? /* @__PURE__ */ e("p", { children: b.description }) : /* @__PURE__ */ e(
                "textarea",
                {
                  id: w + "-description",
                  rows: 3,
                  value: b.description,
                  readOnly: A,
                  onChange: (t) => W("description", t.target.value)
                }
              )
            ] }),
            L ? /* @__PURE__ */ o("form", { className: "ws-storyboard-shot-rewrite", onSubmit: (t) => {
              t.preventDefault(), t.stopPropagation(), I || Q("generate", () => L(_.trim()));
            }, children: [
              /* @__PURE__ */ e("label", { htmlFor: w + "-instruction", children: "用一句话改这一镜" }),
              /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-rewrite-row", children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    id: w + "-instruction",
                    placeholder: "例如：沿着纸船平稳跟拍",
                    value: _,
                    disabled: A,
                    onChange: (t) => H(t.target.value)
                  }
                ),
                /* @__PURE__ */ o("button", { type: "submit", className: "ws-storyboard-shot-action", disabled: A || I, children: [
                  D === "generate" ? /* @__PURE__ */ e(te, { size: 14, className: "ws-spin", "aria-hidden": "true" }) : /* @__PURE__ */ e(ye, { size: 14, "aria-hidden": "true" }),
                  D === "generate" ? "编排中…" : "重新编排"
                ] })
              ] }),
              /* @__PURE__ */ e("small", { children: I ? "先保存手动改动，再重新编排。" : "只重写这一镜的脚本。" })
            ] }) : null,
            /* @__PURE__ */ o("details", { className: "ws-storyboard-shot-edit-options", open: !0, children: [
              /* @__PURE__ */ o("summary", { children: [
                /* @__PURE__ */ e("span", { children: "精细调整" }),
                /* @__PURE__ */ e("small", { children: "运镜、图片和视频提示词" }),
                /* @__PURE__ */ e(ge, { size: 16, "aria-hidden": "true" })
              ] }),
              /* @__PURE__ */ e("div", { className: "ws-storyboard-shot-section-picker", role: "radiogroup", "aria-label": "选择微调内容", children: xe.map(({ key: t, label: i }) => /* @__PURE__ */ o("label", { children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: "radio",
                    name: w + "-section",
                    checked: R === t,
                    "aria-controls": w + "-" + t,
                    onChange: () => y(t)
                  }
                ),
                /* @__PURE__ */ e("span", { children: i })
              ] }, t)) }),
              /* @__PURE__ */ o("div", { id: w + "-camera", className: "ws-storyboard-shot-detail-fields", hidden: R !== "camera", children: [
                Z("机位与运镜", b.camera_instruction, (t) => W("camera_instruction", t)),
                Z("场内位置与空间关系", b.spatial_layout, (t) => W("spatial_layout", t)),
                O ? Z("开场状态", p.shots[O.shotIndex].continuity_state[O.role === "end" ? "exit" : "entry"], (t) => re("entry", t)) : /* @__PURE__ */ e("small", { children: "开场承接上一章节的尾帧。" }),
                Z("结束状态", b.continuity_state.exit, (t) => re("exit", t))
              ] }),
              /* @__PURE__ */ o("div", { id: w + "-image", className: "ws-storyboard-shot-detail-fields", hidden: R !== "image", children: [
                /* @__PURE__ */ o("small", { children: [
                  "镜头衔接：",
                  b.continue_previous ? "续拍" : b.match_previous ? "同场切镜" : n === 0 ? "开场" : "换场"
                ] }),
                O ? ee(
                  "计划首帧构图",
                  O.shotIndex,
                  O.role,
                  O.shotIndex !== n ? "续拍以视频实际末帧为准。" : void 0
                ) : /* @__PURE__ */ e("small", { children: "首帧使用上一章节的尾帧。" }),
                ee("计划尾帧构图", n, "end")
              ] }),
              /* @__PURE__ */ o("div", { id: w + "-video", className: "ws-storyboard-shot-detail-fields", hidden: R !== "video", children: [
                ee("镜内动作、速度与声音", n, "video"),
                /* @__PURE__ */ e("div", { className: "ws-storyboard-shot-bindings", "aria-label": "绑定的参考图", children: [O, $].map((t, i) => {
                  const a = i === 0 ? "首帧" : "尾帧";
                  if (i === 0 && b.continue_previous) return /* @__PURE__ */ e("div", { children: /* @__PURE__ */ o("span", { children: [
                    a,
                    /* @__PURE__ */ e("small", { children: he ? "取上一段视频实际末帧" : "等待上一段视频实际末帧" })
                  ] }) }, a);
                  const u = t && K.find(({ node: Y }) => Y.storyboardItem?.itemType === "shot_image" && Y.storyboardItem.shotId === t.shotId && Y.storyboardItem.frameRole === t.role), C = u?.status === "complete" ? Ee(u.node.resultOutput ?? u.node.asset?.version?.content, "image")[0] : "", q = t ? ie(t.shotIndex) + "的" + (t.role === "start" ? "首帧" : "尾帧") : "上一章节的尾帧";
                  return /* @__PURE__ */ o("div", { children: [
                    C ? /* @__PURE__ */ e("img", { src: C, alt: "", loading: "lazy" }) : null,
                    /* @__PURE__ */ o("span", { children: [
                      a,
                      /* @__PURE__ */ e("small", { children: q })
                    ] })
                  ] }, a);
                }) }),
                h ? /* @__PURE__ */ e(He, { version: h, shotId: b.id, node: me, dirty: I }) : null
              ] })
            ] }),
            B ? /* @__PURE__ */ e("p", { role: "alert", className: "ws-storyboard-shot-list-error", children: B }) : null
          ] }),
          /* @__PURE__ */ o("footer", { className: "ws-storyboard-shot-editor-footer", children: [
            /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action", onClick: G, disabled: oe, children: m ? "关闭" : "取消" }),
            c ? /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-primary", onClick: pe, disabled: !I || !V || A, children: D === "save" ? "保存中" : "保存微调" }) : T ? /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-primary", disabled: A, onClick: () => {
              Q("revision", T);
            }, children: D === "revision" ? "创建中" : "重新制作" }) : null
          ] })
        ] }),
        P ? /* @__PURE__ */ e(Fe, { open: !0, onOpenChange: (t) => !t && x(!1), children: /* @__PURE__ */ o(
          ze,
          {
            role: "alertdialog",
            className: "ws-storyboard-shot-discard nodrag nopan nowheel",
            layerClassName: "wb-detail-backdrop is-dialog-layer",
            layerZIndex: ue,
            showCloseButton: !1,
            onCloseAutoFocus: (t) => {
              t.preventDefault(), s.current?.isConnected && s.current.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ e(Be, { children: "镜头修改尚未保存" }),
              /* @__PURE__ */ e(Me, { children: "放弃后，本次微调不会保存。" }),
              /* @__PURE__ */ o("footer", { children: [
                /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-primary", onClick: () => x(!1), children: "继续编辑" }),
                /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-danger", onClick: S, children: "放弃修改" })
              ] })
            ]
          }
        ) }) : null
      ]
    }
  );
}
function He({ version: l, shotId: n, node: F, dirty: h }) {
  const [c, L] = d(""), [T, S] = d(""), [p, E] = d(!1), g = async () => {
    E(!0), S("");
    try {
      L(await Pe(l, n, F));
    } catch (_) {
      S(_ instanceof Error ? _.message : "读取制作提示词失败");
    } finally {
      E(!1);
    }
  };
  return /* @__PURE__ */ o("details", { className: "ws-storyboard-shot-request-preview", onToggle: (_) => {
    _.currentTarget.open && !h && !c && !T && !p && g();
  }, children: [
    /* @__PURE__ */ e("summary", { children: "查看完整制作提示词" }),
    h ? /* @__PURE__ */ e("p", { children: "保存微调后可查看更新后的提示词。" }) : p ? /* @__PURE__ */ e("p", { role: "status", children: "正在读取提示词…" }) : T ? /* @__PURE__ */ o("div", { children: [
      /* @__PURE__ */ e("p", { role: "alert", children: T }),
      /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action", onClick: () => {
        g();
      }, children: "重试" })
    ] }) : c ? /* @__PURE__ */ e("pre", { children: c }) : null
  ] });
}
function ie(l) {
  return "镜头 " + String(l + 1).padStart(2, "0");
}
function Qe({
  shots: l,
  storyboard: n,
  groups: F,
  promptVersion: h,
  onGenerate: c,
  onSave: L,
  onCreateRevision: T,
  onBusyChange: S,
  disabled: p = !1,
  rowActions: E
}) {
  const [g, _] = d(""), [H, R] = d(!1), [y, w] = d(""), [N, b] = d(null), [k, j] = d(""), D = de(!1), v = p || N !== null, B = g ? n?.shots.findIndex((s) => s.id === g) ?? -1 : -1, z = !!((c || N === "") && l.length < ke), P = async (s, m) => {
    if (v || D.current) throw new Error("另一个镜头操作正在进行");
    D.current = !0, b(s), j(""), S?.(!0);
    try {
      await m();
    } finally {
      D.current = !1, b(null), S?.(!1);
    }
  }, x = async () => {
    if (!(!c || !y.trim()))
      try {
        await P("", () => c("", y.trim())), R(!1), w("");
      } catch (s) {
        j(s instanceof Error ? s.message : "镜头生成失败，请重试");
      }
  };
  return /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-list nodrag nopan", "aria-busy": v || void 0, children: [
    /* @__PURE__ */ e("ol", { className: "ws-storyboard-shot-grid", "aria-label": "镜头列表", children: l.map((s, m) => {
      const f = v ? void 0 : E?.(s), r = "镜头 " + String(m + 1).padStart(2, "0"), M = N === s.id, V = L ? "微调" : "提示词", O = n && !v ? () => _(s.id) : () => {
      };
      return /* @__PURE__ */ e("li", { className: "ws-storyboard-shot-item", children: /* @__PURE__ */ o(
        Ae,
        {
          itemId: s.id,
          index: m,
          durationLabel: s.duration + " 秒",
          className: "ws-storyboard-shot-row",
          dragClassName: "ws-storyboard-shot-grip",
          readonly: !f?.onDragStart,
          wholeCardDraggable: !0,
          dragging: f?.dragging,
          dropPlacement: f?.dropPlacement,
          ariaLabel: r,
          onSelect: O,
          onDragStart: f?.onDragStart ?? (() => {
          }),
          onDragOver: f?.onDragOver ?? (() => {
          }),
          onDrop: f?.onDrop ?? (() => {
          }),
          onDragEnd: f?.onDragEnd ?? (() => {
          }),
          headerActions: f?.onRemove ? /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: "ws-storyboard-shot-remove",
              "aria-label": "删除" + r,
              title: "删除镜头",
              onClick: ($) => {
                $.stopPropagation(), f.onRemove?.();
              },
              children: /* @__PURE__ */ e(le, { size: 12 })
            }
          ) : void 0,
          children: [
            /* @__PURE__ */ e("div", { className: "ws-storyboard-shot-body", children: /* @__PURE__ */ e("span", { className: "ws-storyboard-shot-description", children: s.description.trim() || s.beat.trim() || "暂无镜头描述" }) }),
            n ? /* @__PURE__ */ o("footer", { children: [
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  "aria-label": r + "，" + V,
                  "aria-haspopup": "dialog",
                  disabled: v,
                  onClick: ($) => {
                    $.stopPropagation(), _(s.id);
                  },
                  children: [
                    V,
                    /* @__PURE__ */ e(fe, { size: 12 })
                  ]
                }
              ),
              M ? /* @__PURE__ */ o("small", { role: "status", children: [
                /* @__PURE__ */ e(te, { size: 12, className: "ws-spin" }),
                "处理中"
              ] }) : null,
              f?.onDuplicate ? /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  className: "ws-storyboard-shot-copy",
                  "aria-label": "复制" + r,
                  title: "复制镜头",
                  onClick: ($) => {
                    $.stopPropagation(), f.onDuplicate?.();
                  },
                  children: /* @__PURE__ */ e(we, { size: 13 })
                }
              ) : null
            ] }) : null
          ]
        }
      ) }, s.id);
    }) }),
    z && !H ? /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: "ws-storyboard-shot-action ws-storyboard-add-shot-button",
        disabled: v,
        onClick: () => {
          j(""), R(!0);
        },
        children: [
          /* @__PURE__ */ e(Ne, { size: 15, "aria-hidden": "true" }),
          "添加镜头"
        ]
      }
    ) : null,
    !l.length && !z ? /* @__PURE__ */ e("p", { className: "ws-storyboard-shot-list-empty", children: "暂无镜头" }) : null,
    z && H ? /* @__PURE__ */ o("form", { className: "ws-storyboard-add-shot", onSubmit: (s) => {
      s.preventDefault(), s.stopPropagation(), x();
    }, children: [
      /* @__PURE__ */ e(
        "input",
        {
          type: "text",
          autoFocus: !0,
          value: y,
          "aria-label": "新镜头的一句话描述",
          placeholder: "用一句话描述新镜头",
          onChange: (s) => w(s.target.value),
          onKeyDown: (s) => s.stopPropagation(),
          readOnly: v
        }
      ),
      /* @__PURE__ */ o("button", { type: "submit", className: "ws-storyboard-shot-action is-primary", disabled: v || !y.trim(), children: [
        N === "" ? /* @__PURE__ */ e(te, { size: 14, className: "ws-spin" }) : null,
        N === "" ? "生成中" : "生成镜头"
      ] }),
      /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action", disabled: v, onClick: () => R(!1), children: "取消" })
    ] }) : null,
    B >= 0 && n ? /* @__PURE__ */ e(
      $e,
      {
        storyboard: n,
        index: B,
        groups: F,
        promptVersion: h,
        onGenerate: c ? (s) => P(g, () => c(g, s)) : void 0,
        onSave: L ? (s, m) => P(g, () => L(s, m)) : void 0,
        onCreateRevision: T,
        onClose: () => _("")
      },
      g + ":" + (h?.versionId || 0) + ":" + B
    ) : null,
    k ? /* @__PURE__ */ e("p", { className: "ws-storyboard-shot-list-error", role: "alert", children: k }) : null
  ] });
}
await window.DeverFront?.ensureCompat?.(["@/components/ui/dialog"]);
const U = window.DeverFront?.sdk?.getCompatModule("@/components/ui/dialog");
if (!U || Object.keys(U).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/ui/dialog");
const je = U.Dialog, qe = U.DialogContent, Je = U.DialogTitle;
function Ge({
  material: l,
  creating: n = !1,
  context: F = "storyboard",
  readonly: h,
  usage: c,
  existingNames: L = [],
  onSave: T,
  onRemove: S,
  onClose: p,
  loadVoiceOptions: E
}) {
  const [g, _] = d(l.name), [H, R] = d(l.prompt), [y, w] = d(l.voice), [N, b] = d(null), [k, j] = d(""), D = l.type === "character" && !!E;
  ce(() => {
    if (!D || !E) return;
    let r = !1;
    return E().then(
      (M) => {
        r || b(M);
      },
      (M) => {
        r || j(M instanceof Error ? M.message : "读取音色失败");
      }
    ), () => {
      r = !0;
    };
  }, [D, E]);
  const [v, B] = d(!1), [z] = d(
    () => typeof document < "u" && document.activeElement instanceof HTMLElement ? document.activeElement : null
  ), P = g.trim().replace(/^[@#]+/, ""), x = H.trim(), s = L.some(
    (r) => r.trim().toLocaleLowerCase() === P.toLocaleLowerCase()
  ), m = (c?.shotIds.length || 0) + (c?.speechIds.length || 0), f = !n && !h && !!S && m === 0, I = be[l.type];
  return /* @__PURE__ */ e(je, { open: !0, onOpenChange: (r) => !r && p(), children: /* @__PURE__ */ o(
    qe,
    {
      className: "ws-storyboard-shot-dialog ws-storyboard-material-dialog nodrag nopan nowheel",
      layerClassName: "wb-detail-backdrop is-dialog-layer",
      layerZIndex: ue + 20,
      showCloseButton: !1,
      "aria-describedby": void 0,
      onCloseAutoFocus: (r) => {
        z?.isConnected && (r.preventDefault(), z.focus({ preventScroll: !0 }));
      },
      children: [
        /* @__PURE__ */ o("header", { children: [
          /* @__PURE__ */ o("div", { children: [
            /* @__PURE__ */ e(Je, { children: n ? `新增${I}` : l.name || I }),
            /* @__PURE__ */ o("span", { children: [
              I,
              "素材",
              h ? " · 当前版本只读" : n ? F === "setting" ? " · 保存到共用设定" : " · 保存后加入当前分镜草稿" : F === "setting" ? " · 所连接的分镜共用此设定" : " · 修改会保存到当前分镜草稿"
            ] })
          ] }),
          /* @__PURE__ */ e("button", { type: "button", "aria-label": "关闭", onClick: p, children: /* @__PURE__ */ e(De, { size: 18 }) })
        ] }),
        /* @__PURE__ */ o("div", { className: "ws-storyboard-material-form nowheel", children: [
          /* @__PURE__ */ o("label", { children: [
            /* @__PURE__ */ e("span", { children: "素材名称" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: g,
                readOnly: h,
                autoFocus: !h,
                placeholder: `例如：${l.type === "character" ? "主角" : l.type === "scene" ? "咖啡馆" : "红色雨伞"}`,
                onChange: (r) => _(r.target.value)
              }
            ),
            s ? /* @__PURE__ */ e("small", { className: "ws-storyboard-form-error", children: "素材名称不能重复，否则画布引用无法准确定位。" }) : null
          ] }),
          /* @__PURE__ */ o("label", { children: [
            /* @__PURE__ */ e("span", { children: "生成提示词" }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: H,
                readOnly: h,
                placeholder: `描述${P || I}的外观、结构、材质与风格`,
                onChange: (r) => R(r.target.value)
              }
            )
          ] }),
          l.type === "character" && D ? /* @__PURE__ */ o("label", { children: [
            /* @__PURE__ */ e("span", { children: "配音音色" }),
            N && N.length > 0 ? /* @__PURE__ */ o("select", { value: y, disabled: h, onChange: (r) => w(r.target.value), children: [
              /* @__PURE__ */ e("option", { value: "", children: "暂不指定" }),
              y && !N.some((r) => r.value === y) ? /* @__PURE__ */ o("option", { value: y, children: [
                "当前值：",
                y
              ] }) : null,
              N.map((r) => /* @__PURE__ */ e("option", { value: r.value, children: r.group ? `${r.group} · ${r.name}` : r.name }, r.id || r.value))
            ] }) : /* @__PURE__ */ e("select", { value: y, disabled: !0, children: /* @__PURE__ */ e("option", { value: y, children: k ? "读取音色失败" : N ? y || "暂不指定" : "正在读取音色…" }) }),
            /* @__PURE__ */ e("small", { className: k ? "ws-storyboard-form-error" : void 0, children: k || (N && N.length === 0 ? "当前没有可用的语音合成能力，配置后可在这里选择音色。" : "角色对白自动配音时使用；不指定时可在配音节点里再选。") })
          ] }) : l.type === "character" ? /* @__PURE__ */ o("label", { children: [
            /* @__PURE__ */ e("span", { children: "配音音色" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: y,
                readOnly: h,
                placeholder: "自动配音时必填",
                onChange: (r) => w(r.target.value)
              }
            ),
            /* @__PURE__ */ e("small", { children: "填写当前语音能力支持的音色值。" })
          ] }) : null,
          !n && m > 0 ? /* @__PURE__ */ o("div", { className: "ws-storyboard-material-usage", role: "note", children: [
            /* @__PURE__ */ e("strong", { children: "当前素材正在使用" }),
            /* @__PURE__ */ o("span", { children: [
              c?.shotIds.length || 0,
              " 个镜头",
              c?.speechIds.length ? ` · ${c.speechIds.length} 条对白` : "",
              "。请先在对应镜头中取消关联或更换对白角色，再删除素材。"
            ] })
          ] }) : null,
          /* @__PURE__ */ e("p", { children: F === "setting" ? "修改后保留旧形象，重新生成或上传替换后用于后续制作。" : "保存分镜版本后，未被手动覆盖的对应素材节点会同步更新；已经生成的后续内容需要重新执行。" })
        ] }),
        /* @__PURE__ */ o("footer", { children: [
          /* @__PURE__ */ e("div", { children: !h && !n && S ? /* @__PURE__ */ e(
            Te,
            {
              label: m > 0 ? "该素材仍被镜头或对白引用" : v ? "再次点击确认删除" : "删除素材",
              children: /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  className: "is-danger",
                  disabled: !f,
                  onClick: () => {
                    if (!v) {
                      B(!0);
                      return;
                    }
                    S(l.id);
                  },
                  children: [
                    /* @__PURE__ */ e(le, { size: 14 }),
                    v ? "确认删除" : "删除素材"
                  ]
                }
              )
            }
          ) : null }),
          /* @__PURE__ */ o("div", { children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: p, children: h ? "关闭" : "取消" }),
            h ? null : /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                className: "is-primary",
                disabled: !P || !x || s,
                onClick: () => T({
                  ...l,
                  name: P,
                  prompt: x,
                  voice: l.type === "character" ? y.trim() : ""
                }),
                children: [
                  /* @__PURE__ */ e(Ce, { size: 14 }),
                  n ? "添加素材" : "确认修改"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
export {
  Ge as S,
  Qe as a
};
