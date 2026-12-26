import { a as n, j as i, F as U } from "./space-storyboard-material-BTkf6E2U.js";
import { a as I, u as A, b as G, d as ve, S as Fe } from "./react-Dn6t2o0C.js";
import { ar as q, as as ze, h as je, A as Be, X as Le, M as J, n as Ke, a4 as le, P as fe, ad as Ge, r as Je, j as be } from "./vendor-icons-P0BZxc8N.js";
import { H as we, a1 as Ce, B as ke, a2 as j, a3 as de, K as qe, Q as ce, a4 as Xe, a5 as Ye, a6 as He, _ as ue, $ as Qe, a7 as We, a8 as Ze, a9 as ei } from "./asset-preview-j73Kpvzx.js";
import { S as ii } from "./space-sequence-card-I8bp3Zxp.js";
import { A as ni, C as ri } from "./node-detail-header-BRX3_R3H.js";
import { C as oi } from "./space-content-view-uxbwg1FQ.js";
import { d as si, e as ti, f as X } from "./writing-reference-CZfBb-Do.js";
import { c as ai } from "./auth-scope-oMmrYh9O.js";
if (!window.DeverFront?.ensureStyles)
  throw new Error("Dever front runtime does not support chunk styles");
await window.DeverFront.ensureStyles([new URL("./space-video-compose-view-BCHbOyGe.css", import.meta.url).href]);
await window.DeverFront?.ensureCompat?.(["@/components/media/first-frame-video"]);
const Y = window.DeverFront?.sdk?.getCompatModule("@/components/media/first-frame-video");
if (!Y || Object.keys(Y).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/media/first-frame-video");
const li = Y.FirstFrameVideo;
function di({
  clip: e,
  index: s,
  last: d,
  item: t,
  selected: p,
  readonly: r,
  wholeCardDraggable: l,
  dragging: a,
  dropPlacement: c,
  onSelect: g,
  onPanel: f,
  onRemove: T,
  onDuration: E,
  onDragStart: v,
  onDragOver: b,
  onDrop: u,
  onDragEnd: S
}) {
  const O = e.visualVideo?.mediaThumbnail || t?.preview.videoPosterUrl || "", R = !d && e.transitionToNext.type !== "none", M = !!(e.originalAudioSource || e.speechTracks.length > 0);
  return /* @__PURE__ */ n(
    ii,
    {
      itemId: e.id,
      index: s,
      durationLabel: e.duration > 0 ? `${Ce(e.duration)}秒` : "待读取",
      className: "ws-video-compose-card",
      dragClassName: "ws-video-compose-drag",
      selected: p,
      readonly: r,
      wholeCardDraggable: l,
      dragging: a,
      dropPlacement: c,
      ariaLabel: `镜头 ${s + 1}`,
      onSelect: g,
      onDragStart: v,
      onDragOver: b,
      onDrop: u,
      onDragEnd: S,
      headerActions: r ? void 0 : /* @__PURE__ */ i(ke, { label: "删除镜头", children: /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          className: "ws-video-compose-remove",
          "aria-label": `删除镜头 ${s + 1}`,
          onClick: (C) => {
            C.stopPropagation(), T();
          },
          children: /* @__PURE__ */ i(je, { size: 12 })
        }
      ) }),
      children: [
        /* @__PURE__ */ i("div", { className: "ws-video-compose-card-preview", children: e.visualVideo?.mediaUrl || t?.preview.videoUrl ? /* @__PURE__ */ i(
          li,
          {
            src: e.visualVideo?.mediaUrl || t?.preview.videoUrl || "",
            poster: O || void 0,
            muted: !0,
            playsInline: !0,
            preload: O && e.duration > 0 ? "none" : "metadata",
            onLoadedMetadata: (C) => {
              const k = C.currentTarget.duration;
              Number.isFinite(k) && k > 0 && E(k);
            }
          }
        ) : t?.preview.imageUrl ? /* @__PURE__ */ i(
          "img",
          {
            src: t.preview.imageUrl,
            alt: "",
            loading: "lazy",
            decoding: "async"
          }
        ) : /* @__PURE__ */ i("div", { children: /* @__PURE__ */ i("span", { children: "素材不可用" }) }) }),
        /* @__PURE__ */ n("div", { className: "ws-video-compose-card-meta", children: [
          /* @__PURE__ */ i("strong", { className: "ws-video-compose-card-title", children: e.title || t?.title || `镜头 ${s + 1}` }),
          e.blockingIssues.length ? /* @__PURE__ */ i("small", { className: "ws-video-compose-card-blocking", children: e.blockingIssues[0] }) : null
        ] }),
        /* @__PURE__ */ n("footer", { children: [
          (e.color_grade && e.color_grade !== "none" || e.flash_in) && /* @__PURE__ */ i("small", { children: [e.color_grade && we[e.color_grade], e.flash_in && "闪白"].filter(Boolean).join(" · ") }),
          /* @__PURE__ */ i(
            pe,
            {
              active: M,
              label: "声音",
              icon: /* @__PURE__ */ i(q, { size: 12 }),
              onClick: () => f("sound")
            }
          ),
          d ? /* @__PURE__ */ i("span", {}) : /* @__PURE__ */ i(
            pe,
            {
              active: R,
              label: "转场",
              icon: /* @__PURE__ */ i(ze, { size: 12 }),
              onClick: () => f("transition")
            }
          )
        ] })
      ]
    }
  );
}
function pe({
  label: e,
  icon: s,
  active: d,
  onClick: t
}) {
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      className: d ? "is-active" : "",
      onClick: (p) => {
        p.stopPropagation(), t();
      },
      children: [
        s,
        e
      ]
    }
  );
}
function ci({
  title: e,
  items: s,
  resolveReferences: d,
  onSelect: t,
  onClose: p
}) {
  const [r, l] = I(), a = A(
    () => s.filter((c) => c.kind === "audio").map((c) => ({ item: c, references: d(c, "audio") })).filter((c) => c.references.length > 0),
    [s, d]
  );
  return /* @__PURE__ */ i("div", { className: "ws-video-compose-picker-backdrop", onMouseDown: p, children: /* @__PURE__ */ n(
    "section",
    {
      className: "ws-video-compose-picker",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": e,
      onMouseDown: (c) => c.stopPropagation(),
      children: [
        /* @__PURE__ */ n("header", { children: [
          r ? /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              onClick: () => l(void 0),
              "aria-label": "返回素材列表",
              children: /* @__PURE__ */ i(Be, { size: 17 })
            }
          ) : null,
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ i("strong", { children: r ? r.item.title : e }),
            /* @__PURE__ */ i("span", { children: r ? "选择一个音频" : "选择当前画布中已经生成的音频素材" })
          ] }),
          /* @__PURE__ */ i("button", { type: "button", onClick: p, "aria-label": "关闭", children: /* @__PURE__ */ i(Le, { size: 17 }) })
        ] }),
        r ? /* @__PURE__ */ n("div", { className: "ws-video-compose-picker-selection", children: [
          /* @__PURE__ */ i("div", { className: "ws-video-compose-picker-selection-modes", children: /* @__PURE__ */ n("span", { children: [
            "共 ",
            r.references.length,
            " 个音频"
          ] }) }),
          /* @__PURE__ */ i("div", { className: "ws-video-compose-picker-media-grid", children: r.references.map((c, g) => {
            const f = c.label || `音频 ${g + 1}`;
            return /* @__PURE__ */ n("article", { children: [
              /* @__PURE__ */ n("section", { className: "ws-video-compose-picker-single-preview", children: [
                /* @__PURE__ */ i(J, { size: 22, "aria-hidden": "true" }),
                c.mediaUrl ? /* @__PURE__ */ i(
                  "audio",
                  {
                    src: c.mediaUrl,
                    controls: !0,
                    preload: "none",
                    "aria-label": f
                  }
                ) : null
              ] }),
              /* @__PURE__ */ n("div", { children: [
                /* @__PURE__ */ i("strong", { children: f }),
                /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "ws-video-compose-picker-single-select",
                    onClick: () => t([c]),
                    children: [
                      /* @__PURE__ */ i(Ke, { size: 14 }),
                      "选择"
                    ]
                  }
                )
              ] })
            ] }, j(c));
          }) })
        ] }) : /* @__PURE__ */ i("div", { className: "ws-video-compose-picker-grid", children: a.length ? a.map((c) => {
          const { item: g, references: f } = c;
          return /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              onClick: () => {
                f.length === 1 ? t(f) : l(c);
              },
              children: [
                /* @__PURE__ */ n("span", { className: "ws-video-compose-picker-preview", children: [
                  g.preview.imageUrl ? /* @__PURE__ */ i(
                    "img",
                    {
                      src: g.preview.imageUrl,
                      alt: "",
                      loading: "lazy",
                      decoding: "async"
                    }
                  ) : /* @__PURE__ */ i(J, { size: 24 }),
                  f.length > 1 ? /* @__PURE__ */ n("small", { children: [
                    f.length,
                    " 个音频"
                  ] }) : null
                ] }),
                /* @__PURE__ */ i("strong", { children: g.title })
              ]
            },
            `${g.refId}:${g.versionID}`
          );
        }) : /* @__PURE__ */ n("div", { className: "ws-video-compose-picker-empty", children: [
          /* @__PURE__ */ i(J, { size: 28 }),
          /* @__PURE__ */ i("strong", { children: "暂无可用音频" }),
          /* @__PURE__ */ i("span", { children: "请先运行对应节点，或通过引用节点添加素材。" })
        ] }) })
      ]
    }
  ) });
}
await window.DeverFront?.ensureCompat?.(["@/components/media/first-frame-video"]);
const H = window.DeverFront?.sdk?.getCompatModule("@/components/media/first-frame-video");
if (!H || Object.keys(H).length === 0)
  throw new Error("[dever-front-plugin] 宿主未注册兼容模块 @/components/media/first-frame-video");
const ui = H.FirstFrameVideo, me = [
  { value: "auto", label: "跟随首个镜头" },
  { value: "1280x720", label: "720P" },
  { value: "1920x1080", label: "1080P" },
  { value: "3840x2160", label: "4K" }
], pi = [], mi = 50;
function Ui({
  teamId: e,
  projectId: s,
  canvasId: d,
  outputAssetId: t,
  composition: p,
  referenceItems: r,
  connectedMediaReferences: l = pi,
  readonly: a = !1,
  running: c = !1,
  fullScreen: g = !1,
  finalOutput: f,
  onChange: T,
  onConnectedMediaEdgeRemove: E,
  onRun: v,
  onOpenDetail: b
}) {
  const u = A(
    () => de(p) || qe(),
    [p]
  ), [S, O] = I(
    u.clips[0]?.id || ""
  ), [R, M] = I(
    ""
  ), [C, k] = I(""), [Q, W] = I(""), [Oe, B] = I(""), [Z, L] = I([]), [Se, De] = I(
    "before"
  ), x = G(null), $ = G(""), V = G([]), ee = A(
    () => ce(u.clips, Z, (o) => o.id),
    [Z, u.clips]
  ), w = u.clips.find((o) => o.id === S) || u.clips[0], _e = w ? Ni(r, w.visualVideo) : void 0, ie = Xe(u), F = Ye(u), [Ee, Me] = I(!1), xe = Ee || c || a || u.clips.length === 0 || F.length > 0, Ve = A(() => {
    const o = /* @__PURE__ */ new Map();
    for (const m of r)
      m.refId && m.versionID && o.set(`${m.refId}:${m.versionID}`, m);
    return o;
  }, [r]), ne = A(
    () => bi(l, r),
    [l, r]
  );
  ve(() => {
    if (a || !T)
      return;
    const o = wi(u, ne);
    o !== u && (o.clips.some((m) => m.id === S) || (O(o.clips[0]?.id || ""), M("")), T(o));
  }, [ne, T, a, S, u]);
  const y = (o) => {
    a || T?.(de(o));
  }, _ = (o, m) => {
    y({
      ...u,
      clips: u.clips.map(
        (h) => h.id === o ? { ...h, ...m } : h
      )
    });
  }, Pe = (o, m) => {
    O(o), M(
      (h) => S === o && h === m ? "" : m
    );
  }, re = (o) => {
    const m = o[0];
    if (m) {
      if (C === "clip") {
        const h = o.map((N) => Ne(N));
        y({ ...u, clips: [...u.clips, ...h] }), O(h[0]?.id || "");
      } else if (C === "original" && w)
        _(w.id, {
          originalAudioSource: m
        });
      else if (C === "speech" && w) {
        const h = Ii(m);
        _(w.id, {
          speechTracks: [...w.speechTracks, h]
        });
      } else C === "global" && y({
        ...u,
        audioTracks: [
          ...u.audioTracks,
          Ti(m)
        ]
      });
      k("");
    }
  }, Ae = (o) => {
    const m = u.clips.map((h) => h.id);
    $.current = o, V.current = m, W(o), B(""), L(m);
  }, Ue = (o, m) => {
    const h = $.current, N = V.current;
    if (!h || !o || h === o || !N.includes(h) || !N.includes(o))
      return;
    const P = m.currentTarget.getBoundingClientRect(), te = m.currentTarget.parentElement?.getBoundingClientRect(), ae = !!(te && P.width * 1.5 < te.width) ? m.clientX < P.left + P.width / 2 ? "before" : "after" : m.clientY < P.top + P.height / 2 ? "before" : "after", K = Qe(
      N,
      h,
      o,
      ae,
      ($e) => $e
    );
    B(o), De(ae), !ue(N, K) && (V.current = K, L(K));
  }, oe = () => {
    $.current = "", V.current = [], W(""), B(""), L([]);
  }, Re = () => {
    const o = ce(
      u.clips,
      V.current,
      (m) => m.id
    );
    ue(
      u.clips.map((m) => m.id),
      o.map((m) => m.id)
    ) || y({ ...u, clips: o }), oe();
  }, se = /* @__PURE__ */ n(
    "section",
    {
      className: `ws-video-compose ${g ? "is-fullscreen" : "is-compact"}`,
      children: [
        /* @__PURE__ */ n("header", { className: "ws-video-compose-head", children: [
          /* @__PURE__ */ n("div", { className: "ws-video-compose-actions nodrag", children: [
            g ? /* @__PURE__ */ n("span", { children: [
              /* @__PURE__ */ i(le, { size: 14 }),
              "视频合成"
            ] }) : null,
            /* @__PURE__ */ n("small", { children: [
              u.clips.length,
              " 个镜头",
              ie > 0 ? ` · ${Ce(ie)} 秒` : "",
              F.length ? ` · ${F.length} 项待处理` : ""
            ] })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            a ? null : /* @__PURE__ */ n("button", { type: "button", onClick: () => k("clip"), children: [
              /* @__PURE__ */ i(fe, { size: 13 }),
              "添加镜头"
            ] }),
            !g && b ? /* @__PURE__ */ n("button", { type: "button", onClick: b, children: [
              /* @__PURE__ */ i(Ge, { size: 13 }),
              "打开合成器"
            ] }) : null,
            v ? /* @__PURE__ */ i(ke, { label: F[0] || "开始合成", children: /* @__PURE__ */ i("span", { className: "ws-video-compose-tooltip-trigger", children: /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "is-primary",
                disabled: xe,
                onClick: () => v(u),
                children: [
                  c ? /* @__PURE__ */ i(Je, { size: 13, className: "ws-spin" }) : /* @__PURE__ */ i(be, { size: 13, fill: "currentColor" }),
                  c ? "合成中" : "开始合成"
                ]
              }
            ) }) }) : null
          ] })
        ] }),
        /* @__PURE__ */ i(
          "div",
          {
            ref: x,
            className: "ws-video-compose-grid nodrag nowheel",
            onDragOver: (o) => {
              if (!$.current || !x.current)
                return;
              const m = x.current.getBoundingClientRect();
              o.clientY < m.top + 36 ? x.current.scrollTop -= 12 : o.clientY > m.bottom - 36 && (x.current.scrollTop += 12);
            },
            children: u.clips.length ? ee.map((o, m) => /* @__PURE__ */ i(
              di,
              {
                clip: o,
                index: m,
                last: m === ee.length - 1,
                item: Ve.get(
                  He(o.visualVideo)
                ),
                selected: o.id === w?.id,
                readonly: a,
                wholeCardDraggable: g,
                dragging: Q === o.id,
                dropPlacement: Oe === o.id && Q !== o.id ? Se : void 0,
                onSelect: () => O(o.id),
                onPanel: (h) => Pe(o.id, h),
                onRemove: () => {
                  o.sourceEdgeId && E?.(o.sourceEdgeId);
                  const h = o.sourceEdgeId ? u.clips.filter(
                    (N) => N.sourceEdgeId !== o.sourceEdgeId
                  ) : u.clips.filter((N) => N.id !== o.id);
                  y({ ...u, clips: h }), h.some((N) => N.id === S) || (O(h[0]?.id || ""), M(""));
                },
                onDuration: (h) => {
                  o.duration <= 0 && h > 0 && _(o.id, {
                    duration: h
                  });
                },
                onDragStart: () => Ae(o.id),
                onDragOver: (h) => Ue(o.id, h),
                onDrop: Re,
                onDragEnd: oe
              },
              o.id
            )) : /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                className: "ws-video-compose-empty",
                disabled: a,
                onClick: () => k("clip"),
                children: [
                  /* @__PURE__ */ i(le, { size: 26 }),
                  /* @__PURE__ */ i("strong", { children: "等待添加镜头" }),
                  /* @__PURE__ */ i("span", { children: "从资产中选择视频镜头" })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ n("details", { className: "ws-compose-finishing nodrag nopan nowheel", children: [
          /* @__PURE__ */ i("summary", { children: "精剪与包装" }),
          /* @__PURE__ */ n("fieldset", { disabled: a || c, children: [
            /* @__PURE__ */ n("label", { children: [
              /* @__PURE__ */ i("input", { type: "checkbox", checked: u.settings.target_resolution === "1080p" && u.settings.quality_preset === "broadcast", onChange: (o) => y({ ...u, settings: { ...u.settings, target_resolution: o.target.checked ? "1080p" : "", quality_preset: o.target.checked ? "broadcast" : "" } }) }),
              "1080P 广播超采锐化"
            ] }),
            /* @__PURE__ */ n("label", { children: [
              /* @__PURE__ */ i("input", { type: "checkbox", checked: !!u.broadcast_audio, onChange: (o) => y({ ...u, broadcast_audio: o.target.checked }) }),
              "播音四轨混音"
            ] }),
            /* @__PURE__ */ n("label", { children: [
              /* @__PURE__ */ i("input", { type: "checkbox", checked: !!u.preserve_ambience, onChange: (o) => y({ ...u, preserve_ambience: o.target.checked }) }),
              "保留真实环境音"
            ] }),
            w && /* @__PURE__ */ n(U, { children: [
              /* @__PURE__ */ n("label", { children: [
                "调色预设 · ",
                w.title,
                /* @__PURE__ */ i("select", { value: w.color_grade || "none", onChange: (o) => _(w.id, { color_grade: o.target.value }), children: Object.entries(we).map(([o, m]) => /* @__PURE__ */ i("option", { value: o, children: m }, o)) })
              ] }),
              /* @__PURE__ */ n("label", { children: [
                /* @__PURE__ */ i("input", { type: "checkbox", checked: !!w.flash_in, onChange: (o) => _(w.id, { flash_in: o.target.checked }) }),
                "闪白入场"
              ] })
            ] }),
            /* @__PURE__ */ i(hi, { value: u, update: y, onInvalid: Me })
          ] })
        ] }),
        w && R ? /* @__PURE__ */ i(
          gi,
          {
            clip: w,
            panel: R,
            readonly: a,
            onChange: (o) => _(w.id, o),
            onChooseOriginal: () => k("original"),
            onChooseSpeech: () => k("speech")
          }
        ) : null,
        g ? /* @__PURE__ */ i(
          vi,
          {
            composition: u,
            readonly: a,
            onChooseAudio: () => k("global"),
            onChange: y
          }
        ) : null
      ]
    }
  );
  return /* @__PURE__ */ n(U, { children: [
    g ? /* @__PURE__ */ n("div", { className: "ws-video-compose-workspace", children: [
      /* @__PURE__ */ i("div", { className: "ws-video-compose-operations", children: se }),
      /* @__PURE__ */ i(
        fi,
        {
          clip: w,
          item: _e,
          finalOutput: f
        }
      )
    ] }) : se,
    C === "clip" && !a ? /* @__PURE__ */ i(
      Fe,
      {
        fallback: /* @__PURE__ */ i(ri, { label: "正在加载资产选择器", overlay: !0 }),
        children: /* @__PURE__ */ i(
          ni,
          {
            open: !0,
            teamID: e,
            scopeProjectID: s,
            title: "添加镜头",
            description: "可进入集合选择视频，选中的镜头将按顺序追加。",
            initialFilters: {
              sourceType: "project",
              projectID: s,
              canvasID: d
            },
            allowedKinds: ["video"],
            includeOfficial: !1,
            multiple: !0,
            maxSelection: mi,
            confirmSelection: !0,
            contentMode: "full",
            notificationMode: "inline",
            validateAsset: (o) => o.id === t ? "不能添加此合成节点自己的成片。" : ge(o).length > 0 ? "" : "该资产没有可用的视频。",
            onConfirm: (o) => re(o.flatMap(ge)),
            onClose: () => k("")
          }
        )
      }
    ) : C && C !== "clip" ? /* @__PURE__ */ i(
      ci,
      {
        title: C === "original" ? "选择原声来源" : C === "global" ? "添加全片声音" : "添加语音",
        items: r,
        resolveReferences: Ie,
        onSelect: re,
        onClose: () => k("")
      }
    ) : null
  ] });
}
function hi({
  value: e,
  update: s,
  onInvalid: d
}) {
  const t = e.packaging?.template || "none", p = e.packaging?.props || {}, r = p.watermark || {}, l = p.progress_bar || {}, a = (v) => s({
    ...e,
    packaging: { template: t, props: { ...p, ...v } }
  }), [c, g] = I(null), [f, T] = I(""), E = (v) => {
    g(v);
    try {
      const b = JSON.parse(v);
      if (!b || typeof b.props != "object" || b.props === null || Array.isArray(b.props) || !Array.isArray(b.sfx_cues))
        throw new Error("需要 props 对象和 sfx_cues 数组");
      for (const u of b.sfx_cues)
        if (!u || !["whoosh", "sub_boom", "chime", "pop", "tick"].includes(u.type) || !Number.isFinite(u.time_sec) || u.time_sec < 0 || !Number.isFinite(u.volume) || u.volume < 0 || u.volume > 1)
          throw new Error("请检查音效类型、起点和音量（0–1）");
      s({
        ...e,
        packaging: { template: t, props: b.props },
        sfx_cues: b.sfx_cues
      }), T(""), d(!1);
    } catch (b) {
      T(b instanceof Error ? b.message : "JSON 格式错误"), d(!0);
    }
  };
  return /* @__PURE__ */ n(U, { children: [
    /* @__PURE__ */ n("label", { children: [
      "包装模板",
      /* @__PURE__ */ i(
        "select",
        {
          value: t,
          onChange: (v) => {
            g(null), T(""), d(!1), s({
              ...e,
              packaging: {
                template: v.target.value,
                props: p
              }
            });
          },
          children: Object.entries(We).map(([v, b]) => /* @__PURE__ */ i("option", { value: v, children: b }, v))
        }
      )
    ] }),
    t !== "none" && /* @__PURE__ */ n(U, { children: [
      /* @__PURE__ */ n("label", { children: [
        "水印文字",
        /* @__PURE__ */ i(
          "input",
          {
            value: String(r.text ?? ""),
            onChange: (v) => a({ watermark: { ...r, text: v.target.value } })
          }
        )
      ] }),
      /* @__PURE__ */ n("label", { children: [
        "水印透明度",
        /* @__PURE__ */ i(
          "input",
          {
            type: "number",
            min: "0",
            max: "1",
            step: "0.05",
            value: Number(r.opacity ?? 0.5),
            onChange: (v) => a({
              watermark: {
                ...r,
                opacity: Math.min(1, Math.max(0, Number(v.target.value)))
              }
            })
          }
        )
      ] }),
      /* @__PURE__ */ n("label", { children: [
        /* @__PURE__ */ i(
          "input",
          {
            type: "checkbox",
            checked: l.enabled === !0,
            onChange: (v) => a({
              progress_bar: { ...l, enabled: v.target.checked }
            })
          }
        ),
        "底部进度条"
      ] }),
      /* @__PURE__ */ n("label", { children: [
        "进度条标签",
        /* @__PURE__ */ i(
          "input",
          {
            value: String(l.label ?? ""),
            onChange: (v) => a({ progress_bar: { ...l, label: v.target.value } })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ n("details", { className: "ws-compose-json", children: [
      /* @__PURE__ */ i("summary", { children: "高级包装 Props / SFX JSON" }),
      /* @__PURE__ */ i(
        "textarea",
        {
          "aria-label": "高级包装 Props / SFX JSON",
          "aria-invalid": !!f,
          value: c ?? JSON.stringify({ props: p, sfx_cues: e.sfx_cues ?? [] }, null, 2),
          onChange: (v) => E(v.target.value),
          onBlur: () => {
            f || g(null);
          }
        }
      ),
      f && /* @__PURE__ */ i("small", { role: "alert", children: f })
    ] })
  ] });
}
function gi({
  clip: e,
  panel: s,
  readonly: d,
  onChange: t,
  onChooseOriginal: p,
  onChooseSpeech: r
}) {
  return /* @__PURE__ */ n("div", { className: "ws-video-compose-inspector nodrag nowheel", children: [
    /* @__PURE__ */ i("strong", { children: s === "sound" ? "声音" : "转场" }),
    s === "sound" ? /* @__PURE__ */ n("div", { className: "ws-video-compose-sound-fields", children: [
      /* @__PURE__ */ n("button", { type: "button", disabled: d, onClick: p, children: [
        /* @__PURE__ */ i(q, { size: 13 }),
        e.originalAudioSource?.label || "选择原声来源"
      ] }),
      /* @__PURE__ */ n("label", { children: [
        /* @__PURE__ */ i("span", { children: "原声音量" }),
        /* @__PURE__ */ i(
          "input",
          {
            type: "range",
            min: "0",
            max: "1",
            step: "0.05",
            value: e.originalVolume,
            disabled: d || !e.originalAudioSource,
            onChange: (l) => t({
              originalVolume: Number(l.target.value)
            })
          }
        ),
        /* @__PURE__ */ n("small", { children: [
          Math.round(e.originalVolume * 100),
          "%"
        ] })
      ] }),
      e.originalAudioSource ? /* @__PURE__ */ i(
        "button",
        {
          type: "button",
          disabled: d,
          onClick: () => t({ originalAudioSource: void 0 }),
          children: "移除原声"
        }
      ) : null,
      /* @__PURE__ */ n("button", { type: "button", disabled: d, onClick: r, children: [
        /* @__PURE__ */ i(q, { size: 13 }),
        "添加语音"
      ] }),
      e.speechTracks.map((l, a) => /* @__PURE__ */ n("div", { className: "ws-video-compose-speech-track", children: [
        /* @__PURE__ */ i("strong", { children: l.audio?.label || `语音 ${a + 1}` }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "镜头起点" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "number",
              min: "0",
              step: "0.1",
              value: l.startTime,
              readOnly: d,
              onChange: (c) => t({
                speechTracks: z(
                  e.speechTracks,
                  l.id,
                  { startTime: Number(c.target.value) }
                )
              })
            }
          ),
          "秒"
        ] }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "源起点" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "number",
              min: "0",
              step: "0.1",
              value: l.sourceStart,
              readOnly: d,
              onChange: (c) => t({
                speechTracks: z(
                  e.speechTracks,
                  l.id,
                  { sourceStart: Number(c.target.value) }
                )
              })
            }
          ),
          "秒"
        ] }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "超出镜头" }),
          /* @__PURE__ */ n(
            "select",
            {
              value: l.fit,
              disabled: d,
              onChange: (c) => t({
                speechTracks: z(
                  e.speechTracks,
                  l.id,
                  {
                    fit: c.target.value
                  }
                )
              }),
              children: [
                /* @__PURE__ */ i("option", { value: "trim", children: "自动裁剪" }),
                /* @__PURE__ */ i("option", { value: "strict", children: "阻止合成" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "音量" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "range",
              min: "0",
              max: "1",
              step: "0.05",
              value: l.volume,
              disabled: d,
              onChange: (c) => t({
                speechTracks: z(
                  e.speechTracks,
                  l.id,
                  { volume: Number(c.target.value) }
                )
              })
            }
          ),
          /* @__PURE__ */ n("small", { children: [
            Math.round(l.volume * 100),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            disabled: d,
            onClick: () => t({
              speechTracks: e.speechTracks.filter(
                (c) => c.id !== l.id
              )
            }),
            children: "移除"
          }
        )
      ] }, l.id)),
      e.blockingIssues.length ? /* @__PURE__ */ i("div", { className: "ws-video-compose-blocking", children: e.blockingIssues.map((l) => /* @__PURE__ */ i("span", { children: l }, l)) }) : null
    ] }) : /* @__PURE__ */ n("div", { className: "ws-video-compose-transition-fields", children: [
      /* @__PURE__ */ n("label", { children: [
        /* @__PURE__ */ i("span", { children: "转场" }),
        /* @__PURE__ */ i(
          "select",
          {
            value: e.transitionToNext.type,
            disabled: d,
            onChange: (l) => t({
              transitionToNext: {
                ...e.transitionToNext,
                type: l.target.value
              }
            }),
            children: Ze.map((l) => /* @__PURE__ */ i("optgroup", { label: l.name, children: l.options.map((a) => /* @__PURE__ */ i("option", { value: a.key, children: a.name }, a.key)) }, l.name))
          }
        )
      ] }),
      e.transitionToNext.type !== "none" ? /* @__PURE__ */ n("label", { children: [
        /* @__PURE__ */ i("span", { children: "时长" }),
        /* @__PURE__ */ i(
          "input",
          {
            type: "number",
            min: "0.1",
            max: "5",
            step: "0.1",
            value: e.transitionToNext.durationMs / 1e3,
            readOnly: d,
            onChange: (l) => t({
              transitionToNext: {
                ...e.transitionToNext,
                durationMs: Math.round(Number(l.target.value) * 1e3)
              }
            })
          }
        ),
        "秒"
      ] }) : null
    ] })
  ] });
}
function vi({
  composition: e,
  readonly: s,
  onChooseAudio: d,
  onChange: t
}) {
  const p = me.some(
    (r) => r.value === e.settings.resolution
  );
  return /* @__PURE__ */ n("div", { className: "ws-video-compose-global nodrag", children: [
    /* @__PURE__ */ n("label", { children: [
      /* @__PURE__ */ i("span", { children: "分辨率" }),
      /* @__PURE__ */ n(
        "select",
        {
          value: e.settings.resolution,
          disabled: s,
          onChange: (r) => t({
            ...e,
            settings: {
              ...e.settings,
              resolution: r.target.value
            }
          }),
          children: [
            p ? null : /* @__PURE__ */ i("option", { value: e.settings.resolution, children: e.settings.resolution.replace("x", " × ") }),
            me.map((r) => /* @__PURE__ */ i("option", { value: r.value, children: r.label }, r.value))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ n("label", { children: [
      /* @__PURE__ */ i("span", { children: "帧率" }),
      /* @__PURE__ */ n(
        "select",
        {
          value: e.settings.fps,
          disabled: s,
          onChange: (r) => t({
            ...e,
            settings: {
              ...e.settings,
              fps: Number(r.target.value)
            }
          }),
          children: [
            /* @__PURE__ */ i("option", { value: 0, children: "跟随首个镜头" }),
            [24, 25, 30, 50, 60].map((r) => /* @__PURE__ */ n("option", { value: r, children: [
              r,
              " 帧/秒"
            ] }, r))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ n("div", { className: "ws-video-compose-global-audio", children: [
      /* @__PURE__ */ n("div", { className: "ws-video-compose-global-audio-head", children: [
        /* @__PURE__ */ i("strong", { children: "全片声音" }),
        /* @__PURE__ */ n("button", { type: "button", disabled: s, onClick: d, children: [
          /* @__PURE__ */ i(fe, { size: 13 }),
          "添加全片声音"
        ] })
      ] }),
      e.audioTracks.map((r, l) => /* @__PURE__ */ n("div", { className: "ws-video-compose-speech-track", children: [
        /* @__PURE__ */ i("strong", { children: r.audio?.label || `全片声音 ${l + 1}` }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "类型" }),
          /* @__PURE__ */ n(
            "select",
            {
              value: r.kind,
              disabled: s,
              onChange: (a) => {
                const c = a.target.value;
                t({
                  ...e,
                  audioTracks: D(
                    e.audioTracks,
                    r.id,
                    {
                      kind: c,
                      fit: c === "music" ? "trim" : "strict",
                      loop: c === "music" && r.loop,
                      fadeOut: c === "music" ? Math.max(1, r.fadeOut) : 0
                    }
                  )
                });
              },
              children: [
                /* @__PURE__ */ i("option", { value: "music", children: "背景音乐" }),
                /* @__PURE__ */ i("option", { value: "narration", children: "全片语音" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "全片起点" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "number",
              min: "0",
              step: "0.1",
              value: r.startTime,
              readOnly: s,
              onChange: (a) => t({
                ...e,
                audioTracks: D(
                  e.audioTracks,
                  r.id,
                  { startTime: Number(a.target.value) }
                )
              })
            }
          ),
          "秒"
        ] }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "源起点" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "number",
              min: "0",
              step: "0.1",
              value: r.sourceStart,
              readOnly: s,
              onChange: (a) => t({
                ...e,
                audioTracks: D(
                  e.audioTracks,
                  r.id,
                  { sourceStart: Number(a.target.value) }
                )
              })
            }
          ),
          "秒"
        ] }),
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "超出全片" }),
          /* @__PURE__ */ n(
            "select",
            {
              value: r.fit,
              disabled: s,
              onChange: (a) => t({
                ...e,
                audioTracks: D(
                  e.audioTracks,
                  r.id,
                  {
                    fit: a.target.value
                  }
                )
              }),
              children: [
                /* @__PURE__ */ i("option", { value: "trim", children: "自动裁剪" }),
                /* @__PURE__ */ i("option", { value: "strict", children: "阻止合成" })
              ]
            }
          )
        ] }),
        r.kind === "music" ? /* @__PURE__ */ n(U, { children: [
          /* @__PURE__ */ n("label", { children: [
            /* @__PURE__ */ i(
              "input",
              {
                type: "checkbox",
                checked: r.loop,
                disabled: s,
                onChange: (a) => t({
                  ...e,
                  audioTracks: D(
                    e.audioTracks,
                    r.id,
                    { loop: a.target.checked }
                  )
                })
              }
            ),
            /* @__PURE__ */ i("span", { children: "循环铺满" })
          ] }),
          /* @__PURE__ */ n("label", { children: [
            /* @__PURE__ */ i("span", { children: "淡出" }),
            /* @__PURE__ */ i(
              "input",
              {
                type: "number",
                min: "0",
                max: "10",
                step: "0.1",
                value: r.fadeOut,
                readOnly: s,
                onChange: (a) => t({
                  ...e,
                  audioTracks: D(
                    e.audioTracks,
                    r.id,
                    { fadeOut: Number(a.target.value) }
                  )
                })
              }
            ),
            "秒"
          ] })
        ] }) : null,
        /* @__PURE__ */ n("label", { children: [
          /* @__PURE__ */ i("span", { children: "音量" }),
          /* @__PURE__ */ i(
            "input",
            {
              type: "range",
              min: "0",
              max: "1",
              step: "0.05",
              value: r.volume,
              disabled: s,
              onChange: (a) => t({
                ...e,
                audioTracks: D(
                  e.audioTracks,
                  r.id,
                  { volume: Number(a.target.value) }
                )
              })
            }
          ),
          /* @__PURE__ */ n("small", { children: [
            Math.round(r.volume * 100),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            disabled: s,
            onClick: () => t({
              ...e,
              audioTracks: e.audioTracks.filter(
                (a) => a.id !== r.id
              )
            }),
            children: "移除"
          }
        )
      ] }, r.id))
    ] })
  ] });
}
function fi({
  clip: e,
  item: s,
  finalOutput: d
}) {
  const t = e?.visualVideo?.mediaUrl || s?.preview.videoUrl || "", p = e?.visualVideo?.mediaThumbnail || s?.preview.videoPosterUrl || "", r = ei(d), [l, a] = I(
    r ? "final" : "clip"
  );
  ve(() => {
    r && a("final");
  }, [r, d]);
  const c = l === "final" && r;
  return /* @__PURE__ */ n("aside", { className: "ws-video-compose-preview", children: [
    /* @__PURE__ */ n("header", { children: [
      /* @__PURE__ */ i("strong", { children: c ? "合成结果" : e?.title || "视频预览" }),
      /* @__PURE__ */ n("div", { className: "ws-video-compose-preview-modes", children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: c ? "" : "is-active",
            disabled: !e,
            onClick: () => a("clip"),
            children: "当前镜头"
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: c ? "is-active" : "",
            disabled: !r,
            onClick: () => a("final"),
            children: "合成结果"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ i("div", { children: c ? /* @__PURE__ */ i(
      oi,
      {
        output: d,
        fallback: "视频合成结果",
        className: "ws-video-compose-final-output"
      }
    ) : t ? /* @__PURE__ */ i(
      ui,
      {
        src: t,
        poster: p || void 0,
        controls: !0,
        playsInline: !0,
        preload: p ? "none" : "metadata"
      },
      t
    ) : s?.preview.imageUrl ? /* @__PURE__ */ i(
      "img",
      {
        src: s.preview.imageUrl,
        alt: "",
        loading: "lazy",
        decoding: "async"
      }
    ) : /* @__PURE__ */ n("span", { children: [
      /* @__PURE__ */ i(be, { size: 28 }),
      "选择左侧镜头后预览"
    ] }) })
  ] });
}
function Ne(e, s = "") {
  return {
    id: yi(),
    title: e.label || "镜头",
    ...s ? { sourceEdgeId: s } : {},
    visualVideo: e,
    originalAudioSource: e,
    duration: 0,
    originalVolume: 1,
    speechTracks: [],
    subtitleTracks: [],
    useOriginalVideo: !1,
    blockingIssues: [],
    transitionToNext: {
      type: "none",
      durationMs: 500
    }
  };
}
function bi(e, s) {
  const d = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), p = [], r = /* @__PURE__ */ new Map();
  for (const l of e) {
    if (!l.edge.id || si(l.source) !== "video")
      continue;
    d.add(l.edge.id);
    const a = r.get(l.edge.id) || {
      complete: !0,
      references: []
    };
    r.set(l.edge.id, a);
    const c = ti(s, l.source);
    if (!c) {
      a.complete = !1;
      continue;
    }
    const g = Ie(c, "video");
    if (!g.length) {
      a.complete = !1;
      continue;
    }
    a.references.push(...g);
  }
  for (const [l, a] of r)
    !a.complete || !a.references.length || (t.add(l), p.push(
      ...a.references.map((c) => ({ edgeId: l, reference: c }))
    ));
  return { edgeIds: d, resolvedEdgeIds: t, references: p };
}
function wi(e, s) {
  const d = /* @__PURE__ */ new Map();
  for (const l of s.references) {
    const a = he(l);
    a && !d.has(a) && d.set(a, l);
  }
  let t = !1;
  const p = /* @__PURE__ */ new Set(), r = e.clips.flatMap((l) => {
    if (!l.sourceEdgeId || !ai({ id: l.sourceEdgeId }))
      return [l];
    if (!s.edgeIds.has(l.sourceEdgeId))
      return t = !0, [];
    if (!s.resolvedEdgeIds.has(l.sourceEdgeId))
      return [l];
    const a = he({
      edgeId: l.sourceEdgeId,
      reference: l.visualVideo
    });
    return !a || !d.has(a) || p.has(a) ? (t = !0, []) : (p.add(a), [l]);
  });
  for (const [l, a] of d) {
    if (p.has(l))
      continue;
    const c = j(a.reference), g = r.findIndex(
      (f) => !f.sourceEdgeId && j(f.visualVideo) === c
    );
    g >= 0 ? r[g] = {
      ...r[g],
      sourceEdgeId: a.edgeId
    } : r.push(Ne(a.reference, a.edgeId)), p.add(l), t = !0;
  }
  return t ? { ...e, clips: r } : e;
}
function he(e) {
  const s = j(e.reference);
  return e.edgeId && s ? `${e.edgeId}:${s}` : "";
}
function Ci(e) {
  const s = Number(e.refId || 0), d = Number(e.versionID || 0);
  return !s || !d ? null : { assetId: s, versionId: d, label: e.title };
}
function Ie(e, s) {
  const d = Ci(e);
  if (!d)
    return [];
  const t = s === "video" ? e.preview.videoUrl : e.preview.audioUrl, p = ki([
    ...X(e.output, s),
    ...X(e.asset, s),
    ...t ? [
      {
        url: t,
        thumbnail: s === "video" ? e.preview.videoPosterUrl : void 0
      }
    ] : []
  ]);
  return p.length ? Te(d, p, s) : [d];
}
function ge(e) {
  return !e.versionID || e.kind !== "video" ? [] : Te(
    { assetId: e.id, versionId: e.versionID, label: e.name },
    X(e.version?.content, "video"),
    "video"
  );
}
function Te(e, s, d) {
  const t = d === "video" ? "视频" : "音频";
  return s.map((p, r) => ({
    ...e,
    label: s.length > 1 ? `${e.label || t} · ${t} ${r + 1}` : e.label,
    mediaIndex: r + 1,
    mediaUrl: p.url,
    ...p.thumbnail ? { mediaThumbnail: p.thumbnail } : {}
  }));
}
function ki(e) {
  const s = /* @__PURE__ */ new Map();
  for (const d of e) {
    const t = d.url.trim();
    if (!t)
      continue;
    const p = s.get(t);
    if (!p) {
      s.set(t, { ...d, url: t });
      continue;
    }
    !p.thumbnail && d.thumbnail && s.set(t, { ...p, thumbnail: d.thumbnail });
  }
  return Array.from(s.values());
}
function Ni(e, s) {
  if (s)
    return e.find(
      (d) => Number(d.refId || 0) === s.assetId && Number(d.versionID || 0) === s.versionId
    );
}
function Ii(e) {
  return {
    id: ye(),
    audio: e,
    startTime: 0,
    sourceStart: 0,
    fit: "trim",
    kind: "dialogue",
    text: "",
    volume: 1
  };
}
function Ti(e) {
  return {
    id: ye("global-audio"),
    audio: e,
    startTime: 0,
    sourceStart: 0,
    kind: "music",
    volume: 0.35,
    fit: "trim",
    loop: !1,
    fadeOut: 1
  };
}
function z(e, s, d) {
  return e.map(
    (t) => t.id === s ? { ...t, ...d } : t
  );
}
function D(e, s, d) {
  return e.map(
    (t) => t.id === s ? { ...t, ...d } : t
  );
}
function yi() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? `clip-${crypto.randomUUID()}` : `clip-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
function ye(e = "speech") {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? `${e}-${crypto.randomUUID()}` : `${e}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
export {
  Ui as VideoComposeView
};
