# PRODUCTION WORKFLOW

Every video follows these 11 steps in order. Commands run from the project root. 🔒 = client approval gate.
💰 = paid API call: never run without the client's explicit OK for that call (tools refuse without `--approved`).

## 0. Once per project / new session
- New session: `bash tools/setup.sh` (npm, Python venv, whisper.cpp + model, third-party skill frames, SFX library, typecheck).
- Read: STYLE_BIBLE.md, SCRIPT_GUIDELINES.md, QUALITY_CHECKLIST.md, LESSONS.md, ANALYSIS_REPORT.md.
- Reference analysis (only if ANALYSIS_REPORT.md is not complete and videos exist in `references/videos/`):
  skill step 0 → 🔒 client approves the updated foundation docs.

## 1. Research & fact check
`.venv/bin/python tools/new_episode.py <slug> <CompId> "<العنوان>"` → fill `episodes/<slug>/research.md`
(facts table with sources, the analogy, misconceptions, possible visuals).

## 2. Script (Saudi Arabic)
`episodes/<slug>/script.md` per SCRIPT_GUIDELINES.md; the ```narration block is the exact TTS text.

## 3. 🔒 Script approval
Send research summary + script. Nothing paid happens before this approval.

## 4. 💰 Narration (ElevenLabs)
- ✅ Narrator approved by the client (2026-12-17): «Jeddawi – Calm, Confident, and Deep» `yXEnnEln9armDCyhkXcA`,
  `eleven_multilingual_v2`, speed 1.15 (config/production.json; see LESSONS L-016). Re-audition only if the client asks.
- Cost check: `tools/voice/tts.py <slug>` prints characters + estimated credits and stops.
- Run: `tools/voice/tts.py <slug> --approved` → voice.mp3/.wav + alignment.json (cached by content hash).
- Pace: `tools/voice/tighten.py <slug> --max-gap 0.2 --tempo 1.08` → no pause > 0.2 s, ~2.4 words/s (L-017).

## 5. Narration timings
- tts.py writes `public/episodes/<slug>/words.json` from ElevenLabs character timings.
- `tools/voice/verify_voice.py <slug>` (whisper.cpp, local, free) → WER ≤ 15 % and no dropped numbers/terms,
  else fix spelling/tashkeel and regenerate that take (💰 again → ask).

## 6. Storyboard
`storyboard.md`: every scene with its anchor word, objects, movement (with the physics driving it), camera, technique
(STYLE_BIBLE §5), transition, SFX. Mirror in `src/episodes/<slug>/storyboard.ts`; write `shots.json` for QA.

## 7. Visual assets
Code-drawn first (svg/mechanisms, three/Cutaway3D, ParticleField). New reusable parts go to `src/components/`
and into ComponentGallery. External assets: CC0/own only, listed in `assets.md`.
Key stills: `npx remotion still src/index.ts <CompId> out/<slug>/stills/<scene>.png --frame=<f> --scale=0.5` → 🔒 storyboard + stills.

## 8. Animation (Remotion)
`src/episodes/<slug>/Episode.tsx`: scenes via `resolveScenes()`, frame-driven only, tokens from theme.ts.
Remotion skills for reference: remotion-best-practices (router), remotion-markup (timing, sequencing, transitions,
3d, arabic-text, audio, sfx), remotion-captions, remotion-render.

## 9. Sync: subtitles, narration, SFX, music
Captions from words.json (template). SFX at `wordFrame()` of their word (library: `tools/audio/sfx.py list`;
custom 💰 `sfx.py gen ... --approved`). Music bed 💰 `sfx.py music ... --approved` or none. Lock picture first.

## 10. Low-res previews → inspect → fix
`.venv/bin/python tools/render/render.py <CompId> <slug> --draft` → `out/<slug>/draft.mp4`.
Inspect with the progressive method (1 fps sheet of the whole draft, then 4 fps / native around mechanisms):
`.venv/bin/python -I tools/analyze/analyze_refs.py out/<slug> out/<slug>/selfcheck` works on our own drafts too.
Go through QUALITY_CHECKLIST.md; fix; repeat until clean.

## 11. Final export
`.venv/bin/python tools/render/render.py <CompId> <slug>` → `out/<slug>/<slug>.mp4` (−14 LUFS, −1 dBTP) + QA report
(`episodes/<slug>/review/qa/report.md` must say PASS) → 🔒 client approves the final video.

## After every video — continuous improvement
- Append lessons to `LESSONS.md` (problem → cause → fix → where the fix now lives).
- Promote reusable code to `src/components/` / `tools/`; update STYLE_BIBLE / SCRIPT_GUIDELINES / the skill when a
  rule changed; commit and push.
