import type { Scene } from "../../lib/timeline";

// Smoke-test storyboard: one scene per rendering technique.
export const SCENES: Scene[] = [
  { id: "svg-gears", fromWord: 0, visual: "SVG: blueprint grid, gears draw on and mesh" },
  { id: "canvas-flow", fromWord: 4, visual: "Canvas: particle flow + force vector" },
  { id: "three-beam", fromWord: 8, visual: "three.js: I-beam rotates, bends on the key word" },
];
