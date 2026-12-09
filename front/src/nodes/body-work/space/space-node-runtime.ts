import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { ReferenceInput } from "../../show/agent-chat/reference";
import type { CanvasAgentRuntimeState } from "./space-agent-runtime";
import type { SpaceCatalogCache } from "./space-catalog-cache";
import type { CanvasRunRef } from "./space-runner";
import type { CanvasGroupRuntimeSummary } from "./space-group-runtime";
import type {
  CanvasConnectedMediaReference,
  CanvasMediaUsageAssignments,
} from "./space-media-references";
import type { NodeFeedbackRecord } from "./space-feedback";
import type {
  CanvasNodeResizeHandler,
  CanvasResultViewChangeHandler,
} from "./space-resizer";
import type { StoryboardEditorFocus, StoryboardMaterial, StoryboardVoiceMode } from "./space-storyboard";
import type { PowerParamOption } from "./types";
import type {
  CanvasComposerDraft,
  CanvasContentPreview,
  ComposerAssetItem,
  ProjectAsset,
  SpaceBootstrap,
  SpaceCanvasNode,
} from "./types";

export type RunningNodeState = {
  nodeId: string;
  title: string;
  startedAt: number;
  finishedAt?: number;
  estimatedDurationMs?: number;
  progress: number;
  status: "running" | "waiting" | "success" | "error";
  streamText?: string;
  streamOutput?: Record<string, unknown>;
  streamStarted?: boolean;
  generatedCount?: number;
  targetCount?: number;
  statusText?: string;
  executionPhase?: string;
  queuePosition?: number;
  reconnecting?: boolean;
  agent?: CanvasAgentRuntimeState;
};

export type RunningNodeMap = Record<string, RunningNodeState>;
export type RunningNodeSetter = Dispatch<SetStateAction<RunningNodeMap>>;

export function omitRunningNode(
  nodes: RunningNodeMap,
  nodeId: string,
): RunningNodeMap {
  if (!Object.prototype.hasOwnProperty.call(nodes, nodeId)) {
    return nodes;
  }
  const next = { ...nodes };
  delete next[nodeId];
  return next;
}

export function isActiveRunningNode(node?: RunningNodeState | null) {
  return node?.status === "running" || node?.status === "waiting";
}

// 新运行清空上一轮状态；重连同一轮时保留进度。
export function canvasGenerationRunStart(
  previous?: RunningNodeState,
): Partial<RunningNodeState> {
  if (isActiveRunningNode(previous)) return {};
  return {
    statusText: undefined,
    executionPhase: undefined,
    queuePosition: undefined,
    reconnecting: undefined,
    generatedCount: undefined,
    targetCount: undefined,
  };
}

export type NodeResultSetter = (
  nodeId: string,
  patch: Partial<SpaceCanvasNode>,
) => void;

export type NodeDraftUpdateOptions = {
  save?: "immediate";
};

export type NodeDraftSetter = (
  nodeId: string,
  draft: CanvasComposerDraft,
  options?: NodeDraftUpdateOptions,
) => void;

export type NodeStartRunner = (node: SpaceCanvasNode) => Promise<void>;
export type StoryboardFrameRunner = (sourceNodeId: string) => Promise<void>;

export type BackendNodeRunOptions = {
  storyboardAction?: "screenplay";
  agentInput?: ReferenceInput;
  targetNodeIds?: string[];
};

export type BackendNodeRunner = (
  node: SpaceCanvasNode,
  options?: BackendNodeRunOptions,
) => Promise<void>;

export type CanvasRunnableNode = SpaceCanvasNode & {
  inputContext?: NodeInputContext | null;
};

export type FunctionNodeRunner = (node: CanvasRunnableNode) => Promise<boolean>;

export type ConfirmRequest = {
  title: string;
  description: string;
  confirmText?: string;
  tone?: "danger" | "primary";
  onConfirm: () => void | Promise<void>;
};

export type ConfirmRequester = (request: ConfirmRequest) => void;

export type GeneratedNodePreview = CanvasContentPreview;

export type NodeInputContext = {
  text: string;
  sources: Array<{
    nodeId: string;
    title: string;
    type: SpaceCanvasNode["type"];
    kind: string;
    output: unknown;
    preview: GeneratedNodePreview;
    resultRef?: SpaceCanvasNode["resultRef"];
  }>;
};

export type StoryboardWorkspaceResultData = {
  nodeId: string;
  status: "pending" | "running" | "waiting" | "complete" | "error";
  node: WorkspaceNodeData;
  onOpen: () => void;
};

export type StoryboardWorkspaceGroupData = {
  speechGroup?: boolean;
  id: string;
  title: string;
  materialType?: "character" | "scene" | "prop";
  memberCount: number;
  runnableCount: number;
  completedCount: number;
  failedCount: number;
  status: "idle" | "running" | "waiting" | "error";
  runBlockedReason: string;
  stopping: boolean;
  results: StoryboardWorkspaceResultData[];
  onRun?: () => void;
  onStop?: () => void;
};

export type StoryboardWorkspaceData = {
  frameId: string;
  sourceNodeId: string;
  groupCount: number;
  workNodeCount: number;
  completedCount: number;
  running: boolean;
  stopping: boolean;
  executionStatus: string;
  currentNodeTitle: string;
  runBlockedReason: string;
  groups: StoryboardWorkspaceGroupData[];
  settingSource?: { title: string; onOpen: () => void };
  onReferenceResult?: (nodeId: string, screen: { x: number; y: number }) => void;
  renderNode: (node: WorkspaceNodeData, selected: boolean) => ReactNode;
  onRun: () => void;
  onStop?: () => void;
};

type WorkspaceNodeActions = {
  onReplaceSettingImage: (nodeId: string) => void;
  onSettingMaterials: (nodeId: string, materials: StoryboardMaterial[]) => Promise<void>;
  onSettingVoiceMode: (nodeId: string, voiceMode: StoryboardVoiceMode) => Promise<void>;
  onLoadVoiceOptions: () => Promise<PowerParamOption[]>;
  onNodeResult: NodeResultSetter;
  onNodeDraftChange: NodeDraftSetter;
  onAssetCreated: (asset: ProjectAsset) => void;
  onRunFunctionNode: FunctionNodeRunner;
  onOpenStoryboardGridImport: (nodeId: string, frameIndex?: number) => void;
  onClearFeedbackRecords: (nodeIds: string[]) => void;
  onOpenFeedbackRecord: (
    node: SpaceCanvasNode,
    record: NodeFeedbackRecord,
  ) => void;
  onShowNodeDetail: (
    node: SpaceCanvasNode,
    focus?: StoryboardEditorFocus,
    storyboardSectionId?: string,
  ) => void;
  onConfirmStoryboard: (nodeId: string) => void;
  onStoryboardScriptSaved: (canvasId: number, nodeId: string, asset: ProjectAsset) => void;
  requestConfirm: ConfirmRequester;
  onRunBackendNode: BackendNodeRunner;
  onConnectedMediaUsagesChange: (
    assignments: CanvasMediaUsageAssignments,
  ) => void;
  onConnectedMediaEdgeRemove: (edgeId: string) => void;
  onTextParamConnectionRemove: (
    sourceNodeId: string,
    targetNodeId: string,
  ) => void;
  onNodeResizeStart: (nodeId: string) => void;
  onNodeResizeEnd: CanvasNodeResizeHandler;
  onResultViewResizeEnd: CanvasResultViewChangeHandler;
};

export type StoryboardShotFrameControl = {
  nodeId: string;
  title: string;
  imageUrl: string;
  running: boolean;
  onRegenerate: () => void;
  onReplace: () => void;
};

export type WorkspaceNodeData = SpaceCanvasNode &
  WorkspaceNodeActions & {
    sourceNode: SpaceCanvasNode;
    projectId: number;
    canvasId: number;
    teamId: number;
    space: SpaceBootstrap | null;
    catalogCache: SpaceCatalogCache;
    runningNode: RunningNodeState | null;
    canvasRun?: CanvasRunRef;
    canvasRunStopping: boolean;
    onStopNodeCanvasRun: (nodeId: string) => void;
    onCreateStorySetting: (nodeId: string) => Promise<void>;
    onCreateStoryboards: (nodeId: string, unitIds?: string[]) => Promise<void>;
    settingUpdateReason: string;
    groupMembers: SpaceCanvasNode[];
    groupRuntime: CanvasGroupRuntimeSummary | null;
    canvasReferenceItems: ComposerAssetItem[];
    connectedMediaReferences: CanvasConnectedMediaReference[];
    interactive: boolean;
    structureLocked: boolean;
    storyboardSourceNode: SpaceCanvasNode | null;
    storyboardWorkspace?: StoryboardWorkspaceData;
    storyboardFrameControls?: StoryboardShotFrameControl[];
    runBlockedReason: string;
    showNodeSettings: boolean;
    embedded?: boolean;
    inputContext: NodeInputContext | null;
  };
