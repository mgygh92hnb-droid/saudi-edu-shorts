# 7710999607538355476 — analysis index

720x1280 30.00 fps 109.4s · 6 shots · 292 words (2.73/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook+spike.jpg  (hook+spike, 14 frames)
- tier2/w01_f00439-00509_spike+zoom.jpg  (spike+zoom, 9 frames)
- tier2/w02_f00532-00578_pan.jpg  (pan, 6 frames)
- tier2/w03_f00621-00689_pan.jpg  (pan, 9 frames)
- tier2/w04_f01568-01612_pan.jpg  (pan, 6 frames)
- tier2/w05_f01833-01924_zoom+cut+pan.jpg  (zoom+cut+pan, 12 frames)
- tier2/w06_f02006-02093_pan.jpg  (pan, 11 frames)
- tier2/w07_f02581-02623_pan.jpg  (pan, 6 frames)
- tier2/w08_f02647-02700_pan.jpg  (pan, 7 frames)
- tier2/w09_f02722-02838_cut.jpg  (cut, 15 frames)
- tier2/w10_f02958-03018_cut.jpg  (cut, 8 frames)
- tier2/w11_f03097-03139_pan.jpg  (pan, 6 frames)
- tier2/w12_f03191-03281_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00732-00792.jpg  (object-motion 1.52, 60 frames)
- tier3/w01_f00900-00960.jpg  (object-motion 1.54, 60 frames)
- tier3/w02_f00963-01023.jpg  (object-motion 1.83, 60 frames)
- tier3/w03_f01169-01229.jpg  (object-motion 1.81, 60 frames)
- tier3/w04_f02552-02612.jpg  (object-motion 1.27, 60 frames)
- tier3/w05_f02666-02726.jpg  (object-motion 1.28, 60 frames)

## Sync (measured)
```json
{
 "words": 292,
 "visual_events": 128,
 "visual_lead_ms": {
  "n": 128,
  "median": 0.0,
  "p25": -70.83333333333464,
  "p75": 90.00000000000074
 },
 "captions_present_share": 0.9814081072843646,
 "caption_changes": 198,
 "caption_lead_ms": {
  "n": 196,
  "median": -24.99999999999858,
  "p25": -64.16666666666603,
  "p75": 37.499999999999645
 },
 "caption_band_y": [
  0.625,
  0.75
 ],
 "hf_onsets_all": 113,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
