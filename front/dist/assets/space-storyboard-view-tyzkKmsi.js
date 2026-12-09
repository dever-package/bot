import { a as c, j as t, F as ce } from "./preloadable-H-9FtQ2V.js";
import { s as _r } from "./space-story-setting-reference-CYxn45CS.js";
import { u as Z, a as E, b as N, d as I, l as Sr } from "./file-kind-X0KKJPkQ.js";
import { L as wr, B as Rr, r as He, ag as Nr, n as Qe } from "./vendor-icons-uzUOeKcu.js";
import { t as Or, u as $e, v as de, m as Er, w as xe, x as Ae, l as ke, y as Tr, z as Cr, A as Pe, B as Mr, S as Dr, k as Le, C as Ir, q as Ye, D as Br, n as $r, r as xr, E as qe } from "./asset-audio-preview-DPirSyDC.js";
import { o as ze, a as le, m as Ar } from "./space-content-view-CqszuPcW.js";
import { t as kr } from "./writing-reference-BwXaVOFH.js";
import { u as Ge, C as Pr } from "./space-reference-editor-C_tu41rC.js";
import { a as Lr, S as Yr } from "./space-storyboard-material-dialog-C3k0MyfG.js";
import { B as W } from "./asset-preview-Co2EogPp.js";
import { c as qr, S as zr } from "./space-storyboard-shot-request-DL7m-HQE.js";
function Fe({
  storyboard: n,
  editable: m,
  onChange: o
}) {
  const s = n.screenplay;
  return s ? /* @__PURE__ */ c("section", { className: "ws-screenplay", children: [
    /* @__PURE__ */ t("p", { children: "系统按本章正文自动拆分场景，再生成镜头；这里可以对照原文查看剧本。" }),
    s.parts.map((i, h) => /* @__PURE__ */ c("article", { children: [
      /* @__PURE__ */ c("strong", { children: [
        h + 1,
        ". ",
        i.title
      ] }),
      /* @__PURE__ */ c("small", { children: [
        "原文第 ",
        i.source_start,
        "—",
        i.source_end,
        " 段 ·",
        " ",
        i.connection === "reset" ? "换场" : i.connection === "match" ? "同场换机位" : "动作接续"
      ] }),
      m ? /* @__PURE__ */ t(
        "textarea",
        {
          className: "nodrag nopan nowheel",
          "aria-label": i.title,
          value: i.description,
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
      ) : /* @__PURE__ */ t("p", { children: i.description }),
      /* @__PURE__ */ c("details", { children: [
        /* @__PURE__ */ t("summary", { children: "对照原文" }),
        /* @__PURE__ */ t("p", { children: s.source_passages.slice(i.source_start - 1, i.source_end).map((v) => v.text).join("") })
      ] })
    ] }, h))
  ] }) : null;
}
function Fr({
  storyboard: n,
  referenceItems: m,
  workType: o,
  purposeSpecs: s,
  editable: i,
  disabled: h,
  onChange: v
}) {
  const M = Ge(m);
  if (n.references.length === 0)
    return null;
  const B = (u, q, D = !1) => {
    let y = D ? Ze(n, u) : n;
    if (y = {
      ...y,
      references: y.references.map(
        (R) => R.key === u ? { ...R, ...q } : R
      )
    }, D) {
      const R = y.references.find((J) => J.key === u), b = R ? Ue(y, R, s) : [];
      b.length === 1 && (y = Ve(y, u, b[0].value));
    }
    v(y);
  };
  return /* @__PURE__ */ c("section", { className: "ws-storyboard-references", "aria-label": "参考素材", children: [
    /* @__PURE__ */ c("header", { children: [
      /* @__PURE__ */ t(wr, { size: 14 }),
      /* @__PURE__ */ t("strong", { children: "参考素材" }),
      /* @__PURE__ */ c("span", { children: [
        n.references.length,
        " 项"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "ws-storyboard-reference-list", children: n.references.map((u) => {
      const q = Ue(
        n,
        u,
        s
      ), D = Vr(n, u.key), y = Or(
        u.kind,
        o,
        s
      ), R = y.some(
        (b) => b.value === u.purpose
      );
      return /* @__PURE__ */ c(
        "div",
        {
          className: `ws-storyboard-reference-row ${R ? "" : "is-invalid"}`,
          children: [
            /* @__PURE__ */ t(
              Pr,
              {
                className: "ws-storyboard-reference-asset",
                value: `@${u.label}`,
                content: Ur(u),
                adapter: M
              }
            ),
            i ? /* @__PURE__ */ c(ce, { children: [
              /* @__PURE__ */ c(
                "select",
                {
                  className: "nodrag nopan",
                  value: u.purpose,
                  disabled: h,
                  "aria-label": `${u.label}的参考用途`,
                  onChange: (b) => B(
                    u.key,
                    {
                      purpose: b.target.value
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
                    y.map((b) => /* @__PURE__ */ t("option", { value: b.value, children: b.label }, b.value))
                  ]
                }
              ),
              je(
                u.purpose,
                s
              ) ? /* @__PURE__ */ c(
                "select",
                {
                  className: "nodrag nopan",
                  value: D,
                  disabled: h,
                  "aria-label": `${u.label}的关联目标`,
                  onChange: (b) => v(
                    Ve(
                      n,
                      u.key,
                      b.target.value
                    )
                  ),
                  children: [
                    /* @__PURE__ */ t("option", { value: "", children: "选择关联目标" }),
                    q.map((b) => /* @__PURE__ */ t("option", { value: b.value, children: b.label }, b.value))
                  ]
                }
              ) : /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-global", children: Je(
                u.purpose,
                s
              ) })
            ] }) : /* @__PURE__ */ c(ce, { children: [
              /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-purpose", children: $e(
                u.purpose,
                s
              ) }),
              /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-target", children: jr(n, D) || (je(
                u.purpose,
                s
              ) ? "未关联" : Je(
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
function Ur(n) {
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
function Ue(n, m, o) {
  const s = de(
    m.purpose,
    o
  );
  return s?.scope === "material" ? n.materials.filter((i) => i.type === s.material_type).map((i) => ({
    value: `material:${i.id}`,
    label: i.name
  })) : s?.scope === "shot" ? n.shots.map((i, h) => ({
    value: `shot:${i.id}`,
    label: `镜头 ${i.order || h + 1}`
  })) : [];
}
function Vr(n, m) {
  const o = n.materials.find(
    (i) => i.reference_keys.includes(m)
  );
  if (o)
    return `material:${o.id}`;
  const s = n.shots.find(
    (i) => i.reference_keys.includes(m)
  );
  return s ? `shot:${s.id}` : "";
}
function jr(n, m) {
  const [o, s] = m.split(":", 2);
  if (o === "material")
    return n.materials.find((i) => i.id === s)?.name || "";
  if (o === "shot") {
    const i = n.shots.findIndex((h) => h.id === s);
    return i >= 0 ? `镜头 ${n.shots[i].order || i + 1}` : "";
  }
  return "";
}
function Ve(n, m, o) {
  const s = Ze(n, m);
  if (!o)
    return s;
  const [i, h] = o.split(":", 2);
  return i === "material" ? {
    ...s,
    materials: s.materials.map(
      (v) => v.id === h ? {
        ...v,
        reference_keys: [...v.reference_keys, m]
      } : v
    )
  } : i === "shot" ? {
    ...s,
    shots: s.shots.map(
      (v) => v.id === h ? { ...v, reference_keys: [...v.reference_keys, m] } : v
    )
  } : s;
}
function Ze(n, m) {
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
function je(n, m) {
  const o = de(n, m)?.scope;
  return o === "material" || o === "shot";
}
function Je(n, m) {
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
const Jr = [], Xr = [], Hr = [], Qr = [];
function ut({
  storyboard: n,
  editable: m = !1,
  disabled: o = !1,
  onSave: s,
  onChange: i,
  onConfirm: h,
  onCreateRevision: v,
  onGenerateShot: M,
  onSaveShotEdit: B,
  loadVoiceOptions: u,
  promptVersion: q,
  productionGroups: D,
  workflowAction: y = "",
  saveStatus: R,
  showSaveStatus: b = !0,
  showMetrics: J = !0,
  referenceItems: ue = Jr,
  storyboardSourceNodeId: We = "",
  canvasNodes: Ke = Xr,
  canvasEdges: er = [],
  workTypeSpecs: rr = Hr,
  purposeSpecs: tr = Qr,
  focus: _,
  renderWorkspace: $
}) {
  const X = Z(
    () => JSON.stringify(n),
    [n]
  ), [ar, me] = E(n), [pe, z] = E("saved"), [K, C] = E(""), [ee, x] = E(null), [he, ve] = E(""), [nr, re] = E(""), [te, ae] = E([]), [sr, or] = E(
    "before"
  ), H = N(null), ne = N(""), A = N([]), fe = N(/* @__PURE__ */ new Map()), k = N(/* @__PURE__ */ new Map()), se = N(n), Q = N(!1), F = N(0), ge = N(X), T = N(null), ye = N(Promise.resolve()), U = N(!0), P = !!i, a = P ? n : ar, be = rr.find(
    (e) => e.key === a.work_type
  )?.name, G = Er(a), O = _r(Ke, er, We), _e = m && !o && !G && !!(i || s), f = _e && !y, Se = f && !P && !!s, ir = Ge(ue), oe = a.materials.find(
    (e) => e.id === K
  ), L = oe || ee, lr = L ? xe(a, L.id) : void 0, cr = Z(
    () => ze(a.shots, te, (e) => e.id),
    [a.shots, te]
  ), we = Z(
    () => a.shots.some(
      (e) => e.speech.some(
        (r) => r.kind === "narration" && !!r.text.trim()
      )
    ),
    [a.shots]
  ), dr = Z(() => {
    const e = /* @__PURE__ */ new Set();
    for (const r of a.shots)
      for (const d of r.speech)
        d.kind === "dialogue" && d.text.trim() && d.character_id && e.add(d.character_id);
    return a.materials.filter(
      (r) => r.type === "character" && e.has(r.id)
    );
  }, [a.materials, a.shots]), [S, Re] = E(null), [Ne, Oe] = E(""), Ee = !!u && (Ae(a.production_plan.voice_mode) || we || !!a.narrator_voice);
  I(() => {
    if (!Ee || !u || S !== null) return;
    let e = !0;
    return u().then((r) => {
      e && (Re(r), Oe(""));
    }).catch((r) => {
      e && (Re([]), Oe(r instanceof Error ? r.message : "读取音色失败"));
    }), () => {
      e = !1;
    };
  }, [u, Ee, S]), I(() => (U.current = !0, () => {
    U.current = !1, T.current && window.clearTimeout(T.current);
  }), []), I(
    () => () => {
      for (const e of k.current.values())
        e.cancel();
      k.current.clear();
    },
    []
  ), Sr(() => {
    const e = fe.current, r = H.current;
    if (!r || e.size === 0)
      return;
    const d = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    r.querySelectorAll(
      ".ws-storyboard-shot-row[data-sequence-item-id]"
    ).forEach((l) => {
      if (l.dataset.dragging === "true")
        return;
      const p = l.dataset.sequenceItemId || "", g = e.get(p);
      if (!g || d)
        return;
      const ie = l.getBoundingClientRect(), V = g.left - ie.left, Y = g.top - ie.top;
      if (Math.abs(V) < 1 && Math.abs(Y) < 1)
        return;
      k.current.get(p)?.cancel();
      const j = l.animate(
        [
          { transform: `translate3d(${V}px, ${Y}px, 0)` },
          { transform: "translate3d(0, 0, 0)" }
        ],
        {
          duration: 190,
          easing: "cubic-bezier(0.2, 0.75, 0.25, 1)"
        }
      );
      k.current.set(p, j), j.onfinish = () => {
        k.current.get(p) === j && k.current.delete(p);
      };
    }), e.clear();
  }, [te]), I(() => {
    ge.current !== X && (ge.current = X, !Q.current && (se.current = n, me(n), z("saved")));
  }, [X, n]), I(() => {
    K && !oe && C("");
  }, [oe, K]), I(() => {
    if (!_)
      return;
    if (_.materialId && a.materials.some((r) => r.id === _.materialId)) {
      x(null), C(_.materialId);
      return;
    }
    if (_.addMaterial && _.materialType && f && !O) {
      C(""), x(ke(a.materials, _.materialType));
      return;
    }
    if (_.section === "materials") return;
    const e = window.requestAnimationFrame(() => {
      const r = _.shotId ? '[data-sequence-item-id="' + CSS.escape(_.shotId) + '"]' : ".ws-storyboard-shot-list";
      H.current?.querySelector(r)?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(e);
  }, [_?.addMaterial, _?.materialId, _?.materialType, _?.section, _?.shotId]), I(() => {
    if (!Se || !Q.current || !s)
      return;
    T.current && window.clearTimeout(T.current);
    const e = a, r = F.current;
    return T.current = window.setTimeout(() => {
      T.current = null, ye.current = ye.current.catch(() => {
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
      T.current && (window.clearTimeout(T.current), T.current = null);
    };
  }, [Se, a, s]);
  const Te = (e, r) => Gr(
    $r(xr(e, r)),
    ir.options
  ), w = (e) => {
    if (!f)
      return;
    const r = P ? n : se.current, d = Te(r, e(r));
    if (se.current = d, P) {
      i?.(d);
      return;
    }
    Q.current = !0, F.current += 1, me(d), z("typing");
  }, Ce = () => {
    const e = H.current;
    if (!e)
      return;
    const r = /* @__PURE__ */ new Map();
    e.querySelectorAll(
      ".ws-storyboard-shot-row[data-sequence-item-id]"
    ).forEach((d) => {
      const l = d.dataset.sequenceItemId || "";
      l && r.set(l, d.getBoundingClientRect());
    }), fe.current = r;
  }, ur = (e) => {
    const r = a.shots.map((d) => d.id);
    ne.current = e, A.current = r, ve(e), re(""), ae(r);
  }, mr = (e, r) => {
    const d = ne.current, l = A.current;
    if (!d || !e || d === e || !l.length || !l.includes(d) || !l.includes(e))
      return;
    const p = r.currentTarget.getBoundingClientRect(), V = ((r.currentTarget.parentElement?.clientWidth || 0) > p.width * 2 ? r.clientX < p.left + p.width / 2 : r.clientY < p.top + p.height / 2) ? "before" : "after", Y = Ar(
      l,
      d,
      e,
      V,
      (j) => j
    );
    re(e), or(V), !le(l, Y) && (Ce(), A.current = Y, ae(Y));
  }, Me = () => {
    const e = A.current, r = a.shots.map((d) => d.id);
    e.length > 0 && !le(e, r) && Ce(), ne.current = "", A.current = [], ve(""), re(""), ae([]);
  }, pr = () => {
    const e = A.current;
    e.length > 0 && w((r) => {
      const d = ze(r.shots, e, (l) => l.id);
      return le(
        r.shots.map((l) => l.id),
        d.map((l) => l.id)
      ) ? r : { ...r, shots: d };
    }), Me();
  }, hr = (e) => {
    w((r) => {
      const d = r.materials.some((l) => l.id === e.id);
      return {
        ...r,
        materials: d ? r.materials.map(
          (l) => l.id === e.id ? e : l
        ) : [...r.materials, e]
      };
    }), C(""), x(null);
  }, vr = (e) => {
    C(""), x(ke(a.materials, e));
  }, fr = (e) => {
    const r = xe(a, e);
    r.shotIds.length || r.speechIds.length || (w((d) => ({
      ...d,
      materials: d.materials.filter((l) => l.id !== e)
    })), C(""), x(null));
  }, gr = (e) => {
    w((r) => r.shots.length <= 1 ? r : {
      ...r,
      shots: r.shots.filter((d) => d.id !== e)
    });
  }, yr = (e) => {
    w((r) => {
      if (r.shots.length >= Ye)
        return r;
      const d = Wr(r.shots, e), l = r.shots.findIndex((g) => g.id === e.id), p = [...r.shots];
      return p.splice(l + 1, 0, d), { ...r, shots: p };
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
          Xe,
          {
            status: P ? R || "saved" : pe
          }
        ),
        f && h && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: "ws-storyboard-command is-primary",
            disabled: o || !!y,
            onClick: () => {
              h();
            },
            children: "继续生成分镜"
          }
        )
      ] }),
      /* @__PURE__ */ t(
        Fe,
        {
          storyboard: a,
          editable: f && !o,
          onChange: (e) => w(() => e)
        }
      )
    ] });
  const De = a.screenplay ? /* @__PURE__ */ c("details", { className: "ws-storyboard-chapter", children: [
    /* @__PURE__ */ t("summary", { children: "本章剧本" }),
    /* @__PURE__ */ t(Fe, { storyboard: a, editable: !1 })
  ] }) : null, Ie = /* @__PURE__ */ c("div", { className: "ws-storyboard-summary", "aria-label": "脚本基本信息", children: [
    /* @__PURE__ */ c("section", { className: "ws-storyboard-overview", children: [
      /* @__PURE__ */ c("header", { children: [
        /* @__PURE__ */ t(Rr, { size: 14 }),
        /* @__PURE__ */ t("strong", { children: "内容简介" }),
        be ? /* @__PURE__ */ t("span", { className: "ws-storyboard-work-type", children: be }) : null
      ] }),
      /* @__PURE__ */ t("p", { children: Tr(a) })
    ] }),
    /* @__PURE__ */ c("div", { className: "ws-storyboard-creative-settings", children: [
      /* @__PURE__ */ t(
        Fr,
        {
          storyboard: a,
          referenceItems: ue,
          editable: f,
          disabled: o,
          workType: a.work_type,
          purposeSpecs: tr,
          onChange: (e) => w(() => e)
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
                onChange: (e) => w((r) => ({
                  ...r,
                  visual_mode: e.target.value
                })),
                children: Cr.map((e) => /* @__PURE__ */ t("option", { value: e, children: Pe[e] }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: Pe[a.visual_mode] })
          ] }),
          /* @__PURE__ */ c("label", { children: [
            /* @__PURE__ */ t("strong", { children: "画幅" }),
            f && !O ? /* @__PURE__ */ t(
              "select",
              {
                className: "nodrag nopan",
                value: a.aspect_ratio,
                disabled: o,
                onChange: (e) => w((r) => ({
                  ...r,
                  aspect_ratio: e.target.value
                })),
                children: Mr.map((e) => /* @__PURE__ */ t("option", { value: e, children: e }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: a.aspect_ratio })
          ] }),
          /* @__PURE__ */ c("label", { children: [
            /* @__PURE__ */ t("strong", { children: /* @__PURE__ */ t(
              W,
              {
                label: a.work_type === "mv" ? "MV 分镜由主歌曲音轨承载，不单独配音" : O ? "默认继承共用设定，可按当前分镜单独覆盖。角色对白配音按角色整段生成母带并自动 ADR 对口型；全片旁白配音由单轨旁白配合静音演绎镜头。" : "角色对白配音按角色单次生成配音母带并自动 ADR 对口型；全片旁白配音适合独白/广告；视频原声直接由视频模型生成同期声。",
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
                  const r = e.target.value, d = S && S.length > 0 ? new Set(S.map((p) => p.value)) : null, l = Ae(r);
                  w((p) => ({
                    ...p,
                    ...l && d && p.narrator_voice && !d.has(p.narrator_voice) ? { narrator_voice: "" } : {},
                    ...l && d ? {
                      materials: p.materials.map(
                        (g) => g.type === "character" && g.voice && !d.has(g.voice) ? { ...g, voice: "" } : g
                      )
                    } : {},
                    production_plan: {
                      ...p.production_plan,
                      voice_mode: r
                    }
                  }));
                },
                children: Dr.map((e) => /* @__PURE__ */ t("option", { value: e, children: Le[e] }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: Le[a.production_plan.voice_mode] })
          ] }),
          a.production_plan.voice_mode === "dialogue" ? dr.map((e) => {
            const r = S?.find(
              (l) => l.value === e.voice
            ), d = r ? r.group ? `${r.group} · ${r.name}` : r.name : e.voice || "未配置";
            return /* @__PURE__ */ c("label", { children: [
              /* @__PURE__ */ t("strong", { children: O ? /* @__PURE__ */ t(W, { label: "默认继承共用设定角色音色；在此调整仅覆盖当前分镜，不影响其他章节", children: /* @__PURE__ */ c("span", { children: [
                e.name,
                " · 音色"
              ] }) }) : `${e.name} · 音色` }),
              f ? u ? S && S.length > 0 ? /* @__PURE__ */ c(
                "select",
                {
                  className: "nodrag nopan",
                  "aria-label": `${e.name}配音音色`,
                  value: e.voice,
                  disabled: o,
                  onChange: (l) => w((p) => ({
                    ...p,
                    materials: p.materials.map(
                      (g) => g.id === e.id ? { ...g, voice: l.target.value } : g
                    )
                  })),
                  children: [
                    /* @__PURE__ */ t("option", { value: "", children: "请选择音色" }),
                    e.voice && !r ? /* @__PURE__ */ c("option", { value: e.voice, children: [
                      "当前值（请改为配音音色）：",
                      e.voice
                    ] }) : null,
                    S.map((l) => /* @__PURE__ */ t("option", { value: l.value, children: l.group ? `${l.group} · ${l.name}` : l.name }, l.id || l.value))
                  ]
                }
              ) : /* @__PURE__ */ t("select", { className: "nodrag nopan", value: e.voice, disabled: !0, children: /* @__PURE__ */ t("option", { value: e.voice, children: Ne ? "读取音色失败" : S ? e.voice || "无可用音色" : "正在读取音色…" }) }) : /* @__PURE__ */ t(
                "input",
                {
                  className: "nodrag nopan",
                  value: e.voice,
                  placeholder: "独立配音时必填",
                  disabled: o,
                  onChange: (l) => w((p) => ({
                    ...p,
                    materials: p.materials.map(
                      (g) => g.id === e.id ? { ...g, voice: l.target.value } : g
                    )
                  }))
                }
              ) : /* @__PURE__ */ t("span", { children: d })
            ] }, e.id);
          }) : null,
          we || a.narrator_voice ? /* @__PURE__ */ c("label", { className: "ws-storyboard-setting-wide", children: [
            /* @__PURE__ */ t("strong", { children: "旁白音色" }),
            f ? u ? S && S.length > 0 ? /* @__PURE__ */ c(
              "select",
              {
                className: "nodrag nopan",
                "aria-label": "旁白音色",
                value: a.narrator_voice,
                disabled: o,
                onChange: (e) => w((r) => ({
                  ...r,
                  narrator_voice: e.target.value
                })),
                children: [
                  /* @__PURE__ */ t("option", { value: "", children: "暂不指定" }),
                  a.narrator_voice && !S.some((e) => e.value === a.narrator_voice) ? /* @__PURE__ */ c("option", { value: a.narrator_voice, children: [
                    "当前值：",
                    a.narrator_voice
                  ] }) : null,
                  S.map((e) => /* @__PURE__ */ t("option", { value: e.value, children: e.group ? `${e.group} · ${e.name}` : e.name }, e.id || e.value))
                ]
              }
            ) : /* @__PURE__ */ t("select", { className: "nodrag nopan", value: a.narrator_voice, disabled: !0, children: /* @__PURE__ */ t("option", { value: a.narrator_voice, children: Ne ? "读取音色失败" : S ? a.narrator_voice || "暂不指定" : "正在读取音色…" }) }) : /* @__PURE__ */ t(
              "input",
              {
                className: "nodrag nopan",
                value: a.narrator_voice,
                placeholder: "自动配音时必填",
                disabled: o,
                onChange: (e) => w((r) => ({
                  ...r,
                  narrator_voice: e.target.value
                }))
              }
            ) : /* @__PURE__ */ t("span", { children: S?.find((e) => e.value === a.narrator_voice)?.name || a.narrator_voice || "未配置" })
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
                onChange: (e) => w(
                  (r) => Br(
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
        !$ && Ie,
        /* @__PURE__ */ c("div", { className: "ws-storyboard-main", children: [
          /* @__PURE__ */ t("header", { className: "ws-storyboard-toolbar", children: /* @__PURE__ */ c("div", { className: "ws-storyboard-toolbar-end", children: [
            $ && /* @__PURE__ */ t("h2", { className: "ws-storyboard-list-title", children: "镜头列表" }),
            J || f && b ? /* @__PURE__ */ c("div", { className: "ws-storyboard-toolbar-meta", children: [
              J ? /* @__PURE__ */ c("span", { children: [
                a.shots.length,
                " 个镜头 ·",
                " ",
                Ir(a),
                " 秒 · ",
                a.aspect_ratio
              ] }) : null,
              f && b ? /* @__PURE__ */ t(
                Xe,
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
                disabled: o || !!y,
                onClick: () => {
                  v();
                },
                children: [
                  y === "revising" ? /* @__PURE__ */ t(He, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ t(Nr, { size: 13 }),
                  y === "revising" ? "创建中" : "重新制作"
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
                  /* @__PURE__ */ t(Qe, { size: 13 }),
                  "确认脚本"
                ]
              }
            ) : null
          ] }) }),
          !$ && De,
          /* @__PURE__ */ t(
            Lr,
            {
              shots: cr,
              storyboard: a,
              groups: D,
              promptVersion: q,
              onSave: f ? async (e, r) => {
                if (JSON.stringify(a) !== JSON.stringify(r))
                  throw new Error("分镜已有新改动，请重新打开此镜");
                B ? await B(Te(a, e)) : w(() => e);
              } : void 0,
              onCreateRevision: G ? v : void 0,
              onGenerate: _e && M && (!y || y === "generating_shot") ? (e, r) => M(a, e, r) : void 0,
              rowActions: f ? (e) => ({
                dragging: he === e.id,
                dropPlacement: nr === e.id && he !== e.id ? sr : void 0,
                onDuplicate: a.shots.length < Ye ? () => yr(e) : void 0,
                onRemove: a.shots.length > 1 ? () => gr(e.id) : void 0,
                onDragStart: () => ur(e.id),
                onDragOver: (r) => mr(e.id, r),
                onDrop: pr,
                onDragEnd: Me
              }) : void 0
            }
          )
        ] })
      ] })
    }
  ), br = {
    defaultType: _?.materialType,
    materials: O ? void 0 : a.materials,
    materialActions: f && !O ? {
      disabled: o,
      onEdit: (e) => C(e.id),
      onAdd: vr
    } : void 0
  };
  return /* @__PURE__ */ c(ce, { children: [
    $ ? $(Be, br, /* @__PURE__ */ c("div", { className: "ws-storyboard ws-storyboard-layout", children: [
      Ie,
      De
    ] })) : Be,
    L ? /* @__PURE__ */ t(
      Yr,
      {
        material: L,
        creating: !!ee,
        readonly: !f || !!O,
        usage: lr,
        loadVoiceOptions: u,
        existingNames: a.materials.filter((e) => e.id !== L.id).map((e) => e.name),
        onSave: hr,
        onRemove: fr,
        onClose: () => {
          C(""), x(null);
        }
      },
      `${ee ? "create" : "edit"}:${L.id}`
    ) : null
  ] });
}
function Gr(n, m) {
  return {
    ...n,
    shots: n.shots.map((o) => {
      const s = { ...o.reference_contents || {} };
      for (const i of zr) {
        const h = kr(
          o[i] || "",
          s[i],
          m
        );
        h ? s[i] = h : delete s[i];
      }
      return { ...o, reference_contents: s };
    })
  };
}
function Xe({ status: n }) {
  return /* @__PURE__ */ c("span", { className: `ws-storyboard-save-state is-${n}`, children: [
    n === "saving" ? /* @__PURE__ */ t(He, { size: 12, className: "ws-spin" }) : n === "saved" ? /* @__PURE__ */ t(Qe, { size: 12 }) : null,
    n === "typing" ? "编辑中" : n === "saving" ? "保存中" : n === "error" ? "保存失败" : "已保存"
  ] });
}
function Zr(n) {
  const m = new Set(n.map((i) => i.id));
  let o = n.length, s = qe(o);
  for (; m.has(s.id); )
    o += 1, s = qe(o);
  return s;
}
function Wr(n, m) {
  const o = Zr(n);
  return {
    ...qr(m),
    id: o.id,
    order: o.order,
    speech: m.speech.map((s, i) => ({
      ...s,
      id: `${o.id}-speech-${i + 1}`
    })),
    captions: m.captions.map((s, i) => ({
      ...s,
      id: `${o.id}-caption-${i + 1}`
    }))
  };
}
export {
  ut as StoryboardView
};
