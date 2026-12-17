# 7712501795569945874 — analysis index

720x1280 30.00 fps 91.2s · 14 shots · 240 words (2.63/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook+spike.jpg  (hook+spike, 14 frames)
- tier2/w01_f00325-00355_pan.jpg  (pan, 4 frames)
- tier2/w02_f00360-00414_pan.jpg  (pan, 7 frames)
- tier2/w03_f00487-00521_pan.jpg  (pan, 5 frames)
- tier2/w04_f00728-00813_pan+cut.jpg  (pan+cut, 11 frames)
- tier2/w05_f00901-00979_pan+zoom.jpg  (pan+zoom, 10 frames)
- tier2/w06_f00992-01025_pan.jpg  (pan, 5 frames)
- tier2/w07_f01067-01127_cut.jpg  (cut, 8 frames)
- tier2/w08_f01149-01250_pan+cut.jpg  (pan+cut, 13 frames)
- tier2/w09_f01306-01366_cut.jpg  (cut, 8 frames)
- tier2/w10_f01378-01412_pan.jpg  (pan, 5 frames)
- tier2/w11_f01432-01492_cut.jpg  (cut, 8 frames)
- tier2/w12_f01518-01578_cut.jpg  (cut, 8 frames)
- tier2/w13_f01581-01641_cut.jpg  (cut, 8 frames)
- tier2/w14_f01684-01726_pan.jpg  (pan, 6 frames)
- tier2/w15_f01789-01823_pan.jpg  (pan, 5 frames)
- tier2/w16_f01830-01890_cut.jpg  (cut, 8 frames)
- tier2/w17_f02046-02106_cut.jpg  (cut, 8 frames)
- tier2/w18_f02297-02333_pan.jpg  (pan, 5 frames)
- tier2/w19_f02340-02400_cut.jpg  (cut, 8 frames)
- tier2/w20_f02454-02514_cut.jpg  (cut, 8 frames)
- tier2/w21_f02564-02624_cut.jpg  (cut, 8 frames)
- tier2/w22_f02625-02735_cut+ending.jpg  (cut+ending, 14 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00000-00054.jpg  (object-motion 1.19, 54 frames)
- tier3/w01_f00489-00549.jpg  (object-motion 1.15, 60 frames)
- tier3/w02_f00945-01005.jpg  (object-motion 0.68, 60 frames)
- tier3/w03_f01151-01211.jpg  (object-motion 0.92, 60 frames)
- tier3/w04_f01275-01335.jpg  (object-motion 1.17, 60 frames)
- tier3/w05_f01899-01959.jpg  (object-motion 0.60, 60 frames)
- tier3/w06_f02615-02675.jpg  (object-motion 0.58, 60 frames)

## Sync (measured)
```json
{
 "words": 240,
 "visual_events": 105,
 "visual_lead_ms": {
  "n": 105,
  "median": -19.99999999999602,
  "p25": -86.666666666666,
  "p75": 99.99999999999964
 },
 "captions_present_share": 0.9992687385740402,
 "caption_changes": 150,
 "caption_lead_ms": {
  "n": 150,
  "median": -25.00000000000213,
  "p25": -60.000000000002274,
  "p75": 40.83333333333883
 },
 "caption_band_y": [
  0.625,
  0.75
 ],
 "hf_onsets_all": 76,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
