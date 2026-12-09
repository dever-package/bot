import {
  parseStoryboardOutput,
  isStoryboardConfirmed,
  storyboardProductionIncludesSubtitles,
  storyboardProductionIncludesVoice,
  storyboardProductionUsesNativeAudio,
  storyboardUsesSoundtrackOnlyAudio,
  storyboardNarrationSpeech,
  storyboardSoundLeadMs,
  type StoryboardDocument,
  type StoryboardShot,
  type StoryboardSpeech,
} from "./space-storyboard";
import { storyboardSpeechMasterItemID } from "./space-storyboard-derived-specs";
import { orderItemsByIds } from "./space-ordered-list";
import {
  asPlainRecord as recordValue,
  trimmedString as textValue,
} from "../shared/structured-json";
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
  const generated = normalizeVideoComposition({
    version: 3,
    clips: fitStoryboardTimeline(
      generatedClips,
      input.storyboard.timeline_duration_ms,
    ),
    audioTracks: [
      ...storyboardSoundtrackTracks(input.storyboard),
      ...storyboardNarrationTracks(input.storyboard, input.sourceNodeId, input.nodes),
    ],
    settings: input.current?.settings || { resolution: "auto", fps: 0 },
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
    const transition = storyboardAudioCut(input.storyboard, positions.get(clip.id)!, clip, clips[i + 1], audioTracks.some(track => track.kind !== "music"));
    const manual = current && old && JSON.stringify(current.transitionToNext) !== JSON.stringify(old.transitionToNext);
    generatedClip.transitionToNext = transition;
    clip.transitionToNext = manual ? current.transitionToNext : transition;
  });
  return {
    ...generated,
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
      clips: generated.clips.map(finalizeStoryboardVideoClip),
      audioTracks: generated.audioTracks,
    },
  };
}

function storyboardAudioCut(storyboard: StoryboardDocument, index: number, clip: VideoComposeClip, next: VideoComposeClip | undefined, hasExternalVoice: boolean): VideoComposeClip["transitionToNext"] {
  const cut: VideoComposeClip["transitionToNext"] = { type: "none", durationMs: 0 };
  const incoming = storyboard.shots[index + 1];
  if (!next || next.id !== incoming?.id) return cut;
  if (incoming.continue_previous) cut.seamlessContinuation = true;
  if (!storyboardProductionUsesNativeAudio(storyboard) || hasExternalVoice || (!incoming.match_previous && !incoming.continue_previous)) return cut;
  if ([clip, next].some(item => item.duration < 1 || item.sourceStart || item.originalVolume <= 0 || item.adrAlign || item.speechTracks.length ||
      videoComposeMediaReferenceKey(item.visualVideo) !== videoComposeMediaReferenceKey(item.originalAudioSource))) return cut;
  cut.carryRoomTone = true;
  if (!incoming.continue_previous && !incoming.handoff?.match_action) {
    if (incoming.handoff?.reaction_cut) return { ...cut, reactionCut: true };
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
      kind: "music",
      volume: storyboardUsesSoundtrackOnlyAudio(storyboard) ? 1 : 0.35,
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
  const masterNode = findStoryboardItemNode(
    nodes,
    sourceNodeId,
    "speech",
    "master:narration",
  );
  const masterAudio = assetReference(masterNode);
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
    const directAudio = assetReference(
      findStoryboardItemNode(nodes, sourceNodeId, "speech", speech.id),
    );
    const audio = masterAudio
      ? { ...masterAudio, slicedLineId: speech.id }
      : directAudio;
    return {
      id: speech.id,
      ...(audio ? { audio } : {}),
      speechMasterId: "master:narration",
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
  const subtitleTracks = storyboardProductionIncludesSubtitles(input.storyboard)
    ? storyboardSubtitleTracks(input.nodes, input.sourceNodeId, input.shot.id)
    : [];
  const visualVideo = originalVideo;
  const nativeAudio = storyboardProductionUsesNativeAudio(input.storyboard);
  const storyboardTransition = {
    type: "none" as const,
    durationMs: 0,
  };

  const clip: VideoComposeClip = {
    id: input.shot.id,
    title: `镜头 ${input.shot.order || input.index + 1}`,
    ...(visualVideo ? { visualVideo } : {}),
    ...(originalVideo ? { originalAudioSource: originalVideo } : {}),
    duration: input.shot.duration,
    originalVolume: nativeAudio ? 1 : 0,
    ...(hasVisibleDialogue ? { adrAlign: true } : {}),
    speechTracks,
    subtitleTracks,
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

function storyboardSubtitleTracks(
  nodes: SpaceCanvasNode[],
  sourceNodeId: string,
  shotId: string,
): VideoComposeSubtitleTrack[] {
  const node = findStoryboardItemNode(nodes, sourceNodeId, "subtitle", shotId);
  const output = recordValue(node?.resultOutput);
  const tracks = Array.isArray(output.tracks) ? output.tracks : [];
  return tracks.flatMap((value): VideoComposeSubtitleTrack[] => {
    const track = recordValue(value);
    const id = textValue(track.id);
    const text = textValue(track.text);
    if (!id || !text) {
      return [];
    }
    const endTime = numberValue(track.end_time ?? track.endTime);
    const speechId = textValue(track.speech_id ?? track.speechId);
    return [
      {
        id,
        text,
        startTime: Math.max(
          0,
          numberValue(track.start_time ?? track.startTime),
        ),
        ...(endTime > 0 ? { endTime } : {}),
        ...(speechId ? { speechId } : {}),
        source: textValue(track.source) === "speech" ? "speech" : "caption",
      },
    ];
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

function numberValue(value: unknown) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}
