import { j as a, a as p } from "./space-storyboard-material-CdxHZYDj.js";
import { S as h, a as L, d as j } from "./react-Dn6t2o0C.js";
import { b as F } from "./vendor-icons-P0BZxc8N.js";
import { C as N } from "./space-content-view-DVZGI507.js";
import { A as P } from "./asset-text-content-editor-3z0Zd0vl.js";
import { q as U, e as Y, t as q, u as z, v as H, B as J } from "./asset-preview-CCVaVT7d.js";
import { M as Q, R as X } from "./media-inspector-gallery-DKsDeh-i.js";
import { e as R, a as x } from "./file-kind-BapwDkNh.js";
import { n as u, C as S } from "./node-detail-header-Ca0YNhsZ.js";
import { S as Z, a as $, b as w, c as W } from "./space-storyboard-workspace-C67Y52JF.js";
const K = x(
  () => import("./space-storyboard-view-DGv8pNUT.js")
), ee = R(
  K,
  (e) => e.StoryboardView
), ae = ee.Component, te = x(
  () => import("./node-detail-storyboard-grid-DpP3g75g.js").then((e) => e.n)
), re = R(
  te,
  (e) => e.NodeDetailStoryboardGrid
), oe = re.Component;
function Se({
  content: e,
  assetKind: r,
  mediaOutput: i,
  mediaKind: t,
  mediaPrompt: l,
  readonly: o,
  referenceItems: f,
  canvasNodes: v,
  canvasEdges: c,
  storyboardSourceNodeId: T,
  storyboardFocus: b,
  storyboardInitialSectionId: D,
  storyboardWorkspace: s,
  storyboardWorkflowAction: I,
  storyboardWorkTypes: M,
  storyboardReferencePurposes: y,
  referenceProvider: A,
  onConfirmStoryboard: G,
  onCreateStoryboardRevision: V,
  onGenerateStoryboardShot: _,
  onSaveStoryboardShotEdit: g,
  onLoadVoiceOptions: E,
  storyboardPromptVersion: O,
  onChange: m
}) {
  if (i !== void 0 && (t === "image" || t === "video"))
    return /* @__PURE__ */ a(C, { kind: t, output: i });
  if (i !== void 0 && t === "audio")
    return /* @__PURE__ */ a(
      C,
      {
        kind: "audio",
        output: i,
        prompt: l
      }
    );
  if (i !== void 0)
    return /* @__PURE__ */ a(
      N,
      {
        className: "ws-node-detail-media",
        output: i,
        emptyText: "暂无媒体内容",
        mediaLayout: "chat"
      }
    );
  if (e.mode === "setting")
    return /* @__PURE__ */ a(
      Z,
      {
        groups: s?.groups || [],
        onReferenceResult: o ? void 0 : s?.onReferenceResult,
        settings: { materials: U(e.value)?.materials },
        renderNode: s?.renderNode || (() => null),
        variant: "detail"
      }
    );
  if (e.mode === "storyboard_grid")
    return /* @__PURE__ */ a(h, { fallback: /* @__PURE__ */ a(S, { label: "正在加载分镜宫格" }), children: /* @__PURE__ */ a(
      oe,
      {
        grid: e.value,
        readonly: o,
        referenceProvider: A,
        onChange: (n) => m(u(e, n))
      }
    ) });
  if (e.mode === "storyboard") {
    const n = e.value;
    return /* @__PURE__ */ a(h, { fallback: /* @__PURE__ */ a(S, { label: "正在加载分镜内容" }), children: /* @__PURE__ */ a(
      ae,
      {
        storyboard: n,
        editable: !o,
        referenceItems: f,
        canvasNodes: v,
        canvasEdges: c,
        storyboardSourceNodeId: T,
        workTypeSpecs: M,
        purposeSpecs: y,
        focus: b,
        workflowAction: I,
        onConfirm: G,
        onCreateRevision: V,
        onGenerateShot: _,
        onSaveShotEdit: g && ((d) => g(u(e, d))),
        loadVoiceOptions: E,
        promptVersion: O,
        productionGroups: s?.groups,
        onChange: (d) => m(u(e, d)),
        showSaveStatus: !1,
        renderWorkspace: (d, B, k) => /* @__PURE__ */ a(
          ie,
          {
            initialSectionId: b?.section === "materials" ? $ : D,
            storyboardWorkspace: s,
            onReferenceResult: o ? void 0 : s?.onReferenceResult,
            mediaAspect: n.aspect_ratio,
            settings: B,
            scriptContent: d,
            overviewContent: k
          }
        )
      }
    ) });
  }
  return e.mode === "file" ? /* @__PURE__ */ a(
    le,
    {
      content: e,
      readonly: o,
      onChange: m
    }
  ) : /* @__PURE__ */ a("div", { className: "ws-node-detail-editor", children: /* @__PURE__ */ a(
    P,
    {
      kind: r === "richtext" ? "richtext" : "text",
      value: String(e.value || ""),
      contentFormat: e.format,
      readonly: o,
      onChange: (n) => m(u(e, n))
    }
  ) });
}
function ie({
  initialSectionId: e,
  storyboardWorkspace: r,
  onReferenceResult: i,
  mediaAspect: t,
  settings: l,
  scriptContent: o,
  overviewContent: f
}) {
  const [v, c] = L(
    e || w
  );
  return j(() => {
    c(e || w);
  }, [e]), /* @__PURE__ */ a(
    W,
    {
      variant: "detail",
      activeSectionId: v,
      groups: r?.groups || [],
      settingSource: r?.settingSource,
      onReferenceResult: i,
      settings: l,
      mediaAspect: t,
      scriptContent: /* @__PURE__ */ p("div", { className: "ws-node-detail-storyboard", children: [
        o,
        /* @__PURE__ */ a("aside", { className: "ws-node-detail-storyboard-overview", "aria-label": "内容简介", children: f })
      ] }),
      renderNode: r?.renderNode || (() => null),
      onActiveSectionChange: c
    }
  );
}
function C({
  kind: e,
  output: r,
  prompt: i
}) {
  return Y(r, e).length === 0 ? /* @__PURE__ */ a(
    N,
    {
      className: "ws-node-detail-media",
      output: r,
      emptyText: "暂无媒体内容",
      mediaLayout: "chat"
    }
  ) : /* @__PURE__ */ a(h, { fallback: /* @__PURE__ */ a(S, { label: "正在加载媒体预览" }), children: /* @__PURE__ */ a(
    Q,
    {
      kind: e,
      mediaItems: H(r, e),
      downloadable: !0,
      className: "ws-node-detail-media-gallery",
      supplementalText: e === "audio" ? z(r) || (i ? { label: "语音文本", text: i } : null) : null,
      attachmentUrls: q(r, "file").map(
        (l) => l.url
      )
    }
  ) });
}
function le({
  content: e,
  readonly: r,
  onChange: i
}) {
  const t = e.value, l = (o) => {
    i(u(e, { ...t, ...o }));
  };
  return /* @__PURE__ */ p("div", { className: "ws-node-detail-file-editor", children: [
    /* @__PURE__ */ p("div", { className: "ws-node-detail-file-block", children: [
      /* @__PURE__ */ a("span", { "aria-hidden": "true", children: /* @__PURE__ */ a(F, { size: 24 }) }),
      /* @__PURE__ */ p("div", { children: [
        r ? /* @__PURE__ */ a("strong", { children: t.name || "文件" }) : /* @__PURE__ */ a(
          "input",
          {
            value: t.name,
            "aria-label": "文件名称",
            placeholder: "文件名称",
            onChange: (o) => l({ name: o.target.value })
          }
        ),
        /* @__PURE__ */ a("small", { children: t.url })
      ] }),
      /* @__PURE__ */ a(J, { label: "下载文件", children: /* @__PURE__ */ a(
        X,
        {
          url: t.url,
          name: t.name,
          label: "下载文件"
        }
      ) })
    ] }),
    r ? /* @__PURE__ */ a("p", { children: t.description || "暂无文件说明" }) : /* @__PURE__ */ a(
      "textarea",
      {
        value: t.description,
        rows: 8,
        placeholder: "补充文件说明",
        onChange: (o) => l({ description: o.target.value })
      }
    )
  ] });
}
export {
  Se as NodeDetailEditor
};
