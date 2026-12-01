import { j as t, a as s, F as ke } from "./preloadable-Bb8h3OPm.js";
import { a as R, b as z, h as ee, d as Ne, u as Be, l as De } from "./file-kind-X0KKJPkQ.js";
import { D as Jt, ag as Qt, e as Xt, ah as Zt, P as Xe, G as en, q as Me, aH as tn, A as nn, t as Le, h as Nt, R as rn, r as sn, y as an, z as on, x as cn, az as ln } from "./vendor-icons-B1zF1_4n.js";
import { k as dn, j as Ct, w as mt, h as un } from "./asset-preview-CgWRZaeS.js";
import { N as gn, s as He, l as hn, o as fn } from "./node-detail-header-BWDSXdxV.js";
import { j as Ze, e as wt, o as Ye, F as St, G as Ce, H as Ie, I as Fe, J as pn, K as mn, L as Oe, M as wn, N as $t, O as je, P as Se, q as bn, Q as Ee, R as Ge, S as Et, g as yn, T as xt, U as Rt, V as Pt, W as Bt, X as At, Y as It, Z as vn, _ as _n, $ as kn, a0 as bt, a1 as Nn, a2 as Cn, a3 as Sn, a4 as Pe, a5 as $n, a6 as En, a7 as xn, a8 as Rn } from "./writing-reference-DQNhXaNA.js";
import { u as Tt } from "./text-content-save-actions-BczmN6OK.js";
import { u as Pn, b as xe, d as _e, e as Bn, f as An, g as Je, w as Wt, h as In, p as Tn, c as Wn, i as Mn } from "./writing-run-labels-DqVFjMBt.js";
import { A as Mt } from "./asset-text-content-editor-BsjaGZB5.js";
import { WritingDialog as Re, WritingConfirmDialog as Lt } from "./writing-dialog-DN7zrXpl.js";
import { m as Ln } from "./space-story-setting-reference-D-pV2yUh.js";
import "./interaction-B_rT_Dve.js";
import { j as Dn, g as On } from "./space-assistant-layout-B9KyeCM0.js";
import { m as zn } from "./space-content-view-D2FDRyiW.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./writing-editor-C2s5EMCR.css", import.meta.url).href]);
function qn({
  editor: e,
  titleStatus: r,
  versions: i,
  node: o,
  mutationDisabled: n,
  navigationDisabled: a,
  previewReadonly: b,
  onClose: c,
  onRuns: l,
  onSelectVersion: h
}) {
  const { snapshot: v, viewSnapshot: N, document: m, draft: f, conflicted: w } = e, y = Ze, C = m ? m.units : [], d = f.status === "saving", u = i.versions.find(
    (x) => x.id === N?.work_version_id
  ), [S, $] = R(!1), [g, _] = R(""), I = async () => {
    if (!(S || !b && !await f.flush())) {
      $(!0), _("");
      try {
        const x = b ? N : e.getSnapshot();
        if (!x) throw new Error("作品尚未载入");
        const E = [`# ${x.document.title}`];
        for (const [T, H] of x.document.units.entries()) {
          if (!H.has_body) continue;
          const Y = await Ye({ projectId: Number(o.asset?.project_id || 0), assetId: H.asset_id, versionId: H.version_id, reportError: !1 }), j = St(Y.content);
          if (!j || j.unit_id !== H.id) throw new Error("正文来源不匹配，导出已停止");
          E.push(`## 第 ${T + 1} 章 ${H.title}

${j.body}`);
        }
        const U = URL.createObjectURL(new Blob([E.join(`

`)], { type: "text/markdown;charset=utf-8" })), q = window.document.createElement("a");
        q.href = U, q.download = x.document.title.replace(/[\/:*?"<>|]/g, "_") + ".md", window.document.body.appendChild(q), q.click(), q.remove(), window.setTimeout(() => URL.revokeObjectURL(U), 0);
      } catch (x) {
        _(String(x?.message || x));
      } finally {
        $(!1);
      }
    }
  };
  return /* @__PURE__ */ t(
    gn,
    {
      node: m && o.titleMode === "auto" ? { ...o, title: m.title } : o,
      titleStatus: r,
      contentLabel: m ? C.length ? `${C.filter((x) => x.has_body).length}/${C.length} ${y.unit}正文` : wt(m) === "inspiration" ? "选择灵感" : wt(m) === "outline" ? "大纲" : "剧情规划" : y.title,
      updatedAt: Ct(
        N?.work_updated_at || u?.updated_at || u?.created_at || o.asset?.version?.updated_at
      ),
      status: f.status,
      readonly: b,
      onRetry: () => {
        !n && !d && !w && f.retry();
      },
      onClose: c,
      versionSelect: v && /* @__PURE__ */ t(
        dn,
        {
          options: i.versions.map((x) => ({
            id: x.id,
            version: x.version,
            updatedAt: String(
              (x.id === v.work_version_id ? v.work_updated_at : void 0) || x.updated_at || x.created_at || ""
            ),
            value: x
          })),
          currentVersionId: v.work_version_id,
          selectedVersionId: N?.work_version_id || v.work_version_id,
          total: i.total,
          hasMore: i.hasMore,
          loading: i.loading,
          loadingMore: i.loadingMore,
          error: i.error,
          disabled: a,
          onSelect: (x) => {
            h(x.id);
          },
          onLoadMore: i.onLoadMore,
          onRetry: i.onRetry
        }
      ),
      actions: m && /* @__PURE__ */ s(ke, { children: [
        /* @__PURE__ */ s("button", { type: "button", className: "wb-detail-command", disabled: a || S, title: g || "导出已保存的小说正文", onClick: () => {
          I();
        }, children: [
          /* @__PURE__ */ t(Jt, { size: 14 }),
          /* @__PURE__ */ t("span", { children: S ? "导出中" : "导出小说" })
        ] }),
        g && /* @__PURE__ */ t("span", { role: "alert", children: g }),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "wb-detail-command",
            "aria-label": "保存为新版本",
            disabled: n || d || w,
            onClick: () => {
              e.action("create_version");
            },
            children: [
              /* @__PURE__ */ t(Qt, { size: 14 }),
              /* @__PURE__ */ t("span", { children: "保存为新版本" })
            ]
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "wb-detail-command",
            "aria-label": f.status === "error" ? "重试保存" : "保存",
            disabled: n || d || w || !f.hasPendingChanges,
            onClick: () => {
              f.status === "error" ? f.retry() : f.flush();
            },
            children: [
              /* @__PURE__ */ t(Xt, { size: 14 }),
              /* @__PURE__ */ t("span", { children: f.status === "error" ? "重试保存" : "保存" })
            ]
          }
        ),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "wb-detail-command",
            "aria-label": "运行记录",
            disabled: a,
            onClick: async () => {
              await f.flush() && l();
            },
            children: [
              /* @__PURE__ */ t(Zt, { size: 14 }),
              /* @__PURE__ */ t("span", { children: "运行记录" })
            ]
          }
        )
      ] })
    }
  );
}
const yt = /* @__PURE__ */ new WeakMap();
function Qe(e) {
  if (!e) return "null";
  let r = yt.get(e);
  return r === void 0 && (r = JSON.stringify(e), yt.set(e, r)), r;
}
function Vn(e) {
  return `${Qe(e.document)}
${JSON.stringify(e.unit)}`;
}
function Un(e = 20) {
  const r = /* @__PURE__ */ new Map();
  return {
    get(i) {
      const o = r.get(i);
      return o && (r.delete(i), r.set(i, o)), o;
    },
    delete(i) {
      r.delete(i);
    },
    set(i, o) {
      r.delete(i), r.set(i, o), r.size > e && r.delete(r.keys().next().value);
    }
  };
}
function Hn(e, r, i) {
  const o = (a) => [
    a.outline.characters,
    a.outline.locations,
    a.outline.props,
    a.units
  ], n = o(r);
  o(e).forEach((a, b) => {
    a.forEach((c, l) => {
      c.id.startsWith("new:") && i.set(`${b}:${c.id}`, n[b][l].id);
    });
  });
}
function Fn(e, r) {
  if (!r.size) return e;
  const i = (o, n) => o.map((a) => ({
    ...a,
    id: r.get(`${n}:${a.id}`) || a.id
  }));
  return {
    ...e,
    outline: {
      ...e.outline,
      characters: i(e.outline.characters, 0),
      locations: i(e.outline.locations, 1),
      props: i(e.outline.props, 2)
    },
    units: i(e.units, 3)
  };
}
function vt(e, r) {
  const i = e.checkpoint;
  if (e.document.status !== "running" || e.work_asset_id !== r.workAssetId || e.run_id !== r.runId || e.request_id !== r.requestId || i?.action !== "generate_units" || i.unit_ids.length !== r.unitIds.length || !i.unit_ids.every((n, a) => n === r.unitIds[a]))
    return;
  if (i.phase !== "body") return "";
  const o = r.unitIds[i.completed];
  return o && (!i.unit_id || i.unit_id === o) ? o : "";
}
const Kn = { document: null, unit: null };
function Yn({
  projectId: e,
  canvasId: r,
  node: i,
  output: o,
  onAssetUpdated: n,
  readonly: a = !1,
  running: b = !1
}) {
  const {
    snapshot: c,
    snapshotRef: l,
    mounted: h,
    acceptSnapshot: v,
    loadWork: N,
    command: m,
    stopRun: f,
    reportError: w,
    setError: y,
    error: C,
    generationTiming: d,
    preview: u,
    clearPreview: S,
    clearGenerationError: $
  } = Pn({ projectId: e, canvasId: r, node: i, output: o, onAssetUpdated: n }), [g, _] = R(null), I = z(g), x = g || c, [E, U] = R(null), q = z(E), [T, H] = R(0), [Y, j] = R(!1), [te, ie] = R(!1), G = z(!1), le = z({ readonly: a, running: b });
  le.current = { readonly: a, running: b };
  const re = z(0), Q = z(null), X = z(0), P = ee(() => {
    Q.current = null, X.current += 1;
  }, []), se = z(Un()), fe = z({
    workAssetId: 0,
    ids: /* @__PURE__ */ new Map()
  }), we = z(null);
  Ne(
    () => () => {
      re.current += 1, Q.current = null, we.current = null;
    },
    []
  );
  const M = ee(() => {
    if (le.current.readonly || I.current)
      throw new Error("当前作品只读，未保存内容已保留");
    if ((le.current.running || l.current?.document.status === "running") && l.current?.checkpoint?.phase !== "continuity")
      throw new Error("生成期间暂不可修改作品，请先停止生成");
  }, []), ne = ee(
    async (p) => {
      const B = q.current;
      if (!B) throw new Error("请等待内容加载完成");
      let A = B.workVersion, L = B.workRevision, D = B.unitVersion;
      const J = (O, V) => {
        v(O), A = O.work_version_id, L = O.work_revision, D = p.unit && O.document.units.find(
          (F) => F.id === p.unit.unit_id
        )?.version_id || 0, q.current = {
          ...B,
          selection: q.current?.selection || B.selection,
          workVersion: A,
          workRevision: L,
          unitVersion: D,
          value: V
        };
      };
      if (p.document && Qe(p.document) !== Qe(B.value.document)) {
        M();
        const O = l.current.work_asset_id;
        fe.current.workAssetId !== O && (fe.current = { workAssetId: O, ids: /* @__PURE__ */ new Map() });
        const V = fe.current, F = Fn(
          p.document,
          V.ids
        ), ye = await He(
          m(
            "save_document",
            { document: F, expected_work_revision: L },
            A
          )
        );
        Hn(
          F,
          ye.document,
          V.ids
        ), J(ye, { ...B.value, document: p.document });
      }
      if (p.unit && p.unit.body !== B.value.unit?.body) {
        M();
        const O = await He(
          m(
            "save_unit",
            {
              unit_id: p.unit.unit_id,
              expected_unit_version_id: D,
              expected_work_revision: L,
              body: p.unit.body
            },
            A
          )
        );
        J(O, p);
        const V = O.document.units.find(
          (F) => F.id === p.unit.unit_id
        );
        V?.version_id && se.current.delete(V.version_id);
      }
      y("");
    },
    [v, M, m, l]
  ), de = Tt({
    value: E?.value || Kn,
    resetKey: `${i.id}:${T}`,
    fingerprint: Vn,
    save: ne,
    onError: w,
    autoSave: !!(E && !g && !a && !b && c?.document.status !== "running" && !te && !Y),
    debounceMs: 1200
  }), ae = z(de);
  ae.current = de;
  const be = ee(
    async (p, B) => {
      let A = null, L = 0;
      if (B.kind === "unit") {
        const D = Ce(p.document.units).byId.get(
          B.id
        )?.unit;
        if (!D) throw new Error("该章节已移出目录，请重新选择");
        if (L = D.version_id, D.asset_id && D.version_id) {
          if (A = se.current.get(D.version_id) || null, !A) {
            const J = await Ye({
              projectId: e,
              assetId: D.asset_id,
              versionId: D.version_id,
              reportError: !1
            });
            if (A = St(J.content), !A || A.unit_id !== D.id || A.profile !== p.document.type)
              throw new Error("章节内容与目录不一致");
            se.current.set(D.version_id, A);
          }
        } else
          A = {
            type: "writing_unit",
            schema_version: 1,
            profile: p.document.type,
            unit_id: D.id,
            title: D.title,
            body: "",
            synopsis: "",
            end_state: "",
            open_threads: "",
            ending: "",
            continuity_valid: !1,
            predecessor_version_id: 0
          };
      }
      return {
        selection: B,
        workVersion: p.work_version_id,
        workRevision: p.work_revision,
        unitVersion: L,
        value: { document: p.document, unit: A }
      };
    },
    [e]
  ), pe = ee(
    (p) => {
      q.current = p, U(p), H((B) => B + 1), y("");
    },
    [y]
  ), ue = ee(
    async (p, B = !0, A) => {
      if (B && P(), B && (G.current || !await ae.current.flush()))
        return !1;
      const L = I.current || l.current;
      if (!L || xe(L.document, p))
        return !1;
      const D = ++re.current;
      j(!0);
      try {
        const J = await be(L, p);
        return !h.current || D !== re.current || A && !A() ? !1 : (pe(J), !0);
      } catch (J) {
        return h.current && D === re.current && (!A || A()) && w(J), !1;
      } finally {
        h.current && D === re.current && j(!1);
      }
    },
    [
      P,
      pe,
      h,
      be,
      w,
      l
    ]
  );
  Ne(() => {
    const p = Q.current, B = c && p ? vt(c, p) : void 0;
    if (p && B === void 0 && (Q.current = null), g || !c || Y || de.hasPendingChanges || G.current)
      return;
    const A = B ? { kind: "unit", id: B, tab: "body" } : E?.selection || Ie(c.document), L = JSON.stringify(A);
    if (E && E.workVersion === c.work_version_id && E.workRevision === c.work_revision && JSON.stringify(E.selection) === L || we.current?.version === c.work_version_id && we.current.revision === c.work_revision && we.current.selection === L)
      return;
    we.current = {
      version: c.work_version_id,
      revision: c.work_revision,
      selection: L
    };
    const D = Fe(c.document, A) && !xe(c.document, A), J = X.current;
    ue(
      D ? A : Ie(c.document),
      !1,
      () => {
        const O = l.current;
        return X.current === J && !I.current && !ae.current.hasPendingChanges && !!(O && O.work_version_id === c.work_version_id && O.work_revision === c.work_revision && (!p || Q.current === p && vt(O, p) === B));
      }
    );
  }, [
    E,
    g,
    de.hasPendingChanges,
    Y,
    ue,
    c,
    l,
    te
  ]);
  const K = ee(
    async (p, B = {}, A, L) => {
      if (G.current || le.current.readonly) return !1;
      G.current = !0, ie(!0);
      try {
        if (!await ae.current.flush()) return !1;
        if (p === "restore_document") {
          if (le.current.readonly || le.current.running || l.current?.document.status === "running")
            throw new Error("当前不可恢复版本");
        } else M();
        const D = _e(
          l.current.document,
          p,
          B
        );
        if (D) throw new Error(D);
        if (p === "propose_edit" && A && (!q.current || !A(q.current)))
          return !1;
        S(), $();
        const J = X.current, O = B.unit_id ? l.current.document.units.find(
          (F) => F.id === B.unit_id
        ) : void 0, V = await He(
          m(p, {
            ...O && B.section_id !== "chapter_plan" ? { expected_unit_version_id: O.version_id } : {},
            ...B
          })
        );
        return v(V), (p === "generate_units" || p === "retry_generation") && J === X.current && V.document.status === "running" && V.checkpoint?.action === "generate_units" && V.run_id && V.request_id && V.checkpoint.unit_ids.length && (Q.current = {
          workAssetId: V.work_asset_id,
          runId: V.run_id,
          requestId: V.request_id,
          unitIds: [...V.checkpoint.unit_ids]
        }), p === "restore_document" && (I.current = null, _(null)), y(""), !0;
      } catch (D) {
        return w(D), L?.(D), !1;
      } finally {
        G.current = !1, h.current && ie(!1);
      }
    },
    [
      v,
      M,
      $,
      S,
      m,
      w
    ]
  ), ge = ee(async () => {
    P();
    const p = l.current;
    if (!(!p?.run_id || p.document.status !== "running" || G.current || le.current.readonly)) {
      G.current = !0, ie(!0);
      try {
        await f(), y("");
      } catch (B) {
        w(B);
      } finally {
        G.current = !1, h.current && ie(!1);
      }
    }
  }, [P, f, w]), oe = ee(async () => {
    if (!(G.current || ae.current.status === "saving")) {
      G.current = !0, ie(!0);
      try {
        await N();
        const p = q.current?.selection, B = p && l.current && Fe(l.current.document, p);
        await ue(
          B && p ? p : Ie(l.current.document),
          !1
        );
      } catch (p) {
        w(p);
      } finally {
        G.current = !1, h.current && ie(!1);
      }
    }
  }, [N, ue, w]), me = ee(
    async (p) => {
      if (P(), G.current) return !1;
      G.current = !0, ie(!0);
      let B = 0;
      try {
        if (!await ae.current.flush()) return !1;
        const A = l.current;
        if (!A || !h.current) return !1;
        B = ++re.current, j(!0);
        let L = null;
        if (p !== A.work_version_id) {
          const F = await Ye({
            projectId: e,
            assetId: A.work_asset_id,
            versionId: p,
            reportError: !1
          });
          if (!h.current || B !== re.current)
            return !1;
          const ye = pn(F.content);
          if (!ye || ye.type !== A.document.type)
            throw new Error("历史版本与当前作品不一致");
          L = {
            ...A,
            document: ye,
            work_version_id: F.id,
            work_revision: mn(F),
            work_version: F.version,
            work_updated_at: F.updated_at || F.created_at,
            proposal: void 0
          };
        }
        const D = L || A, J = q.current?.selection || Ie(D.document), O = Fe(D.document, J) && !xe(D.document, J), V = await be(
          D,
          O ? J : Ie(D.document)
        );
        return !h.current || B !== re.current ? !1 : (I.current = L, _(L), pe(V), !0);
      } catch (A) {
        return h.current && (!B || B === re.current) && w(A), !1;
      } finally {
        G.current = !1, h.current && (B && B === re.current && j(!1), ie(!1));
      }
    },
    [
      pe,
      P,
      h,
      e,
      be,
      w,
      l
    ]
  ), $e = ee(
    async (p, B) => {
      if (G.current) return !1;
      const A = ae.current.draft.document;
      if (!A) return !1;
      const L = Oe(p), D = wn(A, p, B);
      let J;
      if (!await K(
        "save_document",
        { document: D },
        void 0,
        (V) => {
          J = V;
        }
      )) {
        if (J) throw J;
        return !1;
      }
      const O = l.current.document;
      if (L) {
        const V = O.outline[L], F = V[V.length - 1];
        F && await ue(
          { kind: "entity", section: L, id: F.id },
          !1
        );
      } else {
        const V = O.units, F = V?.[V.length - 1];
        F && await ue(
          { kind: "unit", id: F.id, tab: "body" },
          !1
        );
      }
      return !0;
    },
    [K, ue]
  ), Z = !g && c?.document.status === "running" && !de.hasPendingChanges ? c.document : de.draft.document || x?.document;
  return {
    snapshot: c,
    viewSnapshot: x,
    document: Z,
    historical: !!g,
    selectVersion: me,
    preview: u,
    getSnapshot: () => l.current,
    generationTiming: d,
    selection: E?.selection,
    draft: de,
    loading: Y,
    busy: te,
    error: C,
    conflicted: !!(de.hasPendingChanges && !te && de.status !== "saving" && E && c && (q.current?.workVersion !== c.work_version_id || q.current.workRevision !== c.work_revision)),
    action: K,
    stop: ge,
    openSelection: ue,
    cancelBodyFollow: P,
    addEntry: $e,
    reload: oe
  };
}
function Ke(e, r) {
  return !r || !e.document ? "" : $t(e.document, r, e.unit?.body);
}
function jn(e, r, i) {
  const o = e.document;
  return r.kind === "unit" && r.tab === "plan" ? {
    ...e,
    document: {
      ...o,
      units: je(o.units, r.id, {
        plan: i
      })
    }
  } : r.kind === "unit" && e.unit ? { ...e, unit: { ...e.unit, body: i } } : r.kind === "entity" ? {
    ...e,
    document: {
      ...o,
      outline: {
        ...o.outline,
        [r.section]: o.outline[r.section].map(
          (n) => n.id === r.id ? { ...n, description: i } : n
        )
      }
    }
  } : r.kind === "section" && Se(r.id) ? {
    ...e,
    document: {
      ...o,
      outline: { ...o.outline, [r.id]: i }
    }
  } : e;
}
function Gn(e) {
  const [r, i] = R(
    null
  ), o = z(null), [n, a] = R(null), b = z(null), [c, l] = R(""), h = z(!1), v = z(!1), N = ee(() => {
    o.current?.clearSelection(), i(null);
  }, []), m = ee(() => {
    a(null), l(""), N();
  }, [N]), f = e.snapshot?.proposal, w = !!(n && f && f.run_id === n.runId && e.snapshot?.document.status === "ready"), y = n && e.preview?.run_id === n.runId && e.preview.fields.replacement !== void 0 ? e.preview.fields.replacement : "", C = async ($, g, _, I) => {
    let x;
    if (!await e.action(
      "propose_edit",
      { ...$, ..._ ? { selected_text: _.text } : {} },
      (q) => {
        if (JSON.stringify(q.selection) !== JSON.stringify(g))
          return l("编辑目标已变化，请重新选择后生成修改建议。"), !1;
        const T = Ke(q.value, g);
        return _ && T !== I ? (l("原文已变化，请重新选择后生成修改建议。"), !1) : (x = {
          selection: g,
          text: T,
          range: _,
          unitVersion: g.kind === "unit" && g.tab !== "plan" ? q.unitVersion : 0
        }, !0);
      }
    ) || !x) return !1;
    const U = { ...x, runId: e.getSnapshot().run_id };
    return b.current = U, a(U), l(""), !0;
  };
  return {
    textSelection: r,
    onTextSelectionChange: i,
    selectionActionsRef: o,
    clearSelection: N,
    discard: m,
    run: async ($, g = {}) => {
      if (h.current) return !1;
      h.current = !0, l("");
      try {
        if ($ !== "propose_edit")
          return a(null), N(), e.action($, g);
        const _ = e.selection;
        return _ ? await C(
          g,
          _,
          r,
          Ke(e.draft.draft, _)
        ) : !1;
      } finally {
        h.current = !1;
      }
    },
    retry: async ($, g) => {
      if (h.current) return !1;
      const _ = b.current, I = _ && _.runId === e.getSnapshot()?.run_id ? _.range : null;
      if (($.selected_text || "") !== (I?.text || ""))
        return l("原选区无法恢复，请重新选择原文后生成修改建议。"), !1;
      h.current = !0;
      try {
        return await C($, g, I, _?.text);
      } finally {
        h.current = !1;
      }
    },
    apply: async () => {
      if (v.current || !w || !n || !f || e.historical || e.busy || e.loading)
        return;
      const $ = e.getSnapshot(), g = JSON.stringify(e.selection) === JSON.stringify(n.selection), _ = f.unit_id === (n.selection.kind === "unit" ? n.selection.id : void 0) && f.section_id === (n.selection.kind === "unit" && n.selection.tab === "plan" ? "chapter_plan" : n.selection.kind === "entity" ? n.selection.section : n.selection.kind === "section" ? n.selection.id : void 0) && f.entity_id === (n.selection.kind === "entity" ? n.selection.id : void 0) && f.inspiration_id === void 0 && (f.selected_text || "") === (n.range?.text || "");
      if (!g || !_ || $?.work_version_id !== f.work_version_id || $.work_revision !== f.work_revision || $.work_asset_id !== f.work_asset_id || Ke(e.draft.draft, e.selection) !== n.text || n.selection.kind === "unit" && n.selection.tab !== "plan" && f.unit_version_id !== n.unitVersion) {
        l("内容或版本已变化，请丢弃此建议后重新生成。");
        return;
      }
      v.current = !0;
      try {
        if (n.range) {
          if (!o.current?.replaceSelection(
            n.range,
            f.replacement
          )) {
            l("选区已变化，请重新选择后生成。");
            return;
          }
        } else
          e.draft.setDraft(
            jn(
              e.draft.draft,
              n.selection,
              f.replacement
            )
          );
        a(null), N(), await e.draft.flush();
      } finally {
        v.current = !1;
      }
    },
    ready: w,
    pending: !!n,
    preview: w ? f.replacement : y,
    error: c
  };
}
function Jn(e, r, i) {
  const [o, n] = R([]), [a, b] = R(0), [c, l] = R(0), [h, v] = R(!1), [N, m] = R(!1), [f, w] = R(!1), [y, C] = R(""), d = z(0), u = z(!1), S = ee(
    async ($) => {
      if (!r) return;
      const g = ++d.current;
      u.current = !0, $ === 1 ? m(!0) : w(!0), C("");
      try {
        const _ = await bn({
          projectId: e,
          assetId: r,
          page: $,
          reportError: !1
        });
        if (g !== d.current) return;
        n(
          (I) => $ === 1 ? _.items : [
            ...I,
            ..._.items.filter(
              (x) => !I.some((E) => E.id === x.id)
            )
          ]
        ), b($), l(_.total), v(_.hasMore);
      } catch (_) {
        g === d.current && C(_ instanceof Error ? _.message : "读取版本失败");
      } finally {
        g === d.current && (u.current = !1, m(!1), w(!1));
      }
    },
    [e, r]
  );
  return Ne(() => (S(1), () => {
    d.current += 1;
  }), [S, i]), {
    versions: o,
    total: c,
    hasMore: h,
    loading: N,
    loadingMore: f,
    error: y,
    onLoadMore: () => {
      !u.current && h && S(a + 1);
    },
    onRetry: () => {
      u.current || S(a || 1);
    }
  };
}
function Qn({
  draft: e,
  snapshot: r,
  disabled: i,
  open: o,
  onOpen: n,
  onClose: a,
  onSave: b
}) {
  const [c, l] = R(0), [h, v] = R(""), [N, m] = R(!1), f = z(!1), w = r.checkpoint, y = w.work_asset_id !== r.work_asset_id || w.work_version_id !== r.work_version_id || w.work_revision !== r.work_revision, C = async (E) => {
    await b(E);
  }, d = Tt({
    value: e.units,
    resetKey: `${e.run_id}:${e.request_id}`,
    fingerprint: JSON.stringify,
    autoSave: !1,
    save: C,
    onError: (E) => v(
      E instanceof Error ? E.message : "保存未成功，草稿已保留"
    )
  }), u = d.draft, S = Math.min(c, u.length - 1), $ = u[S], g = (E) => d.setDraft(
    u.map(
      (U, q) => q === S ? { ...U, ...E } : U
    )
  ), _ = () => {
    const E = w.unit_ids[u.length] || "", U = r.document.units.find((q) => q.id === E)?.title || "";
    d.setDraft([
      ...u,
      {
        id: E,
        unit_type: "chapter",
        title: U,
        plan: "",
        children: [],
        asset_id: 0,
        version_id: 0,
        has_body: !1,
        continuity_valid: !1,
        dependency_stale: !1
      }
    ]), l(u.length);
  }, I = u.length === e.expected_count && u.every((E) => E.title.trim() && E.plan.trim()), x = async () => {
    if (!(i || y || !I || f.current)) {
      f.current = !0, m(!0), v("");
      try {
        if (d.hasPendingChanges) {
          if (!await d.flush()) return;
        } else await C(u);
        a();
      } catch (E) {
        v(
          E instanceof Error ? E.message : "保存未成功，草稿已保留"
        );
      } finally {
        f.current = !1, m(!1);
      }
    }
  };
  return /* @__PURE__ */ s("section", { className: "writing-draft-recovery", "aria-label": "未保存章纲草稿", children: [
    /* @__PURE__ */ s("p", { children: [
      "章纲草稿已保留：",
      e.units.length,
      " 章，本批要求",
      " ",
      e.expected_count,
      " 章",
      e.complete ? "。" : "；生成已中断，仅包含完整收到的章节。"
    ] }),
    /* @__PURE__ */ t("button", { disabled: i && !o, onClick: n, children: "查看并调整草稿" }),
    o && /* @__PURE__ */ s(
      Re,
      {
        title: "调整章纲草稿",
        onClose: a,
        closeDisabled: N,
        className: "writing-chapter-recovery-dialog",
        children: [
          /* @__PURE__ */ s("div", { className: "writing-chapter-recovery-layout", children: [
            /* @__PURE__ */ s(
              "nav",
              {
                className: "writing-chapter-recovery-list",
                "aria-label": "草稿章节",
                children: [
                  u.map((E, U) => /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      "aria-current": U === S ? "true" : void 0,
                      disabled: N,
                      onClick: () => l(U),
                      children: [
                        /* @__PURE__ */ s("small", { children: [
                          "第 ",
                          U + 1,
                          " 章"
                        ] }),
                        /* @__PURE__ */ t("strong", { children: E.title || "未命名章节" })
                      ]
                    },
                    `${U}:${E.id}`
                  )),
                  /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      disabled: N || u.length >= e.expected_count,
                      onClick: _,
                      children: w.unit_ids.length ? "补充下一章草稿" : "添加章节"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ s("div", { className: "writing-dialog-scroll", children: [
              /* @__PURE__ */ s("p", { className: "writing-chapter-recovery-note", children: [
                "当前 ",
                u.length,
                " 章 · 本批需 ",
                e.expected_count,
                " ",
                "章；调整后保存，计划总章数保持不变。"
              ] }),
              y && /* @__PURE__ */ t("p", { role: "alert", children: "作品已有新修改，原草稿可查看，不能覆盖当前内容。" }),
              $ && /* @__PURE__ */ s(ke, { children: [
                /* @__PURE__ */ s("label", { className: "writing-title-field", children: [
                  /* @__PURE__ */ t("span", { className: "writing-sr-only", children: "草稿章节标题" }),
                  /* @__PURE__ */ t(
                    "input",
                    {
                      "aria-label": "草稿章节标题",
                      value: $.title,
                      readOnly: N,
                      onChange: (E) => g({ title: E.target.value })
                    }
                  )
                ] }),
                /* @__PURE__ */ t("div", { className: "writing-body", children: /* @__PURE__ */ t(
                  Mt,
                  {
                    kind: "richtext",
                    contentFormat: "markdown",
                    value: $.plan,
                    readonly: N,
                    onChange: (E) => g({ plan: E })
                  }
                ) }),
                !w.unit_ids.length && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: "is-danger",
                    disabled: N,
                    onClick: () => d.setDraft(
                      u.filter((E, U) => U !== S)
                    ),
                    children: "移除此章草稿"
                  }
                )
              ] }),
              h && /* @__PURE__ */ t("p", { role: "alert", className: "writing-error", children: h })
            ] })
          ] }),
          /* @__PURE__ */ s("footer", { className: "writing-actions writing-entity-dialog-actions", children: [
            /* @__PURE__ */ t("button", { disabled: N, onClick: a, children: "返回大纲" }),
            /* @__PURE__ */ t(
              "button",
              {
                className: "is-primary",
                disabled: i || N || y || !I,
                onClick: () => {
                  x();
                },
                children: N ? "正在保存…" : `保存本批 ${e.expected_count} 章`
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function Dt(e, r, i) {
  const [o, n] = R(0), a = r && e !== void 0 ? Math.floor(e / Ee) : o;
  return a !== o && n(a), [o, (b) => {
    i?.(), n(b);
  }];
}
function _t({ document: e, section: r, readonly: i, navigationDisabled: o, onSelect: n, onAdd: a, streamTarget: b, following: c = !1, onReadPage: l }) {
  const h = new RegExp(`^outline:${r}:(\\d+)$`).exec(b || ""), [v, N] = Dt(h ? Number(h[1]) : void 0, c, l), m = e.outline[r], f = Math.max(1, Math.ceil(m.length / Ee)), w = Math.min(v, f - 1), y = { characters: "人物", locations: "地点", props: "必要道具" }[r];
  return /* @__PURE__ */ s("section", { className: "story-entities-page", "aria-label": y, "data-writing-stream-target": `outline:${r}`, children: [
    /* @__PURE__ */ s("div", { className: "story-section-heading", children: [
      /* @__PURE__ */ t("h2", { "data-writing-stream-target": r === "characters" ? "phase:characters" : void 0, children: y }),
      /* @__PURE__ */ s("button", { disabled: i || o, onClick: () => a({ kind: "section", id: r }), children: [
        /* @__PURE__ */ t(Xe, { size: 14 }),
        "添加",
        y
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "story-entity-cards", children: m.slice(w * Ee, (w + 1) * Ee).map((C, d) => /* @__PURE__ */ s(
      "button",
      {
        className: `writing-outline-card story-entity-card${b === `outline:${r}:${w * Ee + d}` ? " is-streaming" : ""}`,
        disabled: o || !C.id || C.id.startsWith("preview:"),
        "data-writing-stream-target": `outline:${r}:${w * Ee + d}`,
        onClick: () => n({ kind: "entity", section: r, id: C.id }),
        children: [
          /* @__PURE__ */ t("strong", { className: "writing-card-title", children: C.name || "正在构思…" }),
          /* @__PURE__ */ t("p", { className: "writing-list-preview", children: C.description || "暂无资料" })
        ]
      },
      C.id || `preview:${d}`
    )) }),
    !m.length && /* @__PURE__ */ s("p", { className: "story-outline-empty", children: [
      "暂无",
      y
    ] }),
    f > 1 && /* @__PURE__ */ s("div", { className: "story-reading-pagination", children: [
      /* @__PURE__ */ t("button", { disabled: o || !w, onClick: () => N(w - 1), children: "上一页" }),
      /* @__PURE__ */ s("span", { children: [
        w + 1,
        " / ",
        f
      ] }),
      /* @__PURE__ */ t("button", { disabled: o || w + 1 >= f, onClick: () => N(w + 1), children: "下一页" })
    ] })
  ] });
}
function Ot({
  order: e,
  id: r,
  title: i,
  view: o = "reversed"
}) {
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: "writing-chapter-handle",
      "aria-label": `调整「${i}」顺序`,
      ...e.handleProps(r, o),
      children: /* @__PURE__ */ t(en, { size: 14 })
    }
  );
}
function zt({
  page: e,
  onPage: r,
  onSelect: i,
  readonly: o,
  navigationDisabled: n,
  chapterOrder: a,
  activeUnitId: b,
  activeOrdinal: c
}) {
  return /* @__PURE__ */ s(ke, { children: [
    /* @__PURE__ */ s("div", { className: "writing-chapter-pagination", "aria-label": "剧情分页", children: [
      /* @__PURE__ */ s("span", { children: [
        Ge(e.rows) || "0 章",
        " / 共 ",
        e.total,
        " 章"
      ] }),
      /* @__PURE__ */ s("div", { children: [
        /* @__PURE__ */ t(
          "button",
          {
            disabled: n || !e.page,
            onClick: () => r(e.page - 1),
            children: "上一页"
          }
        ),
        /* @__PURE__ */ s("span", { children: [
          e.page + 1,
          " / ",
          e.pages
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            disabled: n || e.page + 1 >= e.pages,
            onClick: () => r(e.page + 1),
            children: "下一页"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ s("ul", { className: "writing-directory writing-chapter-grid", children: [
      e.rows.map(({ unit: l, label: h, ordinal: v }) => {
        const N = !l.id || b === l.id || c === v;
        return /* @__PURE__ */ s(
          "li",
          {
            className: `writing-outline-card writing-chapter-card${N ? " is-streaming" : ""}`,
            "data-unit-id": l.id,
            "data-writing-stream-target": `chapter:${v - 1}`,
            ...a.itemProps(l.id, "canonical"),
            children: [
              /* @__PURE__ */ s("div", { className: "writing-card-top", children: [
                /* @__PURE__ */ s("span", { className: "writing-card-meta", children: [
                  /* @__PURE__ */ t("small", { className: "writing-card-ordinal", children: h }),
                  /* @__PURE__ */ t("small", { className: "writing-card-status", children: N ? "生成中" : Et(l) })
                ] }),
                /* @__PURE__ */ s("div", { className: "writing-chapter-card-tools", children: [
                  /* @__PURE__ */ t(
                    "button",
                    {
                      "data-writing-drag-ignore": !0,
                      className: "writing-card-edit",
                      "aria-label": `修改剧情：${l.title}`,
                      disabled: o || n || !l.id,
                      onClick: () => i({ kind: "unit", id: l.id, tab: "plan" }),
                      children: /* @__PURE__ */ t(Me, { size: 13 })
                    }
                  ),
                  /* @__PURE__ */ t(
                    Ot,
                    {
                      order: a,
                      id: l.id,
                      title: l.title,
                      view: "canonical"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  className: "writing-entity-card",
                  disabled: n || !l.id,
                  onClick: () => i({ kind: "unit", id: l.id, tab: "body" }),
                  children: [
                    /* @__PURE__ */ t("strong", { className: "writing-card-title", children: l.title || (l.id ? "未命名章节" : "正在规划…") }),
                    /* @__PURE__ */ t("span", { className: "writing-list-preview", children: l.plan || (l.id ? "暂无剧情" : "正在展开剧情…") }),
                    /* @__PURE__ */ s("span", { className: "writing-entity-footer", children: [
                      l.has_body ? "打开正文" : "进入正文",
                      /* @__PURE__ */ t(tn, { size: 15 })
                    ] })
                  ]
                }
              )
            ]
          },
          l.id || `preview:${v}`
        );
      }),
      !e.total && /* @__PURE__ */ t("li", { className: "writing-material-empty", children: "暂无章节" })
    ] })
  ] });
}
function Xn({
  document: e,
  readonly: r,
  navigationDisabled: i,
  onSelect: o,
  onAdd: n,
  onPreferences: a,
  onEditSection: b,
  chapterOrder: c,
  activeUnitId: l,
  streamTarget: h,
  generatingBackground: v = !1,
  following: N = !1,
  onReadPage: m,
  chapterRecovery: f
}) {
  const w = yn(e), { preferences: y } = e, C = !v || !!e.outline.world || h === "outline:world", d = [
    { label: "题材", value: y.genre },
    {
      label: "文风",
      value: xt.find((g) => g.value === y.style)?.label || (y.style_instructions ? "自定文风" : "")
    },
    {
      label: "叙事视角",
      value: Rt.find(
        (g) => g.value === y.pov
      )?.label
    },
    {
      label: "写作模式",
      value: Pt.find((g) => g.value === y.mode)?.label
    },
    {
      label: "计划章数",
      value: y.planned_chapters ? `${y.planned_chapters} 章` : ""
    },
    {
      label: "每章字数",
      value: y.chapter_words ? `约 ${y.chapter_words} 字` : ""
    }
  ], u = /^chapter:(\d+)$/.exec(h || ""), [S, $] = Dt(
    u ? Number(u[1]) : void 0,
    N,
    m
  );
  return /* @__PURE__ */ s("div", { className: "story-outline-page", children: [
    w && /* @__PURE__ */ s("section", { className: "story-outline-inspiration", "aria-label": "已选灵感", children: [
      /* @__PURE__ */ t("span", { children: "已选灵感" }),
      /* @__PURE__ */ t("h2", { children: w.title }),
      /* @__PURE__ */ t("p", { children: w.content })
    ] }),
    /* @__PURE__ */ s(
      "section",
      {
        className: "story-outline-preferences",
        "aria-label": "写作设定",
        "data-writing-stream-target": "preferences",
        children: [
          /* @__PURE__ */ s("div", { className: "story-section-heading", children: [
            /* @__PURE__ */ t("h2", { "data-writing-stream-target": "phase:preferences", children: "写作设定" }),
            /* @__PURE__ */ s(
              "button",
              {
                disabled: r || i,
                "aria-label": "修改写作设定",
                onClick: a,
                children: [
                  /* @__PURE__ */ t(Me, { size: 13 }),
                  "修改"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("dl", { className: "story-preference-fields", children: d.map(({ label: g, value: _ }) => /* @__PURE__ */ s("div", { children: [
            /* @__PURE__ */ t("dt", { children: g }),
            /* @__PURE__ */ t("dd", { className: _ ? void 0 : "is-unset", children: _ || "待确定" })
          ] }, g)) }),
          y.style_instructions && /* @__PURE__ */ s("div", { className: "story-style-note", children: [
            /* @__PURE__ */ t("span", { children: "文风要求" }),
            /* @__PURE__ */ t("p", { children: y.style_instructions })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ s("section", { className: "story-outline-section", "aria-label": "故事总纲", children: [
      /* @__PURE__ */ s("div", { className: "story-section-heading", children: [
        /* @__PURE__ */ t("h2", { "data-writing-stream-target": "phase:direction", children: "故事总纲" }),
        /* @__PURE__ */ s(
          "button",
          {
            disabled: r || i,
            "aria-label": "修改故事总纲",
            onClick: () => b("overview"),
            children: [
              /* @__PURE__ */ t(Me, { size: 13 }),
              "修改"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ t(
        "article",
        {
          className: "story-text-card",
          "data-writing-stream-target": "outline:overview",
          children: /* @__PURE__ */ t(
            mt,
            {
              fallback: e.outline.overview || "暂无故事总纲",
              className: "story-outline-prose",
              markdownClassName: "story-outline-markdown"
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ t(
      _t,
      {
        document: e,
        section: "characters",
        readonly: r,
        navigationDisabled: i,
        onSelect: o,
        onAdd: n,
        streamTarget: h,
        following: N,
        onReadPage: m
      }
    ),
    /* @__PURE__ */ s("section", { className: "story-outline-section", "aria-label": "背景", children: [
      /* @__PURE__ */ t("div", { className: "story-section-heading", children: /* @__PURE__ */ t("h2", { "data-writing-stream-target": "phase:background", children: "背景" }) }),
      ["locations", "props"].filter(
        (g) => !v || e.outline[g].length > 0
      ).map((g) => /* @__PURE__ */ t(
        _t,
        {
          document: e,
          section: g,
          readonly: r,
          navigationDisabled: i,
          onSelect: o,
          onAdd: n,
          streamTarget: h,
          following: N,
          onReadPage: m
        },
        g
      )),
      C && /* @__PURE__ */ s(
        "article",
        {
          className: "story-text-card story-world-section",
          "data-writing-stream-target": "outline:world",
          children: [
            /* @__PURE__ */ t("h3", { children: "环境与规则" }),
            /* @__PURE__ */ t(
              mt,
              {
                fallback: e.outline.world || "暂无背景",
                className: "story-outline-prose",
                markdownClassName: "story-outline-markdown"
              }
            ),
            /* @__PURE__ */ s(
              "button",
              {
                disabled: r || i,
                "aria-label": "修改环境与规则",
                onClick: () => b("world"),
                children: [
                  /* @__PURE__ */ t(Me, { size: 13 }),
                  "修改"
                ]
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s("section", { className: "story-outline-section", "aria-label": "章节剧情", children: [
      /* @__PURE__ */ s("div", { className: "story-section-heading", children: [
        /* @__PURE__ */ t("h2", { "data-writing-stream-target": "phase:chapters", children: "章节剧情" }),
        /* @__PURE__ */ s(
          "button",
          {
            disabled: r || i,
            onClick: () => n({ kind: "section", id: "chapters" }),
            children: [
              /* @__PURE__ */ t(Xe, { size: 14 }),
              "添加章节"
            ]
          }
        )
      ] }),
      f,
      /* @__PURE__ */ t(
        zt,
        {
          page: Bt(
            Ce(e.units).canonical,
            S
          ),
          onPage: $,
          onSelect: o,
          readonly: r,
          navigationDisabled: i,
          chapterOrder: c,
          activeUnitId: l,
          activeOrdinal: u ? Number(u[1]) + 1 : void 0
        }
      )
    ] })
  ] });
}
function Zn({
  preferences: e,
  disabled: r,
  onSave: i,
  onClose: o
}) {
  const [n, a] = R(() => ({ ...e })), [b, c] = R(!1), [l, h] = R(""), v = z(!1), N = r || b;
  return /* @__PURE__ */ t(
    Re,
    {
      title: "写作设定",
      className: "writing-preferences-dialog",
      closeDisabled: b,
      onClose: o,
      children: /* @__PURE__ */ s(
        "form",
        {
          className: "writing-dialog-scroll writing-preferences-form",
          onSubmit: async (m) => {
            if (m.preventDefault(), !(r || v.current)) {
              v.current = !0, c(!0), h("");
              try {
                await i({
                  ...n,
                  genre: n.genre.trim(),
                  style_instructions: n.style_instructions.trim()
                }) ? o() : h("未能保存，请重试。设置已保留。");
              } catch (f) {
                h(
                  f instanceof Error ? f.message : "保存失败，设置已保留。"
                );
              } finally {
                v.current = !1, c(!1);
              }
            }
          },
          children: [
            /* @__PURE__ */ s("label", { className: "writing-preferences-full", children: [
              "题材",
              /* @__PURE__ */ t(
                "input",
                {
                  "aria-label": "题材",
                  placeholder: "沿用创作要求",
                  disabled: N,
                  value: n.genre,
                  onChange: (m) => a({ ...n, genre: m.target.value })
                }
              ),
              /* @__PURE__ */ t("span", { className: "writing-genre-shortcuts", children: ["悬疑", "都市", "奇幻", "言情", "日常"].map((m) => /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  "aria-pressed": n.genre === m,
                  disabled: N,
                  onClick: () => a({ ...n, genre: m }),
                  children: m
                },
                m
              )) })
            ] }),
            [
              { key: "style", label: "文风", options: xt },
              { key: "pov", label: "叙事视角", options: Rt },
              { key: "mode", label: "写作模式", options: Pt }
            ].map(({ key: m, label: f, options: w }) => /* @__PURE__ */ s("label", { children: [
              f,
              /* @__PURE__ */ s(
                "select",
                {
                  "aria-label": f,
                  disabled: N,
                  value: n[m],
                  onChange: (y) => a({ ...n, [m]: y.target.value }),
                  children: [
                    /* @__PURE__ */ t("option", { value: "", children: "沿用创作要求" }),
                    w.map((y) => /* @__PURE__ */ t("option", { value: y.value, children: y.label }, y.value))
                  ]
                }
              )
            ] }, m)),
            [
              {
                key: "chapter_words",
                label: "每章目标字数",
                placeholder: "不限定"
              },
              {
                key: "planned_chapters",
                label: "计划总章数",
                placeholder: "暂不确定"
              }
            ].map(({ key: m, label: f, placeholder: w }) => /* @__PURE__ */ s("label", { children: [
              f,
              /* @__PURE__ */ t(
                "input",
                {
                  "aria-label": f,
                  type: "number",
                  min: 1,
                  step: 1,
                  max: Number.MAX_SAFE_INTEGER,
                  placeholder: w,
                  disabled: N,
                  value: n[m] || "",
                  onChange: (y) => a({
                    ...n,
                    [m]: y.target.value === "" ? 0 : Number(y.target.value)
                  })
                }
              )
            ] }, m)),
            /* @__PURE__ */ s("label", { className: "writing-preferences-full", children: [
              "自定义文风要求",
              /* @__PURE__ */ t(
                "textarea",
                {
                  "aria-label": "自定义文风要求",
                  rows: 3,
                  placeholder: "例如：少用比喻，通过对话和动作表现情绪",
                  disabled: N,
                  value: n.style_instructions,
                  onChange: (m) => a({ ...n, style_instructions: m.target.value })
                }
              )
            ] }),
            l && /* @__PURE__ */ t(
              "p",
              {
                role: "alert",
                className: "writing-preferences-full writing-inspiration-form-error",
                children: l
              }
            ),
            /* @__PURE__ */ s("div", { className: "writing-preferences-full writing-actions", children: [
              /* @__PURE__ */ t("button", { type: "button", disabled: b, onClick: o, children: "取消" }),
              /* @__PURE__ */ t("button", { type: "submit", className: "is-primary", disabled: N, children: b ? "保存中…" : "保存" })
            ] })
          ]
        }
      )
    }
  );
}
function ei({
  document: e,
  recoverableDraft: r,
  selection: i,
  value: o,
  readonly: n,
  onChange: a,
  onSelect: b,
  chapterOrder: c,
  onDeleteChapter: l,
  directory: h,
  navigationDisabled: v,
  onTextSelectionChange: N,
  selectionActionsRef: m,
  scoped: f = !1
}) {
  const w = (g) => a({ ...o, document: g }), y = (g, _, I) => /* @__PURE__ */ t(
    "div",
    {
      className: "writing-body",
      "aria-label": g,
      "data-writing-stream-target": i.kind === "unit" ? `unit:${i.id}:${i.tab === "plan" ? "plan" : "body"}` : void 0,
      children: /* @__PURE__ */ t(
        Mt,
        {
          kind: "richtext",
          contentFormat: "markdown",
          value: _,
          readonly: n,
          onTextSelectionChange: N,
          selectionActionsRef: m,
          onChange: I
        }
      )
    }
  );
  if (i.kind === "unit") {
    const g = Ce(e.units), _ = g.byId.get(i.id), I = _?.unit;
    if (!I) return null;
    const x = i.tab === "plan" || !I.has_body && !o.unit?.body && !r;
    return /* @__PURE__ */ s(ke, { children: [
      /* @__PURE__ */ s("div", { className: "writing-manuscript-heading", children: [
        /* @__PURE__ */ t("span", { className: "writing-manuscript-ordinal", children: _.label }),
        /* @__PURE__ */ s("label", { className: "writing-title-field", children: [
          /* @__PURE__ */ t("span", { className: "writing-sr-only", children: "标题" }),
          /* @__PURE__ */ t(
            "input",
            {
              "aria-label": "标题",
              value: I.title,
              readOnly: n,
              onChange: (E) => w({
                ...e,
                units: je(e.units, I.id, {
                  title: E.target.value
                })
              })
            }
          )
        ] }),
        !f && /* @__PURE__ */ t("div", { className: "writing-chapter-neighbors", "aria-label": "切换章节", children: [
          { offset: -1, label: "上一章", Icon: nn },
          { offset: 1, label: "下一章", Icon: Le }
        ].map(({ offset: E, label: U, Icon: q }) => {
          const T = g.canonical[_.ordinal - 1 + E];
          return /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              disabled: v || !T,
              title: T ? `${T.label}：${T.unit.title}` : void 0,
              onClick: () => T && b({
                kind: "unit",
                id: T.unit.id,
                tab: "body"
              }),
              children: [
                /* @__PURE__ */ t(q, { size: 14 }),
                U
              ]
            },
            U
          );
        }) }),
        !f && /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            className: "writing-delete-chapter is-danger",
            disabled: n || c.handleProps(I.id).disabled,
            onClick: () => l(I.id),
            children: [
              /* @__PURE__ */ t(Nt, { size: 14 }),
              "删除章节"
            ]
          }
        )
      ] }),
      x && i.tab !== "plan" && !I.has_body && /* @__PURE__ */ t("button", { className: "writing-plan-adopt", disabled: n || !o.unit || !I.plan.trim(), onClick: () => a({ ...o, unit: { ...o.unit, body: I.plan } }), children: "将当前内容作为正文保存" }),
      !x && r && !o.unit?.body && /* @__PURE__ */ s("section", { className: "writing-draft-recovery", "aria-label": "未完成正文草稿", children: [
        /* @__PURE__ */ t("p", { children: "上次生成已中断，正文草稿已保留。" }),
        /* @__PURE__ */ t("button", { disabled: n, onClick: () => o.unit && a({ ...o, unit: { ...o.unit, body: r } }), children: "恢复草稿" })
      ] }),
      x ? y(
        "章纲或正文草稿",
        I.plan,
        (E) => w({
          ...e,
          units: je(e.units, I.id, {
            plan: E
          })
        })
      ) : o.unit && y(
        "正文",
        o.unit.body,
        (E) => a({ ...o, unit: { ...o.unit, body: E } })
      )
    ] });
  }
  if (i.kind === "section" && i.id === "chapters")
    return /* @__PURE__ */ t(zt, { page: h.page, onPage: h.setPage, onSelect: b, readonly: n, navigationDisabled: v, chapterOrder: c });
  if (i.kind === "section" && Se(i.id)) {
    const g = i.id;
    return y("内容", e.outline[g], (_) => w({ ...e, outline: { ...e.outline, [g]: _ } }));
  }
  const C = Oe(i);
  if (!C) return null;
  const d = At.find((g) => g.id === C).label, u = e.outline[C];
  if (i.kind !== "entity") return null;
  const S = u.find((g) => g.id === i.id);
  if (!S) return null;
  const $ = (g) => w({
    ...e,
    outline: {
      ...e.outline,
      [C]: u.map(
        (_) => _.id === S.id ? { ..._, ...g } : _
      )
    }
  });
  return /* @__PURE__ */ s(ke, { children: [
    /* @__PURE__ */ s("label", { className: "writing-title-field", children: [
      /* @__PURE__ */ s("span", { className: "writing-sr-only", children: [
        d,
        "名称"
      ] }),
      /* @__PURE__ */ t(
        "input",
        {
          "aria-label": `${d}名称`,
          value: S.name,
          readOnly: n,
          onChange: (g) => $({ name: g.target.value })
        }
      )
    ] }),
    y(
      `${d}描述`,
      S.description,
      (g) => $({ description: g })
    )
  ] });
}
function ti({
  selection: e,
  disabled: r,
  closeDisabled: i,
  onSave: o,
  onClose: n
}) {
  const [a, b] = R({
    title: "",
    description: ""
  }), [c, l] = R(!1), [h, v] = R(""), N = z(!1), m = Oe(e), f = m ? At.find((w) => w.id === m).label : "章节";
  return /* @__PURE__ */ t(
    Re,
    {
      title: `添加${f}`,
      className: "writing-entry-dialog",
      closeDisabled: i || c,
      onClose: n,
      children: /* @__PURE__ */ s("div", { className: "writing-dialog-scroll", children: [
        /* @__PURE__ */ s(
          "form",
          {
            className: "writing-new-form",
            onSubmit: async (w) => {
              if (w.preventDefault(), !(r || N.current)) {
                N.current = !0, l(!0), v("");
                try {
                  await o(a) || v("保存未成功，输入已保留，请重试。");
                } catch (y) {
                  v(
                    y instanceof Error ? y.message : "保存失败，输入已保留。"
                  );
                } finally {
                  N.current = !1, l(!1);
                }
              }
            },
            children: [
              /* @__PURE__ */ s("label", { children: [
                f,
                "名称",
                /* @__PURE__ */ t(
                  "input",
                  {
                    "aria-label": `${f}名称`,
                    required: !0,
                    disabled: r || c,
                    value: a.title,
                    onChange: (w) => b({ ...a, title: w.target.value })
                  }
                )
              ] }),
              /* @__PURE__ */ s("label", { children: [
                m ? "描述" : "章纲（可稍后填写）",
                /* @__PURE__ */ t(
                  "textarea",
                  {
                    "aria-label": `${f}${m ? "描述" : "章纲"}`,
                    rows: 5,
                    disabled: r || c,
                    value: a.description,
                    onChange: (w) => b({ ...a, description: w.target.value })
                  }
                )
              ] }),
              /* @__PURE__ */ t(
                "button",
                {
                  className: "is-primary",
                  type: "submit",
                  disabled: r || c || !a.title.trim(),
                  children: "保存并打开"
                }
              )
            ]
          }
        ),
        h && /* @__PURE__ */ t("p", { className: "writing-error", role: "alert", children: h })
      ] })
    }
  );
}
function qt({
  document: e,
  savedDocument: r = e,
  selection: i,
  body: o,
  selectedCharacters: n
}) {
  const a = i.kind === "unit" ? Ce(e.units).byId.get(i.id)?.unit : void 0, b = Oe(i), c = i.kind === "section" && i.id === "chapters", l = i.kind === "section" && !!b, h = i.kind === "unit" && i.tab === "plan", N = !!$t(e, i, o).trim(), m = It(e, i) + (a ? h ? " · 本章剧情" : " · 正文" : "");
  let f = N ? "重写当前内容" : "生成当前内容";
  n ? f = "修改选中文字" : c ? f = e.units.length ? "添加章节" : "规划章节剧情" : l ? f = `${e.outline[b].length ? "更新" : "生成"}${m}` : i.kind === "section" && Se(i.id) && !N ? f = `生成${m}` : a && !h && !N && (f = "生成本章正文");
  const w = c ? e.units.length ? "append" : "generate_chapters" : a && !h && !N ? "generate_units" : l || h || !N ? "generate_section" : "propose_edit", y = _e(r, w, {
    section_id: h ? "chapter_plan" : b || (i.kind === "section" && Se(i.id) ? i.id : void 0),
    unit_id: a?.id,
    unit_ids: a ? [a.id] : void 0,
    mode: "single"
  });
  return {
    selected: a,
    entitySection: b,
    entityList: l,
    directory: c,
    chapterPlan: h,
    hasContent: N,
    label: m,
    primaryLabel: f,
    available: !y,
    reason: y,
    instruction: n ? "修改选中的文字，保留原意并使表达自然流畅。" : N ? "重写当前内容，保持作品设定和上下文一致。" : `生成${m}，参考作品已有设定。`,
    remaining: Ce(e.units).firstUnwritten >= 0
  };
}
function ni(e, r, i) {
  const { selection: o } = e, n = qt(e), a = { instruction: r };
  return i ? { action: "generate_units", extra: { ...a, mode: "continue" } } : n.directory ? e.document.units.length ? { action: "append", extra: { ...a, count: 1 } } : { action: "generate_chapters", extra: a } : n.entityList ? {
    action: "generate_section",
    extra: { ...a, section_id: n.entitySection }
  } : n.selected && n.chapterPlan && !n.hasContent ? {
    action: "generate_section",
    extra: {
      ...a,
      section_id: "chapter_plan",
      unit_id: n.selected.id
    }
  } : n.selected && !n.chapterPlan && !n.hasContent ? {
    action: "generate_units",
    extra: { ...a, mode: "single", unit_ids: [n.selected.id] }
  } : o.kind === "section" && Se(o.id) && !n.hasContent ? {
    action: "generate_section",
    extra: { ...a, section_id: o.id }
  } : (n.selected ? (a.unit_id = n.selected.id, n.chapterPlan && (a.section_id = "chapter_plan")) : (a.section_id = n.entitySection || (o.kind === "section" && Se(o.id) ? o.id : void 0), o.kind === "entity" && (a.entity_id = o.id)), a.instruction ||= n.instruction, { action: "propose_edit", extra: a });
}
function ii({
  document: e,
  savedDocument: r,
  onConfirmationChange: i,
  selection: o,
  disabled: n,
  body: a,
  selectedCharacters: b,
  onClearSelection: c,
  onAction: l,
  proposalPending: h,
  proposalReady: v,
  proposalPreview: N,
  running: m,
  onApply: f,
  onDiscard: w,
  directory: y,
  activeBatchIds: C
}) {
  const [d, u] = R(""), S = o.kind === "section" && o.id !== "chapters", [$, g] = R(
    String(vn)
  ), [_, I] = R(""), x = $ === "custom" ? /^\d+$/.test(_) ? Number(_) : Number.NaN : Number($), E = Sn(x), [U, q] = R(""), T = Be(
    () => _n(r.units),
    [r.units]
  ), H = T.slice(0, kn), Y = bt(
    r.units,
    r.preferences.planned_chapters
  ), j = bt(
    r.units,
    r.preferences.planned_chapters,
    U === "" ? void 0 : Number(U)
  ), te = _e(r, "append", {
    count: j.count
  }), ie = te ? "规划后续章节" : `规划第 ${j.start}—${j.end} 章`, G = Be(
    () => m && C?.length ? C.flatMap((p) => {
      const B = y.index.byId.get(p);
      return B ? [B] : [];
    }) : Nn(r.units, x),
    [r.units, x, m, C, y.index]
  ), [le, re] = R(!1), Q = z(!1), [X, P] = R(null), [se, fe] = R(""), we = {
    document: e,
    savedDocument: r,
    selection: o,
    body: a,
    selectedCharacters: b
  }, M = qt(we), ne = n || le || h, de = async (p, B = {}) => {
    if (ne || Q.current || _e(r, p, B)) return !1;
    Q.current = !0, re(!0);
    try {
      const A = await l(p, {
        instruction: d.trim(),
        ...B
      });
      return A && u(""), A;
    } finally {
      Q.current = !1, re(!1);
    }
  }, ae = (p, B = {}) => {
    if (ne || Q.current || _e(r, p, B))
      return;
    const A = Bn(r, p, B);
    A ? (P({ action: p, extra: B, impact: A }), fe(""), i(!0)) : de(p, B);
  }, be = () => {
    P(null), i(!1);
  }, pe = (p = !1, B = "") => {
    const { action: A, extra: L } = ni(
      we,
      [B, d.trim()].filter(Boolean).join(`
`),
      p
    );
    ae(
      A,
      p ? { ...L, count: x } : L
    );
  }, ue = !b && (S || M.directory || M.selected && !M.chapterPlan && M.hasContent);
  let K;
  !b && !M.chapterPlan && !M.entityList && !M.selected && (r.units.length || (K = {
    label: "生成大纲与剧情",
    action: "generate_outline",
    extra: {}
  }));
  const ge = K ? _e(r, K.action, K.extra) : "", oe = T.length > 0 && o.kind !== "entity" && !M.chapterPlan && !b, me = M.selected?.has_body && (M.selected.continuity_status === "pending" || M.selected.continuity_status === "raw_pending" || M.selected.dependency_stale), $e = (S || M.directory) && r.units.length > 0 && Y.count > 0, Z = oe || K || me || $e || ue;
  return /* @__PURE__ */ s("div", { className: "writing-controls", role: "group", "aria-label": "AI 创作", children: [
    !b && /* @__PURE__ */ t("p", { className: "writing-ai-current", "aria-label": "当前 AI 目标", children: M.label }),
    b > 0 && /* @__PURE__ */ s("div", { className: "writing-ai-target", children: [
      /* @__PURE__ */ t("span", { children: "修改选中文字" }),
      /* @__PURE__ */ s("div", { className: "writing-row", children: [
        /* @__PURE__ */ s("small", { children: [
          b,
          " 字"
        ] }),
        /* @__PURE__ */ t("button", { disabled: h, onClick: c, children: "清除选区" })
      ] })
    ] }),
    !h && /* @__PURE__ */ s("label", { children: [
      /* @__PURE__ */ s("span", { children: [
        "创作要求 ",
        /* @__PURE__ */ t("small", { children: "可选" })
      ] }),
      /* @__PURE__ */ t(
        "textarea",
        {
          "aria-label": "创作要求",
          rows: 4,
          disabled: ne,
          placeholder: "希望怎么写，或怎么改？",
          value: d,
          onChange: (p) => u(p.target.value)
        }
      )
    ] }),
    h ? /* @__PURE__ */ s("section", { className: "writing-proposal-preview", "aria-label": "AI 修改建议", children: [
      /* @__PURE__ */ s("div", { className: "writing-row", children: [
        /* @__PURE__ */ t("h4", { children: "修改建议" }),
        /* @__PURE__ */ t("span", { role: "status", children: v ? "等待应用" : m ? "正在生成…" : "未完成" })
      ] }),
      /* @__PURE__ */ t(
        "div",
        {
          className: "writing-proposal-text",
          "aria-live": "off",
          "data-writing-stream-target": "proposal",
          children: N || (m ? "正在准备内容…" : "生成未完成，原文已保留。")
        }
      ),
      /* @__PURE__ */ s("div", { className: "writing-proposal-actions", children: [
        /* @__PURE__ */ t(
          "button",
          {
            className: "is-primary",
            disabled: n || !v,
            onClick: f,
            children: "应用修改"
          }
        ),
        /* @__PURE__ */ t("button", { disabled: n, onClick: w, children: "丢弃建议" })
      ] })
    ] }) : /* @__PURE__ */ s(ke, { children: [
      Z && /* @__PURE__ */ s("section", { className: "writing-ai-next", "aria-label": "接下来", children: [
        oe && /* @__PURE__ */ s(
          "section",
          {
            className: "writing-primary-action",
            "aria-label": "后续剧情同步",
            children: [
              /* @__PURE__ */ s("div", { className: "writing-ai-section-heading", children: [
                /* @__PURE__ */ s("span", { children: [
                  /* @__PURE__ */ t(rn, { size: 14 }),
                  "后续剧情"
                ] }),
                /* @__PURE__ */ s("small", { children: [
                  T.length,
                  " 章待同步"
                ] })
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  className: "is-primary",
                  disabled: ne,
                  onClick: () => ae("generate_chapters", {
                    unit_ids: H.map(({ unit: p }) => p.id)
                  }),
                  children: [
                    "同步后续剧情 ",
                    /* @__PURE__ */ t(Le, { size: 15 })
                  ]
                }
              ),
              /* @__PURE__ */ s("small", { className: "writing-batch-range", children: [
                Ge(T),
                T.length > H.length ? ` · 本批 ${H.length} 章` : ""
              ] })
            ]
          }
        ),
        K && !b && /* @__PURE__ */ s("div", { className: "writing-ai-actions writing-primary-action", children: [
          /* @__PURE__ */ s(
            "button",
            {
              className: "is-primary",
              disabled: ne || !!ge,
              title: ge || void 0,
              onClick: () => ae(K.action, K.extra),
              children: [
                K.label,
                /* @__PURE__ */ t(Le, { size: 15, "aria-hidden": "true" })
              ]
            }
          ),
          ge && /* @__PURE__ */ t("p", { className: "writing-ai-note", children: ge })
        ] }),
        me && /* @__PURE__ */ s("details", { className: "writing-ai-more", open: !oe, children: [
          /* @__PURE__ */ t("summary", { children: "整理本章衔接" }),
          /* @__PURE__ */ s("div", { className: "writing-primary-action", children: [
            /* @__PURE__ */ t("p", { className: "writing-ai-note", children: M.selected?.continuity_status === "raw_pending" ? "正文已保存，可继续写作。" : "正文已保存，补充剧情衔接后再继续。" }),
            /* @__PURE__ */ t(
              "button",
              {
                className: "is-primary",
                disabled: ne,
                onClick: () => ae("retry_continuity", {
                  unit_id: M.selected.id,
                  expected_unit_version_id: M.selected.version_id
                }),
                children: "整理本章衔接"
              }
            )
          ] })
        ] }),
        $e && /* @__PURE__ */ s(
          "details",
          {
            className: "writing-ai-more",
            open: !ue && !oe && !me,
            children: [
              /* @__PURE__ */ t("summary", { children: "规划更多章节" }),
              /* @__PURE__ */ s("div", { className: "writing-plan-more", children: [
                /* @__PURE__ */ s("div", { className: "writing-ai-section-heading", children: [
                  /* @__PURE__ */ t("span", { children: "章节规划" }),
                  /* @__PURE__ */ s("small", { children: [
                    r.units.length,
                    r.preferences.planned_chapters ? ` / ${r.preferences.planned_chapters}` : "",
                    " ",
                    "章"
                  ] })
                ] }),
                /* @__PURE__ */ s("label", { className: "writing-count-field", children: [
                  /* @__PURE__ */ t("span", { children: "本批剧情" }),
                  /* @__PURE__ */ t(
                    "input",
                    {
                      type: "number",
                      min: 1,
                      max: Y.count,
                      "aria-label": "追加剧情章数",
                      value: U,
                      placeholder: String(Y.count),
                      disabled: ne,
                      onChange: (p) => q(p.target.value)
                    }
                  )
                ] }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    disabled: ne || !!te,
                    title: te || void 0,
                    onClick: () => ae("append", { count: j.count }),
                    children: ie
                  }
                ),
                te && /* @__PURE__ */ t("p", { className: "writing-ai-note", children: te })
              ] })
            ]
          }
        ),
        ue && /* @__PURE__ */ s("details", { className: "writing-ai-more", open: !oe && !me, children: [
          /* @__PURE__ */ t("summary", { children: "继续写正文" }),
          /* @__PURE__ */ s(
            "section",
            {
              className: "writing-continuation",
              "aria-label": "正文批量生成",
              children: [
                /* @__PURE__ */ t("h4", { className: "writing-ai-section-title", children: "继续写正文" }),
                /* @__PURE__ */ s("label", { className: "writing-count-field", children: [
                  /* @__PURE__ */ t("span", { children: "本批正文" }),
                  /* @__PURE__ */ s(
                    "select",
                    {
                      "aria-label": "本批正文数量",
                      disabled: ne,
                      value: $,
                      onChange: (p) => g(p.target.value),
                      children: [
                        [1, 3, 5, 10, 20, 50, 100].map((p) => /* @__PURE__ */ s("option", { value: p, children: [
                          "最多 ",
                          p,
                          " 章"
                        ] }, p)),
                        /* @__PURE__ */ t("option", { value: "custom", children: "自定义" })
                      ]
                    }
                  )
                ] }),
                $ === "custom" && /* @__PURE__ */ s("label", { className: "writing-count-field writing-custom-batch", children: [
                  /* @__PURE__ */ t("span", { children: "正文章数" }),
                  /* @__PURE__ */ t(
                    "input",
                    {
                      "aria-label": "自定义正文章数",
                      inputMode: "numeric",
                      value: _,
                      placeholder: `1—${Cn}`,
                      disabled: ne,
                      "aria-invalid": !!E,
                      onChange: (p) => I(p.target.value)
                    }
                  )
                ] }),
                E && /* @__PURE__ */ t("small", { className: "writing-ai-note", role: "alert", children: E }),
                !E && G.length > 0 && /* @__PURE__ */ t("small", { className: "writing-batch-range", children: Ge(G) }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    className: !oe && !me ? "is-primary" : void 0,
                    disabled: ne || !!E || !M.remaining || !!_e(r, "generate_units", {
                      mode: "continue",
                      count: x
                    }),
                    title: _e(r, "generate_units", {
                      mode: "continue",
                      count: x
                    }) || void 0,
                    onClick: () => pe(!0),
                    children: [
                      "生成本批正文",
                      /* @__PURE__ */ t(Le, { size: 14, "aria-hidden": "true" })
                    ]
                  }
                )
              ]
            }
          )
        ] })
      ] }),
      (!M.directory || !M.available) && /* @__PURE__ */ s(
        "details",
        {
          className: "writing-ai-more",
          open: !Z || b > 0,
          children: [
            /* @__PURE__ */ t("summary", { children: "修改当前内容" }),
            /* @__PURE__ */ s("section", { className: "writing-ai-revision", "aria-label": "内容修改", children: [
              !M.directory && !M.entityList && M.hasContent && /* @__PURE__ */ t("div", { className: "writing-quick-actions", "aria-label": "快捷修改", children: [
                {
                  label: "润色",
                  instruction: "润色表达，保留原意与事实。"
                },
                {
                  label: "扩写",
                  instruction: "扩写细节，保持人物和情节一致。"
                },
                {
                  label: "精简",
                  instruction: "精简冗余表达，保留关键信息。"
                }
              ].map((p) => /* @__PURE__ */ t(
                "button",
                {
                  disabled: ne || !M.available,
                  onClick: () => pe(!1, p.instruction),
                  children: p.label
                },
                p.label
              )) }),
              /* @__PURE__ */ t("div", { className: "writing-ai-actions", children: !M.directory && (!S || M.hasContent) && /* @__PURE__ */ t(
                "button",
                {
                  className: K && !b ? void 0 : "is-primary",
                  disabled: ne || !M.available,
                  onClick: () => pe(),
                  children: b ? "修改选中文字" : M.hasContent && !M.directory && !M.entityList ? "生成修改建议" : M.primaryLabel
                }
              ) }),
              !M.available && /* @__PURE__ */ t("p", { className: "writing-ai-note", children: M.reason })
            ] })
          ]
        }
      )
    ] }),
    X && /* @__PURE__ */ t(
      Lt,
      {
        title: "确认更新范围",
        description: X.impact,
        confirmLabel: "确认更新",
        pending: le,
        disabled: ne,
        error: se,
        onClose: () => {
          Q.current || be();
        },
        onConfirm: async () => {
          await de(X.action, X.extra) ? be() : Q.current || fe("更新未成功，原内容已保留，请重试。");
        }
      }
    )
  ] });
}
function ri({
  timing: e
}) {
  const [r] = R(Date.now), i = hn(!0), o = Ln(
    Math.max(0, i - (e?.startedAt || r))
  ), n = e?.source === "server" ? `已用 ${o}` : `本次查看已用 ${o}`;
  return /* @__PURE__ */ s("span", { className: "writing-generation-clock", role: "timer", "aria-live": "off", children: [
    /* @__PURE__ */ t(an, { size: 13, "aria-hidden": "true" }),
    n
  ] });
}
function si({
  snapshot: e,
  running: r,
  generationTiming: i,
  children: o
}) {
  r && e?.document.status !== "running" && (e = null);
  const n = i && i.workAssetId === e?.work_asset_id && i.runId === e.run_id && i.requestId === e.request_id ? i : null;
  if (!r) return null;
  const a = e?.checkpoint, b = An(e), c = Number(a?.target) || 0, l = Math.max(
    0,
    Math.min(c, Number(a?.completed) || 0)
  );
  return /* @__PURE__ */ s("div", { className: "writing-generation-progress", children: [
    /* @__PURE__ */ s(
      "span",
      {
        className: "writing-generation-task",
        role: "status",
        title: Je(e),
        children: [
          /* @__PURE__ */ t(sn, { size: 14, className: "ws-spin", "aria-hidden": "true" }),
          /* @__PURE__ */ t("span", { children: Je(e) })
        ]
      }
    ),
    /* @__PURE__ */ t(
      ri,
      {
        timing: n
      },
      `${e?.work_asset_id}:${e?.run_id}:${e?.request_id}`
    ),
    (b || c > 1) && /* @__PURE__ */ t("span", { className: `writing-generation-count${b ? " is-planning" : ""}`, children: b || `已完成 ${l}/${c}` }),
    o
  ] });
}
function ai({
  snapshot: e,
  inline: r = !1,
  preview: i,
  generationTiming: o,
  running: n,
  busy: a,
  readonly: b,
  error: c,
  conflicted: l,
  reloadDisabled: h,
  onReload: v,
  onRetry: N,
  onStop: m
}) {
  const [f, w] = R(!1), [y, C] = R(!1), u = (e?.document.units.filter((x) => x.continuity_status === "raw_pending") || []).map((x) => `${x.title}：${x.continuity_findings?.find((E) => E.code === "continuity_generation")?.message || "剧情衔接尚未整理完成，可在写作工具中重新整理。"}`).join(`
`), S = c || (n ? "" : u), $ = Wt(e), g = $ && e ? _e(e.document, $.action, $.extra) : "", _ = e?.document.status === "stopped" && !!(e.checkpoint?.history_total && (e.checkpoint.history_completed || 0) < e.checkpoint.history_total), I = e?.checkpoint?.phase === "continuity" && !_ ? "正文已保存，衔接整理未完成" : `${Je(e)}未完成`;
  return /* @__PURE__ */ s("div", { className: `writing-feedback${r ? " is-title-status" : ""}`, children: [
    /* @__PURE__ */ t(
      si,
      {
        snapshot: e,
        preview: i,
        running: n,
        generationTiming: o,
        children: n && /* @__PURE__ */ s(
          "button",
          {
            disabled: a || b || !e?.run_id || e.document.status !== "running",
            onClick: () => {
              m();
            },
            children: [
              /* @__PURE__ */ t(on, { size: 13 }),
              "停止生成"
            ]
          }
        )
      }
    ),
    S && !l && /* @__PURE__ */ s("div", { role: "alert", className: "writing-error", children: [
      /* @__PURE__ */ t(cn, { size: 15, "aria-hidden": "true" }),
      /* @__PURE__ */ t("p", { children: c ? $ ? I : "本次操作未完成" : "正文已保存，剧情衔接待整理" }),
      /* @__PURE__ */ t("button", { onClick: () => C(!0), children: "查看原因" }),
      !$ && /* @__PURE__ */ t("button", { disabled: h, onClick: () => {
        v();
      }, children: "刷新状态" })
    ] }),
    y && S && /* @__PURE__ */ t(Re, { title: "未完成原因", onClose: () => C(!1), children: /* @__PURE__ */ s("div", { className: "writing-dialog-scroll", children: [
      /* @__PURE__ */ t("p", { className: "writing-error-detail", children: S }),
      /* @__PURE__ */ s("div", { className: "writing-actions", children: [
        /* @__PURE__ */ t("button", { onClick: () => C(!1), children: "返回编辑" }),
        /* @__PURE__ */ t(
          "button",
          {
            disabled: h,
            onClick: async () => {
              await v(), C(!1);
            },
            children: "刷新状态"
          }
        )
      ] })
    ] }) }),
    l && /* @__PURE__ */ s("div", { role: "alert", className: "writing-error", children: [
      /* @__PURE__ */ t("p", { children: "作品已在其他窗口更新。当前未保存内容已保留，请先复制需要保留的修改。" }),
      /* @__PURE__ */ t("button", { disabled: a, onClick: () => w(!0), children: "载入最新版" })
    ] }),
    f && /* @__PURE__ */ t(
      Re,
      {
        title: "载入最新版",
        closeDisabled: a,
        onClose: () => w(!1),
        children: /* @__PURE__ */ s("div", { className: "writing-dialog-scroll", children: [
          /* @__PURE__ */ t("p", { children: "载入最新版将放弃当前未保存修改，请先复制需要保留的内容。" }),
          /* @__PURE__ */ s("div", { className: "writing-actions", children: [
            /* @__PURE__ */ t(
              "button",
              {
                disabled: a,
                onClick: async () => {
                  await v(), w(!1);
                },
                children: "放弃修改并载入"
              }
            ),
            /* @__PURE__ */ t("button", { disabled: a, onClick: () => w(!1), children: "保留编辑" })
          ] })
        ] })
      }
    ),
    e && $ && /* @__PURE__ */ s("div", { className: "writing-progress", children: [
      (_ || !c) && /* @__PURE__ */ t("span", { children: _ ? `前文已整理 ${e.checkpoint?.history_completed || 0}/${e.checkpoint?.history_total}` : I }),
      /* @__PURE__ */ t(
        "button",
        {
          disabled: a || b || n || l || !!g,
          title: g || void 0,
          onClick: N,
          children: _ ? "继续整理" : e?.checkpoint?.action === "generate_units" ? "继续原批次" : "重试这一步"
        }
      ),
      g && /* @__PURE__ */ t("small", { children: g })
    ] })
  ] });
}
function oi({
  document: e,
  selection: r,
  disabled: i,
  mutationDisabled: o,
  onSelect: n,
  onAdd: a,
  chapterOrder: b,
  directory: c
}) {
  const l = z(null), [h, v] = R(0), [N, m] = R(400), f = Be(() => [...c.rows].reverse(), [c.rows]), w = c.index.byId.get(c.focus.id), y = w ? w.ordinal - 1 : 0;
  Ne(() => {
    const S = l.current;
    if (!S) return;
    const $ = new ResizeObserver(() => m(S.clientHeight));
    return $.observe(S), () => $.disconnect();
  }, []), Ne(() => {
    l.current && (l.current.scrollTop = 0);
  }, [c.query]), Ne(() => {
    l.current && (l.current.scrollTop = y * Pe);
  }, [c.focus, y]);
  const C = $n(f.length, h, N), d = Ze, u = { kind: "section", id: "chapters" };
  return /* @__PURE__ */ s("nav", { className: "writing-nav", "aria-label": "创作目录", children: [
    /* @__PURE__ */ s(
      "button",
      {
        disabled: i,
        "aria-current": r?.kind !== "unit" && !(r?.kind === "section" && r.id === "chapters") ? "page" : void 0,
        onClick: () => n({ kind: "section", id: "overview" }),
        children: [
          /* @__PURE__ */ t(ln, { size: 16 }),
          /* @__PURE__ */ t("span", { children: "大纲" })
        ]
      }
    ),
    /* @__PURE__ */ s("div", { className: "writing-unit-nav", "aria-label": d.directory, children: [
      /* @__PURE__ */ s("div", { className: "writing-directory-heading", children: [
        /* @__PURE__ */ s(
          "button",
          {
            className: "writing-directory-link",
            disabled: i || !!xe(e, u),
            title: xe(e, u) || void 0,
            "aria-current": r?.kind === "section" && r.id === "chapters" ? "page" : void 0,
            onClick: () => n(u),
            children: [
              /* @__PURE__ */ t("span", { children: d.directory }),
              /* @__PURE__ */ t("small", { children: c.index.canonical.length })
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            className: "writing-add-unit",
            "aria-label": `添加${d.append}`,
            title: `添加${d.append}`,
            disabled: i || o,
            onClick: () => a(u),
            children: /* @__PURE__ */ t(Xe, { size: 15 })
          }
        )
      ] }),
      /* @__PURE__ */ s("div", { className: "writing-chapter-tools", children: [
        /* @__PURE__ */ t(
          "input",
          {
            "aria-label": "搜索章节标题",
            placeholder: "查找章节名或章号",
            value: c.query,
            disabled: i,
            onChange: (S) => c.search(S.target.value)
          }
        ),
        c.query && /* @__PURE__ */ s("small", { children: [
          f.length,
          " 个匹配章节"
        ] })
      ] }),
      /* @__PURE__ */ s(
        "div",
        {
          ref: l,
          className: "writing-chapter-viewport",
          "aria-label": "章节目录列表",
          role: "list",
          tabIndex: 0,
          onScroll: (S) => v(S.currentTarget.scrollTop),
          onKeyDown: (S) => {
            if (S.altKey || S.ctrlKey || S.metaKey || !f.length)
              return;
            const $ = S.target instanceof Element ? Number(
              S.target.closest("[data-chapter-index]")?.dataset.chapterIndex ?? -1
            ) : -1, g = $ < 0 ? Math.floor(h / Pe) : $, _ = Math.max(
              1,
              Math.floor(N / Pe)
            ), I = {
              ArrowUp: g - 1,
              ArrowDown: g + 1,
              Home: 0,
              End: f.length - 1,
              PageUp: g - _,
              PageDown: g + _
            };
            if (!(S.key in I)) return;
            S.preventDefault();
            const x = Math.max(
              0,
              Math.min(f.length - 1, I[S.key])
            );
            S.currentTarget.scrollTop = x * Pe, v(S.currentTarget.scrollTop), requestAnimationFrame(() => {
              l.current?.querySelector(
                `[data-chapter-index="${x}"] > button:first-child`
              )?.focus();
            });
          },
          children: [
            /* @__PURE__ */ t(
              "div",
              {
                className: "writing-chapter-window",
                style: { height: C.height },
                children: c.rows.slice(C.start, C.end).map((S, $) => {
                  const { unit: g } = S, _ = {
                    kind: "unit",
                    id: g.id,
                    tab: "body"
                  }, I = xe(e, _);
                  return /* @__PURE__ */ s(
                    "div",
                    {
                      className: "writing-nav-entry",
                      role: "listitem",
                      "aria-posinset": C.start + $ + 1,
                      "aria-setsize": f.length,
                      "data-chapter-index": C.start + $,
                      style: {
                        position: "absolute",
                        top: (C.start + $) * Pe,
                        height: Pe
                      },
                      ...b.itemProps(g.id),
                      children: [
                        /* @__PURE__ */ t(
                          "button",
                          {
                            disabled: i || !!I,
                            title: I || void 0,
                            "aria-label": `${S.label}：${g.title}`,
                            "aria-current": r?.kind === "unit" && r.id === g.id ? "page" : void 0,
                            onClick: () => n(_),
                            children: /* @__PURE__ */ s("span", { children: [
                              /* @__PURE__ */ s("span", { className: "writing-nav-meta", children: [
                                /* @__PURE__ */ t("small", { children: S.label }),
                                /* @__PURE__ */ t("small", { className: g.has_body ? "is-written" : void 0, children: Et(g) })
                              ] }),
                              /* @__PURE__ */ t("strong", { title: g.title, children: g.title })
                            ] })
                          }
                        ),
                        /* @__PURE__ */ t(
                          Ot,
                          {
                            order: b,
                            id: g.id,
                            title: g.title
                          }
                        )
                      ]
                    },
                    g.id || S.ordinal
                  );
                })
              }
            ),
            !f.length && /* @__PURE__ */ t("p", { className: "writing-chapter-empty", children: c.query ? "没有匹配的章节" : "暂无章节" })
          ]
        }
      )
    ] })
  ] });
}
const ci = {
  pending: "等待中",
  running: "运行中",
  waiting: "等待处理",
  success: "已完成",
  fail: "失败",
  canceled: "已停止"
};
function li({
  projectId: e,
  canvasId: r,
  workAssetId: i,
  activeRunId: o,
  busy: n,
  readonly: a,
  commandError: b,
  onStop: c,
  onClose: l
}) {
  const [h, v] = R([]), [N, m] = R(!1), [f, w] = R(!1), [y, C] = R(""), [d, u] = R(!1), [S, $] = R(!1), g = z(!1), _ = z(0), I = z(!1), x = z(!0), E = ee(
    async (T = !1) => {
      if (!I.current) {
        I.current = !0, w(!0);
        try {
          const H = T ? _.current : 0, Y = await fn({
            projectId: e,
            canvasId: r,
            workAssetId: i,
            beforeId: H
          });
          if (!x.current) return;
          v(
            (j) => T ? [
              ...j,
              ...Y.items.filter(
                (te) => !j.some((ie) => ie.id === te.id)
              )
            ] : Y.items
          ), _.current = Y.beforeId, m(
            Y.hasMore && Y.beforeId > 0 && Y.beforeId !== H
          ), C("");
        } catch (H) {
          x.current && C(H instanceof Error ? H.message : "读取运行记录失败");
        } finally {
          I.current = !1, x.current && w(!1);
        }
      }
    },
    [r, e, i]
  );
  Ne(() => (x.current = !0, E(), () => {
    x.current = !1;
  }), [E, o]);
  const U = async () => {
    if (!(n || a || g.current)) {
      g.current = !0, u(!0), $(!0);
      try {
        await c(), await E();
      } catch (T) {
        C(T instanceof Error ? T.message : "停止运行失败");
      } finally {
        g.current = !1, u(!1);
      }
    }
  }, q = y || (S && !d ? b : "");
  return /* @__PURE__ */ t(
    Re,
    {
      title: "运行记录",
      className: "writing-runs-dialog",
      closeDisabled: d,
      onClose: l,
      children: /* @__PURE__ */ s("div", { className: "writing-dialog-scroll", children: [
        /* @__PURE__ */ t("div", { className: "writing-actions", children: /* @__PURE__ */ t("button", { disabled: f || d, onClick: () => {
          E();
        }, children: "刷新" }) }),
        q && /* @__PURE__ */ t("p", { role: "alert", className: "writing-error", children: q }),
        h.map((T) => /* @__PURE__ */ s("article", { className: "writing-run-entry", children: [
          /* @__PURE__ */ s("div", { className: "writing-row", children: [
            /* @__PURE__ */ t("strong", { children: In(T.action) }),
            /* @__PURE__ */ t("span", { className: "writing-run-status", children: ci[Dn(T.status)] })
          ] }),
          /* @__PURE__ */ t("p", { className: "writing-run-time", children: Ct(T.created_at || T.updated_at) }),
          T.checkpoint && T.checkpoint.target > 0 && /* @__PURE__ */ s("p", { className: "writing-run-progress", children: [
            "已完成 ",
            T.checkpoint.completed,
            "/",
            T.checkpoint.target
          ] }),
          T.instruction && /* @__PURE__ */ t("p", { className: "writing-run-instruction", children: T.instruction }),
          T.error && /* @__PURE__ */ t("p", { className: "writing-error", children: T.error }),
          T.id === o && On(T.status) && /* @__PURE__ */ t(
            "button",
            {
              disabled: n || a || d,
              onClick: () => {
                U();
              },
              children: d ? "正在停止…" : "停止本次运行"
            }
          )
        ] }, T.id)),
        !h.length && !f && /* @__PURE__ */ t("p", { children: "暂无运行记录" }),
        f && /* @__PURE__ */ t("p", { role: "status", children: "正在读取记录…" }),
        N && /* @__PURE__ */ t(
          "button",
          {
            disabled: f || d,
            onClick: () => {
              E(!0);
            },
            children: "加载更多"
          }
        )
      ] })
    }
  );
}
function di(e, r) {
  const i = Be(() => Ce(e), [e]), [o, n] = R(""), [a, b] = R(0), [c, l] = R({
    id: "",
    revision: 0
  }), h = Be(
    () => En(i, o),
    [i, o]
  ), v = ee(
    (d) => {
      const u = i.byId.get(d);
      return u ? (n(""), b(
        Math.floor(
          (i.canonical.length - u.ordinal) / Ee
        )
      ), l((S) => ({ id: d, revision: S.revision + 1 })), !0) : !1;
    },
    [i]
  ), N = r?.kind === "unit" ? r.id : "", m = i.byId.get(N)?.ordinal || 0, f = `${N}:${m}`, [w, y] = R(""), C = ee((d) => {
    n(d), b(0);
  }, []);
  return f !== w && (y(f), N && v(N)), {
    index: i,
    rows: h,
    query: o,
    search: C,
    locate: v,
    focus: c,
    page: Bt(h, a),
    setPage: b,
    byNumber: (d) => {
      if (/^\d+$/.test(d.trim()))
        return i.canonical[Number(d) - 1];
    }
  };
}
function ui(e) {
  return [...e].reverse();
}
function gi(e, r, i, o, n = "reversed") {
  const a = zn(
    e,
    r,
    i,
    n === "canonical" ? o : o === "before" ? "after" : "before",
    (b) => b.id
  );
  return a.every((b, c) => b === e[c]) ? e : a;
}
function hi({
  disabled: e,
  reason: r,
  getDocument: i,
  flush: o,
  onSave: n
}) {
  const [a, b] = R(!1), [c, l] = R(null), h = z(""), [v, N] = R(""), m = z(!1), f = () => {
    h.current = "", N(""), l(null);
  }, w = async (C, d, u, S) => {
    if (e || m.current || C === d) return !1;
    m.current = !0, b(!0), f();
    try {
      if (!await o()) return !1;
      const $ = i();
      if (!$) return !1;
      const g = gi(
        $.units,
        C,
        d,
        u,
        S
      );
      return g === $.units ? !1 : await n({ ...$, units: g });
    } finally {
      m.current = !1, b(!1);
    }
  }, y = e || a;
  return {
    pending: a,
    itemProps: (C, d = "reversed") => ({
      draggable: !y && !!C,
      "data-dragging": !!C && v === C || void 0,
      onDragStart: (u) => {
        if (y || !C || u.target instanceof Element && u.target.closest("input,textarea,select,[contenteditable=true],[data-writing-drag-ignore]")) {
          u.preventDefault();
          return;
        }
        h.current = C, N(C), u.dataTransfer.effectAllowed = "move", u.dataTransfer.setData("text/plain", C);
      },
      onDragEnd: f,
      "data-drop": c?.id === C ? c.placement : void 0,
      onDragOver: (u) => {
        if (y || !h.current || h.current === C) return;
        u.preventDefault(), u.dataTransfer.dropEffect = "move";
        const S = u.currentTarget.getBoundingClientRect();
        l({
          id: C,
          placement: u.clientY < S.top + S.height / 2 ? "before" : "after"
        });
      },
      onDragLeave: (u) => {
        u.currentTarget.contains(u.relatedTarget) || l(null);
      },
      onDrop: (u) => {
        if (y || !h.current) return;
        u.preventDefault();
        const S = u.currentTarget.getBoundingClientRect();
        return w(
          h.current,
          C,
          u.clientY < S.top + S.height / 2 ? "before" : "after",
          d
        );
      }
    }),
    handleProps: (C, d = "reversed") => ({
      disabled: y || !C,
      title: y ? r || "正在保存章节顺序" : "拖动排序，或按 Alt + ↑ / ↓ 调整位置",
      onKeyDown: (u) => {
        if (!u.altKey || !["ArrowUp", "ArrowDown"].includes(u.key) || (u.preventDefault(), y)) return;
        const S = i()?.units || [], $ = d === "canonical" ? S : ui(S), g = $.findIndex((I) => I.id === C), _ = $[g + (u.key === "ArrowUp" ? -1 : 1)];
        if (_)
          return w(
            C,
            _.id,
            u.key === "ArrowUp" ? "before" : "after",
            d
          );
      }
    })
  };
}
const fi = {
  preferences: "phase:preferences",
  direction: "phase:direction",
  characters: "phase:characters",
  background: "phase:background",
  chapters: "phase:chapters"
};
function pi(e, r, i, o) {
  const n = o?.action === "generate_outline" ? o.phase : void 0, a = r.kind === "section" && r.id !== "chapters" && n && fi[n] || null;
  return !i || n && i.phase !== n ? a : mi(e, r, i, o) || a;
}
function mi(e, r, i, o) {
  const n = i.active_field.replace(/\[(\d+)\]/g, ".$1");
  if (n.startsWith("preferences.")) return r.kind === "section" ? "preferences" : null;
  if (!n || n === "replacement" || r.kind === "entity")
    return null;
  if (r.kind === "unit") {
    const h = r.tab === "plan";
    if (i.unit_id === r.id && n === (h ? "plan" : "body") && (!h || i.section_id === "chapter_plan"))
      return `unit:${r.id}:${h ? "plan" : "body"}`;
  }
  const a = /^units\.(\d+)\.(title|plan)$/.exec(n);
  if (a) {
    const h = Number(a[1]), v = o?.action === "generate_chapters" && o.unit_ids.length ? Ce(e.units).byId.get(
      o.unit_ids[h]
    )?.ordinal : h + (o?.action === "append" ? e.units.length : 0) + 1;
    return v === void 0 ? null : r.kind === "section" ? `chapter:${v - 1}` : r.kind === "unit" && r.tab === "plan" && e.units[v - 1]?.id === r.id ? `unit:${r.id}:plan` : null;
  }
  if (r.kind !== "section" || r.id === "chapters") return null;
  const b = n.startsWith("outline.") ? n.slice(8) : n === "content" ? i.section_id : void 0;
  if (b && Se(b)) return `outline:${b}`;
  const c = /^outline\.(characters|locations|props)\.(\d+)\./.exec(n);
  if (c) return `outline:${c[1]}:${c[2]}`;
  const l = /^entities\.(\d+)\./.exec(n);
  return l && i.section_id ? `outline:${i.section_id}:${l[1]}` : null;
}
function kt({
  scope: e,
  target: r,
  revision: i,
  enabled: o = r !== null,
  forceFollow: n = !1
}) {
  const a = z(null), b = z(null), c = z({ scope: "", following: !0 }), [l, h] = R({ scope: "", following: !0 }), v = ee((y) => {
    c.current.following !== y && (c.current = { ...c.current, following: y }, h(c.current));
  }, []), N = ee(() => {
    n || v(!1);
  }, [n, v]), m = z(r), f = z(null), w = o;
  return De(() => {
    m.current = r, f.current?.();
  }, [r, i]), De(() => {
    if (c.current.scope !== e && (c.current = { scope: e, following: !0 }, h(c.current)), !w) return;
    n && v(!0);
    const y = a.current, C = b.current;
    if (!y || !C) return;
    let d = null, u = "", S = "", $ = "", g = null, _ = 0, I = 0, x = null;
    const E = () => {
      if (n) return y;
      let P = y;
      for (; P && !/auto|scroll/.test(getComputedStyle(P).overflowY); )
        P = P.parentElement;
      return P;
    }, U = () => {
      const P = m.current;
      return P === null ? null : C.querySelector(
        `[data-writing-stream-target="${CSS.escape(P)}"]`
      );
    }, q = () => {
      const P = U();
      return !P || !d ? null : Math.max(
        0,
        Math.min(
          d.scrollHeight - d.clientHeight,
          d.scrollTop + P.getBoundingClientRect().bottom - d.getBoundingClientRect().top - d.clientTop - d.clientHeight + 20
        )
      );
    }, T = () => {
      g === null && (g = requestAnimationFrame(() => {
        if (g = null, Q(), !d || !n && !c.current.following) return;
        const P = q();
        P !== null && (d.scrollTop = P, _ = d.scrollTop, I = d.scrollHeight);
      }));
    }, H = () => {
      v(!1);
    }, Y = () => {
      if (!d) return;
      const P = q();
      (P !== null && Math.abs(d.scrollTop - P) <= 2 || d.scrollHeight - d.clientHeight - d.scrollTop <= 2) && (v(!0), T());
    }, j = () => {
      if (d !== E()) {
        Q();
        return;
      }
      if (!d) return;
      if (n) {
        T();
        return;
      }
      const P = d.scrollTop, se = d.scrollHeight, fe = se < I && P < _ && Math.abs(P - Math.max(0, se - d.clientHeight)) <= 2;
      P < _ && !fe ? H() : P > _ && Y(), fe && c.current.following && T(), _ = P, I = se;
    }, te = (P) => {
      if (n) {
        P.ctrlKey || P.preventDefault();
        return;
      }
      P.deltaY < 0 ? H() : P.deltaY > 0 && Y();
    }, ie = (P) => {
      x = P.touches[0]?.clientY ?? null;
    }, G = (P) => {
      if (n) {
        P.preventDefault();
        return;
      }
      const se = P.touches[0]?.clientY;
      se !== void 0 && x !== null && se > x ? H() : se !== void 0 && x !== null && se < x && Y(), x = se ?? null;
    }, le = (P) => {
      if (n) {
        !(P.target instanceof Element && P.target.closest("input, textarea, select, [contenteditable=true]")) && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End", " "].includes(P.key) && P.preventDefault();
        return;
      }
      ["ArrowUp", "PageUp", "Home"].includes(P.key) || P.key === " " && P.shiftKey ? H() : ["ArrowDown", "PageDown", "End", " "].includes(P.key) && Y();
    }, re = () => {
      d && (d.removeEventListener("scroll", j), d.removeEventListener("wheel", te), d.removeEventListener("touchstart", ie), d.removeEventListener("touchmove", G), d.removeEventListener("keydown", le), d.style.overflowAnchor = u, n && (d.style.overflowY = S, d.style.scrollbarGutter = $), d !== y && X.unobserve(d));
    }, Q = () => {
      const P = E();
      P !== d && (re(), d = P, d && (_ = d.scrollTop, I = d.scrollHeight, u = d.style.overflowAnchor, d.style.overflowAnchor = "none", n && (S = d.style.overflowY, $ = d.style.scrollbarGutter, d.style.scrollbarGutter = "stable", d.style.overflowY = "hidden"), d.addEventListener("scroll", j, { passive: !0 }), d.addEventListener("wheel", te, { passive: !n }), d.addEventListener("touchstart", ie, { passive: !0 }), d.addEventListener("touchmove", G, { passive: !n }), d.addEventListener("keydown", le), X.observe(d)));
    }, X = new ResizeObserver(T);
    return X.observe(C), X.observe(y), Q(), f.current = () => {
      const P = d;
      Q(), d && d === P && !c.current.following && (d.scrollTop = _), d && (_ = d.scrollTop), T();
    }, T(), () => {
      f.current = null, re(), X.disconnect(), g !== null && cancelAnimationFrame(g);
    };
  }, [e, w, n, v]), { viewportRef: a, contentRef: b, following: n || l.scope !== e || l.following, pauseFollowing: N };
}
const wi = [];
function Ai(e) {
  const r = Yn(e), {
    snapshot: i,
    viewSnapshot: o,
    document: n,
    historical: a,
    generationTiming: b,
    selection: c,
    draft: l,
    loading: h,
    busy: v,
    error: N,
    conflicted: m,
    reload: f,
    action: w,
    stop: y,
    openSelection: C,
    addEntry: d
  } = r, u = Gn(r), S = Jn(
    e.projectId,
    i?.work_asset_id || 0,
    i?.work_version_id || 0
  ), [$, g] = R(null), _ = z(null), [I, x] = R(null), [E, U] = R(!1), [q, T] = R(!1), [H, Y] = R(null), [j, te] = R(null), [ie, G] = R(!1), [le, re] = R(!1), Q = z(!1), X = z(!1), P = z(!1), [se, fe] = R(!1), [we, M] = R(""), [ne, de] = R(!1), ae = z(!1), [be, pe] = R(""), ue = Ze, K = i?.document.status === "running" || !!e.running, ge = l.status === "saving", oe = !!(e.readonly || a || K && i?.checkpoint?.phase !== "continuity" || v || h), me = !!(q || H || j || ie || E), $e = c?.kind === "unit" && c.tab === "plan", Z = c?.kind === "entity" || $e || !!I, p = me || le || Z, { cancelBodyFollow: B } = r;
  De(() => {
    p && B();
  }, [p, B]);
  const A = oe || me, L = o?.document, D = a ? void 0 : xn(i), J = A || m || p ? "当前状态不能调整章节顺序" : u.pending ? "请先应用或丢弃修改建议" : l.hasPendingChanges || ge ? "请先保存当前修改" : "", O = hi({
    disabled: !!J,
    reason: J,
    getDocument: () => r.getSnapshot()?.document,
    flush: l.flush,
    onSave: (k) => w("save_document", { document: k })
  }), V = p || v || h || ge || u.pending || O.pending, F = $?.selection || c, ye = F?.kind === "unit" || F?.kind === "section" && F.id === "chapters", Vt = c?.kind === "unit" && n ? Ce(n.units).byId.get(c.id)?.unit : void 0, ze = c?.kind === "entity", et = n && j ? n.units.find((k) => k.id === j) : void 0, { flush: tt } = l, { onClose: nt } = e, it = ee(async () => {
    if (!(p || v || h || O.pending || Q.current)) {
      Q.current = !0;
      try {
        await tt() && nt();
      } finally {
        Q.current = !1;
      }
    }
  }, [p, v, h, O.pending, tt, nt]);
  Ne(() => {
    if (!l.hasPendingChanges && !H) return;
    const k = (W) => {
      W.preventDefault(), W.returnValue = "";
    };
    return window.addEventListener("beforeunload", k), () => window.removeEventListener("beforeunload", k);
  }, [H, l.hasPendingChanges]);
  const rt = async (k) => {
    if (X.current) return !1;
    X.current = !0;
    try {
      const W = gt();
      W && g(W);
      const he = await C(k);
      return he || g(null), he;
    } finally {
      X.current = !1;
    }
  }, qe = async (k) => {
    if (V || !L || xe(L, k))
      return;
    await (k.kind === "entity" || k.kind === "unit" && k.tab === "plan" ? rt(k) : C(k)) && u.discard();
  }, st = async (k) => {
    V || await r.selectVersion(k) && u.discard();
  }, at = async (k) => {
    !A && !V && await l.flush() && (u.discard(), Y(k));
  }, Ut = async () => {
    if (!(!j || oe || m || u.pending || P.current)) {
      P.current = !0, fe(!0), M("");
      try {
        if (!await l.flush()) return;
        const k = r.getSnapshot()?.document;
        if (!k || !k.units.some((W) => W.id === j))
          return;
        await w("save_document", {
          document: {
            ...k,
            units: k.units.filter((W) => W.id !== j)
          }
        }) ? (te(null), u.discard(), await C({ kind: "section", id: "chapters" })) : M("删除未成功，章节和原内容已保留，请重试。");
      } finally {
        P.current = !1, fe(!1);
      }
    }
  }, ot = async () => {
    if (v || h || u.pending || !await l.flush()) return;
    const k = $;
    await C(k?.selection || { kind: "section", id: "overview" }) && (_.current = k?.top ?? null, g(null), x(null), u.discard());
  }, Ht = async () => {
    if (!n || c?.kind !== "entity" || A || u.pending || !await l.flush()) return;
    const k = r.getSnapshot()?.document;
    if (!k) return;
    const W = {
      ...k.outline,
      [c.section]: k.outline[c.section].filter(
        (he) => he.id !== c.id
      )
    };
    await w("save_document", { document: { ...k, outline: W } }) && (u.discard(), await C($?.selection || { kind: "section", id: "overview" }, !1) && (_.current = $?.top ?? null, g(null)));
  }, Ft = async (k) => {
    if (oe || m || u.pending || !await l.flush())
      return !1;
    const W = r.getSnapshot()?.document;
    return W ? JSON.stringify(W.preferences) === JSON.stringify(k) ? !0 : w("save_document", { document: { ...W, preferences: k } }) : !1;
  }, ct = Rn(r.preview, i) && K ? r.preview : null, ce = !a && !h && !me && ct?.work_asset_id === i?.work_asset_id ? ct : null, Ae = Be(() => !n || !K || u.pending || !ce ? n : Object.keys(ce.fields).some(
    (W) => /^(preferences|inspirations|units|outline|entities)[.[]/.test(
      W
    ) || W === "plan" && ce.section_id === "chapter_plan" || W === "content" && !!(ce.section_id && Se(ce.section_id))
  ) ? Tn(
    n,
    ce,
    i?.checkpoint?.action,
    i?.checkpoint?.unit_ids
  ) : n, [
    n,
    K,
    u.pending,
    ce,
    i?.checkpoint?.action,
    i?.checkpoint?.unit_ids
  ]), Ve = di(
    Ae?.units || wi,
    c
  ), lt = u.run, Ue = ce?.fields.body !== void 0 && Vt?.id === ce.unit_id && !l.draft.unit?.body ? ce.fields.body : "", dt = `${i?.work_asset_id}:${i?.run_id}:${i?.request_id}`, ut = L && c && !Z && !u.pending && !(c.kind === "unit" && c.tab !== "plan" && !Ue) ? pi(
    L,
    c,
    ce,
    i?.checkpoint
  ) : null, ve = kt({
    scope: dt,
    target: ut,
    revision: ce?.fields || i?.checkpoint,
    enabled: K && !a && !h && !p && !u.pending,
    forceFollow: !!(K && i?.checkpoint?.action === "generate_outline" && !ye && !Z)
  }), gt = () => c && n ? { selection: c, document: n, top: ve.viewportRef.current?.scrollTop || 0 } : null, Te = kt({
    scope: dt,
    target: ce && u.pending && ce.fields.replacement !== void 0 && u.preview === ce.fields.replacement ? "proposal" : null,
    revision: u.preview
  });
  De(() => {
    if (Z || _.current === null) return;
    const k = ve.viewportRef.current;
    k && (k.scrollTop = _.current), _.current = null;
  }, [Z, $, c, ve.viewportRef]);
  const ht = /* @__PURE__ */ t(
    ai,
    {
      inline: !0,
      snapshot: i,
      preview: ce,
      generationTiming: b,
      running: K,
      busy: v || ge || h || O.pending,
      readonly: !!(e.readonly || a),
      error: N || u.error || (n ? "" : e.node.runError) || "",
      conflicted: m,
      reloadDisabled: !!(p || v || h || ge || l.hasPendingChanges),
      onReload: f,
      onRetry: async () => {
        const k = Wt(r.getSnapshot());
        if (k)
          if (k.action === "propose_edit") {
            const W = Mn(k.extra);
            await C(W) && await u.retry(k.extra, W);
          } else await lt(k.action, k.extra);
      },
      onStop: y
    }
  ), Kt = async (k) => {
    if (!(ae.current || A || m || u.pending || !e.onCreateStoryboards)) {
      ae.current = !0, de(!0), pe("");
      try {
        await l.flush() && await e.onCreateStoryboards([k]);
      } catch (W) {
        pe(String(W?.message || W));
      } finally {
        ae.current = !1, de(!1);
      }
    }
  }, ft = (k, W) => k && n && L && /* @__PURE__ */ s(ke, { children: [
    /* @__PURE__ */ t(
      ii,
      {
        document: W ? n : $?.document || n,
        savedDocument: L,
        directory: Ve,
        activeBatchIds: i?.checkpoint?.action === "generate_units" ? i.checkpoint.unit_ids : void 0,
        onConfirmationChange: re,
        selection: k,
        disabled: !W || A || m || O.pending,
        body: l.draft.unit?.body,
        selectedCharacters: W && u.textSelection?.text.length || 0,
        onClearSelection: u.clearSelection,
        onAction: lt,
        proposalPending: W && u.pending,
        proposalReady: W && u.ready,
        proposalPreview: W ? u.preview : "",
        running: K,
        onApply: () => {
          u.apply();
        },
        onDiscard: u.discard
      },
      `${k.kind}:${k.id}:${k.kind === "unit" ? k.tab || "body" : ""}`
    ),
    W && k.kind === "unit" && e.onCreateStoryboards && /* @__PURE__ */ s("div", { className: "writing-chapter-production", children: [
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          disabled: A || m || !!u.pending || ne || !L.units.find((he) => he.id === k.id)?.has_body,
          onClick: () => {
            Kt(k.id);
          },
          children: ne ? "正在生成…" : "生成本章分镜"
        }
      ),
      be && /* @__PURE__ */ t("p", { role: "alert", children: be })
    ] })
  ] }), pt = (k, W) => k && Ae && L && /* @__PURE__ */ t(
    ei,
    {
      document: W ? Ae : $?.document || Ae,
      recoverableDraft: !a && !K && k.kind === "unit" && i?.checkpoint?.draft?.unit_id === k.id ? i.checkpoint.draft.body : void 0,
      savedDocument: L,
      selection: k,
      value: Ue && l.draft.unit ? {
        ...l.draft,
        unit: { ...l.draft.unit, body: Ue }
      } : l.draft,
      readonly: A || O.pending || !W,
      onChange: l.setDraft,
      onSelect: (he) => {
        qe(he);
      },
      chapterOrder: O,
      directory: Ve,
      navigationDisabled: V,
      onDeleteChapter: (he) => {
        !J && !O.pending && (M(""), te(he));
      },
      scoped: W && Z,
      onTextSelectionChange: W ? u.onTextSelectionChange : void 0,
      selectionActionsRef: W ? u.selectionActionsRef : void 0
    },
    `${k.kind}:${k.id}:${k.kind === "unit" ? k.tab || "body" : ""}:${a ? o?.work_version_id : "current"}`
  ), Yt = pt(c, !0), jt = pt(F, !Z), Gt = /* @__PURE__ */ s(ke, { children: [
    /* @__PURE__ */ s(
      "section",
      {
        className: "writing-editor nodrag nopan nowheel is-detail",
        "aria-label": `${ue.title}编辑器`,
        children: [
          a && /* @__PURE__ */ s("div", { className: "writing-history-bar", children: [
            /* @__PURE__ */ t("span", { children: "正在查看历史版本，内容只读。" }),
            /* @__PURE__ */ t(
              "button",
              {
                disabled: v || h,
                onClick: () => {
                  st(i.work_version_id);
                },
                children: "返回当前版本"
              }
            ),
            /* @__PURE__ */ t(
              "button",
              {
                disabled: e.readonly || K || v || h,
                onClick: async () => {
                  await w("restore_document", {
                    source_work_version_id: o.work_version_id
                  }) && u.discard();
                },
                children: "恢复此版本"
              }
            ),
            N && /* @__PURE__ */ t("span", { role: "alert", children: N })
          ] }),
          !n || !L || !Wn(L) ? /* @__PURE__ */ t("div", { className: "writing-empty", children: "请先在画布选用一个灵感，再进入创作工作区。" }) : /* @__PURE__ */ t(ke, { children: /* @__PURE__ */ s("div", { className: "writing-layout", children: [
            /* @__PURE__ */ t(
              oi,
              {
                document: L,
                selection: F,
                disabled: V,
                mutationDisabled: A || ze || O.pending,
                onSelect: (k) => {
                  qe(k);
                },
                onAdd: (k) => {
                  at(k);
                },
                chapterOrder: O,
                directory: Ve
              }
            ),
            /* @__PURE__ */ t("div", { className: "writing-workspace-content", children: /* @__PURE__ */ s("div", { className: "writing-chapter-layout", children: [
              ye ? /* @__PURE__ */ t("main", { className: "writing-main", children: /* @__PURE__ */ t(
                "div",
                {
                  className: "writing-content-scroll",
                  ref: ve.viewportRef,
                  children: /* @__PURE__ */ t(
                    "div",
                    {
                      className: "writing-page",
                      ref: ve.contentRef,
                      children: jt
                    }
                  )
                }
              ) }) : /* @__PURE__ */ t("main", { className: "writing-main", children: /* @__PURE__ */ t("div", { className: "writing-content-scroll", ref: ve.viewportRef, children: /* @__PURE__ */ t("div", { ref: ve.contentRef, children: /* @__PURE__ */ t(
                Xn,
                {
                  document: $?.document || Ae,
                  readonly: A || m || O.pending || !!u.pending,
                  navigationDisabled: V,
                  onSelect: (k) => {
                    qe(k);
                  },
                  onAdd: (k) => {
                    at(k);
                  },
                  onPreferences: () => G(!0),
                  onEditSection: async (k) => {
                    await rt({ kind: "section", id: k }) && (u.discard(), x(k));
                  },
                  chapterOrder: O,
                  chapterRecovery: D && i && /* @__PURE__ */ t(
                    Qn,
                    {
                      draft: D,
                      snapshot: i,
                      disabled: oe || m || !!u.pending || O.pending,
                      open: E,
                      onOpen: () => U(!0),
                      onClose: () => U(!1),
                      onSave: async (k) => {
                        let W;
                        if (!await w(
                          "apply_chapter_draft",
                          {
                            units: k,
                            source_run_id: D.run_id,
                            source_request_id: D.request_id
                          },
                          void 0,
                          (We) => {
                            W = We;
                          }
                        ))
                          throw W || new Error("保存未成功，草稿已保留");
                        U(!1);
                      }
                    },
                    `${D.run_id}:${D.request_id}`
                  ),
                  activeUnitId: K ? i?.checkpoint?.unit_id : void 0,
                  streamTarget: ut,
                  generatingBackground: !!(K && !a && !Z && i?.checkpoint?.action === "generate_outline" && i.checkpoint.phase === "background"),
                  following: ve.following,
                  onReadPage: ve.pauseFollowing
                }
              ) }) }) }),
              /* @__PURE__ */ t(
                "aside",
                {
                  className: "writing-ai-rail",
                  "aria-label": "创作助手",
                  ref: Z ? void 0 : Te.viewportRef,
                  inert: Z,
                  "aria-hidden": Z || void 0,
                  children: /* @__PURE__ */ t("div", { ref: Z ? void 0 : Te.contentRef, children: ft(F, !Z) })
                }
              )
            ] }) })
          ] }) })
        ]
      }
    ),
    ie && n && /* @__PURE__ */ t(
      Zn,
      {
        preferences: n.preferences,
        disabled: oe || m || u.pending || O.pending,
        onSave: Ft,
        onClose: () => G(!1)
      }
    ),
    Z && c && n && /* @__PURE__ */ s(
      Re,
      {
        title: $e ? "修改本章剧情" : It(n, c),
        titleStatus: a ? void 0 : ht,
        className: "writing-outline-entity-dialog",
        closeDisabled: v || h || ge || u.pending,
        onClose: ot,
        children: [
          /* @__PURE__ */ s("div", { className: "writing-entity-dialog-layout", children: [
            /* @__PURE__ */ t("div", { className: "writing-dialog-scroll", children: Yt }),
            /* @__PURE__ */ t(
              "aside",
              {
                className: "writing-ai-rail",
                "aria-label": "创作助手",
                ref: Te.viewportRef,
                children: /* @__PURE__ */ t("div", { ref: Te.contentRef, children: ft(c, !0) })
              }
            )
          ] }),
          /* @__PURE__ */ s("footer", { className: "writing-actions writing-entity-dialog-actions", children: [
            ze && /* @__PURE__ */ s("button", { className: "is-danger", disabled: A || u.pending, onClick: () => {
              Ht();
            }, children: [
              /* @__PURE__ */ t(Nt, { size: 14 }),
              "删除"
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                className: "is-primary",
                disabled: v || h || ge || u.pending,
                onClick: () => {
                  ot();
                },
                children: e.readonly || a ? "返回大纲" : "保存并返回"
              }
            )
          ] })
        ]
      }
    ),
    q && i && /* @__PURE__ */ t(
      li,
      {
        projectId: e.projectId,
        canvasId: e.canvasId,
        workAssetId: i.work_asset_id,
        activeRunId: i.run_id,
        busy: v,
        readonly: !!(e.readonly || a),
        commandError: N,
        onStop: y,
        onClose: () => T(!1)
      }
    ),
    H && n && /* @__PURE__ */ t(
      ti,
      {
        document: n,
        selection: H,
        disabled: oe,
        closeDisabled: v || ge,
        onClose: () => Y(null),
        onSave: async (k) => {
          const W = gt(), he = H.kind === "section" && H.id !== "chapters";
          he && W && g(W);
          const We = await d(H, k);
          return We ? Y(null) : he && g(null), We;
        }
      }
    ),
    et && /* @__PURE__ */ t(
      Lt,
      {
        title: "删除章节",
        description: `删除「${et.title}」及当前正文？历史版本仍可查看。`,
        confirmLabel: "确认删除",
        pending: se,
        disabled: oe || m || u.pending,
        error: we,
        onClose: () => {
          P.current || te(null);
        },
        onConfirm: Ut
      }
    )
  ] });
  return /* @__PURE__ */ t(
    un,
    {
      ariaLabel: `${e.node.title || "节点"}详情`,
      onRequestClose: it,
      header: /* @__PURE__ */ t(
        qn,
        {
          editor: r,
          titleStatus: !a && !Z ? ht : void 0,
          versions: S,
          node: e.node,
          navigationDisabled: V,
          mutationDisabled: A || ze || O.pending,
          previewReadonly: !!(e.readonly || a),
          onClose: () => {
            it();
          },
          onRuns: () => T(!0),
          onSelectVersion: st
        }
      ),
      children: Gt
    }
  );
}
export {
  Ai as WritingEditor
};
