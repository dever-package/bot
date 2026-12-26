import { a as i, j as t, F as de } from "./space-storyboard-material-BTkf6E2U.js";
import { s as Nr } from "./space-story-setting-reference-D-Py9H03.js";
import { u as Z, a as C, b as R, d as I, g as Rr } from "./react-Dn6t2o0C.js";
import { L as Or, B as Cr, r as Ze, ag as Er, n as We } from "./vendor-icons-P0BZxc8N.js";
import { L as Tr, N as Ae, O as ue, A as Mr, P as Le, Q as Pe, R as le, z as Ye, p as kr, T as Ir, B as W, U as Dr, V as Ue, W as Br, S as $r, y as je, X as xr, Y as Ar, G as ze, Z as Lr, _ as ce, $ as Pr, n as Yr, r as Ur, a0 as qe } from "./asset-preview-j73Kpvzx.js";
import { b as jr } from "./writing-reference-CZfBb-Do.js";
import { u as Ke, C as zr } from "./space-reference-editor-FGJP0d4H.js";
import { a as qr, S as Fr } from "./space-storyboard-material-dialog-DZlLf3ZF.js";
import { c as Jr, S as Vr } from "./space-storyboard-shot-request-B3Lj1fXL.js";
const Xr = ["自然口语", "平稳阅读", "知识讲解", "专业主持", "情绪参考", "自定义"];
function Fe({ title: a, value: u = {}, inherited: s = "继承上级", onChange: o }) {
  function l(p) {
    const m = { ...u, ...p };
    m.style || delete m.style, m.instructions || delete m.instructions, m.rate || delete m.rate, o(Object.keys(m).length ? m : void 0);
  }
  return /* @__PURE__ */ i("details", { className: "nodrag nopan ws-storyboard-setting-wide ws-speech-options", children: [
    /* @__PURE__ */ i("summary", { children: [
      a,
      " · ",
      u.style || s,
      u.rate ? " · " + u.rate + " 倍" : ""
    ] }),
    /* @__PURE__ */ i("label", { children: [
      "说话方式",
      /* @__PURE__ */ i("select", { value: u.style || "", onChange: (p) => l({ style: p.target.value }), children: [
        /* @__PURE__ */ t("option", { value: "", children: s }),
        Xr.map((p) => /* @__PURE__ */ t("option", { children: p }, p))
      ] })
    ] }),
    /* @__PURE__ */ i("label", { children: [
      "语速",
      /* @__PURE__ */ i("select", { value: u.rate ?? "", onChange: (p) => l({ rate: Number(p.target.value) }), children: [
        /* @__PURE__ */ t("option", { value: "", children: s === "继承上级" ? s : "原速" }),
        Array.from({ length: 31 }, (p, m) => (10 + m) / 20).map((p) => /* @__PURE__ */ i("option", { value: p, children: [
          p,
          " 倍"
        ] }, p))
      ] })
    ] }),
    /* @__PURE__ */ i("label", { children: [
      "表达要求",
      /* @__PURE__ */ t(
        "input",
        {
          value: u.instructions || "",
          placeholder: u.style === "自定义" ? "请填写具体表达要求" : "选填，例如句尾轻一点",
          onChange: (p) => l({ instructions: p.target.value })
        }
      )
    ] })
  ] });
}
function Je({
  storyboard: a,
  editable: u,
  onChange: s
}) {
  const o = a.screenplay;
  return o ? /* @__PURE__ */ i("section", { className: "ws-screenplay", children: [
    /* @__PURE__ */ t("p", { children: "系统按本章正文自动拆分场景，再生成镜头；这里可以对照原文查看剧本。" }),
    o.parts.map((l, p) => /* @__PURE__ */ i("article", { children: [
      /* @__PURE__ */ i("strong", { children: [
        p + 1,
        ". ",
        l.title
      ] }),
      /* @__PURE__ */ i("small", { children: [
        "原文第 ",
        l.source_start,
        "—",
        l.source_end,
        " 段 ·",
        " ",
        l.connection === "reset" ? "换场" : l.connection === "match" ? "同场换机位" : "动作接续"
      ] }),
      u ? /* @__PURE__ */ t(
        "textarea",
        {
          className: "nodrag nopan nowheel",
          "aria-label": l.title,
          value: l.description,
          onChange: (m) => s?.({
            ...a,
            screenplay: {
              ...o,
              parts: o.parts.map(
                (M, D) => D === p ? { ...M, description: m.target.value } : M
              )
            }
          })
        }
      ) : /* @__PURE__ */ t("p", { children: l.description }),
      /* @__PURE__ */ i("details", { children: [
        /* @__PURE__ */ t("summary", { children: "对照原文" }),
        /* @__PURE__ */ t("p", { children: o.source_passages.slice(l.source_start - 1, l.source_end).map((m) => m.text).join("") })
      ] })
    ] }, p))
  ] }) : null;
}
function Qr({
  storyboard: a,
  referenceItems: u,
  workType: s,
  purposeSpecs: o,
  editable: l,
  disabled: p,
  onChange: m
}) {
  const M = Ke(u);
  if (a.references.length === 0)
    return null;
  const D = (h, U, k = !1) => {
    let y = k ? er(a, h) : a;
    if (y = {
      ...y,
      references: y.references.map(
        (N) => N.key === h ? { ...N, ...U } : N
      )
    }, k) {
      const N = y.references.find((V) => V.key === h), b = N ? Ve(y, N, o) : [];
      b.length === 1 && (y = Xe(y, h, b[0].value));
    }
    m(y);
  };
  return /* @__PURE__ */ i("section", { className: "ws-storyboard-references", "aria-label": "参考素材", children: [
    /* @__PURE__ */ i("header", { children: [
      /* @__PURE__ */ t(Or, { size: 14 }),
      /* @__PURE__ */ t("strong", { children: "参考素材" }),
      /* @__PURE__ */ i("span", { children: [
        a.references.length,
        " 项"
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "ws-storyboard-reference-list", children: a.references.map((h) => {
      const U = Ve(
        a,
        h,
        o
      ), k = Hr(a, h.key), y = Tr(
        h.kind,
        s,
        o
      ), N = y.some(
        (b) => b.value === h.purpose
      );
      return /* @__PURE__ */ i(
        "div",
        {
          className: `ws-storyboard-reference-row ${N ? "" : "is-invalid"}`,
          children: [
            /* @__PURE__ */ t(
              zr,
              {
                className: "ws-storyboard-reference-asset",
                value: `@${h.label}`,
                content: Gr(h),
                adapter: M
              }
            ),
            l ? /* @__PURE__ */ i(de, { children: [
              /* @__PURE__ */ i(
                "select",
                {
                  className: "nodrag nopan",
                  value: h.purpose,
                  disabled: p,
                  "aria-label": `${h.label}的参考用途`,
                  onChange: (b) => D(
                    h.key,
                    {
                      purpose: b.target.value
                    },
                    !0
                  ),
                  children: [
                    N ? null : /* @__PURE__ */ i("option", { value: h.purpose, children: [
                      Ae(
                        h.purpose,
                        o
                      ),
                      "（当前类型不支持）"
                    ] }),
                    y.map((b) => /* @__PURE__ */ t("option", { value: b.value, children: b.label }, b.value))
                  ]
                }
              ),
              Qe(
                h.purpose,
                o
              ) ? /* @__PURE__ */ i(
                "select",
                {
                  className: "nodrag nopan",
                  value: k,
                  disabled: p,
                  "aria-label": `${h.label}的关联目标`,
                  onChange: (b) => m(
                    Xe(
                      a,
                      h.key,
                      b.target.value
                    )
                  ),
                  children: [
                    /* @__PURE__ */ t("option", { value: "", children: "选择关联目标" }),
                    U.map((b) => /* @__PURE__ */ t("option", { value: b.value, children: b.label }, b.value))
                  ]
                }
              ) : /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-global", children: Ge(
                h.purpose,
                o
              ) })
            ] }) : /* @__PURE__ */ i(de, { children: [
              /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-purpose", children: Ae(
                h.purpose,
                o
              ) }),
              /* @__PURE__ */ t("span", { className: "ws-storyboard-reference-target", children: Zr(a, k) || (Qe(
                h.purpose,
                o
              ) ? "未关联" : Ge(
                h.purpose,
                o
              )) })
            ] })
          ]
        },
        h.key
      );
    }) })
  ] });
}
function Gr(a) {
  return {
    version: 1,
    parts: [
      {
        type: "reference",
        ref_type: "asset",
        ref_id: a.asset_id,
        label: a.label,
        purpose: a.purpose,
        ref_trigger: "@",
        ref_version_id: a.version_id
      }
    ]
  };
}
function Ve(a, u, s) {
  const o = ue(
    u.purpose,
    s
  );
  return o?.scope === "material" ? a.materials.filter((l) => l.type === o.material_type).map((l) => ({
    value: `material:${l.id}`,
    label: l.name
  })) : o?.scope === "shot" ? a.shots.map((l, p) => ({
    value: `shot:${l.id}`,
    label: `镜头 ${l.order || p + 1}`
  })) : [];
}
function Hr(a, u) {
  const s = a.materials.find(
    (l) => l.reference_keys.includes(u)
  );
  if (s)
    return `material:${s.id}`;
  const o = a.shots.find(
    (l) => l.reference_keys.includes(u)
  );
  return o ? `shot:${o.id}` : "";
}
function Zr(a, u) {
  const [s, o] = u.split(":", 2);
  if (s === "material")
    return a.materials.find((l) => l.id === o)?.name || "";
  if (s === "shot") {
    const l = a.shots.findIndex((p) => p.id === o);
    return l >= 0 ? `镜头 ${a.shots[l].order || l + 1}` : "";
  }
  return "";
}
function Xe(a, u, s) {
  const o = er(a, u);
  if (!s)
    return o;
  const [l, p] = s.split(":", 2);
  return l === "material" ? {
    ...o,
    materials: o.materials.map(
      (m) => m.id === p ? {
        ...m,
        reference_keys: [...m.reference_keys, u]
      } : m
    )
  } : l === "shot" ? {
    ...o,
    shots: o.shots.map(
      (m) => m.id === p ? { ...m, reference_keys: [...m.reference_keys, u] } : m
    )
  } : o;
}
function er(a, u) {
  return {
    ...a,
    materials: a.materials.map((s) => ({
      ...s,
      reference_keys: s.reference_keys.filter(
        (o) => o !== u
      )
    })),
    shots: a.shots.map((s) => ({
      ...s,
      reference_keys: s.reference_keys.filter((o) => o !== u)
    }))
  };
}
function Qe(a, u) {
  const s = ue(a, u)?.scope;
  return s === "material" || s === "shot";
}
function Ge(a, u) {
  const s = ue(a, u);
  if (!s)
    return "用途无效";
  switch (s.scope) {
    case "composition":
      return "合成应用";
    case "context":
      return "上下文参考";
    default:
      return "全局应用";
  }
}
const Wr = [], Kr = [], et = [], rt = [];
function ft({
  storyboard: a,
  editable: u = !1,
  disabled: s = !1,
  onSave: o,
  onChange: l,
  onConfirm: p,
  onCreateRevision: m,
  onGenerateShot: M,
  onSaveShotEdit: D,
  loadVoiceOptions: h,
  promptVersion: U,
  productionGroups: k,
  workflowAction: y = "",
  saveStatus: N,
  showSaveStatus: b = !0,
  showMetrics: V = !0,
  referenceItems: pe = Wr,
  storyboardSourceNodeId: rr = "",
  canvasNodes: tr = Kr,
  canvasEdges: nr = [],
  workTypeSpecs: ar = et,
  purposeSpecs: sr = rt,
  focus: w,
  renderWorkspace: B
}) {
  const X = Z(
    () => JSON.stringify(a),
    [a]
  ), [or, he] = C(a), [me, j] = C("saved"), [K, T] = C(""), [ee, $] = C(null), [fe, ge] = C(""), [ir, re] = C(""), [te, ne] = C([]), [lr, cr] = C(
    "before"
  ), Q = R(null), ae = R(""), x = R([]), ve = R(/* @__PURE__ */ new Map()), A = R(/* @__PURE__ */ new Map()), se = R(a), G = R(!1), z = R(0), ye = R(X), E = R(null), be = R(Promise.resolve()), q = R(!0), L = !!l, n = L ? a : or, _e = ar.find(
    (e) => e.key === n.work_type
  )?.name, H = Mr(n), O = Nr(tr, nr, rr), we = u && !s && !H && !!(l || o), v = we && !y, Se = v && !L && !!o, dr = Ke(pe), oe = n.materials.find(
    (e) => e.id === K
  ), P = oe || ee, ur = P ? Le(n, P.id) : void 0, pr = Z(
    () => Pe(n.shots, te, (e) => e.id),
    [n.shots, te]
  ), Ne = Z(
    () => n.shots.some(
      (e) => e.speech.some(
        (r) => r.kind === "narration" && !!r.text.trim()
      )
    ),
    [n.shots]
  ), hr = Z(() => {
    const e = /* @__PURE__ */ new Set();
    for (const r of n.shots)
      for (const c of r.speech)
        c.kind === "dialogue" && c.text.trim() && c.character_id && e.add(c.character_id);
    return n.materials.filter(
      (r) => r.type === "character" && e.has(r.id)
    );
  }, [n.materials, n.shots]), [S, Re] = C(null), [Oe, Ce] = C(""), [Ee, Te] = C(""), Me = !!h && (le(n.production_plan.voice_mode) || Ne || !!n.narrator_voice);
  I(() => {
    if (!Me || !h || S !== null) return;
    let e = !0;
    return h().then((r) => {
      e && (Re(r), Te(""));
    }).catch((r) => {
      e && (Re([]), Te(r instanceof Error ? r.message : "读取音色失败"));
    }), () => {
      e = !1;
    };
  }, [h, Me, S]), I(() => (q.current = !0, () => {
    q.current = !1, E.current && window.clearTimeout(E.current);
  }), []), I(
    () => () => {
      for (const e of A.current.values())
        e.cancel();
      A.current.clear();
    },
    []
  ), Rr(() => {
    const e = ve.current, r = Q.current;
    if (!r || e.size === 0)
      return;
    const c = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    r.querySelectorAll(
      ".ws-storyboard-shot-row[data-sequence-item-id]"
    ).forEach((d) => {
      if (d.dataset.dragging === "true")
        return;
      const f = d.dataset.sequenceItemId || "", g = e.get(f);
      if (!g || c)
        return;
      const ie = d.getBoundingClientRect(), F = g.left - ie.left, Y = g.top - ie.top;
      if (Math.abs(F) < 1 && Math.abs(Y) < 1)
        return;
      A.current.get(f)?.cancel();
      const J = d.animate(
        [
          { transform: `translate3d(${F}px, ${Y}px, 0)` },
          { transform: "translate3d(0, 0, 0)" }
        ],
        {
          duration: 190,
          easing: "cubic-bezier(0.2, 0.75, 0.25, 1)"
        }
      );
      A.current.set(f, J), J.onfinish = () => {
        A.current.get(f) === J && A.current.delete(f);
      };
    }), e.clear();
  }, [te]), I(() => {
    ye.current !== X && (ye.current = X, !G.current && (se.current = a, he(a), j("saved")));
  }, [X, a]), I(() => {
    K && !oe && T("");
  }, [oe, K]), I(() => {
    if (!w)
      return;
    if (w.materialId && n.materials.some((r) => r.id === w.materialId)) {
      $(null), T(w.materialId);
      return;
    }
    if (w.addMaterial && w.materialType && v && !O) {
      T(""), $(Ye(n.materials, w.materialType));
      return;
    }
    if (w.section === "materials") return;
    const e = window.requestAnimationFrame(() => {
      const r = w.shotId ? '[data-sequence-item-id="' + CSS.escape(w.shotId) + '"]' : ".ws-storyboard-shot-list";
      Q.current?.querySelector(r)?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(e);
  }, [w?.addMaterial, w?.materialId, w?.materialType, w?.section, w?.shotId]), I(() => {
    if (!Se || !G.current || !o)
      return;
    E.current && window.clearTimeout(E.current);
    const e = n, r = z.current;
    return E.current = window.setTimeout(() => {
      E.current = null, be.current = be.current.catch(() => {
      }).then(async () => {
        q.current && r === z.current && j("saving");
        try {
          if (await o(e), !q.current || r !== z.current)
            return;
          G.current = !1, j("saved");
        } catch {
          if (!q.current || r !== z.current)
            return;
          j("error");
        }
      });
    }, 800), () => {
      E.current && (window.clearTimeout(E.current), E.current = null);
    };
  }, [Se, n, o]);
  const ke = (e, r) => tt(
    Yr(Ur(e, r)),
    dr.options
  ), _ = (e) => {
    if (!v)
      return;
    const r = L ? a : se.current, c = ke(r, e(r));
    if (se.current = c, L) {
      l?.(c);
      return;
    }
    G.current = !0, z.current += 1, he(c), j("typing");
  }, Ie = () => {
    const e = Q.current;
    if (!e)
      return;
    const r = /* @__PURE__ */ new Map();
    e.querySelectorAll(
      ".ws-storyboard-shot-row[data-sequence-item-id]"
    ).forEach((c) => {
      const d = c.dataset.sequenceItemId || "";
      d && r.set(d, c.getBoundingClientRect());
    }), ve.current = r;
  }, mr = (e) => {
    const r = n.shots.map((c) => c.id);
    ae.current = e, x.current = r, ge(e), re(""), ne(r);
  }, fr = (e, r) => {
    const c = ae.current, d = x.current;
    if (!c || !e || c === e || !d.length || !d.includes(c) || !d.includes(e))
      return;
    const f = r.currentTarget.getBoundingClientRect(), F = ((r.currentTarget.parentElement?.clientWidth || 0) > f.width * 2 ? r.clientX < f.left + f.width / 2 : r.clientY < f.top + f.height / 2) ? "before" : "after", Y = Pr(
      d,
      c,
      e,
      F,
      (J) => J
    );
    re(e), cr(F), !ce(d, Y) && (Ie(), x.current = Y, ne(Y));
  }, De = () => {
    const e = x.current, r = n.shots.map((c) => c.id);
    e.length > 0 && !ce(e, r) && Ie(), ae.current = "", x.current = [], ge(""), re(""), ne([]);
  }, gr = () => {
    const e = x.current;
    e.length > 0 && _((r) => {
      const c = Pe(r.shots, e, (d) => d.id);
      return ce(
        r.shots.map((d) => d.id),
        c.map((d) => d.id)
      ) ? r : { ...r, shots: c };
    }), De();
  }, vr = (e) => {
    _((r) => {
      const c = r.materials.some((d) => d.id === e.id);
      return {
        ...r,
        materials: c ? r.materials.map(
          (d) => d.id === e.id ? e : d
        ) : [...r.materials, e]
      };
    }), T(""), $(null);
  }, yr = (e) => {
    T(""), $(Ye(n.materials, e));
  }, br = (e) => {
    const r = Le(n, e);
    r.shotIds.length || r.speechIds.length || (_((c) => ({
      ...c,
      materials: c.materials.filter((d) => d.id !== e)
    })), T(""), $(null));
  }, _r = (e) => {
    _((r) => r.shots.length <= 1 ? r : {
      ...r,
      shots: r.shots.filter((c) => c.id !== e)
    });
  }, wr = (e) => {
    _((r) => {
      if (r.shots.length >= ze)
        return r;
      const c = at(r.shots, e), d = r.shots.findIndex((g) => g.id === e.id), f = [...r.shots];
      return f.splice(d + 1, 0, c), { ...r, shots: f };
    });
  };
  if (n.screenplay && !n.shots.length)
    return /* @__PURE__ */ i("section", { className: "ws-storyboard is-editable", "aria-label": "章节剧本", children: [
      /* @__PURE__ */ i("header", { className: "ws-storyboard-toolbar", children: [
        /* @__PURE__ */ i("strong", { children: [
          n.title,
          " · 剧本"
        ] }),
        /* @__PURE__ */ t(
          He,
          {
            status: L ? N || "saved" : me
          }
        ),
        v && p && /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: "ws-storyboard-command is-primary",
            disabled: s || !!y,
            onClick: () => {
              p();
            },
            children: "继续生成分镜"
          }
        )
      ] }),
      /* @__PURE__ */ t(
        Je,
        {
          storyboard: n,
          editable: v && !s,
          onChange: (e) => _(() => e)
        }
      )
    ] });
  const Be = n.screenplay ? /* @__PURE__ */ i("details", { className: "ws-storyboard-chapter", children: [
    /* @__PURE__ */ t("summary", { children: "本章剧本" }),
    /* @__PURE__ */ t(Je, { storyboard: n, editable: !1 })
  ] }) : null, $e = /* @__PURE__ */ i("div", { className: "ws-storyboard-summary", "aria-label": "脚本基本信息", children: [
    /* @__PURE__ */ i("section", { className: "ws-storyboard-overview", children: [
      /* @__PURE__ */ i("header", { children: [
        /* @__PURE__ */ t(Cr, { size: 14 }),
        /* @__PURE__ */ t("strong", { children: "内容简介" }),
        /* @__PURE__ */ t("button", { type: "button", className: "nodrag", onClick: () => {
          const e = document.createElement("a");
          e.href = URL.createObjectURL(new Blob([JSON.stringify(n, null, 2)], { type: "application/json" })), e.download = "production.json", e.click(), URL.revokeObjectURL(e.href);
        }, children: "导出分镜" }),
        v && !s && !O && /* @__PURE__ */ i("label", { className: "nodrag ws-storyboard-import", children: [
          "导入分镜",
          /* @__PURE__ */ t("input", { type: "file", accept: "application/json,.json", hidden: !0, onChange: async (e) => {
            const r = e.target.files?.[0];
            if (e.target.value = "", !!r)
              try {
                const c = kr(JSON.parse(await r.text()));
                if (!c || c.work_type !== n.work_type)
                  throw new Error("请选择相同片型的完整分镜 JSON");
                if (JSON.stringify(c.references) !== JSON.stringify(n.references))
                  throw new Error("引用素材不同，请先在当前画布绑定对应素材");
                Ce(""), window.confirm("用“" + c.title + "”替换当前分镜草稿？") && _((d) => ({ ...c, workflow: d.workflow, references: d.references }));
              } catch (c) {
                Ce(c instanceof Error ? c.message : "导入失败");
              }
          } })
        ] }),
        _e ? /* @__PURE__ */ t("span", { className: "ws-storyboard-work-type", children: _e }) : null
      ] }),
      Oe && /* @__PURE__ */ t("p", { role: "alert", children: Oe }),
      /* @__PURE__ */ t("p", { children: Ir(n) })
    ] }),
    /* @__PURE__ */ i("div", { className: "ws-storyboard-creative-settings", children: [
      /* @__PURE__ */ t(
        Qr,
        {
          storyboard: n,
          referenceItems: pe,
          editable: v,
          disabled: s,
          workType: n.work_type,
          purposeSpecs: sr,
          onChange: (e) => _(() => e)
        }
      ),
      /* @__PURE__ */ i("section", { className: "ws-storyboard-basic-settings", children: [
        B && /* @__PURE__ */ t("h3", { className: "ws-storyboard-visual-settings-title", children: "画面设置" }),
        O && /* @__PURE__ */ t("p", { children: "画风、画幅及人物形象由画布上的“设定”统一管理；配音方式与当前分镜角色音色可按需单独覆盖。" }),
        /* @__PURE__ */ i("div", { className: "ws-storyboard-global-settings", children: [
          /* @__PURE__ */ i("label", { children: [
            /* @__PURE__ */ t("strong", { children: /* @__PURE__ */ t(W, { label: "写实影像包含真人、摄影和超写实；非写实影像包含动画、插画、漫画、卡通 3D、水墨等", children: /* @__PURE__ */ t("span", { children: "画面类型" }) }) }),
            v && !O ? /* @__PURE__ */ t(
              "select",
              {
                className: "nodrag nopan",
                value: n.visual_mode,
                disabled: s,
                onChange: (e) => _((r) => ({
                  ...r,
                  visual_mode: e.target.value
                })),
                children: Dr.map((e) => /* @__PURE__ */ t("option", { value: e, children: Ue[e] }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: Ue[n.visual_mode] })
          ] }),
          /* @__PURE__ */ i("label", { children: [
            /* @__PURE__ */ t("strong", { children: "画幅" }),
            v && !O ? /* @__PURE__ */ t(
              "select",
              {
                className: "nodrag nopan",
                value: n.aspect_ratio,
                disabled: s,
                onChange: (e) => _((r) => ({
                  ...r,
                  aspect_ratio: e.target.value
                })),
                children: Br.map((e) => /* @__PURE__ */ t("option", { value: e, children: e }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: n.aspect_ratio })
          ] }),
          /* @__PURE__ */ i("label", { children: [
            /* @__PURE__ */ t("strong", { children: /* @__PURE__ */ t(
              W,
              {
                label: n.work_type === "mv" ? "MV 分镜由主歌曲音轨承载，不单独配音" : O ? "默认继承共用设定，可按当前分镜单独覆盖。角色对白配音按角色整段生成母带并自动 ADR 对口型；全片旁白配音由单轨旁白配合静音演绎镜头。" : "角色对白配音按角色单次生成配音母带并自动 ADR 对口型；全片旁白配音适合独白/广告；视频原声直接由视频模型生成同期声。",
                children: /* @__PURE__ */ t("span", { children: "配音方式" })
              }
            ) }),
            v && n.work_type !== "mv" ? /* @__PURE__ */ t(
              "select",
              {
                className: "nodrag nopan",
                "aria-label": "配音方式",
                value: n.production_plan.voice_mode,
                disabled: s,
                onChange: (e) => {
                  const r = e.target.value, c = S && S.length > 0 ? new Set(S.map((f) => f.value)) : null, d = le(r);
                  _((f) => ({
                    ...f,
                    ...d && c && f.narrator_voice && !c.has(f.narrator_voice) ? { narrator_voice: "" } : {},
                    ...d && c ? {
                      materials: f.materials.map(
                        (g) => g.type === "character" && g.voice && !c.has(g.voice) ? { ...g, voice: "" } : g
                      )
                    } : {},
                    production_plan: {
                      ...f.production_plan,
                      voice_mode: r
                    }
                  }));
                },
                children: $r.map((e) => /* @__PURE__ */ t("option", { value: e, children: je[e] }, e))
              }
            ) : /* @__PURE__ */ t("span", { children: je[n.production_plan.voice_mode] })
          ] }),
          v && !s && le(n.production_plan.voice_mode) && /* @__PURE__ */ t(
            Fe,
            {
              title: "全片表达",
              value: n.speech_settings,
              inherited: n.work_type === "reading" ? "默认平稳阅读" : n.work_type === "drama" || n.work_type === "short" ? "默认情绪参考" : "默认自然口语",
              onChange: (e) => _((r) => ({ ...r, speech_settings: e }))
            }
          ),
          n.production_plan.voice_mode === "dialogue" ? hr.map((e) => {
            const r = S?.find(
              (d) => d.value === e.voice
            ), c = r ? r.group ? `${r.group} · ${r.name}` : r.name : e.voice || "未配置";
            return /* @__PURE__ */ i("div", { children: [
              /* @__PURE__ */ i("label", { children: [
                /* @__PURE__ */ t("strong", { children: O ? /* @__PURE__ */ t(W, { label: "默认继承共用设定角色音色；在此调整仅覆盖当前分镜，不影响其他章节", children: /* @__PURE__ */ i("span", { children: [
                  e.name,
                  " · 音色"
                ] }) }) : `${e.name} · 音色` }),
                v ? h ? S && S.length > 0 ? /* @__PURE__ */ i(
                  "select",
                  {
                    className: "nodrag nopan",
                    "aria-label": `${e.name}配音音色`,
                    value: e.voice,
                    disabled: s,
                    onChange: (d) => _((f) => ({
                      ...f,
                      materials: f.materials.map(
                        (g) => g.id === e.id ? { ...g, voice: d.target.value } : g
                      )
                    })),
                    children: [
                      /* @__PURE__ */ t("option", { value: "", children: "请选择音色" }),
                      e.voice && !r ? /* @__PURE__ */ i("option", { value: e.voice, children: [
                        "当前值（请改为配音音色）：",
                        e.voice
                      ] }) : null,
                      S.map((d) => /* @__PURE__ */ t("option", { value: d.value, children: d.group ? `${d.group} · ${d.name}` : d.name }, d.id || d.value))
                    ]
                  }
                ) : /* @__PURE__ */ t("select", { className: "nodrag nopan", value: e.voice, disabled: !0, children: /* @__PURE__ */ t("option", { value: e.voice, children: Ee ? "读取音色失败" : S ? e.voice || "无可用音色" : "正在读取音色…" }) }) : /* @__PURE__ */ t(
                  "input",
                  {
                    className: "nodrag nopan",
                    value: e.voice,
                    placeholder: "独立配音时必填",
                    disabled: s,
                    onChange: (d) => _((f) => ({
                      ...f,
                      materials: f.materials.map(
                        (g) => g.id === e.id ? { ...g, voice: d.target.value } : g
                      )
                    }))
                  }
                ) : /* @__PURE__ */ t("span", { children: c })
              ] }),
              v && !s && /* @__PURE__ */ t(
                Fe,
                {
                  title: "角色表达",
                  value: e.speech_settings,
                  onChange: (d) => _((f) => ({
                    ...f,
                    materials: f.materials.map((g) => g.id === e.id ? { ...g, speech_settings: d } : g)
                  }))
                }
              )
            ] }, e.id);
          }) : null,
          Ne || n.narrator_voice ? /* @__PURE__ */ i("label", { className: "ws-storyboard-setting-wide", children: [
            /* @__PURE__ */ t("strong", { children: "旁白音色" }),
            v ? h ? S && S.length > 0 ? /* @__PURE__ */ i(
              "select",
              {
                className: "nodrag nopan",
                "aria-label": "旁白音色",
                value: n.narrator_voice,
                disabled: s,
                onChange: (e) => _((r) => ({
                  ...r,
                  narrator_voice: e.target.value
                })),
                children: [
                  /* @__PURE__ */ t("option", { value: "", children: "暂不指定" }),
                  n.narrator_voice && !S.some((e) => e.value === n.narrator_voice) ? /* @__PURE__ */ i("option", { value: n.narrator_voice, children: [
                    "当前值：",
                    n.narrator_voice
                  ] }) : null,
                  S.map((e) => /* @__PURE__ */ t("option", { value: e.value, children: e.group ? `${e.group} · ${e.name}` : e.name }, e.id || e.value))
                ]
              }
            ) : /* @__PURE__ */ t("select", { className: "nodrag nopan", value: n.narrator_voice, disabled: !0, children: /* @__PURE__ */ t("option", { value: n.narrator_voice, children: Ee ? "读取音色失败" : S ? n.narrator_voice || "暂不指定" : "正在读取音色…" }) }) : /* @__PURE__ */ t(
              "input",
              {
                className: "nodrag nopan",
                value: n.narrator_voice,
                placeholder: "自动配音时必填",
                disabled: s,
                onChange: (e) => _((r) => ({
                  ...r,
                  narrator_voice: e.target.value
                }))
              }
            ) : /* @__PURE__ */ t("span", { children: S?.find((e) => e.value === n.narrator_voice)?.name || n.narrator_voice || "未配置" })
          ] }) : null,
          /* @__PURE__ */ i("div", { className: "ws-storyboard-style", children: [
            /* @__PURE__ */ t("strong", { children: "统一视觉风格" }),
            v && !O ? /* @__PURE__ */ t(
              "textarea",
              {
                className: "nodrag nopan nowheel",
                "aria-label": "统一视觉风格",
                rows: 3,
                value: n.style_prompt,
                placeholder: "可选，整部作品保持一致的画面风格",
                disabled: s,
                onChange: (e) => _(
                  (r) => Lr(
                    r,
                    e.target.value
                  )
                )
              }
            ) : /* @__PURE__ */ t(W, { label: n.style_prompt, children: /* @__PURE__ */ t("span", { children: n.style_prompt || "未设置统一视觉风格" }) })
          ] })
        ] })
      ] })
    ] })
  ] }), xe = /* @__PURE__ */ i(
    "section",
    {
      ref: Q,
      className: `ws-storyboard ${v ? "is-editable" : "is-readonly"}`,
      "aria-label": "分镜脚本",
      children: [
        /* @__PURE__ */ i("div", { className: "ws-storyboard-stages", "aria-label": "制作步骤", children: [
          /* @__PURE__ */ t("strong", { children: xr(n.work_type) ? "音频先行" : "表演先行" }),
          /* @__PURE__ */ t("ol", { children: ["剧本与音频", "首帧确认", "逐镜出片", "精剪包装"].map((e) => /* @__PURE__ */ t("li", { children: e }, e)) })
        ] }),
        /* @__PURE__ */ i("div", { className: "ws-storyboard-layout", children: [
          !B && $e,
          /* @__PURE__ */ i("div", { className: "ws-storyboard-main", children: [
            /* @__PURE__ */ t("header", { className: "ws-storyboard-toolbar", children: /* @__PURE__ */ i("div", { className: "ws-storyboard-toolbar-end", children: [
              B && /* @__PURE__ */ t("h2", { className: "ws-storyboard-list-title", children: "镜头列表" }),
              V || v && b ? /* @__PURE__ */ i("div", { className: "ws-storyboard-toolbar-meta", children: [
                V ? /* @__PURE__ */ i("span", { children: [
                  n.shots.length,
                  " 个镜头 ·",
                  " ",
                  Ar(n),
                  " 秒 · ",
                  n.aspect_ratio
                ] }) : null,
                v && b ? /* @__PURE__ */ t(
                  He,
                  {
                    status: L ? N || "saved" : me
                  }
                ) : null
              ] }) : null,
              H && m ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "ws-storyboard-command",
                  disabled: s || !!y,
                  onClick: () => {
                    m();
                  },
                  children: [
                    y === "revising" ? /* @__PURE__ */ t(Ze, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ t(Er, { size: 13 }),
                    y === "revising" ? "创建中" : "重新制作"
                  ]
                }
              ) : !H && v && p ? /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  className: "ws-storyboard-command is-primary",
                  onClick: () => {
                    p();
                  },
                  children: [
                    /* @__PURE__ */ t(We, { size: 13 }),
                    "确认脚本"
                  ]
                }
              ) : null
            ] }) }),
            !B && Be,
            /* @__PURE__ */ t(
              qr,
              {
                shots: pr,
                storyboard: n,
                groups: k,
                promptVersion: U,
                onSave: v ? async (e, r) => {
                  if (JSON.stringify(n) !== JSON.stringify(r))
                    throw new Error("分镜已有新改动，请重新打开此镜");
                  D ? await D(ke(n, e)) : _(() => e);
                } : void 0,
                onCreateRevision: H ? m : void 0,
                onGenerate: we && M && (!y || y === "generating_shot") ? (e, r) => M(n, e, r) : void 0,
                rowActions: v ? (e) => ({
                  dragging: fe === e.id,
                  dropPlacement: ir === e.id && fe !== e.id ? lr : void 0,
                  onDuplicate: n.shots.length < ze ? () => wr(e) : void 0,
                  onRemove: n.shots.length > 1 ? () => _r(e.id) : void 0,
                  onDragStart: () => mr(e.id),
                  onDragOver: (r) => fr(e.id, r),
                  onDrop: gr,
                  onDragEnd: De
                }) : void 0
              }
            )
          ] })
        ] })
      ]
    }
  ), Sr = {
    defaultType: w?.materialType,
    materials: O ? void 0 : n.materials,
    materialActions: v && !O ? {
      disabled: s,
      onEdit: (e) => T(e.id),
      onAdd: yr
    } : void 0
  };
  return /* @__PURE__ */ i(de, { children: [
    B ? B(xe, Sr, /* @__PURE__ */ i("div", { className: "ws-storyboard ws-storyboard-layout", children: [
      $e,
      Be
    ] })) : xe,
    P ? /* @__PURE__ */ t(
      Fr,
      {
        material: P,
        creating: !!ee,
        readonly: !v || !!O,
        usage: ur,
        loadVoiceOptions: h,
        existingNames: n.materials.filter((e) => e.id !== P.id).map((e) => e.name),
        onSave: vr,
        onRemove: br,
        onClose: () => {
          T(""), $(null);
        }
      },
      `${ee ? "create" : "edit"}:${P.id}`
    ) : null
  ] });
}
function tt(a, u) {
  return {
    ...a,
    shots: a.shots.map((s) => {
      const o = { ...s.reference_contents || {} };
      for (const l of Vr) {
        const p = jr(
          s[l] || "",
          o[l],
          u
        );
        p ? o[l] = p : delete o[l];
      }
      return { ...s, reference_contents: o };
    })
  };
}
function He({ status: a }) {
  return /* @__PURE__ */ i("span", { className: `ws-storyboard-save-state is-${a}`, children: [
    a === "saving" ? /* @__PURE__ */ t(Ze, { size: 12, className: "ws-spin" }) : a === "saved" ? /* @__PURE__ */ t(We, { size: 12 }) : null,
    a === "typing" ? "编辑中" : a === "saving" ? "保存中" : a === "error" ? "保存失败" : "已保存"
  ] });
}
function nt(a) {
  const u = new Set(a.map((l) => l.id));
  let s = a.length, o = qe(s);
  for (; u.has(o.id); )
    s += 1, o = qe(s);
  return o;
}
function at(a, u) {
  const s = nt(a);
  return {
    ...Jr(u),
    id: s.id,
    order: s.order,
    speech: u.speech.map((o, l) => ({
      ...o,
      id: `${s.id}-speech-${l + 1}`
    })),
    captions: u.captions.map((o, l) => ({
      ...o,
      id: `${s.id}-caption-${l + 1}`
    }))
  };
}
export {
  ft as StoryboardView
};
