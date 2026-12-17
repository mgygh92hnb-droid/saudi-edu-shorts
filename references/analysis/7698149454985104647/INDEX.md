# 7698149454985104647 — analysis index

576x1024 30.00 fps 98.3s · 2 shots · 264 words (2.71/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook+spike+zoom.jpg  (hook+spike+zoom, 14 frames)
- tier2/w01_f00158-00200_spike+zoom+pan.jpg  (spike+zoom+pan, 6 frames)
- tier2/w02_f00836-00896_cut.jpg  (cut, 8 frames)
- tier2/w03_f01205-01244_pan.jpg  (pan, 5 frames)
- tier2/w04_f01351-01394_pan.jpg  (pan, 6 frames)
- tier2/w05_f01612-01666_zoom.jpg  (zoom, 7 frames)
- tier2/w06_f01815-01865_pan.jpg  (pan, 7 frames)
- tier2/w07_f02115-02170_pan.jpg  (pan, 7 frames)
- tier2/w08_f02268-02328_zoom.jpg  (zoom, 8 frames)
- tier2/w09_f02483-02545_pan.jpg  (pan, 8 frames)
- tier2/w10_f02744-02780_pan.jpg  (pan, 5 frames)
- tier2/w11_f02830-02950_pan+ending.jpg  (pan+ending, 15 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00004-00064.jpg  (object-motion 0.68, 60 frames)
- tier3/w01_f00156-00216.jpg  (object-motion 0.61, 60 frames)
- tier3/w02_f00586-00646.jpg  (object-motion 0.68, 60 frames)
- tier3/w03_f00769-00829.jpg  (object-motion 0.86, 60 frames)
- tier3/w04_f00888-00948.jpg  (object-motion 0.74, 60 frames)
- tier3/w05_f02843-02903.jpg  (object-motion 0.68, 60 frames)

## Sync (measured)
```json
{
 "words": 264,
 "visual_events": 62,
 "visual_lead_ms": {
  "n": 61,
  "median": -6.666666666667709,
  "p25": -100.00000000000142,
  "p75": 120.000000000001
 },
 "captions_present_share": 0.9989830508474576,
 "caption_changes": 189,
 "caption_lead_ms": {
  "n": 189,
  "median": -16.66666666666572,
  "p25": -83.3333333333357,
  "p75": 49.99999999999716
 },
 "caption_band_y": [
  0.188,
  0.312
 ],
 "hf_onsets_all": 53,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
