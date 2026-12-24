export const STORYBOARD_FRAME_PLAN_VERSION = 15;

export const STORYBOARD_SHOT_IMAGE_MODES = [
  "first_frame",
  "last_frame",
  "first_last",
  "next_first",
  "references",
  "none",
] as const;

export type StoryboardShotImageMode =
  (typeof STORYBOARD_SHOT_IMAGE_MODES)[number];

export const DEFAULT_STORYBOARD_SHOT_IMAGE_MODE: StoryboardShotImageMode =
  "first_frame";

export function normalizeStoryboardVideoFrameMode(value: unknown): "first_last" | "first_frame" {
  return value === "first_last" ? "first_last" : "first_frame";
}

export const STORYBOARD_SHOT_IMAGE_MODE_LABELS: Record<
  StoryboardShotImageMode,
  string
> = {
  first_frame: "首帧",
  last_frame: "尾帧",
  first_last: "首尾帧",
  next_first: "首帧 → 下一镜首帧",
  references: "参考图组",
  none: "无参考图",
};

export type StoryboardFrameRole = "start" | "end";

export type StoryboardFrameMediaItem = {
  frameRole: StoryboardFrameRole;
  mediaIndex: number;
};

export type StoryboardImageSequenceFrame = {
  title: string;
  description: string;
  prompt: string;
};

type StoryboardFramePlanShot = {
  id: string;
  scene_index?: unknown;
  camera_setup_id?: string;
  match_previous?: boolean;
  continue_previous?: boolean;
  frame_plan?:{start_material_ids:readonly string[]; camera_anchor_shot_id?: string};
  opening_hidden_props?: readonly string[];
  entering_material_ids?: readonly string[];
  handoff?: { match_action?: boolean };
  continuity_state?: { time_jump?: string };
  material_ids?: readonly string[];
  reference_keys?: readonly string[];
};

export type StoryboardFrameReferencePlan = {
  anchorID: string;
  anchorFrameRole: StoryboardFrameRole | "";
  anchorShotIndex: number;
  materialIDs: string[];
  referenceKeys: string[];
  includeGlobalReferences: boolean;
};

export function normalizeStoryboardFramePlanVersion(value: unknown) {
  const version = Number(value);
  return Number.isInteger(version) && version > 0 ? version : undefined;
}

export function storyboardFramePlanVersionForSync(
  currentVersion: unknown,
  materialize: boolean,
) {
  const normalizedVersion = normalizeStoryboardFramePlanVersion(currentVersion);
  return materialize
    ? Math.max(normalizedVersion || 0, STORYBOARD_FRAME_PLAN_VERSION)
    : normalizedVersion;
}

export function parseStoryboardFrameRole(
  value: unknown,
): StoryboardFrameRole | undefined {
  return value === "start" || value === "end" ? value : undefined;
}

export function storyboardFrameRole(value: unknown): StoryboardFrameRole {
  return parseStoryboardFrameRole(value) || "start";
}

export function storyboardFrameMediaUsage(role: unknown) {
  return storyboardFrameRole(role) === "end" ? "lastFrame" : "firstFrame";
}

export function normalizeStoryboardShotImageMode(
  value: unknown,
): StoryboardShotImageMode {
  return (
    parseStoryboardShotImageMode(value) || DEFAULT_STORYBOARD_SHOT_IMAGE_MODE
  );
}

export function parseStoryboardShotImageMode(
  value: unknown,
): StoryboardShotImageMode | undefined {
  return STORYBOARD_SHOT_IMAGE_MODES.includes(value as StoryboardShotImageMode)
    ? (value as StoryboardShotImageMode)
    : undefined;
}

export function storyboardFrameMediaItemsForMode(
  mode: StoryboardShotImageMode,
): StoryboardFrameMediaItem[] {
  switch (mode) {
    case "first_frame":
      return [{ frameRole: "start", mediaIndex: 1 }];
    case "last_frame":
      return [{ frameRole: "end", mediaIndex: 1 }];
    case "first_last":
      return storyboardFramePairMediaItems();
    default:
      return [];
  }
}

export function storyboardShotFrameItemID(shotID: string, role: StoryboardFrameRole) {
  return role + ":" + shotID;
}

function framePlanText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function storyboardFramePairMediaItems(): StoryboardFrameMediaItem[] {
  return [
    { frameRole: "start", mediaIndex: 1 },
    { frameRole: "end", mediaIndex: 2 },
  ];
}

export function normalizeStoryboardFrameMediaItems(
  value: unknown,
): StoryboardFrameMediaItem[] {
  if (!Array.isArray(value)) {
    return [];
  }
  const result: StoryboardFrameMediaItem[] = [];
  const usedRoles = new Set<StoryboardFrameRole>();
  const usedIndexes = new Set<number>();
  for (const candidate of value) {
    if (
      !candidate ||
      typeof candidate !== "object" ||
      Array.isArray(candidate)
    ) {
      continue;
    }
    const row = candidate as Record<string, unknown>;
    const frameRole = parseStoryboardFrameRole(row.frameRole ?? row.frame_role);
    const mediaIndex = Number(row.mediaIndex ?? row.media_index);
    if (
      !frameRole ||
      !Number.isInteger(mediaIndex) ||
      mediaIndex <= 0 ||
      usedRoles.has(frameRole) ||
      usedIndexes.has(mediaIndex)
    ) {
      continue;
    }
    usedRoles.add(frameRole);
    usedIndexes.add(mediaIndex);
    result.push({ frameRole, mediaIndex });
  }
  return result.sort((left, right) => left.mediaIndex - right.mediaIndex);
}

export function normalizeStoryboardImageSequenceFrames(
  value: unknown,
): StoryboardImageSequenceFrame[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .map((raw) => {
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        return undefined;
      }
      const row = raw as Record<string, unknown>;
      const prompt = framePlanText(row.prompt);
      if (!prompt) {
        return undefined;
      }
      const title = framePlanText(row.title);
      return {
        title: title || "画面",
        description: framePlanText(row.description) || title || prompt,
        prompt,
      };
    })
    .filter((frame): frame is StoryboardImageSequenceFrame => Boolean(frame));
}

export function storyboardFrameMediaIndex(
  items: readonly StoryboardFrameMediaItem[] | undefined,
  role: StoryboardFrameRole,
) {
  return items?.find((item) => item.frameRole === role)?.mediaIndex || 0;
}

type StoryboardBoundFrame = { shotId: string; shotIndex: number; role: StoryboardFrameRole };

/** 规划图归属；续拍视频运行时从前镜视频取末帧，不直接绑定此规划尾图。null 表示承接上一章节。 */
export function storyboardVideoFrameBindings(
  shots: readonly { id: string; continue_previous: boolean }[],
  index: number,
  continuesChapter: boolean,
): { start: StoryboardBoundFrame | null; end: StoryboardBoundFrame } {
  const shot = shots[index];
  const previous = shot.continue_previous ? shots[index - 1] : undefined;
  return {
    start: index === 0 && continuesChapter ? null
      : previous ? { shotId: previous.id, shotIndex: index - 1, role: "end" }
      : { shotId: shot.id, shotIndex: index, role: "start" },
    end: { shotId: shot.id, shotIndex: index, role: "end" },
  };
}

export function storyboardFrameReferencePlan(
  shots: StoryboardFramePlanShot[],
  index: number,
  role: StoryboardFrameRole,
  materials: readonly { id: string; type: string }[],
): StoryboardFrameReferencePlan {
  const shot = shots[index];
  const anchor = storyboardFrameAnchor(shots, index, role, materials);
  const opening = uniqueFrameSourceKeys(shot?.frame_plan?.start_material_ids ?? shot?.material_ids).filter(
    id => !shot?.opening_hidden_props?.includes(id) && !shot?.entering_material_ids?.includes(id),
  );
  if (!shot || !anchor) {
    return {
      anchorID: "",
      anchorFrameRole: "",
      anchorShotIndex: -1,
      materialIDs: role === "start" ? opening.filter(id => shot?.frame_plan || !shot?.match_previous ||
        !shots[index-1]?.material_ids?.includes(id) || !materials.some(m => m.id === id && m.type === "prop")) : uniqueFrameSourceKeys(shot?.material_ids),
      referenceKeys: uniqueFrameSourceKeys(shot?.reference_keys),
      includeGlobalReferences: true,
    };
  }

  const anchorShot = shots[anchor.shotIndex];
  return {
    anchorID: anchor.id,
    anchorFrameRole: anchor.frameRole,
    anchorShotIndex: anchor.shotIndex,
    // A close-up may not show the whole subject or environment. A new
    // framing still needs the current identity, prop and scene references.
    materialIDs: role === "start" ? opening : frameSourceKeyDifference(shot.material_ids, opening),
    referenceKeys: role === "start"
      ? uniqueFrameSourceKeys(shot.reference_keys)
      : frameSourceKeyDifference(shot.reference_keys, anchorShot?.reference_keys),
    includeGlobalReferences: false,
  };
}

function storyboardFrameAnchor(
  shots: readonly StoryboardFramePlanShot[],
  index: number,
  role: StoryboardFrameRole,
  materials?: readonly { id: string; type: string }[],
) {
  const shot = shots[index];
  if (!shot) {
    return undefined;
  }
  if (role === "end") {
    if (index > 0 && shot.continue_previous) {
      return undefined;
    }
    return { id: shot.id, shotIndex: index, frameRole: "start" as const };
  }
  if (role === "start" && index > 0 && shot.match_previous && !shot.continue_previous) {
    const plannedAnchorID = (shot.frame_plan?.camera_anchor_shot_id || "").trim();
    if (plannedAnchorID) {
      const anchorIndex = shots.findIndex((item, itemIdx) => itemIdx < index && item.id === plannedAnchorID && !item.continue_previous);
      if (anchorIndex >= 0) {
        return { id: plannedAnchorID, shotIndex: anchorIndex, frameRole: "start" as const };
      }
    }
    const setupID = (shot.camera_setup_id || "").trim();
    if (setupID) {
      const prevID = shots[index - 1]?.id || "";
      const sceneIDs = new Set(
        (shot.material_ids || []).filter((id) => materials?.some((m) => m.id === id && m.type === "scene")),
      );
      let anchorIndex = -1;
      for (let i = index - 1; i >= 0; i--) {
        const candidate = shots[i];
        if (sceneIDs.size > 0) {
          const candidateScenes = (candidate.material_ids || []).filter((id) =>
            materials?.some((m) => m.id === id && m.type === "scene"),
          );
          if (candidateScenes.length > 0 && !candidateScenes.some((id) => sceneIDs.has(id))) {
            break;
          }
        }
        if (
          !candidate.continue_previous &&
          candidate.id !== prevID &&
          (candidate.camera_setup_id || "").trim() === setupID
        ) {
          anchorIndex = i;
          break;
        }
        if ((candidate.continuity_state?.time_jump || "").trim()) break;
      }
      if (anchorIndex >= 0) {
        return { id: shots[anchorIndex].id, shotIndex: anchorIndex, frameRole: "start" as const };
      }
    }
  }
  return undefined;
}

function frameSourceKeyDifference(
  current: readonly string[] | undefined,
  inherited: readonly string[] | undefined,
) {
  const inheritedKeys = new Set(uniqueFrameSourceKeys(inherited));
  return uniqueFrameSourceKeys(current).filter(
    (key) => !inheritedKeys.has(key),
  );
}

function uniqueFrameSourceKeys(values: readonly string[] | undefined) {
  return [
    ...new Set((values || []).map((value) => value.trim()).filter(Boolean)),
  ];
}
