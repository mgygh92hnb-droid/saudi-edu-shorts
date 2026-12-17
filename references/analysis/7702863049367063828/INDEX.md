# 7702863049367063828 — analysis index

720x1280 30.00 fps 75.7s · 5 shots · 175 words (2.31/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook.jpg  (hook, 14 frames)
- tier2/w01_f00244-00280_spike.jpg  (spike, 5 frames)
- tier2/w02_f00288-00326_spike+pan.jpg  (spike+pan, 5 frames)
- tier2/w03_f00354-00429_spike+cut.jpg  (spike+cut, 10 frames)
- tier2/w04_f00900-00930_pan.jpg  (pan, 4 frames)
- tier2/w05_f00936-00996_cut+pan+whip.jpg  (cut+pan+whip, 8 frames)
- tier2/w06_f01098-01158_cut+pan+whip.jpg  (cut+pan+whip, 8 frames)
- tier2/w07_f01228-01262_zoom.jpg  (zoom, 5 frames)
- tier2/w08_f01289-01334_pan.jpg  (pan, 6 frames)
- tier2/w09_f01368-01400_pan.jpg  (pan, 4 frames)
- tier2/w10_f01467-01505_pan.jpg  (pan, 5 frames)
- tier2/w11_f01521-01543_pan.jpg  (pan, 3 frames)
- tier2/w12_f01657-01717_cut+pan.jpg  (cut+pan, 8 frames)
- tier2/w13_f02181-02271_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00375-00435.jpg  (object-motion 1.35, 60 frames)
- tier3/w01_f00478-00538.jpg  (object-motion 0.62, 60 frames)
- tier3/w02_f01109-01169.jpg  (object-motion 0.97, 60 frames)
- tier3/w03_f01665-01725.jpg  (object-motion 1.27, 60 frames)
- tier3/w04_f02112-02172.jpg  (object-motion 0.63, 60 frames)
- tier3/w05_f02192-02252.jpg  (object-motion 0.77, 60 frames)

## Sync (measured)
```json
{
 "words": 175,
 "visual_events": 54,
 "visual_lead_ms": {
  "n": 51,
  "median": 20.000000000003126,
  "p25": -69.9999999999994,
  "p75": 83.3333333333357
 },
 "captions_present_share": 0.12197269925143109,
 "caption_changes": 60,
 "caption_lead_ms": {
  "n": 59,
  "median": 0.0,
  "p25": -81.66666666666345,
  "p75": 105.0000000000002
 },
 "caption_band_y": [
  0.375,
  0.5
 ],
 "hf_onsets_all": 87,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
