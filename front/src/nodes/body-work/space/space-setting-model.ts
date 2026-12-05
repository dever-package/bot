import {
  decodeStoryboardMaterial,
  parseCanvasDocument,
  type StoryboardMaterial,
  type StoryboardVisualMode,
  type StoryboardVoiceMode,
} from "./space-storyboard";
import type { SpaceCanvasNode } from "./types";

export type SettingDocument = {
  type: "setting";
  version: 1;
  title: string;
  visual_mode: StoryboardVisualMode;
  style_prompt: string;
  aspect_ratio: string;
  voice_mode?: StoryboardVoiceMode;
  materials: StoryboardMaterial[];
};

export function parseSettingOutput(value: unknown): SettingDocument | null {
  return parseCanvasDocument(value, (row) => {
    if (row.type !== "setting" || row.version !== 1 || !Array.isArray(row.materials)) return null;
    const materials = row.materials.map(decodeStoryboardMaterial);
    if (materials.some((item) => !item)) return null;
    const voiceMode = row.voice_mode === "native" || row.voice_mode === "auto" || row.voice_mode === "off"
      ? row.voice_mode
      : undefined;
    return { ...row, ...(voiceMode ? { voice_mode: voiceMode } : {}), materials } as SettingDocument;
  });
}

export function settingNodeDocument(node: SpaceCanvasNode) {
  return parseSettingOutput([node.asset?.version?.content, node.resultOutput]);
}
