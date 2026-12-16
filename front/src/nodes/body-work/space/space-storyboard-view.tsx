import { SpeechControls } from "./space-speech-settings";
import { ScreenplayScenes } from "./space-screenplay";
import { storyboardSettingSource } from "./space-story-setting-reference";
import type { SpaceCanvasEdge } from "./types";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
  type ReactNode,
} from "react";
import { BookOpenText, Check, Copy, Loader2 } from "lucide-react";
import {
  MAX_STORYBOARD_SHOTS,
  STORYBOARD_ASPECT_RATIOS,
  STORYBOARD_VISUAL_MODES,
  STORYBOARD_VISUAL_MODE_LABELS,
  STORYBOARD_VOICE_MODES,
  STORYBOARD_VOICE_MODE_LABELS,
  createStoryboardMaterial,
  createStoryboardShot,
  isStoryboardConfirmed,
  normalizeStoryboardOrder,
  parseStoryboardOutput,
  reconcileStoryboardContinuity,
  storyboardContentSummary,
  storyboardMaterialUsage,
  storyboardTotalDuration, storyboardUsesAudioFirst,
  storyboardVoiceModeUsesExternalTTS,
  withStoryboardStylePrompt,
  type StoryboardDocument,
  type StoryboardMaterial,
  type StoryboardMaterialType,
  type StoryboardEditorFocus,
  type StoryboardShot,
  type StoryboardVoiceMode,
} from "./space-storyboard";
import {
  moveOrderedItemById,
  orderItemsByIds,
  sameOrderedIds,
} from "./space-ordered-list";
import {
  reconcileCanvasReferenceContent,
  type CanvasReferenceTarget,
} from "./space-reference-content";
import type {
  ComposerAssetItem,
  PowerParamOption,
  SpaceCanvasNode,
  StoryboardReferencePurposeSpec,
  StoryboardWorkTypeSpec,
} from "./types";
import { useCanvasReferenceAdapter } from "./space-reference-editor";
import { StoryboardShotList } from "./space-storyboard-shot-card";
import type { StoryboardPromptVersion } from "./space-storyboard-shot-request";
import type { StoryboardWorkspaceGroupData } from "./space-node-runtime";
import { StoryboardMaterialDialog } from "./space-storyboard-material-dialog";
import { StoryboardReferencePanel } from "./space-storyboard-reference-panel";
import { SpaceTooltip } from "./space-tooltip";
import {
  cloneStoryboardShot,
  STORYBOARD_REFERENCE_FIELDS,
} from "./space-storyboard-shot-edit";
import "./space-storyboard-view.css";
import type { StoryboardWorkspaceSettings } from "./space-storyboard-workspace";

export type StoryboardSaveStatus = "saved" | "typing" | "saving" | "error";
export type StoryboardWorkflowAction = "" | "confirming" | "revising" | "generating_shot";

const EMPTY_REFERENCE_ITEMS: ComposerAssetItem[] = [];
const EMPTY_CANVAS_NODES: SpaceCanvasNode[] = [];
const EMPTY_WORK_TYPE_SPECS: StoryboardWorkTypeSpec[] = [];
const EMPTY_PURPOSE_SPECS: StoryboardReferencePurposeSpec[] = [];

export function StoryboardView({
  storyboard,
  editable = false,
  disabled = false,
  onSave,
  onChange,
  onConfirm,
  onCreateRevision,
  onGenerateShot,
  onSaveShotEdit,
  loadVoiceOptions,
  promptVersion,
  productionGroups,
  workflowAction = "",
  saveStatus: externalSaveStatus,
  showSaveStatus = true,
  showMetrics = true,
  referenceItems = EMPTY_REFERENCE_ITEMS,
  storyboardSourceNodeId = "",
  canvasNodes = EMPTY_CANVAS_NODES,
  canvasEdges = [],
  workTypeSpecs = EMPTY_WORK_TYPE_SPECS,
  purposeSpecs = EMPTY_PURPOSE_SPECS,
  focus,
  renderWorkspace,
}: {
  storyboard: StoryboardDocument;
  editable?: boolean;
  disabled?: boolean;
  onSave?: (storyboard: StoryboardDocument) => Promise<void>;
  onChange?: (storyboard: StoryboardDocument) => void;
  onConfirm?: () => void | Promise<void>;
  onCreateRevision?: () => void | Promise<void>;
  onGenerateShot?: (
    storyboard: StoryboardDocument,
    shotId: string,
    instruction: string,
  ) => Promise<void>;
  onSaveShotEdit?: (storyboard: StoryboardDocument) => Promise<void>;
  loadVoiceOptions?: () => Promise<PowerParamOption[]>;
  promptVersion?: StoryboardPromptVersion;
  productionGroups?: StoryboardWorkspaceGroupData[];
  workflowAction?: StoryboardWorkflowAction;
  saveStatus?: StoryboardSaveStatus;
  showSaveStatus?: boolean;
  showMetrics?: boolean;
  referenceItems?: ComposerAssetItem[];
  storyboardSourceNodeId?: string;
  canvasNodes?: SpaceCanvasNode[];
  canvasEdges?: SpaceCanvasEdge[];
  workTypeSpecs?: StoryboardWorkTypeSpec[];
  purposeSpecs?: StoryboardReferencePurposeSpec[];
  focus?: StoryboardEditorFocus;
  renderWorkspace?: (script: ReactNode, settings: StoryboardWorkspaceSettings, overview: ReactNode) => ReactNode;
}) {
  const externalSignature = useMemo(
    () => JSON.stringify(storyboard),
    [storyboard],
  );
  const [internalDraft, setInternalDraft] = useState(storyboard);
  const [saveStatus, setSaveStatus] = useState<StoryboardSaveStatus>("saved");
  const [editingMaterialId, setEditingMaterialId] = useState("");
  const [creatingMaterial, setCreatingMaterial] =
    useState<StoryboardMaterial | null>(null);
  const [draggedShotId, setDraggedShotId] = useState("");
  const [dragOverShotId, setDragOverShotId] = useState("");
  const [dragOrder, setDragOrder] = useState<string[]>([]);
  const [dragPlacement, setDragPlacement] = useState<"before" | "after">(
    "before",
  );
  const storyboardRootRef = useRef<HTMLElement>(null);
  const draggedShotIdRef = useRef("");
  const dragOrderRef = useRef<string[]>([]);
  const shotRectsRef = useRef<Map<string, DOMRect>>(new Map());
  const reorderAnimationsRef = useRef<Map<string, Animation>>(new Map());
  const draftRef = useRef(storyboard);
  const dirtyRef = useRef(false);
  const revisionRef = useRef(0);
  const externalSignatureRef = useRef(externalSignature);
  const saveTimerRef = useRef<number | null>(null);
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());
  const mountedRef = useRef(true);
  const controlled = Boolean(onChange);
  const draft = controlled ? storyboard : internalDraft;
  const workTypeName = workTypeSpecs.find(
    (spec) => spec.key === draft.work_type,
  )?.name;
  const confirmed = isStoryboardConfirmed(draft);
  const sharedSetting = storyboardSettingSource(canvasNodes, canvasEdges, storyboardSourceNodeId);
  const canEditScript =
    editable &&
    !disabled &&
    !confirmed &&
    Boolean(onChange || onSave);
  const canEdit = canEditScript && !workflowAction;
  const canAutoSave = canEdit && !controlled && Boolean(onSave);
  const referenceAdapter = useCanvasReferenceAdapter(referenceItems);
  const editingMaterial = draft.materials.find(
    (material) => material.id === editingMaterialId,
  );
  const activeMaterial = editingMaterial || creatingMaterial;
  const activeMaterialUsage = activeMaterial
    ? storyboardMaterialUsage(draft, activeMaterial.id)
    : undefined;
  const visibleShots = useMemo(
    () => orderItemsByIds(draft.shots, dragOrder, (shot) => shot.id),
    [draft.shots, dragOrder],
  );
  const hasNarration = useMemo(
    () =>
      draft.shots.some((shot) =>
        shot.speech.some(
          (speech) =>
            speech.kind === "narration" && Boolean(speech.text.trim()),
        ),
      ),
    [draft.shots],
  );
  const speakingCharacters = useMemo(() => {
    const ids = new Set<string>();
    for (const shot of draft.shots) {
      for (const speech of shot.speech) {
        if (speech.kind === "dialogue" && speech.text.trim() && speech.character_id) {
          ids.add(speech.character_id);
        }
      }
    }
    return draft.materials.filter(
      (material) => material.type === "character" && ids.has(material.id),
    );
  }, [draft.materials, draft.shots]);
  const [voiceOptions, setVoiceOptions] = useState<PowerParamOption[] | null>(null);
  const [importError, setImportError] = useState("");
  const [voiceOptionsError, setVoiceOptionsError] = useState("");
  const needsVoiceOptions =
    Boolean(loadVoiceOptions) &&
    (storyboardVoiceModeUsesExternalTTS(draft.production_plan.voice_mode) ||
      hasNarration ||
      Boolean(draft.narrator_voice));

  useEffect(() => {
    if (!needsVoiceOptions || !loadVoiceOptions || voiceOptions !== null) return;
    let active = true;
    loadVoiceOptions()
      .then((options) => {
        if (active) {
          setVoiceOptions(options);
          setVoiceOptionsError("");
        }
      })
      .catch((cause) => {
        if (active) {
          setVoiceOptions([]);
          setVoiceOptionsError(cause instanceof Error ? cause.message : "读取音色失败");
        }
      });
    return () => {
      active = false;
    };
  }, [loadVoiceOptions, needsVoiceOptions, voiceOptions]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  useEffect(
    () => () => {
      for (const animation of reorderAnimationsRef.current.values()) {
        animation.cancel();
      }
      reorderAnimationsRef.current.clear();
    },
    [],
  );

  useLayoutEffect(() => {
    const previousRects = shotRectsRef.current;
    const root = storyboardRootRef.current;
    if (!root || previousRects.size === 0) {
      return;
    }
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    root
      .querySelectorAll<HTMLElement>(
        ".ws-storyboard-shot-row[data-sequence-item-id]",
      )
      .forEach((element) => {
        if (element.dataset.dragging === "true") {
          return;
        }
        const itemId = element.dataset.sequenceItemId || "";
        const previous = previousRects.get(itemId);
        if (!previous || reduceMotion) {
          return;
        }
        const current = element.getBoundingClientRect();
        const offsetX = previous.left - current.left;
        const offsetY = previous.top - current.top;
        if (Math.abs(offsetX) < 1 && Math.abs(offsetY) < 1) {
          return;
        }
        reorderAnimationsRef.current.get(itemId)?.cancel();
        const animation = element.animate(
          [
            { transform: `translate3d(${offsetX}px, ${offsetY}px, 0)` },
            { transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: 190,
            easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
          },
        );
        reorderAnimationsRef.current.set(itemId, animation);
        animation.onfinish = () => {
          if (reorderAnimationsRef.current.get(itemId) === animation) {
            reorderAnimationsRef.current.delete(itemId);
          }
        };
      });
    previousRects.clear();
  }, [dragOrder]);

  useEffect(() => {
    if (externalSignatureRef.current === externalSignature) {
      return;
    }
    externalSignatureRef.current = externalSignature;
    if (dirtyRef.current) {
      return;
    }
    draftRef.current = storyboard;
    setInternalDraft(storyboard);
    setSaveStatus("saved");
  }, [externalSignature, storyboard]);

  useEffect(() => {
    if (editingMaterialId && !editingMaterial) {
      setEditingMaterialId("");
    }
  }, [editingMaterial, editingMaterialId]);

  useEffect(() => {
    if (!focus) {
      return;
    }
    if (
      focus.materialId &&
      draft.materials.some((material) => material.id === focus.materialId)
    ) {
      setCreatingMaterial(null);
      setEditingMaterialId(focus.materialId);
      return;
    }
    if (focus.addMaterial && focus.materialType && canEdit && !sharedSetting) {
      setEditingMaterialId("");
      setCreatingMaterial(createStoryboardMaterial(draft.materials, focus.materialType));
      return;
    }
    if (focus.section === "materials") return;
    const frame = window.requestAnimationFrame(() => {
      const selector = focus.shotId
        ? '[data-sequence-item-id="' + CSS.escape(focus.shotId) + '"]'
        : ".ws-storyboard-shot-list";
      storyboardRootRef.current
        ?.querySelector<HTMLElement>(selector)
        ?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [focus?.addMaterial, focus?.materialId, focus?.materialType, focus?.section, focus?.shotId]);

  useEffect(() => {
    if (!canAutoSave || !dirtyRef.current || !onSave) {
      return;
    }
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
    }
    const nextStoryboard = draft;
    const revision = revisionRef.current;
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null;
      saveQueueRef.current = saveQueueRef.current
        .catch(() => undefined)
        .then(async () => {
          if (mountedRef.current && revision === revisionRef.current) {
            setSaveStatus("saving");
          }
          try {
            await onSave(nextStoryboard);
            if (!mountedRef.current || revision !== revisionRef.current) {
              return;
            }
            dirtyRef.current = false;
            setSaveStatus("saved");
          } catch {
            if (!mountedRef.current || revision !== revisionRef.current) {
              return;
            }
            setSaveStatus("error");
          }
        });
    }, 800);
    return () => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
    };
  }, [canAutoSave, draft, onSave]);

  const prepareDraft = (current: StoryboardDocument, updated: StoryboardDocument) =>
    withStoryboardReferenceContents(
      normalizeStoryboardOrder(reconcileStoryboardContinuity(current, updated)),
      referenceAdapter.options,
    );

  const updateDraft = (
    updater: (current: StoryboardDocument) => StoryboardDocument,
  ) => {
    if (!canEdit) {
      return;
    }
    const current = controlled ? storyboard : draftRef.current;
    const next = prepareDraft(current, updater(current));
    draftRef.current = next;
    if (controlled) {
      onChange?.(next);
      return;
    }
    dirtyRef.current = true;
    revisionRef.current += 1;
    setInternalDraft(next);
    setSaveStatus("typing");
  };

  const captureShotRects = () => {
    const root = storyboardRootRef.current;
    if (!root) {
      return;
    }
    const rects = new Map<string, DOMRect>();
    root
      .querySelectorAll<HTMLElement>(
        ".ws-storyboard-shot-row[data-sequence-item-id]",
      )
      .forEach((element) => {
        const itemId = element.dataset.sequenceItemId || "";
        if (itemId) {
          rects.set(itemId, element.getBoundingClientRect());
        }
      });
    shotRectsRef.current = rects;
  };

  const beginShotDrag = (shotId: string) => {
    const order = draft.shots.map((shot) => shot.id);
    draggedShotIdRef.current = shotId;
    dragOrderRef.current = order;
    setDraggedShotId(shotId);
    setDragOverShotId("");
    setDragOrder(order);
  };

  const previewShotOrder = (
    targetId: string,
    event: DragEvent<HTMLElement>,
  ) => {
    const sourceId = draggedShotIdRef.current;
    const currentOrder = dragOrderRef.current;
    if (
      !sourceId ||
      !targetId ||
      sourceId === targetId ||
      !currentOrder.length
    ) {
      return;
    }
    if (!currentOrder.includes(sourceId) || !currentOrder.includes(targetId)) {
      return;
    }
    const targetRect = event.currentTarget.getBoundingClientRect();
    const fitsMultipleCards = (event.currentTarget.parentElement?.clientWidth || 0) > targetRect.width * 2;
    const before = fitsMultipleCards
      ? event.clientX < targetRect.left + targetRect.width / 2
      : event.clientY < targetRect.top + targetRect.height / 2;
    const placement = before ? "before" : "after";
    const nextOrder = moveOrderedItemById(
      currentOrder,
      sourceId,
      targetId,
      placement,
      (itemId) => itemId,
    );
    setDragOverShotId(targetId);
    setDragPlacement(placement);
    if (sameOrderedIds(currentOrder, nextOrder)) {
      return;
    }
    captureShotRects();
    dragOrderRef.current = nextOrder;
    setDragOrder(nextOrder);
  };

  const resetShotDrag = () => {
    const currentOrder = dragOrderRef.current;
    const savedOrder = draft.shots.map((shot) => shot.id);
    if (currentOrder.length > 0 && !sameOrderedIds(currentOrder, savedOrder)) {
      captureShotRects();
    }
    draggedShotIdRef.current = "";
    dragOrderRef.current = [];
    setDraggedShotId("");
    setDragOverShotId("");
    setDragOrder([]);
  };

  const commitShotOrder = () => {
    const order = dragOrderRef.current;
    if (order.length > 0) {
      updateDraft((current) => {
        const shots = orderItemsByIds(current.shots, order, (shot) => shot.id);
        return sameOrderedIds(
          current.shots.map((shot) => shot.id),
          shots.map((shot) => shot.id),
        )
          ? current
          : { ...current, shots };
      });
    }
    resetShotDrag();
  };

  const saveMaterial = (material: StoryboardMaterial) => {
    updateDraft((current) => {
      const exists = current.materials.some((item) => item.id === material.id);
      return {
        ...current,
        materials: exists
          ? current.materials.map((item) =>
              item.id === material.id ? material : item,
            )
          : [...current.materials, material],
      };
    });
    setEditingMaterialId("");
    setCreatingMaterial(null);
  };

  const addMaterial = (type: StoryboardMaterialType) => {
    setEditingMaterialId("");
    setCreatingMaterial(createStoryboardMaterial(draft.materials, type));
  };

  const removeMaterial = (materialId: string) => {
    const usage = storyboardMaterialUsage(draft, materialId);
    if (usage.shotIds.length || usage.speechIds.length) {
      return;
    }
    updateDraft((current) => ({
      ...current,
      materials: current.materials.filter((item) => item.id !== materialId),
    }));
    setEditingMaterialId("");
    setCreatingMaterial(null);
  };

  const removeShot = (shotId: string) => {
    updateDraft((current) => {
      if (current.shots.length <= 1) {
        return current;
      }
      return {
        ...current,
        shots: current.shots.filter((shot) => shot.id !== shotId),
      };
    });
  };

  const duplicateShot = (shot: StoryboardShot) => {
    updateDraft((current) => {
      if (current.shots.length >= MAX_STORYBOARD_SHOTS) {
        return current;
      }
      const duplicate = duplicateStoryboardShot(current.shots, shot);
      const index = current.shots.findIndex((item) => item.id === shot.id);
      const shots = [...current.shots];
      shots.splice(index + 1, 0, duplicate);
      return { ...current, shots };
    });
  };

  if (draft.screenplay && !draft.shots.length) {
    return (
      <section className="ws-storyboard is-editable" aria-label="章节剧本">
        <header className="ws-storyboard-toolbar">
          <strong>{draft.title} · 剧本</strong>
          <StoryboardSaveState
            status={controlled ? externalSaveStatus || "saved" : saveStatus}
          />
          {canEdit && onConfirm && (
            <button
              type="button"
              className="ws-storyboard-command is-primary"
              disabled={
                disabled || Boolean(workflowAction)
              }
              onClick={() => void onConfirm()}
            >
              继续生成分镜
            </button>
          )}
        </header>
        <ScreenplayScenes
          storyboard={draft}
          editable={canEdit && !disabled}
          onChange={(next) => updateDraft(() => next)}
        />
      </section>
    );
  }

  const chapter = draft.screenplay ? (
    <details className="ws-storyboard-chapter">
      <summary>本章剧本</summary>
      <ScreenplayScenes storyboard={draft} editable={false} />
    </details>
  ) : null;
  const summary = (
    <div className="ws-storyboard-summary" aria-label="脚本基本信息">
      <section className="ws-storyboard-overview">
        <header>
          <BookOpenText size={14} />
          <strong>内容简介</strong>
          <button type="button" className="nodrag" onClick={() => {
            const link = document.createElement("a");
            link.href = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" }));
            link.download = "production.json";
            link.click();
            URL.revokeObjectURL(link.href);
          }}>导出分镜</button>
          {canEdit && !disabled && !sharedSetting && (
            <label className="nodrag ws-storyboard-import">导入分镜
              <input type="file" accept="application/json,.json" hidden onChange={async (event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (!file) return;
                try {
                  const incoming = parseStoryboardOutput(JSON.parse(await file.text()));
                  if (!incoming || incoming.work_type !== draft.work_type) {
                    throw new Error("请选择相同片型的完整分镜 JSON");
                  }
                  if (JSON.stringify(incoming.references) !== JSON.stringify(draft.references)) {
                    throw new Error("引用素材不同，请先在当前画布绑定对应素材");
                  }
                  setImportError("");
                  if (window.confirm('用“' + incoming.title + '”替换当前分镜草稿？')) {
                    updateDraft((current) => ({ ...incoming, workflow: current.workflow, references: current.references }));
                  }
                } catch (error) {
                  setImportError(error instanceof Error ? error.message : "导入失败");
                }
              }} />
            </label>
          )}
          {workTypeName ? (
            <span className="ws-storyboard-work-type">{workTypeName}</span>
          ) : null}
        </header>
        {importError && <p role="alert">{importError}</p>}
        <p>{storyboardContentSummary(draft)}</p>
      </section>

      <div className="ws-storyboard-creative-settings">
        <StoryboardReferencePanel
          storyboard={draft}
          referenceItems={referenceItems}
          editable={canEdit}
          disabled={disabled}
          workType={draft.work_type}
          purposeSpecs={purposeSpecs}
          onChange={(next) => updateDraft(() => next)}
        />

        <section className="ws-storyboard-basic-settings">
          {renderWorkspace && <h3 className="ws-storyboard-visual-settings-title">画面设置</h3>}
          {sharedSetting && <p>画风、画幅及人物形象由画布上的“设定”统一管理；配音方式与当前分镜角色音色可按需单独覆盖。</p>}
          <div className="ws-storyboard-global-settings">
            <label>
              <strong>
                <SpaceTooltip label="写实影像包含真人、摄影和超写实；非写实影像包含动画、插画、漫画、卡通 3D、水墨等">
                  <span>画面类型</span>
                </SpaceTooltip>
              </strong>
              {canEdit && !sharedSetting ? (
                <select
                  className="nodrag nopan"
                  value={draft.visual_mode}
                  disabled={disabled}
                  onChange={(event) =>
                    updateDraft((current) => ({
                      ...current,
                      visual_mode: event.target
                        .value as StoryboardDocument["visual_mode"],
                    }))
                  }
                >
                  {STORYBOARD_VISUAL_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {STORYBOARD_VISUAL_MODE_LABELS[mode]}
                    </option>
                  ))}
                </select>
              ) : (
                <span>
                  {STORYBOARD_VISUAL_MODE_LABELS[draft.visual_mode]}
                </span>
              )}
            </label>
            <label>
              <strong>画幅</strong>
              {canEdit && !sharedSetting ? (
                <select
                  className="nodrag nopan"
                  value={draft.aspect_ratio}
                  disabled={disabled}
                  onChange={(event) =>
                    updateDraft((current) => ({
                      ...current,
                      aspect_ratio: event.target
                        .value as StoryboardDocument["aspect_ratio"],
                    }))
                  }
                >
                  {STORYBOARD_ASPECT_RATIOS.map((ratio) => (
                    <option key={ratio} value={ratio}>
                      {ratio}
                    </option>
                  ))}
                </select>
              ) : (
                <span>{draft.aspect_ratio}</span>
              )}
            </label>
            <label>
              <strong>
                <SpaceTooltip
                  label={
                    draft.work_type === "mv"
                      ? "MV 分镜由主歌曲音轨承载，不单独配音"
                      : sharedSetting
                        ? "默认继承共用设定，可按当前分镜单独覆盖。角色对白配音按角色整段生成母带并自动 ADR 对口型；全片旁白配音由单轨旁白配合静音演绎镜头。"
                        : "角色对白配音按角色单次生成配音母带并自动 ADR 对口型；全片旁白配音适合独白/广告；视频原声直接由视频模型生成同期声。"
                  }
                >
                  <span>配音方式</span>
                </SpaceTooltip>
              </strong>
              {canEdit && draft.work_type !== "mv" ? (
                <select
                  className="nodrag nopan"
                  aria-label="配音方式"
                  value={draft.production_plan.voice_mode}
                  disabled={disabled}
                  onChange={(event) => {
                    const nextMode = event.target.value as StoryboardVoiceMode;
                    const validSet =
                      voiceOptions && voiceOptions.length > 0
                        ? new Set(voiceOptions.map((option) => option.value))
                        : null;
                    const usesTTS = storyboardVoiceModeUsesExternalTTS(nextMode);
                    updateDraft((current) => ({
                      ...current,
                      ...(usesTTS &&
                      validSet &&
                      current.narrator_voice &&
                      !validSet.has(current.narrator_voice)
                        ? { narrator_voice: "" }
                        : {}),
                      ...(usesTTS && validSet
                        ? {
                            materials: current.materials.map((item) =>
                              item.type === "character" &&
                              item.voice &&
                              !validSet.has(item.voice)
                                ? { ...item, voice: "" }
                                : item,
                            ),
                          }
                        : {}),
                      production_plan: {
                        ...current.production_plan,
                        voice_mode: nextMode,
                      },
                    }));
                  }}
                >
                  {STORYBOARD_VOICE_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {STORYBOARD_VOICE_MODE_LABELS[mode]}
                    </option>
                  ))}
                </select>
              ) : (
                <span>
                  {STORYBOARD_VOICE_MODE_LABELS[draft.production_plan.voice_mode]}
                </span>
              )}
            </label>
            {canEdit && !disabled && storyboardVoiceModeUsesExternalTTS(draft.production_plan.voice_mode) && (
              <SpeechControls title="全片表达" value={draft.speech_settings}
                inherited={draft.work_type === "reading" ? "默认平稳阅读" : (draft.work_type === "drama" || draft.work_type === "short") ? "默认情绪参考" : "默认自然口语"}
                onChange={(speech_settings) => updateDraft((current) => ({ ...current, speech_settings }))} />
            )}
            {draft.production_plan.voice_mode === "dialogue"
              ? speakingCharacters.map((character) => {
                  const matchedOption = voiceOptions?.find(
                    (option) => option.value === character.voice,
                  );
                  const currentLabel = matchedOption
                    ? matchedOption.group
                      ? `${matchedOption.group} · ${matchedOption.name}`
                      : matchedOption.name
                    : character.voice || "未配置";
                  return (
                    <div key={character.id}>
                    <label>
                      <strong>
                        {sharedSetting ? (
                          <SpaceTooltip label="默认继承共用设定角色音色；在此调整仅覆盖当前分镜，不影响其他章节">
                            <span>{character.name} · 音色</span>
                          </SpaceTooltip>
                        ) : (
                          `${character.name} · 音色`
                        )}
                      </strong>
                      {canEdit ? (
                        loadVoiceOptions ? (
                          voiceOptions && voiceOptions.length > 0 ? (
                            <select
                              className="nodrag nopan"
                              aria-label={`${character.name}配音音色`}
                              value={character.voice}
                              disabled={disabled}
                              onChange={(event) =>
                                updateDraft((current) => ({
                                  ...current,
                                  materials: current.materials.map((item) =>
                                    item.id === character.id
                                      ? { ...item, voice: event.target.value }
                                      : item,
                                  ),
                                }))
                              }
                            >
                              <option value="">请选择音色</option>
                              {character.voice && !matchedOption ? (
                                <option value={character.voice}>
                                  当前值（请改为配音音色）：{character.voice}
                                </option>
                              ) : null}
                              {voiceOptions.map((option) => (
                                <option key={option.id || option.value} value={option.value}>
                                  {option.group ? `${option.group} · ${option.name}` : option.name}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <select className="nodrag nopan" value={character.voice} disabled>
                              <option value={character.voice}>
                                {voiceOptionsError
                                  ? "读取音色失败"
                                  : voiceOptions
                                    ? character.voice || "无可用音色"
                                    : "正在读取音色…"}
                              </option>
                            </select>
                          )
                        ) : (
                          <input
                            className="nodrag nopan"
                            value={character.voice}
                            placeholder="独立配音时必填"
                            disabled={disabled}
                            onChange={(event) =>
                              updateDraft((current) => ({
                                ...current,
                                materials: current.materials.map((item) =>
                                  item.id === character.id
                                    ? { ...item, voice: event.target.value }
                                    : item,
                                ),
                              }))
                            }
                          />
                        )
                      ) : (
                        <span>{currentLabel}</span>
                      )}
                    </label>
                    {canEdit && !disabled && (
                      <SpeechControls title="角色表达" value={character.speech_settings}
                        onChange={(speech_settings) => updateDraft((current) => ({
                          ...current,
                          materials: current.materials.map((item) => item.id === character.id ? { ...item, speech_settings } : item),
                        }))} />
                    )}
                    </div>
                  );
                })
              : null}
            {hasNarration || Boolean(draft.narrator_voice) ? (
              <label className="ws-storyboard-setting-wide">
                <strong>旁白音色</strong>
                {canEdit ? (
                  loadVoiceOptions ? (
                    voiceOptions && voiceOptions.length > 0 ? (
                      <select
                        className="nodrag nopan"
                        aria-label="旁白音色"
                        value={draft.narrator_voice}
                        disabled={disabled}
                        onChange={(event) =>
                          updateDraft((current) => ({
                            ...current,
                            narrator_voice: event.target.value,
                          }))
                        }
                      >
                        <option value="">暂不指定</option>
                        {draft.narrator_voice &&
                        !voiceOptions.some((option) => option.value === draft.narrator_voice) ? (
                          <option value={draft.narrator_voice}>
                            当前值：{draft.narrator_voice}
                          </option>
                        ) : null}
                        {voiceOptions.map((option) => (
                          <option key={option.id || option.value} value={option.value}>
                            {option.group ? `${option.group} · ${option.name}` : option.name}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <select className="nodrag nopan" value={draft.narrator_voice} disabled>
                        <option value={draft.narrator_voice}>
                          {voiceOptionsError
                            ? "读取音色失败"
                            : voiceOptions
                              ? draft.narrator_voice || "暂不指定"
                              : "正在读取音色…"}
                        </option>
                      </select>
                    )
                  ) : (
                    <input
                      className="nodrag nopan"
                      value={draft.narrator_voice}
                      placeholder="自动配音时必填"
                      disabled={disabled}
                      onChange={(event) =>
                        updateDraft((current) => ({
                          ...current,
                          narrator_voice: event.target.value,
                        }))
                      }
                    />
                  )
                ) : (
                  <span>
                    {voiceOptions?.find((option) => option.value === draft.narrator_voice)?.name ||
                      draft.narrator_voice ||
                      "未配置"}
                  </span>
                )}
              </label>
            ) : null}
            <div className="ws-storyboard-style">
              <strong>统一视觉风格</strong>
              {canEdit && !sharedSetting ? (
                <textarea
                  className="nodrag nopan nowheel"
                  aria-label="统一视觉风格"
                  rows={3}
                  value={draft.style_prompt}
                  placeholder="可选，整部作品保持一致的画面风格"
                  disabled={disabled}
                  onChange={(event) =>
                    updateDraft((current) =>
                      withStoryboardStylePrompt(
                        current,
                        event.target.value,
                      ),
                    )
                  }
                />
              ) : (
                <SpaceTooltip label={draft.style_prompt}>
                  <span>{draft.style_prompt || "未设置统一视觉风格"}</span>
                </SpaceTooltip>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );

  const script = (
    <section
      ref={storyboardRootRef}
      className={`ws-storyboard ${canEdit ? "is-editable" : "is-readonly"}`}
      aria-label="分镜脚本"
    >
      <div className="ws-storyboard-stages" aria-label="制作步骤"><strong>{storyboardUsesAudioFirst(draft.work_type)?"音频先行":"表演先行"}</strong><ol>{["剧本与音频","首帧确认","逐镜出片","精剪包装"].map(step=><li key={step}>{step}</li>)}</ol></div>
      <div className="ws-storyboard-layout">
        {!renderWorkspace && summary}

        <div className="ws-storyboard-main">
          <header className="ws-storyboard-toolbar">
            <div className="ws-storyboard-toolbar-end">
              {renderWorkspace && <h2 className="ws-storyboard-list-title">镜头列表</h2>}
              {showMetrics || (canEdit && showSaveStatus) ? (
                <div className="ws-storyboard-toolbar-meta">
                  {showMetrics ? (
                    <span>
                      {draft.shots.length} 个镜头 ·{" "}
                      {storyboardTotalDuration(draft)} 秒 · {draft.aspect_ratio}
                    </span>
                  ) : null}
                  {canEdit && showSaveStatus ? (
                    <StoryboardSaveState
                      status={
                        controlled ? externalSaveStatus || "saved" : saveStatus
                      }
                    />
                  ) : null}
                </div>
              ) : null}
              {confirmed && onCreateRevision ? (
                <button
                  type="button"
                  className="ws-storyboard-command"
                  disabled={disabled || Boolean(workflowAction)}
                  onClick={() => void onCreateRevision()}
                >
                  {workflowAction === "revising" ? (
                    <Loader2 size={13} className="ws-spin" />
                  ) : (
                    <Copy size={13} />
                  )}
                  {workflowAction === "revising" ? "创建中" : "重新制作"}
                </button>
              ) : !confirmed && canEdit && onConfirm ? (
                <button
                  type="button"
                  className="ws-storyboard-command is-primary"
                  onClick={() => void onConfirm()}
                >
                  <Check size={13} />
                  确认脚本
                </button>
              ) : null}
            </div>
          </header>

          {!renderWorkspace && chapter}
          <StoryboardShotList
            shots={visibleShots}
            storyboard={draft}
            groups={productionGroups}
            promptVersion={promptVersion}
            onSave={canEdit ? async (edited, baseline) => {
              if (JSON.stringify(draft) !== JSON.stringify(baseline)) {
                throw new Error("分镜已有新改动，请重新打开此镜");
              }
              if (onSaveShotEdit) await onSaveShotEdit(prepareDraft(draft, edited));
              else updateDraft(() => edited);
            } : undefined}
            onCreateRevision={confirmed ? onCreateRevision : undefined}
            onGenerate={canEditScript && onGenerateShot && (!workflowAction || workflowAction === "generating_shot")
              ? (shotId, instruction) => onGenerateShot(draft, shotId, instruction)
              : undefined}
            rowActions={canEdit ? (shot) => ({
              dragging: draggedShotId === shot.id,
              dropPlacement: dragOverShotId === shot.id && draggedShotId !== shot.id ? dragPlacement : undefined,
              onDuplicate: draft.shots.length < MAX_STORYBOARD_SHOTS
                ? () => duplicateShot(shot)
                : undefined,
              onRemove: draft.shots.length > 1 ? () => removeShot(shot.id) : undefined,
              onDragStart: () => beginShotDrag(shot.id),
              onDragOver: (event) => previewShotOrder(shot.id, event),
              onDrop: commitShotOrder,
              onDragEnd: resetShotDrag,
            }) : undefined}
          />
        </div>
      </div>

    </section>
  );

  const settings: StoryboardWorkspaceSettings = {
    defaultType: focus?.materialType,
    materials: sharedSetting ? undefined : draft.materials,
    materialActions: canEdit && !sharedSetting ? {
      disabled,
      onEdit: (material) => setEditingMaterialId(material.id),
      onAdd: addMaterial,
    } : undefined,
  };
  const overview = (
    <div className="ws-storyboard ws-storyboard-layout">
      {summary}
      {chapter}
    </div>
  );
  return (
    <>
      {renderWorkspace ? renderWorkspace(script, settings, overview) : script}
      {activeMaterial ? (
        <StoryboardMaterialDialog
          key={`${creatingMaterial ? "create" : "edit"}:${activeMaterial.id}`}
          material={activeMaterial}
          creating={Boolean(creatingMaterial)}
          readonly={!canEdit || Boolean(sharedSetting)}
          usage={activeMaterialUsage}
          loadVoiceOptions={loadVoiceOptions}
          existingNames={draft.materials
            .filter((material) => material.id !== activeMaterial.id)
            .map((material) => material.name)}
          onSave={saveMaterial}
          onRemove={removeMaterial}
          onClose={() => {
            setEditingMaterialId("");
            setCreatingMaterial(null);
          }}
        />
      ) : null}
    </>
  );
}

function withStoryboardReferenceContents(
  storyboard: StoryboardDocument,
  targets: CanvasReferenceTarget[],
): StoryboardDocument {
  return {
    ...storyboard,
    shots: storyboard.shots.map((shot) => {
      const referenceContents = { ...(shot.reference_contents || {}) };
      for (const field of STORYBOARD_REFERENCE_FIELDS) {
        const content = reconcileCanvasReferenceContent(
          shot[field] || "",
          referenceContents[field],
          targets,
        );
        if (content) {
          referenceContents[field] = content;
        } else {
          delete referenceContents[field];
        }
      }
      return { ...shot, reference_contents: referenceContents };
    }),
  };
}

function StoryboardSaveState({ status }: { status: StoryboardSaveStatus }) {
  return (
    <span className={`ws-storyboard-save-state is-${status}`}>
      {status === "saving" ? (
        <Loader2 size={12} className="ws-spin" />
      ) : status === "saved" ? (
        <Check size={12} />
      ) : null}
      {status === "typing"
        ? "编辑中"
        : status === "saving"
          ? "保存中"
          : status === "error"
            ? "保存失败"
            : "已保存"}
    </span>
  );
}

function createUniqueShot(shots: StoryboardShot[]) {
  const usedIds = new Set(shots.map((shot) => shot.id));
  let index = shots.length;
  let shot = createStoryboardShot(index);
  while (usedIds.has(shot.id)) {
    index += 1;
    shot = createStoryboardShot(index);
  }
  return shot;
}

function duplicateStoryboardShot(
  shots: StoryboardShot[],
  shot: StoryboardShot,
) {
  const duplicate = createUniqueShot(shots);
  return {
    ...cloneStoryboardShot(shot),
    id: duplicate.id,
    order: duplicate.order,
    speech: shot.speech.map((speech, index) => ({
      ...speech,
      id: `${duplicate.id}-speech-${index + 1}`,
    })),
    captions: shot.captions.map((caption, index) => ({
      ...caption,
      id: `${duplicate.id}-caption-${index + 1}`,
    })),
  };
}
