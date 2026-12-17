# 7705784784206744839 — analysis index

720x1280 30.00 fps 106.8s · 6 shots · 253 words (2.57/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00156_hook+spike+zoom+pan.jpg  (hook+spike+zoom+pan, 20 frames)
- tier2/w01_f00275-00309_spike.jpg  (spike, 5 frames)
- tier2/w02_f00445-00482_spike.jpg  (spike, 5 frames)
- tier2/w03_f00868-00928_cut.jpg  (cut, 8 frames)
- tier2/w04_f01217-01249_zoom.jpg  (zoom, 4 frames)
- tier2/w05_f01298-01399_cut+pan+zoom.jpg  (cut+pan+zoom, 13 frames)
- tier2/w06_f01479-01532_pan.jpg  (pan, 7 frames)
- tier2/w07_f01608-01668_cut.jpg  (cut, 8 frames)
- tier2/w08_f01820-01860_pan.jpg  (pan, 5 frames)
- tier2/w09_f01877-01910_pan.jpg  (pan, 5 frames)
- tier2/w10_f02227-02287_cut.jpg  (cut, 8 frames)
- tier2/w11_f02765-02784_pan.jpg  (pan, 3 frames)
- tier2/w12_f03113-03203_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f01091-01151.jpg  (object-motion 0.70, 60 frames)
- tier3/w01_f01321-01381.jpg  (object-motion 1.04, 60 frames)
- tier3/w02_f01622-01682.jpg  (object-motion 0.58, 60 frames)
- tier3/w03_f02304-02364.jpg  (object-motion 0.57, 60 frames)
- tier3/w04_f02377-02437.jpg  (object-motion 0.54, 60 frames)
- tier3/w05_f02514-02574.jpg  (object-motion 0.65, 60 frames)

## Sync (measured)
```json
{
 "words": 253,
 "visual_events": 82,
 "visual_lead_ms": {
  "n": 81,
  "median": -29.999999999997584,
  "p25": -99.99999999999964,
  "p75": 53.33333333333368
 },
 "captions_present_share": 0.9175772713081486,
 "caption_changes": 222,
 "caption_lead_ms": {
  "n": 221,
  "median": -13.333333333335418,
  "p25": -53.33333333332746,
  "p75": 10.000000000005116
 },
 "caption_band_y": [
  0.625,
  0.75
 ],
 "hf_onsets_all": 106,
 "sfx_onsets_outside_speech": 5,
 "sfx_per_10s": 0.4682832109052146,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
