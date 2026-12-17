// Render look-check stills from ONE bundle (fast iteration).
// Usage: node tools/render/stills.mjs <CompositionId> <outPrefix> <frame,frame,...> [scale=0.5]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [comp, prefix, framesArg, scaleArg] = process.argv.slice(2);
if (!comp || !prefix || !framesArg) {
  console.error("usage: node tools/render/stills.mjs <Comp> <outPrefix> <f1,f2,...> [scale]");
  process.exit(1);
}
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const browserExecutable = process.env.REMOTION_BROWSER || "/opt/pw-browsers/chromium_headless_shell";
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable, chromiumOptions: { gl: "angle" } });
fs.mkdirSync(path.dirname(path.resolve(prefix)), { recursive: true });
for (const f of framesArg.split(",").map(Number)) {
  const output = `${prefix}${String(f).padStart(5, "0")}.jpg`;
  await renderStill({ serveUrl, composition, frame: f, output, imageFormat: "jpeg", jpegQuality: 85, scale: Number(scaleArg ?? 0.5), browserExecutable, chromiumOptions: { gl: "angle" } });
  console.log(output);
}
fs.rmSync(serveUrl, { recursive: true, force: true });
