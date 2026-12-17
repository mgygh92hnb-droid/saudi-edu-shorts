import type { Scene } from "../../lib/timeline";

// Mirror of episodes/__SLUG__/storyboard.md. fromWord = index into public/episodes/__SLUG__/words.json
// (use findWord(words, "كلمة") in Episode.tsx when indexes are easier to find by text).
export const SCENES: Scene[] = [
  { id: "hook", fromWord: 0, visual: "" },
];

/** frames of crossfade between scenes (0 = hard cut) */
export const XFADE: Record<string, number> = {};
