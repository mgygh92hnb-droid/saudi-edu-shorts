---
name: saudi-engineering-explainer
description: Produce an original 45-75 s vertical engineering / mechanical / scientific explainer short in Saudi Arabic (اللهجة السعودية) with this project's pipeline - research and fact check, Saudi script, ElevenLabs narration with word timings, storyboard, code-drawn assets, Remotion animation (SVG / Canvas / three.js), RTL karaoke subtitles, SFX, previews, QA and final export - and keep the foundation docs and lessons up to date. Also runs the one-time progressive reference-video analysis. Use for any request about a new video, short, episode, حلقة, فيديو, script, voice-over, storyboard, render, mechanism animation, or analysing reference videos in this project.
---

# Saudi engineering explainer

## Before anything else (every time)
Read, in this order — they are the memory of the project; do not redo their work:
1. `STYLE_BIBLE.md` — identity «مُخطَّط», colour, technique choice, mechanical motion, camera, transitions, text.
2. `SCRIPT_GUIDELINES.md` — story formula, Saudi dialect, TTS writing, accuracy.
3. `PRODUCTION_WORKFLOW.md` — the 11 steps, commands, gates 🔒 and paid calls 💰.
4. `QUALITY_CHECKLIST.md` — what must be true before showing anything.
5. `LESSONS.md` — mistakes already made; don't repeat them.
6. `ANALYSIS_REPORT.md` — evidence behind ⏳ values. If it says NOT RUN and `references/videos/` has videos → step 0.
New session: `bash tools/setup.sh` first.

## Hard rules
- Gates: 🔒 script approval before any paid call; 🔒 voice pick; 🔒 storyboard + stills; 🔒 final. "Just do it" after
  the script lets you skip the middle gates, never the paid-call approval.
- 💰 Never pass `--approved` to tts.py / sfx.py without the client's OK for that call. Never print or commit keys.
- Original work only: references teach principles, never copy their artwork, scripts, characters, shots or music.
- Simplest technique that reaches the quality (STYLE_BIBLE §5). 3D only when depth carries meaning.
- Mechanisms are driven by real kinematics, not eyeballed keyframes (STYLE_BIBLE §6).

## Step 0 — Reference analysis (once; results are permanent)
1. `.venv/bin/python -I tools/analyze/analyze_refs.py` → `references/analysis/<video>/` + `SUMMARY.md`.
   All numbers (colour, camera motion, cuts, loudness, words/s, sync) are measured in code: never "look" for them.
2. Visual pass per video, cheapest first, from `references/analysis/<video>/INDEX.md`:
   Tier 1 (1 fps overview, read all) → Tier 2 (4 fps windows: hook, cuts, moves, spikes, end — only those Tier 1
   raised questions about) → Tier 3 (native fps, object/mechanical motion — only for mechanism timing/easing).
   Plus the transcript. Fill the per-video template in ANALYSIS_REPORT.md with frame references.
   More than ~5 videos: one sub-agent per topic (visual style · mechanisms + cross-sections · camera + transitions ·
   narration + sync), each given INDEX.md paths and asked for numbers + frame refs in ≤ 200 words; save their
   answers yourself into ANALYSIS_REPORT.md.
3. Cross-video patterns → rules: fill the patterns table; replace ⏳ values in STYLE_BIBLE / SCRIPT_GUIDELINES;
   update `src/lib/theme.ts` (and CAPTION / motion defaults); build any missing technique as a component in
   `src/components/` and add it to `src/gallery/ComponentGallery.tsx`. Keep our own identity — adopt principles.
4. Change the status lines, commit, push → 🔒 client approves the foundation.

## Steps 1–11
Follow `PRODUCTION_WORKFLOW.md` exactly. Skill-specific notes per step:
- **1 Research:** prefer standards bodies, textbooks, manufacturers, official/peer-reviewed sources; two sources for
  surprising numbers. Also note what the mechanism *looks like inside* (for cross-sections).
- **2 Script:** SCRIPT_GUIDELINES; each sentence must map to one visual you can actually build.
- **4–5 Voice:** audition once; tts.py → words.json; verify_voice.py (WER ≤ 15 %).
- **6 Storyboard:** per scene: anchor word, objects, the physics driving each movement (e.g. "crank 1 rev/2 s,
  piston via crankSlider"), camera (creep/glide/zoom-through), technique, transition, SFX. Write shots.json.
- **7 Assets:** reuse `svg/mechanisms` (GearTrain, PistonEngine/crankSlider, Spring, PipeFlow, Cutaway, HatchDefs,
  Callout, Graph), `svg/primitives`, `canvas/ParticleField`, `three/Cutaway3D` (CutMesh, InkMesh). New reusable
  parts → components + gallery. Check the gallery still renders (stills at frames 60 and 230).
- **8 Animation:** template in `src/episodes/_template`; Remotion skills: `remotion-best-practices` router,
  `remotion-markup` (timing, sequencing, transitions, 3d, arabic-text, audio, sfx), `remotion-captions`.
  three.js techniques (toon/ink post, lens blur, sight-line culling, deterministic posing) can be borrowed from
  `cartoon-3d-short/templates/bridge/` — its characters, story and cartoon world are not our style.
- **10 Previews:** draft render; inspect it with the same progressive tiers (run analyze_refs.py on `out/<slug>`),
  go through QUALITY_CHECKLIST B–E, fix, repeat. For a look-match pass reuse cartoon-3d-short's "Look-match loop"
  (measure → sandbox per owner → merge → verify with side-by-side sheets).
- **11 Final:** render.py full → QA PASS → 🔒.

## After every production (continuous improvement)
1. Append to `LESSONS.md` (problem · cause · fix · where it lives).
2. Promote reusable code to `src/components/` / `tools/` and the gallery.
3. If a rule changed, update the foundation doc it belongs to and, if procedural, this skill.
4. Commit and push to the project repository.

## Gotchas
See LESSONS.md (browser, QA planned events, gear phase, cutaway shading, clipping, zod pin, caption detector,
atomic caches, HF CDN hosts). Plus: `createTikTokStyleCaptions` needs a leading space on every word but the first
(tts.py does this); Arabic SVG `<text>` needs `direction="rtl"`; ElevenLabs `language_code` is rejected by some
models (tts.py retries without it).
