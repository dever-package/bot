import { isWritingPowerType } from "../shared/power-presentation";
import { writingSnapshotFromNode } from "../writing/writing-document";
import { createLocalNode, nextCanvasNodeNo } from "./space-model";
import { reconcileCanvasGroupEdges } from "./space-group-model";
import { createDerivedNode, ensureDerivedGroup, firstAvailablePower, isMatchingDerivedNode, mergeExistingDerivedNode, stableToken } from "./space-storyboard-derived-groups";
import { STORYBOARD_DERIVED_GROUP_SPECS } from "./space-storyboard-derived-specs";
import { planStoryboardDerivedGroupLayout, storyboardDerivedGroupMemberLayout } from "./space-storyboard-derived-layout";
import { settingNodeDocument } from "./space-setting-model";
import type { AssetCate, PowerOption, SpaceCanvasNode, SpaceCanvasState } from "./types";

export function storySettingDocument(node: SpaceCanvasNode) {
  return isWritingPowerType(node.power, node.kind, node.outputType)
    ? writingSnapshotFromNode(node, node.resultOutput)?.document || null : null;
}

export function storySettings(canvas: Pick<SpaceCanvasState, "nodes" | "edges">, storyId: string) {
  const targets = new Set(canvas.edges.filter((edge) =>
    (edge.logicalFrom || edge.from) === storyId && edge.executionMode !== "manual",
  ).map((edge) => edge.logicalTo || edge.to));
  return canvas.nodes.filter((node) => node.type === "power" && node.outputType === "setting" && targets.has(node.id));
}

// Story chapters create a regular setting power and reference the saved story.
export function createStorySettingGroup(input: { canvas: SpaceCanvasState; storyNodeId: string; style: string; assetCate: AssetCate; powers: PowerOption[] }) {
  const story = input.canvas.nodes.find((node) => node.id === input.storyNodeId);
  if (!story || !storySettingDocument(story) ||
      !Number(story.resultRef?.asset_id || story.asset?.id) ||
      !Number(story.resultRef?.version_id || story.asset?.version_id || story.asset?.version?.id))
    throw new Error("请先保存故事大纲");
  const power = firstAvailablePower(input.powers, "text", "setting");
  if (!power) throw new Error("请先在后台配置设定能力");
  const style = input.style.trim();
  if (!style) throw new Error("请填写视觉风格");
  const siblings = storySettings(input.canvas, story.id);
  const title = style + " · 设定";
  if (siblings.some((node) => node.title === title)) throw new Error("已有同名视觉设定，请选择已有设定或填写不同风格");
  const prompt = `按「${style}」画风生成本版本的角色、场景和道具设定，保留故事原有的实体名称与身份。`;
  const y = siblings.reduce((bottom, sibling) => Math.max(bottom, sibling.y + sibling.height + 96), story.y + story.height + 96);
  const node = createLocalNode("power", input.assetCate, input.canvas.nodes.length,
    { x: story.x, y }, { power });
  node.nodeNo = nextCanvasNodeNo(input.canvas.nodes, input.canvas.nextNodeNo);
  node.title = title;
  node.titleMode = "manual";
  node.composerDraft = {
    prompt,
    promptContent: { version: 1, parts: [
      { type: "text", text: prompt },
      { type: "reference", ref_type: "asset", ref_id: Number(story.resultRef?.asset_id || story.asset?.id), ref_version_id: Number(story.resultRef?.version_id || story.asset?.version_id || story.asset?.version?.id), label: story.title },
    ] },
  };
  const canvas: SpaceCanvasState = { ...input.canvas, nextNodeNo: node.nodeNo + 1, nodes: [...input.canvas.nodes, node],
    edges: [...input.canvas.edges, { id: crypto.randomUUID(), from: story.id, to: node.id, purpose: "media" }] };
  return { canvas, node };
}

// Reuse the storyboard material nodes and image powers for generated settings.
export function syncSettingDerivedGroups(input: { canvas: SpaceCanvasState; settingNode: SpaceCanvasNode; assetCate: AssetCate; powers: PowerOption[] }): SpaceCanvasState {
  const document = settingNodeDocument(input.settingNode);
  if (!document) return input.canvas;
  const signature = stableToken(JSON.stringify(document));
  if (input.settingNode.storyboardMaterializedSignature === signature) return input.canvas;
  const source = input.settingNode;
  const nodes = input.canvas.nodes.filter((node) => !node.storyboardItem || node.storyboardItem.sourceNodeId !== source.id ||
    document.materials.some((material) => material.id === node.storyboardItem!.itemId && material.type === node.storyboardItem!.itemType));
  const specs = STORYBOARD_DERIVED_GROUP_SPECS.filter((spec) => ["character", "scene", "prop"].includes(spec.itemType));
  const power = firstAvailablePower(input.powers, "image", "general");
  const layouts = planStoryboardDerivedGroupLayout({ sourceNode: source, groups: specs.map((spec) => ({ key: spec.key, layoutIndex: spec.layoutIndex, direction: spec.direction, powerKind: spec.powerKind, power, itemCount: document.materials.filter((item) => item.type === spec.itemType).length })) });
  let nextNodeNo = nextCanvasNodeNo(nodes, input.canvas.nextNodeNo);
  for (const spec of specs) {
    const layout = layouts.get(spec.key)!;
    const group = ensureDerivedGroup({ nodes, storyboardNode: source, spec, layout, assetCate: input.assetCate, power }).node;
    for (const material of document.materials.filter((item) => item.type === spec.itemType)) {
      const item = { id: material.id, type: material.type, title: material.name, prompt: material.prompt };
      const index = nodes.findIndex((node) => isMatchingDerivedNode(node, source.id, item.type, item.id));
      const member = index >= 0 ? mergeExistingDerivedNode(nodes[index], group.id, item, spec, power, { nodes }) : createDerivedNode({ nodes, group, storyboardNode: source, item, assetCate: input.assetCate, spec, power });
      const next = { ...member, title: material.name, storyboardItem: { ...member.storyboardItem!, generatedInputs: { ...member.storyboardItem!.generatedInputs, voice: material.voice } } };
      if (index >= 0) nodes[index] = next;
      else { next.nodeNo = nextNodeNo++; nodes.push(next); }
    }
    const members = nodes.filter((node) => node.groupId === group.id);
    const positions = storyboardDerivedGroupMemberLayout(group, members);
    for (const member of members) nodes[nodes.indexOf(member)] = { ...member, ...positions.positions.get(member.id)! };
  }
  nodes[nodes.findIndex((node) => node.id === source.id)] = { ...source, storyboardMaterializedSignature: signature };
  const edges = input.canvas.edges.filter((edge) => nodes.some((node) => node.id === edge.from) && nodes.some((node) => node.id === edge.to));
  return { ...input.canvas, nextNodeNo, nodes, edges: reconcileCanvasGroupEdges(nodes, edges) };
}
