# 7718126274572455189 — analysis index

720x1280 30.00 fps 109.7s · 7 shots · 286 words (2.65/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_spike+hook.jpg  (spike+hook, 14 frames)
- tier2/w01_f00356-00397_pan.jpg  (pan, 6 frames)
- tier2/w02_f00631-00707_pan.jpg  (pan, 10 frames)
- tier2/w03_f00768-00856_pan.jpg  (pan, 11 frames)
- tier2/w04_f01036-01096_cut.jpg  (cut, 8 frames)
- tier2/w05_f01101-01146_pan.jpg  (pan, 6 frames)
- tier2/w06_f01165-01208_pan.jpg  (pan, 6 frames)
- tier2/w07_f01260-01320_cut.jpg  (cut, 8 frames)
- tier2/w08_f01560-01620_cut.jpg  (cut, 8 frames)
- tier2/w09_f01736-01775_pan.jpg  (pan, 5 frames)
- tier2/w10_f01821-01917_pan+cut.jpg  (pan+cut, 12 frames)
- tier2/w11_f02183-02228_zoom.jpg  (zoom, 6 frames)
- tier2/w12_f02299-02342_zoom.jpg  (zoom, 6 frames)
- tier2/w13_f02432-02492_cut.jpg  (cut, 8 frames)
- tier2/w14_f02807-02867_cut.jpg  (cut, 8 frames)
- tier2/w15_f02934-03017_pan.jpg  (pan, 11 frames)
- tier2/w16_f03200-03290_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00000-00059.jpg  (object-motion 0.53, 59 frames)
- tier3/w01_f00589-00649.jpg  (object-motion 0.46, 60 frames)
- tier3/w02_f00857-00917.jpg  (object-motion 0.57, 60 frames)
- tier3/w03_f01416-01476.jpg  (object-motion 0.60, 60 frames)
- tier3/w04_f02456-02516.jpg  (object-motion 0.46, 60 frames)
- tier3/w05_f02556-02616.jpg  (object-motion 0.53, 60 frames)
- tier3/w06_f02997-03057.jpg  (object-motion 0.99, 60 frames)

## Sync (measured)
```json
{
 "words": 286,
 "visual_events": 90,
 "visual_lead_ms": {
  "n": 89,
  "median": -46.666666666666856,
  "p25": -113.33333333334394,
  "p75": 60.000000000002274
 },
 "captions_present_share": 0.9869300911854103,
 "caption_changes": 168,
 "caption_lead_ms": {
  "n": 166,
  "median": -24.99999999999858,
  "p25": -58.33333333332291,
  "p75": 0.0
 },
 "caption_band_y": [
  0.688,
  0.812
 ],
 "hf_onsets_all": 105,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
