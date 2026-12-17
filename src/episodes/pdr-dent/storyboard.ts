import type { Scene } from "../../lib/timeline";

// Mirror of episodes/pdr-dent/storyboard.md. fromWord = index into public/episodes/pdr-dent/words.json
// (use findWord(words, "كلمة") in Episode.tsx when indexes are easier to find by text).
export const SCENES: Scene[] = [
  { id: "hook", fromWord: 0, visual: "" },
];

/** frames of crossfade between scenes (0 = hard cut) */
export const XFADE: Record<string, number> = {};
