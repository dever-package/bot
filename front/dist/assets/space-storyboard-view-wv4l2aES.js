import { a as c, j as t, F as ce } from "./preloadable-vhYNggjA.js";
import { s as br } from "./space-story-setting-reference-_jeehIHm.js";
import { u as Z, a as C, b as N, d as D, l as _r } from "./file-kind-X0KKJPkQ.js";
import { L as Sr, B as wr, r as Xe, ag as Rr, n as He } from "./vendor-icons-D8JzJ0rz.js";
import { t as Nr, u as $e, v as de, m as Or, w as xe, l as ke, x as Cr, y as Er, z as Ae, A as Tr, S as Mr, k as Pe, B as Ir, q as Le, C as Dr, n as Br, r as $r, D as Ye } from "./asset-audio-preview-eD63e1sE.js";
import { o as qe, a as le, m as xr } from "./space-content-view-QIkyjVNU.js";
import { t as kr } from "./writing-reference-BMKfVV_u.js";
import { u as Qe, C as Ar } from "./space-reference-editor-BlZKZMMG.js";
import { a as Pr, S as Lr } from "./space-storyboard-material-dialog-D-UpCm_S.js";
import { B as W } from "./asset-preview-BATfeyL7.js";
import { c as Yr, S as qr } from "./space-storyboard-shot-request-e7aluYx_.js";
function ze({
  storyboard: n,
  editable: m,
  onChange: o
}) {
  const s = n.screenplay;
  return s ? /* @__PURE__ */ c("section", { className: "ws-screenplay", children: [
    /* @__PURE__ */ t("p", { children: "系统按本章正文自动拆分场景，再生成镜头；这里可以对照原文查看剧本。" }),
    s.parts.map((l, h) => /* @__PURE__ */ c("article", { children: [
      /* @__PURE__ */ c("strong", { children: [
        h + 1,
        ". ",
        l.title
      ] }),
      /* @__PURE__ */ c("small", { children: [
        "原文第 ",
        l.source_start,
        "—",
        l.source_end,
        " 段 ·",
        " ",
        l.connection === "reset" ? "换场" : l.connection === "match" ? "同场换机位" : "动作接续"
      ] }),
      m ? /* @__PURE__ */ t(
        "textarea",
        {
          className: "nodrag nopan nowheel",
          "aria-label": l.title,
          value: l.description,
          onChange: (v) => o?.({
            ...n,
            screenplay: {
              ...s,
              parts: s.parts.map(
                (M, B) => B === h ? { ...M, description: v.target.value } : M
              )
            }
          })
        }
      ) : /* @__PURE__ */ t("p", { children: l.description }),
      /* @__PURE__ */ c("details", { children: [
        /* @__PURE__ */ t("summary", { children: "对照原文" }),
        /* @__PURE__ */ t("p", { children: s.source_passages.slice(l.source_start - 1, l.source_end).map((v) => v.text).join("") })
      ] })
    ] }, h))
  ] }) : null;
}
function zr({
  storyboard: n,
  referenceItems: m,
  workType: o,
  purposeSpecs: s,
  editable: l,
  disabled: h,
  onChange: v
}) {
  const M = Qe(m);
  if (n.references.length === 0)
    return null;
  const B = (u, q, I = !1) => {
    let g = I ? Ge(n, u) : n;
    if (g = {
      ...g,
      references: g.references.map(
        (R) => R.key === u ? { ...R, ...q } : R
      )
    }, I) {
      const R = g.references.find((J) => J.key === u), y = R ? Fe(g, R, s) : [];
      y.length === 1 && (g = Ue(g, u, y[0].value));
    }
    v(g);
  };
  return /* @__PURE__ */ c("section", { className: "ws-storyboard-references", "aria-label": "参考素材", children: [
    /* @__PURE__ */ c("header", { children: [
      /* @__PURE__ */ t(Sr, { size: 14 }),
      /* @__PURE__ */ t("strong", { children: "参考素材" }),
      /* @__PURE__ */ c("span", { children: [
        n.references.length,
        " 项"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "ws-storyboard-reference-list", children: n.references.map((u) => {
      const q = Fe(
        n,
        u,
        s
      ), I = Ur(n, u.key), g = Nr(
        u.kind,
        o,
        s
      ), R = g.some(
        (y) => y.value === u.purpose
      );
      return /* @__PURE__ */ c(
        "div",
        {
          className: `ws-storyboard-reference-row ${R ? "" : "is-invalid"}`,
          children: [
            /* @__PURE__ */ t(
              Ar,
              {
                className: "ws-storyboard-reference-asset",
                value: `@${u.label}`,
                content: Fr(u),
                adapter: M
              }
            ),
            l ? /* @__PURE__ */ c(ce, { children: [
              /* @__PURE__ */ c(
                "select",
                {
                  className: "nodrag nopan",
                  value: u.purpose,
                  disabled: h,
                  "aria-label": `${u.label}的参考用途`,
                  onChange: (y) => B(
                    u.key,
                    {
                      purpose: y.target.value
                    },
                    !0
                  ),
                  children: [
                    R ? null : /* @__PURE__ */ c("option", { value: u.purpose, children: [
                      $e(
                        u.purpose,
                        s
                      ),
                      "（当前类型不支持）"
                    ] }),
                    g.map((y) => /* @__PURE__ */ t("option", { value: y.value, children: y.label }, y.value))
                  ]
                }
              ),
              Ve(
                u.purpose,
                s
              ) ? /* @__PURE__ */ c(
                "select",
                {
                  className: "nodrag nopan",
                  value: I,
                  disabled: h,
                  "aria-label": `${u.label}的关联目标`,
                  onChange: (y) => v(
                    Ue(
                      n,
                      u.key,
                      y.target.value
                    )
                  ),
                  children: [
                    /* @__PURE__ */ t("option", { value: "", children: "选择关联目标" }),
                    q.map((y) => /* @__PURE__ */ t("option", { value: y.value, children: y.label }, y.value))
                  ]
                }
              ) : /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-global", children: je(
                u.purpose,
                s
              ) })
            ] }) : /* @__PURE__ */ c(ce, { children: [
              /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-purpose", children: $e(
                u.purpose,
                s
              ) }),
              /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-target", children: Vr(n, I) || (Ve(
                u.purpose,
                s
              ) ? "未关联" : je(
                u.purpose,
                s
              )) })
            ] })
          ]
        },
        u.key
      );
    }) })
  ] });
}
function Fr(n) {
  return {
    version: 1,
    parts: [
      {
        type: "reference",
        ref_type: "asset",
        ref_id: n.asset_id,
        label: n.label,
        purpose: n.purpose,
        ref_trigger: "@",
        ref_version_id: n.version_id
      }
    ]
  };
}
function Fe(n, m, o) {
  const s = de(
    m.purpose,
    o
  );
  return s?.scope === "material" ? n.materials.filter((l) => l.type === s.material_type).map((l) => ({
    value: `material:${l.id}`,
    label: l.name
  })) : s?.scope === "shot" ? n.shots.map((l, h) => ({
    value: `shot:${l.id}`,
    label: `镜头 ${l.order || h + 1}`
  })) : [];
}
function Ur(n, m) {
  const o = n.materials.find(
    (l) => l.reference_keys.includes(m)
  );
  if (o)
    return `material:${o.id}`;
  const s = n.shots.find(
    (l) => l.reference_keys.includes(m)
  );
  return s ? `shot:${s.id}` : "";
}
function Vr(n, m) {
  const [o, s] = m.split(":", 2);
  if (o === "material")
    return n.materials.find((l) => l.id === s)?.name || "";
  if (o === "shot") {
    const l = n.shots.findIndex((h) => h.id === s);
    return l >= 0 ? `镜头 ${n.shots[l].order || l + 1}` : "";
  }
  return "";
}
function Ue(n, m, o) {
  const s = Ge(n, m);
  if (!o)
    return s;
  const [l, h] = o.split(":", 2);
  return l === "material" ? {
    ...s,
    materials: s.materials.map(
      (v) => v.id === h ? {
        ...v,
        reference_keys: [...v.reference_keys, m]
      } : v
    )
  } : l === "shot" ? {
    ...s,
    shots: s.shots.map(
      (v) => v.id === h ? { ...v, reference_keys: [...v.reference_keys, m] } : v
    )
  } : s;
}
function Ge(n, m) {
  return {
    ...n,
    materials: n.materials.map((o) => ({
      ...o,
      reference_keys: o.reference_keys.filter(
        (s) => s !== m
      )
    })),
    shots: n.shots.map((o) => ({
      ...o,
      reference_keys: o.reference_keys.filter((s) => s !== m)
    }))
  };
}
function Ve(n, m) {
  const o = de(n, m)?.scope;
  return o === "material" || o === "shot";
}
function je(n, m) {
  const o = de(n, m);
  if (!o)
    return "用途无效";
  switch (o.scope) {
    case "composition":
      return "合成应用";
    case "context":
      return "上下文参考";
    default:
      return "全局应用";
  }
}
const jr = [], Jr = [], Xr = [], Hr = [];
function dt({
  storyboard: n,
  editable: m = !1,
  disabled: o = !1,
  onSave: s,
  onChange: l,
  onConfirm: h,
  onCreateRevision: v,
  onGenerateShot: M,
  onSaveShotEdit: B,
  loadVoiceOptions: u,
  promptVersion: q,
  productionGroups: I,
  workflowAction: g = "",
  saveStatus: R,
  showSaveStatus: y = !0,
  showMetrics: J = !0,
  referenceItems: ue = jr,
  storyboardSourceNodeId: Ze = "",
  canvasNodes: We = Jr,
  canvasEdges: Ke = [],
  workTypeSpecs: er = Xr,
  purposeSpecs: rr = Hr,
  focus: b,
  renderWorkspace: $
}) {
  const X = Z(
    () => JSON.stringify(n),
    [n]
  ), [tr, me] = C(n), [pe, z] = C("saved"), [K, T] = C(""), [ee, x] = C(null), [he, ve] = C(""), [ar, re] = C(""), [te, ae] = C([]), [nr, sr] = C(
    "before"
  ), H = N(null), ne = N(""), k = N([]), fe = N(/* @__PURE__ */ new Map()), A = N(/* @__PURE__ */ new Map()), se = N(n), Q = N(!1), F = N(0), ge = N(X), E = N(null), ye = N(Promise.resolve()), U = N(!0), P = !!l, a = P ? n : tr, be = er.find(
    (e) => e.key === a.work_type
  )?.name, G = Or(a), O = br(We, Ke, Ze), _e = m && !o && !G && !!(l || s), f = _e && !g, Se = f && !P && !!s, or = Qe(ue), oe = a.materials.find(
    (e) => e.id === K
  ), L = oe || ee, ir = L ? xe(a, L.id) : void 0, lr = Z(
    () => qe(a.shots, te, (e) => e.id),
    [a.shots, te]
  ), we = Z(
    () => a.shots.some(
      (e) => e.speech.some(
        (r) => r.kind === "narration" && !!r.text.trim()
      )
    ),
    [a.shots]
  ), cr = Z(() => {
    const e = /* @__PURE__ */ new Set();
    for (const r of a.shots)
      for (const d of r.speech)
        d.kind === "dialogue" && d.text.trim() && d.character_id && e.add(d.character_id);
    return a.materials.filter(
      (r) => r.type === "character" && e.has(r.id)
    );
  }, [a.materials, a.shots]), [_, Re] = C(null), [Ne, Oe] = C(""), Ce = !!u && (a.production_plan.voice_mode === "auto" || we || !!a.narrator_voice);
  D(() => {
    if (!Ce || !u || _ !== null) return;
    let e = !0;
    return u().then((r) => {
      e && (Re(r), Oe(""));
    }).catch((r) => {
      e && (Re([]), Oe(r instanceof Error ? r.message : "读取音色失败"));
    }), () => {
      e = !1;
    };
  }, [u, Ce, _]), D(() => (U.current = !0, () => {
    U.current = !1, E.current && window.clearTimeout(E.current);
  }), []), D(
    () => () => {
      for (const e of A.current.values())
        e.cancel();
      A.current.clear();
    },
    []
  ), _r(() => {
    const e = fe.current, r = H.current;
    if (!r || e.size === 0)
      return;
    const d = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    r.querySelectorAll(
      ".ws-storyboard-shot-row[data-sequence-item-id]"
    ).forEach((i) => {
      if (i.dataset.dragging === "true")
        return;
      const p = i.dataset.sequenceItemId || "", w = e.get(p);
      if (!w || d)
        return;
      const ie = i.getBoundingClientRect(), V = w.left - ie.left, Y = w.top - ie.top;
      if (Math.abs(V) < 1 && Math.abs(Y) < 1)
        return;
      A.current.get(p)?.cancel();
      const j = i.animate(
        [
          { transform: `translate3d(${V}px, ${Y}px, 0)` },
          { transform: "translate3d(0, 0, 0)" }
        ],
        {
          duration: 190,
          easing: "cubic-bezier(0.2, 0.75, 0.25, 1)"
        }
      );
      A.current.set(p, j), j.onfinish = () => {
        A.current.get(p) === j && A.current.delete(p);
      };
    }), e.clear();
  }, [te]), D(() => {
    ge.current !== X && (ge.current = X, !Q.current && (se.current = n, me(n), z("saved")));
  }, [X, n]), D(() => {
    K && !oe && T("");
  }, [oe, K]), D(() => {
    if (!b)
      return;
    if (b.materialId && a.materials.some((r) => r.id === b.materialId)) {
      x(null), T(b.materialId);
      return;
    }
    if (b.addMaterial && b.materialType && f && !O) {
      T(""), x(ke(a.materials, b.materialType));
      return;
    }
    if (b.section === "materials") return;
    const e = window.requestAnimationFrame(() => {
      const r = b.shotId ? '[data-sequence-item-id="' + CSS.escape(b.shotId) + '"]' : ".ws-storyboard-shot-list";
      H.current?.querySelector(r)?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(e);
  }, [b?.addMaterial, b?.materialId, b?.materialType, b?.section, b?.shotId]), D(() => {
    if (!Se || !Q.current || !s)
      return;
    E.current && window.clearTimeout(E.current);
    const e = a, r = F.current;
    return E.current = window.setTimeout(() => {
      E.current = null, ye.current = ye.current.catch(() => {
      }).then(async () => {
        U.current && r === F.current && z("saving");
        try {
          if (await s(e), !U.current || r !== F.current)
            return;
          Q.current = !1, z("saved");
        } catch {
          if (!U.current || r !== F.current)
            return;
          z("error");
        }
      });
    }, 800), () => {
      E.current && (window.clearTimeout(E.current), E.current = null);
    };
  }, [Se, a, s]);
  const Ee = (e, r) => Qr(
    Br($r(e, r)),
    or.options
  ), S = (e) => {
    if (!f)
      return;
    const r = P ? n : se.current, d = Ee(r, e(r));
    if (se.current = d, P) {
      l?.(d);
      return;
    }
    Q.current = !0, F.current += 1, me(d), z("typing");
  }, Te = () => {
    const e = H.current;
    if (!e)
      return;
    const r = /* @__PURE__ */ new Map();
    e.querySelectorAll(
      ".ws-storyboard-shot-row[data-sequence-item-id]"
    ).forEach((d) => {
      const i = d.dataset.sequenceItemId || "";
      i && r.set(i, d.getBoundingClientRect());
    }), fe.current = r;
  }, dr = (e) => {
    const r = a.shots.map((d) => d.id);
    ne.current = e, k.current = r, ve(e), re(""), ae(r);
  }, ur = (e, r) => {
    const d = ne.current, i = k.current;
    if (!d || !e || d === e || !i.length || !i.includes(d) || !i.includes(e))
      return;
    const p = r.currentTarget.getBoundingClientRect(), V = ((r.currentTarget.parentElement?.clientWidth || 0) > p.width * 2 ? r.clientX < p.left + p.width / 2 : r.clientY < p.top + p.height / 2) ? "before" : "after", Y = xr(
      i,
      d,
      e,
      V,
      (j) => j
    );
    re(e), sr(V), !le(i, Y) && (Te(), k.current = Y, ae(Y));
  }, Me = () => {
    const e = k.current, r = a.shots.map((d) => d.id);
    e.length > 0 && !le(e, r) && Te(), ne.current = "", k.current = [], ve(""), re(""), ae([]);
  }, mr = () => {
    const e = k.current;
    e.length > 0 && S((r) => {
      const d = qe(r.shots, e, (i) => i.id);
      return le(
        r.shots.map((i) => i.id),
        d.map((i) => i.id)
      ) ? r : { ...r, shots: d };
    }), Me();
  }, pr = (e) => {
    S((r) => {
      const d = r.materials.some((i) => i.id === e.id);
      return {
        ...r,
        materials: d ? r.materials.map(
          (i) => i.id === e.id ? e : i
        ) : [...r.materials, e]
      };
    }), T(""), x(null);
  }, hr = (e) => {
    T(""), x(ke(a.materials, e));
  }, vr = (e) => {
    const r = xe(a, e);
    r.shotIds.length || r.speechIds.length || (S((d) => ({
      ...d,
      materials: d.materials.filter((i) => i.id !== e)
    })), T(""), x(null));
  }, fr = (e) => {
    S((r) => r.shots.length <= 1 ? r : {
      ...r,
      shots: r.shots.filter((d) => d.id !== e)
    });
  }, gr = (e) => {
    S((r) => {
      if (r.shots.length >= Le)
        return r;
      const d = Zr(r.shots, e), i = r.shots.findIndex((w) => w.id === e.id), p = [...r.shots];
      return p.splice(i + 1, 0, d), { ...r, shots: p };
    });
  };
  if (a.screenplay && !a.shots.length)
    return /* @__PURE__ */ c("section", { className: "ws-storyboard is-editable", "aria-label": "章节剧本", children: [
      /* @__PURE__ */ c("header", { className: "ws-storyboard-toolbar", children: [
        /* @__PURE__ */ c("strong", { children: [
          a.title,
          " · 剧本"
        ] }),
        /* @__PURE__ */ t(
          Je,
          {
            status: P ? R || "saved" : pe
          }
        ),
        f && h && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: "ws-storyboard-command is-primary",
            disabled: o || !!g,
            onClick: () => {
              h();
            },
            children: "继续生成分镜"
          }
        )
      ] }),
      /* @__PURE__ */ t(
        ze,
        {
          storyboard: a,
          editable: f && !o,
          onChange: (e) => S(() => e)
        }
      )
    ] });
  const Ie = a.screenplay ? /* @__PURE__ */ c("details", { className: "ws-storyboard-chapter", children: [
    /* @__PURE__ */ t("summary", { children: "本章剧本" }),
    /* @__PURE__ */ t(ze, { storyboard: a, editable: !1 })
  ] }) : null, De = /* @__PURE__ */ c("div", { className: "ws-storyboard-summary", "aria-label": "脚本基本信息", children: [
    /* @__PURE__ */ c("section", { className: "ws-storyboard-overview", children: [
      /* @__PURE__ */ c("header", { children: [
        /* @__PURE__ */ t(wr, { size: 14 }),
        /* @__PURE__ */ t("strong", { children: "内容简介" }),
        be ? /* @__PURE__ */ t("span", { className: "ws-storyboard-work-type", children: be }) : null
      ] }),
      /* @__PURE__ */ t("p", { children: Cr(a) })
    ] }),
    /* @__PURE__ */ c("div", { className: "ws-storyboard-creative-settings", children: [
      /* @__PURE__ */ t(
        zr,
        {
          storyboard: a,
          referenceItems: ue,
          editable: f,
          disabled: o,
          workType: a.work_type,
          purposeSpecs: rr,
          onChange: (e) => S(() => e)
        }
      ),
      /* @__PURE__ */ c("section", { className: "ws-storyboard-basic-settings", children: [
        $ && /* @__PURE__ */ t("h3", { className: "ws-storyboard-visual-settings-title", children: "画面设置" }),
        O && /* @__PURE__ */ t("p", { children: "画风、画幅及人物形象由画布上的“设定”统一管理；配音方式与当前分镜角色音色可按需单独覆盖。" }),
        /* @__PURE__ */ c("div", { className: "ws-storyboard-global-settings", children: [
          /* @__PURE__ */ c("label", { children: [
            /* @__PURE__ */ t("strong", { children: /* @__PURE__ */ t(W, { label: "写实影像包含真人、摄影和超写实；非写实影像包含动画、插画、漫画、卡通 3D、水墨等", children: /* @__PURE__ */ t("span", { children: "画面类型" }) }) }),
            f && !O ? /* @__PURE__ */ t(
              "select",
              {
                className: "nodrag nopan",
                value: a.visual_mode,
                disabled: o,
                onChange: (e) => S((r) => ({
                  ...r,
                  visual_mode: e.target.value
                })),
                children: Er.map((e) => /* @__PURE__ */ t("option", { value: e, children: Ae[e] }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: Ae[a.visual_mode] })
          ] }),
          /* @__PURE__ */ c("label", { children: [
            /* @__PURE__ */ t("strong", { children: "画幅" }),
            f && !O ? /* @__PURE__ */ t(
              "select",
              {
                className: "nodrag nopan",
                value: a.aspect_ratio,
                disabled: o,
                onChange: (e) => S((r) => ({
                  ...r,
                  aspect_ratio: e.target.value
                })),
                children: Tr.map((e) => /* @__PURE__ */ t("option", { value: e, children: e }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: a.aspect_ratio })
          ] }),
          /* @__PURE__ */ c("label", { children: [
            /* @__PURE__ */ t("strong", { children: /* @__PURE__ */ t(
              W,
              {
                label: a.work_type === "mv" ? "MV 分镜由主歌曲音轨承载，不单独配音" : O ? "默认继承共用设定，可按当前分镜单独覆盖。独立配音会在保留视频环境底声的同时由语音能力单独生成对白。" : "视频原声直接由视频模型生成同期对白；独立配音仅保留视频背景与环境底声，由语音能力单独生成清晰对白。",
                children: /* @__PURE__ */ t("span", { children: "配音方式" })
              }
            ) }),
            f && a.work_type !== "mv" ? /* @__PURE__ */ t(
              "select",
              {
                className: "nodrag nopan",
                "aria-label": "配音方式",
                value: a.production_plan.voice_mode,
                disabled: o,
                onChange: (e) => {
                  const r = e.target.value, d = _ && _.length > 0 ? new Set(_.map((i) => i.value)) : null;
                  S((i) => ({
                    ...i,
                    ...r === "auto" && d && i.narrator_voice && !d.has(i.narrator_voice) ? { narrator_voice: "" } : {},
                    ...r === "auto" && d ? {
                      materials: i.materials.map(
                        (p) => p.type === "character" && p.voice && !d.has(p.voice) ? { ...p, voice: "" } : p
                      )
                    } : {},
                    production_plan: {
                      ...i.production_plan,
                      voice_mode: r
                    }
                  }));
                },
                children: Mr.map((e) => /* @__PURE__ */ t("option", { value: e, children: Pe[e] }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: Pe[a.production_plan.voice_mode] })
          ] }),
          a.production_plan.voice_mode === "auto" ? cr.map((e) => {
            const r = _?.find(
              (i) => i.value === e.voice
            ), d = r ? r.group ? `${r.group} · ${r.name}` : r.name : e.voice || "未配置";
            return /* @__PURE__ */ c("label", { children: [
              /* @__PURE__ */ t("strong", { children: O ? /* @__PURE__ */ t(W, { label: "默认继承共用设定角色音色；在此调整仅覆盖当前分镜，不影响其他章节", children: /* @__PURE__ */ c("span", { children: [
                e.name,
                " · 音色"
              ] }) }) : `${e.name} · 音色` }),
              f ? u ? _ && _.length > 0 ? /* @__PURE__ */ c(
                "select",
                {
                  className: "nodrag nopan",
                  "aria-label": `${e.name}配音音色`,
                  value: e.voice,
                  disabled: o,
                  onChange: (i) => S((p) => ({
                    ...p,
                    materials: p.materials.map(
                      (w) => w.id === e.id ? { ...w, voice: i.target.value } : w
                    )
                  })),
                  children: [
                    /* @__PURE__ */ t("option", { value: "", children: "请选择音色" }),
                    e.voice && !r ? /* @__PURE__ */ c("option", { value: e.voice, children: [
                      "当前值（请改为配音音色）：",
                      e.voice
                    ] }) : null,
                    _.map((i) => /* @__PURE__ */ t("option", { value: i.value, children: i.group ? `${i.group} · ${i.name}` : i.name }, i.id || i.value))
                  ]
                }
              ) : /* @__PURE__ */ t("select", { className: "nodrag nopan", value: e.voice, disabled: !0, children: /* @__PURE__ */ t("option", { value: e.voice, children: Ne ? "读取音色失败" : _ ? e.voice || "无可用音色" : "正在读取音色…" }) }) : /* @__PURE__ */ t(
                "input",
                {
                  className: "nodrag nopan",
                  value: e.voice,
                  placeholder: "独立配音时必填",
                  disabled: o,
                  onChange: (i) => S((p) => ({
                    ...p,
                    materials: p.materials.map(
                      (w) => w.id === e.id ? { ...w, voice: i.target.value } : w
                    )
                  }))
                }
              ) : /* @__PURE__ */ t("span", { children: d })
            ] }, e.id);
          }) : null,
          we || a.narrator_voice ? /* @__PURE__ */ c("label", { className: "ws-storyboard-setting-wide", children: [
            /* @__PURE__ */ t("strong", { children: "旁白音色" }),
            f ? u ? _ && _.length > 0 ? /* @__PURE__ */ c(
              "select",
              {
                className: "nodrag nopan",
                "aria-label": "旁白音色",
                value: a.narrator_voice,
                disabled: o,
                onChange: (e) => S((r) => ({
                  ...r,
                  narrator_voice: e.target.value
                })),
                children: [
                  /* @__PURE__ */ t("option", { value: "", children: "暂不指定" }),
                  a.narrator_voice && !_.some((e) => e.value === a.narrator_voice) ? /* @__PURE__ */ c("option", { value: a.narrator_voice, children: [
                    "当前值：",
                    a.narrator_voice
                  ] }) : null,
                  _.map((e) => /* @__PURE__ */ t("option", { value: e.value, children: e.group ? `${e.group} · ${e.name}` : e.name }, e.id || e.value))
                ]
              }
            ) : /* @__PURE__ */ t("select", { className: "nodrag nopan", value: a.narrator_voice, disabled: !0, children: /* @__PURE__ */ t("option", { value: a.narrator_voice, children: Ne ? "读取音色失败" : _ ? a.narrator_voice || "暂不指定" : "正在读取音色…" }) }) : /* @__PURE__ */ t(
              "input",
              {
                className: "nodrag nopan",
                value: a.narrator_voice,
                placeholder: "自动配音时必填",
                disabled: o,
                onChange: (e) => S((r) => ({
                  ...r,
                  narrator_voice: e.target.value
                }))
              }
            ) : /* @__PURE__ */ t("span", { children: _?.find((e) => e.value === a.narrator_voice)?.name || a.narrator_voice || "未配置" })
          ] }) : null,
          /* @__PURE__ */ c("div", { className: "ws-storyboard-style", children: [
            /* @__PURE__ */ t("strong", { children: "统一视觉风格" }),
            f && !O ? /* @__PURE__ */ t(
              "textarea",
              {
                className: "nodrag nopan nowheel",
                "aria-label": "统一视觉风格",
                rows: 3,
                value: a.style_prompt,
                placeholder: "可选，整部作品保持一致的画面风格",
                disabled: o,
                onChange: (e) => S(
                  (r) => Dr(
                    r,
                    e.target.value
                  )
                )
              }
            ) : /* @__PURE__ */ t(W, { label: a.style_prompt, children: /* @__PURE__ */ t("span", { children: a.style_prompt || "未设置统一视觉风格" }) })
          ] })
        ] })
      ] })
    ] })
  ] }), Be = /* @__PURE__ */ t(
    "section",
    {
      ref: H,
      className: `ws-storyboard ${f ? "is-editable" : "is-readonly"}`,
      "aria-label": "分镜脚本",
      children: /* @__PURE__ */ c("div", { className: "ws-storyboard-layout", children: [
        !$ && De,
        /* @__PURE__ */ c("div", { className: "ws-storyboard-main", children: [
          /* @__PURE__ */ t("header", { className: "ws-storyboard-toolbar", children: /* @__PURE__ */ c("div", { className: "ws-storyboard-toolbar-end", children: [
            $ && /* @__PURE__ */ t("h2", { className: "ws-storyboard-list-title", children: "镜头列表" }),
            J || f && y ? /* @__PURE__ */ c("div", { className: "ws-storyboard-toolbar-meta", children: [
              J ? /* @__PURE__ */ c("span", { children: [
                a.shots.length,
                " 个镜头 ·",
                " ",
                Ir(a),
                " 秒 · ",
                a.aspect_ratio
              ] }) : null,
              f && y ? /* @__PURE__ */ t(
                Je,
                {
                  status: P ? R || "saved" : pe
                }
              ) : null
            ] }) : null,
            G && v ? /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                className: "ws-storyboard-command",
                disabled: o || !!g,
                onClick: () => {
                  v();
                },
                children: [
                  g === "revising" ? /* @__PURE__ */ t(Xe, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ t(Rr, { size: 13 }),
                  g === "revising" ? "创建中" : "重新制作"
                ]
              }
            ) : !G && f && h ? /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                className: "ws-storyboard-command is-primary",
                onClick: () => {
                  h();
                },
                children: [
                  /* @__PURE__ */ t(He, { size: 13 }),
                  "确认脚本"
                ]
              }
            ) : null
          ] }) }),
          !$ && Ie,
          /* @__PURE__ */ t(
            Pr,
            {
              shots: lr,
              storyboard: a,
              groups: I,
              promptVersion: q,
              onSave: f ? async (e, r) => {
                if (JSON.stringify(a) !== JSON.stringify(r))
                  throw new Error("分镜已有新改动，请重新打开此镜");
                B ? await B(Ee(a, e)) : S(() => e);
              } : void 0,
              onCreateRevision: G ? v : void 0,
              onGenerate: _e && M && (!g || g === "generating_shot") ? (e, r) => M(a, e, r) : void 0,
              rowActions: f ? (e) => ({
                dragging: he === e.id,
                dropPlacement: ar === e.id && he !== e.id ? nr : void 0,
                onDuplicate: a.shots.length < Le ? () => gr(e) : void 0,
                onRemove: a.shots.length > 1 ? () => fr(e.id) : void 0,
                onDragStart: () => dr(e.id),
                onDragOver: (r) => ur(e.id, r),
                onDrop: mr,
                onDragEnd: Me
              }) : void 0
            }
          )
        ] })
      ] })
    }
  ), yr = {
    defaultType: b?.materialType,
    materials: O ? void 0 : a.materials,
    materialActions: f && !O ? {
      disabled: o,
      onEdit: (e) => T(e.id),
      onAdd: hr
    } : void 0
  };
  return /* @__PURE__ */ c(ce, { children: [
    $ ? $(Be, yr, /* @__PURE__ */ c("div", { className: "ws-storyboard ws-storyboard-layout", children: [
      De,
      Ie
    ] })) : Be,
    L ? /* @__PURE__ */ t(
      Lr,
      {
        material: L,
        creating: !!ee,
        readonly: !f || !!O,
        usage: ir,
        loadVoiceOptions: u,
        existingNames: a.materials.filter((e) => e.id !== L.id).map((e) => e.name),
        onSave: pr,
        onRemove: vr,
        onClose: () => {
          T(""), x(null);
        }
      },
      `${ee ? "create" : "edit"}:${L.id}`
    ) : null
  ] });
}
function Qr(n, m) {
  return {
    ...n,
    shots: n.shots.map((o) => {
      const s = { ...o.reference_contents || {} };
      for (const l of qr) {
        const h = kr(
          o[l] || "",
          s[l],
          m
        );
        h ? s[l] = h : delete s[l];
      }
      return { ...o, reference_contents: s };
    })
  };
}
function Je({ status: n }) {
  return /* @__PURE__ */ c("span", { className: `ws-storyboard-save-state is-${n}`, children: [
    n === "saving" ? /* @__PURE__ */ t(Xe, { size: 12, className: "ws-spin" }) : n === "saved" ? /* @__PURE__ */ t(He, { size: 12 }) : null,
    n === "typing" ? "编辑中" : n === "saving" ? "保存中" : n === "error" ? "保存失败" : "已保存"
  ] });
}
function Gr(n) {
  const m = new Set(n.map((l) => l.id));
  let o = n.length, s = Ye(o);
  for (; m.has(s.id); )
    o += 1, s = Ye(o);
  return s;
}
function Zr(n, m) {
  const o = Gr(n);
  return {
    ...Yr(m),
    id: o.id,
    order: o.order,
    speech: m.speech.map((s, l) => ({
      ...s,
      id: `${o.id}-speech-${l + 1}`
    })),
    captions: m.captions.map((s, l) => ({
      ...s,
      id: `${o.id}-caption-${l + 1}`
    }))
  };
}
export {
  dt as StoryboardView
};
