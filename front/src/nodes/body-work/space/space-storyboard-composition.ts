import {
  parseStoryboardOutput,
  isStoryboardConfirmed,
  storyboardUsesAudioFirst,
  storyboardProductionIncludesVoice,
  storyboardProductionPreservesClipAudio,
  storyboardUsesSoundtrackOnlyAudio,
  storyboardNarrationSpeech,
  storyboardSoundLeadMs,
  type StoryboardDocument,
  type StoryboardShot,
  type StoryboardSpeech,
} from "./space-storyboard";
import { storyboardSpeechMasterItemID } from "./space-storyboard-derived-specs";
import { orderItemsByIds } from "./space-ordered-list";
import type { SpaceCanvasNode } from "./types";
import {
  normalizeVideoComposition,
  videoComposeClipBlockingIssues,
  videoComposeMediaReferenceKey,
  type CanvasVideoComposition,
  type VideoComposeAssetReference,
  type VideoComposeClip,
  type VideoComposeGlobalAudioTrack,
  type VideoComposeSpeechTrack,
  type VideoComposeSubtitleTrack,
} from "./space-video-compose";

const STORYBOARD_SOUNDTRACK_ID = "storyboard-soundtrack";

/** 资产水合后刷新已有合成草稿，不创建制作节点或覆盖手工剪辑。 */
export function refreshStoryboardVideoCompositionNodes(
  nodes: SpaceCanvasNode[],
) {
  let changed = false;
  const refreshed = nodes.map((node) => {
    if (
      node.storyboardItem?.itemType !== "video_compose" ||
      !node.composerDraft?.videoComposition?.storyboardBaseline
    ) {
      return node;
    }
    const sourceNodeId = node.storyboardItem.sourceNodeId;
    const source = nodes.find((candidate) => candidate.id === sourceNodeId);
    if (!source) return node;
    const storyboard = parseStoryboardOutput([
      source.asset?.version?.content,
      source.resultOutput,
    ]);
    if (!storyboard || !isStoryboardConfirmed(storyboard)) return node;
    const videoComposition = storyboardVideoComposition({
      storyboard,
      sourceNodeId,
      nodes,
      current: node.composerDraft.videoComposition,
    });
    if (
      JSON.stringify(videoComposition) ===
      JSON.stringify(node.composerDraft.videoComposition)
    ) {
      return node;
    }
    changed = true;
    return {
      ...node,
      composerDraft: { ...node.composerDraft, videoComposition },
    };
  });
  return changed ? refreshed : nodes;
}

export function storyboardVideoComposition(input: {
  storyboard: StoryboardDocument;
  sourceNodeId: string;
  nodes: SpaceCanvasNode[];
  current?: CanvasVideoComposition;
}): CanvasVideoComposition {
  const currentClips = new Map(
    (input.current?.clips || []).map((clip) => [clip.id, clip]),
  );
  const generatedClips = input.storyboard.shots.map((shot, index) =>
    storyboardVideoClip({
      ...input,
      shot,
      index,
      current: currentClips.get(shot.id),
    }),
  );
  // 自动结果和基线经过同一归一化，避免保存后的数值变化被误判成人工编辑。
  const audioFirst = storyboardUsesAudioFirst(input.storyboard.work_type);
  const generated = normalizeVideoComposition({
    broadcast_audio:input.current?.broadcast_audio ?? (audioFirst || undefined),
    preserve_ambience:input.current?.preserve_ambience ?? (audioFirst || undefined),
    packaging:defaultStoryboardCompositionPackaging(input.storyboard, audioFirst),
    sfx_cues:input.storyboard.sfx_cues ?? (audioFirst ? [] : undefined),
    version: 3,
    clips: fitStoryboardTimeline(
      generatedClips,
      input.storyboard.timeline_duration_ms,
    ),
    audioTracks: [
      ...storyboardSoundtrackTracks(input.storyboard),
      ...storyboardNarrationTracks(input.storyboard, input.sourceNodeId, input.nodes),
    ],
    settings: {resolution:"auto",fps:0,...(audioFirst ? {target_resolution:"1080p",quality_preset:"broadcast"}:{}),...input.current?.settings},
  }) as CanvasVideoComposition;
  const baseline = input.current?.storyboardBaseline;
  const soundtrackOnly = storyboardUsesSoundtrackOnlyAudio(input.storyboard);
  const clips = mergeStoryboardCompositionItems(
    generated.clips,
    baseline?.clips || [],
    input.current?.clips || [],
    (next, previous, current) =>
      mergeStoryboardVideoClip(next, previous, current, soundtrackOnly),
  );
  const audioTracks = mergeStoryboardCompositionItems(
    generated.audioTracks,
    baseline?.audioTracks || [],
    input.current?.audioTracks || [],
    (next, previous, current) =>
      mergeStoryboardCompositionFields(next, previous, current, [
        "audio",
        "startTime",
        "sourceStart",
        "kind",
        "volume",
        "fit",
        "loop",
        "fadeOut",
      ]),
  );
  const positions = new Map(input.storyboard.shots.map((shot, i) => [shot.id, i]));
  const oldClips = new Map(baseline?.clips.map(clip => [clip.id, clip]));
  const generatedById = new Map(generated.clips.map(clip => [clip.id, clip]));
  clips.forEach((clip, i) => {
    const generatedClip = generatedById.get(clip.id);
    if (!generatedClip) return;
    const current = currentClips.get(clip.id);
    const old = oldClips.get(clip.id);
    const transition = audioFirst
      ? storyboardAudioFirstTransition(input.storyboard, positions.get(clip.id)!, clips[i + 1]?.id, generatedClip.transitionToNext)
      : storyboardAudioCut(input.storyboard, positions.get(clip.id)!, clip, clips[i + 1], audioTracks.some(track => track.kind !== "music"));
    const manual = current && old && JSON.stringify(current.transitionToNext) !== JSON.stringify(old.transitionToNext);
    generatedClip.transitionToNext = transition;
    clip.transitionToNext = manual ? current.transitionToNext : transition;
  });
  return {
    ...generated,
    ...Object.fromEntries((["packaging","sfx_cues"] as const).filter(key => input.current?.[key] !== undefined && JSON.stringify(input.current[key]) !== JSON.stringify(baseline?.[key])).map(key => [key,input.current?.[key]])),
    clips: soundtrackOnly
      ? clips.map((clip) => ({
          ...clip,
          originalVolume: 0,
          speechTracks: [],
          subtitleTracks: [],
        }))
      : clips,
    audioTracks: soundtrackOnly
      ? audioTracks
          .filter((track) => track.id === STORYBOARD_SOUNDTRACK_ID)
          .map((track) => ({ ...track, volume: 1, kind: "music" as const }))
      : audioTracks,
    storyboardBaseline: {
      packaging:generated.packaging, sfx_cues:generated.sfx_cues,
      clips: generated.clips.map(finalizeStoryboardVideoClip),
      audioTracks: generated.audioTracks,
    },
  };
}

function defaultStoryboardCompositionPackaging(
  storyboard: StoryboardDocument,
  audioFirst: boolean,
): CanvasVideoComposition["packaging"] {
  if (!audioFirst) {
    return storyboard.packaging;
  }
  const suppressMVLyrics =
    storyboard.work_type === "mv" &&
    storyboard.production_plan?.subtitle_mode !== "auto";
  if (suppressMVLyrics) {
    if (storyboard.packaging && storyboard.packaging.template !== "mv_lyrics") {
      return storyboard.packaging;
    }
    return { template: "none", props: {} };
  }
  if (storyboard.packaging) {
    return storyboard.packaging;
  }
  const template =
    storyboard.work_type === "short_video" || storyboard.work_type === "mashup"
      ? "xhs_lifestyle"
      : storyboard.work_type === "promo"
        ? "variety_promo"
        : "mv_lyrics";
  return { template, props: {} };
}

function storyboardAudioFirstTransition(
  storyboard: StoryboardDocument,
  index: number,
  nextId: string | undefined,
  authored: VideoComposeClip["transitionToNext"],
): VideoComposeClip["transitionToNext"] {
  const incoming = storyboard.shots[index + 1];
  if (!nextId || !incoming || nextId !== incoming.id) {
    return authored;
  }
  const hasExplicitTransition = authored.type !== "none" || authored.durationMs > 0;
  const hasTimeJump = Boolean(incoming.continuity_state?.time_jump?.trim());
  const continues = Boolean(incoming.continue_previous) && !hasTimeJump;
  const matches = Boolean(incoming.match_previous) && !hasTimeJump;
  if (continues || matches) {
    const base: VideoComposeClip["transitionToNext"] = continues
      ? { type: "none", durationMs: 0, matchColor: true, seamlessContinuation: true }
      : { ...authored, matchColor: true };
    return base;
  }
  if (
    !hasExplicitTransition &&
    (storyboard.work_type === "mv" || storyboard.work_type === "reading") &&
    storyboardShotsChangedScene(storyboard, storyboard.shots[index], incoming)
  ) {
    return { type: "crossfade", durationMs: 350 };
  }
  return authored;
}

function storyboardShotsChangedScene(
  storyboard: StoryboardDocument,
  currentShot: StoryboardShot | undefined,
  nextShot: StoryboardShot | undefined,
): boolean {
  if (!currentShot || !nextShot) return false;
  const sceneIds = new Set(
    storyboard.materials
      .filter((material) => material.type === "scene")
      .map((material) => material.id),
  );
  if (sceneIds.size === 0) return false;
  const currentScenes = currentShot.material_ids.filter((id) => sceneIds.has(id));
  const nextScenes = nextShot.material_ids.filter((id) => sceneIds.has(id));
  if (currentScenes.length === 0 || nextScenes.length === 0) return false;
  return !currentScenes.some((id) => nextScenes.includes(id));
}

function storyboardAudioCut(storyboard: StoryboardDocument, index: number, clip: VideoComposeClip, next: VideoComposeClip | undefined, hasExternalVoice: boolean): VideoComposeClip["transitionToNext"] {
  const cut: VideoComposeClip["transitionToNext"] = { type: "none", durationMs: 0 };
  const incoming = storyboard.shots[index + 1];
  if (!next || next.id !== incoming?.id) return cut;
  if ((incoming.continue_previous || incoming.match_previous) && !incoming.continuity_state?.time_jump) cut.matchColor = true;
  if (incoming.continue_previous) cut.seamlessContinuation = true;
  if (!storyboardProductionPreservesClipAudio(storyboard) || hasExternalVoice ||
      (!incoming.match_previous && !incoming.continue_previous) || incoming.continuity_state?.time_jump) return cut;
  if ([clip, next].some(item => item.duration < 1 || item.sourceStart || item.originalVolume <= 0 || item.adrAlign || item.speechTracks.length ||
      videoComposeMediaReferenceKey(item.visualVideo) !== videoComposeMediaReferenceKey(item.originalAudioSource))) return cut;
  cut.carryRoomTone = true;
  if (!incoming.continue_previous && !incoming.handoff?.match_action) {
    const hasPreviousDialogue = storyboard.shots[index].speech.some(line => line.kind === "dialogue" && line.text.trim());
    const hasQuietOpening = incoming.speech.every(line => !line.text.trim() || line.start_time >= 0.4);
    if (!incoming.handoff?.sound_lead_ms && hasQuietOpening && hasPreviousDialogue) {
      return { ...cut, reactionCut: true };
    }
    const lead = storyboardSoundLeadMs(storyboard, index);
    if (incoming.handoff?.sound_cue && lead >= 100 && lead <= 900) return { ...cut, soundLeadMs: lead };
  }
  return { ...cut, matchAmbientLevel: true };
}

function mergeStoryboardVideoClip(
  next: VideoComposeClip,
  previous: VideoComposeClip | undefined,
  current: VideoComposeClip,
  soundtrackOnly: boolean,
): VideoComposeClip {
  const merged = mergeStoryboardCompositionFields(next, previous, current, [
    "title",
    "visualVideo",
    "originalAudioSource",
    "sourceStart",
    "flash_in",
    "color_grade",
    "duration",
    "originalVolume",
    "useOriginalVideo",
  ]);
  merged.speechTracks = soundtrackOnly
    ? []
    : mergeStoryboardCompositionItems(
        next.speechTracks,
        previous?.speechTracks || [],
        current.speechTracks,
        (track, oldTrack, currentTrack) =>
          mergeStoryboardCompositionFields(track, oldTrack, currentTrack, [
            "audio",
            "startTime",
            "sourceStart",
            "fit",
            "kind",
            "characterId",
            "text",
            "volume",
          ]),
      );
  merged.subtitleTracks = mergeStoryboardCompositionItems(next.subtitleTracks, previous?.subtitleTracks || [], current.subtitleTracks, (track, old, edited) => mergeStoryboardCompositionFields(track, old, edited, ["text", "startTime", "endTime", "source", "speechId"]));
  return finalizeStoryboardVideoClip(merged);
}

/** 先完成时长适配和手工编辑合并，再为无配音字幕补齐最终时间。 */
function finalizeStoryboardVideoClip(clip: VideoComposeClip): VideoComposeClip {
  const finalized = {
    ...clip,
    subtitleTracks: storyboardCompositionSubtitles(
      clip.subtitleTracks,
      clip.speechTracks,
      clip.duration,
    ),
  };
  return {
    ...finalized,
    blockingIssues: videoComposeClipBlockingIssues(finalized),
  };
}

/** 只更新仍等于上次生成值的字段，用户清空引用也属于编辑。 */
function mergeStoryboardCompositionFields<T>(
  next: T,
  previous: T | undefined,
  current: T,
  fields: (keyof T)[],
): T {
  if (!previous) return next;
  const merged = { ...next };
  for (const field of fields) {
    if (JSON.stringify(current[field]) !== JSON.stringify(previous[field])) {
      merged[field] = current[field];
    }
  }
  return merged;
}

/** 生成 ID 的消失是删除；不属于生成基线的 ID 是手动新增。顺序由当前草稿保持。 */
function mergeStoryboardCompositionItems<T extends { id: string }>(
  next: T[],
  previous: T[],
  current: T[],
  merge: (next: T, previous: T | undefined, current: T) => T,
): T[] {
  const previousById = new Map(previous.map((item) => [item.id, item]));
  const currentById = new Map(current.map((item) => [item.id, item]));
  const nextIds = new Set(next.map((item) => item.id));
  const generated = next.flatMap((item) => {
    const old = previousById.get(item.id);
    const edited = currentById.get(item.id);
    if (old && !edited) return [];
    return [merge(item, old, edited || item)];
  });
  const manual = current.filter(
    (item) => !previousById.has(item.id) && !nextIds.has(item.id),
  );
  return orderItemsByIds(
    [...generated, ...manual],
    current.map((item) => item.id),
    (item) => item.id,
  );
}

function storyboardSoundtrackTracks(
  storyboard: StoryboardDocument,
): VideoComposeGlobalAudioTrack[] {
  const soundtrack = storyboard.references.find(
    (reference) => reference.purpose === "soundtrack",
  );
  if (!soundtrack) return [];
  const assetId = Number(soundtrack.asset_id || 0);
  const versionId = Number(soundtrack.version_id || 0);
  return [
    {
      id: STORYBOARD_SOUNDTRACK_ID,
      ...(assetId > 0 && versionId > 0
        ? {
            audio: { assetId, versionId, label: soundtrack.label || "主音轨" },
          }
        : {}),
      startTime: 0,
      sourceStart: (storyboard.storyboard_range_start_ms || 0) / 1000,
      kind: storyboardUsesAudioFirst(storyboard.work_type) && storyboard.work_type !== "mv" ? "narration" : "music",
      volume: storyboardUsesAudioFirst(storyboard.work_type) ? 1 : 0.35,
      fit: "trim",
      loop: false,
      fadeOut: isStoryboardSoundtrackSegment(storyboard) ? 0 : 1,
    },
  ];
}

function storyboardNarrationTracks(
  storyboard: StoryboardDocument,
  sourceNodeId: string,
  nodes: SpaceCanvasNode[],
): VideoComposeGlobalAudioTrack[] {
  if (!storyboardProductionIncludesVoice(storyboard)) return [];
  const voiceMode = storyboard.production_plan.voice_mode;
  const items =
    voiceMode === "narration"
      ? (() => {
          let elapsed = 0;
          const result: Array<{ speech: StoryboardSpeech; startTime: number }> = [];
          for (const shot of storyboard.shots) {
            for (const speech of shot.speech) {
              if (speech.text.trim()) {
                result.push({
                  speech,
                  startTime: elapsed + speech.start_time,
                });
              }
            }
            elapsed += shot.duration;
          }
          return result;
        })()
      : storyboardNarrationSpeech(storyboard);
  return items.map(({ speech, startTime }) => {
    const masterId = storyboardSpeechMasterItemID(storyboard, speech);
    const masterAudio = assetReference(findStoryboardItemNode(nodes, sourceNodeId, "speech", masterId));
    const directAudio = assetReference(
      findStoryboardItemNode(nodes, sourceNodeId, "speech", speech.id),
    );
    const audio = masterAudio
      ? { ...masterAudio, slicedLineId: speech.id }
      : directAudio;
    return {
      id: speech.id,
      ...(audio ? { audio } : {}),
      speechMasterId: masterId,
      startTime,
      sourceStart: 0,
      kind: "narration",
      volume: 1,
      fit: "strict",
      loop: false,
      fadeOut: 0,
    };
  });
}

function isStoryboardSoundtrackSegment(storyboard: StoryboardDocument) {
  const startMs = storyboard.storyboard_range_start_ms;
  const endMs = storyboard.storyboard_range_end_ms;
  const durationMs = storyboard.storyboard_soundtrack_duration_ms;
  return (
    startMs != null &&
    endMs != null &&
    durationMs != null &&
    (startMs > 0 || endMs < durationMs)
  );
}

function fitStoryboardTimeline(
  clips: VideoComposeClip[],
  targetDurationMs?: number,
) {
  if (!targetDurationMs || targetDurationMs <= 0 || clips.length === 0) {
    return clips;
  }
  const rawDurationMs = Math.round(
    clips.reduce((total, clip) => total + clip.duration, 0) * 1000,
  );
  // Authored overlaps are part of the cut, not spare time that can be removed.
  const transitionDurationMs = clips.reduce((total, clip, index) =>
    total + (index < clips.length - 1 && clip.transitionToNext.type !== "none"
      ? clip.transitionToNext.durationMs
      : 0), 0);
  const trimDurationMs =
    rawDurationMs - transitionDurationMs - targetDurationMs;
  if (trimDurationMs <= 0) {
    return clips;
  }
  const lastIndex = clips.length - 1;
  const lastClip = clips[lastIndex];
  const duration = lastClip.duration - trimDurationMs / 1000;
  if (duration <= 0) {
    return clips;
  }
  return [...clips.slice(0, lastIndex), { ...lastClip, duration }];
}

function storyboardVideoClip(input: {
  storyboard: StoryboardDocument;
  sourceNodeId: string;
  nodes: SpaceCanvasNode[];
  shot: StoryboardShot;
  index: number;
  current?: VideoComposeClip;
}): VideoComposeClip {
  const originalNode = findStoryboardItemNode(
    input.nodes,
    input.sourceNodeId,
    "shot",
    input.shot.id,
  );
  const originalVideo = assetReference(originalNode);
  const useOriginalVideo = Boolean(input.current?.useOriginalVideo);
  const usesSeparateVoice = storyboardProductionIncludesVoice(input.storyboard);
  const voiceMode = input.storyboard.production_plan.voice_mode;
  const speechTracks =
    usesSeparateVoice && voiceMode === "dialogue"
      ? input.shot.speech
          .filter((speech) => speech.kind === "dialogue" && speech.text.trim())
          .map((speech) =>
            storyboardSpeechTrack(
              input.storyboard,
              input.nodes,
              input.sourceNodeId,
              speech,
            ),
          )
      : [];
  const hasVisibleDialogue =
    usesSeparateVoice &&
    voiceMode === "dialogue" &&
    input.shot.speech.some(
      (speech) =>
        speech.kind === "dialogue" &&
        speech.speaker_mode !== "offscreen" &&
        Boolean(speech.text.trim()),
    );
  const visualVideo = originalVideo;
  const preserveClipAudio = storyboardProductionPreservesClipAudio(input.storyboard);
  const edit = input.shot.edit;
  const authoredTransition = {type:edit?.transition_type ?? input.shot.transition_type ?? "none", durationMs:edit?.transition_duration_ms ?? input.shot.transition_duration_ms ?? 0};
  const storyboardTransition = storyboardUsesAudioFirst(input.storyboard.work_type)
    ? storyboardAudioFirstTransition(
        input.storyboard,
        input.index,
        input.storyboard.shots[input.index + 1]?.id,
        authoredTransition,
      )
    : authoredTransition;
  const overlap = input.index + 1 < input.storyboard.shots.length && storyboardTransition.type !== "none" ? storyboardTransition.durationMs / 1000 : 0;

  const clip: VideoComposeClip = {
    id: input.shot.id,
    title: `镜头 ${input.shot.order || input.index + 1}`,
    ...(visualVideo ? { visualVideo } : {}),
    ...(originalVideo ? { originalAudioSource: originalVideo } : {}),
    duration: input.shot.duration_sec == null ? input.shot.duration : input.shot.duration_sec + overlap,
    color_grade:edit?.color_grade, flash_in:edit?.flash_in,
    originalVolume: edit?.ambience_gain ?? (preserveClipAudio ? 1 : 0),
    ...(hasVisibleDialogue ? { adrAlign: true } : {}),
    speechTracks,
    subtitleTracks: [],
    useOriginalVideo,
    blockingIssues: [],
    transitionToNext: storyboardTransition,
  };
  return {
    ...clip,
    blockingIssues: videoComposeClipBlockingIssues(clip),
  };
}

/** 没有配音的文本字幕沿用分镜起点，显示至下一条字幕或镜头结束。 */
function storyboardCompositionSubtitles(
  tracks: VideoComposeSubtitleTrack[],
  speechTracks: VideoComposeSpeechTrack[],
  duration: number,
): VideoComposeSubtitleTrack[] {
  return tracks.map((track) => {
    if (
      !track.speechId ||
      speechTracks.some((speech) => speech.id === track.speechId)
    ) {
      return track;
    }
    const { speechId: _, ...subtitle } = track;
    const nextStart = Math.min(
      duration,
      ...tracks
        .filter((next) => next.startTime > track.startTime)
        .map((next) => next.startTime),
    );
    return { ...subtitle, endTime: track.endTime ?? nextStart };
  });
}

function storyboardSpeechTrack(
  storyboard: StoryboardDocument,
  nodes: SpaceCanvasNode[],
  sourceNodeId: string,
  speech: StoryboardSpeech,
): VideoComposeSpeechTrack {
  const masterId = storyboardSpeechMasterItemID(storyboard, speech);
  const masterNode = findStoryboardItemNode(
    nodes,
    sourceNodeId,
    "speech",
    masterId,
  );
  const directNode = findStoryboardItemNode(
    nodes,
    sourceNodeId,
    "speech",
    speech.id,
  );
  const masterAudio = assetReference(masterNode);
  const audio = masterAudio
    ? { ...masterAudio, slicedLineId: speech.id }
    : assetReference(directNode);
  return {
    id: speech.id,
    ...(audio ? { audio } : {}),
    speechMasterId: masterId,
    preNormalized: true,
    startTime: speech.start_time,
    sourceStart: 0,
    fit: "strict",
    kind: speech.kind,
    ...(speech.character_id ? { characterId: speech.character_id } : {}),
    text: speech.text,
    volume: 1,
  };
}

function findStoryboardItemNode(
  nodes: SpaceCanvasNode[],
  sourceNodeId: string,
  itemType: "shot" | "speech" | "subtitle",
  itemId: string,
) {
  return nodes.find(
    (node) =>
      node.storyboardItem?.sourceNodeId === sourceNodeId &&
      node.storyboardItem.itemType === itemType &&
      node.storyboardItem.itemId === itemId,
  );
}

function assetReference(
  node?: SpaceCanvasNode,
): VideoComposeAssetReference | undefined {
  const resultAssetId = Number(node?.resultRef?.asset_id || 0);
  const resultVersionId = Number(node?.resultRef?.version_id || 0);
  const assetId =
    resultAssetId && resultVersionId
      ? resultAssetId
      : Number(node?.asset?.id || 0);
  const versionId =
    resultAssetId && resultVersionId
      ? resultVersionId
      : Number(node?.asset?.version_id || node?.asset?.version?.id || 0);
  if (!assetId || !versionId) {
    return undefined;
  }
  return {
    assetId,
    versionId,
    label: node?.title || "素材",
  };
}
