import { syncSettingDerivedGroups } from "./space-story-setting";
import { settingNodeDocument } from "./space-setting-model";
import { syncStoryComposition } from "./space-story-composition";
import { reconcileCanvasGroupEdges } from "./space-group-model";
import { contentOutputMediaURLs } from "../shared/content-output";
import { storyboardNodeMediaOutput } from "./space-storyboard-media";
import {
  createLocalNode,
  nextCanvasNodeNo,
  powerNodeDefaultSize,
} from "./space-model";
import { isStoryboardPowerType } from "../shared/power-presentation";
import {
  storyboardSettingNodes,
} from "./space-story-setting-reference";
import {
  canvasReferenceContentFromTargets,
  canvasReferenceContentHasReferences,
  canvasReferenceContentText,
  canvasReferenceTargetsFromContent,
  normalizeCanvasReferenceLabel,
  type CanvasReferenceTarget,
} from "./space-reference-content";
import {
  nextStoryboardDerivedNodePosition,
  planStoryboardDerivedGroupLayout,
  storyboardDerivedGroupMemberLayout,
  type StoryboardDerivedGroupLayout,
} from "./space-storyboard-derived-layout";
import {
  STORYBOARD_DERIVED_GROUP_SPECS,
  storyboardSettingItemKey,
  type StoryboardDerivedGroupSpec,
  type StoryboardDerivedItem,
  type StoryboardPowerKind,
} from "./space-storyboard-derived-specs";
import { storyboardDerivedManualPrompt } from "./space-storyboard-prompt-override";
import {
  isStoryboardConfirmed,
  parseStoryboardOutput,
  storyboardProductionIncludesComposition,
  type StoryboardDocument,
} from "./space-storyboard";
import { storyboardVideoComposition } from "./space-storyboard-composition";
import { clearStoryboardResult, invalidateStoryboardFrameResults } from "./space-storyboard-result-invalidation";
import {
  storyboardMaterializationIdentity,
  storyboardMaterializationSourceChanged,
} from "./space-storyboard-materialization";
import {
  STORYBOARD_FRAME_PLAN_VERSION,
  normalizeStoryboardFrameMediaItems,
  normalizeStoryboardFramePlanVersion,
  parseStoryboardShotImageMode,
  storyboardFrameMediaIndex,
  storyboardFramePlanVersionForSync,
  storyboardFrameMediaUsage,
  storyboardShotFrameItemID,
} from "./space-storyboard-frame-plan";
import type {
  AssetCate,
  CanvasComposerDraft,
  CanvasReferenceContent,
  CanvasStoryboardItemConfig,
  CanvasStoryboardItemType,
  PowerOption,
  SpaceCanvasEdge,
  SpaceCanvasNode,
  SpaceCanvasState,
} from "./types";

export function isStoryboardDerivedPromptOverridden(node: SpaceCanvasNode) {
  return (
    Boolean(node.storyboardItem) &&
    Boolean(storyboardDerivedManualPrompt(node.composerDraft, node.storyboardItem).trim())
  );
}

export function restoredStoryboardDerivedPrompt(
  node: SpaceCanvasNode,
  canvasNodes: SpaceCanvasNode[],
): CanvasComposerDraft | null {
  const currentPrompt = String(node.composerDraft?.prompt || "");
  if (!isStoryboardDerivedPromptOverridden(node)) {
    return null;
  }
  const referenceNodeIds = new Set(node.storyboardItem?.referenceNodeIds || []);
  const targetItem = node.storyboardItem
    ? {
        type: node.storyboardItem.itemType,
        continuityAnchor: node.storyboardItem.continuityAnchor,
        sharedEndShotId: node.storyboardItem.sharedEndShotId,
        sharedStartShotId: node.storyboardItem.sharedStartShotId,
        shotId: node.storyboardItem.shotId,
      }
    : undefined;
  const referenceTargets = canvasNodes
    .filter((candidate) => referenceNodeIds.has(candidate.id))
    .map((candidate) => storyboardSourceReferenceTarget(candidate, targetItem, node.storyboardItem?.sourceNodeId))
    .filter((target): target is CanvasReferenceTarget => Boolean(target));
  const externalReferenceAssetIDs = new Set(
    node.storyboardItem?.externalReferenceAssetIds || [],
  );
  const externalReferenceTargets = canvasReferenceTargetsFromContent(
    node.composerDraft?.promptContent,
  ).filter((target) => externalReferenceAssetIDs.has(target.refId));
  const sourceStoryboardNode = canvasNodes.find(
    (candidate) => candidate.id === node.storyboardItem?.sourceNodeId,
  );
  const sourceStoryboard = sourceStoryboardNode
    ? parseStoryboardOutput([
        sourceStoryboardNode.asset?.version?.content,
        sourceStoryboardNode.resultOutput,
      ])
    : null;
  const sourceReferenceTargets = (sourceStoryboard?.references || [])
    .filter((reference) => externalReferenceAssetIDs.has(reference.asset_id))
    .map(storyboardExternalReferenceTarget);
  const generatedTargets = [
    ...referenceTargets,
    ...externalReferenceTargets,
    ...sourceReferenceTargets,
  ];
  return {
    ...(node.composerDraft || {}),
    prompt: "",
    storyboardPromptOverride: undefined,
    promptContent: generatedTargets.length
      ? canvasReferenceContentFromTargets("", generatedTargets)
      : undefined,
    paramValues: replaceGeneratedPromptParamValues(
      node.composerDraft?.paramValues,
      currentPrompt,
      "",
    ),
  };
}

export function firstAvailablePower(
  powers: PowerOption[],
  kind: StoryboardPowerKind,
  outputType: string,
) {
  const normalizedOutputType = normalizeOutputType(outputType);
  return (
    powers.find(
      (power) =>
        Number(power.id || 0) > 0 &&
        String(power.kind || "")
          .trim()
          .toLowerCase() === kind &&
        normalizeOutputType(power.outputType) === normalizedOutputType,
    ) || null
  );
}

export function materializeCanvasStoryboardDerivedGroups(input: {
  canvas: SpaceCanvasState;
  assetCate: AssetCate;
  powers: PowerOption[];
  sourceNodeId: string;
}) {
  return updateCanvasStoryboardDerivedGroups(input, "materialize");
}

export function refreshCanvasStoryboardDerivedGroups(input: {
  canvas: SpaceCanvasState;
  assetCate: AssetCate;
  powers: PowerOption[];
  sourceNodeIds?: readonly string[];
  previousNodes?: readonly SpaceCanvasNode[];
}) {
  return updateCanvasStoryboardDerivedGroups(input, "refresh");
}

function updateCanvasStoryboardDerivedGroups(
  input: {
    canvas: SpaceCanvasState;
    assetCate: AssetCate;
    powers: PowerOption[];
    sourceNodeId?: string;
    sourceNodeIds?: readonly string[];
    previousNodes?: readonly SpaceCanvasNode[];
  },
  mode: "materialize" | "refresh",
) {
  let canvas = input.canvas;
  const selectedSourceNodeIds = input.sourceNodeIds
    ? new Set(input.sourceNodeIds)
    : null;
  for (const sourceNode of input.canvas.nodes) {
    if (mode === "materialize" && sourceNode.id !== input.sourceNodeId) {
      continue;
    }
    if (
      mode === "refresh" &&
      selectedSourceNodeIds?.has(sourceNode.id) === false
    ) {
      continue;
    }
    if (sourceNode.type === "power" && sourceNode.outputType === "setting") {
      canvas = syncSettingDerivedGroups({ canvas, settingNode: sourceNode, assetCate: input.assetCate, powers: input.powers });
      continue;
    }
    if (
      sourceNode.type !== "power" ||
      !isStoryboardPowerType(
        sourceNode.power,
        sourceNode.kind,
        sourceNode.outputType,
      )
    ) {
      continue;
    }
    const storyboard = parseStoryboardOutput([
      sourceNode.asset?.version?.content,
      sourceNode.resultOutput,
    ]);
    if (!storyboard) {
      continue;
    }
    if (!isStoryboardConfirmed(storyboard)) {
      continue;
    }
    const currentSourceNode =
      canvas.nodes.find((node) => node.id === sourceNode.id) || sourceNode;
    if (mode === "refresh" && (currentSourceNode.storyboardFramePlanVersion || 0) >= STORYBOARD_FRAME_PLAN_VERSION) {
      canvas = refreshStoryboardDerivedGroups({
        canvas,
        previousNodes: input.previousNodes,
        storyboardNode: currentSourceNode,
        storyboard,
        assetCate: input.assetCate,
        powers: input.powers,
        framePlanVersion: normalizeStoryboardFramePlanVersion(
          currentSourceNode.storyboardFramePlanVersion,
        ),
      });
      continue;
    }
    const materializedSignature = storyboardMaterializationSignature(
      currentSourceNode,
      storyboard,
    );
    const currentFramePlanVersion =
      normalizeStoryboardFramePlanVersion(
        currentSourceNode.storyboardFramePlanVersion,
      ) || 0;
    const shouldMaterialize =
      currentSourceNode.storyboardMaterializedSignature !==
        materializedSignature ||
      currentFramePlanVersion < STORYBOARD_FRAME_PLAN_VERSION;
    const framePlanVersion = storyboardFramePlanVersionForSync(
      currentSourceNode.storyboardFramePlanVersion,
      shouldMaterialize,
    );
    canvas = shouldMaterialize
      ? syncStoryboardDerivedGroups({
          canvas,
          storyboardNode: currentSourceNode,
          storyboard,
          assetCate: input.assetCate,
          powers: input.powers,
          framePlanVersion,
        })
      : refreshStoryboardDerivedGroups({
          canvas,
          storyboardNode: currentSourceNode,
          storyboard,
          assetCate: input.assetCate,
          powers: input.powers,
          framePlanVersion,
        });
    canvas = markStoryboardMaterialized(
      canvas,
      currentSourceNode.id,
      materializedSignature,
      framePlanVersion,
    );
  }
  return syncStoryComposition({ canvas, assetCate: input.assetCate, powers: input.powers });
}

export function canvasStoryboardSourceRequiresMaterialization(
  node: SpaceCanvasNode | undefined,
  patch: Partial<SpaceCanvasNode>,
) {
  if (node?.outputType === "setting") {
    const next = settingNodeDocument({ ...node, ...patch });
    return Boolean(next && node.storyboardMaterializedSignature !== stableToken(JSON.stringify(next)));
  }
  if (
    !node ||
    node.type !== "power" ||
    !isStoryboardPowerType(node.power, node.kind, node.outputType)
  ) {
    return false;
  }
  const nextNode = { ...node, ...patch };
  const nextStoryboard = parseStoryboardOutput([
    nextNode.asset?.version?.content,
    nextNode.resultOutput,
  ]);
  if (!nextStoryboard || !isStoryboardConfirmed(nextStoryboard)) {
    return false;
  }
  const currentStoryboard = parseStoryboardOutput([
    node.asset?.version?.content,
    node.resultOutput,
  ]);
  return (node.storyboardFramePlanVersion || 0) < STORYBOARD_FRAME_PLAN_VERSION || storyboardMaterializationSourceChanged(
    node,
    currentStoryboard,
    nextNode,
    nextStoryboard,
  );
}

function storyboardMaterializationSignature(
  node: SpaceCanvasNode,
  storyboard: StoryboardDocument,
) {
  return stableToken(storyboardMaterializationIdentity(node, storyboard));
}

function markStoryboardMaterialized(
  canvas: SpaceCanvasState,
  sourceNodeId: string,
  signature: string,
  framePlanVersion?: number,
) {
  const sourceIndex = canvas.nodes.findIndex(
    (node) => node.id === sourceNodeId,
  );
  const normalizedFramePlanVersion =
    normalizeStoryboardFramePlanVersion(framePlanVersion);
  if (
    sourceIndex < 0 ||
    (canvas.nodes[sourceIndex].storyboardMaterializedSignature === signature &&
      normalizeStoryboardFramePlanVersion(
        canvas.nodes[sourceIndex].storyboardFramePlanVersion,
      ) === normalizedFramePlanVersion)
  ) {
    return canvas;
  }
  const nodes = [...canvas.nodes];
  nodes[sourceIndex] = {
    ...nodes[sourceIndex],
    storyboardMaterializedSignature: signature,
    storyboardFramePlanVersion: normalizedFramePlanVersion,
  };
  return { ...canvas, nodes };
}

function refreshStoryboardDerivedGroups(input: {
  canvas: SpaceCanvasState;
  previousNodes?: readonly SpaceCanvasNode[];
  storyboardNode: SpaceCanvasNode;
  storyboard: StoryboardDocument;
  assetCate: AssetCate;
  powers: PowerOption[];
  framePlanVersion?: number;
}) {
  const nodes = [...input.canvas.nodes];
  const derivedNodeIndexes = new Map<string, number>();
  nodes.forEach((node, index) => {
    const item = node.storyboardItem;
    if (item?.sourceNodeId === input.storyboardNode.id) {
      derivedNodeIndexes.set(
        storyboardItemKey(item.sourceNodeId, item.itemType, item.itemId),
        index,
      );
    }
  });
  let changed = false;
  const settingNodes = storyboardSettingNodes(
    nodes,
    input.canvas.edges,
    input.storyboardNode.id,
  );
  const context = {
    framePlanVersion: input.framePlanVersion,
    settingItemKeys: new Set(settingNodes.keys()),
    requiredEndShotIds: storyboardCrossChapterRequiredEndShotIds(
      nodes,
      input.storyboardNode.id,
    ),
  };
  const enabledSpecs = STORYBOARD_DERIVED_GROUP_SPECS.filter((spec) =>
    spec.enabled(input.storyboard, context),
  );
  for (const spec of enabledSpecs) {
    const power = spec.local
      ? null
      : firstAvailablePower(input.powers, spec.powerKind, spec.outputType);
    for (const sourceItem of spec.items(input.storyboard, context)) {
      const existingIndex =
        derivedNodeIndexes.get(
          storyboardItemKey(
            input.storyboardNode.id,
            sourceItem.type,
            sourceItem.id,
          ),
        ) ?? -1;
      if (existingIndex < 0) {
        continue;
      }
      const item = withStoryboardItemContext(
        sourceItem,
        nodes,
        input.storyboardNode.id,
        settingNodes,
        input.storyboard,
      );
      const existing = nodes[existingIndex];
      const next = mergeExistingDerivedNode(
        existing,
        existing.groupId || "",
        item,
        spec,
        power,
        { preserveStructure: true, nodes },
      );
      if (next === existing) {
        continue;
      }
      nodes[existingIndex] = next;
      changed = true;
    }
    if (spec.itemType === "shot_image" || spec.itemType === "shot") {
      changed =
        invalidateStoryboardFrameResults(
          input.canvas.nodes,
          nodes,
          input.storyboardNode.id,
          input.previousNodes,
        ) || changed;
    }
  }
  changed =
    invalidateStoryboardFrameResults(
      input.canvas.nodes,
      nodes,
      input.storyboardNode.id,
      input.previousNodes,
    ) || changed;
  if (storyboardProductionIncludesComposition(input.storyboard)) {
    const composition = syncStoryboardCompositionNode({
      nodes,
      storyboardNode: input.storyboardNode,
      storyboard: input.storyboard,
      assetCate: input.assetCate,
      power: firstAvailablePower(input.powers, "video", "video_compose"),
      nextNodeNo: input.canvas.nextNodeNo,
      createMissing: false,
      preservePosition: true,
    });
    changed = changed || Boolean(composition?.changed);
  }
  if (!changed) return input.canvas;
  const edges = ensureStoryboardItemEdges(input.canvas.edges, nodes, input.storyboardNode.id, settingNodes);
  return { ...input.canvas, nodes, edges };
}

export function syncStoryboardDerivedGroups(input: {
  canvas: SpaceCanvasState;
  storyboardNode: SpaceCanvasNode;
  storyboard: StoryboardDocument;
  assetCate: AssetCate;
  powers: PowerOption[];
  framePlanVersion?: number;
}) {
  const framePlanVersion =
    normalizeStoryboardFramePlanVersion(input.framePlanVersion) ||
    STORYBOARD_FRAME_PLAN_VERSION;
  const nodes = [...input.canvas.nodes];
  const activeItemKeys = new Set<string>();
  const syncedItemTypes = new Set<CanvasStoryboardItemType>(
    STORYBOARD_DERIVED_GROUP_SPECS.map((spec) => spec.itemType),
  );
  syncedItemTypes.add("subtitle"); // Retire generated subtitle nodes from previously materialized boards.
  const settingNodes = storyboardSettingNodes(
    nodes,
    input.canvas.edges,
    input.storyboardNode.id,
  );
  const context = {
    framePlanVersion,
    settingItemKeys: new Set(settingNodes.keys()),
    requiredEndShotIds: storyboardCrossChapterRequiredEndShotIds(
      nodes,
      input.storyboardNode.id,
    ),
  };
  const enabledSpecs = STORYBOARD_DERIVED_GROUP_SPECS.filter((spec) =>
    spec.enabled(input.storyboard, context),
  );
  const compositionEnabled = storyboardProductionIncludesComposition(
    input.storyboard,
  );
  syncedItemTypes.add("video_compose");
  if (compositionEnabled) {
    activeItemKeys.add(
      storyboardItemKey(
        input.storyboardNode.id,
        "video_compose",
        "composition",
      ),
    );
  }
  const derivedGroups = enabledSpecs.map((spec) => ({
    spec,
    items: spec.items(input.storyboard, context),
    power: spec.local
      ? null
      : firstAvailablePower(input.powers, spec.powerKind, spec.outputType),
  }));
  for (const { items } of derivedGroups) {
    for (const item of items) {
      activeItemKeys.add(
        storyboardItemKey(input.storyboardNode.id, item.type, item.id),
      );
    }
  }
  let changed = false;
  for (let index = nodes.length - 1; index >= 0; index -= 1) {
    const metadata = nodes[index].storyboardItem;
    if (
      !metadata ||
      metadata.sourceNodeId !== input.storyboardNode.id ||
      !syncedItemTypes.has(metadata.itemType) ||
      activeItemKeys.has(
        storyboardItemKey(
          metadata.sourceNodeId,
          metadata.itemType,
          metadata.itemId,
        ),
      )
    ) {
      continue;
    }
    nodes.splice(index, 1);
    changed = true;
  }
  const layouts = planStoryboardDerivedGroupLayout({
    sourceNode: input.storyboardNode,
    groups: derivedGroups.map(({ spec, items, power }) => ({
      key: spec.key,
      layoutIndex: spec.layoutIndex,
      itemCount: items.length,
      power,
      powerKind: spec.powerKind,
      direction: spec.direction,
    })),
  });
  let nextNodeNo = nextCanvasNodeNo(nodes, input.canvas.nextNodeNo);
  changed = changed || nextNodeNo !== input.canvas.nextNodeNo;

  for (const { spec, items, power } of derivedGroups) {
    const layout = layouts.get(spec.key);
    if (!layout) {
      continue;
    }
    const group = ensureDerivedGroup({
      nodes,
      storyboardNode: input.storyboardNode,
      spec,
      layout,
      assetCate: input.assetCate,
      power,
    });
    changed = changed || group.changed;

    for (const sourceItem of items) {
      const item = withStoryboardItemContext(
        sourceItem,
        nodes,
        input.storyboardNode.id,
        settingNodes,
        input.storyboard,
      );
      const existingIndex = nodes.findIndex((node) =>
        isMatchingDerivedNode(
          node,
          input.storyboardNode.id,
          item.type,
          item.id,
        ),
      );
      if (existingIndex >= 0) {
        const existing = nodes[existingIndex];
        const next = mergeExistingDerivedNode(
          existing,
          group.node.id,
          item,
          spec,
          power,
          { nodes },
        );
        if (next !== existing) {
          nodes[existingIndex] = next;
          changed = true;
        }
        continue;
      }
      const created = createDerivedNode({
        nodes,
        group: group.node,
        storyboardNode: input.storyboardNode,
        item,
        assetCate: input.assetCate,
        spec,
        power,
      });
      created.nodeNo = nextNodeNo++;
      nodes.push(created);
      changed = true;
    }

    if (spec.itemType === "shot_image" || spec.itemType === "shot") {
      changed =
        invalidateStoryboardFrameResults(
          input.canvas.nodes,
          nodes,
          input.storyboardNode.id,
        ) || changed;
    }

    const orderedMembers = items
      .map((item) =>
        nodes.find(
          (node) =>
            node.groupId === group.node.id &&
            isMatchingDerivedNode(
              node,
              input.storyboardNode.id,
              item.type,
              item.id,
            ),
        ),
      )
      .filter((node): node is SpaceCanvasNode => Boolean(node));
    const memberLayout = storyboardDerivedGroupMemberLayout(
      group.node,
      orderedMembers,
    );
    for (const member of orderedMembers) {
      const position = memberLayout.positions.get(member.id);
      if (!position || (member.x === position.x && member.y === position.y)) {
        continue;
      }
      const memberIndex = nodes.indexOf(member);
      nodes[memberIndex] = { ...member, ...position };
      changed = true;
    }
    const groupNodeIndex = nodes.findIndex((node) => node.id === group.node.id);
    const currentGroup = nodes[groupNodeIndex];
    if (
      currentGroup.width !== memberLayout.width ||
      currentGroup.height !== memberLayout.height
    ) {
      nodes[groupNodeIndex] = {
        ...currentGroup,
        width: memberLayout.width,
        height: memberLayout.height,
      };
      changed = true;
    }
  }

  const enabledGroupKeys = new Set(enabledSpecs.map((spec) => spec.key));
  for (let index = nodes.length - 1; index >= 0; index -= 1) {
    const node = nodes[index];
    if (
      node.type !== "group" ||
      node.group?.origin !== "script" ||
      node.group.sourceNodeId !== input.storyboardNode.id ||
      !node.group.syncKey ||
      enabledGroupKeys.has(
        node.group.syncKey as StoryboardDerivedGroupSpec["key"],
      )
    ) {
      continue;
    }
    nodes.splice(index, 1);
    changed = true;
  }

  changed =
    invalidateStoryboardFrameResults(
      input.canvas.nodes,
      nodes,
      input.storyboardNode.id,
    ) || changed;
  const composition = compositionEnabled
    ? syncStoryboardCompositionNode({
        nodes,
        storyboardNode: input.storyboardNode,
        storyboard: input.storyboard,
        assetCate: input.assetCate,
        power: firstAvailablePower(input.powers, "video", "video_compose"),
        nextNodeNo,
      })
    : null;
  if (composition) {
    nextNodeNo = composition.nextNodeNo;
    changed = changed || composition.changed;
  }

  let edges = ensureDerivedGroupEdges(
    input.canvas.edges,
    nodes,
    input.storyboardNode.id,
    enabledSpecs,
  );
  edges = ensureStoryboardItemEdges(
    edges,
    nodes,
    input.storyboardNode.id,
    settingNodes,
  );
  edges = composition
    ? ensureStoryboardCompositionEdges(
        edges,
        nodes,
        input.storyboardNode.id,
        composition.node.id,
        enabledSpecs,
      )
    : removeStoryboardCompositionEdges(edges, input.storyboardNode.id);
  if (edges !== input.canvas.edges) {
    changed = true;
  }
  return syncStoryComposition({
    canvas: changed ? { ...input.canvas, nextNodeNo, nodes, edges } : input.canvas,
    assetCate: input.assetCate,
    powers: input.powers,
  });
}

function storyboardCrossChapterRequiredEndShotIds(
  nodes: SpaceCanvasNode[],
  storyboardNodeId: string,
) {
  const required = new Set<string>();
  for (const node of nodes) {
    if (node.id === storyboardNodeId) continue;
    const doc = parseStoryboardOutput([
      node.asset?.version?.content,
      node.resultOutput,
    ]);
    const boundary = doc?.chapter_boundary;
    if (boundary?.node_id === storyboardNodeId && boundary.shot_id) {
      required.add(boundary.shot_id);
    }
  }
  return required;
}

function withStoryboardItemContext(
  item: StoryboardDerivedItem,
  nodes: SpaceCanvasNode[],
  sourceNodeId: string,
  settingNodes: ReadonlyMap<string, SpaceCanvasNode>,
  storyboard: StoryboardDocument,
) {
  const boundary = storyboard.chapter_boundary;
  const firstShot = storyboard.shots[0];
  const crossesChapter = boundary && item.shotId === firstShot?.id && (
    boundary.connection === "continue"
      ? item.type === "shot" || (item.type === "shot_image" && item.frameRole === "end")
      : item.type === "shot_image" && item.frameRole === "start"
  );
  if (crossesChapter && item.type === "shot") {
    item = { ...item, sharedStartShotId: boundary.shot_id };
  }
  const resolveNodes = (sources: StoryboardDerivedItem["referenceItems"]) =>
    (sources || [])
      .map(
        (source) =>
          nodes.find((node) =>
            isMatchingDerivedNode(node, sourceNodeId, source.type, source.id),
          ) ||
          settingNodes.get(storyboardSettingItemKey(source.type, source.id)),
      )
      .filter((node): node is SpaceCanvasNode => Boolean(node));
  // Stable identities also resolve reference images created in another group.
  const dependencyNodeIds = (item.dependencyItems || []).map(
    (source) =>
      resolveNodes([source])[0]?.id ||
      "script-item-" +
        stableToken([sourceNodeId, source.type, source.id].join("\u0000")),
  );
  const referenceNodes = resolveNodes(item.referenceItems);
  const referenceNodeIds = referenceNodes.map((node) => node.id);
  if (crossesChapter && boundary) {
    const continuation = item.type === "shot" && boundary.connection === "continue";
    const tailID = storyboardShotFrameItemID(boundary.shot_id, "end");
    const tail = nodes.find((node) =>
      isMatchingDerivedNode(node, boundary.node_id, continuation ? "shot" : "shot_image", continuation ? boundary.shot_id : tailID),
    );
    const nodeID = tail?.id || "script-item-" +
      stableToken([boundary.node_id, continuation ? "shot" : "shot_image", continuation ? boundary.shot_id : tailID].join("\u0000"));
    dependencyNodeIds.unshift(nodeID);
    if (!continuation) {
      referenceNodeIds.unshift(nodeID);
      if (tail) referenceNodes.unshift(tail);
    }
  }
  const speechNodeId = item.speechMasterItemId
    ? resolveNodes([{ type: "speech", id: item.speechMasterItemId }])[0]?.id ||
      "script-item-" +
        stableToken([sourceNodeId, "speech", item.speechMasterItemId].join("\u0000"))
    : item.speechNodeId;
  const externalReferences = item.externalReferences || [];
  const withSources = {
    ...item,
    dependencyNodeIds,
    referenceNodeIds,
    ...(speechNodeId ? { speechNodeId } : {}),
  };
  if (
    !["character", "scene", "prop", "shot_image", "shot"].includes(item.type)
  ) {
    return withSources;
  }
  const promptWithMentions = storyboardPromptWithSourceMentions(
    item.prompt,
    referenceNodes,
    externalReferences,
  );
  const withMentions =
    promptWithMentions === item.prompt
      ? withSources
      : { ...withSources, prompt: promptWithMentions };
  const referenceTargets = externalReferences.map(
    storyboardExternalReferenceTarget,
  );
  referenceTargets.push(
    ...referenceNodes
      .map((node) => storyboardSourceReferenceTarget(node, item, sourceNodeId))
      .filter((target): target is CanvasReferenceTarget => Boolean(target)),
  );
  if (!referenceTargets.length) {
    return withMentions;
  }
  const content = canvasReferenceContentFromTargets(
    promptWithMentions,
    referenceTargets,
  );
  const prompt = canvasReferenceContentText(content);
  return canvasReferenceContentHasReferences(content)
    ? { ...withSources, prompt, promptContent: content }
    : { ...withMentions, prompt };
}

function storyboardPromptWithSourceMentions(
  prompt: string,
  sourceNodes: SpaceCanvasNode[],
  externalReferences: StoryboardDerivedItem["externalReferences"] = [],
) {
  const mentions: string[] = [];
  const seen = new Set<string>();
  for (const reference of externalReferences) {
    const label = normalizeCanvasReferenceLabel(reference.label);
    const mention = label ? `@${label}` : "";
    if (!mention || seen.has(mention) || prompt.includes(mention)) {
      continue;
    }
    seen.add(mention);
    mentions.push(mention);
  }
  for (const node of sourceNodes) {
    const label = normalizeCanvasReferenceLabel(node.title);
    const mention = label ? `@${label}` : "";
    if (!mention || seen.has(mention) || prompt.includes(mention)) {
      continue;
    }
    seen.add(mention);
    mentions.push(mention);
  }
  return [mentions.join(" "), prompt].filter(Boolean).join(" ").trim();
}

function storyboardSourceReferenceTarget(
  node: SpaceCanvasNode,
  targetItem?: Pick<
    StoryboardDerivedItem,
    "type" | "continuityAnchor" | "sharedEndShotId" | "sharedStartShotId" | "shotId"
  >,
  targetOwnerId?: string,
): CanvasReferenceTarget | null {
  const refId = Number(node.resultRef?.asset_id || node.asset?.id || 0);
  const versionId = Number(
    node.resultRef?.version_id ||
      node.asset?.version_id ||
      node.asset?.version?.id ||
      0,
  );
  if (!refId || !versionId) {
    return null;
  }
  const frameMediaItems = normalizeStoryboardFrameMediaItems(
    node.storyboardItem?.frameMediaItems,
  );
  const shotImageMode = parseStoryboardShotImageMode(
    node.storyboardItem?.shotImageMode,
  );
  const frameSelection = storyboardSourceFrameSelection(
    node.storyboardItem?.itemType,
    targetItem,
    frameMediaItems,
    node.storyboardItem?.shotId || node.storyboardItem?.itemId,
    node.storyboardItem?.sourceNodeId !== targetOwnerId,
  );
  return {
    refType: "asset",
    refId,
    versionId,
    label: node.title,
    origin: "storyboard",
    originID: node.id,
    ...frameSelection,
    ...(!frameSelection.mediaIndex && !frameSelection.mediaItems
      ? {
          usage:
            targetItem?.type === "shot" &&
            node.storyboardItem?.itemType === "shot_image"
              ? shotImageMode === "references"
                ? "reference"
                : storyboardFrameMediaUsage(node.storyboardItem.frameRole)
              : undefined,
        }
      : {}),
  };
}

function storyboardSourceFrameSelection(
  sourceItemType: CanvasStoryboardItemType | undefined,
  targetItem:
    | Pick<
        StoryboardDerivedItem,
        "type" | "continuityAnchor" | "sharedEndShotId" | "sharedStartShotId" | "shotId"
      >
    | undefined,
  frameMediaItems: ReturnType<typeof normalizeStoryboardFrameMediaItems>,
  sourceShotId?: string,
  crossesChapter = false,
): Pick<CanvasReferenceTarget, "mediaIndex" | "mediaItems"> {
  if (sourceItemType !== "shot_image" || !frameMediaItems.length) {
    return {};
  }
  if (targetItem?.type === "shot" && targetItem.sharedEndShotId) {
    const frame = frameMediaItems.find((entry) => entry.frameRole === "start");
    return {
      mediaItems: frame
        ? [
            {
              url: "",
              index: frame.mediaIndex,
              usage:
                sourceShotId === targetItem.sharedEndShotId
                  ? "lastFrame"
                  : "firstFrame",
            },
          ]
        : [],
    };
  }
  if (targetItem?.type === "shot") {
    if (targetItem.sharedStartShotId) {
      const inherited = sourceShotId === targetItem.sharedStartShotId &&
        (crossesChapter || sourceShotId !== targetItem.shotId);
      const frames = inherited
        ? frameMediaItems.filter((frame) => frame.frameRole === "end")
        : frameMediaItems;
      return {
        mediaItems: frames.map((frame) => ({
          url: "",
          index: frame.mediaIndex,
          usage: inherited ? "firstFrame" : storyboardFrameMediaUsage(frame.frameRole),
        })),
      };
    }
    return {
      mediaItems: frameMediaItems.map((frame) => ({
        url: "",
        index: frame.mediaIndex,
        usage: storyboardFrameMediaUsage(frame.frameRole),
      })),
    };
  }
  if (targetItem?.type === "shot_image") {
    const mediaIndex =
      storyboardFrameMediaIndex(frameMediaItems, "end") ||
      storyboardFrameMediaIndex(frameMediaItems, "start");
    return mediaIndex ? { mediaIndex } : {};
  }
  return {};
}

function storyboardExternalReferenceTarget(
  reference: NonNullable<StoryboardDerivedItem["externalReferences"]>[number],
): CanvasReferenceTarget {
  return {
    refType: "asset",
    refId: reference.asset_id,
    versionId: reference.version_id,
    label: reference.label,
  };
}

export function ensureDerivedGroup(input: {
  nodes: SpaceCanvasNode[];
  storyboardNode: SpaceCanvasNode;
  spec: StoryboardDerivedGroupSpec;
  layout: StoryboardDerivedGroupLayout;
  assetCate: AssetCate;
  power?: PowerOption | null;
}) {
  const existing = findDerivedGroup(
    input.nodes,
    input.storyboardNode.id,
    input.spec.key,
  );
  if (existing) {
    const titleChanged = existing.title !== input.spec.title;
    if (existing.group?.layoutKey === input.layout.layoutKey && !titleChanged) {
      return { node: existing, changed: false };
    }
    if (existing.group?.layoutKey === input.layout.layoutKey) {
      const renamed = { ...existing, title: input.spec.title };
      input.nodes[input.nodes.indexOf(existing)] = renamed;
      return { node: renamed, changed: true };
    }
    const deltaX = input.layout.bounds.x - existing.x;
    const deltaY = input.layout.bounds.y - existing.y;
    let movedGroup = existing;
    for (const [index, node] of input.nodes.entries()) {
      if (node.id !== existing.id && node.groupId !== existing.id) {
        continue;
      }
      const moved = {
        ...node,
        x: node.x + deltaX,
        y: node.y + deltaY,
        ...(node.id === existing.id
          ? {
              title: input.spec.title,
              width: input.layout.bounds.width,
              height: input.layout.bounds.height,
              group: {
                ...(node.group || {}),
                layoutKey: input.layout.layoutKey,
              },
            }
          : {}),
      };
      input.nodes[index] = moved;
      if (node.id === existing.id) {
        movedGroup = moved;
      }
    }
    return { node: movedGroup, changed: true };
  }

  const bounds = input.layout.bounds;
  const group = createLocalNode("group", input.assetCate, input.nodes.length, {
    x: bounds.x,
    y: bounds.y,
  });
  group.id = uniqueNodeId(
    input.nodes,
    `script-group-${stableToken(input.storyboardNode.id)}-${input.spec.key}`,
  );
  group.title = input.spec.title;
  group.width = bounds.width;
  group.height = bounds.height;
  group.group = {
    origin: "script",
    sourceNodeId: input.storyboardNode.id,
    syncKey: input.spec.key,
    layoutKey: input.layout.layoutKey,
  };
  input.nodes.push(group);
  return { node: group, changed: true };
}

export function findDerivedGroup(
  nodes: SpaceCanvasNode[],
  storyboardNodeId: string,
  syncKey: string,
) {
  return nodes.find(
    (node) =>
      node.type === "group" &&
      node.group?.origin === "script" &&
      node.group.sourceNodeId === storyboardNodeId &&
      node.group.syncKey === syncKey,
  );
}

export function createDerivedNode(input: {
  nodes: SpaceCanvasNode[];
  group: SpaceCanvasNode;
  storyboardNode: SpaceCanvasNode;
  item: StoryboardDerivedItem;
  assetCate: AssetCate;
  spec: StoryboardDerivedGroupSpec;
  power?: PowerOption | null;
}) {
  const node = createLocalNode(
    "power",
    input.assetCate,
    input.nodes.length,
    { x: input.group.x, y: input.group.y },
    input.power ? { power: input.power } : undefined,
  );
  node.id = uniqueNodeId(
    input.nodes,
    `script-item-${stableToken(
      storyboardItemKey(
        input.storyboardNode.id,
        input.item.type,
        input.item.id,
      ),
    )}`,
  );
  node.title = input.item.title;
  node.description = input.item.prompt;
  node.kind = input.spec.powerKind;
  node.outputType = input.spec.outputType;
  if (!input.power) {
    Object.assign(
      node,
      powerNodeDefaultSize({
        kind: input.spec.powerKind,
        outputType: input.spec.outputType,
      }),
    );
  }
  if (!input.power && !input.spec.local) {
    node.subtitle = `未配置${derivedPowerLabel(input.spec)}能力`;
    node.description = `${node.subtitle}。配置并启用能力后可运行此条目。`;
  }
  if (input.spec.local) {
    node.subtitle = "本地字幕轨";
    node.description = input.item.prompt || "当前镜头字幕轨";
    node.resultOutput = input.item.localOutput;
  }
  node.groupId = input.group.id;
  node.composerDraft = {
    prompt: "",
    promptContent: mergeManualPromptReferenceContent(
      "",
      undefined,
      input.item.promptContent,
    ),
    paramValues: input.item.paramValues,
  };
  node.storyboardItem = storyboardItemMetadata(
    input.storyboardNode.id,
    input.item,
  );
  const position = nextStoryboardDerivedNodePosition(
    input.group,
    input.nodes,
    node,
  );
  node.x = position.x;
  node.y = position.y;
  return node;
}

export function mergeExistingDerivedNode(
  node: SpaceCanvasNode,
  groupId: string,
  item: StoryboardDerivedItem,
  spec: StoryboardDerivedGroupSpec,
  power?: PowerOption | null,
  options: { preserveStructure?: boolean; nodes?: SpaceCanvasNode[] } = {},
) {
  const metadata = node.storyboardItem;
  if (!metadata) {
    return node;
  }
  const currentPrompt = String(node.composerDraft?.prompt || "");
  const nextPrompt = storyboardDerivedManualPrompt(node.composerDraft, metadata);
  const promptChanged = nextPrompt !== currentPrompt;
  const nextParamValues = mergeGeneratedParamValues(
    node.composerDraft?.paramValues,
    currentPrompt,
    nextPrompt,
    item.paramValues,
    item.type === "speech" ? metadata.generatedInputs?.voice : undefined,
    item.type === "speech",
  );
  const paramValuesChanged =
    nextParamValues !== node.composerDraft?.paramValues;
  const referenceNodes = options.nodes || [];
  const currentPromptContent = storyboardCurrentReferenceContent(
    node,
    referenceNodes,
  );
  const nextPromptContent = mergeManualPromptReferenceContent(
    nextPrompt,
    currentPromptContent,
    item.promptContent,
    storyboardPreviousReferenceContent(
      node,
      item,
      referenceNodes,
      currentPromptContent,
    ),
    referenceNodes,
  );
  const promptContentChanged =
    JSON.stringify(node.composerDraft?.promptContent || null) !==
    JSON.stringify(nextPromptContent || null);
  const nextMetadata = storyboardItemMetadata(metadata.sourceNodeId, item);
  const nextTitle =
    options.preserveStructure && node.titleMode === "manual"
      ? node.title
      : item.title;
  const titleChanged = node.title !== nextTitle;
  const generatedPromptChanged = metadata.generatedPrompt !== item.prompt;
  const nextGroupId = options.preserveStructure ? node.groupId || "" : groupId;
  const attachPower = !node.power && Boolean(power);
  const kindChanged = node.kind !== spec.powerKind;
  const outputTypeChanged = node.outputType !== spec.outputType;
  const localOutputChanged =
    spec.local &&
    JSON.stringify(node.resultOutput || null) !==
      JSON.stringify(item.localOutput || null);
  if (
    (node.groupId || "") === nextGroupId &&
    !promptChanged &&
    !paramValuesChanged &&
    !promptContentChanged &&
    !titleChanged &&
    !attachPower &&
    !kindChanged &&
    !outputTypeChanged &&
    !localOutputChanged &&
    sameItemMetadata(metadata, nextMetadata)
  ) {
    return node;
  }
  return {
    ...node,
    title: nextTitle,
    kind: spec.powerKind,
    outputType: spec.outputType,
    ...(attachPower
      ? {
          power: power || undefined,
          subtitle: power?.output?.name || power?.name || node.subtitle,
        }
      : {}),
    description:
      generatedPromptChanged || attachPower ? item.prompt : node.description,
    ...(spec.local ? { resultOutput: item.localOutput } : {}),
    groupId: nextGroupId,
    composerDraft:
      promptChanged || paramValuesChanged || promptContentChanged
        ? {
            ...(node.composerDraft || {}),
            prompt: nextPrompt,
            promptContent: nextPromptContent,
            paramValues: nextParamValues,
          }
        : node.composerDraft,
    storyboardItem: nextMetadata,
  };
}

function replaceGeneratedPromptParamValues(
  values: Record<string, unknown> | undefined,
  currentPrompt: string,
  nextPrompt: string,
) {
  if (!values || !currentPrompt || currentPrompt === nextPrompt) {
    return values;
  }
  let next: Record<string, unknown> | undefined;
  for (const [key, value] of Object.entries(values)) {
    if (value !== currentPrompt) {
      continue;
    }
    next ||= { ...values };
    next[key] = nextPrompt;
  }
  return next || values;
}

function mergeGeneratedParamValues(
  values: Record<string, unknown> | undefined,
  currentPrompt: string,
  nextPrompt: string,
  generatedValues: Record<string, unknown> | undefined,
  previousVoice?: string,
  editableVoice = false,
) {
  let next = replaceGeneratedPromptParamValues(
    values,
    currentPrompt,
    nextPrompt,
  );
  for (const [key, value] of Object.entries(generatedValues || {})) {
    if (
      editableVoice &&
      key === "voice" &&
      String(values?.voice || "") !== String(previousVoice || "")
    ) {
      continue;
    }
    if (next?.[key] === value) {
      continue;
    }
    next = { ...(next || {}), [key]: value };
  }
  if (
    editableVoice &&
    !generatedValues?.voice &&
    previousVoice &&
    values?.voice === previousVoice
  ) {
    next = { ...(next || {}) };
    delete next.voice;
  }
  return next;
}

function mergeManualPromptReferenceContent(
  prompt: string,
  current: CanvasReferenceContent | undefined,
  generated: CanvasReferenceContent | undefined,
  previous?: CanvasReferenceContent,
  nodes: SpaceCanvasNode[] = [],
) {
  const generatedTargets = canvasReferenceTargetsFromContent(generated);
  const previousTargets = canvasReferenceTargetsFromContent(previous);
  if (!generatedTargets.length && !previousTargets.length) {
    return current;
  }
  const previousByKey = new Map(
    previousTargets.map((target) => [
      storyboardReferenceInputKey(target),
      target,
    ]),
  );
  const generatedByKey = new Map(
    generatedTargets.map((target) => [
      storyboardReferenceInputKey(target),
      target,
    ]),
  );
  const currentTargets = canvasReferenceTargetsFromContent(current);
  const currentKeys = new Set(currentTargets.map(storyboardReferenceInputKey));
  const targets = currentTargets.flatMap((target) => {
    const key = storyboardReferenceInputKey(target);
    const baseline = previousByKey.get(key);
    if (!baseline) {
      return [target];
    }
    const replacement = generatedByKey.get(key);
    if (!replacement) {
      return sameStoryboardReferenceInput(target, baseline) ? [] : [target];
    }
    return [
      mergeStoryboardReferenceInput(target, baseline, replacement, nodes),
    ];
  });
  for (const target of generatedTargets) {
    const key = storyboardReferenceInputKey(target);
    // 已有自动槽位未出现在当前输入中，表示用户删除或替换了该引用。
    if (
      !currentKeys.has(key) &&
      !previousByKey.has(key) &&
      !currentTargets.some(
        (currentTarget) =>
          currentTarget.refType === target.refType &&
          currentTarget.refId === target.refId,
      )
    ) {
      targets.push(target);
    }
  }
  return canvasReferenceContentFromTargets(prompt, targets);
}

function storyboardReferenceInputKey(target: CanvasReferenceTarget) {
  return JSON.stringify([
    target.refType,
    target.origin === "storyboard" && target.originID ? null : target.refId,
    target.origin || "",
    target.originID || "",
  ]);
}

function mergeStoryboardReferenceInput(
  current: CanvasReferenceTarget,
  baseline: CanvasReferenceTarget,
  generated: CanvasReferenceTarget,
  nodes: SpaceCanvasNode[],
): CanvasReferenceTarget {
  if (current.refId !== baseline.refId && current.refId !== generated.refId) {
    return current;
  }
  let next = generated;
  for (const key of [
    "usage",
    "purpose",
    "mediaURL",
    "mediaIndex",
    "mediaItems",
    "contentSelection",
  ] as const) {
    if (
      JSON.stringify(current[key] ?? null) !==
      JSON.stringify(baseline[key] ?? null)
    ) {
      next = { ...next, [key]: current[key] };
    }
  }
  return current.contentSelection
    ? { ...next, versionId: current.versionId }
    : rebindStoryboardReferenceMedia(current, next, nodes);
}

function rebindStoryboardReferenceMedia(
  current: CanvasReferenceTarget,
  next: CanvasReferenceTarget,
  nodes: SpaceCanvasNode[],
): CanvasReferenceTarget {
  if (current.refId === next.refId && current.versionId === next.versionId) {
    return next;
  }
  if (!next.mediaURL && !next.mediaIndex && !next.mediaItems?.length) {
    return next;
  }
  const source = nodes.find((node) => node.id === next.originID);
  const kind = source?.kind;
  const urls =
    source && (kind === "image" || kind === "video" || kind === "audio")
      ? contentOutputMediaURLs(storyboardNodeMediaOutput(source), kind)
      : [];
  const resolveSelection = (
    url: string | undefined,
    index: number | undefined,
  ) => {
    const position = index && index > 0 ? index - 1 : urls.indexOf(url || "");
    return urls[position] ? { url: urls[position], index: position + 1 } : null;
  };
  if (next.mediaItems?.length) {
    const selected = next.mediaItems.map((item) => {
      const media = resolveSelection(item.url, item.index);
      return media ? { ...item, ...media } : null;
    });
    // 没有完整的新结果时保留原引用身份，不把旧 URL 绑定到新资产或版本。
    return selected.every((item) => item !== null)
      ? {
          ...next,
          mediaURL: undefined,
          mediaIndex: undefined,
          mediaItems: selected,
          mediaCount: urls.length,
        }
      : current;
  }
  const selected = resolveSelection(next.mediaURL, next.mediaIndex);
  return selected
    ? {
        ...next,
        mediaURL: selected.url,
        mediaIndex: selected.index,
        mediaCount: urls.length,
      }
    : current;
}

function storyboardCurrentReferenceContent(
  node: SpaceCanvasNode,
  nodes: SpaceCanvasNode[],
) {
  if (node.storyboardItem?.generatedInputs) {
    return node.composerDraft?.promptContent;
  }
  const sources = new Set(node.storyboardItem?.referenceNodeIds || []);
  const targets = canvasReferenceTargetsFromContent(
    node.composerDraft?.promptContent,
  );
  let changed = false;
  const next = targets.map((target) => {
    if (target.originID) {
      return target;
    }
    const source = nodes.find(
      (candidate) =>
        sources.has(candidate.id) &&
        Number(candidate.resultRef?.asset_id || candidate.asset?.id || 0) ===
          target.refId,
    );
    if (!source) {
      return target;
    }
    changed = true;
    return { ...target, origin: "storyboard", originID: source.id };
  });
  return changed
    ? canvasReferenceContentFromTargets(
        String(node.composerDraft?.prompt || ""),
        next,
      )
    : node.composerDraft?.promptContent;
}

function storyboardPreviousReferenceContent(
  node: SpaceCanvasNode,
  item: StoryboardDerivedItem,
  nodes: SpaceCanvasNode[],
  current: CanvasReferenceContent | undefined,
) {
  const metadata = node.storyboardItem;
  if (metadata?.generatedInputs) {
    return metadata.generatedInputs.referenceContent;
  }
  const sourceNodeIds = new Set(metadata?.referenceNodeIds || []);
  const automaticAssetIds = new Set([
    ...(metadata?.externalReferenceAssetIds || []),
    ...nodes
      .filter((source) => sourceNodeIds.has(source.id))
      .map((source) =>
        Number(source.resultRef?.asset_id || source.asset?.id || 0),
      ),
  ]);
  const generatedAssetIds = new Set(
    canvasReferenceTargetsFromContent(item.promptContent).map(
      (target) => target.refId,
    ),
  );
  // 尚未建立基线时只能确认旧自动引用的归属，不能猜测现有媒体选择是否被编辑。
  const externalAssetIds = new Set(metadata?.externalReferenceAssetIds || []);
  const removedAutomaticTargets = canvasReferenceTargetsFromContent(current)
    .filter(
      (target) =>
        automaticAssetIds.has(target.refId) &&
        !generatedAssetIds.has(target.refId),
    )
    .map((target) =>
      externalAssetIds.has(target.refId)
        ? {
            ...target,
            usage: undefined,
            purpose: undefined,
            mediaURL: undefined,
            mediaIndex: undefined,
            mediaItems: undefined,
            contentSelection: undefined,
          }
        : target,
    );
  return removedAutomaticTargets.length
    ? canvasReferenceContentFromTargets("", removedAutomaticTargets)
    : undefined;
}

function sameStoryboardReferenceInput(
  current: CanvasReferenceTarget,
  baseline: CanvasReferenceTarget,
) {
  // 普通资产的标签和版本会水合更新；固定内容选区才把版本视为用户选择。
  const selection = (target: CanvasReferenceTarget) => [
    target.refId,
    target.contentSelection ? target.versionId || 0 : null,
    target.mediaURL || "",
    target.mediaIndex || 0,
    target.mediaItems || [],
    target.contentSelection || null,
    target.usage || "",
    target.purpose || "",
  ];
  return (
    JSON.stringify(selection(current)) === JSON.stringify(selection(baseline))
  );
}

function storyboardItemMetadata(
  sourceNodeId: string,
  item: StoryboardDerivedItem,
): CanvasStoryboardItemConfig {
  return {
    sourceNodeId,
    itemType: item.type,
    itemId: item.id,
    generatedPrompt: item.prompt,
    generatedInputs: {
      referenceContent: canvasReferenceContentHasReferences(item.promptContent)
        ? canvasReferenceContentFromTargets(
            "",
            canvasReferenceTargetsFromContent(item.promptContent),
          )
        : undefined,
      visualContext: item.visualContext,
      voice:
        item.type === "speech"
          ? String(item.paramValues?.voice || "")
          : undefined,
    },
    dependencyNodeIds: item.dependencyNodeIds,
    referenceNodeIds: item.referenceNodeIds,
    externalReferenceAssetIds: (item.externalReferences || []).map(
      (reference) => reference.asset_id,
    ),
    shotId: item.shotId,
    shotImageMode: item.shotImageMode,
    frameRole: item.frameRole,
    frameMediaItems: item.frameMediaItems,
    imageSequenceFrames: item.imageSequenceFrames,
    speechId: item.speechId,
    speechIds: item.speechIds,
    speechLineId: item.speechLineId,
    speechNodeId: item.speechNodeId,
    masterLines: item.masterLines,
    characterId: item.characterId,
    speechKind: item.speechKind,
    speakerMode: item.speakerMode,
    startTime: item.startTime,
    shotDuration: item.shotDuration,
    requiredDurationValues: item.requiredDurationValues,
    continuityAnchor: item.continuityAnchor,
    sharedEndShotId: item.sharedEndShotId,
    sharedStartShotId: item.sharedStartShotId,
    cameraAnchorShotId: item.cameraAnchorShotId,
    optional: item.optional,
  };
}

function sameItemMetadata(
  left: CanvasStoryboardItemConfig,
  right: CanvasStoryboardItemConfig,
) {
  return (
    left.sourceNodeId === right.sourceNodeId &&
    left.itemType === right.itemType &&
    left.itemId === right.itemId &&
    left.generatedPrompt === right.generatedPrompt &&
    JSON.stringify(left.generatedInputs || null) ===
      JSON.stringify(right.generatedInputs || null) &&
    sameValueList(left.dependencyNodeIds, right.dependencyNodeIds) &&
    sameValueList(left.referenceNodeIds, right.referenceNodeIds) &&
    sameValueList(
      left.externalReferenceAssetIds,
      right.externalReferenceAssetIds,
    ) &&
    left.shotId === right.shotId &&
    left.shotImageMode === right.shotImageMode &&
    left.frameRole === right.frameRole &&
    sameValueList(left.frameMediaItems, right.frameMediaItems) &&
    sameValueList(left.imageSequenceFrames, right.imageSequenceFrames) &&
    left.speechId === right.speechId &&
    sameValueList(left.speechIds, right.speechIds) &&
    left.speechLineId === right.speechLineId &&
    left.speechNodeId === right.speechNodeId &&
    JSON.stringify(left.masterLines || null) ===
      JSON.stringify(right.masterLines || null) &&
    left.characterId === right.characterId &&
    left.speechKind === right.speechKind &&
    left.speakerMode === right.speakerMode &&
    left.startTime === right.startTime &&
    left.shotDuration === right.shotDuration &&
    sameValueList(left.requiredDurationValues, right.requiredDurationValues) &&
    left.continuityAnchor === right.continuityAnchor &&
    left.sharedEndShotId === right.sharedEndShotId &&
    left.sharedStartShotId === right.sharedStartShotId &&
    left.cameraAnchorShotId === right.cameraAnchorShotId &&
    Boolean(left.optional) === Boolean(right.optional)
  );
}

export function isMatchingDerivedNode(
  node: SpaceCanvasNode,
  sourceNodeId: string,
  itemType: CanvasStoryboardItemType,
  itemId: string,
) {
  const metadata = node.storyboardItem;
  return Boolean(
    metadata &&
    metadata.sourceNodeId === sourceNodeId &&
    metadata.itemType === itemType &&
    metadata.itemId === itemId,
  );
}

function ensureDerivedGroupEdges(
  edges: SpaceCanvasEdge[],
  nodes: SpaceCanvasNode[],
  storyboardNodeId: string,
  specs: StoryboardDerivedGroupSpec[],
) {
  const groups = specs
    .map((spec) => ({
      spec,
      group: nodes.find(
        (node) =>
          node.type === "group" &&
          node.group?.origin === "script" &&
          node.group.sourceNodeId === storyboardNodeId &&
          node.group.syncKey === spec.key,
      ),
    }))
    .filter(
      (
        entry,
      ): entry is {
        spec: StoryboardDerivedGroupSpec;
        group: SpaceCanvasNode;
      } => Boolean(entry.group),
    );
  const prefix = `script-edge-${stableToken(storyboardNodeId)}-`;
  const next = edges.filter((edge) => !edge.id.startsWith(prefix));
  for (const { spec, group } of groups) {
    const upstream = spec.direction === "upstream";
    const sourceGroups = (spec.sourceGroupKeys || [])
      .map((key) => findDerivedGroup(nodes, storyboardNodeId, key))
      .filter((node): node is SpaceCanvasNode => Boolean(node));
    const sources = upstream
      ? [group]
      : sourceGroups.length
        ? sourceGroups
        : [nodes.find((node) => node.id === storyboardNodeId)].filter(
            (node): node is SpaceCanvasNode => Boolean(node),
          );
    for (const source of sources) {
      const from = source.id;
      const to = upstream ? storyboardNodeId : group.id;
      next.push({
        id: uniqueEdgeId(next, `${prefix}${spec.key}-${stableToken(from)}`),
        from,
        to,
        logicalFrom: from,
        logicalTo: to,
        purpose: "structure",
        executionMode: upstream ? undefined : "manual",
      });
    }
  }
  const reconciled = reconcileCanvasGroupEdges(nodes, next);
  return sameEdges(edges, reconciled) ? edges : reconciled;
}

function ensureStoryboardItemEdges(
  edges: SpaceCanvasEdge[],
  nodes: SpaceCanvasNode[],
  storyboardNodeId: string,
  settingNodes: ReadonlyMap<string, SpaceCanvasNode>,
) {
  const prefix = `script-item-edge-${stableToken(storyboardNodeId)}-`;
  const next = edges.filter((edge) => !edge.id.startsWith(prefix));
  const derivedNodes = nodes.filter(
    (node) =>
      node.storyboardItem?.sourceNodeId === storyboardNodeId &&
      (Boolean(node.groupId) ||
        node.storyboardItem.itemType === "video_compose"),
  );
  const byID = new Map(
    [...settingNodes.values(), ...derivedNodes].map((node) => [node.id, node]),
  );
  for (const target of derivedNodes) {
    for (const sourceID of target.storyboardItem?.dependencyNodeIds || []) {
      const source = byID.get(sourceID);
      if (!source || source.id === target.id) {
        continue;
      }
      next.push({
        id: uniqueEdgeId(
          next,
          `${prefix}${stableToken(source.id)}-${stableToken(target.id)}`,
        ),
        from: source.id,
        to: target.id,
        logicalFrom: source.id,
        logicalTo: target.id,
        purpose: "dependency",
        executionMode:
          source.groupId && source.groupId === target.groupId
            ? undefined
            : "manual",
      });
    }
  }
  const reconciled = reconcileCanvasGroupEdges(nodes, next);
  return sameEdges(edges, reconciled) ? edges : reconciled;
}

function syncStoryboardCompositionNode(input: {
  nodes: SpaceCanvasNode[];
  storyboardNode: SpaceCanvasNode;
  storyboard: StoryboardDocument;
  assetCate: AssetCate;
  power?: PowerOption | null;
  nextNodeNo: number;
  createMissing?: boolean;
  preservePosition?: boolean;
}) {
  const existing = input.nodes.find((node) =>
    isMatchingDerivedNode(
      node,
      input.storyboardNode.id,
      "video_compose",
      "composition",
    ),
  );
  const videoComposition = storyboardVideoComposition({
    storyboard: input.storyboard,
    sourceNodeId: input.storyboardNode.id,
    nodes: input.nodes,
    current: existing?.composerDraft?.videoComposition,
  });
  const metadata: CanvasStoryboardItemConfig = {
    sourceNodeId: input.storyboardNode.id,
    itemType: "video_compose",
    itemId: "composition",
    generatedPrompt: "",
  };

  if (existing) {
    const position = input.preservePosition
      ? { x: existing.x, y: existing.y }
      : storyboardCompositionPosition(input.nodes, input.storyboardNode);
    const attachPower = !existing.power && Boolean(input.power);
    const compositionChanged =
      JSON.stringify(existing.composerDraft?.videoComposition || null) !==
      JSON.stringify(videoComposition);
    const positionChanged =
      existing.x !== position.x || existing.y !== position.y;
    if (
      !attachPower &&
      !compositionChanged &&
      !positionChanged &&
      existing.kind === "video" &&
      existing.outputType === "video_compose" &&
      sameItemMetadata(existing.storyboardItem!, metadata)
    ) {
      return {
        node: existing,
        changed: false,
        nextNodeNo: input.nextNodeNo,
      };
    }
    const updated: SpaceCanvasNode = {
      ...existing,
      x: position.x,
      y: position.y,
      kind: "video",
      outputType: "video_compose",
      ...(attachPower
        ? {
            power: input.power || undefined,
            subtitle:
              input.power?.output?.name || input.power?.name || "视频合成",
            description: "按镜头顺序合成画面、原声和配音。",
          }
        : {}),
      composerDraft: {
        ...(existing.composerDraft || {}),
        videoComposition,
      },
      storyboardItem: metadata,
    };
    const current = existing.composerDraft?.videoComposition;
    const inputsChanged = current && JSON.stringify([current.clips, current.audioTracks, current.settings]) !==
      JSON.stringify([videoComposition.clips, videoComposition.audioTracks, videoComposition.settings]);
    const next = inputsChanged ? clearStoryboardResult(updated) : updated;
    input.nodes[input.nodes.indexOf(existing)] = next;
    return {
      node: next,
      changed: true,
      nextNodeNo: input.nextNodeNo,
    };
  }

  if (input.createMissing === false) {
    return null;
  }

  const position = storyboardCompositionPosition(
    input.nodes,
    input.storyboardNode,
  );
  const created = createLocalNode(
    "power",
    input.assetCate,
    input.nodes.length,
    position,
    input.power ? { power: input.power } : undefined,
  );
  created.id = uniqueNodeId(
    input.nodes,
    `script-compose-${stableToken(input.storyboardNode.id)}`,
  );
  created.nodeNo = input.nextNodeNo;
  created.title = "视频合成";
  created.kind = "video";
  created.outputType = "video_compose";
  created.description = "按镜头顺序合成画面、原声和配音。";
  if (!input.power) {
    created.subtitle = "未配置视频合成能力";
    created.description = "未配置视频合成能力。配置并启用后可生成最终视频。";
  }
  created.composerDraft = { videoComposition };
  created.storyboardItem = metadata;
  input.nodes.push(created);
  return {
    node: created,
    changed: true,
    nextNodeNo: input.nextNodeNo + 1,
  };
}

function storyboardCompositionPosition(
  nodes: SpaceCanvasNode[],
  storyboardNode: SpaceCanvasNode,
) {
  const derivedGroups = nodes.filter(
    (node) =>
      node.type === "group" &&
      node.group?.origin === "script" &&
      node.group.sourceNodeId === storyboardNode.id,
  );
  const downstreamRight = derivedGroups.reduce(
    (right, group) => Math.max(right, group.x + group.width),
    storyboardNode.x + storyboardNode.width + 160,
  );
  const productionTop = derivedGroups.reduce(
    (top, group) => Math.min(top, group.y),
    storyboardNode.y,
  );
  return { x: downstreamRight + 72, y: productionTop };
}

function ensureStoryboardCompositionEdges(
  edges: SpaceCanvasEdge[],
  nodes: SpaceCanvasNode[],
  storyboardNodeId: string,
  compositionNodeId: string,
  specs: StoryboardDerivedGroupSpec[],
) {
  const sourceKeys = ["shots", "speech"].filter((key) =>
    specs.some((spec) => spec.key === key),
  );
  const sources = sourceKeys
    .map((key) => findDerivedGroup(nodes, storyboardNodeId, key))
    .filter((node): node is SpaceCanvasNode => Boolean(node));
  const prefix = `script-compose-edge-${stableToken(storyboardNodeId)}-`;
  const next = edges.filter((edge) => !edge.id.startsWith(prefix));
  for (const source of sources.length
    ? sources
    : nodes.filter((node) => node.id === storyboardNodeId)) {
    next.push({
      id: uniqueEdgeId(next, `${prefix}${stableToken(source.id)}`),
      from: source.id,
      to: compositionNodeId,
      logicalFrom: source.id,
      logicalTo: compositionNodeId,
      purpose: "dependency",
      executionMode: "manual",
    });
  }
  const reconciled = reconcileCanvasGroupEdges(nodes, next);
  return sameEdges(edges, reconciled) ? edges : reconciled;
}

function removeStoryboardCompositionEdges(
  edges: SpaceCanvasEdge[],
  storyboardNodeId: string,
) {
  const prefix = `script-compose-edge-${stableToken(storyboardNodeId)}-`;
  const next = edges.filter((edge) => !edge.id.startsWith(prefix));
  return next.length === edges.length ? edges : next;
}

export function sameEdges(left: SpaceCanvasEdge[], right: SpaceCanvasEdge[]) {
  if (left.length !== right.length) {
    return false;
  }
  const rightByID = new Map(right.map((edge) => [edge.id, edge]));
  return left.every((edge) => {
    const candidate = rightByID.get(edge.id);
    return Boolean(
      candidate &&
      edge.from === candidate.from &&
      edge.to === candidate.to &&
      (edge.logicalFrom || "") === (candidate.logicalFrom || "") &&
      (edge.logicalTo || "") === (candidate.logicalTo || "") &&
      (edge.purpose || "") === (candidate.purpose || "") &&
      (edge.executionMode || "auto") === (candidate.executionMode || "auto") &&
      (edge.mediaUsage || "") === (candidate.mediaUsage || ""),
    );
  });
}

function storyboardItemKey(
  sourceNodeId: string,
  itemType: CanvasStoryboardItemType,
  itemId: string,
) {
  return `${sourceNodeId}\u0000${itemType}\u0000${itemId}`;
}

function uniqueNodeId(nodes: SpaceCanvasNode[], requestedId: string) {
  return uniqueId(new Set(nodes.map((node) => node.id)), requestedId);
}

export function uniqueEdgeId(edges: SpaceCanvasEdge[], requestedId: string) {
  return uniqueId(new Set(edges.map((edge) => edge.id)), requestedId);
}

function uniqueId(usedIds: Set<string>, requestedId: string) {
  if (!usedIds.has(requestedId)) {
    return requestedId;
  }
  let suffix = 2;
  while (usedIds.has(`${requestedId}-${suffix}`)) {
    suffix += 1;
  }
  return `${requestedId}-${suffix}`;
}

export function stableToken(value: string) {
  let hash = 2166136261;
  for (const char of value) {
    hash ^= char.codePointAt(0) || 0;
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function normalizeOutputType(value: unknown) {
  return (
    String(value || "general")
      .trim()
      .toLowerCase() || "general"
  );
}

function derivedPowerLabel(spec: StoryboardDerivedGroupSpec) {
  if (spec.outputType === "speech") {
    return "语音合成";
  }
  return spec.powerKind === "image" ? "图片" : "视频";
}

function sameValueList<T>(left?: T[], right?: T[]) {
  return JSON.stringify(left || []) === JSON.stringify(right || []);
}
