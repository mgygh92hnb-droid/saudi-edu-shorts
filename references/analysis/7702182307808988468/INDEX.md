# 7702182307808988468 — analysis index

720x1280 30.00 fps 116.0s · 1 shots · 303 words (2.64/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook.jpg  (hook, 14 frames)
- tier2/w01_f00139-00200_spike.jpg  (spike, 8 frames)
- tier2/w02_f00523-00553_zoom.jpg  (zoom, 4 frames)
- tier2/w03_f00646-00689_pan.jpg  (pan, 6 frames)
- tier2/w04_f01389-01455_zoom.jpg  (zoom, 9 frames)
- tier2/w05_f01476-01524_pan.jpg  (pan, 6 frames)
- tier2/w06_f01572-01611_pan.jpg  (pan, 5 frames)
- tier2/w07_f01662-01711_pan.jpg  (pan, 7 frames)
- tier2/w08_f01998-02043_zoom.jpg  (zoom, 6 frames)
- tier2/w09_f02063-02108_pan.jpg  (pan, 6 frames)
- tier2/w10_f02321-02385_pan.jpg  (pan, 8 frames)
- tier2/w11_f02595-02649_pan.jpg  (pan, 7 frames)
- tier2/w12_f03118-03165_pan.jpg  (pan, 6 frames)
- tier2/w13_f03355-03480_pan+ending.jpg  (pan+ending, 16 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00500-00560.jpg  (object-motion 0.72, 60 frames)
- tier3/w01_f00760-00820.jpg  (object-motion 0.40, 60 frames)
- tier3/w02_f01361-01421.jpg  (object-motion 0.47, 60 frames)
- tier3/w03_f02292-02352.jpg  (object-motion 0.39, 60 frames)
- tier3/w04_f03326-03386.jpg  (object-motion 0.41, 60 frames)
- tier3/w05_f03395-03455.jpg  (object-motion 0.44, 60 frames)

## Sync (measured)
```json
{
 "words": 303,
 "visual_events": 12,
 "visual_lead_ms": {
  "n": 12,
  "median": 74.99999999999574,
  "p25": -3.333333333332078,
  "p75": 109.99999999999855
 },
 "captions_present_share": 0.9721264367816091,
 "caption_changes": 238,
 "caption_lead_ms": {
  "n": 237,
  "median": -50.00000000001137,
  "p25": -113.33333333334394,
  "p75": 63.333333333332575
 },
 "caption_band_y": [
  0.625,
  0.75
 ],
 "hf_onsets_all": 105,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
