import { canvasNodeRunsInBackend } from "./space-execution-plan";
import type { SpaceCanvasNode } from "./types";

export type CanvasGroupRunStatus = "idle" | "running" | "waiting" | "error";

export type CanvasGroupRuntimeSummary = {
  memberCount: number;
  runnableCount: number;
  completedCount: number;
  failedCount: number;
  status: CanvasGroupRunStatus;
};

type CanvasNodeRunState = {
  status: "running" | "waiting" | "success" | "error";
};

function readyShotImageGroupMembers({
  members,
  nodesByID,
  hasResult,
}: {
  members: SpaceCanvasNode[];
  nodesByID: Map<string, SpaceCanvasNode>;
  hasResult: (node: SpaceCanvasNode) => boolean;
}) {
  const readyIds = new Set<string>();
  let progressed = true;
  while (progressed) {
    progressed = false;
    for (const member of members) {
      if (readyIds.has(member.id)) {
        continue;
      }
      const blocked = storyboardRunBlockedReason({
        targets: [member],
        nodesByID,
        hasResult: (node) => hasResult(node) || readyIds.has(node.id),
      });
      if (!blocked) {
        readyIds.add(member.id);
        progressed = true;
      }
    }
  }
  return members.filter((member) => readyIds.has(member.id));
}

export function canvasGroupRunTargetNodeIds({
  members,
  hasResult,
  nodesByID,
  syncKey,
}: {
  members: SpaceCanvasNode[];
  hasResult: (node: SpaceCanvasNode) => boolean;
  nodesByID?: Map<string, SpaceCanvasNode>;
  syncKey?: string;
}) {
  const runnableMembers = members.filter(canvasNodeRunsInBackend);
  const pendingMembers = runnableMembers.filter(
    (member) => !hasResult(member),
  );
  const pool = pendingMembers.length > 0 ? pendingMembers : runnableMembers;
  if (
    nodesByID &&
    (syncKey === "shot_images" ||
      (pool.length > 0 &&
        pool.every((member) => member.storyboardItem?.itemType === "shot_image")))
  ) {
    const ready = readyShotImageGroupMembers({
      members: pool,
      nodesByID,
      hasResult,
    });
    if (ready.length > 0) {
      return ready.map((member) => member.id);
    }
  }
  return pool.map((member) => member.id);
}

export function storyboardGroupRunBlockedReason({
  group,
  members,
  nodesByID,
  hasResult,
}: {
  group: SpaceCanvasNode;
  members: SpaceCanvasNode[];
  nodesByID: Map<string, SpaceCanvasNode>;
  hasResult: (node: SpaceCanvasNode) => boolean;
}) {
  if (group.group?.syncKey !== "shot_images") {
    return storyboardRunBlockedReason({
      targets: members,
      nodesByID,
      hasResult,
    });
  }
  const runnableMembers = members.filter(canvasNodeRunsInBackend);
  if (runnableMembers.length === 0) {
    return "";
  }
  const pendingMembers = runnableMembers.filter(
    (member) => !hasResult(member),
  );
  const pool = pendingMembers.length > 0 ? pendingMembers : runnableMembers;
  const ready = readyShotImageGroupMembers({
    members: pool,
    nodesByID,
    hasResult,
  });
  if (ready.length > 0) {
    return "";
  }
  for (const member of pool) {
    const reason = storyboardRunBlockedReason({
      targets: [member],
      nodesByID,
      hasResult,
    });
    if (reason) {
      return reason;
    }
  }
  return "";
}

export function storyboardRunBlockedReason({
  targets,
  nodesByID,
  hasResult,
}: {
  targets: SpaceCanvasNode[];
  nodesByID: Map<string, SpaceCanvasNode>;
  hasResult: (node: SpaceCanvasNode) => boolean;
}) {
  const scheduledNodeIDs = new Set(targets.map((node) => node.id));
  const checkNodeSources = (
    node: SpaceCanvasNode,
    allowAutoShotImages: boolean,
    visited: Set<string>,
  ): string => {
    const metadata = node.storyboardItem;
    if (!metadata) {
      return "";
    }
    const sourceNodeIDs = new Set([
      ...(metadata.dependencyNodeIds || []),
      ...(metadata.referenceNodeIds || []),
    ]);
    for (const sourceNodeID of sourceNodeIDs) {
      if (scheduledNodeIDs.has(sourceNodeID) || visited.has(sourceNodeID)) {
        continue;
      }
      const sourceNode = nodesByID.get(sourceNodeID);
      if (!sourceNode) {
        return "前置素材节点不存在，请重新同步分镜脚本";
      }
      if (hasResult(sourceNode)) {
        continue;
      }
      // 执行镜头视频时后端会自动级联补跑同分镜缺失的 shot_image，
      // 因此穿透检查该首/尾帧自身依赖的前置素材，不强制先手动跑参考图组。
      if (
        allowAutoShotImages &&
        sourceNode.storyboardItem?.itemType === "shot_image" &&
        sourceNode.storyboardItem.sourceNodeId === metadata.sourceNodeId
      ) {
        visited.add(sourceNodeID);
        const nestedReason = checkNodeSources(sourceNode, true, visited);
        if (nestedReason) {
          return nestedReason;
        }
        continue;
      }
      const sourceTitle = sourceNode.title || "未命名素材";
      if (
        metadata.itemType === "shot_image" &&
        sourceNode.storyboardItem?.itemType === "shot"
      ) {
        return `等待“${sourceTitle}”视频生成`;
      }
      return `请先生成前置素材“${sourceTitle}”`;
    }
    return "";
  };
  for (const target of targets) {
    const reason = checkNodeSources(
      target,
      target.storyboardItem?.itemType === "shot",
      new Set<string>([target.id]),
    );
    if (reason) {
      return reason;
    }
  }
  return "";
}

export function summarizeCanvasGroupRuntime({
  members,
  runningNodes,
  groupState,
  hasResult,
}: {
  members: SpaceCanvasNode[];
  runningNodes: Record<string, CanvasNodeRunState | undefined>;
  groupState?: CanvasNodeRunState | null;
  hasResult: (node: SpaceCanvasNode) => boolean;
}): CanvasGroupRuntimeSummary {
  const runnableMembers = members.filter(canvasNodeRunsInBackend);
  const memberStates = runnableMembers
    .map((member) => runningNodes[member.id])
    .filter((state): state is CanvasNodeRunState => Boolean(state));
  const groupActive =
    groupState?.status === "running" || groupState?.status === "waiting";
  const completedCount =
    groupActive
      ? runnableMembers.filter((member) => {
          const state = runningNodes[member.id];
          return state?.status === "success" || (!state && hasResult(member));
        }).length
      : runnableMembers.filter((member) => {
          const state = runningNodes[member.id];
          if (state?.status === "success") {
            return true;
          }
          if (state) {
            return false;
          }
          return hasResult(member);
        }).length;
  const failedCount = memberStates.filter(
    (state) => state.status === "error",
  ).length;

  return {
    memberCount: members.length,
    runnableCount: runnableMembers.length,
    completedCount,
    failedCount,
    status: canvasGroupRunStatus(groupState, memberStates, failedCount),
  };
}

function canvasGroupRunStatus(
  groupState: CanvasNodeRunState | null | undefined,
  memberStates: CanvasNodeRunState[],
  failedCount: number,
): CanvasGroupRunStatus {
  if (memberStates.some((state) => state.status === "running")) {
    return "running";
  }
  if (
    groupState?.status === "waiting" ||
    memberStates.some((state) => state.status === "waiting")
  ) {
    return "waiting";
  }
  if (groupState?.status === "error" || failedCount > 0) {
    return "error";
  }
  if (groupState?.status === "running") {
    return "running";
  }
  return "idle";
}
