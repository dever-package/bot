import { j as o, a as v, b as xe, c as Te, F as sr } from "./preloadable-DkCFHwIj.js";
import { S as qr } from "./space-node-runtime-BwAb0HnU.js";
import { S as dr, a as d, b as R, d as nr, h, u as Ie } from "./file-kind-X0KKJPkQ.js";
import { x as xr, r as qe, ah as Tr, A as _r, ag as Lr, af as or } from "./vendor-icons-uzUOeKcu.js";
import { j as zr, k as Fr, h as Wr } from "./asset-preview-D6A7DyC5.js";
import { r as O } from "./asset-upload-progress-DID-32U3.js";
import { u as Hr, T as Or } from "./text-content-save-actions-DdD4veKy.js";
import { k as Ur, l as $r, f as ir, s as Kr, c as Br, m as Gr, o as Jr, q as Qr } from "./writing-reference-SbH_4vUh.js";
import { u as Xr, c as Yr, m as ae, d as Q, r as Zr, e as jr, f as et, g as ar, C as ur, N as rt } from "./node-detail-header-DC2StvPT.js";
import { u as tt } from "./asset-reference-provider-BPQTB2Jx.js";
import { C as st } from "./node-detail-storyboard-grid-QgEplGrC.js";
import { l as nt, k as lr, m as ot } from "./space-assistant-layout-B9KyeCM0.js";
import { f as cr } from "./space-story-setting-reference-DGjveYFG.js";
import { c as it, m as at } from "./asset-audio-preview-Yb9NJ4pb.js";
import { c as ct } from "./writing-run-labels-BJccBWJ2.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./node-detail-dialog-DBuvx8_c.css", import.meta.url).href]);
function dt({
  versions: t,
  currentVersionId: l,
  selectedVersionId: w,
  total: X,
  hasMore: s,
  loading: U,
  loadingMore: Y,
  error: ce,
  onSelect: de,
  onLoadMore: ue,
  onRetry: le
}) {
  return /* @__PURE__ */ o(
    Fr,
    {
      options: t.map((k) => ({
        id: Number(k.id || 0),
        version: Number(k.version || 0),
        updatedAt: String(k.updated_at || k.created_at || ""),
        value: k
      })),
      currentVersionId: l,
      selectedVersionId: w,
      total: X,
      hasMore: s,
      loading: U,
      loadingMore: Y,
      error: ce,
      onSelect: de,
      onLoadMore: ue,
      onRetry: le
    }
  );
}
function ut(t) {
  return zr(t);
}
function lt({
  projectId: t,
  node: l
}) {
  const w = String(l.runError || "").trim(), { error: X, loading: s } = Xr(t, l), { summary: U, details: Y } = Yr(X || w);
  return w ? /* @__PURE__ */ v("div", { className: "wb-detail-error-banner is-run-error", role: "alert", children: [
    /* @__PURE__ */ o(xr, { size: 17 }),
    /* @__PURE__ */ v("div", { style: { minWidth: 0, flex: 1 }, children: [
      /* @__PURE__ */ o("strong", { children: "最近一次运行失败" }),
      /* @__PURE__ */ o("p", { children: U }),
      /* @__PURE__ */ v("details", { style: { marginTop: 6, fontSize: 11 }, children: [
        /* @__PURE__ */ o("summary", { style: { cursor: "pointer" }, children: "技术详情" }),
        /* @__PURE__ */ o(
          "pre",
          {
            style: {
              maxHeight: 240,
              overflow: "auto",
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              fontSize: "inherit",
              margin: "6px 0 0"
            },
            children: Y
          }
        )
      ] }),
      s ? /* @__PURE__ */ v("small", { children: [
        /* @__PURE__ */ o(qe, { size: 12, className: "wb-detail-spin" }),
        "正在读取完整原因"
      ] }) : null
    ] })
  ] }) : null;
}
const ft = Te(
  () => import("./node-detail-editor-pwOoIWpU.js")
), mt = xe(
  ft,
  (t) => t.NodeDetailEditor
), vt = mt.Component, yt = Te(
  () => import("./space-video-compose-view-BTXSpy6w.js")
), ht = xe(
  yt,
  (t) => t.VideoComposeView
), pt = ht.Component;
function Lt(t) {
  return nt(
    t.node.power,
    t.node.kind,
    t.node.outputType
  ) ? ct(
    Ur(t.node, t.node.resultOutput)?.document
  ) ? /* @__PURE__ */ o(dr, { fallback: /* @__PURE__ */ o(ur, { label: "正在加载创作工作区" }), children: /* @__PURE__ */ o(
    wt,
    {
      projectId: t.projectId,
      canvasId: t.canvasId,
      node: t.node,
      output: t.node.resultOutput,
      onAssetUpdated: t.onAssetUpdated,
      readonly: t.readonly,
      onCreateStoryboards: t.onCreateStoryboards,
      onClose: t.onClose
    },
    t.node.id
  ) }) : null : /* @__PURE__ */ o(bt, { ...t });
}
const gt = xe(
  Te(() => import("./writing-editor-Y6RJ9sq8.js")),
  (t) => t.WritingEditor
), wt = gt.Component;
function bt({
  projectId: t,
  canvasId: l,
  teamId: w,
  assetCateId: X,
  node: s,
  canvasReferenceItems: U,
  canvasNodes: Y,
  canvasEdges: ce,
  connectedMediaReferences: de,
  storyboardFocus: ue,
  storyboardInitialSectionId: le,
  storyboardWorkspace: k,
  onNodeDraftChange: fr,
  onConnectedMediaEdgeRemove: mr,
  onRunNode: _e,
  onAssetUpdated: Le,
  onConfirmStoryboard: fe,
  onLoadVoiceOptions: vr,
  onClose: me,
  layer: yr
}) {
  const [hr, b] = d(""), ze = tt({
    notificationMode: "inline",
    teamID: w,
    scopeProjectID: t,
    initialFilters: {
      sourceType: "project",
      projectID: t,
      assetCateID: X
    }
  }), y = Number(s.asset?.id || 0), ve = lr(
    s.power,
    s.kind,
    s.outputType
  ), ye = ot(
    s.power,
    s.kind,
    s.outputType
  ), [he, pe] = d(null), [pr, Fe] = d(
    () => s.composerDraft?.videoComposition || cr()
  ), [We, He] = d(!1), [C, Z] = d(s.asset), [Oe, $] = d(
    () => Me(s.asset)
  ), [gr, K] = d(Oe.length), [Ue, $e] = d(1), [ge, Ke] = d(!1), [Be, we] = d(y > 0), [be, Ge] = d(!1), [wr, Ce] = d(""), [E, B] = d(
    () => A(s.asset)
  ), [Je, T] = d(
    null
  ), [Se, Ve] = d(!1), [De, _] = d(""), [L, Qe] = d(!1), [S, z] = d(""), [Xe, Ye] = d(!1), [Ze, re] = d(!1), [br, F] = d(0), p = R(C), u = R(E), G = R(Le), W = R(s), q = R(0), I = R(0), j = R(null), ee = R(null), M = R(null), Ae = R(!1);
  p.current = C, u.current = E, G.current = Le, W.current = s, nr(() => {
    if (!ye || !s.power?.id && !s.power?.key) {
      pe(null);
      return;
    }
    let e = !1;
    return pe(null), $r({
      projectId: t,
      flowId: Number(s.flow?.id || 0),
      powerId: Number(s.power?.id || 0),
      powerKey: String(s.power?.key || ""),
      targetId: Number(s.composerDraft?.selectedTargetId || 0)
    }).then((r) => {
      e || pe(r);
    }).catch((r) => {
      e || b(O(r, "加载分镜用途配置失败"));
    }), () => {
      e = !0;
    };
  }, [
    ye,
    s.composerDraft?.selectedTargetId,
    s.flow?.id,
    s.id,
    s.power?.id,
    s.power?.key,
    t
  ]);
  const te = h(
    (e) => {
      const r = ae(
        { ...e.asset, versions: e.versions },
        p.current || W.current.asset
      ), n = r.version, a = Q(
        n ? [n] : [],
        e.versions
      ), c = A(r);
      p.current = r, u.current = c, Z(r), $(a), K(Math.max(e.versionTotal, a.length)), $e(1), Ke(e.hasMore), B(c), T(null), _(""), F((f) => f + 1), G.current?.(r);
    },
    []
  ), J = h(
    (e, r = !0) => {
      const n = ae(
        e,
        p.current || W.current.asset
      ), a = A(n);
      p.current = n, u.current = a, Z(n), B(a), $((c) => {
        const f = Q(
          n.version ? [n.version] : [],
          c
        );
        return K((m) => Math.max(m, f.length)), f;
      }), T(null), _(""), F((c) => c + 1), r && G.current?.(n);
    },
    []
  ), H = h(async () => {
    if (!y) {
      we(!1), Ce("");
      return;
    }
    const e = q.current + 1;
    q.current = e, we(!0), Ce("");
    try {
      const r = await ir({ projectId: t, assetId: y });
      if (e !== q.current)
        return;
      te(r);
    } catch (r) {
      if (e !== q.current)
        return;
      Ce(O(r, "读取版本记录失败"));
    } finally {
      e === q.current && we(!1);
    }
  }, [te, y, t]);
  nr(() => {
    p.current = s.asset, Z(s.asset), $(Me(s.asset)), K(Me(s.asset).length);
    const e = A(s.asset);
    return u.current = e, B(e), T(null), _(""), z(""), ee.current = null, F((r) => r + 1), Fe(
      s.composerDraft?.videoComposition || cr()
    ), H(), () => {
      q.current += 1, I.current += 1;
    };
  }, [H, s.id]);
  const D = A(C), N = !E || E === D, x = N ? C?.version : Je, je = Ie(
    () => Zr(s, x, C?.kind),
    [x, C?.kind, s]
  ), g = !!(N && je.mode === "rich" && (C?.kind === "text" || C?.kind === "richtext")), se = Ie(
    () => jr(s, x, {
      includeNodeResult: N
    }),
    [x, N, s]
  ), er = Ie(() => {
    const e = it(se);
    return e.length === 1 ? e[0] : void 0;
  }, [se]), Cr = typeof x?.source?.prompt == "string" ? x.source.prompt.trim() : String(s.composerDraft?.prompt || "").trim(), ne = h(
    async (e, r = {}) => {
      const n = p.current, a = n?.version, c = A(n);
      if (!n?.id || !a?.id || u.current !== c)
        throw new Error("当前内容不可编辑");
      const f = await Kr({
        projectId: t,
        assetId: n.id,
        versionId: a.id,
        expectedUpdatedAt: e.mode === "storyboard" || r.saveMode !== void 0 ? a.updated_at || a.created_at || "" : void 0,
        requestId: r.requestId,
        saveMode: r.saveMode,
        content: et(e)
      }), m = ae(
        f,
        n
      );
      m.version && (m.version = {
        ...m.version,
        summary: e.summary
      });
      const V = A(m);
      p.current = m, u.current = V, Z(m), B(V), $(
        (Ee) => Q(
          Ee,
          m.version ? [m.version] : []
        )
      ), V && V !== c && K((Ee) => Ee + 1), G.current?.(m);
    },
    [t]
  ), i = Hr({
    value: je,
    resetKey: `${s.id}:${E}:${br}`,
    fingerprint: ar,
    save: (e) => ne(
      e,
      g ? { saveMode: "overwrite_current" } : void 0
    ),
    onError: (e) => b(O(e, "保存失败")),
    autoSave: !g
  }), Sr = async (e) => {
    if (!await i.flush()) throw new Error("当前分镜还有未保存的改动，请重试");
    await ne(e), F((r) => r + 1);
  }, Vr = h(async () => {
    await i.flush() && (M.current = null);
  }, [i.flush]), Dr = h(async () => {
    const e = p.current, r = e?.version;
    if (!e?.id || !r?.id) {
      b("当前资产版本不可用");
      return;
    }
    const n = ar(i.draft), a = M.current?.versionId === r.id && M.current.fingerprint === n ? M.current : {
      versionId: r.id,
      fingerprint: n,
      requestId: Pe("manual-edit", r.id)
    };
    M.current = a, await i.flushWith(
      (f) => ne(f, {
        saveMode: "create_version",
        requestId: a.requestId
      })
    ) && (M.current = null);
  }, [i.draft, i.flushWith, ne]), oe = h(() => !g || !i.hasPendingChanges ? !0 : window.confirm("当前正文尚未保存，确定放弃修改吗？") ? (M.current = null, i.reset(), !0) : !1, [i.hasPendingChanges, i.reset, g]), Ar = h(async () => {
    if (!(S || !fe)) {
      z("confirming"), b("");
      try {
        if (await i.flush()) {
          const e = q.current, r = I.current, n = W.current.id, a = u.current, c = p.current;
          if (!c?.version || c.version.id !== a) {
            b("分镜版本已变化，请刷新核对后再确认");
            return;
          }
          await fe(c, (f) => {
            e !== q.current || r !== I.current || n !== W.current.id || a !== u.current || J(f, !1);
          });
        }
      } catch (e) {
        b(
          e instanceof Error && e.message.trim() ? e.message : "确认分镜失败"
        );
      } finally {
        z("");
      }
    }
  }, [
    J,
    i.flush,
    fe,
    S
  ]), rr = h(async () => {
    if (S)
      return;
    const e = p.current, r = u.current;
    if (!e?.id || !r) {
      b("当前分镜版本不可用");
      return;
    }
    z("revising");
    try {
      const n = ee.current?.versionId === r ? ee.current : {
        versionId: r,
        requestId: Pe("revision", r)
      };
      ee.current = n;
      const a = await Br({
        projectId: t,
        assetId: e.id,
        versionId: r,
        expectedCurrentVersionId: e.version_id,
        requestId: n.requestId,
        nodeKey: s.id
      });
      J(a), ee.current = null, H();
    } catch (n) {
      b(O(n, "创建分镜修订稿失败"));
    } finally {
      z("");
    }
  }, [
    J,
    H,
    s.id,
    t,
    S
  ]), Nr = h(
    async (e, r, n) => {
      if (S || !await i.flush())
        throw new Error("请先保存当前分镜再生成镜头");
      const a = p.current, c = W.current;
      if (!a?.id || u.current !== A(a))
        throw new Error("当前分镜版本不可编辑");
      z("generating_shot");
      try {
        const { editSpaceStoryboardShot: f } = await import("./space-storyboard-shot-request-COacQlFB.js").then((V) => V.a), m = await f({
          projectId: t,
          canvasId: l,
          node: c,
          asset: a,
          storyboard: e,
          shotId: r,
          instruction: n
        });
        W.current.id === c.id && u.current === a.version_id ? J(m) : G.current?.(m);
      } finally {
        z("");
      }
    },
    [J, S, i.flush, t, l]
  ), Rr = h(async () => {
    if (u.current === D) {
      if (g) {
        if (!oe()) return;
      } else if (!await i.flush()) return;
    }
    await H();
  }, [
    D,
    oe,
    i.flush,
    g,
    H
  ]), Ne = h(
    async (e) => {
      if (!y || !e || e === D)
        return;
      const r = I.current + 1;
      I.current = r, Ve(!0), _(""), T(null);
      try {
        const n = await Gr({
          projectId: t,
          assetId: y,
          versionId: e
        });
        if (r !== I.current || u.current !== e)
          return;
        T(n), F((a) => a + 1);
      } catch (n) {
        if (r !== I.current)
          return;
        _(O(n, "读取历史版本失败"));
      } finally {
        r === I.current && Ve(!1);
      }
    },
    [y, D, t]
  ), tr = h(
    async (e) => {
      if (L)
        return;
      const r = Number(e.id || 0);
      if (!(!r || r === u.current)) {
        if (u.current === D) {
          if (g) {
            if (!oe()) return;
          } else if (!await i.flush()) return;
        }
        if (u.current = r, j.current = null, B(r), r === D) {
          I.current += 1, T(null), _(""), Ve(!1), F((n) => n + 1);
          return;
        }
        await Ne(r);
      }
    },
    [
      D,
      oe,
      i.flush,
      g,
      Ne,
      L
    ]
  ), kr = h(async () => {
    if (!(!y || !ge || be)) {
      Ge(!0);
      try {
        const e = await Jr({
          projectId: t,
          assetId: y,
          page: Ue + 1
        });
        $((r) => Q(r, e.items)), $e(e.page), K(e.total), Ke(e.hasMore);
      } catch (e) {
        b(O(e, "加载更多版本失败"));
      } finally {
        Ge(!1);
      }
    }
  }, [y, ge, t, be, Ue]), Er = h(async () => {
    const e = p.current, r = u.current;
    if (!(L || !e?.id || !r || r === A(e))) {
      Qe(!0);
      try {
        const n = j.current?.versionId === r ? j.current : {
          versionId: r,
          requestId: Pe("restore", r)
        };
        j.current = n;
        const a = await Qr({
          projectId: t,
          assetId: e.id,
          versionId: r,
          requestId: n.requestId,
          nodeKey: s.id
        }), c = ae(
          a,
          e
        );
        p.current = c, Z(c), G.current?.(c);
        try {
          const f = await ir({
            projectId: t,
            assetId: e.id
          });
          te(f);
        } catch {
          const f = c.version;
          $(
            (V) => Q(f ? [f] : [], V)
          ), K((V) => V + 1);
          const m = A(c);
          u.current = m, B(m), T(null), _(""), F((V) => V + 1);
        }
        j.current = null;
      } catch (n) {
        b(O(n, "切换版本失败"));
      } finally {
        Qe(!1);
      }
    }
  }, [te, s.id, t, L]), Re = h(async () => {
    if (Ae.current || S === "generating_shot")
      return;
    if (g && i.hasPendingChanges) {
      re(!0);
      return;
    }
    Ae.current = !0, Ye(!0);
    let e = !0;
    const r = p.current;
    if (i.hasPendingChanges && r?.id && r?.version?.id && u.current === A(r) && (e = await i.flush()), !e) {
      Ae.current = !1, Ye(!1), re(!0);
      return;
    }
    me();
  }, [i.flush, i.hasPendingChanges, g, me, S]), P = i.draft, ke = N || P.mode !== "storyboard", Ir = P.mode === "storyboard" && at(P.value), ie = !N || !ve && (!C?.id || !C?.version?.id) || Ir, Mr = ie || Xe || y > 0 && Be || ye && !he, Pr = !N && (Se || De);
  return /* @__PURE__ */ v(
    Wr,
    {
      ariaLabel: `${s.title || "节点"}详情`,
      layer: yr,
      onRequestClose: Re,
      onEscape: () => {
        if (Ze) re(!1);
        else return Re();
      },
      header: /* @__PURE__ */ o(
        rt,
        {
          node: s,
          contentLabel: Ct(
            P,
            s,
            g ? void 0 : er
          ),
          versionSelect: y ? /* @__PURE__ */ o(
            dt,
            {
              versions: Oe,
              currentVersionId: D,
              selectedVersionId: E || D,
              total: gr,
              hasMore: ge,
              loading: Be,
              loadingMore: be,
              error: wr,
              onSelect: (e) => {
                tr(e);
              },
              onLoadMore: () => {
                kr();
              },
              onRetry: () => {
                Rr();
              }
            }
          ) : void 0,
          updatedAt: ut(
            x?.updated_at || x?.created_at
          ),
          status: i.status,
          readonly: ie,
          actions: g && !ie ? /* @__PURE__ */ o(
            Or,
            {
              status: i.status,
              hasPendingChanges: i.hasPendingChanges,
              onReset: () => {
                M.current = null, i.reset();
              },
              onSaveAsNewVersion: () => {
                Dr();
              },
              onSave: () => {
                Vr();
              }
            }
          ) : void 0,
          downloadUrl: P.downloadUrl,
          onRetry: () => {
            i.retry();
          },
          onClose: () => {
            Re();
          }
        }
      ),
      children: [
        /* @__PURE__ */ v("main", { className: "wb-detail-workspace", children: [
          N ? null : /* @__PURE__ */ v("div", { className: "wb-detail-history-bar", children: [
            /* @__PURE__ */ v("span", { children: [
              /* @__PURE__ */ o(Tr, { size: 14 }),
              "正在查看第 ",
              Je?.version || "-",
              " 版"
            ] }),
            /* @__PURE__ */ v("div", { children: [
              /* @__PURE__ */ v(
                "button",
                {
                  type: "button",
                  className: "wb-detail-command",
                  onClick: () => {
                    tr(
                      C?.version || { id: D }
                    );
                  },
                  children: [
                    /* @__PURE__ */ o(_r, { size: 13 }),
                    "返回当前版本"
                  ]
                }
              ),
              /* @__PURE__ */ v(
                "button",
                {
                  type: "button",
                  className: "wb-detail-command is-primary",
                  disabled: L || !!S || Se || !!De,
                  onClick: () => P.mode === "storyboard" ? void rr() : void Er(),
                  children: [
                    L || S === "revising" ? /* @__PURE__ */ o(qe, { size: 13, className: "wb-detail-spin" }) : P.mode === "storyboard" ? /* @__PURE__ */ o(Lr, { size: 13 }) : /* @__PURE__ */ o(or, { size: 13 }),
                    P.mode === "storyboard" ? S === "revising" ? "创建中" : "基于此版本重新制作" : L ? "切换中" : "切换到此版本"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ v("div", { className: "wb-detail-scroll", children: [
            /* @__PURE__ */ o(
              qr,
              {
                message: hr,
                onDismiss: () => b("")
              }
            ),
            /* @__PURE__ */ o(lt, { projectId: t, node: s }),
            Pr ? /* @__PURE__ */ o("div", { className: "wb-detail-content-state", children: Se ? /* @__PURE__ */ v(sr, { children: [
              /* @__PURE__ */ o(qe, { size: 18, className: "wb-detail-spin" }),
              /* @__PURE__ */ o("span", { children: "正在读取历史内容" })
            ] }) : /* @__PURE__ */ v(sr, { children: [
              /* @__PURE__ */ o("span", { children: De }),
              /* @__PURE__ */ v(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    Ne(E);
                  },
                  children: [
                    /* @__PURE__ */ o(or, { size: 13 }),
                    "重试"
                  ]
                }
              )
            ] }) }) : /* @__PURE__ */ o(
              st.Provider,
              {
                value: ze,
                children: /* @__PURE__ */ o(
                  dr,
                  {
                    fallback: /* @__PURE__ */ o(
                      ur,
                      {
                        label: ve ? "正在加载视频合成" : "正在加载节点内容"
                      }
                    ),
                    children: ve ? /* @__PURE__ */ o(
                      pt,
                      {
                        teamId: w,
                        projectId: t,
                        canvasId: l,
                        outputAssetId: Number(s.resultRef?.asset_id || y),
                        composition: pr,
                        referenceItems: (U || []).filter(
                          (e) => e.source !== "current" || e.id !== s.id
                        ),
                        connectedMediaReferences: de,
                        readonly: ie || !N || Xe || We,
                        running: We,
                        fullScreen: !0,
                        finalOutput: se,
                        onChange: (e) => {
                          Fe(e), fr?.({
                            ...s.composerDraft || {},
                            videoComposition: e
                          });
                        },
                        onConnectedMediaEdgeRemove: mr,
                        onRun: _e ? (e) => {
                          He(!0), _e({
                            ...s,
                            composerDraft: {
                              ...s.composerDraft || {},
                              videoComposition: e
                            }
                          }).then(() => y ? H() : void 0).catch(
                            (r) => b(
                              r instanceof Error ? r.message : "视频合成失败"
                            )
                          ).finally(() => He(!1));
                        } : void 0
                      }
                    ) : /* @__PURE__ */ o(
                      vt,
                      {
                        content: P,
                        assetKind: C?.kind || s.kind,
                        mediaOutput: g ? void 0 : se,
                        mediaKind: g ? void 0 : er,
                        mediaPrompt: Cr,
                        readonly: Mr,
                        referenceItems: U,
                        canvasNodes: ke ? Y : void 0,
                        canvasEdges: ke ? ce : void 0,
                        storyboardSourceNodeId: s.id,
                        storyboardFocus: ue,
                        storyboardInitialSectionId: le,
                        storyboardWorkspace: ke ? k : void 0,
                        storyboardWorkflowAction: S,
                        storyboardWorkTypes: he?.storyboard_work_types,
                        storyboardReferencePurposes: he?.storyboard_reference_purposes,
                        referenceProvider: ze,
                        onConfirmStoryboard: Ar,
                        onCreateStoryboardRevision: N && !k?.running ? rr : void 0,
                        onGenerateStoryboardShot: k?.running ? void 0 : Nr,
                        onSaveStoryboardShotEdit: Sr,
                        onLoadVoiceOptions: vr,
                        storyboardPromptVersion: y && E ? {
                          projectId: t,
                          assetId: y,
                          versionId: E
                        } : void 0,
                        onChange: i.setDraft
                      }
                    )
                  }
                )
              }
            )
          ] })
        ] }),
        Ze ? /* @__PURE__ */ o("div", { className: "ws-node-detail-discard-backdrop", children: /* @__PURE__ */ v(
          "div",
          {
            className: "ws-node-detail-discard-dialog",
            role: "alertdialog",
            "aria-modal": "true",
            "aria-label": "未保存内容",
            children: [
              /* @__PURE__ */ o("strong", { children: "当前修改尚未保存" }),
              /* @__PURE__ */ o("p", { children: g ? "当前正文尚未保存。可以继续编辑，或放弃本次修改。" : "保存请求失败。可以继续编辑并重试，或放弃本次修改。" }),
              /* @__PURE__ */ v("div", { children: [
                /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    onClick: () => re(!1),
                    children: "继续编辑"
                  }
                ),
                /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    className: "is-danger",
                    onClick: () => {
                      M.current = null, i.reset(), me();
                    },
                    children: "放弃修改"
                  }
                )
              ] })
            ]
          }
        ) }) : null
      ]
    }
  );
}
function Me(t) {
  return Q(
    t?.version ? [t.version] : [],
    t?.versions || []
  );
}
function A(t) {
  return Number(t?.version_id || t?.version?.id || 0);
}
function Ct(t, l, w) {
  return t.mode === "setting" ? "设定" : t.mode === "storyboard" ? "分镜脚本" : lr(l.power, l.kind, l.outputType) ? "视频合成" : w === "image" ? "图片内容" : w === "video" ? "视频内容" : w === "audio" ? "音频内容" : t.mode === "file" ? "文件" : l.kind === "image" || l.kind === "richtext" ? "图文内容" : l.kind === "video" ? "视频内容" : l.kind === "audio" ? "音频内容" : t.format === "markdown" ? "Markdown" : "富文本";
}
function Pe(t, l) {
  const w = typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${t}-${l}-${w}`.slice(0, 64);
}
export {
  Lt as NodeDetailDialog
};
