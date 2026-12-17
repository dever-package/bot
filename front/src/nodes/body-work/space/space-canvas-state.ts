import type {
  CanvasReferenceContent,
  CanvasFunctionOption,
  CanvasResultViewState,
  PowerOption,
  ProjectAsset,
  SpaceCanvasNode,
  SpaceCanvasState,
  SpaceCanvasViewport,
  TeamFlow,
  TeamRole,
} from "./types";
import { normalizeStoryboardReferences } from "./space-storyboard-reference";
import { isStoryboardWorkTypeKey } from "./space-storyboard-work-type";
import {
  finiteNumberOrUndefined as finiteNumber,
  isPlainRecord as isRecord,
} from "../shared/structured-json";
import { normalizeStoryboardGridLayout } from "../shared/storyboard-grid-layout";
import { normalizeVideoComposition } from "./space-video-compose";
import { isCanvasRunCanceledError } from "./space-runner";
import { persistedCanvasParamBindings } from "./space-param-binding";
import {
  normalizeStoryboardFrameMediaItems,
  normalizeStoryboardImageSequenceFrames,
  normalizeStoryboardFramePlanVersion,
  parseStoryboardShotImageMode,
  parseStoryboardFrameRole,
  type StoryboardFrameMediaItem,
  type StoryboardFrameRole,
} from "./space-storyboard-frame-plan";
import {
  normalizeStoryboardRequiredDurationValues,
  parseStoryboardMinShotDuration,
} from "./space-storyboard-duration";

export type PersistedCanvasState = {
  asset_cate_id: number;
  next_node_no: number;
  nodes: PersistedCanvasNode[];
  edges: PersistedCanvasEdge[];
  viewport: SpaceCanvasViewport;
};

type PersistedCanvasEdge = {
  id: string;
  from: string;
  to: string;
  logical_from?: string;
  logical_to?: string;
  purpose?: "media" | "structure" | "dependency";
  execution_mode?: "manual";
  media_usage?: string;
};

type PersistedCanvasNode = {
  id: string;
  node_no?: number;
  type: SpaceCanvasNode["type"];
  title: string;
  title_mode?: "auto" | "manual";
  subtitle: string;
  description: string;
  x: number;
  y: number;
  width: number;
  height: number;
  size_mode?: SpaceCanvasNode["sizeMode"];
  group_id?: string;
  group?: {
    origin?: string;
    source_node_id?: string;
    sync_key?: string;
    layout_key?: string;
    visual_mode?: string;
    style_prompt?: string;
    aspect_ratio?: string;
  };
  storyboard_item?: {
    source_node_id: string;
    item_type: string;
    item_id: string;
    generated_prompt?: string;
    generated_inputs?: {
      reference_content?: CanvasReferenceContent;
      visual_context?: string;
      voice?: string;
    };
    dependency_node_ids?: string[];
    reference_node_ids?: string[];
    external_reference_asset_ids?: number[];
    shot_id?: string;
    shot_image_mode?: string;
    frame_role?: StoryboardFrameRole;
    frame_media_items?: Array<{
      frame_role: StoryboardFrameMediaItem["frameRole"];
      media_index: number;
    }>;
    image_sequence_frames?: Array<{
      title: string;
      description: string;
      prompt: string;
    }>;
    speech_id?: string;
    speech_ids?: string[];
    speech_line_id?: string;
    speech_node_id?: string;
    master_lines?: Array<{
      line_id: string;
      shot_id: string;
      text: string;
      start_time?: number;
      speaker_mode?: string;
    }>;
    character_id?: string;
    speech_kind?: string;
    speaker_mode?: string;
    start_time?: number;
    shot_duration?: number;
    required_duration_values?: number[];
    continuity_anchor?: string;
    shared_start_shot_id?: string;
    camera_anchor_shot_id?: string;
    optional?: boolean;
  };
  storyboard_materialized_signature?: string;
  storyboard_frame_plan_version?: number;
  asset_cate_id?: number;
  kind?: string;
  output_type?: string;
  cardinality?: string;
  count?: number;
  flow?: Pick<TeamFlow, "id" | "key" | "name" | "goal">;
  role?: Pick<TeamRole, "id" | "name" | "role_type" | "agent_id">;
  asset?: Pick<
    ProjectAsset,
    "id" | "name" | "kind" | "role" | "asset_cate_id" | "version_id"
  >;
  power?: Pick<
    PowerOption,
    "id" | "key" | "name" | "kind" | "icon" | "output"
  > & { output_type?: string };
  function_option?: Pick<CanvasFunctionOption, "key" | "label" | "description">;
  composer_draft?: Record<string, unknown>;
  result_ref?: Record<string, unknown>;
  run_timing?: { started_at: number; finished_at?: number };
  result_output?: unknown;
  result_view?: PersistedCanvasResultView;
  run_error?: string;
  local?: boolean;
};

type PersistedCanvasResultView = {
  width: number;
  height: number;
  offset_x?: number;
  offset_y?: number;
};

export function persistedCanvasState(
  canvas: SpaceCanvasState,
): PersistedCanvasState {
  return {
    asset_cate_id: Number(canvas.assetCateId || 0),
    next_node_no: Math.max(1, Number(canvas.nextNodeNo || 1)),
    nodes: canvas.nodes.map(persistedCanvasNode),
    edges: canvas.edges.map((edge) => ({
      id: edge.id,
      from: edge.from,
      to: edge.to,
      ...(edge.logicalFrom ? { logical_from: edge.logicalFrom } : {}),
      ...(edge.logicalTo ? { logical_to: edge.logicalTo } : {}),
      ...(edge.purpose ? { purpose: edge.purpose } : {}),
      ...(edge.executionMode === "manual"
        ? { execution_mode: "manual" as const }
        : {}),
      ...(edge.mediaUsage ? { media_usage: edge.mediaUsage } : {}),
    })),
    viewport: {
      ...(canvas.viewport.x == null ? {} : { x: canvas.viewport.x }),
      ...(canvas.viewport.y == null ? {} : { y: canvas.viewport.y }),
      ...(canvas.viewport.zoom == null ? {} : { zoom: canvas.viewport.zoom }),
    },
  };
}

function persistedCanvasNode(node: SpaceCanvasNode): PersistedCanvasNode {
  const result: PersistedCanvasNode = {
    id: node.id,
    type: node.type,
    title: node.title,
    subtitle: node.subtitle,
    description: node.description,
    x: node.x,
    y: node.y,
    width: node.width,
    height: node.height,
  };
  assignNumber(result, "node_no", node.nodeNo);
  if (node.titleMode) {
    result.title_mode = node.titleMode;
  }
  if (node.sizeMode) {
    result.size_mode = node.sizeMode;
  }
  assignText(result, "group_id", node.groupId);
  if (node.group) {
    const group: NonNullable<PersistedCanvasNode["group"]> = {};
    assignText(group, "origin", node.group.origin);
    assignText(group, "source_node_id", node.group.sourceNodeId);
    assignText(group, "sync_key", node.group.syncKey);
    assignText(group, "layout_key", node.group.layoutKey);
    assignText(group, "visual_mode", node.group.visualMode);
    assignText(group, "style_prompt", node.group.stylePrompt);
    assignText(group, "aspect_ratio", node.group.aspectRatio);
    if (Object.keys(group).length > 0) {
      result.group = group;
    }
  }
  if (node.storyboardItem) {
    const item = node.storyboardItem;
    const shotImageMode = parseStoryboardShotImageMode(item.shotImageMode);
    const frameRole = parseStoryboardFrameRole(item.frameRole);
    const frameMediaItems = normalizeStoryboardFrameMediaItems(
      item.frameMediaItems,
    );
    const imageSequenceFrames = normalizeStoryboardImageSequenceFrames(
      item.imageSequenceFrames,
    );
    const requiredDurationValues = normalizeStoryboardRequiredDurationValues(
      item.requiredDurationValues,
    );
    result.storyboard_item = {
      source_node_id: item.sourceNodeId,
      item_type: item.itemType,
      item_id: item.itemId,
      ...(item.generatedPrompt
        ? { generated_prompt: item.generatedPrompt }
        : {}),
      ...(item.generatedInputs
        ? {
            generated_inputs: {
              reference_content: item.generatedInputs.referenceContent,
              visual_context: item.generatedInputs.visualContext,
              voice: item.generatedInputs.voice,
            },
          }
        : {}),
      dependency_node_ids: item.dependencyNodeIds || [],
      reference_node_ids: item.referenceNodeIds || [],
      external_reference_asset_ids: item.externalReferenceAssetIds || [],
      ...(item.shotId ? { shot_id: item.shotId } : {}),
      ...(shotImageMode ? { shot_image_mode: shotImageMode } : {}),
      ...(frameRole ? { frame_role: frameRole } : {}),
      ...(frameMediaItems.length
        ? {
            frame_media_items: frameMediaItems.map((frame) => ({
              frame_role: frame.frameRole,
              media_index: frame.mediaIndex,
            })),
          }
        : {}),
      ...(imageSequenceFrames.length
        ? { image_sequence_frames: imageSequenceFrames }
        : {}),
      ...(item.speechId ? { speech_id: item.speechId } : {}),
      ...(item.speechIds?.length ? { speech_ids: item.speechIds } : {}),
      ...(item.speechLineId ? { speech_line_id: item.speechLineId } : {}),
      ...(item.speechNodeId ? { speech_node_id: item.speechNodeId } : {}),
      ...(item.masterLines?.length
        ? {
            master_lines: item.masterLines.map((line) => ({
              line_id: line.lineId,
              shot_id: line.shotId,
              text: line.text,
              ...(Number.isFinite(line.startTime)
                ? { start_time: line.startTime }
                : {}),
              ...(line.speakerMode ? { speaker_mode: line.speakerMode } : {}),
            })),
          }
        : {}),
      ...(item.characterId ? { character_id: item.characterId } : {}),
      ...(item.speechKind ? { speech_kind: item.speechKind } : {}),
      ...(item.speakerMode ? { speaker_mode: item.speakerMode } : {}),
      ...(Number.isFinite(item.startTime)
        ? { start_time: item.startTime }
        : {}),
      ...(Number.isFinite(item.shotDuration)
        ? { shot_duration: item.shotDuration }
        : {}),
      ...(requiredDurationValues.length > 0
        ? { required_duration_values: requiredDurationValues }
        : {}),
      ...(item.sharedEndShotId ? { shared_end_shot_id: item.sharedEndShotId } : {}),
      ...(item.sharedStartShotId ? { shared_start_shot_id: item.sharedStartShotId } : {}),
      ...(item.cameraAnchorShotId ? { camera_anchor_shot_id: item.cameraAnchorShotId } : {}),
      ...(item.continuityAnchor
        ? { continuity_anchor: item.continuityAnchor }
        : {}),
      ...(item.optional ? { optional: true } : {}),
    };
  }
  assignText(
    result,
    "storyboard_materialized_signature",
    node.storyboardMaterializedSignature,
  );
  assignNumber(
    result,
    "storyboard_frame_plan_version",
    normalizeStoryboardFramePlanVersion(node.storyboardFramePlanVersion),
  );
  assignNumber(result, "asset_cate_id", node.assetCateId);
  assignText(result, "kind", node.kind);
  assignText(result, "output_type", node.outputType);
  assignText(result, "cardinality", node.cardinality);
  assignNumber(result, "count", node.count);
  if (node.flow) {
    result.flow = {
      id: node.flow.id,
      key: node.flow.key,
      name: node.flow.name,
      goal: node.flow.goal,
    };
  }
  if (node.role) {
    result.role = {
      id: node.role.id,
      name: node.role.name,
      role_type: node.role.role_type,
      agent_id: node.role.agent_id,
    };
  }
  if (node.asset) {
    result.asset = {
      id: node.asset.id,
      name: node.asset.name,
      kind: node.asset.kind,
      role: node.asset.role,
      asset_cate_id: node.asset.asset_cate_id,
      version_id: node.asset.version_id,
    };
  }
  if (node.power) {
    result.power = {
      id: node.power.id,
      key: node.power.key,
      name: node.power.name,
      kind: node.power.kind,
      icon: node.power.icon,
      output_type: node.power.outputType,
      output: persistedOutputType(node.power.output),
    };
  }
  if (node.functionOption) {
    result.function_option = {
      key: node.functionOption.key,
      label: node.functionOption.label,
      description: node.functionOption.description,
    };
  }
  const composerDraft = persistedComposerDraft(node.composerDraft);
  if (composerDraft) {
    result.composer_draft = composerDraft;
  }
  const resultRef = persistedResultRef(node.resultRef);
  if (resultRef) {
    result.result_ref = resultRef;
  }
  if (node.runTiming?.startedAt && node.runTiming.finishedAt) {
    result.run_timing = {
      started_at: node.runTiming.startedAt,
      finished_at: node.runTiming.finishedAt,
    };
  }
  const hasStableResultAsset = Boolean(
    Number(resultRef?.asset_id || 0) > 0 &&
    Number(resultRef?.version_id || 0) > 0,
  );
  if (
    !hasStableResultAsset &&
    node.resultOutput != null &&
    isJSONValue(node.resultOutput)
  ) {
    result.result_output = node.resultOutput;
  }
  const resultView = persistedResultView(node.resultView);
  if (resultView) {
    result.result_view = resultView;
  }
  if (!isCanvasRunCanceledError(node.runError)) {
    assignText(result, "run_error", node.runError);
  }
  if (node.local != null) {
    result.local = node.local;
  }
  return result;
}

function persistedResultView(
  value: CanvasResultViewState | undefined,
): PersistedCanvasResultView | undefined {
  if (!value) {
    return undefined;
  }
  const width = finiteNumber(value.width);
  const height = finiteNumber(value.height);
  if (width == null || height == null || width <= 0 || height <= 0) {
    return undefined;
  }
  const result: PersistedCanvasResultView = { width, height };
  const offsetX = finiteNumber(value.offsetX);
  const offsetY = finiteNumber(value.offsetY);
  if (offsetX != null) {
    result.offset_x = offsetX;
  }
  if (offsetY != null) {
    result.offset_y = offsetY;
  }
  return result;
}

function persistedComposerDraft(value: unknown) {
  if (!isRecord(value)) {
    return null;
  }
  const result: Record<string, unknown> = {};
  assignText(result, "prompt", value.prompt);
  assignText(result, "storyboard_prompt_override", value.storyboardPromptOverride);
  const promptContent = normalizeReferenceContent(value.promptContent);
  if (promptContent && isJSONValue(promptContent)) {
    result.prompt_content = promptContent;
  }
  assignNumber(result, "selected_target_id", value.selectedTargetId);
  const paramValues = serializableParamValues(value.paramValues);
  if (paramValues) {
    result.param_values = paramValues;
  }
  const paramBindings = persistedCanvasParamBindings(value.paramBindings);
  if (paramBindings) {
    result.param_bindings = paramBindings;
  }
  const videoComposition = normalizeVideoComposition(value.videoComposition);
  if (videoComposition && isJSONValue(videoComposition)) {
    result.video_composition = videoComposition;
  }
  const storyboardReferences = normalizeStoryboardReferences(
    value.storyboardReferences,
  );
  if (storyboardReferences.length > 0 && isJSONValue(storyboardReferences)) {
    result.storyboard_references = storyboardReferences;
  }
  if (isStoryboardWorkTypeKey(value.storyboardWorkType)) {
    result.storyboard_work_type = value.storyboardWorkType;
  }
  assignText(
    result,
    "storyboard_lyrics_source_node_id",
    value.storyboardLyricsSourceNodeId,
  );
  const minShotDuration = parseStoryboardMinShotDuration(value.minShotDuration);
  if (minShotDuration != null) {
    result.min_shot_duration = minShotDuration;
  }
  const rangeStartMs = finiteNumber(value.storyboardRangeStartMs);
  if (
    rangeStartMs != null &&
    Number.isInteger(rangeStartMs) &&
    rangeStartMs >= 0
  ) {
    result.storyboard_range_start_ms = rangeStartMs;
  }
  const rangeEndMs = finiteNumber(value.storyboardRangeEndMs);
  if (rangeEndMs != null && Number.isInteger(rangeEndMs) && rangeEndMs > 0) {
    result.storyboard_range_end_ms = rangeEndMs;
  }
  if (value.storyboardGridLayout) {
    result.storyboard_grid_layout = normalizeStoryboardGridLayout(
      value.storyboardGridLayout,
    );
  }
  if (
    value.multiImageMode === "per_image" ||
    value.multiImageMode === "shared_reference"
  ) {
    result.multi_image_mode = value.multiImageMode;
  }
  if (value.mediaSelections && Object.keys(value.mediaSelections).length) {
    result.media_selections = value.mediaSelections;
  }
  return Object.keys(result).length ? result : null;
}

function persistedOutputType(output: PowerOption["output"]) {
  if (!output) {
    return undefined;
  }
  return {
    key: output.key,
    name: output.name,
    allowed_kinds: output.allowedKinds,
    view_mode: output.viewMode,
    default_width: output.defaultWidth,
    default_height: output.defaultHeight,
    structured: output.structured,
    sort: output.sort,
  };
}

function normalizeReferenceContent(value: unknown) {
  if (
    !isRecord(value) ||
    Number(value.version || 0) !== 1 ||
    !Array.isArray(value.parts)
  ) {
    return undefined;
  }
  return value as CanvasReferenceContent;
}

function serializableParamValues(value: unknown) {
  if (!isRecord(value)) {
    return null;
  }
  const result: Record<string, unknown> = {};
  for (const [key, current] of Object.entries(value)) {
    if (isTransientParamValue(current)) {
      continue;
    }
    if (isJSONValue(current)) {
      result[key] = current;
    }
  }
  return Object.keys(result).length ? result : null;
}

function isTransientParamValue(value: unknown) {
  if (!isRecord(value)) {
    return false;
  }
  return Boolean(
    value.file ||
    value.blob ||
    value.preview ||
    value.progress != null ||
    value.uploading != null,
  );
}

function persistedResultRef(value: unknown) {
  if (!isRecord(value)) {
    return null;
  }
  const result: Record<string, unknown> = {};
  for (const key of [
    "run_id",
    "request_id",
    "flow_run_id",
    "node_run_id",
    "asset_id",
    "version_id",
    "release_id",
    "role",
    "status",
    "updated_at",
  ]) {
    const current = value[key];
    if (current != null && isJSONValue(current)) {
      result[key] = current;
    }
  }
  return Object.keys(result).length ? result : null;
}

function assignText(
  target: Record<string, unknown>,
  key: string,
  value: unknown,
) {
  if (typeof value === "string" && value.trim()) {
    target[key] = value;
  }
}

function assignNumber(
  target: Record<string, unknown>,
  key: string,
  value: unknown,
) {
  const number = Number(value || 0);
  if (number > 0) {
    target[key] = number;
  }
}

function isJSONValue(value: unknown): boolean {
  if (value == null) {
    return true;
  }
  if (["string", "number", "boolean"].includes(typeof value)) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.every(isJSONValue);
  }
  if (isRecord(value)) {
    return Object.values(value).every(isJSONValue);
  }
  return false;
}
