import type { StoryboardGroupDirection } from "./space-storyboard-derived-layout";
import {
  storyboardProductionIncludesReferenceImages,
  storyboardProductionIncludesShotVideos,
  storyboardProductionIncludesSubtitles,
  storyboardProductionIncludesVoice,
  storyboardProductionUsesNativeAudio,
  storyboardShotSubtitleTracks,
  storyboardShotMaterials,
  storyboardSoundLeadMs,
  type StoryboardDocument,
  type StoryboardMaterial,
  type StoryboardMaterialType,
  storyboardShotPrompt,
  type StoryboardShot,
  type StoryboardSpeech,
} from "./space-storyboard";
import { storyboardCaptureDuration, storyboardRequiredDurationValues } from "./space-storyboard-duration";
import type {
  CanvasReferenceContent,
  CanvasStoryboardItemType,
  CanvasStoryboardReference,
} from "./types";
import {
  STORYBOARD_SHOT_IMAGE_MODE_LABELS,
  storyboardFrameReferencePlan,
  storyboardVideoFrameBindings,
  storyboardFrameMediaItemsForMode,
  storyboardShotFrameItemID,
  type StoryboardFrameMediaItem,
  type StoryboardFrameRole,
  type StoryboardImageSequenceFrame,
  type StoryboardShotImageMode,
} from "./space-storyboard-frame-plan";

export type StoryboardPowerKind = "text" | "image" | "video" | "audio";

export type StoryboardDerivedSourceItem = {
  type: CanvasStoryboardItemType;
  id: string;
};

export type StoryboardDerivedItem = {
  type: CanvasStoryboardItemType;
  id: string;
  title: string;
  prompt: string;
  promptContent?: CanvasReferenceContent;
  dependencyItems?: StoryboardDerivedSourceItem[];
  referenceItems?: StoryboardDerivedSourceItem[];
  dependencyNodeIds?: string[];
  referenceNodeIds?: string[];
  externalReferences?: CanvasStoryboardReference[];
  localOutput?: unknown;
  paramValues?: Record<string, unknown>;
  visualContext?: string;
  shotId?: string;
  shotImageMode?: StoryboardShotImageMode;
  frameRole?: StoryboardFrameRole;
  frameMediaItems?: StoryboardFrameMediaItem[];
  imageSequenceFrames?: StoryboardImageSequenceFrame[];
  speechId?: string;
  speechIds?: string[];
  speechLineId?: string;
  speechMasterItemId?: string;
  speechNodeId?: string;
  masterLines?: Array<{
    lineId: string;
    shotId: string;
    text: string;
    startTime?: number;
    speakerMode?: "visible" | "offscreen";
  }>;
  characterId?: string;
  speechKind?: "dialogue" | "narration";
  speakerMode?: "visible" | "offscreen";
  startTime?: number;
  shotDuration?: number;
  requiredDurationValues?: number[];
  continuityAnchor?: string;
  sharedEndShotId?: string;
  sharedStartShotId?: string;
  optional?: boolean;
};

export type StoryboardDerivedGroupKey =
  | "characters"
  | "scenes"
  | "props"
  | "shot_images"
  | "shots"
  | "speech"
  | "subtitles"
  | "setting";

export type StoryboardDerivedGroupSpec = {
  key: StoryboardDerivedGroupKey;
  title: string;
  itemType: CanvasStoryboardItemType;
  powerKind: StoryboardPowerKind;
  outputType: string;
  local?: boolean;
  direction: StoryboardGroupDirection;
  sourceGroupKeys?: StoryboardDerivedGroupKey[];
  layoutIndex: number;
  enabled: (
    storyboard: StoryboardDocument,
    context?: StoryboardDerivedGroupContext,
  ) => boolean;
  items: (
    storyboard: StoryboardDocument,
    context?: StoryboardDerivedGroupContext,
  ) => StoryboardDerivedItem[];
};

export type StoryboardDerivedGroupContext = {
  framePlanVersion?: number;
  // 已由故事设定组提供形象的素材，分镜不再派生自己的素材节点。
  settingItemKeys?: ReadonlySet<string>;
  // 被其他章节分镜的 chapter_boundary 引用的尾帧镜头 ID，必须保留其尾图节点。
  requiredEndShotIds?: ReadonlySet<string>;
};

export function storyboardSettingItemKey(type: string, id: string) {
  return `${type}:${id}`;
}

const MATERIAL_GROUP_KEYS: StoryboardDerivedGroupKey[] = [
  "characters",
  "scenes",
  "props",
];

export const STORYBOARD_DERIVED_GROUP_SPECS: StoryboardDerivedGroupSpec[] = [
  materialGroupSpec("characters", "角色组", "character", 0),
  materialGroupSpec("scenes", "场景组", "scene", 1),
  materialGroupSpec("props", "道具组", "prop", 2),
  {
    key: "shot_images",
    title: "镜头参考图组",
    itemType: "shot_image",
    powerKind: "image",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: MATERIAL_GROUP_KEYS,
    layoutIndex: 0,
    enabled: storyboardProductionIncludesReferenceImages,
    items: storyboardPlannedShotImageItems,
  },
  {
    key: "shots",
    title: "镜头视频组",
    itemType: "shot",
    powerKind: "video",
    outputType: "general",
    direction: "downstream",
    sourceGroupKeys: ["shot_images"],
    layoutIndex: 1,
    enabled: storyboardProductionIncludesShotVideos,
    items: storyboardShotVideoItems,
  },
  {
    key: "speech",
    title: "配音组",
    itemType: "speech",
    powerKind: "audio",
    outputType: "speech",
    direction: "downstream",
    layoutIndex: 2,
    enabled: storyboardProductionIncludesVoice,
    items: storyboardSpeechItems,
  },
  {
    key: "subtitles",
    title: "字幕组",
    itemType: "subtitle",
    powerKind: "text",
    outputType: "general",
    local: true,
    direction: "downstream",
    layoutIndex: 3,
    enabled: storyboardProductionIncludesSubtitles,
    items: storyboardSubtitleItems,
  },
];

function storyboardHandsOffMotion(next?: StoryboardShot) {
  return next?.continue_previous || (next?.match_previous && next.handoff?.match_action);
}

export function storyboardSpeechMasterItemID(
  storyboard: StoryboardDocument,
  speech: StoryboardSpeech,
) {
  if (
    speech.kind === "narration" ||
    storyboard.production_plan.voice_mode === "narration"
  ) {
    return "master:narration";
  }
  const charId = (speech.character_id || "").trim();
  if (charId) {
    return `master:char:${charId}`;
  }
  const speaker = (speech.offscreen_speaker || "").trim() || speech.id;
  return `master:offscreen:${speaker}`;
}

function storyboardShotVideoItems(
  storyboard: StoryboardDocument,
) {
  const requiredDurationValues = storyboardRequiredDurationValues(storyboard);
  const voiceMode = storyboard.production_plan.voice_mode;
  const usesDialogueAudio =
    storyboardProductionIncludesVoice(storyboard) && voiceMode === "dialogue";
  return storyboard.shots.map((shot, index) => {
    const captureDuration = storyboardCaptureDuration(shot);
    const { start, end } = storyboardVideoFrameBindings(storyboard.shots, index, storyboard.chapter_boundary?.connection === "continue");
    const continuationShotID = start && start.shotId !== shot.id ? start.shotId : undefined;
    const next = storyboard.shots[index + 1];
    const mode = next?.match_previous && next.handoff?.match_action ? "first_last" : shot.shot_image_mode;
    const frames = start && !continuationShotID ? [start] : [];
    if (mode === "first_last") frames.push(end);
    const dependencyItems: StoryboardDerivedSourceItem[] = continuationShotID
      ? [{ type: "shot", id: continuationShotID }]
      : [];
    // Pass ONLY the shot's locked start (and optional end) frame(s) to the video model.
    // Never append mixed character/scene material stills onto dialogue shots.
    const referenceItems: StoryboardDerivedSourceItem[] = frames.map((frame) =>
      storyboardFrameSource(frame.shotId, frame.role),
    );
    let speechLineId: string | undefined;
    let speechMasterItemId: string | undefined;
    if (usesDialogueAudio) {
      const visibleDialogue = shot.speech.find(
        (speech) =>
          speech.kind === "dialogue" &&
          speech.speaker_mode !== "offscreen" &&
          Boolean(speech.text.trim()),
      );
      if (visibleDialogue) {
        speechLineId = visibleDialogue.id;
        speechMasterItemId = storyboardSpeechMasterItemID(
          storyboard,
          visibleDialogue,
        );
        dependencyItems.push({ type: "speech", id: speechMasterItemId });
      }
    }
    return {
      type: "shot" as const,
      visualContext: storyboardVisualContext(storyboard, storyboardShotMaterials(storyboard, shot)),
      id: shot.id,
      title: "镜头 " + (shot.order || index + 1),
      prompt: storyboardVideoPrompt(storyboard, shot, index),
      dependencyItems,
      referenceItems,
      externalReferences: storyboardShotVideoReferences(storyboard, shot),
      paramValues: {
        aspectRatio: storyboard.aspect_ratio,
        duration: captureDuration,
      },
      shotId: shot.id,
      shotImageMode: mode,
      sharedStartShotId: continuationShotID,
      shotDuration: captureDuration,
      requiredDurationValues,
      continuityAnchor: shot.continuity_anchor,
      ...(speechLineId ? { speechLineId } : {}),
      ...(speechMasterItemId ? { speechMasterItemId } : {}),
    };
  });
}

function storyboardFrameSource(shotId: string, role: StoryboardFrameRole): StoryboardDerivedSourceItem {
  return { type: "shot_image", id: storyboardShotFrameItemID(shotId, role) };
}

function storyboardPlannedShotImageItems(
  storyboard: StoryboardDocument,
  context?: StoryboardDerivedGroupContext,
) {
  const frames = storyboard.shots.flatMap((shot, index) => {
    const chapterContinues = index === 0 && storyboard.chapter_boundary?.connection === "continue";
    const { start } = storyboardVideoFrameBindings(storyboard.shots, index, chapterContinues);
    const roles: StoryboardFrameRole[] =
      start?.shotId === shot.id ? ["start", "end"] : ["end"];
    return roles.map((role) => {
      const mode = role === "end" ? "last_frame" : "first_frame";
      const sources = storyboardPlannedShotFrameSources(storyboard, shot, index, role, chapterContinues);
      return {
        ...storyboardFrameSource(shot.id, role),
        visualContext: storyboardVisualContext(storyboard, storyboardShotMaterials(storyboard, shot)),
        title: "镜头 " + (shot.order || index + 1) + " " + STORYBOARD_SHOT_IMAGE_MODE_LABELS[mode],
        prompt: storyboardEditableFramePrompt(shot, role, storyboard.shots[index + 1]?.continue_previous === true),
        ...sources,
        paramValues: { aspectRatio: storyboard.aspect_ratio },
        shotId: shot.id,
        shotImageMode: mode,
        frameRole: role,
        frameMediaItems: storyboardFrameMediaItemsForMode(mode),
      };
    });
  });
  if (!storyboardProductionIncludesShotVideos(storyboard)) return frames;
  const usedEnds = new Set(storyboard.shots.filter((shot, index) =>
    shot.shot_image_mode === "first_last" ||
      (storyboard.shots[index + 1]?.match_previous && storyboard.shots[index + 1]?.handoff?.match_action),
  ).map((shot) => shot.id));
  const required = new Set(frames.filter((frame) =>
    frame.frameRole === "start" ||
      usedEnds.has(frame.shotId) ||
      Boolean(context?.requiredEndShotIds?.has(frame.shotId)),
  ).map((frame) => frame.id));
  for (const frame of [...frames].reverse()) {
    if (!required.has(frame.id)) continue;
    for (const source of frame.dependencyItems) required.add(source.id);
  }
  return frames.filter((frame) => required.has(frame.id));
}

function materialGroupSpec(
  key: "characters" | "scenes" | "props",
  title: string,
  itemType: StoryboardMaterialType,
  layoutIndex: number,
): StoryboardDerivedGroupSpec {
  return {
    key,
    title,
    itemType,
    powerKind: "image",
    outputType: "general",
    direction: "upstream",
    layoutIndex,
    enabled: (storyboard, context) =>
      storyboardProductionIncludesReferenceImages(storyboard) &&
      storyboard.materials.some(ownsMaterial(itemType, context)),
    items: (storyboard, context) =>
      storyboard.materials
        .filter(ownsMaterial(itemType, context))
        .map((material) => {
          const externalReferences = storyboardMaterialReferences(
            storyboard,
            material,
          );
          return {
            type: itemType,
            id: material.id,
            title: material.name,
            prompt: storyboardMaterialPrompt(material),
            visualContext: storyboardVisualContext(storyboard, [material]),
            externalReferences,
          };
        }),
  };
}

function ownsMaterial(
  itemType: StoryboardMaterialType,
  context?: StoryboardDerivedGroupContext,
) {
  return (material: StoryboardMaterial) =>
    material.type === itemType &&
    !context?.settingItemKeys?.has(
      storyboardSettingItemKey(material.type, material.id),
    );
}

function storyboardSpeechItems(storyboard: StoryboardDocument): StoryboardDerivedItem[] {
  type MasterBucket = {
    id: string;
    title: string;
    voice: string;
    kind: "dialogue" | "narration";
    characterId?: string;
    lines: NonNullable<StoryboardDerivedItem["masterLines"]>;
  };
  const buckets = new Map<string, MasterBucket>();
  const order: string[] = [];
  const narratorVoice = storyboard.narrator_voice.trim();
  const voiceMode = storyboard.production_plan.voice_mode;

  for (const shot of storyboard.shots) {
    for (const speech of shot.speech) {
      const text = speech.text.trim();
      if (!text) continue;
      const masterId = storyboardSpeechMasterItemID(storyboard, speech);
      const isNarration = masterId === "master:narration" || voiceMode === "narration";
      let bucket = buckets.get(masterId);
      if (!bucket) {
        let title = "旁白配音母带";
        let voice = narratorVoice;
        let characterId: string | undefined;
        if (!isNarration) {
          characterId = (speech.character_id || "").trim() || undefined;
          const actor = characterId
            ? storyboard.materials.find(
                (material) =>
                  material.type === "character" && material.id === characterId,
              )
            : undefined;
          const label = actor?.name || speech.offscreen_speaker || "角色";
          title = `${label} 配音母带`;
          voice = (actor?.voice || "").trim() || narratorVoice;
        }
        bucket = {
          id: masterId,
          title,
          voice,
          kind: isNarration ? "narration" : "dialogue",
          characterId,
          lines: [],
        };
        buckets.set(masterId, bucket);
        order.push(masterId);
      }
      bucket.lines.push({
        lineId: speech.id,
        shotId: shot.id,
        text,
        startTime: speech.start_time,
        speakerMode: speech.speaker_mode,
      });
    }
  }

  return order.map((masterId) => {
    const bucket = buckets.get(masterId)!;
    return {
      type: "speech",
      id: bucket.id,
      title: bucket.title,
      prompt: bucket.lines.map((line) => line.text).join("\n\n"),
      paramValues: {
        speechMode: "单人配音",
        language: "中文",
        speed: "标准",
        ...(bucket.voice ? { voice: bucket.voice } : {}),
      },
      speechIds: bucket.lines.map((line) => line.lineId),
      masterLines: bucket.lines,
      ...(bucket.characterId ? { characterId: bucket.characterId } : {}),
      speechKind: bucket.kind,
    };
  });
}

function storyboardSubtitleItems(storyboard: StoryboardDocument) {
  return storyboard.shots.flatMap((shot, index) => {
    const tracks = storyboardShotSubtitleTracks(shot);
    if (!tracks.length) {
      return [];
    }
    return [
      {
        type: "subtitle" as const,
        id: shot.id,
        title: `镜头 ${shot.order || index + 1} 字幕`,
        prompt: tracks.map((track) => track.text).join(" / "),
        localOutput: {
          type: "storyboard_subtitles",
          shot_id: shot.id,
          tracks,
        },
        shotId: shot.id,
        shotDuration: shot.duration,
      },
    ];
  });
}

function storyboardVisualContext(storyboard: StoryboardDocument, materials: StoryboardMaterial[]) {
  return JSON.stringify([storyboard.visual_mode, storyboard.style_prompt.trim(),
    materials.map((material) => [material.id, material.type, material.name, material.prompt.trim()]),
  ]);
}

function storyboardMaterialPrompt(material: StoryboardMaterial) {
  return material.prompt.trim() || `${material.name}素材`;
}

function storyboardMaterialSourceItems(materials: StoryboardMaterial[]) {
  return materials.map((material) => ({
    type: material.type,
    id: material.id,
  }));
}

function storyboardPlannedShotFrameSources(
  storyboard: StoryboardDocument,
  shot: StoryboardShot,
  index: number,
  frameRole: StoryboardFrameRole,
  chapterContinues: boolean,
) {
  const referencePlan = storyboardFrameReferencePlan(
    storyboard.shots,
    index,
    frameRole,
    storyboard.materials,
  );
  const anchorItem = !chapterContinues && referencePlan.anchorID && referencePlan.anchorFrameRole
    ? storyboardFrameSource(referencePlan.anchorID, referencePlan.anchorFrameRole)
    : undefined;
  const referenceMaterialIDs = new Set(chapterContinues ? shot.material_ids : referencePlan.materialIDs);
  const referenceMaterials = storyboardShotMaterials(storyboard, shot).filter(
    (material) => referenceMaterialIDs.has(material.id),
  );
  const externalReferences = storyboardPlannedShotImageReferences(
    storyboard,
    chapterContinues ? shot.reference_keys : referencePlan.referenceKeys,
    chapterContinues || referencePlan.includeGlobalReferences,
    referenceMaterials,
  );
  return {
    dependencyItems: anchorItem ? [anchorItem] : [],
    referenceItems: [...(anchorItem ? [anchorItem] : []), ...storyboardMaterialSourceItems(referenceMaterials)],
    externalReferences,
  };
}

function storyboardPlannedShotImageReferences(
  storyboard: StoryboardDocument,
  referenceKeys: string[],
  includeGlobalReferences: boolean,
  referenceMaterials: StoryboardMaterial[],
) {
  const absorbedReferenceKeys = new Set(
    referenceMaterials.flatMap((material) => material.reference_keys),
  );
  if (referenceMaterials.length) {
    for (const reference of storyboardGlobalReferences(storyboard, "image")) {
      absorbedReferenceKeys.add(reference.key);
    }
  }
  const referenceKeySet = new Set(referenceKeys);
  return uniqueStoryboardReferences(
    storyboard.references.filter(
      (reference) =>
        reference.kind === "image" &&
        !absorbedReferenceKeys.has(reference.key) &&
        (STORYBOARD_GLOBAL_REFERENCE_PURPOSES.image.has(reference.purpose)
          ? includeGlobalReferences
          : referenceKeySet.has(reference.key)),
    ),
  );
}

function storyboardEditableFramePrompt(
  shot: StoryboardShot,
  frameRole: StoryboardFrameRole,
  sharedEnd: boolean,
) {
  const framing = storyboardShotPrompt(shot, frameRole);
  const state =
    frameRole === "end"
      ? shot.continuity_state.exit.trim()
      : shot.continuity_state.entry.trim();
  return storyboardEditablePromptParts([
    shot.spatial_layout.trim() ? `空间关系：${shot.spatial_layout.trim()}` : "",
    `${frameRole === "end" ? "尾帧" : "首帧"}状态：${state}`,
    framing ? "静态构图：" + framing : "",
    frameRole === "end" && shot.camera_instruction ? "本段摄影安排：" + shot.camera_instruction : "",
    frameRole === "end" && sharedEnd && shot.handoff?.outgoing && shot.handoff.outgoing !== state ? "共享接点：" + shot.handoff.outgoing : "",
    frameRole === "end" && sharedEnd && shot.handoff?.outgoing_motion ? "接点进行中的动作：" + shot.handoff.outgoing_motion : "",
  ]);
}

function storyboardVideoPrompt(
  storyboard: StoryboardDocument,
  shot: StoryboardShot,
  index: number,
) {
  const motion = storyboardShotPrompt(shot, "video");
  const incomingLead = storyboardSoundLeadMs(storyboard, index - 1);
  const outgoingLead = storyboardSoundLeadMs(storyboard, index);
  const incomingMotion = (shot.continue_previous || shot.handoff?.match_action)
    ? storyboard.shots[index - 1]?.handoff?.outgoing_motion
    : "";
  const next = storyboard.shots[index + 1];
  const handsOffMotion = storyboardHandsOffMotion(next);
  const outgoingMotion = handsOffMotion
    ? shot.handoff?.outgoing_motion
    : "";
  return storyboardEditablePromptParts([
    !shot.continue_previous ? `画面内容：${shot.description.trim()}` : "",
    motion ? "镜内动作与声音：" + motion : "",
    shot.spatial_layout.trim() ? `空间关系：${shot.spatial_layout.trim()}` : "",
    shot.continue_previous ? "从上一段视频实际末帧接演" : `起始状态：${shot.continuity_state.entry.trim()}`,
    !shot.continue_previous && shot.start_framing?.trim() ? `起始构图：${shot.start_framing.trim()}` : "",
    `结束状态：${shot.continuity_state.exit.trim()}`,
    shot.end_framing?.trim() ? `结束构图：${shot.end_framing.trim()}` : "",
    !shot.continue_previous && shot.handoff?.incoming && shot.handoff.incoming !== shot.continuity_state.entry ? "本段入点：" + shot.handoff.incoming : "",
    handsOffMotion && shot.handoff?.outgoing && shot.handoff.outgoing !== shot.continuity_state.exit ? "本段出点：" + shot.handoff.outgoing : "",
    incomingMotion ? "入点进行中的动作：" + incomingMotion : "",
    outgoingMotion ? "出点进行中的动作：" + outgoingMotion : "",
    shot.continue_previous && storyboard.shots[index - 1]?.handoff?.camera_through ? "承接摄影路线：" + storyboard.shots[index - 1].handoff!.camera_through : "",
    next?.continue_previous && shot.handoff?.camera_through ? "交给下一段的摄影路线：" + shot.handoff.camera_through : "",
    shot.handoff?.camera_path ? "连续经过的空间路线：" + shot.handoff.camera_path : "",
    shot.camera_instruction.trim()
      ? `运镜：${shot.camera_instruction.trim()}`
      : "",
    shot.handoff?.sound_cue ? "开场环境底声：" + shot.handoff.sound_cue : "",
    incomingLead ? "开场前 " + incomingLead + " 毫秒只保留底声" : "",
    outgoingLead ? "结束前 " + outgoingLead + " 毫秒只延续底声" : "",
    ...(storyboardProductionUsesNativeAudio(storyboard)
      ? [
          "声音方式：视频原声",
          ...shot.speech.filter((speech) => speech.text.trim()).map((speech) => {
            const actor = storyboard.materials.find((material) => material.id === speech.character_id);
            const speaker = speech.kind === "narration" ? "旁白" : actor?.name || speech.offscreen_speaker || speech.character_id;
            const voice = speech.kind === "narration" ? storyboard.narrator_voice : actor?.voice;
            return `${speech.start_time}秒，${speaker}（${speech.kind === "narration" || speech.speaker_mode === "offscreen" ? "画外" : "出镜"}）：${speech.text}${voice ? `；声线：${voice}` : ""}`;
          }),
        ]
      : storyboardProductionIncludesVoice(storyboard) &&
          storyboard.production_plan.voice_mode === "dialogue"
        ? (() => {
            const visible = shot.speech.filter(
              (speech) =>
                speech.text.trim() &&
                speech.kind === "dialogue" &&
                speech.speaker_mode !== "offscreen",
            );
            return visible.length > 0
              ? [
                  "声音方式：角色对白音频驱动（画面一开始立刻自然开口说完整台词，不要提前沉默停顿，边说边做自然动作与表情，后期自动 ADR 替换原声）",
                  ...visible.map((speech) => {
                    const actor = storyboard.materials.find(
                      (material) => material.id === speech.character_id,
                    );
                    const speaker =
                      actor?.name ||
                      speech.offscreen_speaker ||
                      speech.character_id;
                    return `${speaker}出镜清晰说出：「${speech.text.trim()}」`;
                  }),
                ]
              : ["声音方式：空镜/反应静音镜头（人物闭口不说话，仅做眼神与神态表演）"];
          })()
        : storyboardProductionIncludesVoice(storyboard) &&
            storyboard.production_plan.voice_mode === "narration"
          ? ["声音方式：全片旁白配音（画面角色全程闭口不说话、不对口型，只做肢体与表情表演）"]
          : []),
  ]);
}

function storyboardEditablePromptParts(parts: string[]) {
  return parts.filter(Boolean).join("\n");
}

function storyboardMaterialReferences(
  storyboard: StoryboardDocument,
  material: StoryboardMaterial,
) {
  return uniqueStoryboardReferences([
    ...storyboard.references.filter(
      (reference) =>
        reference.kind === "image" &&
        material.reference_keys.includes(reference.key),
    ),
    ...storyboardGlobalReferences(storyboard, "image"),
  ]);
}

const STORYBOARD_VIDEO_IMAGE_REFERENCE_PRIORITY: Record<string, number> = {
  shot: 10,
  product: 20,
  brand_logo: 25,
  character: 30,
  prop: 40,
  scene: 50,
  visual_style: 60,
  brand_style: 70,
};

function storyboardVideoImageReferencePriority(
  reference: CanvasStoryboardReference,
) {
  return STORYBOARD_VIDEO_IMAGE_REFERENCE_PRIORITY[reference.purpose] ?? 80;
}

function storyboardShotVideoReferences(
  storyboard: StoryboardDocument,
  shot: StoryboardShot,
) {
  const shotImageReferences = storyboard.references
    .filter(
      (reference) =>
        reference.kind === "image" &&
        shot.reference_keys.includes(reference.key),
    )
    .sort(
      (left, right) =>
        storyboardVideoImageReferencePriority(left) -
        storyboardVideoImageReferencePriority(right),
    );
  const materialOrder: Record<StoryboardMaterialType, number> = {
    character: 1,
    prop: 2,
    scene: 3,
  };
  const shotMaterials = [...storyboardShotMaterials(storyboard, shot)].sort(
    (left, right) =>
      (materialOrder[left.type] ?? 9) - (materialOrder[right.type] ?? 9),
  );
  const materialImageReferences = shotMaterials.flatMap((material) =>
    storyboard.references.filter(
      (reference) =>
        reference.kind === "image" &&
        material.reference_keys.includes(reference.key),
    ),
  );
  return uniqueStoryboardReferences([
    ...shotImageReferences,
    ...materialImageReferences,
    ...storyboardGlobalReferences(storyboard, "image"),
    ...storyboard.references.filter(
      (reference) =>
        reference.kind === "video" &&
        shot.reference_keys.includes(reference.key),
    ),
    ...storyboardGlobalReferences(storyboard, "video"),
  ]);
}

const STORYBOARD_GLOBAL_REFERENCE_PURPOSES: Record<
  "image" | "video",
  ReadonlySet<CanvasStoryboardReference["purpose"]>
> = {
  image: new Set<CanvasStoryboardReference["purpose"]>([
    "visual_style",
    "brand_style",
  ]),
  video: new Set<CanvasStoryboardReference["purpose"]>([
    "visual_style",
    "motion_style",
    "performance",
    "brand_style",
  ]),
};

function storyboardGlobalReferences(
  storyboard: StoryboardDocument,
  kind: "image" | "video",
) {
  const purposes = STORYBOARD_GLOBAL_REFERENCE_PURPOSES[kind];
  return storyboard.references.filter(
    (reference) => reference.kind === kind && purposes.has(reference.purpose),
  );
}

function uniqueStoryboardReferences(references: CanvasStoryboardReference[]) {
  const result: CanvasStoryboardReference[] = [];
  const used = new Set<number>();
  for (const reference of references) {
    if (used.has(reference.asset_id)) {
      continue;
    }
    used.add(reference.asset_id);
    result.push(reference);
  }
  return result;
}
