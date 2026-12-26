import { a as o, j as e, S as be } from "./space-storyboard-material-BTkf6E2U.js";
import { r as te, af as ye, c as ge, a4 as ve, d as fe, ag as we, h as le, P as Ne, X as Ce, n as De } from "./vendor-icons-P0BZxc8N.js";
import { a as d, k as _e, b as de, d as ce } from "./react-Dn6t2o0C.js";
import { M as Se, C as Ie, e as ke, D as ue, E as Ee, F as Oe, s as ae, G as Le, H as Te, B as Re } from "./asset-preview-j73Kpvzx.js";
import { w as ne, s as Ae, f as Pe } from "./space-storyboard-shot-request-B3Lj1fXL.js";
import { S as Fe } from "./space-sequence-card-I8bp3Zxp.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./space-storyboard-material-dialog-6TLzTWuR.css", import.meta.url).href]);
await window.DeverFront?.ensureCompat?.(["@/components/ui/dialog"]);
const Y = window.DeverFront?.sdk?.getCompatModule("@/components/ui/dialog");
if (!Y || Object.keys(Y).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/ui/dialog");
const ze = Y.Dialog, Me = Y.DialogContent, xe = Y.DialogDescription, Be = Y.DialogTitle, $e = [
  { key: "camera", label: "镜头语言" },
  { key: "image", label: "图片提示词" },
  { key: "video", label: "视频提示词" }
];
function He({ storyboard: l, index: n, groups: F, promptVersion: h, onSave: c, onGenerate: L, onCreateRevision: T, onClose: _ }) {
  const [p, k] = d(l), [g] = d(l), [S, H] = d(""), [R, y] = d("camera"), w = _e(), N = g.shots[n], b = p.shots[n], [E, j] = d(String(b.duration)), [C, v] = d(""), [x, z] = d(""), [A, B] = d(!1), r = de(null), m = !c, f = ie(n), I = E !== String(N.duration) || JSON.stringify(p.shots) !== JSON.stringify(g.shots), s = Number(E), M = Math.max(Se, ...b.captions.map((t) => Math.ceil(t.end_time))), q = Number.isSafeInteger(s) && s >= M, { start: O, end: $ } = Ie(p.shots, n, p.chapter_boundary?.connection === "continue"), W = F?.flatMap((t) => t.results) || [], he = n > 0 && W.some(({ node: t, status: i }) => i === "complete" && t.storyboardItem?.itemType === "shot" && t.storyboardItem.shotId === p.shots[n - 1].id), me = W.find(({ node: t }) => t.storyboardItem?.itemType === "shot" && t.storyboardItem.shotId === b.id)?.node;
  ce(() => {
    const t = document.activeElement;
    return () => {
      t instanceof HTMLElement && t.isConnected && t.focus({ preventScroll: !0 });
    };
  }, []);
  const Z = (t, i) => {
    k((a) => ({ ...a, shots: a.shots.map((u, D) => D === t ? i(u) : u) }));
  }, K = (t, i) => {
    Z(n, (a) => ({ ...a, ...Ae(a, t, i) }));
  }, P = !!C, Q = async (t, i) => {
    if (!P) {
      v(t), z("");
      try {
        await i(), _();
      } catch (a) {
        z(a instanceof Error ? a.message : "操作失败，请重试");
      } finally {
        v("");
      }
    }
  }, oe = C === "save" || C === "revision", G = () => {
    if (!oe) {
      if (!I) {
        _();
        return;
      }
      r.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, B(!0);
    }
  }, J = (t, i, a, u = 3) => /* @__PURE__ */ o("label", { className: "ws-storyboard-shot-field", children: [
    /* @__PURE__ */ e("span", { children: t }),
    /* @__PURE__ */ e("textarea", { rows: u, value: i, readOnly: m || P, onChange: (D) => a(D.target.value) })
  ] }), ee = (t, i, a, u) => {
    const D = p.shots[i];
    return /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-prompt", children: [
      u ? /* @__PURE__ */ e("small", { children: u }) : null,
      /* @__PURE__ */ o("label", { className: "ws-storyboard-shot-field", children: [
        /* @__PURE__ */ e("span", { children: t }),
        /* @__PURE__ */ e(
          "textarea",
          {
            rows: 4,
            value: D.prompt_overrides?.[a] ?? ae(D, a),
            readOnly: m || P,
            onChange: (V) => {
              const U = V.target.value;
              Z(i, (se) => ({ ...se, prompt_overrides: { ...se.prompt_overrides, [a]: U } }));
            }
          }
        )
      ] }),
      !m && D.prompt_overrides?.[a] !== void 0 ? /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: "ws-storyboard-shot-action",
          disabled: P,
          onClick: () => Z(i, (V) => ne(V, a, ae(V, a))),
          children: "恢复自动"
        }
      ) : null
    ] });
  }, re = (t, i) => {
    const a = t === "entry" ? O : $;
    a && Z(a.shotIndex, (u) => ({ ...u, continuity_state: {
      ...u.continuity_state,
      [a.role === "start" ? "entry" : "exit"]: i
    } }));
  }, pe = () => {
    !c || !I || !q || Q("save", async () => {
      const t = p.shots.map((i, a) => {
        let u = a === n ? {
          ...i,
          duration: s,
          capture_duration: i.capture_duration != null && i.capture_duration >= s ? i.capture_duration : void 0
        } : i;
        for (const D of ["start", "end", "video"])
          u.prompt_overrides?.[D] !== void 0 && (u = ne(u, D, u.prompt_overrides[D]));
        return u;
      });
      await c({ ...p, shots: t }, g);
    });
  };
  return /* @__PURE__ */ o(
    Oe,
    {
      ariaLabel: f + "编辑",
      layer: "nested",
      className: "ws-storyboard-shot-edit-layer",
      onRequestClose: G,
      header: /* @__PURE__ */ e(Ee, { icon: /* @__PURE__ */ e(ve, { size: 16 }), title: f, subtitle: m ? b.duration + " 秒" : "微调镜头", onClose: G }),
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
                      value: E,
                      disabled: P,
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
                  readOnly: P,
                  onChange: (t) => K("description", t.target.value)
                }
              )
            ] }),
            L ? /* @__PURE__ */ o("form", { className: "ws-storyboard-shot-rewrite", onSubmit: (t) => {
              t.preventDefault(), t.stopPropagation(), I || Q("generate", () => L(S.trim()));
            }, children: [
              /* @__PURE__ */ e("label", { htmlFor: w + "-instruction", children: "用一句话改这一镜" }),
              /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-rewrite-row", children: [
                /* @__PURE__ */ e(
                  "input",
                  {
                    id: w + "-instruction",
                    placeholder: "例如：沿着纸船平稳跟拍",
                    value: S,
                    disabled: P,
                    onChange: (t) => H(t.target.value)
                  }
                ),
                /* @__PURE__ */ o("button", { type: "submit", className: "ws-storyboard-shot-action", disabled: P || I, children: [
                  C === "generate" ? /* @__PURE__ */ e(te, { size: 14, className: "ws-spin", "aria-hidden": "true" }) : /* @__PURE__ */ e(ye, { size: 14, "aria-hidden": "true" }),
                  C === "generate" ? "编排中…" : "重新编排"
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
              /* @__PURE__ */ e("div", { className: "ws-storyboard-shot-section-picker", role: "radiogroup", "aria-label": "选择微调内容", children: $e.map(({ key: t, label: i }) => /* @__PURE__ */ o("label", { children: [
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
                J("机位与运镜", b.camera_instruction, (t) => K("camera_instruction", t)),
                J("场内位置与空间关系", b.spatial_layout, (t) => K("spatial_layout", t)),
                O ? J("开场状态", p.shots[O.shotIndex].continuity_state[O.role === "end" ? "exit" : "entry"], (t) => re("entry", t)) : /* @__PURE__ */ e("small", { children: "开场承接上一章节的尾帧。" }),
                J("结束状态", b.continuity_state.exit, (t) => re("exit", t))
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
                  const u = t && W.find(({ node: U }) => U.storyboardItem?.itemType === "shot_image" && U.storyboardItem.shotId === t.shotId && U.storyboardItem.frameRole === t.role), D = u?.status === "complete" ? ke(u.node.resultOutput ?? u.node.asset?.version?.content, "image")[0] : "", V = t ? ie(t.shotIndex) + "的" + (t.role === "start" ? "首帧" : "尾帧") : "上一章节的尾帧";
                  return /* @__PURE__ */ o("div", { children: [
                    D ? /* @__PURE__ */ e("img", { src: D, alt: "", loading: "lazy" }) : null,
                    /* @__PURE__ */ o("span", { children: [
                      a,
                      /* @__PURE__ */ e("small", { children: V })
                    ] })
                  ] }, a);
                }) }),
                h ? /* @__PURE__ */ e(je, { version: h, shotId: b.id, node: me, dirty: I }) : null
              ] })
            ] }),
            x ? /* @__PURE__ */ e("p", { role: "alert", className: "ws-storyboard-shot-list-error", children: x }) : null
          ] }),
          /* @__PURE__ */ o("footer", { className: "ws-storyboard-shot-editor-footer", children: [
            /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action", onClick: G, disabled: oe, children: m ? "关闭" : "取消" }),
            c ? /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-primary", onClick: pe, disabled: !I || !q || P, children: C === "save" ? "保存中" : "保存微调" }) : T ? /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-primary", disabled: P, onClick: () => {
              Q("revision", T);
            }, children: C === "revision" ? "创建中" : "重新制作" }) : null
          ] })
        ] }),
        A ? /* @__PURE__ */ e(ze, { open: !0, onOpenChange: (t) => !t && B(!1), children: /* @__PURE__ */ o(
          Me,
          {
            role: "alertdialog",
            className: "ws-storyboard-shot-discard nodrag nopan nowheel",
            layerClassName: "wb-detail-backdrop is-dialog-layer",
            layerZIndex: ue,
            showCloseButton: !1,
            onCloseAutoFocus: (t) => {
              t.preventDefault(), r.current?.isConnected && r.current.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ e(Be, { children: "镜头修改尚未保存" }),
              /* @__PURE__ */ e(xe, { children: "放弃后，本次微调不会保存。" }),
              /* @__PURE__ */ o("footer", { children: [
                /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-primary", onClick: () => B(!1), children: "继续编辑" }),
                /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action is-danger", onClick: _, children: "放弃修改" })
              ] })
            ]
          }
        ) }) : null
      ]
    }
  );
}
function je({ version: l, shotId: n, node: F, dirty: h }) {
  const [c, L] = d(""), [T, _] = d(""), [p, k] = d(!1), g = async () => {
    k(!0), _("");
    try {
      L(await Pe(l, n, F));
    } catch (S) {
      _(S instanceof Error ? S.message : "读取制作提示词失败");
    } finally {
      k(!1);
    }
  };
  return /* @__PURE__ */ o("details", { className: "ws-storyboard-shot-request-preview", onToggle: (S) => {
    S.currentTarget.open && !h && !c && !T && !p && g();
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
  onBusyChange: _,
  disabled: p = !1,
  rowActions: k
}) {
  const [g, S] = d(""), [H, R] = d(!1), [y, w] = d(""), [N, b] = d(null), [E, j] = d(""), C = de(!1), v = p || N !== null, x = g ? n?.shots.findIndex((r) => r.id === g) ?? -1 : -1, z = !!((c || N === "") && l.length < Le), A = async (r, m) => {
    if (v || C.current) throw new Error("另一个镜头操作正在进行");
    C.current = !0, b(r), j(""), _?.(!0);
    try {
      await m();
    } finally {
      C.current = !1, b(null), _?.(!1);
    }
  }, B = async () => {
    if (!(!c || !y.trim()))
      try {
        await A("", () => c("", y.trim())), R(!1), w("");
      } catch (r) {
        j(r instanceof Error ? r.message : "镜头生成失败，请重试");
      }
  };
  return /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-list nodrag nopan", "aria-busy": v || void 0, children: [
    /* @__PURE__ */ e("ol", { className: "ws-storyboard-shot-grid", "aria-label": "镜头列表", children: l.map((r, m) => {
      const f = v ? void 0 : k?.(r), s = "镜头 " + String(m + 1).padStart(2, "0"), M = N === r.id, q = L ? "微调" : "提示词", O = n && !v ? () => S(r.id) : () => {
      };
      return /* @__PURE__ */ e("li", { className: "ws-storyboard-shot-item", children: /* @__PURE__ */ o(
        Fe,
        {
          itemId: r.id,
          index: m,
          durationLabel: r.duration + " 秒",
          className: "ws-storyboard-shot-row",
          dragClassName: "ws-storyboard-shot-grip",
          readonly: !f?.onDragStart,
          wholeCardDraggable: !0,
          dragging: f?.dragging,
          dropPlacement: f?.dropPlacement,
          ariaLabel: s,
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
              "aria-label": "删除" + s,
              title: "删除镜头",
              onClick: ($) => {
                $.stopPropagation(), f.onRemove?.();
              },
              children: /* @__PURE__ */ e(le, { size: 12 })
            }
          ) : void 0,
          children: [
            /* @__PURE__ */ o("div", { className: "ws-storyboard-shot-body", children: [
              /* @__PURE__ */ o("small", { children: [
                r.keyframe_mode === "ref_image" || r.first_frame || r.reference_image ? "现成首帧" : r.keyframe_mode === "continue_last_frame" || r.continue_previous ? "续拍末帧" : "AI 生图",
                " · ",
                Te[r.edit?.color_grade || "none"],
                r.edit?.flash_in ? " · 闪白入场" : ""
              ] }),
              /* @__PURE__ */ e("span", { className: "ws-storyboard-shot-description", children: r.description.trim() || r.beat.trim() || "暂无镜头描述" })
            ] }),
            n ? /* @__PURE__ */ o("footer", { children: [
              /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  "aria-label": s + "，" + q,
                  "aria-haspopup": "dialog",
                  disabled: v,
                  onClick: ($) => {
                    $.stopPropagation(), S(r.id);
                  },
                  children: [
                    q,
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
                  "aria-label": "复制" + s,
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
      ) }, r.id);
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
    z && H ? /* @__PURE__ */ o("form", { className: "ws-storyboard-add-shot", onSubmit: (r) => {
      r.preventDefault(), r.stopPropagation(), B();
    }, children: [
      /* @__PURE__ */ e(
        "input",
        {
          type: "text",
          autoFocus: !0,
          value: y,
          "aria-label": "新镜头的一句话描述",
          placeholder: "用一句话描述新镜头",
          onChange: (r) => w(r.target.value),
          onKeyDown: (r) => r.stopPropagation(),
          readOnly: v
        }
      ),
      /* @__PURE__ */ o("button", { type: "submit", className: "ws-storyboard-shot-action is-primary", disabled: v || !y.trim(), children: [
        N === "" ? /* @__PURE__ */ e(te, { size: 14, className: "ws-spin" }) : null,
        N === "" ? "生成中" : "生成镜头"
      ] }),
      /* @__PURE__ */ e("button", { type: "button", className: "ws-storyboard-shot-action", disabled: v, onClick: () => R(!1), children: "取消" })
    ] }) : null,
    x >= 0 && n ? /* @__PURE__ */ e(
      He,
      {
        storyboard: n,
        index: x,
        groups: F,
        promptVersion: h,
        onGenerate: c ? (r) => A(g, () => c(g, r)) : void 0,
        onSave: L ? (r, m) => A(g, () => L(r, m)) : void 0,
        onCreateRevision: T,
        onClose: () => S("")
      },
      g + ":" + (h?.versionId || 0) + ":" + x
    ) : null,
    E ? /* @__PURE__ */ e("p", { className: "ws-storyboard-shot-list-error", role: "alert", children: E }) : null
  ] });
}
await window.DeverFront?.ensureCompat?.(["@/components/ui/dialog"]);
const X = window.DeverFront?.sdk?.getCompatModule("@/components/ui/dialog");
if (!X || Object.keys(X).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/ui/dialog");
const Ve = X.Dialog, Ye = X.DialogContent, qe = X.DialogTitle;
function Ge({
  material: l,
  creating: n = !1,
  context: F = "storyboard",
  readonly: h,
  usage: c,
  existingNames: L = [],
  onSave: T,
  onRemove: _,
  onClose: p,
  loadVoiceOptions: k
}) {
  const [g, S] = d(l.name), [H, R] = d(l.prompt), [y, w] = d(l.voice), [N, b] = d(null), [E, j] = d(""), C = l.type === "character" && !!k;
  ce(() => {
    if (!C || !k) return;
    let s = !1;
    return k().then(
      (M) => {
        s || b(M);
      },
      (M) => {
        s || j(M instanceof Error ? M.message : "读取音色失败");
      }
    ), () => {
      s = !0;
    };
  }, [C, k]);
  const [v, x] = d(!1), [z] = d(
    () => typeof document < "u" && document.activeElement instanceof HTMLElement ? document.activeElement : null
  ), A = g.trim().replace(/^[@#]+/, ""), B = H.trim(), r = L.some(
    (s) => s.trim().toLocaleLowerCase() === A.toLocaleLowerCase()
  ), m = (c?.shotIds.length || 0) + (c?.speechIds.length || 0), f = !n && !h && !!_ && m === 0, I = be[l.type];
  return /* @__PURE__ */ e(Ve, { open: !0, onOpenChange: (s) => !s && p(), children: /* @__PURE__ */ o(
    Ye,
    {
      className: "ws-storyboard-shot-dialog ws-storyboard-material-dialog nodrag nopan nowheel",
      layerClassName: "wb-detail-backdrop is-dialog-layer",
      layerZIndex: ue + 20,
      showCloseButton: !1,
      "aria-describedby": void 0,
      onCloseAutoFocus: (s) => {
        z?.isConnected && (s.preventDefault(), z.focus({ preventScroll: !0 }));
      },
      children: [
        /* @__PURE__ */ o("header", { children: [
          /* @__PURE__ */ o("div", { children: [
            /* @__PURE__ */ e(qe, { children: n ? `新增${I}` : l.name || I }),
            /* @__PURE__ */ o("span", { children: [
              I,
              "素材",
              h ? " · 当前版本只读" : n ? F === "setting" ? " · 保存到共用设定" : " · 保存后加入当前分镜草稿" : F === "setting" ? " · 所连接的分镜共用此设定" : " · 修改会保存到当前分镜草稿"
            ] })
          ] }),
          /* @__PURE__ */ e("button", { type: "button", "aria-label": "关闭", onClick: p, children: /* @__PURE__ */ e(Ce, { size: 18 }) })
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
                onChange: (s) => S(s.target.value)
              }
            ),
            r ? /* @__PURE__ */ e("small", { className: "ws-storyboard-form-error", children: "素材名称不能重复，否则画布引用无法准确定位。" }) : null
          ] }),
          /* @__PURE__ */ o("label", { children: [
            /* @__PURE__ */ e("span", { children: "生成提示词" }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: H,
                readOnly: h,
                placeholder: `描述${A || I}的外观、结构、材质与风格`,
                onChange: (s) => R(s.target.value)
              }
            )
          ] }),
          l.type === "character" && C ? /* @__PURE__ */ o("label", { children: [
            /* @__PURE__ */ e("span", { children: "配音音色" }),
            N && N.length > 0 ? /* @__PURE__ */ o("select", { value: y, disabled: h, onChange: (s) => w(s.target.value), children: [
              /* @__PURE__ */ e("option", { value: "", children: "暂不指定" }),
              y && !N.some((s) => s.value === y) ? /* @__PURE__ */ o("option", { value: y, children: [
                "当前值：",
                y
              ] }) : null,
              N.map((s) => /* @__PURE__ */ e("option", { value: s.value, children: s.group ? `${s.group} · ${s.name}` : s.name }, s.id || s.value))
            ] }) : /* @__PURE__ */ e("select", { value: y, disabled: !0, children: /* @__PURE__ */ e("option", { value: y, children: E ? "读取音色失败" : N ? y || "暂不指定" : "正在读取音色…" }) }),
            /* @__PURE__ */ e("small", { className: E ? "ws-storyboard-form-error" : void 0, children: E || (N && N.length === 0 ? "当前没有可用的语音合成能力，配置后可在这里选择音色。" : "角色对白自动配音时使用；不指定时可在配音节点里再选。") })
          ] }) : l.type === "character" ? /* @__PURE__ */ o("label", { children: [
            /* @__PURE__ */ e("span", { children: "配音音色" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: y,
                readOnly: h,
                placeholder: "自动配音时必填",
                onChange: (s) => w(s.target.value)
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
          /* @__PURE__ */ e("div", { children: !h && !n && _ ? /* @__PURE__ */ e(
            Re,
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
                      x(!0);
                      return;
                    }
                    _(l.id);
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
                disabled: !A || !B || r,
                onClick: () => T({
                  ...l,
                  name: A,
                  prompt: B,
                  voice: l.type === "character" ? y.trim() : ""
                }),
                children: [
                  /* @__PURE__ */ e(De, { size: 14 }),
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
