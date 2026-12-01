import { pullStoryChapters } from "./space-story-chapters";
import { storyChapterNode } from "./space-story-setting-reference";
import { createStorySettingGroup, storySettings, storySettingDocument } from "./space-story-setting";
import { settingNodeDocument } from "./space-setting-model";
import { parseStoryboardOutput } from "./space-storyboard";
import type { BackendNodeRunner } from "./space-node-runtime";
import type { AssetCate, PowerOption, SpaceCanvasNode, SpaceCanvasState } from "./types";

type StoryGenerationInput = {
  canvas: SpaceCanvasState;
  storyNodeId: string;
  assetCate: AssetCate;
  powers: PowerOption[];
  updateCanvas: (canvas: SpaceCanvasState) => void;
  runNode: BackendNodeRunner;
  openNode: (node: SpaceCanvasNode) => void;
  isRunning: (nodeId: string) => boolean;
};

export type StorySettingChoice = { settingId: string } | { style: string };

export async function generateStorySetting(input: StoryGenerationInput & StorySettingChoice) {
  let setting: SpaceCanvasNode | undefined;
  if ("settingId" in input) {
    const settingId = input.settingId;
    setting = storySettings(input.canvas, input.storyNodeId).find((node) => node.id === settingId);
    if (!setting) throw new Error("这套设定不属于当前故事");
  } else {
    const created = createStorySettingGroup(input);
    setting = created.node;
    input.updateCanvas(created.canvas);
  }
  if (settingNodeDocument(setting) || input.isRunning(setting.id)) {
    input.openNode(setting);
    return;
  }
  await input.runNode(setting);
}

export async function generateStoryboards(input: StoryGenerationInput & { settingId: string; unitIds: string[] }) {
  const canvas = pullStoryChapters(input);
  const story = canvas.nodes.find((node) => node.id === input.storyNodeId)!;
  const assetId = Number(story.asset?.id || story.resultRef?.asset_id);
  const selected = new Set(input.unitIds);
  const targets = storySettingDocument(story)!.units
    .filter((unit) => selected.has(unit.id))
    .map((unit) => storyChapterNode(canvas.nodes, canvas.edges, input.settingId, assetId, unit.id)!);
  if (canvas !== input.canvas) input.updateCanvas(canvas);
  let existing: SpaceCanvasNode | undefined;
  for (const node of targets) {
    if (parseStoryboardOutput([node.asset?.version?.content, node.resultOutput]) || input.isRunning(node.id)) {
      existing ||= node;
    } else {
      await input.runNode(node);
    }
  }
  if (targets.length === 1 && existing) input.openNode(existing);
}
