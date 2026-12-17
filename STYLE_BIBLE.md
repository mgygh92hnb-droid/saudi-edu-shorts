# STYLE BIBLE — Saudi engineering & educational animated shorts

> **Status (2026-12-17): FOUNDATION. Reference analysis NOT yet run: no reference videos were provided.**
> Sections marked **⏳ PENDING-REF** hold *provisional defaults* (taken from the installed `cartoon-3d-short` skill's
> measured study + general short-form practice) and must be replaced by measured values from OUR reference videos.
> Sections marked **✅ HOUSE RULE** are our own decisions and do not depend on the references.
>
> To complete: put the videos in `references/videos/`, run
> `.venv/bin/python -I tools/analyze/analyze_refs.py`, then do the visual pass (skill step 0) and rewrite every
> ⏳ section with numbers + frame references (`references/analysis/<video>/sheets/f00120.jpg #134`).
> Every agent and every future session reads THIS file before writing a script or a frame.

---

## 1. Format ✅ HOUSE RULE
- Vertical 9:16, **1080×1920, 30 fps**, H.264 (crf 16) + AAC 320k, 48 kHz. Platforms: TikTok, Reels, YouTube Shorts, Snapchat.
- Length **45–75 s**. Voice starts at frame 0–4: no logo intro, no outro card, no "subscribe" CTA in the picture.
- Safe areas (platform UI): keep text/key action out of top 220 px, bottom 420 px, sides 70 px (`SAFE` in `src/lib/theme.ts`).
- Loudness **−14 LUFS integrated, −1 dBTP** (two-pass loudnorm in `tools/render/render.py`).

## 2. Language & narration ✅ HOUSE RULE (delivery numbers ⏳ PENDING-REF)
- **Saudi Arabic, "white" Saudi dialect** (اللهجة البيضاء): understood from Riyadh to Jeddah to Dammam. Not MSA news-reader, not heavy regional slang.
  - Natural markers, used lightly: ليش، وش، كذا، الحين، زي، مرّة (= very)، ترى، يعني، طيب، عشان، يصير، حق.
  - Technical terms: the standard Arabic term first; if Saudis really say the English word (فيوز، بريك، سكراب، كمبروسر) use it as spoken.
  - Sentences **≤ 12 words**, one idea each. Present tense for stories. Second person «تخيّل إنك…» or a named everyman (فهد، نورة، أبو سعد).
- Numbers that are *spoken* are written as words in the narration block (TTS reads them correctly); numbers on screen use Arabic-Indic digits ٠١٢٣ or Latin digits **consistently per episode** (default: Latin digits for engineering values, e.g. 220V, 9.8 m/s²).
- Pace: provisional **2.5–2.8 words/s** (Arabic words are longer than English; ≈ 3.7 English words/s). ⏳ replace with measured `wps` from references.
- One narrator, one steady energetic tone, no pauses > 0.35 s except the one deliberate beat before the reveal. ⏳ confirm against reference pause stats.
- Every fact is true and sourced in `research.md`. Jokes come from real facts, never invented ones.

## 3. Storytelling formula ⏳ PENDING-REF (provisional = proven formula from cartoon-3d-short, adapted)
1. **الخطّاف (0–3 s):** a paradox or surprising fact as a statement, no setup. «الجسر هذا طاح… بس لأن ناس مشوا عليه.»
2. **السياق (1–2 lines):** place, year, a person, a number.
3. **التصعيد (3–5 beats):** stakes climb, each beat a little bigger; one short in-character line allowed.
4. **المحور:** «طيب ليش؟» / «السالفة إن…» → the mechanism.
5. **الشرح:** ONE engineering idea through ONE everyday Saudi analogy (the swing → المرجيحة, pressure → الدلة/قدر الضغط, heat → المكيف/السيارة في الظهر).
6. **النهاية:** consequence or rule it created, then a callback twist in the last line. The video ends on the last word.
- Never narrate what the viewer already sees; the picture shows, the voice explains *why*.

## 4. Visual style ⏳ PENDING-REF
Provisional look (in `src/lib/theme.ts`, change there only):
- "Engineering blueprint meets clean flat illustration": deep navy ground `#0E1A2B`, blueprint grid, flat-shaded objects with **near-black ink outlines** (`#0B0A0C`, ~5 px at 1080 w), one accent colour per idea (`#FFB23F`), blue for the system (`#2F8FFF`), red only for danger/failure.
- 3D objects (three.js): low-poly, flat/toon shading, warm key + cool fill, no photoreal textures.
- Colour targets to measure from references: median luma, contrast (luma std), p2/p98, saturation, top palette per shot (`SUMMARY.md` columns `luma contrast p2 p98 sat top_colors`).
- **To fill:** character design (if any), object vocabulary, line weight, texture/grain, depth-of-field use, background treatment, light changes per story beat.

## 5. Camera & motion ⏳ PENDING-REF
Provisional rules (cartoon-3d-short measurements):
- Every hold **creeps** (push-in 0.15–0.35 %/frame; 0.6 %/f on punch words); no static hold ≥ 4 frames (`creep()` in `src/lib/motion.ts`).
- Moves are smootherstep glides of 18–40 frames, or ease-out bursts (peak at first frame, decay over 8–10 f).
- Impacts: flip-sign shake decaying over 7 frames (`kick()`).
- Visual reactions land **0–3 frames before** their word (`wordFrame(..., lead=2)`).
- **To fill from `motion.json`:** hold/creep/pan/zoom/whip shares, median move length, peak speeds, roll angles.

## 6. Transitions ⏳ PENDING-REF
Provisional: hard cut on big jumps; 6–8 frame crossfade on place/time change; match-cut through an object (follow the electron, the water drop) as the signature transition; 4-frame white flash after the hook.
**To fill:** cut rate (`cuts_min`), median shot length, transition types seen on the sheets.

## 7. On-screen text & subtitles ✅ HOUSE RULE
- **Subtitles ON**: word-highlight karaoke captions, 2–3 words per page, Tajawal ExtraBold 78 px, white with 10 px black stroke, active word in accent `#FFB23F`, centred at 68 % height (`ArabicCaptions`).
- Arabic typography rules (from `remotion-markup/arabic-text.md`): `dir="rtl"` + `lang="ar"` on every Arabic block; animate **words, never letters** (letters must stay joined); no `letterSpacing`; fonts vendored in `public/fonts` (Tajawal, IBM Plex Sans Arabic, Cairo, Noto Naskh Arabic).
- Labels/units on diagrams: IBM Plex Sans Arabic Bold; units in Latin (V, A, kg, m/s).
- ⏳ Caption position/size/style to be matched to the reference if theirs differs and the client prefers it.

## 8. Sound ✅ HOUSE RULE (levels ⏳ PENDING-REF)
- Voice: ElevenLabs (`config/production.json` → model `eleven_v3`, Saudi voice chosen in the voice audition). Voice is the loudest element.
- Music: original instrumental bed (ElevenLabs music or licensed), ducked ~18 dB under speech, rises in gaps.
- SFX on every visual event that has a physical cause (click, whoosh on moves, clank on metal, pop on appear). Base library: `public/sfx/` (synthesized, ours), custom: `tools/audio/sfx.py gen`.
- ⏳ Measured reference loudness/LRA and music-to-voice ratio go here.

## 9. Originality ✅ HOUSE RULE
- References are for **style study only**: never copy their scripts, characters, shots, music or branding; never name the channel in our content; never upload or redistribute reference files (`references/videos/` is git-ignored).
- Story, characters, voice and music are always our own.

## 10. Quality bar ✅ HOUSE RULE
QA gates (automatic, `tools/render/qa.py`): spec 1080×1920@30, −14 ±1 LUFS, no black/white/frozen frames, ≤ 3 unplanned pops.
Human/agent review (skill step 7): facts correct · dialect natural · every sentence illustrated · captions in sync (±2 f) · nothing in unsafe areas · style matches this bible.

---

## Appendix A — Reference measurements ⏳ PENDING-REF
_(paste `references/analysis/SUMMARY.md` medians here and cite the sheets used)_

## Appendix B — Visual pass notes per video ⏳ PENDING-REF
_(one block per reference video: hook, beats, objects, camera, transitions, narration tone, what to adopt / avoid)_
