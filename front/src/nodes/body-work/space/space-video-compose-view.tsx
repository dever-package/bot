import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
} from "react";
import {
  Clapperboard,
  Loader2,
  Maximize2,
  Play,
  Plus,
  Volume2,
} from "lucide-react";
import type { ComposerAssetItem } from "./types";
import type { AssetRecord } from "../asset/asset-types";
import {
  moveOrderedItemById,
  orderItemsByIds,
  sameOrderedIds,
} from "./space-ordered-list";
import {
  COLOR_GRADES, PACKAGING_TEMPLATES, type Packaging, type SfxCue, type ColorGrade,
  emptyVideoComposition,
  normalizeVideoComposition,
  formatVideoComposeDuration,
  VIDEO_COMPOSE_TRANSITION_GROUPS,
  videoComposeMediaReferenceKey,
  videoComposeReferenceKey,
  videoCompositionDuration,
  videoCompositionBlockingIssues,
  type CanvasVideoComposition,
  type VideoComposeAssetReference,
  type VideoComposeClip,
  type VideoComposeGlobalAudioTrack,
  type VideoComposeSpeechTrack,
  type VideoComposeTransitionType,
} from "./space-video-compose";
import {
  VideoComposeClipCard,
  type VideoComposeClipPanel,
} from "./space-video-compose-card";
import { VideoComposeAudioPicker } from "./space-video-compose-picker";
import { AssetPickerDialog } from "./space-optional-components";
import { CanvasModuleLoading } from "./space-loading";
import { CanvasNodeContentView } from "./space-content-view";
import { hasContentOutput } from "../shared/content-output";
import {
  canvasMediaReferenceKind,
  canvasPrimaryMediaItems,
  connectedReferenceItem,
  type CanvasConnectedMediaReference,
} from "./space-media-references";
import { SpaceTooltip } from "./space-tooltip";
import { canvasEdgeCarriesMedia } from "./space-canvas-edge";
import { FirstFrameVideo } from "@/components/media/first-frame-video";
import "./space-video-compose.css";

const VIDEO_COMPOSE_RESOLUTION_OPTIONS = [
  { value: "auto", label: "跟随首个镜头" },
  { value: "1280x720", label: "720P" },
  { value: "1920x1080", label: "1080P" },
  { value: "3840x2160", label: "4K" },
] as const;

const EMPTY_CONNECTED_MEDIA_REFERENCES: CanvasConnectedMediaReference[] = [];
const VIDEO_COMPOSE_MAX_CLIPS = 50;

type PickerTarget = "clip" | "original" | "speech" | "global";

export function VideoComposeView({
  teamId,
  projectId,
  canvasId,
  outputAssetId,
  composition,
  referenceItems,
  connectedMediaReferences = EMPTY_CONNECTED_MEDIA_REFERENCES,
  readonly = false,
  running = false,
  fullScreen = false,
  finalOutput,
  onChange,
  onConnectedMediaEdgeRemove,
  onRun,
  onOpenDetail,
}: {
  teamId: number;
  projectId: number;
  canvasId: number;
  outputAssetId: number;
  composition?: CanvasVideoComposition;
  referenceItems: ComposerAssetItem[];
  connectedMediaReferences?: CanvasConnectedMediaReference[];
  readonly?: boolean;
  running?: boolean;
  fullScreen?: boolean;
  finalOutput?: unknown;
  onChange?: (composition: CanvasVideoComposition) => void;
  onConnectedMediaEdgeRemove?: (edgeId: string) => void;
  onRun?: (composition: CanvasVideoComposition) => void;
  onOpenDetail?: () => void;
}) {
  const value = useMemo(
    () => normalizeVideoComposition(composition) || emptyVideoComposition(),
    [composition],
  );
  const [selectedClipId, setSelectedClipId] = useState(
    value.clips[0]?.id || "",
  );
  const [activePanel, setActivePanel] = useState<VideoComposeClipPanel | "">(
    "",
  );
  const [pickerTarget, setPickerTarget] = useState<PickerTarget | "">("");
  const [draggedId, setDraggedId] = useState("");
  const [dragOverId, setDragOverId] = useState("");
  const [dragOrder, setDragOrder] = useState<string[]>([]);
  const [dragPlacement, setDragPlacement] = useState<"before" | "after">(
    "before",
  );
  const gridRef = useRef<HTMLDivElement>(null);
  const draggedIdRef = useRef("");
  const dragOrderRef = useRef<string[]>([]);
  const visibleClips = useMemo(
    () => orderItemsByIds(value.clips, dragOrder, (clip) => clip.id),
    [dragOrder, value.clips],
  );
  const selectedClip =
    value.clips.find((clip) => clip.id === selectedClipId) || value.clips[0];
  const selectedItem = selectedClip
    ? findReferenceItem(referenceItems, selectedClip.visualVideo)
    : undefined;
  const totalDuration = videoCompositionDuration(value);
  const blockingIssues = videoCompositionBlockingIssues(value);
  const [jsonError,setJsonError] = useState(false);
  const runDisabled = jsonError ||
    running ||
    readonly ||
    value.clips.length === 0 ||
    blockingIssues.length > 0;

  const referenceMap = useMemo(() => {
    const result = new Map<string, ComposerAssetItem>();
    for (const item of referenceItems) {
      if (item.refId && item.versionID) {
        result.set(`${item.refId}:${item.versionID}`, item);
      }
    }
    return result;
  }, [referenceItems]);
  const connectedVideoReferences = useMemo(
    () =>
      connectedVideoComposeReferences(connectedMediaReferences, referenceItems),
    [connectedMediaReferences, referenceItems],
  );

  useEffect(() => {
    if (readonly || !onChange) {
      return;
    }
    const next = reconcileConnectedVideoClips(value, connectedVideoReferences);
    if (next === value) {
      return;
    }
    if (!next.clips.some((clip) => clip.id === selectedClipId)) {
      setSelectedClipId(next.clips[0]?.id || "");
      setActivePanel("");
    }
    onChange(next);
  }, [connectedVideoReferences, onChange, readonly, selectedClipId, value]);

  const update = (next: CanvasVideoComposition) => {
    if (!readonly) {
      onChange?.(normalizeVideoComposition(next)!);
    }
  };
  const updateClip = (clipId: string, patch: Partial<VideoComposeClip>) => {
    update({
      ...value,
      clips: value.clips.map((clip) =>
        clip.id === clipId ? { ...clip, ...patch } : clip,
      ),
    });
  };
  const openPanel = (clipId: string, panel: VideoComposeClipPanel) => {
    setSelectedClipId(clipId);
    setActivePanel((current) =>
      selectedClipId === clipId && current === panel ? "" : panel,
    );
  };
  const chooseReferences = (references: VideoComposeAssetReference[]) => {
    const reference = references[0];
    if (!reference) {
      return;
    }
    if (pickerTarget === "clip") {
      const clips = references.map((item) => createVideoComposeClip(item));
      update({ ...value, clips: [...value.clips, ...clips] });
      setSelectedClipId(clips[0]?.id || "");
    } else if (pickerTarget === "original" && selectedClip) {
      updateClip(selectedClip.id, {
        originalAudioSource: reference,
      });
    } else if (pickerTarget === "speech" && selectedClip) {
      const track = createVideoComposeSpeechTrack(reference);
      updateClip(selectedClip.id, {
        speechTracks: [...selectedClip.speechTracks, track],
      });
    } else if (pickerTarget === "global") {
      update({
        ...value,
        audioTracks: [
          ...value.audioTracks,
          createVideoComposeGlobalAudioTrack(reference),
        ],
      });
    }
    setPickerTarget("");
  };
  const beginClipDrag = (clipId: string) => {
    const order = value.clips.map((clip) => clip.id);
    draggedIdRef.current = clipId;
    dragOrderRef.current = order;
    setDraggedId(clipId);
    setDragOverId("");
    setDragOrder(order);
  };
  const previewClipOrder = (
    targetId: string,
    event: DragEvent<HTMLElement>,
  ) => {
    const sourceId = draggedIdRef.current;
    const currentOrder = dragOrderRef.current;
    if (
      !sourceId ||
      !targetId ||
      sourceId === targetId ||
      !currentOrder.includes(sourceId) ||
      !currentOrder.includes(targetId)
    ) {
      return;
    }
    const targetRect = event.currentTarget.getBoundingClientRect();
    const gridRect = event.currentTarget.parentElement?.getBoundingClientRect();
    const hasMultipleColumns = Boolean(
      gridRect && targetRect.width * 1.5 < gridRect.width,
    );
    const placement = hasMultipleColumns
      ? event.clientX < targetRect.left + targetRect.width / 2
        ? "before"
        : "after"
      : event.clientY < targetRect.top + targetRect.height / 2
        ? "before"
        : "after";
    const nextOrder = moveOrderedItemById(
      currentOrder,
      sourceId,
      targetId,
      placement,
      (itemId) => itemId,
    );
    setDragOverId(targetId);
    setDragPlacement(placement);
    if (sameOrderedIds(currentOrder, nextOrder)) {
      return;
    }
    dragOrderRef.current = nextOrder;
    setDragOrder(nextOrder);
  };
  const resetClipDrag = () => {
    draggedIdRef.current = "";
    dragOrderRef.current = [];
    setDraggedId("");
    setDragOverId("");
    setDragOrder([]);
  };
  const commitClipOrder = () => {
    const clips = orderItemsByIds(
      value.clips,
      dragOrderRef.current,
      (clip) => clip.id,
    );
    if (
      !sameOrderedIds(
        value.clips.map((clip) => clip.id),
        clips.map((clip) => clip.id),
      )
    ) {
      update({ ...value, clips });
    }
    resetClipDrag();
  };

  const editor = (
    <section
      className={`ws-video-compose ${
        fullScreen ? "is-fullscreen" : "is-compact"
      }`}
    >
      <header className="ws-video-compose-head">
        <div className="ws-video-compose-actions nodrag">
          {fullScreen ? (
            <span>
              <Clapperboard size={14} />
              视频合成
            </span>
          ) : null}
          <small>
            {value.clips.length} 个镜头
            {totalDuration > 0
              ? ` · ${formatVideoComposeDuration(totalDuration)} 秒`
              : ""}
            {blockingIssues.length
              ? ` · ${blockingIssues.length} 项待处理`
              : ""}
          </small>
        </div>
        <div>
          {!readonly ? (
            <button type="button" onClick={() => setPickerTarget("clip")}>
              <Plus size={13} />
              添加镜头
            </button>
          ) : null}
          {!fullScreen && onOpenDetail ? (
            <button type="button" onClick={onOpenDetail}>
              <Maximize2 size={13} />
              打开合成器
            </button>
          ) : null}
          {onRun ? (
            <SpaceTooltip label={blockingIssues[0] || "开始合成"}>
              <span className="ws-video-compose-tooltip-trigger">
                <button
                  type="button"
                  className="is-primary"
                  disabled={runDisabled}
                  onClick={() => onRun(value)}
                >
                  {running ? (
                    <Loader2 size={13} className="ws-spin" />
                  ) : (
                    <Play size={13} fill="currentColor" />
                  )}
                  {running ? "合成中" : "开始合成"}
                </button>
              </span>
            </SpaceTooltip>
          ) : null}
        </div>
      </header>

      <div
        ref={gridRef}
        className="ws-video-compose-grid nodrag nowheel"
        onDragOver={(event) => {
          if (!draggedIdRef.current || !gridRef.current) {
            return;
          }
          const bounds = gridRef.current.getBoundingClientRect();
          if (event.clientY < bounds.top + 36) {
            gridRef.current.scrollTop -= 12;
          } else if (event.clientY > bounds.bottom - 36) {
            gridRef.current.scrollTop += 12;
          }
        }}
      >
        {value.clips.length ? (
          visibleClips.map((clip, index) => (
            <VideoComposeClipCard
              key={clip.id}
              clip={clip}
              index={index}
              last={index === visibleClips.length - 1}
              item={referenceMap.get(
                videoComposeReferenceKey(clip.visualVideo),
              )}
              selected={clip.id === selectedClip?.id}
              readonly={readonly}
              wholeCardDraggable={fullScreen}
              dragging={draggedId === clip.id}
              dropPlacement={
                dragOverId === clip.id && draggedId !== clip.id
                  ? dragPlacement
                  : undefined
              }
              onSelect={() => setSelectedClipId(clip.id)}
              onPanel={(panel) => openPanel(clip.id, panel)}
              onRemove={() => {
                if (clip.sourceEdgeId) {
                  onConnectedMediaEdgeRemove?.(clip.sourceEdgeId);
                }
                const clips = clip.sourceEdgeId
                  ? value.clips.filter(
                      (item) => item.sourceEdgeId !== clip.sourceEdgeId,
                    )
                  : value.clips.filter((item) => item.id !== clip.id);
                update({ ...value, clips });
                if (!clips.some((item) => item.id === selectedClipId)) {
                  setSelectedClipId(clips[0]?.id || "");
                  setActivePanel("");
                }
              }}
              onDuration={(duration) => {
                if (clip.duration <= 0 && duration > 0) {
                  updateClip(clip.id, {
                    duration,
                  });
                }
              }}
              onDragStart={() => beginClipDrag(clip.id)}
              onDragOver={(event) => previewClipOrder(clip.id, event)}
              onDrop={commitClipOrder}
              onDragEnd={resetClipDrag}
            />
          ))
        ) : (
          <button
            type="button"
            className="ws-video-compose-empty"
            disabled={readonly}
            onClick={() => setPickerTarget("clip")}
          >
            <Clapperboard size={26} />
            <strong>等待添加镜头</strong>
            <span>从资产中选择视频镜头</span>
          </button>
        )}
      </div>

      <details className="ws-compose-finishing nodrag nopan nowheel"><summary>精剪与包装</summary>
        <fieldset disabled={readonly || running}>
          <label><input type="checkbox" checked={value.settings.target_resolution === "1080p" && value.settings.quality_preset === "broadcast"} onChange={e=>update({...value,settings:{...value.settings,target_resolution:e.target.checked?"1080p":"",quality_preset:e.target.checked?"broadcast":""}})} />1080P 广播超采锐化</label>
          <label><input type="checkbox" checked={!!value.broadcast_audio} onChange={e=>update({...value,broadcast_audio:e.target.checked})}/>播音四轨混音</label>
          <label><input type="checkbox" checked={!!value.preserve_ambience} onChange={e=>update({...value,preserve_ambience:e.target.checked})}/>保留真实环境音</label>
          {selectedClip && <><label>调色预设 · {selectedClip.title}<select value={selectedClip.color_grade || "none"} onChange={e=>updateClip(selectedClip.id,{color_grade:e.target.value as ColorGrade})}>{Object.entries(COLOR_GRADES).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><label><input type="checkbox" checked={!!selectedClip.flash_in} onChange={e=>updateClip(selectedClip.id,{flash_in:e.target.checked})}/>闪白入场</label></>}
          <PackagingEditor value={value} update={update} onInvalid={setJsonError}/>
        </fieldset>
      </details>
      {selectedClip && activePanel ? (
        <VideoComposeClipInspector
          clip={selectedClip}
          panel={activePanel}
          readonly={readonly}
          onChange={(patch) => updateClip(selectedClip.id, patch)}
          onChooseOriginal={() => setPickerTarget("original")}
          onChooseSpeech={() => setPickerTarget("speech")}
        />
      ) : null}

      {fullScreen ? (
        <VideoComposeGlobalSettings
          composition={value}
          readonly={readonly}
          onChooseAudio={() => setPickerTarget("global")}
          onChange={update}
        />
      ) : null}
    </section>
  );

  return (
    <>
      {fullScreen ? (
        <div className="ws-video-compose-workspace">
          <div className="ws-video-compose-operations">{editor}</div>
          <VideoComposePreview
            clip={selectedClip}
            item={selectedItem}
            finalOutput={finalOutput}
          />
        </div>
      ) : (
        editor
      )}
      {pickerTarget === "clip" && !readonly ? (
        <Suspense
          fallback={<CanvasModuleLoading label="正在加载资产选择器" overlay />}
        >
          <AssetPickerDialog
            open
            teamID={teamId}
            scopeProjectID={projectId}
            title="添加镜头"
            description="可进入集合选择视频，选中的镜头将按顺序追加。"
            initialFilters={{
              sourceType: "project",
              projectID: projectId,
              canvasID: canvasId,
            }}
            allowedKinds={["video"]}
            includeOfficial={false}
            multiple
            maxSelection={VIDEO_COMPOSE_MAX_CLIPS}
            confirmSelection
            contentMode="full"
            notificationMode="inline"
            validateAsset={(asset) =>
              asset.id === outputAssetId
                ? "不能添加此合成节点自己的成片。"
                : videoAssetReferences(asset).length > 0
                  ? ""
                  : "该资产没有可用的视频。"
            }
            onConfirm={(assets) =>
              chooseReferences(assets.flatMap(videoAssetReferences))
            }
            onClose={() => setPickerTarget("")}
          />
        </Suspense>
      ) : pickerTarget && pickerTarget !== "clip" ? (
        <VideoComposeAudioPicker
          title={
            pickerTarget === "original"
              ? "选择原声来源"
              : pickerTarget === "global"
                ? "添加全片声音"
                : "添加语音"
          }
          items={referenceItems}
          resolveReferences={referencesFromItem}
          onSelect={chooseReferences}
          onClose={() => setPickerTarget("")}
        />
      ) : null}
    </>
  );
}

function PackagingEditor({
  value,
  update,
  onInvalid,
}: {
  value: CanvasVideoComposition;
  update: (v: CanvasVideoComposition) => void;
  onInvalid: (invalid: boolean) => void;
}) {
  const template = value.packaging?.template || "none";
  const props = value.packaging?.props || {};
  const watermark = (props.watermark || {}) as Record<string, unknown>;
  const progress = (props.progress_bar || {}) as Record<string, unknown>;
  const patch = (change: Record<string, unknown>) =>
    update({
      ...value,
      packaging: { template, props: { ...props, ...change } },
    });
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState("");
  const applyJSON = (raw: string) => {
    setDraft(raw);
    try {
      const obj = JSON.parse(raw);
      if (
        !obj ||
        typeof obj.props !== "object" ||
        obj.props === null ||
        Array.isArray(obj.props) ||
        !Array.isArray(obj.sfx_cues)
      )
        throw new Error("需要 props 对象和 sfx_cues 数组");
      for (const cue of obj.sfx_cues) {
        if (
          !cue ||
          !["whoosh", "sub_boom", "chime", "pop", "tick"].includes(cue.type) ||
          !Number.isFinite(cue.time_sec) ||
          cue.time_sec < 0 ||
          !Number.isFinite(cue.volume) ||
          cue.volume < 0 ||
          cue.volume > 1
        )
          throw new Error("请检查音效类型、起点和音量（0–1）");
      }
      update({
        ...value,
        packaging: { template, props: obj.props },
        sfx_cues: obj.sfx_cues as SfxCue[],
      });
      setError("");
      onInvalid(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "JSON 格式错误");
      onInvalid(true);
    }
  };
  return (
    <>
      <label>
        包装模板
        <select
          value={template}
          onChange={(e) => {
            setDraft(null);
            setError("");
            onInvalid(false);
            update({
              ...value,
              packaging: {
                template: e.target.value as Packaging["template"],
                props,
              },
            });
          }}
        >
          {Object.entries(PACKAGING_TEMPLATES).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {template !== "none" && (
        <>
          <label>
            水印文字
            <input
              value={String(watermark.text ?? "")}
              onChange={(e) =>
                patch({ watermark: { ...watermark, text: e.target.value } })
              }
            />
          </label>
          <label>
            水印透明度
            <input
              type="number"
              min="0"
              max="1"
              step="0.05"
              value={Number(watermark.opacity ?? 0.5)}
              onChange={(e) =>
                patch({
                  watermark: {
                    ...watermark,
                    opacity: Math.min(1, Math.max(0, Number(e.target.value))),
                  },
                })
              }
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={progress.enabled === true}
              onChange={(e) =>
                patch({
                  progress_bar: { ...progress, enabled: e.target.checked },
                })
              }
            />
            底部进度条
          </label>
          <label>
            进度条标签
            <input
              value={String(progress.label ?? "")}
              onChange={(e) =>
                patch({ progress_bar: { ...progress, label: e.target.value } })
              }
            />
          </label>
        </>
      )}
      <details className="ws-compose-json">
        <summary>高级包装 Props / SFX JSON</summary>
        <textarea
          aria-label="高级包装 Props / SFX JSON"
          aria-invalid={!!error}
          value={
            draft ??
            JSON.stringify({ props, sfx_cues: value.sfx_cues ?? [] }, null, 2)
          }
          onChange={(e) => applyJSON(e.target.value)}
          onBlur={() => {
            if (!error) setDraft(null);
          }}
        />
        {error && <small role="alert">{error}</small>}
      </details>
    </>
  );
}

function VideoComposeClipInspector({
  clip,
  panel,
  readonly,
  onChange,
  onChooseOriginal,
  onChooseSpeech,
}: {
  clip: VideoComposeClip;
  panel: VideoComposeClipPanel;
  readonly: boolean;
  onChange: (patch: Partial<VideoComposeClip>) => void;
  onChooseOriginal: () => void;
  onChooseSpeech: () => void;
}) {
  return (
    <div className="ws-video-compose-inspector nodrag nowheel">
      <strong>{panel === "sound" ? "声音" : "转场"}</strong>
      {panel === "sound" ? (
        <div className="ws-video-compose-sound-fields">
          <button type="button" disabled={readonly} onClick={onChooseOriginal}>
            <Volume2 size={13} />
            {clip.originalAudioSource?.label || "选择原声来源"}
          </button>
          <label>
            <span>原声音量</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={clip.originalVolume}
              disabled={readonly || !clip.originalAudioSource}
              onChange={(event) =>
                onChange({
                  originalVolume: Number(event.target.value),
                })
              }
            />
            <small>{Math.round(clip.originalVolume * 100)}%</small>
          </label>
          {clip.originalAudioSource ? (
            <button
              type="button"
              disabled={readonly}
              onClick={() => onChange({ originalAudioSource: undefined })}
            >
              移除原声
            </button>
          ) : null}
          <button type="button" disabled={readonly} onClick={onChooseSpeech}>
            <Volume2 size={13} />
            添加语音
          </button>
          {clip.speechTracks.map((track, index) => (
            <div className="ws-video-compose-speech-track" key={track.id}>
              <strong>{track.audio?.label || `语音 ${index + 1}`}</strong>
              <label>
                <span>镜头起点</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={track.startTime}
                  readOnly={readonly}
                  onChange={(event) =>
                    onChange({
                      speechTracks: updateSpeechTrack(
                        clip.speechTracks,
                        track.id,
                        { startTime: Number(event.target.value) },
                      ),
                    })
                  }
                />
                秒
              </label>
              <label>
                <span>源起点</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={track.sourceStart}
                  readOnly={readonly}
                  onChange={(event) =>
                    onChange({
                      speechTracks: updateSpeechTrack(
                        clip.speechTracks,
                        track.id,
                        { sourceStart: Number(event.target.value) },
                      ),
                    })
                  }
                />
                秒
              </label>
              <label>
                <span>超出镜头</span>
                <select
                  value={track.fit}
                  disabled={readonly}
                  onChange={(event) =>
                    onChange({
                      speechTracks: updateSpeechTrack(
                        clip.speechTracks,
                        track.id,
                        {
                          fit: event.target
                            .value as VideoComposeSpeechTrack["fit"],
                        },
                      ),
                    })
                  }
                >
                  <option value="trim">自动裁剪</option>
                  <option value="strict">阻止合成</option>
                </select>
              </label>
              <label>
                <span>音量</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={track.volume}
                  disabled={readonly}
                  onChange={(event) =>
                    onChange({
                      speechTracks: updateSpeechTrack(
                        clip.speechTracks,
                        track.id,
                        { volume: Number(event.target.value) },
                      ),
                    })
                  }
                />
                <small>{Math.round(track.volume * 100)}%</small>
              </label>
              <button
                type="button"
                disabled={readonly}
                onClick={() =>
                  onChange({
                    speechTracks: clip.speechTracks.filter(
                      (item) => item.id !== track.id,
                    ),
                  })
                }
              >
                移除
              </button>
            </div>
          ))}
          {clip.blockingIssues.length ? (
            <div className="ws-video-compose-blocking">
              {clip.blockingIssues.map((issue) => (
                <span key={issue}>{issue}</span>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="ws-video-compose-transition-fields">
          <label>
            <span>转场</span>
            <select
              value={clip.transitionToNext.type}
              disabled={readonly}
              onChange={(event) =>
                onChange({
                  transitionToNext: {
                    ...clip.transitionToNext,
                    type: event.target.value as VideoComposeTransitionType,
                  },
                })
              }
            >
              {VIDEO_COMPOSE_TRANSITION_GROUPS.map((group) => (
                <optgroup key={group.name} label={group.name}>
                  {group.options.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          {clip.transitionToNext.type !== "none" ? (
            <label>
              <span>时长</span>
              <input
                type="number"
                min="0.1"
                max="5"
                step="0.1"
                value={clip.transitionToNext.durationMs / 1000}
                readOnly={readonly}
                onChange={(event) =>
                  onChange({
                    transitionToNext: {
                      ...clip.transitionToNext,
                      durationMs: Math.round(Number(event.target.value) * 1000),
                    },
                  })
                }
              />
              秒
            </label>
          ) : null}
        </div>
      )}
    </div>
  );
}

function VideoComposeGlobalSettings({
  composition,
  readonly,
  onChooseAudio,
  onChange,
}: {
  composition: CanvasVideoComposition;
  readonly: boolean;
  onChooseAudio: () => void;
  onChange: (composition: CanvasVideoComposition) => void;
}) {
  const knownResolution = VIDEO_COMPOSE_RESOLUTION_OPTIONS.some(
    (option) => option.value === composition.settings.resolution,
  );
  return (
    <div className="ws-video-compose-global nodrag">
      <label>
        <span>分辨率</span>
        <select
          value={composition.settings.resolution}
          disabled={readonly}
          onChange={(event) =>
            onChange({
              ...composition,
              settings: {
                ...composition.settings,
                resolution: event.target.value,
              },
            })
          }
        >
          {!knownResolution ? (
            <option value={composition.settings.resolution}>
              {composition.settings.resolution.replace("x", " × ")}
            </option>
          ) : null}
          {VIDEO_COMPOSE_RESOLUTION_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>帧率</span>
        <select
          value={composition.settings.fps}
          disabled={readonly}
          onChange={(event) =>
            onChange({
              ...composition,
              settings: {
                ...composition.settings,
                fps: Number(event.target.value),
              },
            })
          }
        >
          <option value={0}>跟随首个镜头</option>
          {[24, 25, 30, 50, 60].map((fps) => (
            <option key={fps} value={fps}>
              {fps} 帧/秒
            </option>
          ))}
        </select>
      </label>
      <div className="ws-video-compose-global-audio">
        <div className="ws-video-compose-global-audio-head">
          <strong>全片声音</strong>
          <button type="button" disabled={readonly} onClick={onChooseAudio}>
            <Plus size={13} />
            添加全片声音
          </button>
        </div>
        {composition.audioTracks.map((track, index) => (
          <div className="ws-video-compose-speech-track" key={track.id}>
            <strong>{track.audio?.label || `全片声音 ${index + 1}`}</strong>
            <label>
              <span>类型</span>
              <select
                value={track.kind}
                disabled={readonly}
                onChange={(event) => {
                  const kind = event.target
                    .value as VideoComposeGlobalAudioTrack["kind"];
                  onChange({
                    ...composition,
                    audioTracks: updateGlobalAudioTrack(
                      composition.audioTracks,
                      track.id,
                      {
                        kind,
                        fit: kind === "music" ? "trim" : "strict",
                        loop: kind === "music" && track.loop,
                        fadeOut:
                          kind === "music" ? Math.max(1, track.fadeOut) : 0,
                      },
                    ),
                  });
                }}
              >
                <option value="music">背景音乐</option>
                <option value="narration">全片语音</option>
              </select>
            </label>
            <label>
              <span>全片起点</span>
              <input
                type="number"
                min="0"
                step="0.1"
                value={track.startTime}
                readOnly={readonly}
                onChange={(event) =>
                  onChange({
                    ...composition,
                    audioTracks: updateGlobalAudioTrack(
                      composition.audioTracks,
                      track.id,
                      { startTime: Number(event.target.value) },
                    ),
                  })
                }
              />
              秒
            </label>
            <label>
              <span>源起点</span>
              <input
                type="number"
                min="0"
                step="0.1"
                value={track.sourceStart}
                readOnly={readonly}
                onChange={(event) =>
                  onChange({
                    ...composition,
                    audioTracks: updateGlobalAudioTrack(
                      composition.audioTracks,
                      track.id,
                      { sourceStart: Number(event.target.value) },
                    ),
                  })
                }
              />
              秒
            </label>
            <label>
              <span>超出全片</span>
              <select
                value={track.fit}
                disabled={readonly}
                onChange={(event) =>
                  onChange({
                    ...composition,
                    audioTracks: updateGlobalAudioTrack(
                      composition.audioTracks,
                      track.id,
                      {
                        fit: event.target
                          .value as VideoComposeGlobalAudioTrack["fit"],
                      },
                    ),
                  })
                }
              >
                <option value="trim">自动裁剪</option>
                <option value="strict">阻止合成</option>
              </select>
            </label>
            {track.kind === "music" ? (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={track.loop}
                    disabled={readonly}
                    onChange={(event) =>
                      onChange({
                        ...composition,
                        audioTracks: updateGlobalAudioTrack(
                          composition.audioTracks,
                          track.id,
                          { loop: event.target.checked },
                        ),
                      })
                    }
                  />
                  <span>循环铺满</span>
                </label>
                <label>
                  <span>淡出</span>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={track.fadeOut}
                    readOnly={readonly}
                    onChange={(event) =>
                      onChange({
                        ...composition,
                        audioTracks: updateGlobalAudioTrack(
                          composition.audioTracks,
                          track.id,
                          { fadeOut: Number(event.target.value) },
                        ),
                      })
                    }
                  />
                  秒
                </label>
              </>
            ) : null}
            <label>
              <span>音量</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={track.volume}
                disabled={readonly}
                onChange={(event) =>
                  onChange({
                    ...composition,
                    audioTracks: updateGlobalAudioTrack(
                      composition.audioTracks,
                      track.id,
                      { volume: Number(event.target.value) },
                    ),
                  })
                }
              />
              <small>{Math.round(track.volume * 100)}%</small>
            </label>
            <button
              type="button"
              disabled={readonly}
              onClick={() =>
                onChange({
                  ...composition,
                  audioTracks: composition.audioTracks.filter(
                    (item) => item.id !== track.id,
                  ),
                })
              }
            >
              移除
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoComposePreview({
  clip,
  item,
  finalOutput,
}: {
  clip?: VideoComposeClip;
  item?: ComposerAssetItem;
  finalOutput?: unknown;
}) {
  const videoUrl = clip?.visualVideo?.mediaUrl || item?.preview.videoUrl || "";
  const videoPosterUrl =
    clip?.visualVideo?.mediaThumbnail || item?.preview.videoPosterUrl || "";
  const hasFinalOutput = hasContentOutput(finalOutput);
  const [mode, setMode] = useState<"clip" | "final">(
    hasFinalOutput ? "final" : "clip",
  );

  useEffect(() => {
    if (hasFinalOutput) {
      setMode("final");
    }
  }, [hasFinalOutput, finalOutput]);

  const showFinalOutput = mode === "final" && hasFinalOutput;
  return (
    <aside className="ws-video-compose-preview">
      <header>
        <strong>
          {showFinalOutput ? "合成结果" : clip?.title || "视频预览"}
        </strong>
        <div className="ws-video-compose-preview-modes">
          <button
            type="button"
            className={!showFinalOutput ? "is-active" : ""}
            disabled={!clip}
            onClick={() => setMode("clip")}
          >
            当前镜头
          </button>
          <button
            type="button"
            className={showFinalOutput ? "is-active" : ""}
            disabled={!hasFinalOutput}
            onClick={() => setMode("final")}
          >
            合成结果
          </button>
        </div>
      </header>
      <div>
        {showFinalOutput ? (
          <CanvasNodeContentView
            output={finalOutput}
            fallback="视频合成结果"
            className="ws-video-compose-final-output"
          />
        ) : videoUrl ? (
          <FirstFrameVideo
            key={videoUrl}
            src={videoUrl}
            poster={videoPosterUrl || undefined}
            controls
            playsInline
            preload={videoPosterUrl ? "none" : "metadata"}
          />
        ) : item?.preview.imageUrl ? (
          <img
            src={item.preview.imageUrl}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span>
            <Play size={28} />
            选择左侧镜头后预览
          </span>
        )}
      </div>
    </aside>
  );
}

function createVideoComposeClip(
  reference: VideoComposeAssetReference,
  sourceEdgeId = "",
): VideoComposeClip {
  return {
    id: uniqueClipId(),
    title: reference.label || "镜头",
    ...(sourceEdgeId ? { sourceEdgeId } : {}),
    visualVideo: reference,
    originalAudioSource: reference,
    duration: 0,
    originalVolume: 1,
    speechTracks: [],
    subtitleTracks: [],
    useOriginalVideo: false,
    blockingIssues: [],
    transitionToNext: {
      type: "none",
      durationMs: 500,
    },
  };
}

type ConnectedVideoComposeReference = {
  edgeId: string;
  reference: VideoComposeAssetReference;
};

type ConnectedVideoComposeReferences = {
  edgeIds: Set<string>;
  resolvedEdgeIds: Set<string>;
  references: ConnectedVideoComposeReference[];
};

function connectedVideoComposeReferences(
  connections: CanvasConnectedMediaReference[],
  items: ComposerAssetItem[],
): ConnectedVideoComposeReferences {
  const edgeIds = new Set<string>();
  const resolvedEdgeIds = new Set<string>();
  const references: ConnectedVideoComposeReference[] = [];
  const edgeReferences = new Map<
    string,
    { complete: boolean; references: VideoComposeAssetReference[] }
  >();
  for (const connection of connections) {
    if (
      !connection.edge.id ||
      canvasMediaReferenceKind(connection.source) !== "video"
    ) {
      continue;
    }
    edgeIds.add(connection.edge.id);
    const edgeState = edgeReferences.get(connection.edge.id) || {
      complete: true,
      references: [],
    };
    edgeReferences.set(connection.edge.id, edgeState);
    const item = connectedReferenceItem(items, connection.source);
    if (!item) {
      edgeState.complete = false;
      continue;
    }
    const itemReferences = referencesFromItem(item, "video");
    if (!itemReferences.length) {
      edgeState.complete = false;
      continue;
    }
    edgeState.references.push(...itemReferences);
  }
  for (const [edgeId, edgeState] of edgeReferences) {
    if (!edgeState.complete || !edgeState.references.length) {
      continue;
    }
    resolvedEdgeIds.add(edgeId);
    references.push(
      ...edgeState.references.map((reference) => ({ edgeId, reference })),
    );
  }
  return { edgeIds, resolvedEdgeIds, references };
}

function reconcileConnectedVideoClips(
  composition: CanvasVideoComposition,
  connected: ConnectedVideoComposeReferences,
) {
  const desiredReferences = new Map<string, ConnectedVideoComposeReference>();
  for (const reference of connected.references) {
    const key = connectedVideoComposeReferenceKey(reference);
    if (key && !desiredReferences.has(key)) {
      desiredReferences.set(key, reference);
    }
  }

  let changed = false;
  const matchedKeys = new Set<string>();
  const clips = composition.clips.flatMap((clip) => {
    // 只有媒体连线由本视图增删片段；依赖连线上的片段归创建它的同步逻辑管理。
    if (
      !clip.sourceEdgeId ||
      !canvasEdgeCarriesMedia({ id: clip.sourceEdgeId })
    ) {
      return [clip];
    }
    if (!connected.edgeIds.has(clip.sourceEdgeId)) {
      changed = true;
      return [];
    }
    if (!connected.resolvedEdgeIds.has(clip.sourceEdgeId)) {
      return [clip];
    }
    const key = connectedVideoComposeReferenceKey({
      edgeId: clip.sourceEdgeId,
      reference: clip.visualVideo,
    });
    if (!key || !desiredReferences.has(key) || matchedKeys.has(key)) {
      changed = true;
      return [];
    }
    matchedKeys.add(key);
    return [clip];
  });

  for (const [key, connected] of desiredReferences) {
    if (matchedKeys.has(key)) {
      continue;
    }
    const referenceKey = videoComposeMediaReferenceKey(connected.reference);
    const existingIndex = clips.findIndex(
      (clip) =>
        !clip.sourceEdgeId &&
        videoComposeMediaReferenceKey(clip.visualVideo) === referenceKey,
    );
    if (existingIndex >= 0) {
      clips[existingIndex] = {
        ...clips[existingIndex],
        sourceEdgeId: connected.edgeId,
      };
    } else {
      clips.push(createVideoComposeClip(connected.reference, connected.edgeId));
    }
    matchedKeys.add(key);
    changed = true;
  }

  return changed ? { ...composition, clips } : composition;
}

function connectedVideoComposeReferenceKey(connected: {
  edgeId: string;
  reference?: VideoComposeAssetReference;
}) {
  const referenceKey = videoComposeMediaReferenceKey(connected.reference);
  return connected.edgeId && referenceKey
    ? `${connected.edgeId}:${referenceKey}`
    : "";
}

function referenceFromItem(
  item: ComposerAssetItem,
): VideoComposeAssetReference | null {
  const assetId = Number(item.refId || 0);
  const versionId = Number(item.versionID || 0);
  if (!assetId || !versionId) {
    return null;
  }
  return { assetId, versionId, label: item.title };
}

function referencesFromItem(
  item: ComposerAssetItem,
  kind: "video" | "audio",
): VideoComposeAssetReference[] {
  const reference = referenceFromItem(item);
  if (!reference) {
    return [];
  }
  const previewUrl =
    kind === "video" ? item.preview.videoUrl : item.preview.audioUrl;
  const mediaItems = mergeVideoComposeMediaItems([
    ...canvasPrimaryMediaItems(item.output, kind),
    ...canvasPrimaryMediaItems(item.asset, kind),
    ...(previewUrl
      ? [
          {
            url: previewUrl,
            thumbnail:
              kind === "video" ? item.preview.videoPosterUrl : undefined,
          },
        ]
      : []),
  ]);
  return mediaItems.length
    ? videoComposeMediaReferences(reference, mediaItems, kind)
    : [reference];
}

function videoAssetReferences(asset: AssetRecord) {
  if (!asset.versionID || asset.kind !== "video") return [];
  return videoComposeMediaReferences(
    { assetId: asset.id, versionId: asset.versionID, label: asset.name },
    canvasPrimaryMediaItems(asset.version?.content, "video"),
    "video",
  );
}

function videoComposeMediaReferences(
  reference: VideoComposeAssetReference,
  mediaItems: Array<{ url: string; thumbnail?: string }>,
  kind: "video" | "audio",
): VideoComposeAssetReference[] {
  const mediaLabel = kind === "video" ? "视频" : "音频";
  return mediaItems.map((media, index) => ({
    ...reference,
    label:
      mediaItems.length > 1
        ? `${reference.label || mediaLabel} · ${mediaLabel} ${index + 1}`
        : reference.label,
    mediaIndex: index + 1,
    mediaUrl: media.url,
    ...(media.thumbnail ? { mediaThumbnail: media.thumbnail } : {}),
  }));
}

function mergeVideoComposeMediaItems(
  items: Array<{ url: string; thumbnail?: string }>,
) {
  const merged = new Map<string, { url: string; thumbnail?: string }>();
  for (const item of items) {
    const url = item.url.trim();
    if (!url) {
      continue;
    }
    const current = merged.get(url);
    if (!current) {
      merged.set(url, { ...item, url });
      continue;
    }
    if (!current.thumbnail && item.thumbnail) {
      merged.set(url, { ...current, thumbnail: item.thumbnail });
    }
  }
  return Array.from(merged.values());
}

function findReferenceItem(
  items: ComposerAssetItem[],
  reference?: VideoComposeAssetReference,
) {
  if (!reference) {
    return undefined;
  }
  return items.find(
    (item) =>
      Number(item.refId || 0) === reference.assetId &&
      Number(item.versionID || 0) === reference.versionId,
  );
}

function createVideoComposeSpeechTrack(
  audio: VideoComposeAssetReference,
): VideoComposeSpeechTrack {
  return {
    id: uniqueTrackId(),
    audio,
    startTime: 0,
    sourceStart: 0,
    fit: "trim",
    kind: "dialogue",
    text: "",
    volume: 1,
  };
}

function createVideoComposeGlobalAudioTrack(
  audio: VideoComposeAssetReference,
): VideoComposeGlobalAudioTrack {
  return {
    id: uniqueTrackId("global-audio"),
    audio,
    startTime: 0,
    sourceStart: 0,
    kind: "music",
    volume: 0.35,
    fit: "trim",
    loop: false,
    fadeOut: 1,
  };
}

function updateSpeechTrack(
  tracks: VideoComposeSpeechTrack[],
  trackId: string,
  patch: Partial<VideoComposeSpeechTrack>,
) {
  return tracks.map((track) =>
    track.id === trackId ? { ...track, ...patch } : track,
  );
}

function updateGlobalAudioTrack(
  tracks: VideoComposeGlobalAudioTrack[],
  trackId: string,
  patch: Partial<VideoComposeGlobalAudioTrack>,
) {
  return tracks.map((track) =>
    track.id === trackId ? { ...track, ...patch } : track,
  );
}

function uniqueClipId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `clip-${crypto.randomUUID()}`;
  }
  return `clip-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function uniqueTrackId(prefix = "speech") {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
