import { a as S, j as n, F as Ct } from "./space-storyboard-material-plH-o2Ov.js";
import { c as sn, h as an, S as Qt } from "./file-kind-a9_xfkRb.js";
import { u as _, e as Q, a as V, b as oe, d as ee, F as cn, g as ln, m as un, r as er, o as dn } from "./react-Dn6t2o0C.js";
import { C as nt, b as mn, aF as pn, r as Nr, aG as kr, c as jt, L as Pr, aA as fn, X as gn, aD as tr, h as yn, a4 as bn, T as hn, y as vn } from "./vendor-icons-P0BZxc8N.js";
import { m as We, n as rr, o as nr, p as or, i as wn, j as sr, q as Sn } from "./space-api-MdETvCR4.js";
import { i as Rr, h as Mn, j as Rt, k as Cn } from "./node-detail-header-wNNABAXT.js";
import { i as Ke, g as qt, h as Dr, j as xt, k as In, l as Ot, m as Nn, o as kn, q as qe, s as ar, t as Pn, u as Rn, v as Dn, x as _n, y as $t, P as _r, z as rt, A as Tr, B as Wt, C as yt, D as Er, S as Tn, E as vt, F as Vt, G as At, H as En, I as Dt, J as ir, K as xr, L as ft, M as cr, N as Xe, O as Qe, Q as xn, R as On, d as $n, T as Vn, U as An, V as Ln, W as Un, X as _t, Y as Fn, Z as zn, _ as Bn } from "./writing-reference-BwXRxGjU.js";
import { a as wt } from "./space-story-setting-reference-CI2vFtp_.js";
import { a as Lt, P as Or } from "./power-icon-DVpkGXLB.js";
import { a as jn } from "./space-reference-editor-CWlS1R8p.js";
import { ad as qn, B as Kt, aB as et, aC as lr, aD as Wn, aE as Kn, aF as Yn, aG as Gn, aH as bt } from "./asset-preview-Xg__JkW4.js";
import { n as Hn } from "./text-content-save-actions-hT1_SJ-g.js";
import { u as Jn } from "./asset-reference-provider-C8rAkFHL.js";
import { b as Zn } from "./space-upload-DblGuL5m.js";
function ur(e) {
  return un(
    e?.service_name,
    e?.name,
    "来源"
  );
}
const Xn = 240, Qn = [], eo = [], to = {}, ro = {};
function dr({
  value: e,
  placeholder: r,
  running: t = !1,
  disabled: s = !1,
  textInputEnabled: a = !0,
  showMediaParamButtons: c = !1,
  mediaParamPower: d,
  submitDisabled: g = !1,
  submitDisabledReason: u = "",
  sourceOptions: y = [],
  selectedSourceId: i = 0,
  params: v = [],
  primaryParam: M,
  paramValues: m = {},
  paramBindings: h = to,
  paramBindingSources: b = ro,
  storyboardLyricsBindingSource: q,
  assetLibrary: W = { current: [] },
  referenceContent: K,
  assetReference: C,
  connectedMediaReferences: Y = Qn,
  mediaUsageOptions: N = eo,
  referenceUsageOptions: ne,
  referenceUsageField: te = "usage",
  multiImagePlan: A,
  multiImageMode: I,
  toolbarContent: re,
  onConnectedMediaEdgeRemove: J,
  onChange: ue,
  onParamChange: G,
  onParamBindingConnectionRemove: be,
  onStoryboardLyricsConnectionRemove: Me,
  onSourceChange: Pe,
  onMultiImageModeChange: Re,
  onLocalUpload: fe,
  onSubmit: ot
}) {
  const ge = _(
    () => v.filter(Ke),
    [v]
  ), Ye = M ? h[M.key] : void 0, De = Ye ? b[Ye.sourceNodeId] : void 0, Nt = Q(
    (f) => {
      const P = so(f);
      W.current = [
        ...W.current.filter(
          (E) => E.refType !== f.refType || Number(E.refId || 0) !== f.refId
        ),
        P
      ];
    },
    [W]
  ), st = Q(
    async (f, P) => {
      if (!fe)
        throw new Error("当前节点未配置本地上传");
      const E = lo(ge, P);
      if (!E)
        throw new Error("当前能力没有与所选素材类型匹配的上传参数");
      const L = (await fe(f, E, {
        onProgress: P.onProgress
      })).map((B) => Hn(B.asset)).filter((B) => B.id > 0);
      if (L.length === 0)
        throw new Error("上传成功，但没有生成可用资产");
      return L;
    },
    [fe, ge]
  ), se = Jn({
    notificationMode: "inline",
    teamID: Number(C?.teamID || 0),
    scopeProjectID: Number(C?.projectID || 0),
    initialFilters: C?.projectID ? {
      sourceType: "project",
      projectID: C.projectID,
      assetCateID: Number(C.assetCateID || 0)
    } : void 0,
    onSelect: Nt,
    onUpload: fe ? st : void 0
  }), [de, H] = V(""), [_e, F] = V(), Ce = oe(0), Ie = Q((f) => {
    H(""), Ce.current += 1, F({
      id: Ce.current,
      trigger: "@",
      preferredUsage: f.key,
      acceptedKinds: qt(f)
    });
  }, []), Te = Q(
    (f) => {
      F(
        (P) => P?.id === f ? void 0 : P
      );
    },
    []
  ), Ae = _(
    () => v.filter(
      (f) => Ke(f) || !!f.group || Dr(f) || xt(f, v)
    ),
    [v]
  ), Le = _(
    () => In(Ae),
    [Ae]
  ), at = _(
    () => y.find(
      (f) => f.target_id === i || f.id === i
    ),
    [i, y]
  ), Z = i > 0 && !at, z = A?.active && I === "shared_reference" ? A.frameUsages : [], kt = Ae.some(
    Ot
  ), Ue = /* @__PURE__ */ n(
    no,
    {
      plan: A,
      openKey: de,
      disabled: s || t,
      onToggle: H,
      onChange: Re
    }
  ), ae = W.current, $ = _(() => {
    if (Z || s)
      return { value: e, content: K };
    const f = Nn(
      e,
      K,
      kn(Y, ae)
    );
    return {
      ...f,
      content: qe(
        K,
        f.content,
        ae,
        N,
        Y,
        I
      ).content
    };
  }, [
    Y,
    s,
    N,
    I,
    K,
    ae,
    Z,
    e
  ]), it = z.length ? ar(
    $.content,
    ae,
    Y
  ) : [], Ee = Pn(it), Fe = z.some(
    (f) => de === `frame:${f.key}`
  ) ? Rn(it, ae, Y) : [], x = _(
    () => N.map((f) => ({
      key: f.key,
      label: f.label,
      acceptedKinds: f.acceptedKinds,
      maxFiles: f.maxFiles
    })),
    [N]
  ), xe = _(
    () => ne || x,
    [ne, x]
  ), Ge = _(
    () => uo($.content),
    [$.content]
  ), ze = _(
    () => mr(e, K),
    [K, e]
  ), Oe = _(
    () => mr(
      $.value,
      $.content
    ),
    [$.content, $.value]
  ), he = oe({
    value: $.value,
    content: $.content
  }), D = oe(!1), $e = oe(null), Be = oe(ue), He = oe(ot);
  Be.current = ue, He.current = ot;
  const O = Q(() => {
    $e.current !== null && (window.clearTimeout($e.current), $e.current = null);
  }, []), k = Q(() => {
    if (O(), !D.current)
      return;
    D.current = !1;
    const f = he.current;
    Be.current(f.value, f.content);
  }, [O]), me = Q(
    (f, P, E = !1) => {
      const X = he.current.content;
      he.current = {
        value: f,
        content: P
      }, D.current = !0;
      const L = We(X) !== We(P);
      if (E || L) {
        k();
        return;
      }
      O(), $e.current = window.setTimeout(
        k,
        Xn
      );
    },
    [O, k]
  ), ie = Q(
    (f, P, E) => {
      const X = he.current;
      if (!X.content) return "请先添加参考图片";
      const L = ar(
        X.content,
        ae,
        Y
      );
      try {
        const B = Dn(
          X.content,
          L,
          P,
          f && E ? { part: f, media: E } : void 0
        );
        me(X.value, B, !0);
      } catch (B) {
        return B instanceof Error ? B.message : String(B);
      }
    },
    [Y, ae, me]
  ), ve = Q(() => {
    const f = he.current;
    return k(), He.current(f.value, f.content);
  }, [k]);
  return ee(() => {
    D.current || (he.current = {
      value: $.value,
      content: $.content
    });
  }, [
    Oe,
    $.content,
    $.value
  ]), ee(
    () => () => {
      k();
    },
    [k]
  ), ee(() => {
    (s || t) && H("");
  }, [s, t]), ee(() => {
    Z || s || ze !== Oe && (D.current || me(
      $.value,
      $.content,
      !0
    ));
  }, [
    ze,
    s,
    Oe,
    $.content,
    $.value,
    Z,
    me
  ]), /* @__PURE__ */ S(
    "div",
    {
      className: `ws-prompt-composer nowheel ${t ? "is-running" : ""}`,
      children: [
        /* @__PURE__ */ n("div", { className: "ws-prompt-main", children: /* @__PURE__ */ S("div", { className: "ws-prompt-editor-shell", children: [
          M && Ye ? /* @__PURE__ */ n(
            St,
            {
              label: wt(M),
              source: De,
              compact: !0,
              disabled: s || t,
              onRemove: () => be?.(M.key)
            }
          ) : null,
          q ? /* @__PURE__ */ n(
            St,
            {
              label: "歌词",
              source: q,
              compact: !0,
              disabled: s || t,
              onRemove: () => Me?.()
            }
          ) : null,
          /* @__PURE__ */ n(
            jn,
            {
              className: "ws-prompt-reference-editor nodrag nopan",
              value: $.value,
              content: $.content,
              disabled: s || t,
              textEditable: a,
              placeholder: r,
              items: ae,
              usageOptions: z.length > 0 ? [] : xe,
              usageField: te,
              mediaUsageOptions: x,
              mediaSelectionMaxFiles: A?.active && I === "per_image" ? 0 : void 0,
              mediaSelectionUsages: z.length ? z : void 0,
              onReferenceMediaUsageSelect: ie,
              autoAssignUsage: te !== "purpose",
              pickerRequest: _e,
              onPickerRequestConsumed: Te,
              assetReferenceProvider: C?.teamID ? se : void 0,
              onReferenceDelete: (f) => {
                f.ref_origin === "edge" && f.ref_origin_id && J?.(f.ref_origin_id);
              },
              onChange: me,
              onBlur: k,
              onSubmit: !t && !g ? () => {
                ve();
              } : void 0
            }
          )
        ] }) }),
        /* @__PURE__ */ S("div", { className: "ws-prompt-toolbar", children: [
          /* @__PURE__ */ S("div", { className: "ws-prompt-tools", children: [
            y.length > 0 || i > 0 ? /* @__PURE__ */ n(
              ke,
              {
                id: "source",
                openKey: de,
                label: Z ? "来源不可用，请重新选择" : ur(at),
                icon: /* @__PURE__ */ n(mn, { size: 15 }),
                disabled: s || t,
                onToggle: H,
                children: /* @__PURE__ */ S("div", { className: "ws-prompt-menu-list", children: [
                  y.length === 0 ? /* @__PURE__ */ n("span", { className: "ws-prompt-menu-item", role: "status", children: "暂无可用来源" }) : null,
                  y.map((f) => {
                    const P = f.target_id || f.id, E = P === i;
                    return /* @__PURE__ */ S(
                      "button",
                      {
                        type: "button",
                        className: `ws-prompt-menu-item ${E ? "is-active" : ""}`,
                        disabled: s || t,
                        onClick: () => {
                          Pe?.(P), H("");
                        },
                        children: [
                          /* @__PURE__ */ n("span", { children: ur(f) }),
                          E ? /* @__PURE__ */ n(nt, { size: 14 }) : null
                        ]
                      },
                      P
                    );
                  })
                ] })
              }
            ) : null,
            re?.({ openKey: de, onToggle: H }),
            kt ? null : Ue,
            !c && ge.length > 0 ? /* @__PURE__ */ n(
              ke,
              {
                id: "attachments",
                openKey: de,
                label: "添加素材",
                icon: /* @__PURE__ */ n(pn, { size: 17 }),
                iconOnly: !0,
                variant: "attachments",
                disabled: s || t,
                onToggle: H,
                children: /* @__PURE__ */ n("div", { className: "ws-prompt-menu-list is-attachments", role: "menu", children: ge.map((f) => /* @__PURE__ */ S(
                  "button",
                  {
                    type: "button",
                    className: "ws-prompt-menu-item",
                    role: "menuitem",
                    onClick: () => Ie(f),
                    children: [
                      /* @__PURE__ */ n("span", { className: "ws-prompt-menu-kind-icon", children: /* @__PURE__ */ n(qn, { kind: po(f) }) }),
                      /* @__PURE__ */ n("span", { children: It(f) })
                    ]
                  },
                  f.key
                )) })
              }
            ) : null,
            Le.map((f) => {
              if ("group" in f)
                return /* @__PURE__ */ n(
                  io,
                  {
                    group: f.group,
                    params: f.params,
                    values: m,
                    bindings: h,
                    bindingSources: b,
                    mediaCounts: Ge,
                    mediaPower: d,
                    openKey: de,
                    disabled: s || t,
                    onToggle: H,
                    onChange: (L, B) => G?.(L.key, B),
                    onMediaPick: Ie,
                    onBindingRemove: be
                  },
                  f.key
                );
              const P = f.param, E = h[P.key], X = Ke(P) ? c ? z.some((L) => L.key === P.key) ? /* @__PURE__ */ n(
                oo,
                {
                  param: P,
                  power: d,
                  selected: Ee.find(
                    (L) => L.media.usage === P.key
                  ),
                  candidates: Fe,
                  openKey: de,
                  disabled: s || t,
                  onToggle: H,
                  onPick: (L) => ie(
                    L?.part,
                    P.key,
                    L?.media
                  ),
                  onAdd: () => Ie(P)
                }
              ) : /* @__PURE__ */ n(
                $r,
                {
                  param: P,
                  power: d,
                  selectedCount: Ge.get(P.key) || 0,
                  disabled: s || t,
                  onClick: () => Ie(P)
                }
              ) : null : /* @__PURE__ */ n(
                ao,
                {
                  param: P,
                  value: m[P.key],
                  binding: E,
                  bindingSource: E ? b[E.sourceNodeId] : void 0,
                  openKey: de,
                  disabled: s || t,
                  onToggle: H,
                  onChange: (L) => G?.(P.key, L),
                  onBindingRemove: be
                }
              );
              return /* @__PURE__ */ S(cn, { children: [
                X,
                Ot(P) ? Ue : null
              ] }, P.key);
            })
          ] }),
          /* @__PURE__ */ n("div", { className: "ws-prompt-submit-group", children: /* @__PURE__ */ n(Kt, { label: u || void 0, children: /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "ws-prompt-submit",
              disabled: s || t || g,
              onClick: () => {
                ve();
              },
              "aria-label": u || "发送",
              children: t ? /* @__PURE__ */ n(Nr, { size: 17, className: "ws-spin" }) : /* @__PURE__ */ n(kr, { size: 18 })
            }
          ) }) })
        ] })
      ]
    }
  );
}
function no({
  plan: e,
  openKey: r,
  disabled: t,
  onToggle: s,
  onChange: a
}) {
  if (!e?.active || !e.mode || !e.frameUsages.length && e.imageCount <= 1 && !e.structured)
    return null;
  const d = e.options.filter((i) => i.enabled).find(
    (i) => i.value === e.mode
  ), g = e.mode === "shared_reference" && e.frameUsages.length > 0 && e.imageCount === 1 ? "首帧生成" : d?.label || (e.mode === "per_image" ? "每图一条视频" : "多图共同参考"), u = e.mode === "per_image" ? e.imageCount : 1, y = `${g} · 共${u}条`;
  return e.options.length <= 1 ? /* @__PURE__ */ n("span", { className: "ws-prompt-tool-wrap", children: /* @__PURE__ */ S("span", { className: "ws-prompt-tool is-static", "aria-label": y, children: [
    /* @__PURE__ */ n(tr, { size: 15 }),
    /* @__PURE__ */ n("span", { children: y })
  ] }) }) : /* @__PURE__ */ n(
    ke,
    {
      id: "multi-image-mode",
      openKey: r,
      label: y,
      icon: /* @__PURE__ */ n(tr, { size: 15 }),
      disabled: t,
      onToggle: s,
      children: /* @__PURE__ */ n("div", { className: "ws-prompt-menu-list", children: e.options.map((i) => {
        const v = i.value === e.mode, M = i.value === "per_image" ? e.imageCount : 1;
        return /* @__PURE__ */ S(
          "button",
          {
            type: "button",
            className: `ws-prompt-menu-item ${v ? "is-active" : ""}`,
            disabled: t || !i.enabled,
            title: i.reason,
            onClick: () => {
              a?.(i.value), s("");
            },
            children: [
              /* @__PURE__ */ n("span", { children: `${i.label} · 共${M}条` }),
              v ? /* @__PURE__ */ n(nt, { size: 14 }) : null
            ]
          },
          i.value
        );
      }) })
    }
  );
}
function oo({
  param: e,
  power: r,
  selected: t,
  candidates: s,
  openKey: a,
  disabled: c,
  onToggle: d,
  onPick: g,
  onAdd: u
}) {
  const y = `frame:${e.key}`, i = It(e), [v, M] = V("");
  function m(h) {
    const b = g(h);
    M(b || ""), b || d("");
  }
  return /* @__PURE__ */ n(
    ke,
    {
      id: y,
      openKey: a,
      label: t ? `${i} · ${t.media.index ? `图 ${t.media.index}` : "已选"}` : `选择${i}`,
      icon: /* @__PURE__ */ n(Or, { power: r, size: 15 }),
      filled: !!t,
      variant: "group",
      disabled: c,
      onToggle: (h) => {
        M(""), d(h);
      },
      children: /* @__PURE__ */ S("div", { className: "ws-prompt-menu-list", children: [
        s.length > 0 ? /* @__PURE__ */ n("div", { className: "ws-prompt-menu-list ws-frame-candidates nowheel", children: s.map((h) => {
          const b = t?.part === h.part && (t.media.url ? t.media.url === h.media.url : t.media.index === h.media.index);
          return /* @__PURE__ */ S(
            "button",
            {
              type: "button",
              className: `ws-prompt-menu-item ${b ? "is-active" : ""}`,
              "aria-pressed": b,
              title: h.label,
              onClick: () => m(b ? void 0 : h),
              children: [
                /* @__PURE__ */ n("img", { src: h.media.url, alt: "", loading: "lazy" }),
                /* @__PURE__ */ n("span", { children: h.label }),
                b ? /* @__PURE__ */ n(nt, { size: 15 }) : null
              ]
            },
            `${h.part.ref_type}:${h.part.ref_id}:${h.part.ref_version_id || 0}:${h.part.ref_origin_id || ""}:${h.media.index}`
          );
        }) }) : null,
        t ? /* @__PURE__ */ S("button", { type: "button", className: "ws-prompt-menu-item", onClick: () => m(), children: [
          "清除",
          i
        ] }) : null,
        /* @__PURE__ */ n("button", { type: "button", className: "ws-prompt-menu-item", onClick: u, children: "从素材库添加图片" }),
        v ? /* @__PURE__ */ n("span", { role: "alert", children: v }) : null
      ] })
    }
  );
}
function $r({
  param: e,
  power: r,
  selectedCount: t,
  disabled: s,
  onClick: a
}) {
  const c = t > 0;
  return /* @__PURE__ */ n(Kt, { label: mo(e, t), children: /* @__PURE__ */ S(
    "button",
    {
      type: "button",
      className: `ws-prompt-tool is-media-param ${c ? "is-selected" : ""}`,
      disabled: s,
      "aria-pressed": c,
      onClick: a,
      children: [
        /* @__PURE__ */ n(Or, { power: r, size: 15 }),
        /* @__PURE__ */ n("span", { children: It(e) }),
        e.type === "files" && c ? /* @__PURE__ */ n("small", { className: "ws-prompt-media-count", children: t }) : null
      ]
    }
  ) });
}
function so(e) {
  const r = String(e.preview?.kind || "file"), t = String(e.preview?.url || "");
  return {
    id: `${e.refType}:${e.refId}`,
    title: e.label,
    kind: r,
    source: e.refType,
    refType: e.refType,
    refId: e.refId,
    versionID: e.versionID,
    output: e.output,
    asset: e.asset,
    preview: {
      text: e.description || "",
      imageUrl: r === "image" ? t : "",
      videoUrl: r === "video" ? t : "",
      audioUrl: r === "audio" ? t : "",
      fileUrl: r === "file" ? t : ""
    }
  };
}
function ao({
  param: e,
  value: r,
  binding: t,
  bindingSource: s,
  openKey: a,
  disabled: c,
  onToggle: d,
  onChange: g,
  onBindingRemove: u
}) {
  const [y, i] = V(!1), [v, M] = V(
    null
  ), m = $t(e.preview_type);
  if (ee(() => {
    (c || m === "none") && i(!1);
  }, [c, m]), (e.type === "option" || e.type === "select") && m !== "none") {
    const h = Ut(e, r);
    return /* @__PURE__ */ S(Ct, { children: [
      /* @__PURE__ */ n("span", { className: "ws-prompt-tool-wrap", children: /* @__PURE__ */ S(
        "button",
        {
          type: "button",
          className: "ws-prompt-tool",
          disabled: c,
          "aria-label": h,
          onClick: (b) => {
            d(""), M(
              b.currentTarget.closest(
                ".ws-storyboard-workspace-editor-anchor"
              )
            ), i(!0);
          },
          children: [
            /* @__PURE__ */ n(Lt, { name: e.icon, size: 15 }),
            /* @__PURE__ */ n("span", { children: h }),
            /* @__PURE__ */ n(jt, { size: 14 })
          ]
        }
      ) }),
      /* @__PURE__ */ n(
        _r,
        {
          open: y,
          portalContainer: v,
          layerZIndex: v ? 1100 : void 0,
          title: e.name || e.key,
          previewType: m,
          options: e.options || [],
          value: r,
          disabled: c,
          onOpenChange: i,
          onConfirm: (b) => g(rt(e, b))
        }
      )
    ] });
  }
  return /* @__PURE__ */ n(
    ke,
    {
      id: e.key,
      openKey: a,
      label: t ? `${wt(e)} · 已连接` : Ut(e, r),
      icon: t ? /* @__PURE__ */ n(Pr, { size: 15 }) : /* @__PURE__ */ n(Lt, { name: e.icon, size: 15 }),
      filled: !!t,
      disabled: c,
      onToggle: d,
      children: t ? /* @__PURE__ */ n(
        St,
        {
          label: wt(e),
          source: s,
          disabled: c,
          onRemove: () => u?.(e.key)
        }
      ) : /* @__PURE__ */ n(
        Vr,
        {
          param: e,
          value: r,
          onChange: g,
          onClose: () => d("")
        }
      )
    }
  );
}
function io({
  group: e,
  params: r,
  values: t,
  bindings: s,
  bindingSources: a,
  mediaCounts: c,
  mediaPower: d,
  openKey: g,
  disabled: u,
  onToggle: y,
  onChange: i,
  onMediaPick: v,
  onBindingRemove: M
}) {
  const [m, h] = V(null);
  return ee(() => {
    u && h(null);
  }, [u]), /* @__PURE__ */ S(Ct, { children: [
    /* @__PURE__ */ n(
      ke,
      {
        id: `param-group:${e.id}`,
        openKey: g,
        label: e.name,
        icon: /* @__PURE__ */ n(Lt, { name: e.icon, size: 15 }),
        variant: "group",
        disabled: u,
        onToggle: y,
        children: /* @__PURE__ */ n("div", { className: "ws-prompt-param-group", children: r.map((b) => {
          const q = s[b.key], W = b.type === "option" && $t(b.preview_type) !== "none";
          return /* @__PURE__ */ S("div", { className: "ws-prompt-param-group-field", children: [
            /* @__PURE__ */ S("label", { children: [
              b.name,
              b.required ? /* @__PURE__ */ n("span", { className: "ws-prompt-param-required", children: " *" }) : null
            ] }),
            q ? /* @__PURE__ */ n(
              St,
              {
                label: wt(b),
                source: a[q.sourceNodeId],
                disabled: u,
                onRemove: () => M?.(b.key)
              }
            ) : Ke(b) ? /* @__PURE__ */ n(
              $r,
              {
                param: b,
                power: d,
                selectedCount: c.get(b.key) || 0,
                disabled: u,
                onClick: () => v(b)
              }
            ) : W ? /* @__PURE__ */ S(
              "button",
              {
                type: "button",
                className: "ws-prompt-group-option",
                disabled: u,
                onClick: (K) => {
                  h({
                    param: b,
                    container: K.currentTarget.closest(
                      ".ws-storyboard-workspace-editor-anchor"
                    )
                  }), y("");
                },
                children: [
                  /* @__PURE__ */ n("span", { children: Ut(b, t[b.key]) }),
                  /* @__PURE__ */ n(jt, { size: 14 })
                ]
              }
            ) : /* @__PURE__ */ n(
              Vr,
              {
                param: b,
                value: t[b.key],
                inline: !0,
                onChange: (K) => i(b, K),
                onClose: () => {
                }
              }
            )
          ] }, b.key);
        }) })
      }
    ),
    m ? /* @__PURE__ */ n(
      _r,
      {
        open: !0,
        portalContainer: m.container,
        layerZIndex: m.container ? 1100 : void 0,
        title: m.param.name,
        previewType: $t(
          m.param.preview_type
        ),
        options: m.param.options || [],
        value: t[m.param.key],
        disabled: u,
        onOpenChange: (b) => {
          b || h(null);
        },
        onConfirm: (b) => i(
          m.param,
          rt(m.param, b)
        )
      }
    ) : null
  ] });
}
function St({
  label: e,
  source: r,
  compact: t = !1,
  disabled: s,
  onRemove: a
}) {
  const c = String(r?.title || "上游节点").trim(), d = String(r?.text || "").trim();
  return /* @__PURE__ */ S("div", { className: `ws-param-binding-preview ${t ? "is-compact" : ""}`, children: [
    /* @__PURE__ */ S("div", { className: "ws-param-binding-preview-heading", children: [
      /* @__PURE__ */ n(Pr, { size: 15, "aria-hidden": "true" }),
      /* @__PURE__ */ S("span", { children: [
        /* @__PURE__ */ n("strong", { children: e }),
        /* @__PURE__ */ S("small", { title: c, children: [
          "来自 ",
          c
        ] })
      ] }),
      /* @__PURE__ */ n(Kt, { label: "删除连接", children: /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          className: "ws-param-binding-remove",
          disabled: s,
          "aria-label": "删除连接",
          onClick: a,
          children: /* @__PURE__ */ n(yn, { size: 14 })
        }
      ) })
    ] }),
    /* @__PURE__ */ n(
      "p",
      {
        className: d ? "" : "is-empty",
        title: d || void 0,
        children: d || "等待上游生成"
      }
    )
  ] });
}
function ke({
  id: e,
  openKey: r,
  label: t,
  icon: s,
  iconOnly: a = !1,
  variant: c = "default",
  filled: d = !1,
  disabled: g,
  children: u,
  onToggle: y
}) {
  const i = !g && r === e, v = c === "attachments" ? "is-attachments" : c === "group" ? "is-parameter-group" : "", M = oe(null), m = oe(null), h = oe(null), [b, q] = V(null), [W, K] = V(null), C = Q(() => {
    h.current != null && (window.clearTimeout(h.current), h.current = null);
  }, []), Y = Q(() => {
    C(), h.current = window.setTimeout(() => {
      h.current = null, y("");
    }, 240);
  }, [C, y]);
  ee(() => (i || C(), C), [C, i]), ln(() => {
    if (!i) {
      q(null), K(null);
      return;
    }
    const ne = M.current?.closest(
      ".ws-storyboard-workspace-editor-anchor"
    );
    if (!ne) {
      q(null), K(null);
      return;
    }
    q(ne);
    const te = () => {
      const A = M.current?.getBoundingClientRect();
      if (!A) return;
      const I = 16, re = c === "group" ? 374 : c === "attachments" ? 176 : 238, J = Math.max(
        I,
        Math.min(A.left, window.innerWidth - I - re)
      ), ue = Math.max(I, window.innerHeight - A.top + 8), G = Math.max(120, Math.min(360, A.top - I - 8));
      K({
        position: "fixed",
        left: J,
        bottom: ue,
        top: "auto",
        zIndex: 1200,
        maxHeight: G,
        overflowY: "auto"
      });
    };
    return te(), window.addEventListener("resize", te), window.addEventListener("scroll", te, !0), () => {
      window.removeEventListener("resize", te), window.removeEventListener("scroll", te, !0);
    };
  }, [i, c]), ee(() => {
    if (!i || c !== "group") return;
    const ne = (A) => {
      A.target instanceof Node && !M.current?.contains(A.target) && !m.current?.contains(A.target) && y("");
    }, te = (A) => {
      A.key === "Escape" && y("");
    };
    return document.addEventListener("pointerdown", ne), document.addEventListener("keydown", te), () => {
      document.removeEventListener("pointerdown", ne), document.removeEventListener("keydown", te);
    };
  }, [y, i, c]);
  const N = i ? /* @__PURE__ */ n(
    "div",
    {
      ref: m,
      className: `ws-prompt-popover ${v}`,
      style: b && W || void 0,
      onMouseEnter: C,
      onMouseLeave: b && c !== "group" ? Y : void 0,
      children: u
    }
  ) : null;
  return /* @__PURE__ */ S(
    "span",
    {
      ref: M,
      className: `ws-prompt-tool-wrap ${v} ${i ? "is-open" : ""}`,
      onMouseEnter: () => {
        C(), !g && c !== "group" && y(e);
      },
      onMouseLeave: () => {
        i && c !== "group" && Y();
      },
      children: [
        /* @__PURE__ */ S(
          "button",
          {
            type: "button",
            className: `ws-prompt-tool ${a ? "is-icon-only" : ""} ${i ? "is-open" : ""} ${d ? "is-filled" : ""}`,
            disabled: g,
            "aria-label": t,
            "aria-expanded": i,
            "aria-haspopup": c === "attachments" ? "menu" : void 0,
            onClick: () => {
              g || (C(), y(i ? "" : e));
            },
            children: [
              s,
              a ? null : /* @__PURE__ */ n("span", { children: t }),
              a ? null : /* @__PURE__ */ n(jt, { size: 14 })
            ]
          }
        ),
        N ? b ? sn(N, b) : N : null
      ]
    }
  );
}
function co({
  param: e,
  value: r,
  onChange: t
}) {
  const s = Ar(r), a = e.options || [], c = !!e.max_items && s.length >= e.max_items, d = (u) => {
    const y = Wt(a, u);
    return y?.name || y?.value || u;
  }, g = (u, y) => {
    const i = [...s];
    [i[u], i[u + y]] = [i[u + y], i[u]], t(i);
  };
  return /* @__PURE__ */ S("div", { className: "ws-prompt-multi-select", onPointerDown: (u) => u.stopPropagation(), children: [
    /* @__PURE__ */ n(
      Tn,
      {
        multiple: !0,
        clearable: !1,
        value: s,
        options: a.filter((u) => !c || Er(u, s, a)).map((u) => ({ id: yt(u), value: u.name || u.value })),
        placeholder: "选择选项，可多选",
        className: "border-0 bg-muted/30 shadow-none",
        onChange: (u) => t(rt(e, u))
      }
    ),
    s.length > 0 ? /* @__PURE__ */ n("div", { className: "ws-prompt-selected-list", children: s.map((u, y) => /* @__PURE__ */ S("div", { className: "ws-prompt-selected-item", children: [
      /* @__PURE__ */ n("span", { className: "ws-prompt-selected-order", children: y + 1 }),
      /* @__PURE__ */ n("span", { className: "ws-prompt-selected-name", children: d(u) }),
      /* @__PURE__ */ n("button", { type: "button", "aria-label": `前移${d(u)}`, disabled: y === 0, onClick: () => g(y, -1), children: /* @__PURE__ */ n(kr, { size: 12 }) }),
      /* @__PURE__ */ n("button", { type: "button", "aria-label": `后移${d(u)}`, disabled: y === s.length - 1, onClick: () => g(y, 1), children: /* @__PURE__ */ n(fn, { size: 12 }) }),
      /* @__PURE__ */ n("button", { type: "button", "aria-label": `移除${d(u)}`, onClick: () => t(s.filter((i) => i !== u)), children: /* @__PURE__ */ n(gn, { size: 12 }) })
    ] }, u)) }) : null,
    /* @__PURE__ */ S("small", { className: "ws-prompt-selection-count", children: [
      "已选 ",
      s.length,
      e.max_items ? ` / ${e.max_items}` : "",
      " 项",
      c ? " · 可先移除再添加" : ""
    ] })
  ] });
}
function Vr({
  param: e,
  value: r,
  onChange: t,
  onClose: s,
  inline: a = !1
}) {
  if (e.type === "option" || e.type === "select") {
    const c = e.options || [];
    if (a) {
      const d = Wt(c, r);
      return /* @__PURE__ */ S(
        "select",
        {
          className: "ws-prompt-param-input",
          "aria-label": e.name,
          value: d ? yt(d) : "",
          onChange: (g) => t(rt(e, g.target.value)),
          children: [
            d ? null : /* @__PURE__ */ S("option", { value: "", children: [
              "请选择",
              e.name
            ] }),
            c.map((g) => /* @__PURE__ */ n("option", { value: yt(g), children: g.name || g.value }, g.id))
          ]
        }
      );
    }
    return /* @__PURE__ */ n("div", { className: "ws-prompt-menu-list", children: c.map((d) => {
      const g = Er(
        d,
        [String(r ?? "")],
        c
      );
      return /* @__PURE__ */ S(
        "button",
        {
          type: "button",
          className: `ws-prompt-menu-item ${g ? "is-active" : ""}`,
          onClick: () => {
            t(
              rt(
                e,
                yt(d)
              )
            ), s();
          },
          children: [
            /* @__PURE__ */ n("span", { children: d.name || d.value }),
            g ? /* @__PURE__ */ n(nt, { size: 14 }) : null
          ]
        },
        d.id || d.value
      );
    }) });
  }
  if (e.type === "multi_option")
    return /* @__PURE__ */ n(co, { param: e, value: r, onChange: t });
  if (e.type === "description")
    return /* @__PURE__ */ n("p", { className: "ws-prompt-param-description", children: String(r || e.default_value || "") });
  if (e.type === "switch") {
    const c = Tr(r);
    return /* @__PURE__ */ S(
      "button",
      {
        type: "button",
        className: `ws-prompt-switch ${c ? "is-on" : ""}`,
        onClick: () => t(!c),
        children: [
          /* @__PURE__ */ n("span", { children: e.name }),
          /* @__PURE__ */ n("i", {})
        ]
      }
    );
  }
  return e.type === "prompt" || e.type === "textarea" ? /* @__PURE__ */ n(
    "textarea",
    {
      className: "ws-prompt-param-textarea",
      "aria-label": e.name,
      value: Ft(r),
      placeholder: e.name,
      onChange: (c) => t(c.target.value)
    }
  ) : /* @__PURE__ */ n(
    "input",
    {
      className: "ws-prompt-param-input",
      "aria-label": e.name,
      type: e.value_type === "number" ? "number" : "text",
      value: Ft(r),
      placeholder: e.name,
      onChange: (c) => t(
        e.value_type === "number" ? Number(c.target.value) : c.target.value
      )
    }
  );
}
function Ut(e, r) {
  if (e.type === "switch")
    return `${e.name}: ${Tr(r) ? "开" : "关"}`;
  if (e.type === "multi_option") {
    const s = Ar(r).length;
    return s > 0 ? `${e.name} ${s}` : e.name;
  }
  if (e.type === "option" || e.type === "select")
    return Wt(e.options || [], r)?.name || e.name;
  const t = Ft(r);
  return t ? `${e.name}: ${t}` : e.name;
}
function lo(e, r) {
  const t = String(r.preferredUsage || "").trim();
  if (t) {
    const a = e.find((c) => c.key === t);
    if (a)
      return a;
  }
  const s = new Set(r.acceptedKinds || []);
  if (s.size > 0) {
    const a = e.find(
      (c) => qt(c).some((d) => s.has(d))
    );
    if (a)
      return a;
  }
  return e.length === 1 ? e[0] : void 0;
}
function mr(e, r) {
  return JSON.stringify([String(e || ""), r?.parts || []]);
}
function uo(e) {
  const r = /* @__PURE__ */ new Map();
  for (const t of e?.parts || []) {
    if (t.type !== "reference" || t.ref_media_excluded)
      continue;
    if (t.ref_media_items?.some((a) => a.usage)) {
      for (const a of t.ref_media_items) {
        const c = a.usage || t.usage;
        c && r.set(c, (r.get(c) || 0) + 1);
      }
      continue;
    }
    if (!t.usage) continue;
    const s = _n(
      t,
      Number(t.ref_media_count || 0)
    );
    r.set(t.usage, (r.get(t.usage) || 0) + s);
  }
  return r;
}
function mo(e, r) {
  const t = It(e);
  if (e.type !== "files")
    return r > 0 ? `${t}：已选择素材` : `选择${t}素材`;
  const s = Math.max(0, Number(e.max_files || 0));
  return r <= 0 ? s > 0 ? `选择${t}素材，最多 ${s} 个` : `选择${t}素材` : s > 0 ? `${t}：已选择 ${r} 个，最多 ${s} 个` : `${t}：已选择 ${r} 个`;
}
function It(e) {
  return String(e.name || e.key || "").trim() || "文件";
}
function po(e) {
  const r = qt(e);
  return r.length === 1 ? r[0] : "file";
}
function Ft(e) {
  return e == null ? "" : Array.isArray(e) ? e.join("、") : String(e);
}
function Ar(e) {
  if (Array.isArray(e))
    return e.map((r) => String(r)).filter(Boolean);
  if (typeof e == "string") {
    const r = fo(e);
    return Array.isArray(r) ? r.map((t) => String(t)).filter(Boolean) : e ? [e] : [];
  }
  return e ? [String(e)] : [];
}
function fo(e) {
  if (!e)
    return e;
  try {
    return JSON.parse(e);
  } catch {
    return e;
  }
}
function Lr({
  id: e,
  label: r,
  ariaLabel: t,
  icon: s,
  value: a,
  options: c,
  disabled: d = !1,
  openKey: g,
  onToggle: u,
  onChange: y
}) {
  return c.length === 0 ? null : /* @__PURE__ */ n(
    ke,
    {
      id: e,
      openKey: g,
      label: r,
      icon: s,
      disabled: d,
      onToggle: u,
      children: /* @__PURE__ */ n("div", { className: "ws-prompt-menu-list", role: "menu", "aria-label": t, children: c.map((i) => /* @__PURE__ */ S(
        "button",
        {
          type: "button",
          className: `ws-prompt-menu-item ${i.key === a ? "is-active" : ""}`,
          disabled: d,
          role: "menuitemradio",
          "aria-checked": i.key === a,
          onClick: () => {
            y(i.key), u("");
          },
          children: [
            /* @__PURE__ */ n("span", { children: i.label }),
            i.key === a ? /* @__PURE__ */ n(nt, { size: 14 }) : null
          ]
        },
        i.key
      )) })
    }
  );
}
function go({
  value: e,
  options: r,
  disabled: t = !1,
  openKey: s,
  onToggle: a,
  onChange: c
}) {
  const d = r.find((g) => g.key === e);
  return r.length === 0 ? null : /* @__PURE__ */ n(
    Lr,
    {
      id: "storyboard-work-type",
      ariaLabel: "作品类型",
      label: d?.name || e,
      icon: /* @__PURE__ */ n(bn, { size: 15 }),
      value: e,
      options: r.map((g) => ({
        key: g.key,
        label: g.name
      })),
      disabled: t,
      openKey: s,
      onToggle: a,
      onChange: c
    }
  );
}
function yo({
  value: e,
  options: r,
  disabled: t = !1,
  openKey: s,
  onToggle: a,
  onChange: c
}) {
  const d = r.find((g) => g.seconds === e);
  return /* @__PURE__ */ n(
    Lr,
    {
      id: "storyboard-min-shot-duration",
      ariaLabel: "单镜最短时长",
      label: `单镜最短 ${d?.name || `${e}秒`}`,
      icon: /* @__PURE__ */ n(hn, { size: 15 }),
      value: e,
      options: r.map((g) => ({
        key: g.seconds,
        label: g.name
      })),
      disabled: t,
      openKey: s,
      onToggle: a,
      onChange: c
    }
  );
}
const ye = 1e3, Mt = 60, bo = [
  "meta",
  "metadata",
  "attrs",
  "audio",
  "audios",
  "video",
  "videos",
  "media_files",
  "mediaFiles",
  "output",
  "result",
  "data",
  "content",
  "body",
  "value",
  "asset",
  "version",
  "versions"
];
function ht(e) {
  const r = Math.max(
    0,
    Math.floor(Number(e || 0) / ye)
  );
  return {
    minutes: Math.floor(r / Mt),
    seconds: r % Mt
  };
}
function ho(e, r) {
  const t = e.find(
    (g) => String(g.purpose || "") === "soundtrack"
  ), s = gt(t?.asset_id), a = gt(t?.version_id), c = r.filter(
    (g) => gt(g.refId) === s
  ), d = c.find(
    (g) => !a || gt(g.versionID) === a
  ) || c[0];
  return {
    durationMs: pr(d?.output) || pr(d?.asset),
    audioUrl: String(d?.preview?.audioUrl || "").trim()
  };
}
function pr(e) {
  return zt(e, 0, /* @__PURE__ */ new Set());
}
function fr(e, r, t) {
  const s = Tt(t);
  if (s < ye)
    return;
  const a = Math.min(
    Tt(e),
    s - ye
  ), c = Math.min(
    s,
    Math.max(
      a + ye,
      r == null ? s : Tt(r)
    )
  );
  return {
    startMs: a,
    endMs: c,
    soundtrackDurationMs: s
  };
}
function vo(e) {
  return {
    start: {
      minMs: 0,
      maxMs: e.endMs - ye
    },
    end: {
      minMs: e.startMs + ye,
      maxMs: e.soundtrackDurationMs
    }
  };
}
function gr({
  minutes: e,
  seconds: r
}) {
  return (Math.max(0, Math.floor(e)) * Mt + Math.min(Mt - 1, Math.max(0, Math.floor(r)))) * ye;
}
function yr(e) {
  const { minutes: r, seconds: t } = ht(e);
  return `${String(r).padStart(2, "0")}:${String(t).padStart(2, "0")}`;
}
function zt(e, r, t) {
  if (e == null || r > 6)
    return 0;
  if (Array.isArray(e)) {
    for (const c of e) {
      const d = zt(c, r + 1, t);
      if (d > 0)
        return d;
    }
    return 0;
  }
  if (typeof e != "object" || t.has(e))
    return 0;
  t.add(e);
  const s = e;
  for (const c of ["duration_ms", "durationMs"]) {
    const d = br(s[c], 1);
    if (d > 0)
      return d;
  }
  const a = br(s.duration, ye);
  if (a > 0)
    return a;
  for (const c of bo) {
    const d = zt(
      s[c],
      r + 1,
      t
    );
    if (d > 0)
      return d;
  }
  return 0;
}
function br(e, r) {
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? Math.round(t * r) : 0;
}
function Tt(e) {
  const r = Number(e);
  return Number.isFinite(r) && r > 0 ? Math.floor(r / ye) * ye : 0;
}
function gt(e) {
  const r = Number(e);
  return Number.isInteger(r) && r > 0 ? r : 0;
}
const Et = 1e3;
function wo({
  startMs: e,
  endMs: r,
  soundtrackDurationMs: t,
  soundtrackUrl: s,
  disabled: a = !1,
  openKey: c,
  onToggle: d,
  onChange: g
}) {
  const u = So(
    t,
    s
  ), y = _(
    () => fr(
      e,
      r,
      u.durationMs
    ),
    [r, u.durationMs, e]
  ), i = y, v = i ? vo(i) : void 0, M = !!(y && y.startMs === 0 && y.endMs === y.soundtrackDurationMs), m = y ? M ? "全曲" : `${yr(y.startMs)}–${yr(y.endMs)}` : "制作范围";
  function h(b, q) {
    const W = fr(
      b,
      q,
      u.durationMs
    );
    W && g(W.startMs, W.endMs);
  }
  return /* @__PURE__ */ n(
    ke,
    {
      id: "storyboard-time-range",
      openKey: c,
      label: m,
      icon: /* @__PURE__ */ n(vn, { size: 15 }),
      filled: !!(y && !M),
      disabled: a,
      onToggle: d,
      children: /* @__PURE__ */ n("div", { className: "ws-storyboard-range-form", children: i && v ? /* @__PURE__ */ S(Ct, { children: [
        /* @__PURE__ */ n(
          hr,
          {
            label: "开始位置",
            ariaLabelPrefix: "开始位置",
            valueMs: i.startMs,
            minMs: v.start.minMs,
            maxMs: v.start.maxMs,
            disabled: a,
            onChange: (b) => h(b, i.endMs)
          }
        ),
        /* @__PURE__ */ n(
          hr,
          {
            label: "结束位置",
            ariaLabelPrefix: "结束位置",
            valueMs: i.endMs,
            minMs: v.end.minMs,
            maxMs: v.end.maxMs,
            disabled: a,
            onChange: (b) => h(i.startMs, b)
          }
        )
      ] }) : /* @__PURE__ */ n("p", { className: "ws-storyboard-range-status", children: u.loading ? "正在读取音轨时长..." : "无法读取音轨时长" }) })
    }
  );
}
function hr({
  label: e,
  ariaLabelPrefix: r,
  valueMs: t,
  minMs: s,
  maxMs: a,
  disabled: c,
  onChange: d
}) {
  const g = ht(t), u = ht(s), y = ht(a), i = wr(u.minutes, y.minutes), v = vr(g.minutes, u, y), M = wr(v.minimum, v.maximum);
  return /* @__PURE__ */ S("div", { className: "ws-storyboard-range-field", children: [
    /* @__PURE__ */ n("span", { children: e }),
    /* @__PURE__ */ S("div", { className: "ws-storyboard-range-time", children: [
      /* @__PURE__ */ n(
        "select",
        {
          value: g.minutes,
          disabled: c,
          "aria-label": `${r}分钟`,
          onChange: (m) => {
            const h = Number(m.target.value), b = vr(
              h,
              u,
              y
            );
            d(
              gr({
                minutes: h,
                seconds: Mo(
                  g.seconds,
                  b.minimum,
                  b.maximum
                )
              })
            );
          },
          children: i.map((m) => /* @__PURE__ */ S("option", { value: m, children: [
            m,
            "分"
          ] }, m))
        }
      ),
      /* @__PURE__ */ n(
        "select",
        {
          value: g.seconds,
          disabled: c,
          "aria-label": `${r}秒数`,
          onChange: (m) => d(
            gr({
              ...g,
              seconds: Number(m.target.value)
            })
          ),
          children: M.map((m) => /* @__PURE__ */ S("option", { value: m, children: [
            String(m).padStart(2, "0"),
            "秒"
          ] }, m))
        }
      )
    ] })
  ] });
}
function So(e, r) {
  const t = Sr(e), s = String(r || "").trim(), [a, c] = V({
    audioUrl: "",
    durationMs: 0,
    failed: !1
  });
  ee(() => {
    if (t || !s)
      return;
    const u = document.createElement("audio");
    let y = !0;
    const i = (m) => {
      if (!y)
        return;
      const h = Sr(m);
      c({ audioUrl: s, durationMs: h, failed: !h });
    }, v = () => i(u.duration * 1e3), M = () => i(0);
    return u.preload = "metadata", u.addEventListener("loadedmetadata", v), u.addEventListener("error", M), u.src = s, u.load(), () => {
      y = !1, u.removeEventListener("loadedmetadata", v), u.removeEventListener("error", M), u.removeAttribute("src"), u.load();
    };
  }, [s, t]);
  const d = a.audioUrl === s ? a : void 0, g = t || d?.durationMs || 0;
  return {
    durationMs: g,
    loading: !g && !!s && !d?.failed
  };
}
function vr(e, r, t) {
  return {
    minimum: e === r.minutes ? r.seconds : 0,
    maximum: e === t.minutes ? t.seconds : 59
  };
}
function wr(e, r) {
  return Array.from(
    { length: Math.max(0, r - e + 1) },
    (t, s) => e + s
  );
}
function Mo(e, r, t) {
  return Math.min(t, Math.max(r, e));
}
function Sr(e) {
  const r = Number(e);
  return Number.isFinite(r) && r >= Et ? Math.floor(r / Et) * Et : 0;
}
function Bt(e, r) {
  return (r ? r.parts.map((t) => t.type === "text" ? t.text : "").join("") : e).trim();
}
function Ur(e) {
  const r = e.generatedPrompt || "";
  return Bt(r, En(
    r,
    vt(e.generatedInputs?.referenceContent)
  ));
}
function Co(e, r, t, s) {
  if (!Rr(e)) return;
  const a = Bt(t, s);
  return a === Bt(r.prompt || "", r.promptContent) ? r.storyboardPromptOverride : a && a !== Ur(e) ? t.trim() : void 0;
}
function Io(e, r, t) {
  if (!r?.trim())
    return e;
  const s = Rt(e.prompt, r), a = e.promptContent, c = At(a), d = a?.parts.filter((M) => M.type === "text").map((M) => M.text).join(""), g = [c, d].some(
    (M) => !!M?.trim() && !Rt(M, r)
  ), u = g ? Vt(
    s,
    vt(a)
  ) : a, y = g && !u?.parts.length ? void 0 : u;
  let i = e.paramValues;
  const v = t ? i?.[t] : void 0;
  if (t && typeof v == "string") {
    const M = Rt(v, r);
    M !== v && (i = { ...i, [t]: M });
  }
  return s === e.prompt && y === a && i === e.paramValues ? e : { ...e, prompt: s, promptContent: y, paramValues: i };
}
function Mr(e, r, t) {
  if (Rr(r)) {
    const v = Mn(e, r) || Ur(r), M = vt(e.promptContent), m = M.length ? Vt(v, M) : void 0, h = m ? At(m) : v;
    return {
      ...e,
      prompt: h,
      promptContent: m,
      paramValues: t ? { ...e.paramValues, [t]: h } : e.paramValues
    };
  }
  const s = r?.generatedPrompt, a = Io(
    e,
    s,
    t
  ), c = String(s || "");
  if (!c.trim())
    return a;
  const d = At(
    a.promptContent
  ), g = a.promptContent?.parts.filter((v) => v.type === "text").map((v) => v.text).join(""), u = a.prompt?.trim() ? a.prompt : g?.trim() ? d : c;
  let y = a.paramValues;
  t && y?.[t] !== u && (y = { ...y || {}, [t]: u });
  const i = a.promptContent ? Vt(
    u,
    vt(a.promptContent)
  ) : a.promptContent;
  return u === a.prompt && i === a.promptContent && y === a.paramValues ? a : { ...a, prompt: u, promptContent: i, paramValues: y };
}
const Cr = { zIndex: 999 }, Se = { save: "immediate" }, No = [], ko = {
  id: 0,
  name: "上传",
  key: "files",
  type: "files",
  usage: 2,
  max_files: 6
}, Po = [ko];
function tt(e) {
  return dn(e?.source_rule);
}
function Ro(e) {
  return e && ["option", "select", "multi_option", "switch"].includes(e.type) ? Se : void 0;
}
function Do(e, r, t, s) {
  const a = e.storyboardItem, c = new Set(a?.dependencyNodeIds || []);
  if (a?.itemType !== "shot" && a?.itemType !== "shot_image" || !a.continuityAnchor || c.size === 0)
    return { content: r, items: t };
  const d = t.filter(
    (i) => i.source === "current" && i.kind === "video" && c.has(String(i.id || ""))
  );
  if (d.length !== 1)
    return { content: r, items: t };
  const g = new Set(
    d.map((i) => Number(i.refId || 0)).filter((i) => i > 0)
  );
  if (g.size === 0)
    return { content: r, items: t };
  const u = t.map(
    (i) => d.includes(i) ? { ...i, kind: "image" } : i
  );
  if (a.itemType === "shot_image")
    return { content: r, items: u };
  const y = Un(s);
  return {
    content: r && {
      ...r,
      parts: r.parts.map(
        (i) => i.type === "reference" && i.ref_type === "asset" && g.has(Number(i.ref_id || 0)) ? { ...i, usage: y } : i
      )
    },
    items: u
  };
}
function Ir(e, r, t, s) {
  if (!s || !r || xr(r, e.selectedTargetId || 0))
    return {
      content: e.promptContent,
      references: e.storyboardReferences || []
    };
  const a = e.storyboardWorkType || "short";
  return bt(
    e.promptContent,
    e.storyboardReferences,
    t,
    e.prompt || "",
    a,
    r.storyboard_reference_purposes
  );
}
function Ko({ node: e, onReplaceImage: r }) {
  const [t, s] = V(""), {
    projectId: a,
    canvasId: c,
    runningNode: d,
    onNodeDraftChange: g,
    onAssetCreated: u,
    onClearFeedbackRecords: y,
    onRunBackendNode: i,
    onTextParamConnectionRemove: v,
    requestConfirm: M
  } = e, [m, h] = V(null), b = e.composerDraft, q = e.storyboardItem, W = oe(q);
  ee(() => {
    W.current = q;
  }, [q]);
  const K = m?.params.find(Dt)?.key, C = _(
    () => rr(
      Mr(
        nr(b),
        q,
        K
      )
    ),
    [K, q, b]
  ), Y = _(
    () => or(C),
    [C]
  ), N = oe(C), ne = oe(""), [te, A] = V(C.prompt || ""), [I, re] = V(C.promptContent), [J, ue] = V(C.storyboardReferences || []), [G, be] = V(C.storyboardWorkType || "short"), [Me, Pe] = V(C.storyboardLyricsSourceNodeId || ""), [Re, fe] = V(
    () => et(C.minShotDuration)
  ), [ot, ge] = V(
    C.storyboardRangeStartMs || 0
  ), [Ye, De] = V(C.storyboardRangeEndMs), [Nt, st] = V(!1), [se, de] = V(!1), [H, _e] = V(
    C.selectedTargetId || 0
  ), [F, Ce] = V(
    C.paramValues || {}
  ), [Ie, Te] = V(C.multiImageMode), Ae = oe(m), Le = e.inputContext, at = e.runBlockedReason;
  ee(() => {
    const o = ne.current;
    o && o !== Y || (ne.current = "", N.current = C);
  }, [C, Y]), ee(() => {
    Ae.current = m;
  }, [m]);
  const Z = Nt || an(d) || e.type === "power" && er(e.power, e.kind, e.outputType).viewMode === "writing" && wn(e, e.resultOutput)?.document.status === "running", z = e.type, kt = e.id, Ue = e.flow?.id || 0, ae = e.type === "power" && e.power?.id || 0, $ = e.type === "power" && e.power?.key || "", it = e.type === "agent" ? Number(e.role?.agent_id || 0) : 0, Ee = e.space, Fe = e.canvasReferenceItems, x = e.connectedMediaReferences, xe = e.onConnectedMediaUsagesChange, Ge = e.onConnectedMediaEdgeRemove, ze = e.catalogCache, Oe = Number(
    Ee?.release?.id || Ee?.project.release_id || 0
  ), he = Number(e.assetCateId || 0), D = _(
    () => Cn(
      Le,
      Fe.filter((o) => o.id !== e.id)
    ),
    [Fe, Le, e.id]
  ), $e = _(
    () => ho(
      J,
      D.current
    ),
    [D, J]
  ), Be = oe(D);
  ee(() => {
    Be.current = D;
  }, [D]);
  const He = _(() => {
    const o = /* @__PURE__ */ new Map();
    for (const l of Le?.sources || [])
      o.set(l.nodeId, {
        title: l.title || "上游节点",
        text: l.preview.text || (typeof l.output == "string" ? l.output : "")
      });
    const p = new Set(
      Object.values(C.paramBindings || {}).map(
        (l) => l.sourceNodeId
      )
    );
    Me && p.add(Me);
    for (const l of p) {
      if (o.has(l))
        continue;
      const w = Fe.find(
        (R) => R.id === l
      );
      o.set(l, {
        title: w?.title || "上游节点",
        text: w?.preview.text || ""
      });
    }
    return Object.fromEntries(o);
  }, [
    Fe,
    Le,
    C.paramBindings,
    Me
  ]), O = e.type === "power" && er(e.power, e.kind, e.outputType)?.viewMode === "storyboard";
  ee(() => {
    if (z === "power" && (ae || $)) {
      const o = N.current.selectedTargetId || 0;
      let p = !1;
      return de(!0), ze.loadPowerForm(
        {
          projectId: a,
          releaseId: Oe,
          flowId: Ue,
          powerId: ae,
          powerKey: $,
          targetId: o
        },
        () => sr({
          projectId: a,
          flowId: Ue,
          powerId: ae,
          powerKey: $,
          targetId: o
        })
      ).then((l) => {
        if (p)
          return;
        const w = Mr(
          N.current,
          W.current,
          l.params.find(Dt)?.key
        ), R = Ir(
          w,
          l,
          Be.current.current,
          O
        );
        h(l), _e(
          tt(l) && (l.selected_target_id || o) || 0
        ), Ce(
          ir(l, w, W.current)
        ), A(w.prompt || ""), re(R.content), ue(R.references), be(w.storyboardWorkType || "short"), Pe(
          w.storyboardLyricsSourceNodeId || ""
        ), fe(
          et(w.minShotDuration)
        ), ge(w.storyboardRangeStartMs || 0), De(w.storyboardRangeEndMs), Te(w.multiImageMode);
      }).catch((l) => {
        p || s(
          l instanceof Error ? l.message : "加载能力参数失败"
        );
      }).finally(() => {
        p || de(!1);
      }), () => {
        p = !0;
      };
    }
    if (h(null), z === "agent") {
      const o = N.current;
      Ce(o.paramValues || {}), A(o.prompt || ""), re(o.promptContent), ue(o.storyboardReferences || []), be(o.storyboardWorkType || "short"), Pe(""), fe(lr), ge(0), De(void 0), Te(void 0), _e(0);
      return;
    }
    Ce({}), _e(0), A(""), re(void 0), ue([]), be("short"), Pe(""), fe(lr), ge(0), De(void 0), Te(void 0);
  }, [
    ze,
    O,
    a,
    Oe,
    Ue,
    it,
    kt,
    z,
    ae,
    $
  ]);
  const k = m?.params || No, me = xr(
    m,
    H
  ), ie = _(
    () => me ? F : ft(
      k,
      F,
      x.map((o) => o.source)
    ),
    [x, F, k, me]
  ), ve = _(
    () => cr({
      node: e,
      content: I,
      items: D.current,
      connections: x,
      params: k,
      values: ie,
      requestedMode: Ie
    }),
    [
      D,
      x,
      ie,
      e,
      k,
      I,
      Ie
    ]
  ), f = ve.active ? ve.mode : void 0, E = !!ne.current && ne.current !== Y ? N.current.multiImageMode || Ie || f : C.multiImageMode || f, X = _(
    () => Xe(k, ie),
    [ie, k]
  ), L = _(
    () => Qe(X),
    [X]
  ), B = _(
    () => z === "power" ? xn(
      L,
      f
    ) : [],
    [L, f, z]
  ), Yt = _(() => {
    const o = new Set(
      L.map((l) => l.key)
    ), p = new Set(
      B.map((l) => l.key)
    );
    return X.filter(
      (l) => On(l, k) && (!Ke(l) || !o.has(l.key) || p.has(l.key))
    );
  }, [
    L,
    X,
    B,
    k
  ]), Pt = _(
    () => Do(
      e,
      I,
      D.current,
      B
    ),
    [D, B, e, I]
  ), Fr = _(
    () => O ? Wn(
      G,
      m?.storyboard_reference_purposes || []
    ) : [],
    [O, m, G]
  ), Gt = z === "power" && ["image", "video"].includes($n(e) || ""), zr = _(
    () => z === "power" && !se ? Vn(
      x,
      Pt.content,
      Pt.items,
      B,
      {},
      Gt,
      f
    ) : "",
    [
      x,
      B,
      Pt,
      se,
      Gt,
      z,
      f
    ]
  ), Br = _(
    () => O && !se ? m ? Kn(
      J,
      G,
      m.storyboard_work_types,
      m.storyboard_reference_purposes
    ) : "分镜作品类型与参考用途配置加载失败，请重新打开节点后重试" : "",
    [
      O,
      m,
      se,
      J,
      G
    ]
  ), Je = e.storyboardItem?.itemType === "shot" ? e.storyboardItem.requiredDurationValues : void 0, ct = _(
    () => Yn(
      m?.sources || [],
      Je
    ),
    [m?.sources, Je]
  ), jr = _(() => {
    if (!Je?.length || se || !m)
      return "";
    const o = Gn(
      Je
    );
    return ct.length === 0 ? o : tt(m) && H > 0 && !ct.some(
      (p) => p.target_id === H || p.id === H
    ) ? `当前所选模型不满足时长要求；${o}` : "";
  }, [
    ct,
    m,
    se,
    Je,
    H
  ]), lt = at || (me ? "原来源已不可用，请重新选择来源" : "") || ve.error || zr || Br || jr, pe = _(
    () => X.find(Dt) || null,
    [X]
  ), qr = _(
    () => Yt.filter(
      (o) => o.key !== pe?.key && (Ke(o) || Dr(o) || xt(o, k))
    ),
    [Yt, k, pe?.key]
  ), ce = pe ? String(ie[pe.key] ?? "") : te, Wr = String(
    m?.power?.description || e.power?.description || ""
  ).trim() || (pe ? "在此处为该能力输入生成提示词..." : "当前能力无需填写提示词"), ut = tt(m), le = m ? ut ? H : 0 : C.selectedTargetId || 0;
  ee(() => {
    if (z !== "power" && z !== "agent")
      return;
    const o = N.current, p = Ae.current, l = Ir(
      o,
      p,
      Be.current.current,
      O
    );
    A(o.prompt || ""), re(l.content), ue(l.references), be(o.storyboardWorkType || "short"), Pe(
      o.storyboardLyricsSourceNodeId || ""
    ), fe(
      et(o.minShotDuration)
    ), ge(o.storyboardRangeStartMs || 0), De(o.storyboardRangeEndMs), Te(o.multiImageMode), _e(
      z === "power" && (!p || tt(p)) && (o.selectedTargetId || p?.selected_target_id) || 0
    ), Ce(
      z === "power" && p ? ir(p, o, W.current) : o.paramValues || {}
    );
  }, [O, Y, z]);
  const Ne = Q(
    (o, p, l = k) => {
      const w = Object.prototype.hasOwnProperty.call(
        o,
        "promptContent"
      ) ? o.promptContent : I, R = nr({
        ...N.current,
        ...o,
        promptContent: w,
        ...O ? {} : {
          storyboardReferences: [],
          storyboardWorkType: void 0,
          storyboardLyricsSourceNodeId: void 0,
          minShotDuration: void 0,
          storyboardRangeStartMs: void 0,
          storyboardRangeEndMs: void 0
        }
      });
      R.multiImageMode && (R.mediaSelections = An(
        R.mediaSelections,
        Ln(
          l,
          R.paramValues || {},
          R.multiImageMode
        ),
        R.promptContent,
        D.current,
        x
      )), N.current = R;
      const T = or(
        rr(R)
      );
      return ne.current = T === Y ? "" : T, Te(R.multiImageMode), g(e.id, R, p), R;
    },
    [
      O,
      Y,
      e.id,
      g,
      I,
      k,
      D,
      x
    ]
  ), dt = Q(
    (o, p) => {
      o && M({
        title: "删除文本连接",
        description: p,
        confirmText: "删除",
        tone: "danger",
        onConfirm: () => v(o, e.id)
      });
    },
    [e.id, v, M]
  ), Kr = Q(
    (o) => {
      const p = N.current.paramBindings?.[o]?.sourceNodeId || "";
      dt(
        p,
        "删除后，上游文本将不再传入这个参数。"
      );
    },
    [dt]
  ), Yr = Q(() => {
    dt(
      String(N.current.storyboardLyricsSourceNodeId || "").trim(),
      "删除后，上游文本将不再作为 MV 歌词传入。"
    );
  }, [dt]), we = Q(
    (o, p, l, w) => (Ce(o), Ne(
      { ...p, paramValues: o },
      l,
      w
    )),
    [Ne]
  );
  ee(() => {
    me || ie === F || we(ie, {
      prompt: ce,
      promptContent: I,
      selectedTargetId: le,
      multiImageMode: E
    });
  }, [
    le,
    ie,
    F,
    ce,
    I,
    we,
    E,
    me
  ]);
  function Gr(o, p) {
    const l = We(I) !== We(p), w = l ? qe(
      I,
      p,
      D.current,
      B,
      x,
      f
    ) : { content: p, assignments: {} }, R = w.content;
    Object.keys(w.assignments).length > 0 && xe?.(w.assignments), A(o);
    const T = O && l ? bt(
      R,
      J,
      D.current,
      o,
      G,
      m?.storyboard_reference_purposes || []
    ) : {
      content: R,
      references: J
    };
    re(T.content), ue(T.references);
    const U = N.current.paramValues || F, j = pe ? { ...U, [pe.key]: o } : U;
    we(
      j,
      {
        prompt: o,
        storyboardPromptOverride: Co(
          q,
          { prompt: ce, promptContent: I, storyboardPromptOverride: N.current.storyboardPromptOverride },
          o,
          T.content
        ),
        promptContent: T.content,
        selectedTargetId: le,
        storyboardReferences: T.references,
        storyboardWorkType: O ? G : void 0,
        minShotDuration: O ? Re : void 0,
        multiImageMode: E
      },
      l ? Se : void 0
    );
  }
  function Hr(o) {
    const p = bt(
      I,
      J,
      D.current,
      ce,
      o,
      m?.storyboard_reference_purposes || []
    ), l = o === "mv" ? Me : "";
    be(o), Pe(l), re(p.content), ue(p.references), Ne(
      {
        prompt: ce,
        promptContent: p.content,
        paramValues: F,
        selectedTargetId: le,
        storyboardReferences: p.references,
        storyboardWorkType: o,
        storyboardLyricsSourceNodeId: l || void 0,
        minShotDuration: Re,
        multiImageMode: E
      },
      Se
    );
  }
  function Jr(o) {
    const p = et(o);
    fe(p), Ne(
      {
        prompt: ce,
        promptContent: I,
        paramValues: F,
        selectedTargetId: le,
        storyboardReferences: J,
        storyboardWorkType: G,
        minShotDuration: p,
        multiImageMode: E
      },
      Se
    );
  }
  function Zr(o, p) {
    ge(o), De(p), Ne(
      {
        prompt: ce,
        promptContent: I,
        paramValues: F,
        selectedTargetId: le,
        storyboardReferences: J,
        storyboardWorkType: G,
        storyboardRangeStartMs: o,
        storyboardRangeEndMs: p,
        minShotDuration: Re,
        multiImageMode: E
      },
      Se
    );
  }
  function Xr(o, p) {
    const l = Fn(k, {
      ...N.current.paramValues || F,
      [o]: p
    }, o), w = k.find((U) => U.key === o), R = Ro(w), T = f;
    if (w && Ot(w) && T) {
      const U = _t({
        content: N.current.promptContent || I,
        items: D.current,
        connections: x,
        params: k,
        previousValues: N.current.paramValues || F,
        nextValues: l,
        previousMode: T,
        nextMode: T,
        selections: N.current.mediaSelections
      }), j = qe(
        I,
        U.content,
        D.current,
        Qe(Xe(k, l)),
        x,
        T
      );
      Object.keys(j.assignments).length && xe?.(j.assignments), s(""), re(j.content), we(
        l,
        {
          prompt: ce,
          promptContent: j.content,
          selectedTargetId: le,
          multiImageMode: T,
          mediaSelections: U.selections
        },
        R
      );
      return;
    }
    if (w && xt(w, k)) {
      const U = Qe(
        Xe(k, l)
      ), j = qe(
        I,
        I,
        D.current,
        U,
        x,
        T
      );
      Object.keys(j.assignments).length > 0 && xe?.(j.assignments), re(j.content), we(
        l,
        {
          prompt: ce,
          promptContent: j.content,
          selectedTargetId: le,
          multiImageMode: E
        },
        R
      );
      return;
    }
    we(
      l,
      {
        prompt: ce,
        promptContent: I,
        selectedTargetId: le,
        multiImageMode: E
      },
      R
    );
  }
  function Qr(o) {
    const p = ve.options.find(
      (j) => j.value === o
    );
    if (!ve.active || !p?.enabled) {
      s(p?.reason || "当前能力不支持该多图生成方式");
      return;
    }
    const l = N.current.paramValues || F, w = ft(
      k,
      l,
      x.map((j) => j.source)
    ), R = Qe(
      Xe(k, w)
    ), T = _t({
      content: N.current.promptContent || I,
      items: D.current,
      connections: x,
      params: k,
      previousValues: l,
      nextValues: w,
      previousMode: f || E || "per_image",
      nextMode: o,
      selections: N.current.mediaSelections
    }), U = qe(
      I,
      T.content,
      D.current,
      R,
      x,
      o
    );
    s(""), Object.keys(U.assignments).length > 0 && xe?.(U.assignments), re(U.content), we(
      w,
      {
        prompt: ce,
        promptContent: U.content,
        selectedTargetId: le,
        storyboardReferences: J,
        multiImageMode: o,
        mediaSelections: T.selections
      },
      Se
    );
  }
  function en(o, p) {
    const l = We(I) !== We(p);
    A(o), re(p), Ne(
      {
        prompt: o,
        promptContent: p,
        paramValues: N.current.paramValues || F,
        selectedTargetId: 0
      },
      l ? Se : void 0
    );
  }
  function tn(o, p) {
    const l = {
      ...N.current.paramValues || F,
      [o]: p
    };
    we(
      l,
      {
        prompt: te,
        selectedTargetId: 0
      },
      Se
    );
  }
  async function Ht(o, p, l) {
    const w = await Zn({
      projectID: a,
      canvasID: c,
      teamID: Number(Ee?.project.team_id || 0),
      files: o,
      ruleID: p.upload_rule_id,
      onProgress: l?.onProgress
    });
    for (const R of w) {
      const T = Sn(R.asset);
      T.id && u?.(T);
    }
    return w;
  }
  async function rn(o) {
    if (!(Z || !ut) && !(e.type !== "power" || !e.power))
      try {
        const p = await ze.loadPowerForm(
          {
            projectId: a,
            releaseId: Oe,
            flowId: e.flow?.id || 0,
            powerId: e.power.id,
            powerKey: e.power.key,
            targetId: o
          },
          () => sr({
            projectId: a,
            flowId: e.flow?.id || 0,
            powerId: e.power?.id || 0,
            powerKey: e.power?.key || "",
            targetId: o
          })
        ), l = p.params || [], w = N.current, R = w.paramValues || F, T = w.promptContent || I, U = w.multiImageMode || f, j = zn(
          l,
          R,
          k
        ), Ve = ft(
          l,
          Bn(l, j, e.storyboardItem, w.paramValues?.referenceMode),
          x.map((pt) => pt.source)
        ), Ze = cr({
          node: e,
          content: T,
          items: D.current,
          connections: x,
          params: l,
          values: Ve,
          requestedMode: U
        }), je = Ze.options.find(
          (pt) => pt.enabled && pt.value === Ze.mode
        )?.value || Ze.defaultMode, Zt = U && je ? _t({
          content: T,
          items: D.current,
          connections: x,
          params: l,
          previousParams: k,
          previousValues: R,
          nextValues: Ve,
          previousMode: U,
          nextMode: je,
          selections: w.mediaSelections
        }) : { content: T, selections: w.mediaSelections }, on = Qe(
          Xe(l, Ve)
        ), mt = qe(
          T,
          Zt.content,
          D.current,
          on,
          x,
          je
        );
        Object.keys(mt.assignments).length > 0 && xe?.(mt.assignments), h(p);
        const Xt = tt(p) ? p.selected_target_id || o : 0;
        _e(Xt), re(mt.content), we(
          Ve,
          {
            prompt: ce,
            promptContent: mt.content,
            selectedTargetId: Xt,
            multiImageMode: je,
            mediaSelections: Zt.selections
          },
          Se,
          l
        ), s("");
      } catch (p) {
        s(
          p instanceof Error ? p.message : "加载能力参数失败"
        );
      }
  }
  const nn = async (o, p) => {
    y([e.id]), st(!0);
    try {
      if (e.type === "power" && e.power) {
        const l = N.current, w = Object.prototype.hasOwnProperty.call(
          l,
          "promptContent"
        ) ? l.promptContent : p, R = l.storyboardWorkType || G, T = et(
          l.minShotDuration ?? Re
        ), U = O ? bt(
          w,
          l.storyboardReferences || J,
          D.current,
          o,
          R,
          m?.storyboard_reference_purposes || []
        ) : {
          content: w,
          references: l.storyboardReferences || []
        }, j = f, Ve = {
          ...ft(
            k,
            l.paramValues || ie,
            x.map((je) => je.source)
          )
        };
        pe && (Ve[pe.key] = o);
        const Ze = Ne({
          ...l,
          prompt: o,
          promptContent: U.content,
          paramValues: Ve,
          selectedTargetId: le,
          storyboardReferences: U.references,
          storyboardWorkType: O ? R : void 0,
          minShotDuration: O ? T : void 0,
          multiImageMode: j
        });
        await i({
          ...e,
          composerDraft: Ze
        });
        return;
      }
      if (e.type === "agent" && e.role) {
        const l = N.current, w = Ne({
          ...l,
          prompt: o,
          promptContent: Object.prototype.hasOwnProperty.call(
            l,
            "promptContent"
          ) ? l.promptContent : p,
          paramValues: l.paramValues || F,
          selectedTargetId: 0
        });
        await i({
          ...e,
          composerDraft: w
        });
        return;
      }
      throw new Error("当前节点缺少可运行配置");
    } catch (l) {
      s(l instanceof Error ? l.message : "执行出错");
    } finally {
      st(!1);
    }
  }, Jt = async (o, p) => {
    if (!Z) {
      if (lt) {
        s(lt);
        return;
      }
      await nn(o, p);
    }
  };
  return e.type === "power" ? /* @__PURE__ */ S(
    "div",
    {
      className: "ws-node-bottom-settings is-composer nodrag nowheel",
      onClick: (o) => o.stopPropagation(),
      style: Cr,
      children: [
        /* @__PURE__ */ n(
          Qt,
          {
            message: t,
            onDismiss: () => s("")
          }
        ),
        r && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            className: "ws-prompt-tool nodrag nopan",
            onClick: r,
            children: "选择或上传替换图片"
          }
        ),
        e.storyboardFrameControls && e.storyboardFrameControls.length > 0 && /* @__PURE__ */ n("div", { className: "ws-shot-frame-strip nodrag nopan", children: e.storyboardFrameControls.map((o) => /* @__PURE__ */ S("div", { className: "ws-shot-frame-item", children: [
          o.imageUrl ? /* @__PURE__ */ n("img", { src: o.imageUrl, alt: o.title, className: "ws-shot-frame-thumb" }) : /* @__PURE__ */ n("span", { className: "ws-shot-frame-thumb is-empty", children: "待生成" }),
          /* @__PURE__ */ n("span", { className: "ws-shot-frame-title", children: o.title }),
          /* @__PURE__ */ S("div", { className: "ws-shot-frame-actions", children: [
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "ws-prompt-tool",
                disabled: o.running || Z,
                onClick: o.onRegenerate,
                children: o.running ? "生成中..." : "重画首帧"
              }
            ),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "ws-prompt-tool",
                disabled: o.running || Z,
                onClick: o.onReplace,
                children: "替换"
              }
            )
          ] })
        ] }, o.nodeId)) }),
        se && !Z && !m ? /* @__PURE__ */ S("div", { className: "ws-prompt-loading", children: [
          /* @__PURE__ */ n(Nr, { size: 16, className: "ws-spin" }),
          /* @__PURE__ */ n("span", { children: "正在加载能力参数..." })
        ] }) : /* @__PURE__ */ n(
          dr,
          {
            value: ce,
            referenceContent: I,
            placeholder: Wr,
            running: Z,
            textInputEnabled: !!pe,
            showMediaParamButtons: !0,
            mediaParamPower: m?.power || e.power,
            sourceOptions: ut ? ct : [],
            selectedSourceId: le,
            params: qr,
            primaryParam: pe || void 0,
            paramValues: ie,
            paramBindings: C.paramBindings,
            paramBindingSources: He,
            storyboardLyricsBindingSource: O && G === "mv" && Me ? He[Me] || {
              title: "上游节点"
            } : void 0,
            assetLibrary: D,
            assetReference: {
              teamID: Number(Ee?.project.team_id || 0),
              projectID: a,
              assetCateID: he
            },
            connectedMediaReferences: x,
            mediaUsageOptions: B,
            referenceUsageOptions: O ? Fr : void 0,
            referenceUsageField: O ? "purpose" : "usage",
            multiImagePlan: ve,
            multiImageMode: f,
            toolbarContent: O ? ({ openKey: o, onToggle: p }) => /* @__PURE__ */ S(Ct, { children: [
              /* @__PURE__ */ n(
                go,
                {
                  value: G,
                  options: m?.storyboard_work_types || [],
                  disabled: se || Z,
                  openKey: o,
                  onToggle: p,
                  onChange: Hr
                }
              ),
              /* @__PURE__ */ n(
                yo,
                {
                  value: Re,
                  options: m?.storyboard_min_shot_durations || [],
                  disabled: se || Z,
                  openKey: o,
                  onToggle: p,
                  onChange: Jr
                }
              ),
              G === "mv" && J.some(
                (l) => l.purpose === "soundtrack"
              ) ? /* @__PURE__ */ n(
                wo,
                {
                  startMs: ot,
                  endMs: Ye,
                  soundtrackDurationMs: $e.durationMs,
                  soundtrackUrl: $e.audioUrl,
                  disabled: se || Z,
                  openKey: o,
                  onToggle: p,
                  onChange: Zr
                }
              ) : null
            ] }) : void 0,
            onConnectedMediaEdgeRemove: Ge,
            disabled: se || !m,
            submitDisabled: !!lt,
            submitDisabledReason: lt,
            onChange: Gr,
            onParamChange: Xr,
            onParamBindingConnectionRemove: Kr,
            onStoryboardLyricsConnectionRemove: Yr,
            onMultiImageModeChange: Qr,
            onSourceChange: ut ? (o) => {
              rn(o);
            } : void 0,
            onLocalUpload: Ht,
            onSubmit: Jt
          }
        )
      ]
    }
  ) : /* @__PURE__ */ S(
    "div",
    {
      className: "ws-node-bottom-settings is-composer nodrag nowheel",
      onClick: (o) => o.stopPropagation(),
      style: Cr,
      children: [
        /* @__PURE__ */ n(
          Qt,
          {
            message: t,
            onDismiss: () => s("")
          }
        ),
        /* @__PURE__ */ n(
          dr,
          {
            value: te,
            referenceContent: I,
            placeholder: "向智能体发送任务指令...",
            running: Z,
            params: Po,
            paramValues: F,
            assetLibrary: D,
            assetReference: {
              teamID: Number(Ee?.project.team_id || 0),
              projectID: a,
              assetCateID: he
            },
            connectedMediaReferences: x,
            onConnectedMediaEdgeRemove: Ge,
            onChange: en,
            onParamChange: tn,
            onLocalUpload: Ht,
            onSubmit: Jt
          }
        )
      ]
    }
  );
}
export {
  Ko as CanvasNodeSettings
};
