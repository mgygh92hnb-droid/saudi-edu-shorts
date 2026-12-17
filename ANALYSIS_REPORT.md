# ANALYSIS REPORT — reference videos

> **Status: NOT RUN. No reference videos have been received (checked 2026-12-17: `references/videos/`, uploads and
> attachments were empty).** Nothing below is a finding yet; this file defines the method and the template.

## Method (progressive, token-saving)
Tool: `.venv/bin/python -I tools/analyze/analyze_refs.py` (cached per pass; re-runs only do what is missing).
1. **Measured in code — no frames sent to the model:** specs; shots (PySceneDetect); per-frame luma/contrast/
   saturation/edge density; camera motion from optical flow (pan, zoom, roll → hold/creep/pan/zoom/whip);
   palette per shot (k-means); loudness/LRA/silences; Whisper large-v3-turbo Arabic word timings → words/s, pauses;
   **sync** (`sync.json`): visual events vs word starts, caption swaps vs words, SFX onsets (>2.5 kHz spectral flux)
   vs visual events.
2. **Tier 1 — 1 fps overview sheets** (all read): structure, scene types, style, objects.
3. **Tier 2 — 4 fps windows** around hook, cuts, the strongest camera moves, motion spikes, ending: motion,
   transitions, easing. Read only those Tier 1 raised questions about.
4. **Tier 3 — native fps windows** where objects move under a still camera (optical-flow residual): mechanical
   movement timing. Capped at 360 frames per video.
5. Transcripts → hook wording, beat structure, sentence length, dialect, analogies.
Each video's `references/analysis/<video>/INDEX.md` lists the sheets in reading order with the measured sync block.

## Per-video template (one block per video)
```
### <video>  (<dur>s, <shots> shots, <wps> words/s)
- Visual style: colours (top palette), lighting/shadows, line/texture, object geometry
- Mechanical movements & interactions:
- Camera: angles, zooms, moves (shares from motion.json)
- Cross-sections / internal views:
- Timing, transitions, easing (tier-2/3 refs: tier2/w03…, frame numbers):
- Narration: hook (quote ≤ 1 line), beats, explanation technique, analogy, ending
- Sync: visual lead ms, caption lead ms, SFX density & offset (sync.json)
- Adopt (as a general principle) / Avoid:
```

## Cross-video patterns → rules
_(table: pattern · evidence (videos, frames, numbers) · our rule · where it lives: STYLE_BIBLE §, SCRIPT_GUIDELINES §, component)_

## Medians (paste from references/analysis/SUMMARY.md)
