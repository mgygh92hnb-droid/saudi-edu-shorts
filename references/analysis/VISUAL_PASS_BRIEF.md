# Visual-pass brief (for each reviewer agent)

Goal: describe ONE reference video's production technique in numbers and frame references, so we can derive general
rules for our ORIGINAL engineering shorts in Saudi Arabic. Never copy their artwork, scripts or signature designs;
we extract principles.

Inputs per video (folder `references/analysis/<id>/`):
- `INDEX.md` (reading order + measured sync), `REPORT.md` (measured numbers, shots, camera moves),
  `motion.json`, `palette.json`, `sync.json`, `audio.json`, `transcript.txt` (narration text, local only).
- Example of a finished pass: `references/analysis/7701038336957254918/VISUAL.md` — match its format and depth.

Token budget — progressive, stop as soon as the question is answered:
1. Read INDEX.md, REPORT.md, transcript.txt (text only).
2. Read ALL Tier 1 sheets (`sheets/overview_*.jpg`, 1 fps, timestamps burned in).
3. Read at most 3 Tier 2 sheets (4 fps) — only where Tier 1 left a question about a transition or move.
4. Read at most 2 Tier 3 sheets (native fps) — only for a mechanism's timing/easing.
Never extract new frames.

Write `references/analysis/<id>/VISUAL.md` with these sections (bullets, numbers, timestamps):
- header line: title topic, duration, what you read
- **Structure** (beats with timestamps; how the story/diagram progresses)
- **Camera** (framing, zoom/pan behaviour, cuts — confirm against REPORT.md numbers)
- **Visual style** (background, palette, line/outline, shading/shadows, geometry, 2D vs 3D look)
- **Mechanics** (what moves, how, correctness, cross-sections/internal views)
- **Text system** (captions, labels, chips, numbers on screen)
- **Transitions/effects** (how new elements enter, emphasis devices, ending)
- **Narration** (hook type with ≤ 1-line quote, beat pattern, analogy, ending; dialect markers)
- **Sync** (from sync.json + what you saw: do visuals lead the word?)
- **Differences from 7701038336957254918** (style drift over time: 2D vs 3D, palette, pacing)
- **Adopt as principles / Avoid copying**
Keep it under 450 words. Quotes from the narration: at most one line each, at most 3.
