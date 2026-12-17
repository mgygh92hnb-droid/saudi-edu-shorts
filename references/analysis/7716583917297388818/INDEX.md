# 7716583917297388818 — analysis index

720x1280 30.00 fps 110.9s · 18 shots · 268 words (2.46/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook.jpg  (hook, 14 frames)
- tier2/w01_f00127-00162_spike.jpg  (spike, 5 frames)
- tier2/w02_f00219-00326_spike+pan+cut.jpg  (spike+pan+cut, 14 frames)
- tier2/w03_f00500-00534_pan.jpg  (pan, 5 frames)
- tier2/w04_f00547-00600_pan.jpg  (pan, 7 frames)
- tier2/w05_f00717-00758_pan.jpg  (pan, 6 frames)
- tier2/w06_f00782-00842_cut.jpg  (cut, 8 frames)
- tier2/w07_f01034-01094_cut.jpg  (cut, 8 frames)
- tier2/w08_f01130-01190_cut.jpg  (cut, 8 frames)
- tier2/w09_f01260-01294_pan.jpg  (pan, 5 frames)
- tier2/w10_f01393-01433_pan.jpg  (pan, 5 frames)
- tier2/w11_f01647-01707_cut.jpg  (cut, 8 frames)
- tier2/w12_f01827-01887_cut.jpg  (cut, 8 frames)
- tier2/w13_f01907-01967_cut.jpg  (cut, 8 frames)
- tier2/w14_f02014-02074_cut.jpg  (cut, 8 frames)
- tier2/w15_f02121-02156_pan.jpg  (pan, 5 frames)
- tier2/w16_f02235-02295_cut.jpg  (cut, 8 frames)
- tier2/w17_f02315-02462_cut+pan.jpg  (cut+pan, 19 frames)
- tier2/w18_f02687-02769_pan+cut.jpg  (pan+cut, 11 frames)
- tier2/w19_f02810-02924_cut.jpg  (cut, 15 frames)
- tier2/w20_f02928-03031_cut.jpg  (cut, 13 frames)
- tier2/w21_f03112-03172_cut.jpg  (cut, 8 frames)
- tier2/w22_f03238-03328_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00994-01054.jpg  (object-motion 0.73, 60 frames)
- tier3/w01_f01762-01822.jpg  (object-motion 1.05, 60 frames)
- tier3/w02_f01842-01902.jpg  (object-motion 0.82, 60 frames)
- tier3/w03_f02172-02232.jpg  (object-motion 0.71, 60 frames)
- tier3/w04_f02480-02540.jpg  (object-motion 0.73, 60 frames)
- tier3/w05_f02756-02816.jpg  (object-motion 1.76, 60 frames)

## Sync (measured)
```json
{
 "words": 268,
 "visual_events": 158,
 "visual_lead_ms": {
  "n": 143,
  "median": -33.33333333333144,
  "p25": -113.33333333332973,
  "p75": 99.99999999999432
 },
 "captions_present_share": 0.9870793269230769,
 "caption_changes": 160,
 "caption_lead_ms": {
  "n": 152,
  "median": -21.666666666668277,
  "p25": -63.333333333332575,
  "p75": 40.83333333333705
 },
 "caption_band_y": [
  0.688,
  0.812
 ],
 "hf_onsets_all": 81,
 "sfx_onsets_outside_speech": 1,
 "sfx_per_10s": 0.09014423104009685,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
