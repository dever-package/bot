import { canvasNodeHasMaterialSlot } from "./space-model";
import { isCanvasFunctionNode } from "./space-function";
import type {
  CanvasContentPreview,
  ProjectAsset,
  SpaceCanvasNode,
} from "./types";

export type CanvasAssetNodeType =
  | "text"
  | "richtext"
  | "image"
  | "audio"
  | "video"
  | "storyboard"
  | "agent"
  | "flow";

export type CanvasAssetStatus =
  | "empty"
  | "ready"
  | "running"
  | "failed"
  | "archived";

export type CanvasAssetPreview = CanvasContentPreview;

export type CanvasAssetEntry = {
  key: string;
  role: "work" | "material";
  title: string;
  sourcePath?: string;
  nodeType: CanvasAssetNodeType;
  status: CanvasAssetStatus;
  preview: CanvasAssetPreview;
  output?: unknown;
  node?: SpaceCanvasNode;
  nodeId?: string;
  nodeNo?: number;
  groupId?: string;
  groupTitle?: string;
  asset?: ProjectAsset;
  assetId?: number;
  versionId?: number;
};

export type BuildCanvasAssetIndexInput = {
  nodes: SpaceCanvasNode[];
  assets: ProjectAsset[];
  canvasId: number;
  assetCateId: number;
  nodeOutput: (node: SpaceCanvasNode) => unknown;
  nodePreview: (node: SpaceCanvasNode) => CanvasAssetPreview;
  assetPreview: (asset: ProjectAsset) => CanvasAssetPreview;
  nodeHasResult: (node: SpaceCanvasNode) => boolean;
};

export const canvasAssetNodeTypeOptions: Array<{
  key: "all" | CanvasAssetNodeType;
  label: string;
}> = [
  { key: "all", label: "全部" },
  { key: "text", label: "文本" },
  { key: "richtext", label: "富文本" },
  { key: "image", label: "图片" },
  { key: "audio", label: "音频" },
  { key: "video", label: "视频" },
  { key: "storyboard", label: "分镜" },
  { key: "agent", label: "智能体" },
  { key: "flow", label: "流程" },
];

const nodeTypeLabels = Object.fromEntries(
  canvasAssetNodeTypeOptions
    .filter((item) => item.key !== "all")
    .map((item) => [item.key, item.label]),
) as Record<CanvasAssetNodeType, string>;

export function canvasAssetNodeTypeLabel(type: CanvasAssetNodeType) {
  return nodeTypeLabels[type] || "文本";
}

export function buildCanvasAssetIndex(
  input: BuildCanvasAssetIndexInput,
  previousEntries: CanvasAssetEntry[] = [],
): CanvasAssetEntry[] {
  const previousByKey = new Map(
    previousEntries.map((entry) => [entry.key, entry]),
  );
  const nodeById = new Map(input.nodes.map((node) => [node.id, node]));
  const groupById = new Map(
    input.nodes
      .filter((node) => node.type === "group")
      .map((node) => [node.id, node]),
  );
  const materialAssets = materialAssetsByNodeKey(
    input.assets,
    input.canvasId,
    input.assetCateId,
  );
  // 引用节点把已有资产带进画布，和生成节点一样可被合成、提示词等选择。
  const materials = input.nodes
    .filter((node) => canvasNodeHasMaterialSlot(node) || isCanvasFunctionNode(node, "import"))
    .map((node) => {
      const previous = previousByKey.get(`node:${node.id}`);
      const asset = materialAssets.get(node.id) || node.asset;
      const group = node.groupId ? groupById.get(node.groupId) : undefined;
      const groupSource = group?.group?.sourceNodeId
        ? nodeById.get(group.group.sourceNodeId)
        : undefined;
      const sameSource = previous?.node === node && previous?.asset === asset;
      const output = sameSource ? previous.output : input.nodeOutput(node);
      return {
        key: `node:${node.id}`,
        role: "material" as const,
        title:
          node.title || canvasAssetNodeTypeLabel(canvasAssetNodeType(node)),
        sourcePath:
          groupSource?.title && group?.title
            ? `${groupSource.title} / ${group.title}`
            : group?.title,
        nodeType: canvasAssetNodeType(node),
        status: sameSource
          ? previous.status
          : canvasMaterialStatus(node, asset, input.nodeHasResult(node)),
        preview: sameSource ? previous.preview : input.nodePreview(node),
        output,
        node,
        nodeId: node.id,
        nodeNo: node.nodeNo,
        groupId: node.groupId,
        groupTitle: group?.title,
        asset,
        assetId: asset?.id,
        versionId: asset?.version?.id || asset?.version_id,
      } satisfies CanvasAssetEntry;
    })
    .filter((entry) => Boolean(entry.assetId && entry.versionId));
  const materialAssetIDs = new Set(materials.map((entry) => entry.assetId));
  const compositionAssetIDs = new Set(
    input.nodes.flatMap((node) => {
      const composition = node.composerDraft?.videoComposition;
      if (!composition) return [];
      return [
        ...composition.clips.flatMap((clip) => [
          clip.visualVideo?.assetId,
          clip.originalAudioSource?.assetId,
          ...clip.speechTracks.map((track) => track.audio?.assetId),
        ]),
        ...composition.audioTracks.map((track) => track.audio?.assetId),
      ];
    }),
  );
  // 合成可直接引用上传或跨画布素材，不要求素材另有一个独立节点。
  const assetEntries = input.assets
    .filter(
      (asset) =>
        ((Number(asset.canvas_id || 0) === input.canvasId &&
          Number(asset.asset_cate_id || 0) === input.assetCateId &&
          String(asset.role || "material") === "work") ||
          (compositionAssetIDs.has(asset.id) && !materialAssetIDs.has(asset.id))) &&
        String(asset.status || "") !== "archived",
    )
    .map((asset): CanvasAssetEntry => {
      const previous = previousByKey.get(`asset:${asset.id}`);
      return {
        key: `asset:${asset.id}`,
        role: asset.role === "work" ? "work" : "material",
        title: asset.name || `作品 ${asset.id}`,
        nodeType: assetKindNodeType(asset.kind),
        status: asset.version?.id || asset.version_id ? "ready" : "empty",
        preview:
          previous?.asset === asset
            ? previous.preview
            : input.assetPreview(asset),
        output: asset.version?.content,
        asset,
        assetId: asset.id,
        versionId: asset.version?.id || asset.version_id,
      };
    });
  const entries = [...assetEntries, ...materials]
    .filter((entry) => Boolean(entry.assetId && entry.versionId))
    .map((entry) => {
      const previous = previousByKey.get(entry.key);
      return previous && sameCanvasAssetEntry(previous, entry)
        ? previous
        : entry;
    });
  return entries.length === previousEntries.length &&
    entries.every((entry, index) => entry === previousEntries[index])
    ? previousEntries
    : entries;
}

export function sameCanvasAssetPreview(
  left: CanvasAssetPreview,
  right: CanvasAssetPreview,
) {
  return (
    left === right ||
    (left.text === right.text &&
      left.imageUrl === right.imageUrl &&
      left.videoUrl === right.videoUrl &&
      left.videoPosterUrl === right.videoPosterUrl &&
      left.audioUrl === right.audioUrl &&
      left.fileUrl === right.fileUrl)
  );
}

function sameCanvasAssetEntry(left: CanvasAssetEntry, right: CanvasAssetEntry) {
  return (
    left.key === right.key &&
    left.role === right.role &&
    left.title === right.title &&
    left.sourcePath === right.sourcePath &&
    left.nodeType === right.nodeType &&
    left.status === right.status &&
    sameCanvasAssetPreview(left.preview, right.preview) &&
    left.output === right.output &&
    left.node === right.node &&
    left.nodeId === right.nodeId &&
    left.nodeNo === right.nodeNo &&
    left.groupId === right.groupId &&
    left.groupTitle === right.groupTitle &&
    left.asset === right.asset &&
    left.assetId === right.assetId &&
    left.versionId === right.versionId
  );
}

export function canvasAssetNodeType(
  node: SpaceCanvasNode,
): CanvasAssetNodeType {
  if (node.type === "agent") return "agent";
  if (node.type === "flow") return "flow";
  const outputType = String(
    node.outputType || node.power?.outputType || node.power?.output?.key || "",
  ).toLowerCase();
  const viewMode = String(node.power?.output?.viewMode || "").toLowerCase();
  if (outputType === "storyboard" || viewMode === "storyboard") {
    return "storyboard";
  }
  return assetKindNodeType(node.power?.kind || node.kind);
}

function assetKindNodeType(kind: unknown): CanvasAssetNodeType {
  switch (String(kind || "text").toLowerCase()) {
    case "rich":
    case "richtext":
      return "richtext";
    case "image":
      return "image";
    case "audio":
      return "audio";
    case "video":
      return "video";
    default:
      return "text";
  }
}

function materialAssetsByNodeKey(
  assets: ProjectAsset[],
  canvasId: number,
  assetCateId: number,
) {
  const result = new Map<string, ProjectAsset>();
  for (const asset of assets) {
    if (
      Number(asset.canvas_id || 0) !== canvasId ||
      Number(asset.asset_cate_id || 0) !== assetCateId ||
      String(asset.role || "") !== "material" ||
      String(asset.status || "") === "archived"
    ) {
      continue;
    }
    const nodeKey = String(
      asset.node_key || asset.version?.node_key || "",
    ).trim();
    if (nodeKey && !result.has(nodeKey)) {
      result.set(nodeKey, asset);
    }
  }
  return result;
}

function canvasMaterialStatus(
  node: SpaceCanvasNode,
  asset: ProjectAsset | undefined,
  hasResult: boolean,
): CanvasAssetStatus {
  const status = String(
    (node as any).running?.status || node.resultRef?.status || "",
  ).toLowerCase();
  if (
    status === "running" ||
    status === "waiting" ||
    (node as any).running === true
  ) {
    return "running";
  }
  if (status === "error" || status === "failed" || status === "failure") {
    return "failed";
  }
  return hasResult || Boolean(asset?.version?.id || asset?.version_id)
    ? "ready"
    : "empty";
}
