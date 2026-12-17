# 7711731534021004564 — analysis index

720x1280 30.00 fps 86.0s · 1 shots · 210 words (2.45/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook.jpg  (hook, 14 frames)
- tier2/w01_f00309-00352_spike+pan.jpg  (spike+pan, 6 frames)
- tier2/w02_f00707-00737_spike.jpg  (spike, 4 frames)
- tier2/w03_f00797-00835_spike+pan.jpg  (spike+pan, 5 frames)
- tier2/w04_f00851-00887_spike+zoom.jpg  (spike+zoom, 5 frames)
- tier2/w05_f00908-00940_pan.jpg  (pan, 4 frames)
- tier2/w06_f01060-01095_pan.jpg  (pan, 5 frames)
- tier2/w07_f01331-01371_pan.jpg  (pan, 5 frames)
- tier2/w08_f01591-01615_pan.jpg  (pan, 3 frames)
- tier2/w09_f01734-01768_pan.jpg  (pan, 5 frames)
- tier2/w10_f02344-02379_pan.jpg  (pan, 5 frames)
- tier2/w11_f02392-02424_zoom.jpg  (zoom, 4 frames)
- tier2/w12_f02447-02481_pan.jpg  (pan, 5 frames)
- tier2/w13_f02490-02580_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00064-00124.jpg  (object-motion 0.60, 60 frames)
- tier3/w01_f00198-00258.jpg  (object-motion 0.62, 60 frames)
- tier3/w02_f00495-00555.jpg  (object-motion 0.57, 60 frames)
- tier3/w03_f01450-01510.jpg  (object-motion 0.65, 60 frames)
- tier3/w04_f01524-01584.jpg  (object-motion 0.81, 60 frames)
- tier3/w05_f01920-01980.jpg  (object-motion 0.61, 60 frames)

## Sync (measured)
```json
{
 "words": 210,
 "visual_events": 69,
 "visual_lead_ms": {
  "n": 67,
  "median": 3.3333333333338544,
  "p25": -74.99999999999929,
  "p75": 103.33333333333528
 },
 "captions_present_share": 0.9996124031007751,
 "caption_changes": 170,
 "caption_lead_ms": {
  "n": 165,
  "median": -20.000000000010232,
  "p25": -56.66666666666664,
  "p75": 39.99999999999204
 },
 "caption_band_y": [
  0.625,
  0.75
 ],
 "hf_onsets_all": 96,
 "sfx_onsets_outside_speech": 4,
 "sfx_per_10s": 0.4650298375932121,
 "sfx_vs_visual_ms": {
  "n": 1,
  "median": -133.33333333333286,
  "p25": -133.33333333333286,
  "p75": -133.33333333333286
 },
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
