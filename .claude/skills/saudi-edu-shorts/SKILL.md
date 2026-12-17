---
name: saudi-edu-shorts
description: Produce an original 45-75 s vertical engineering / educational animated short in Saudi Arabic (اللهجة السعودية) with this project's pipeline - research, Saudi script, ElevenLabs voice with word timings, storyboard, assets, Remotion animation (SVG / Canvas / three.js / Lottie), RTL karaoke subtitles, SFX + music, QA and final export. Also runs the one-time reference-video style analysis that fills STYLE_BIBLE.md. Use when the user asks for a new video/short/episode/حلقة/فيديو, a script in Saudi Arabic, a voice-over, a storyboard, a render, or to analyse reference videos.
---

# Saudi engineering & educational shorts

Project root = the folder holding `STYLE_BIBLE.md`, `config/production.json` and `src/`.
**Read `STYLE_BIBLE.md` fully before any script or frame.** If it still says FOUNDATION / ⏳ PENDING-REF and
reference videos now exist in `references/videos/`, do step 0 first.

New session? Run `bash tools/setup.sh` (idempotent: npm, venv, whisper.cpp + model, SFX library, typecheck).

## Approval gates (never skip)
| Gate | After step | The client approves |
|---|---|---|
| G0 | 0 | STYLE_BIBLE.md (once, after the reference analysis) |
| G1 | 1 | topic + research + script (`episodes/<slug>/script.md`) |
| G2 | 2 | voice (audition of the voice once; each episode's `voice.mp3` + voice_check) |
| G3 | 3-4 | storyboard + key stills |
| G4 | 7 | final video |
Ask at each gate; after G1 the client may say "just do it" → continue to G4 without stopping, but still report.

## Layout
```
STYLE_BIBLE.md                 the look + voice + story rules (source of truth)
config/production.json         voice id/model/settings, loudness, video spec
references/videos/             reference videos (git-ignored, private study)
references/analysis/           measured output of analyze_refs.py (committed)
episodes/<slug>/               research.md, script.md, storyboard.md, assets.md, shots.json, review/
public/episodes/<slug>/        voice.mp3/.wav, alignment.json, words.json, episode media
public/sfx/, public/music/     sound library (synth base + ElevenLabs generated, cached)
src/lib/                       theme (tokens), fonts, motion (creep/kick/pop), timeline (word-anchored scenes), episode
src/components/                ArabicCaptions, SoundLayer, svg/primitives, three/ThreeStage, canvas/ParticleField
src/episodes/<slug>/           Episode.tsx + storyboard.ts (from _template), registered in registry.tsx
tools/                         setup.sh, new_episode.py, analyze/, voice/, audio/, render/
```

## Step 0 — Reference analysis (once; result is permanent)
1. `.venv/bin/python -I tools/analyze/analyze_refs.py` → `references/analysis/<video>/` (meta, shots, per-frame colour +
   optical-flow camera motion, palette per shot, keyframes, 1 fps overview sheets, 2 s/60-frame sheets, loudness,
   whisper transcript with words/s) + `references/analysis/SUMMARY.md`.
2. **Progressive visual pass** (coarse → fine, never all frames at once):
   a. overview sheets of every video → the story arc, recurring objects, scene types;
   b. keyframes per shot → composition, palette, line/texture, typography, characters;
   c. 60-frame sheets only around moves/transitions listed in REPORT.md → easing, timing, transition mechanics;
   d. transcripts → hook wording, beat structure, sentence length, dialect, analogies.
   For more than ~6 videos, split by topic over sub-agents (story / visual / motion+transitions / sound+narration)
   with the method of `cartoon-3d-short` "Look-match loop" step 1: numbers, not adjectives; frame references.
3. Rewrite every ⏳ section of STYLE_BIBLE.md with measured numbers + frame refs; fill Appendix A/B; then update the
   tokens in `src/lib/theme.ts` (and CAPTION/motion defaults) to match. Change the status line. → **G0**.

## Step 1 — Research & script (Saudi Arabic)
- `.venv/bin/python tools/new_episode.py <slug> <CompId> "<عنوان>"`.
- `research.md`: one idea, facts table with sources (prefer standards bodies, textbooks, official engineering
  sources; two sources for any surprising number), the everyday Saudi analogy, misconceptions.
- `script.md`: structure per STYLE_BIBLE §3, dialect per §2. The narration block is exactly what TTS reads:
  spoken numbers as words, tricky words spelled phonetically, ≤12 words per sentence, ~2.6 words/s × target seconds.
  eleven_v3 audio tags allowed sparingly in square brackets ([excited], [whispers]) — they are not spoken.
- Self-check before G1: every claim in the facts table? hook in ≤3 s? one idea only? would a Saudi say it this way?

## Step 2 — Voice (ElevenLabs)
- Needs network access to api.elevenlabs.io + a key (env `ELEVENLABS_API_KEY` or the environment's network secret).
- First time only — **voice audition**: `tools/voice/tts.py --list-voices`; pick 3-4 Saudi/Gulf voices
  (Voice Library, accent Saudi/Gulf), render the same 2 sentences with `--text "…" --voice <id> --out out/audition/<name>`,
  send them to the client, save the chosen id in `config/production.json`.
- `.venv/bin/python tools/voice/tts.py <slug>` → voice.mp3/wav + words.json (character timings grouped to words).
- `.venv/bin/python tools/voice/verify_voice.py <slug>` → whisper.cpp re-transcribes; WER ≤ 15 % and no dropped
  number/term, otherwise fix spelling in the narration and regenerate. Hand-fix word boundaries in words.json only
  if a caption is visibly off. → **G2**.

## Step 3 — Storyboard
- `storyboard.md`: one row per scene, anchored to its first narration word; visual, camera, technique, transition,
  SFX. Mirror it in `src/episodes/<slug>/storyboard.ts` (`fromWord`, use `findWord(words,"…")` to locate).
- Pick the technique per scene:
  - **SVG** (`components/svg/primitives`: DrawPath, Vector, Gear, Dimension, BlueprintGrid + `@remotion/paths`,
    `@remotion/shapes`): diagrams, schematics, graphs, labels, line-drawing reveals.
  - **Canvas** (`ParticleField`, custom 2D with `random()` seeds): flows, particles, heat, fields, many objects.
  - **three.js** (`ThreeStage`, `@remotion/three`, drei): machines, structures, anything that must rotate or be
    seen from a moving camera. Frame-driven only (no useFrame/clocks). Follow `cartoon-3d-short` for a toon/ink look.
  - **Lottie** (`@remotion/lottie`): only for licensed/our own small UI animations.
- Write `episodes/<slug>/shots.json` (scene frame ranges, crossfades, planned flashes/kicks) for QA.

## Step 4 — Visual assets
- Prefer code-drawn assets (SVG/three.js) so they stay editable and on-style. List every asset with source + licence
  in `assets.md` (CC0/own only; Kenney CC0 kits OK; no stock with unclear licence; no logos/brands without permission).
- Key stills for G3: `npx remotion still src/index.ts <CompId> out/<slug>/stills/<scene>.png --frame=<f> --scale=0.5`
  (one per scene), contact sheet with `.claude/skills/cartoon-3d-short/templates/scripts/sbs_sheet.py` beside
  reference keyframes. Check them against STYLE_BIBLE §4-§7 before showing. → **G3**.

## Step 5 — Animation (Remotion)
- Read the Remotion skills as needed: `remotion-best-practices` (router), `remotion-markup/` (animations, timing,
  sequencing, transitions, 3d, arabic-text, audio, sfx, light-leaks, motion-blur), `remotion-captions`, `remotion-render`.
- Rules: everything from `useCurrentFrame()`; scenes from `resolveScenes()`; visual reactions 0-3 f before the word;
  every hold creeps; impacts use `kick()`; colours/fonts only from `theme.ts`; Arabic text `dir="rtl"`, word-level only.
- Draft renders: `.venv/bin/python tools/render/render.py <CompId> <slug> --draft` (half-res, fast).

## Step 6 — Audio sync, subtitles, SFX
- Subtitles: `<ArabicCaptions captions={words} />` (already in the template); check sync on draft.
- SFX: list `{at: wordFrame(...), src: "sfx/whoosh.wav"}` in Episode.tsx; base library `tools/audio/sfx.py list`;
  custom `tools/audio/sfx.py gen "<english prompt>" name 1.5`.
- Music: `tools/audio/sfx.py music "<style prompt>" <slug>_bed <seconds>`, pass to `SoundLayer music=… speechSpans=…`
  (speech spans from words.json gaps). Lock picture timing before final SFX placement.

## Step 7 — QA & export
- `.venv/bin/python tools/render/render.py <CompId> <slug>` → `out/<slug>/<slug>.mp4` (loudnorm −14 LUFS / −1 dBTP)
  + `episodes/<slug>/review/qa/report.md` with PASS/FAIL gates and 2 s contact sheets.
- Then a review pass (sub-agent at high effort if available) over the sheets + script: facts, dialect, sync (±2 f),
  safe areas, readability (labels ≥ 40 px), style vs bible; fix → re-render → re-QA until PASS and clean.
- Deliver with SendUserFile; append lessons to `episodes/<slug>/review/NOTES.md` and, if general, to this skill's
  Gotchas. → **G4**.

## Gotchas
- Remotion cannot download its Chrome in sandboxed sessions: `remotion.config.ts` uses `/opt/pw-browsers/chromium_headless_shell` when present (or `REMOTION_BROWSER`). three.js needs `--gl=angle` (set in config).
- Crossfades and intentional shakes register as "pops" in QA unless listed in `shots.json` (`xfade`, `planned`).
- `createTikTokStyleCaptions` needs a leading space on every word but the first (tts.py does this).
- Arabic in SVG `<text>`: add `direction="rtl"`; never split words into letters.
- ElevenLabs `language_code` is rejected by some models → tts.py retries without it.
- Every ElevenLabs call is cached in `.cache/` by content hash: re-runs are free; delete the cache entry to force a new take.
