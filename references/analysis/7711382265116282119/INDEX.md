# 7711382265116282119 — analysis index

720x1280 30.00 fps 76.1s · 3 shots · 203 words (2.68/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook.jpg  (hook, 14 frames)
- tier2/w01_f00154-00188_spike.jpg  (spike, 5 frames)
- tier2/w02_f00189-00221_spike.jpg  (spike, 4 frames)
- tier2/w03_f00380-00413_spike+pan.jpg  (spike+pan, 5 frames)
- tier2/w04_f00538-00638_spike+cut+pan.jpg  (spike+cut+pan, 13 frames)
- tier2/w05_f00640-00673_spike+pan.jpg  (spike+pan, 5 frames)
- tier2/w06_f00703-00769_pan.jpg  (pan, 9 frames)
- tier2/w07_f00898-00921_whip.jpg  (whip, 3 frames)
- tier2/w08_f00970-00999_zoom.jpg  (zoom, 4 frames)
- tier2/w09_f01042-01063_pan.jpg  (pan, 3 frames)
- tier2/w10_f01301-01341_pan.jpg  (pan, 5 frames)
- tier2/w11_f01354-01384_pan.jpg  (pan, 4 frames)
- tier2/w12_f01679-01701_pan.jpg  (pan, 3 frames)
- tier2/w13_f01718-01737_pan.jpg  (pan, 3 frames)
- tier2/w14_f02172-02284_cut+ending.jpg  (cut+ending, 14 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00000-00047.jpg  (object-motion 0.97, 47 frames)
- tier3/w01_f00383-00443.jpg  (object-motion 0.49, 60 frames)
- tier3/w02_f00641-00701.jpg  (object-motion 0.49, 60 frames)
- tier3/w03_f00828-00888.jpg  (object-motion 0.51, 60 frames)
- tier3/w04_f00889-00949.jpg  (object-motion 0.56, 60 frames)
- tier3/w05_f01235-01295.jpg  (object-motion 0.77, 60 frames)
- tier3/w06_f01312-01372.jpg  (object-motion 0.50, 60 frames)

## Sync (measured)
```json
{
 "words": 203,
 "visual_events": 71,
 "visual_lead_ms": {
  "n": 71,
  "median": -26.666666666670835,
  "p25": -103.3333333333335,
  "p75": 55.000000000000604
 },
 "captions_present_share": 0.9995621716287215,
 "caption_changes": 173,
 "caption_lead_ms": {
  "n": 173,
  "median": -29.99999999999403,
  "p25": -66.66666666666288,
  "p75": 3.3333333333303017
 },
 "caption_band_y": [
  0.625,
  0.75
 ],
 "hf_onsets_all": 70,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
