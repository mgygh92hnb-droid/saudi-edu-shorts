import type { Caption } from "@remotion/captions";

// words.json = Caption[] (Remotion caption format), produced by tools/voice/align.py from the
// ElevenLabs character alignment (or whisper.cpp as a fallback).
export type Words = Caption[];

export type Scene = {
  id: string;
  /** index of the first narration word of this scene (inclusive) */
  fromWord: number;
  /** what the viewer sees (storyboard text, Arabic or English) */
  visual?: string;
  /** visual reactions lead their word by this many frames (default 2) */
  lead?: number;
};

export const msToFrame = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

/** Frame at which word i starts, minus a lead so visuals land just before the word. */
export const wordFrame = (words: Words, i: number, fps: number, lead = 2) =>
  Math.max(0, msToFrame(words[Math.min(i, words.length - 1)].startMs, fps) - lead);

/** Find the first word index whose text contains `needle` (after `after`). */
export const findWord = (words: Words, needle: string, after = 0) => {
  const strip = (s: string) => s.replace(/[\u064B-\u065F\u0670.,،؟?!:"«»]/g, "").trim();
  const i = words.findIndex((w, k) => k >= after && strip(w.text).includes(strip(needle)));
  if (i < 0) throw new Error(`word not found: ${needle}`);
  return i;
};

/** Resolve scenes to [from, duration] frame ranges; the last scene runs to `total`. */
export const resolveScenes = (scenes: Scene[], words: Words, fps: number, total: number) =>
  scenes.map((s, k) => {
    const from = k === 0 ? 0 : wordFrame(words, s.fromWord, fps, s.lead ?? 2);
    const next = scenes[k + 1];
    const to = next ? wordFrame(words, next.fromWord, fps, next.lead ?? 2) : total;
    return { ...s, from, duration: Math.max(1, to - from) };
  });

export const totalFrames = (words: Words, fps: number, tailMs = 700) =>
  msToFrame((words.at(-1)?.endMs ?? 0) + tailMs, fps);
