# 7701038336957254918 — analysis index

720x1280 30.00 fps 76.0s · 1 shots · 178 words (2.44/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook.jpg  (hook, 14 frames)
- tier2/w01_f00194-00226_pan.jpg  (pan, 4 frames)
- tier2/w02_f00895-00925_spike.jpg  (spike, 4 frames)
- tier2/w03_f00959-00993_spike+zoom.jpg  (spike+zoom, 5 frames)
- tier2/w04_f01099-01129_spike.jpg  (spike, 4 frames)
- tier2/w05_f01182-01216_spike+pan.jpg  (spike+pan, 5 frames)
- tier2/w06_f01333-01371_spike+pan.jpg  (spike+pan, 5 frames)
- tier2/w07_f01446-01478_spike.jpg  (spike, 4 frames)
- tier2/w08_f01496-01526_spike.jpg  (spike, 4 frames)
- tier2/w09_f01561-01591_spike+pan.jpg  (spike+pan, 4 frames)
- tier2/w10_f01784-01811_pan.jpg  (pan, 4 frames)
- tier2/w11_f02007-02032_pan.jpg  (pan, 4 frames)
- tier2/w12_f02106-02280_zoom+pan+ending.jpg  (zoom+pan+ending, 22 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00182-00242.jpg  (object-motion 0.51, 60 frames)
- tier3/w01_f00873-00933.jpg  (object-motion 0.46, 60 frames)
- tier3/w02_f00951-01011.jpg  (object-motion 0.45, 60 frames)
- tier3/w03_f01030-01090.jpg  (object-motion 0.42, 60 frames)
- tier3/w04_f01658-01718.jpg  (object-motion 0.37, 60 frames)
- tier3/w05_f02179-02239.jpg  (object-motion 0.52, 60 frames)

## Sync (measured)
```json
{
 "words": 178,
 "visual_events": 10,
 "visual_lead_ms": {
  "n": 10,
  "median": 13.333333333331865,
  "p25": -120.83333333333157,
  "p75": 68.33333333333158
 },
 "captions_present_share": 0.9947368421052631,
 "caption_changes": 152,
 "caption_lead_ms": {
  "n": 152,
  "median": -46.666666666666856,
  "p25": -120.83333333333323,
  "p75": 31.666666666667176
 },
 "caption_band_y": [
  0.25,
  0.375
 ],
 "hf_onsets_all": 115,
 "sfx_onsets_outside_speech": 3,
 "sfx_per_10s": 0.39468490988027893,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
