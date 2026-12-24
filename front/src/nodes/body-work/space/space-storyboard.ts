import { STORYBOARD_MATERIAL_LABELS, type SpeechSettings, type StoryboardMaterial, type StoryboardMaterialType } from "./space-storyboard-material";
import type { ChapterScreenplay } from "./space-screenplay";
import { plainMarkdownTextFromRichOutput } from "../shared/content-output";
import {
  embeddedJSONValues,
  finiteNumberOrUndefined as finiteNumber,
  isPlainRecord as isRecord,
  trimmedString as stringValue,
} from "../shared/structured-json";
import { normalizeStoryboardReferences } from "./space-storyboard-reference";
import { isStoryboardWorkTypeKey } from "./space-storyboard-work-type";
import {
  STORYBOARD_DEFAULT_MIN_SHOT_DURATION,
  resolveStoryboardMinShotDuration,
} from "./space-storyboard-duration";
import {
  DEFAULT_STORYBOARD_SHOT_IMAGE_MODE,
  normalizeStoryboardVideoFrameMode,
  type StoryboardShotImageMode,
} from "./space-storyboard-frame-plan";
import type {
  CanvasReferenceContent,
  CanvasStoryboardReference,
  StoryboardWorkType,
} from "./types";

import {normalizeTransitionType,type VideoComposeTransitionType,type Packaging,type ColorGrade,type SfxCue} from "./space-video-compose";
export const STORYBOARD_VERSION = 9;
export const MIN_STORYBOARD_SHOT_DURATION = 2;
export const MAX_STORYBOARD_SHOTS = 50;

const GENERIC_STORYBOARD_TITLES = new Set([
  "未命名",
  "未命名分镜",
  "分镜",
  "分镜脚本",
  "暂无内容简介",
  "围绕当前主题展开并完成一个连贯事件",
]);

export const STORYBOARD_VISUAL_MODES = ["photoreal", "stylized"] as const;

export type StoryboardVisualMode = (typeof STORYBOARD_VISUAL_MODES)[number];

export const STORYBOARD_VISUAL_MODE_LABELS: Record<
  StoryboardVisualMode,
  string
> = {
  photoreal: "写实影像",
  stylized: "非写实影像",
};

export const STORYBOARD_ASPECT_RATIOS = [
  "16:9",
  "9:16",
  "1:1",
  "4:3",
  "3:4",
  "21:9",
] as const;

export type StoryboardAspectRatio = (typeof STORYBOARD_ASPECT_RATIOS)[number];

export const DEFAULT_STORYBOARD_ASPECT_RATIO: StoryboardAspectRatio = "16:9";

export { STORYBOARD_MATERIAL_LABELS } from "./space-storyboard-material";
export type { StoryboardMaterial, StoryboardMaterialType } from "./space-storyboard-material";

export type StoryboardMaterialUsage = {
  shotIds: string[];
  speechIds: string[];
};

export type StoryboardEditorFocus = {
  section?: "materials" | "shots";
  materialType?: StoryboardMaterialType;
  materialId?: string;
  addMaterial?: boolean;
  shotId?: string;
};

export type StoryboardWorkflowStatus = "draft" | "confirmed";

export type StoryboardWorkflow = {
  status: StoryboardWorkflowStatus;
  confirmed_at: string;
};

export const STORYBOARD_OUTPUT_TARGETS = [
  "shot_images",
  "final_video",
  "shot_videos",
  "storyboard_only",
] as const;

export type StoryboardOutputTarget = (typeof STORYBOARD_OUTPUT_TARGETS)[number];

export type StoryboardProductionMode = "auto" | "off";
export const STORYBOARD_VOICE_MODES = [
  "dialogue",
  "narration",
  "native",
  "off",
] as const;
export type StoryboardVoiceMode = (typeof STORYBOARD_VOICE_MODES)[number];
export const STORYBOARD_VOICE_MODE_LABELS: Record<StoryboardVoiceMode, string> = {
  dialogue: "角色对白配音",
  narration: "全片旁白配音",
  native: "视频原声",
  off: "无配音",
};

export function isStoryboardVoiceMode(value: unknown): value is StoryboardVoiceMode {
  return (
    value === "dialogue" ||
    value === "narration" ||
    value === "native" ||
    value === "off"
  );
}

export function storyboardVoiceModeUsesExternalTTS(mode: unknown) {
  return mode === "dialogue" || mode === "narration";
}

export function storyboardUsesAudioFirst(workType?: StoryboardWorkType) {
  return (
    workType === "reading" ||
    workType === "short_video" ||
    workType === "promo" ||
    workType === "mashup" ||
    workType === "mv"
  );
}

export function defaultStoryboardVoiceModeForWorkType(
  workType?: StoryboardWorkType,
): StoryboardVoiceMode {
  if (workType === "mv") return "off";
  if (storyboardUsesAudioFirst(workType)) return "narration";
  return "native";
}

export type StoryboardProductionPlan = {
  output_target: StoryboardOutputTarget;
  voice_mode: StoryboardVoiceMode;
  subtitle_mode: StoryboardProductionMode;
  shot_visual_strategy: "auto";
};

export const DEFAULT_STORYBOARD_PRODUCTION_PLAN: StoryboardProductionPlan = {
  output_target: "final_video",
  voice_mode: defaultStoryboardVoiceModeForWorkType("short"),
  subtitle_mode: "off",
  shot_visual_strategy: "auto",
};

export type StoryboardStoryline = {
  setup: string;
  development: string;
  payoff: string;
};

export type StoryboardSpeechKind = "dialogue" | "narration";

export type StoryboardSpeakerMode = "visible" | "offscreen";

export type StoryboardSpeech = Record<string, unknown> & {
  id: string;
  kind: StoryboardSpeechKind;
  speech_settings?: SpeechSettings;
  text: string;
  start_time: number;
  end_time?: number;
  character_id?: string;
  speaker_mode?: StoryboardSpeakerMode;
  offscreen_speaker?: string;
  subtitle_enabled: boolean;
  subtitle_text: string;
};

export type StoryboardCaptionType = "caption" | "title" | "highlight";

export type StoryboardCaption = Record<string, unknown> & {
  id: string;
  type: StoryboardCaptionType;
  text: string;
  start_time: number;
  end_time: number;
};

export type StoryboardSubtitleTrack = {
  id: string;
  text: string;
  start_time: number;
  end_time?: number;
  speech_id?: string;
  source: "speech" | "caption";
};

export type StoryboardReferenceField =
  | "description"
  | "spatial_layout"
  | "start_framing"
  | "end_framing"
  | "camera_instruction"
  | "video_prompt";

export type StoryboardContinuityState = {
  entry: string;
  exit: string;
  facts?: unknown[];
  time_jump?: string;
};

type StoryboardHandoff = {
  outgoing: string;
  outgoing_motion?: string;
  camera_through?: string;
  incoming: string;
  sound_cue: string;
  sound_lead_ms: number;
  reaction_cut?: boolean;
  match_action?: boolean;
  camera_path?: string;
};

function normalizeStoryboardHandoff(
  value: unknown,
  hasPrevious: boolean,
  canMatchAction: boolean,
  continues: boolean,
): StoryboardHandoff | undefined {
  if (!isRecord(value)) return undefined;
  const outgoing = stringValue(value.outgoing);
  const outgoing_motion = stringValue(value.outgoing_motion);
  const cameraThrough = stringValue(value.camera_through);
  const incoming = hasPrevious ? stringValue(value.incoming) : "";
  const sound_cue = stringValue(value.sound_cue);
  const matchAction = canMatchAction && value.match_action === true;
  const camera_path = continues ? stringValue(value.camera_path) : "";
  const lead = Math.round(numberValue(value.sound_lead_ms) ?? 0);
  const reactionCut = canMatchAction && !continues && !matchAction && lead === 0 && value.reaction_cut === true;
  if (!reactionCut && !outgoing && !outgoing_motion && !cameraThrough && !incoming && !sound_cue && !matchAction && !camera_path) return undefined;
  return {
    outgoing,
    ...(outgoing_motion ? { outgoing_motion } : {}),
    ...(cameraThrough ? { camera_through: cameraThrough } : {}),
    incoming,
    sound_cue,
    sound_lead_ms: !reactionCut && hasPrevious && sound_cue && lead >= 100 ? Math.min(900, lead) : 0,
    ...(reactionCut ? { reaction_cut: true } : {}),
    ...(matchAction ? { match_action: true } : {}),
    ...(camera_path ? { camera_path } : {}),
  };
}

export type StoryboardPromptPart = "start" | "end" | "video";

export type StoryboardShot = Record<string, unknown> & {
  id: string;
  order: number;
  duration: number;
  capture_duration?: number;
  beat: string;
  transition: string;
  handoff?: StoryboardHandoff;
  transition_type: VideoComposeTransitionType;
  transition_duration_ms: number;
  edit?: {color_grade?:ColorGrade;flash_in?:boolean;transition_type?:VideoComposeTransitionType;transition_duration_ms?:number;ambience_gain?:number};
  internal_cut?: "transform" | "beat_cut";
  keyframe_mode?:"ai_image"|"ref_image"|"continue_last_frame";
  first_frame?:string;
  reference_image?:string;
  start_sec?:number;
  end_sec?:number;
  duration_sec?:number;
  description: string;
  spatial_layout: string;
  image_prompt?: string;
  start_framing?: string;
  end_framing?: string;
  camera_setup_id?: string;
  camera_instruction: string;
  video_prompt: string;
  prompt_overrides?: Partial<Record<StoryboardPromptPart, string>>;
  frame_plan?: {connection: "new"|"continue"|"cut"; previous_id:string; camera_anchor_shot_id?:string; start_material_ids:string[]; mode:string};
  opening_hidden_props?:string[];
  entering_material_ids?: string[];
  material_ids: string[];
  reference_keys: string[];
  shot_image_mode: StoryboardShotImageMode;
  shared_end_shot_id?: string;
  match_previous: boolean;
  continue_previous: boolean;
  continuity_anchor: string;
  continuity_state: StoryboardContinuityState;
  lyric_line_indexes?: number[];
  speech: StoryboardSpeech[];
  captions: StoryboardCaption[];
  reference_contents?: Partial<
    Record<StoryboardReferenceField, CanvasReferenceContent>
  >;
};

export function storyboardAutomaticShotPrompt(shot: StoryboardShot, part: StoryboardPromptPart) {
  return (part === "video" ? shot.video_prompt : part === "start" ? shot.start_framing : shot.end_framing)?.trim() || "";
}

export function storyboardShotPrompt(shot: StoryboardShot, part: StoryboardPromptPart) {
  return shot.prompt_overrides?.[part] || storyboardAutomaticShotPrompt(shot, part);
}

function decodeStoryboardPromptOverrides(value: unknown): StoryboardShot["prompt_overrides"] {
  if (!isRecord(value)) return undefined;
  const start = stringValue(value.start).trim();
  const end = stringValue(value.end).trim();
  const video = stringValue(value.video).trim();
  return start || end || video ? { ...(start && { start }), ...(end && { end }), ...(video && { video }) } : undefined;
}

export function storyboardShotLinksPreviousState(
  shot: Pick<StoryboardShot, "match_previous" | "continue_previous">,
  index: number,
) {
  return index > 0 && shot.continue_previous;
}

export type StoryboardDocument = Record<string, unknown> & {
 drive_mode?:"audio_first"|"shot_first";
 narration_script?:{act:string;text:string;emotion:string;voice:string}[];
 sfx_cues?:SfxCue[];
 packaging?:Packaging;
  screenplay?: ChapterScreenplay;
  chapter_boundary?: {
    connection: "match" | "continue";
    node_id: string;
    asset_id: number;
    version_id: number;
    shot_id: string;
  };
  type: "storyboard";
  version: typeof STORYBOARD_VERSION;
  work_type: StoryboardWorkType;
  workflow: StoryboardWorkflow;
  production_plan: StoryboardProductionPlan;
  title: string;
  summary: string;
  target_duration: number;
  target_shot_count: number;
  min_shot_duration?: number;
  storyboard_range_start_ms?: number;
  storyboard_range_end_ms?: number;
  storyboard_soundtrack_duration_ms?: number;
  timeline_duration_ms?: number;
  lyrics_lrc?: string;
  narrator_voice: string;
  speech_settings?: SpeechSettings;
  storyline: StoryboardStoryline;
  style_prompt: string;
  visual_mode: StoryboardVisualMode;
  aspect_ratio: StoryboardAspectRatio;
  references: CanvasStoryboardReference[];
  materials: StoryboardMaterial[];
  shots: StoryboardShot[];
};

export type StoryboardShotGeneration = {
  shot: StoryboardShot;
  materials: StoryboardMaterial[];
};

const STORYBOARD_WRAPPER_KEYS = [
  "storyboard",
  "json",
  "output",
  "result",
  "data",
  "content",
  "body",
  "value",
  "text",
  "finalOutput",
  "final_output",
  "rich",
] as const;

export function parseStoryboardOutput(value: unknown) {
  return parseCanvasDocument(value, decodeStoryboard);
}

export function parseStoryboardShotGeneration(
  value: unknown,
  shotIndex: number,
): StoryboardShotGeneration | null {
  if (!isRecord(value) || !Array.isArray(value.materials)) {
    return null;
  }
  const materials = value.materials.map(decodeStoryboardMaterial);
  if (materials.some((material) => !material)) {
    return null;
  }
  const normalizedMaterials = materials as StoryboardMaterial[];
  const materialIDs = new Set(
    normalizedMaterials.map((material) => material.id),
  );
  if (materialIDs.size !== normalizedMaterials.length) {
    return null;
  }
  const shot = decodeStoryboardShot(value.shot, shotIndex, materialIDs);
  return shot ? { shot, materials: normalizedMaterials } : null;
}

export function storyboardTotalDuration(storyboard: StoryboardDocument) {
  if (storyboard.timeline_duration_ms && storyboard.timeline_duration_ms > 0) {
    return Math.round(storyboard.timeline_duration_ms) / 1000;
  }
  return storyboardShotsTotalDuration(storyboard.shots);
}

export function storyboardShotsTotalDuration(shots: readonly StoryboardShot[]) {
  return shots.reduce(
    (total, shot) => total + Math.max(0, Number(shot.duration) || 0),
    0,
  );
}

export function isStoryboardShotDurationValid(value: number) {
  return Number.isInteger(value) && value >= MIN_STORYBOARD_SHOT_DURATION;
}

export function storyboardShotMaterials(
  storyboard: StoryboardDocument,
  shot: StoryboardShot,
) {
  const materials = new Map(
    storyboard.materials.map((material) => [material.id, material]),
  );
  return shot.material_ids
    .map((id) => materials.get(id))
    .filter((material): material is StoryboardMaterial => Boolean(material));
}

export function createStoryboardShot(index: number): StoryboardShot {
  return {
    id: `shot-${index + 1}`,
    order: index + 1,
    duration: STORYBOARD_DEFAULT_MIN_SHOT_DURATION,
    beat: "",
    transition: "",
    transition_type: "none",
    transition_duration_ms: 0,
    description: "",
    spatial_layout: "",
    start_framing: "",
    end_framing: "",
    camera_instruction: "",
    video_prompt: "",
    material_ids: [],
    reference_keys: [],
    shot_image_mode: DEFAULT_STORYBOARD_SHOT_IMAGE_MODE,
    match_previous: false,
    continue_previous: false,
    continuity_anchor: "",
    continuity_state: { entry: "", exit: "" },
    speech: [],
    captions: [],
  };
}

export function createStoryboardMaterial(
  materials: StoryboardMaterial[],
  type: StoryboardMaterialType,
): StoryboardMaterial {
  const usedIds = new Set(materials.map((material) => material.id));
  let sequence =
    materials.filter((material) => material.type === type).length + 1;
  let id = `${type}-${sequence}`;
  while (usedIds.has(id)) {
    sequence += 1;
    id = `${type}-${sequence}`;
  }
  return {
    id,
    type,
    name: "",
    prompt: "",
    voice: "",
    reference_keys: [],
  };
}

export function storyboardMaterialUsage(
  storyboard: StoryboardDocument,
  materialId: string,
): StoryboardMaterialUsage {
  const shotIds: string[] = [];
  const speechIds: string[] = [];
  for (const shot of storyboard.shots) {
    if (shot.material_ids.includes(materialId)) {
      shotIds.push(shot.id);
    }
    for (const speech of shot.speech) {
      if (speech.character_id === materialId) {
        speechIds.push(speech.id);
      }
    }
  }
  return { shotIds, speechIds };
}

export function moveStoryboardSpeechStart(
  speech: StoryboardSpeech,
  startTime: number,
  shotDuration: number,
): Partial<StoryboardSpeech> {
  const patch: Partial<StoryboardSpeech> = { start_time: startTime };
  if (speech.end_time !== undefined) {
    const endTime = Math.min(shotDuration, startTime + (speech.end_time - speech.start_time));
    patch.end_time = endTime > startTime ? endTime : undefined;
  }
  return patch;
}

export function createStoryboardSpeech(
  shot: StoryboardShot,
  kind: StoryboardSpeechKind = "dialogue",
): StoryboardSpeech {
  const usedIds = new Set(shot.speech.map((speech) => speech.id));
  let sequence = shot.speech.length + 1;
  let id = `${shot.id}-speech-${sequence}`;
  while (usedIds.has(id)) {
    sequence += 1;
    id = `${shot.id}-speech-${sequence}`;
  }
  return {
    id,
    kind,
    text: "",
    start_time: 0,
    subtitle_enabled: false,
    subtitle_text: "",
    ...(kind === "dialogue"
      ? { character_id: "", speaker_mode: "offscreen" as const }
      : {}),
  };
}

/** 旁白铺在整段时间线上，单句可跨越剪辑点。 */
export function storyboardNarrationSpeech(storyboard: StoryboardDocument) {
  let offset = 0;
  const narration: { speech: StoryboardSpeech; startTime: number; shotId: string }[] = [];
  for (const shot of storyboard.shots) {
    for (const speech of [...shot.speech].sort((a, b) => a.start_time - b.start_time)) {
      if (speech.kind === "narration" && speech.text.trim()) {
        narration.push({ speech, startTime: offset + speech.start_time, shotId: shot.id });
      }
    }
    offset += shot.duration;
  }
  return narration;
}

export function createStoryboardCaption(
  shot: StoryboardShot,
): StoryboardCaption {
  const usedIds = new Set(shot.captions.map((caption) => caption.id));
  let sequence = shot.captions.length + 1;
  let id = `${shot.id}-caption-${sequence}`;
  while (usedIds.has(id)) {
    sequence += 1;
    id = `${shot.id}-caption-${sequence}`;
  }
  return {
    id,
    type: "caption",
    text: "",
    start_time: 0,
    end_time: Math.min(shot.duration, 2),
  };
}

export function normalizeStoryboardOrder(
  storyboard: StoryboardDocument,
): StoryboardDocument {
  const workflow = normalizeStoryboardWorkflow(storyboard.workflow);
  const references = normalizeStoryboardReferences(storyboard.references);
  const referenceKeys = new Set(references.map((reference) => reference.key));
  const materialIDs = new Set(
    storyboard.materials.map((material) => material.id),
  );
  const shots = storyboard.shots.map((shot, index) => {
    const linksPrevious = index > 0 && !shot.continuity_state.time_jump?.trim();
    const continuesPrevious = linksPrevious && Boolean(shot.continue_previous);
    const matchesPrevious =
      linksPrevious && !continuesPrevious && Boolean(shot.match_previous);
    return {
      ...shot,
      frame_plan: workflow.status === "confirmed" ? shot.frame_plan : undefined,
      id: shot.id || `shot-${index + 1}`,
      order: index + 1,
      transition: index > 0 ? shot.transition.trim() : "",
      handoff: normalizeStoryboardHandoff(
        shot.handoff,
        index > 0 || Boolean(storyboard.chapter_boundary),
        matchesPrevious,
        continuesPrevious || (index === 0 && storyboard.chapter_boundary?.connection === "continue"),
      ),

      material_ids: uniqueStrings(shot.material_ids).filter((id) =>
        materialIDs.has(id),
      ),
      reference_keys: uniqueStrings(shot.reference_keys).filter((key) =>
        referenceKeys.has(key),
      ),
      shot_image_mode: normalizeStoryboardVideoFrameMode(shot.shot_image_mode),
      shared_end_shot_id: "",
      match_previous: matchesPrevious,
      continue_previous: continuesPrevious,
      continuity_anchor: continuesPrevious ? shot.continuity_anchor.trim() : "",
      continuity_state: normalizeStoryboardContinuityState(
        shot.continuity_state,
      ),
      lyric_line_indexes: normalizeStoryboardLyricLineIndexes(
        shot.lyric_line_indexes,
      ),
    };
  });
  shots.forEach((shot, index) => {
    const continues = storyboardShotLinksPreviousState(shot, index);
    if (index > 0 && (continues || (shot.match_previous && shot.handoff?.match_action))) {
      const prior = shots[index - 1];
      if (!shot.continuity_state.facts) {
        shot.continuity_state.entry = prior.continuity_state.exit || shot.continuity_state.entry;
      }
      if (continues) shot.start_framing = prior.end_framing || shot.start_framing;
    }
  });
  return {
    ...storyboard,
    version: STORYBOARD_VERSION,
    workflow,
    production_plan: normalizeStoryboardProductionPlan(
      storyboard.production_plan,
      storyboard.work_type,
    ),
    target_duration:
      !shots.length && storyboard.screenplay
        ? storyboard.target_duration
        : storyboardShotsTotalDuration(shots),
    target_shot_count: shots.length,
    lyrics_lrc:
      storyboard.work_type === "mv" ? String(storyboard.lyrics_lrc || "") : "",
    narrator_voice: storyboard.narrator_voice.trim(),
    aspect_ratio: normalizeStoryboardAspectRatio(storyboard.aspect_ratio),
    references,
    materials: storyboard.materials.map((material) => ({
      ...material,
      voice: material.type === "character" ? material.voice.trim() : "",
      reference_keys: uniqueStrings(material.reference_keys).filter((key) =>
        referenceKeys.has(key),
      ),
    })),
    shots,
  };
}

function normalizeStoryboardContinuityState(
  value: unknown,
): StoryboardContinuityState {
  const state = isRecord(value) ? value : {};
  return {
    entry: stringValue(state.entry).trim(),
    exit: stringValue(state.exit).trim(),
    ...(Array.isArray(state.facts) ? { facts: state.facts, time_jump: stringValue(state.time_jump) } : {}),
  };
}

export function storyboardShotSceneKey(
  shot: StoryboardShot,
  sceneIDs: ReadonlySet<string>,
): string {
  return shot.material_ids.filter((id) => sceneIDs.has(id)).sort().join("\n");
}

export function reconcileStoryboardContinuity(
  previous: StoryboardDocument,
  next: StoryboardDocument,
): StoryboardDocument {
  const positions = new Map(previous.shots.map((shot, index) => [shot.id, index]));
  const sceneIDs = new Set([...previous.materials, ...next.materials]
    .filter((material) => material.type === "scene").map((material) => material.id));
  const sceneKey = (shot: StoryboardShot) => storyboardShotSceneKey(shot, sceneIDs);
  return {
    ...next,
    shots: next.shots.map((shot, index) => {
      const oldIndex = positions.get(shot.id) ?? -1;
      const old = previous.shots[oldIndex];
      const oldPrior = previous.shots[oldIndex - 1];
      const prior = next.shots[index - 1];
      const moved = oldPrior?.id !== prior?.id;
      let continues = Boolean(prior && shot.continue_previous);
      let matches = Boolean(prior && shot.match_previous);
      const scene = sceneKey(shot);
      const priorScene = prior ? sceneKey(prior) : "";
      const sceneChanged = Boolean(old && scene !== sceneKey(old)) ||
        Boolean(oldPrior && priorScene !== sceneKey(oldPrior));
      const route = shot.handoff?.camera_path;
      const linkedSpace = continues && Boolean(route) && !moved && (!sceneChanged || route !== old?.handoff?.camera_path);
      if (prior) {
        const sameScene = Boolean(scene && scene === priorScene);
        const openingChanged = Boolean(old && (
          shot.start_framing !== old.start_framing || shot.continuity_state.entry !== old.continuity_state.entry));
        const reset = Boolean(shot.continuity_state.time_jump?.trim()) || (!continues && !matches && (
          Boolean(old?.continue_previous || old?.match_previous) ||
          (shot.scene_index != null && prior.scene_index != null && shot.scene_index !== prior.scene_index)
        ));
        if (reset || (!linkedSpace && !sameScene && (scene || priorScene || moved || openingChanged))) {
          continues = false;
          matches = false;
        } else if (moved || sceneChanged || (continues && openingChanged)) {
          // The route may change inside the segment; only the shared opening must align.
          continues = (sameScene || linkedSpace) &&
            Boolean(shot.continuity_state.entry.trim()) &&
            shot.continuity_state.entry.trim() === prior.continuity_state.exit.trim() &&
            (shot.start_framing || "").trim() === (prior.end_framing || "").trim();
          matches = sameScene && !continues;
        }
      }
      let opening: Partial<StoryboardShot> = {};
      if (!continues && (sceneChanged || moved) && old?.continue_previous && oldPrior) {
        // Drop only the opening inherited from the disconnected shot. Keep any
        // opening the editor supplied for the new scene or shot order.
        if (shot.continuity_state.entry === old.continuity_state.entry &&
            old.continuity_state.entry === oldPrior.continuity_state.exit) {
          opening.continuity_state = { ...shot.continuity_state, entry: "" };
        }
        if (shot.start_framing === old.start_framing && old.start_framing === oldPrior.end_framing) {
          const referenceContents = { ...shot.reference_contents };
          delete referenceContents.start_framing;
          opening = { ...opening, start_framing: "", reference_contents: referenceContents };
        }
      }
      const continuesChapter = index === 0 && next.chapter_boundary?.connection === "continue";
      return {
        ...shot,
        ...opening,
        transition: !prior || moved ? "" : shot.transition,
        handoff: moved || (sceneChanged && !linkedSpace) ? undefined : normalizeStoryboardHandoff(
          shot.handoff, Boolean(prior || continuesChapter), !continues && matches,
          continues || continuesChapter,
        ),
        match_previous: !continues && matches,
        continue_previous: continues,
        continuity_anchor: continues ? shot.continuity_anchor : "",
      };
    }),
  };
}

export function isStoryboardConfirmed(storyboard: StoryboardDocument) {
  return storyboard.workflow.status === "confirmed";
}

export function normalizeStoryboardProductionPlan(
  value: unknown,
  workType?: StoryboardWorkType,
): StoryboardProductionPlan {
  const row = isRecord(value) ? value : {};
  const outputTarget = stringValue(row.output_target).toLowerCase();
  const fallbackVoiceMode = defaultStoryboardVoiceModeForWorkType(workType);
  const plan: StoryboardProductionPlan = {
    output_target: STORYBOARD_OUTPUT_TARGETS.includes(
      outputTarget as StoryboardOutputTarget,
    )
      ? (outputTarget as StoryboardOutputTarget)
      : DEFAULT_STORYBOARD_PRODUCTION_PLAN.output_target,
    voice_mode: isStoryboardVoiceMode(row.voice_mode)
      ? row.voice_mode
      : fallbackVoiceMode,
    subtitle_mode: "off",
    shot_visual_strategy: "auto",
  };
  return workType === "mv"
    ? {
        ...plan,
        voice_mode: "off",
        subtitle_mode: "off",
      }
    : plan;
}

export function storyboardConfirmationProductionPlan(
  storyboard: StoryboardDocument,
): StoryboardProductionPlan {
  const plan = normalizeStoryboardProductionPlan(
    storyboard.production_plan,
    storyboard.work_type,
  );
  if (storyboardUsesSoundtrackOnlyAudio(storyboard)) {
    return {
      ...plan,
      output_target: "final_video",
      voice_mode: "off",
      subtitle_mode: "off",
    };
  }
  const hasSpeech = storyboardSpeechCount(storyboard) > 0;

  const voiceMode: StoryboardVoiceMode =
    plan.voice_mode === "native"
      ? "native"
      : hasSpeech && storyboardVoiceModeUsesExternalTTS(plan.voice_mode)
        ? plan.voice_mode
        : "off";
  return {
    ...plan,
    output_target: "final_video",
    voice_mode: voiceMode,
    subtitle_mode: "off",
  };
}

export function storyboardProductionIncludesReferenceImages(
  storyboard: StoryboardDocument,
) {
  return storyboard.production_plan.output_target !== "storyboard_only";
}

export function storyboardProductionIncludesShotVideos(
  storyboard: StoryboardDocument,
) {
  return ["shot_videos", "final_video"].includes(
    storyboard.production_plan.output_target,
  );
}

export function storyboardProductionIncludesComposition(
  storyboard: StoryboardDocument,
) {
  return storyboard.production_plan.output_target === "final_video";
}

export function storyboardUsesSoundtrackOnlyAudio(
  storyboard: StoryboardDocument,
) {
  return storyboard.work_type === "mv";
}

export function storyboardProductionIncludesVoice(
  storyboard: StoryboardDocument,
) {
  return (
    !storyboardUsesSoundtrackOnlyAudio(storyboard) &&
    storyboardProductionIncludesShotVideos(storyboard) &&
    storyboardVoiceModeUsesExternalTTS(storyboard.production_plan.voice_mode) &&
    storyboardSpeechCount(storyboard) > 0
  );
}

export function storyboardProductionUsesNativeAudio(
  storyboard: StoryboardDocument,
) {
  return (
    !storyboardUsesSoundtrackOnlyAudio(storyboard) &&
    storyboardProductionIncludesShotVideos(storyboard) &&
    storyboard.production_plan.voice_mode === "native"
  );
}

export function storyboardProductionPreservesClipAudio(
  storyboard: StoryboardDocument,
) {
  return (
    !storyboardUsesSoundtrackOnlyAudio(storyboard) &&
    storyboardProductionIncludesShotVideos(storyboard) &&
    (storyboard.production_plan.voice_mode === "native" ||
      storyboard.production_plan.voice_mode === "off")
  );
}

export function storyboardSoundLeadMs(storyboard: StoryboardDocument, outgoingIndex: number) {
  const previous = storyboard.shots[outgoingIndex];
  const next = storyboard.shots[outgoingIndex + 1];
  const lead = next?.handoff?.sound_lead_ms || 0;
  if (!previous || !next?.match_previous || next.continue_previous || next.handoff?.match_action || !lead || !storyboardProductionUsesNativeAudio(storyboard)) return 0;
  if (previous.speech.length > 0 || next.speech.some((speech) => speech.start_time * 1000 < lead)) return 0;
  return lead;
}

export function storyboardProductionIncludesSubtitles(_storyboard: StoryboardDocument) {
  return false;
}

export function storyboardSpeechCount(storyboard: StoryboardDocument) {
  return storyboard.shots.reduce(
    (total, shot) => total + shot.speech.filter(hasSpeechText).length,
    0,
  );
}

export function storyboardSubtitleCount(storyboard: StoryboardDocument) {
  return storyboard.shots.reduce(
    (total, shot) => total + storyboardShotSubtitleTracks(shot).length,
    0,
  );
}

export function storyboardShotSubtitleTracks(
  shot: StoryboardShot,
): StoryboardSubtitleTrack[] {
  const speechTracks = shot.speech
    .filter((speech) => speech.subtitle_enabled && Boolean(speech.text.trim()))
    .map((speech) => ({
      id: `subtitle-${speech.id}`,
      text: speech.subtitle_text.trim() || speech.text.trim(),
      start_time: speech.start_time,
      speech_id: speech.id,
      source: "speech" as const,
    }));
  const captionTracks = shot.captions
    .filter((caption) => Boolean(caption.text.trim()))
    .map((caption) => ({
      id: caption.id,
      text: caption.text.trim(),
      start_time: caption.start_time,
      end_time: caption.end_time,
      source: "caption" as const,
    }));
  return [...speechTracks, ...captionTracks].sort(
    (left, right) => left.start_time - right.start_time,
  );
}

export function storyboardSummary(storyboard: StoryboardDocument) {
  const title = storyboard.title.trim() || "分镜脚本";
  return `${title} · ${storyboard.shots.length} 个镜头`;
}

export function storyboardContentSummary(storyboard: StoryboardDocument) {
  return (
    storyboard.summary.trim() ||
    storyboardContentSummaryFromShots("", storyboard.shots)
  );
}

export function withStoryboardStylePrompt(
  storyboard: StoryboardDocument,
  stylePrompt: string,
): StoryboardDocument {
  return { ...storyboard, style_prompt: stylePrompt };
}

export function normalizeStoryboardAspectRatio(
  value: unknown,
): StoryboardAspectRatio {
  const normalized = stringValue(value) as StoryboardAspectRatio;
  return STORYBOARD_ASPECT_RATIOS.includes(normalized)
    ? normalized
    : DEFAULT_STORYBOARD_ASPECT_RATIO;
}

export function parseCanvasDocument<T>(value: unknown, decode: (row: Record<string, unknown>) => T | null): T | null {
  return findCanvasDocument(value, new Set(), 0, decode);
}

function findCanvasDocument<T>(
  value: unknown,
  seen: Set<object>,
  depth: number,
  decode: (row: Record<string, unknown>) => T | null,
): T | null {
  if (value == null || depth > 10) {
    return null;
  }
  if (typeof value === "string") {
    for (const parsed of embeddedJSONValues(value)) {
      const storyboard = findCanvasDocument(parsed, seen, depth + 1, decode);
      if (storyboard) {
        return storyboard;
      }
    }
    return null;
  }
  if (typeof value !== "object" || seen.has(value)) {
    return null;
  }
  seen.add(value);

  if (Array.isArray(value)) {
    for (const item of value) {
      const storyboard = findCanvasDocument(item, seen, depth + 1, decode);
      if (storyboard) {
        return storyboard;
      }
    }
    return null;
  }

  const row = value as Record<string, unknown>;
  const storyboard = decode(row);
  if (storyboard) {
    return storyboard;
  }

  const richText = richDocumentText(row);
  if (richText) {
    const richStoryboard = findCanvasDocument(richText, seen, depth + 1, decode);
    if (richStoryboard) {
      return richStoryboard;
    }
  }

  for (const key of STORYBOARD_WRAPPER_KEYS) {
    const candidate = row[key];
    if (candidate == null || candidate === value) {
      continue;
    }
    const nested = findCanvasDocument(candidate, seen, depth + 1, decode);
    if (nested) {
      return nested;
    }
  }
  return null;
}

function decodeStoryboard(
  row: Record<string, unknown>,
): StoryboardDocument | null {
  const visualMode = stringValue(row.visual_mode).toLowerCase();
  const workType = normalizeStoryboardWorkType(row.work_type);
  let minShotDuration: number;
  try {
    minShotDuration = resolveStoryboardMinShotDuration(row.min_shot_duration);
  } catch {
    return null;
  }
  if (
    stringValue(row.type).toLowerCase() !== "storyboard" ||
    numberValue(row.version) !== STORYBOARD_VERSION ||
    typeof row.title !== "string" ||
    typeof row.narrator_voice !== "string" ||
    typeof row.style_prompt !== "string" ||
    !isStoryboardVisualMode(visualMode) ||
    !workType ||
    !Array.isArray(row.references) ||
    !Array.isArray(row.materials) ||
    !Array.isArray(row.shots)
  ) {
    return null;
  }

  // 明确标记的草稿允许待补内容，完整性由确认前的校验负责。
  const editingDraft =
    isRecord(row.workflow) && row.workflow.status === "draft";
  const screenplay =
    row.screenplay == null
      ? undefined
      : decodeChapterScreenplay(row.screenplay);
  if (screenplay === null) return null;

  const storyline = decodeStoryboardStoryline(row.storyline);
  if (!storyline) {
    return null;
  }
  const references = normalizeStoryboardReferences(row.references);
  if (references.length !== row.references.length) {
    return null;
  }

  const materials = row.materials.map(decodeStoryboardMaterial);
  if (materials.some((material) => !material)) {
    return null;
  }
  const normalizedMaterials = materials as StoryboardMaterial[];
  const materialIDs = new Set<string>();
  for (const material of normalizedMaterials) {
    if (materialIDs.has(material.id)) {
      return null;
    }
    materialIDs.add(material.id);
  }

  const usedShotIDs = new Set<string>();
  const continuesChapter = isRecord(row.chapter_boundary) && row.chapter_boundary.connection === "continue";
  const shots = row.shots.map((shot, index) =>
    decodeStoryboardShot(shot, index, materialIDs, editingDraft, index === 0 && continuesChapter),
  );
  if (shots.some((shot) => !shot)) {
    return null;
  }
  const normalizedShots = shots as StoryboardShot[];
  for (const [index, shot] of normalizedShots.entries()) {
    if (usedShotIDs.has(shot.id)) {
      return null;
    }
    usedShotIDs.add(shot.id);
  }

  const targetDuration = numberValue(row.target_duration);
  const targetShotCount = numberValue(row.target_shot_count);
  if (
    targetDuration == null ||
    !Number.isInteger(targetDuration) ||
    targetDuration < MIN_STORYBOARD_SHOT_DURATION ||
    targetShotCount == null ||
    !Number.isInteger(targetShotCount) ||
    targetShotCount <
      (screenplay && editingDraft && !normalizedShots.length ? 0 : 1) ||
    targetShotCount > MAX_STORYBOARD_SHOTS
  ) {
    return null;
  }

  const timeline = decodeStoryboardTimeline(row, workType);
  if (timeline === null) {
    return null;
  }

  const workflow = normalizeStoryboardWorkflow(row.workflow);
  const summary = storyboardContentSummaryFromShots(
    stringValue(row.summary),
    normalizedShots,
  );
  const storyboard: StoryboardDocument = {
    ...row,
    type: "storyboard",
    version: STORYBOARD_VERSION,
    work_type: workType,
    workflow,
    screenplay,
    production_plan: normalizeStoryboardProductionPlan(
      row.production_plan,
      workType,
    ),
    title: storyboardContentTitle(row.title, summary, normalizedShots),
    summary,
    target_duration: targetDuration,
    target_shot_count: targetShotCount,
    min_shot_duration: minShotDuration,
    ...timeline,
    lyrics_lrc: workType === "mv" ? stringValue(row.lyrics_lrc) : "",
    narrator_voice: row.narrator_voice.trim(),
    storyline,
    style_prompt: row.style_prompt,
    visual_mode: visualMode,
    aspect_ratio: normalizeStoryboardAspectRatio(row.aspect_ratio),
    references,
    materials: normalizedMaterials,
    shots: normalizedShots,
  };
  return normalizeStoryboardOrder(storyboard);
}

function decodeChapterScreenplay(value: unknown): ChapterScreenplay | null {
  if (!isRecord(value)) return null;
  const { source, source_passages: passages, parts } = value;
  if (!isRecord(source) || !Array.isArray(passages) || !Array.isArray(parts))
    return null;
  if (
    typeof source.unit_id !== "string" ||
    !source.unit_id ||
    !["work_asset_id", "work_version_id", "asset_id", "version_id"].every(
      (key) => Number.isInteger(source[key]) && Number(source[key]) > 0,
    ) ||
    !passages.length ||
    !passages.every(
      (p) =>
        isRecord(p) && typeof p.id === "string" && typeof p.text === "string",
    ) ||
    !parts.length ||
    !parts.every(
      (p) =>
        isRecord(p) &&
        typeof p.title === "string" &&
        typeof p.description === "string" &&
        ["reset", "match", "continue"].includes(String(p.connection)) &&
        Number.isInteger(p.source_start) &&
        Number(p.source_start) > 0 &&
        Number.isInteger(p.source_end) &&
        Number(p.source_end) >= Number(p.source_start) &&
        Number(p.source_end) <= passages.length &&
        Number.isInteger(p.target_duration) &&
        Number(p.target_duration) > 0,
    )
  )
    return null;
  return value as ChapterScreenplay;
}

function decodeStoryboardTimeline(
  row: Record<string, unknown>,
  workType: StoryboardWorkType,
) {
  const values = [
    row.storyboard_range_start_ms,
    row.storyboard_range_end_ms,
    row.storyboard_soundtrack_duration_ms,
    row.timeline_duration_ms,
  ];
  if (values.every((value) => value == null || value === "")) {
    return {};
  }
  const startMs = finiteNumber(row.storyboard_range_start_ms);
  const endMs = finiteNumber(row.storyboard_range_end_ms);
  const soundtrackDurationMs = finiteNumber(
    row.storyboard_soundtrack_duration_ms,
  );
  const timelineDurationMs = finiteNumber(row.timeline_duration_ms);
  if (
    !storyboardUsesAudioFirst(workType) ||
    startMs == null ||
    endMs == null ||
    soundtrackDurationMs == null ||
    timelineDurationMs == null ||
    ![startMs, endMs, soundtrackDurationMs, timelineDurationMs].every(
      Number.isInteger,
    ) ||
    startMs < 0 ||
    endMs <= startMs ||
    endMs > soundtrackDurationMs ||
    timelineDurationMs !== endMs - startMs
  ) {
    return null;
  }
  return {
    storyboard_range_start_ms: startMs,
    storyboard_range_end_ms: endMs,
    storyboard_soundtrack_duration_ms: soundtrackDurationMs,
    timeline_duration_ms: timelineDurationMs,
  };
}

function normalizeStoryboardWorkType(
  value: unknown,
): StoryboardWorkType | null {
  const workType = stringValue(value).toLowerCase();
  if (!workType) {
    return "short";
  }
  return isStoryboardWorkTypeKey(workType) ? workType : null;
}

function decodeStoryboardStoryline(value: unknown): StoryboardStoryline | null {
  if (!isRecord(value)) {
    return null;
  }
  const setup = stringValue(value.setup);
  const development = stringValue(value.development);
  const payoff = stringValue(value.payoff);
  return { setup, development, payoff };
}

function storyboardContentSummaryFromShots(
  value: string,
  shots: StoryboardShot[],
) {
  const explicit = value.trim();
  if (explicit) {
    return explicit;
  }
  const descriptions = shots
    .map((shot) => shot.description.trim())
    .filter(Boolean);
  return descriptions.length > 0 ? descriptions.join("；") : "暂无内容简介";
}

function storyboardContentTitle(
  value: string,
  summary: string,
  shots: StoryboardShot[],
) {
  const current = value.trim();
  if (current && !GENERIC_STORYBOARD_TITLES.has(current)) {
    return current;
  }
  const source = [summary, shots[0]?.beat, shots[0]?.description]
    .map((item) => String(item || "").trim())
    .find((item) => item && !GENERIC_STORYBOARD_TITLES.has(item));
  if (!source) {
    return "分镜脚本";
  }
  const title = source.split(/[\r\n。！？!?；;]/, 1)[0].trim();
  return Array.from(title).slice(0, 24).join("") || "分镜脚本";
}

function isStoryboardVisualMode(value: string): value is StoryboardVisualMode {
  return STORYBOARD_VISUAL_MODES.includes(value as StoryboardVisualMode);
}

export function decodeStoryboardMaterial(value: unknown): StoryboardMaterial | null {
  if (!isRecord(value)) {
    return null;
  }
  const type = stringValue(value.type).toLowerCase();
  if (
    !isStoryboardMaterialType(type) ||
    typeof value.id !== "string" ||
    !value.id.trim() ||
    typeof value.name !== "string" ||
    typeof value.prompt !== "string" ||
    typeof value.voice !== "string" ||
    !Array.isArray(value.reference_keys)
  ) {
    return null;
  }
  return {
    ...value,
    id: value.id.trim(),
    type,
    name: value.name.trim().replace(/^[@#]+/, ""),
    prompt: value.prompt.trim(),
    voice: type === "character" ? value.voice.trim() : "",
    reference_keys: uniqueStrings(value.reference_keys.map(stringValue)),
  };
}

function decodeStoryboardShot(
  value: unknown,
  index: number,
  materialIDs: Set<string>,
  editingDraft = false,
  continuesChapter = false,
): StoryboardShot | null {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    !value.id.trim() ||
    typeof value.beat !== "string" ||
    (!editingDraft && !value.beat.trim()) ||
    typeof value.transition !== "string" ||
    typeof value.match_previous !== "boolean" ||
    typeof value.description !== "string" ||
    (value.spatial_layout != null &&
      typeof value.spatial_layout !== "string") ||
    (value.image_prompt != null && typeof value.image_prompt !== "string") ||
    (value.start_framing != null && typeof value.start_framing !== "string") ||
    (value.end_framing != null && typeof value.end_framing !== "string") ||
    typeof value.camera_instruction !== "string" ||
    typeof value.video_prompt !== "string" ||
    typeof value.continue_previous !== "boolean" ||
    typeof value.continuity_anchor !== "string" ||
    !isRecord(value.continuity_state) ||
    typeof value.continuity_state.entry !== "string" ||
    typeof value.continuity_state.exit !== "string" ||
    !Array.isArray(value.material_ids) ||
    !Array.isArray(value.reference_keys) ||
    !Array.isArray(value.speech) ||
    !Array.isArray(value.captions)
  ) {
    return null;
  }
  const duration = numberValue(value.duration);
  if (duration == null || !isStoryboardShotDurationValid(duration)) {
    return null;
  }
  const captureDuration = numberValue(value.capture_duration);
  if (value.capture_duration != null &&
      (captureDuration == null || !isStoryboardShotDurationValid(captureDuration) || captureDuration < duration)) {
    return null;
  }
  const materialIdList = value.material_ids.map(stringValue);
  if (
    materialIdList.some((id) => !id || !materialIDs.has(id)) ||
    new Set(materialIdList).size !== materialIdList.length
  ) {
    return null;
  }
  const speech = value.speech.map(decodeStoryboardSpeech);
  if (speech.some((item) => !item)) {
    return null;
  }
  const captions = value.captions.map(decodeStoryboardCaption);
  if (
    captions.some(
      (item) => !item || (item as StoryboardCaption).end_time > duration,
    )
  ) {
    return null;
  }
  const continuesPrevious = index > 0 && value.continue_previous;
  if (
    (index === 0 && (value.match_previous || value.continue_previous)) ||
    (value.match_previous && value.continue_previous)
  ) {
    return null;
  }
  const matchesPrevious =
    index > 0 && !continuesPrevious && value.match_previous;
  const transition = value.transition.trim();
  const continuityAnchor = value.continuity_anchor.trim();
  const continuityState = normalizeStoryboardContinuityState(
    value.continuity_state,
  );
  return {
    ...value,
    id: value.id.trim(),
    order: index + 1,
    duration,
    capture_duration: captureDuration ?? undefined,
    beat: value.beat.trim(),
    transition: index > 0 ? transition : "",
    handoff: normalizeStoryboardHandoff(
      value.handoff, index > 0 || continuesChapter, matchesPrevious, continuesPrevious || continuesChapter,
    ),
    transition_type: normalizeTransitionType(value.transition_type),
    transition_duration_ms: Number(value.transition_duration_ms ?? 0),
    description: value.description,
    spatial_layout: stringValue(value.spatial_layout),
    ...(typeof value.image_prompt === "string" ? { image_prompt: value.image_prompt } : {}),
    start_framing: stringValue(value.image_prompt ?? value.start_framing),
    end_framing: stringValue(value.end_framing),
    camera_instruction: value.camera_instruction,
    video_prompt: value.video_prompt,
    prompt_overrides: decodeStoryboardPromptOverrides(value.prompt_overrides),
    material_ids: materialIdList,
    reference_keys: uniqueStrings(value.reference_keys.map(stringValue)),
    shot_image_mode: normalizeStoryboardVideoFrameMode(value.shot_image_mode),
    shared_end_shot_id: "",
    match_previous: matchesPrevious,
    continue_previous: continuesPrevious,
    continuity_anchor: continuesPrevious ? continuityAnchor : "",
    continuity_state: continuityState,
    lyric_line_indexes: normalizeStoryboardLyricLineIndexes(
      value.lyric_line_indexes,
    ),
    speech: speech as StoryboardSpeech[],
    captions: captions as StoryboardCaption[],
  };
}

function normalizeStoryboardLyricLineIndexes(value: unknown): number[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return [
    ...new Set(
      value.map(Number).filter((index) => Number.isInteger(index) && index > 0),
    ),
  ].sort((left, right) => left - right);
}

function decodeStoryboardSpeech(value: unknown): StoryboardSpeech | null {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    !value.id.trim() ||
    typeof value.text !== "string" ||
    typeof value.subtitle_enabled !== "boolean" ||
    typeof value.subtitle_text !== "string"
  ) {
    return null;
  }
  const kind = stringValue(value.kind).toLowerCase();
  const startTime = numberValue(value.start_time);
  if (
    (kind !== "dialogue" && kind !== "narration") ||
    startTime == null ||
    startTime < 0
  ) {
    return null;
  }
  if (kind === "narration") {
    const narration: StoryboardSpeech = {
      ...value,
      id: value.id.trim(),
      kind,
      text: value.text,
      start_time: startTime,
      subtitle_enabled: value.subtitle_enabled,
      subtitle_text: value.subtitle_text,
    };
    delete narration.character_id;
    delete narration.speaker_mode;
    delete narration.offscreen_speaker;
    return narration;
  }
  const speakerMode = stringValue(value.speaker_mode).toLowerCase();
  if (
    typeof value.character_id !== "string" ||
    (speakerMode !== "visible" && speakerMode !== "offscreen")
  ) {
    return null;
  }
  return {
    ...value,
    id: value.id.trim(),
    kind,
    text: value.text,
    start_time: startTime,
    character_id: value.character_id.trim(),
    speaker_mode: speakerMode,
    offscreen_speaker: stringValue(value.offscreen_speaker),
    subtitle_enabled: value.subtitle_enabled,
    subtitle_text: value.subtitle_text,
  };
}

function decodeStoryboardCaption(value: unknown): StoryboardCaption | null {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    !value.id.trim() ||
    typeof value.text !== "string"
  ) {
    return null;
  }
  const type = stringValue(value.type).toLowerCase();
  const startTime = numberValue(value.start_time);
  const endTime = numberValue(value.end_time);
  if (
    !isStoryboardCaptionType(type) ||
    startTime == null ||
    endTime == null ||
    startTime < 0 ||
    endTime <= startTime
  ) {
    return null;
  }
  return {
    ...value,
    id: value.id.trim(),
    type,
    text: value.text,
    start_time: startTime,
    end_time: endTime,
  };
}

function normalizeStoryboardWorkflow(value: unknown): StoryboardWorkflow {
  const row = isRecord(value) ? value : {};
  const status =
    stringValue(row.status).toLowerCase() === "confirmed"
      ? "confirmed"
      : "draft";
  return {
    status,
    confirmed_at: status === "confirmed" ? stringValue(row.confirmed_at) : "",
  };
}

function richDocumentText(value: unknown) {
  const plainText = plainMarkdownTextFromRichOutput(value);
  if (plainText) {
    return plainText;
  }
  if (!isRecord(value)) {
    return "";
  }
  const rich =
    value.type === "doc"
      ? value
      : isRecord(value.rich) && value.rich.type === "doc"
        ? value.rich
        : null;
  return rich ? collectRichText(rich).trim() : "";
}

function collectRichText(value: unknown): string {
  if (!isRecord(value)) {
    return "";
  }
  if (value.type === "text") {
    return stringValue(value.text);
  }
  if (value.type === "hardBreak") {
    return "\n";
  }
  if (!Array.isArray(value.content)) {
    return "";
  }
  const separator =
    value.type === "doc" ||
    value.type === "paragraph" ||
    value.type === "codeBlock"
      ? "\n"
      : "";
  return value.content.map(collectRichText).join(separator);
}

function isStoryboardMaterialType(
  value: string,
): value is StoryboardMaterialType {
  return value === "character" || value === "scene" || value === "prop";
}

function isStoryboardCaptionType(
  value: string,
): value is StoryboardCaptionType {
  return value === "caption" || value === "title" || value === "highlight";
}

function hasSpeechText(speech: StoryboardSpeech) {
  return speech.text.trim().length > 0;
}

function uniqueStrings(values: string[]) {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function numberValue(value: unknown) {
  const number = typeof value === "number" ? value : Number.NaN;
  return Number.isFinite(number) ? number : null;
}
