# 7699522828260904213 — analysis index

720x1280 30.00 fps 82.2s · 2 shots · 218 words (2.71/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook+spike+zoom.jpg  (hook+spike+zoom, 14 frames)
- tier2/w01_f00236-00343_pan+zoom.jpg  (pan+zoom, 14 frames)
- tier2/w02_f00529-00596_pan.jpg  (pan, 9 frames)
- tier2/w03_f00731-00817_pan.jpg  (pan, 11 frames)
- tier2/w04_f00917-00970_pan.jpg  (pan, 7 frames)
- tier2/w05_f01348-01438_pan.jpg  (pan, 12 frames)
- tier2/w06_f01454-01561_cut+pan+zoom.jpg  (cut+pan+zoom, 14 frames)
- tier2/w07_f02236-02292_zoom.jpg  (zoom, 7 frames)
- tier2/w08_f02376-02466_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00267-00327.jpg  (object-motion 0.67, 60 frames)
- tier3/w01_f01065-01125.jpg  (object-motion 0.69, 60 frames)
- tier3/w02_f01135-01195.jpg  (object-motion 0.46, 60 frames)
- tier3/w03_f01466-01526.jpg  (object-motion 0.48, 60 frames)
- tier3/w04_f02067-02127.jpg  (object-motion 0.63, 60 frames)
- tier3/w05_f02373-02433.jpg  (object-motion 0.98, 60 frames)

## Sync (measured)
```json
{
 "words": 218,
 "visual_events": 24,
 "visual_lead_ms": {
  "n": 24,
  "median": 11.666666666666714,
  "p25": -101.66666666666468,
  "p75": 105.833333333333
 },
 "captions_present_share": 0.9789132197891321,
 "caption_changes": 164,
 "caption_lead_ms": {
  "n": 164,
  "median": -13.333333333335418,
  "p25": -70.83333333333353,
  "p75": 50.833333333334174
 },
 "caption_band_y": [
  0.25,
  0.375
 ],
 "hf_onsets_all": 102,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
