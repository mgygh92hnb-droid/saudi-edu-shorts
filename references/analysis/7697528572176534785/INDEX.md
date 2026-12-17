# 7697528572176534785 — analysis index

576x1024 30.00 fps 80.0s · 5 shots · 195 words (2.48/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00115_hook+cut+spike.jpg  (hook+cut+spike, 15 frames)
- tier2/w01_f00152-00182_spike.jpg  (spike, 4 frames)
- tier2/w02_f00206-00238_spike.jpg  (spike, 4 frames)
- tier2/w03_f00650-00724_cut+spike+zoom.jpg  (cut+spike+zoom, 10 frames)
- tier2/w04_f00759-00793_pan.jpg  (pan, 5 frames)
- tier2/w05_f00869-00919_zoom.jpg  (zoom, 7 frames)
- tier2/w06_f00990-01020_pan.jpg  (pan, 4 frames)
- tier2/w07_f01048-01137_cut+pan.jpg  (cut+pan, 12 frames)
- tier2/w08_f01182-01216_pan.jpg  (pan, 5 frames)
- tier2/w09_f01287-01349_pan.jpg  (pan, 8 frames)
- tier2/w10_f01463-01498_pan.jpg  (pan, 5 frames)
- tier2/w11_f01567-01602_pan.jpg  (pan, 5 frames)
- tier2/w12_f01660-01695_pan.jpg  (pan, 5 frames)
- tier2/w13_f01845-01873_pan.jpg  (pan, 4 frames)
- tier2/w14_f01971-02012_pan.jpg  (pan, 6 frames)
- tier2/w15_f02260-02400_cut+ending.jpg  (cut+ending, 18 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00523-00583.jpg  (object-motion 0.37, 60 frames)
- tier3/w01_f00760-00820.jpg  (object-motion 0.29, 60 frames)
- tier3/w02_f00887-00947.jpg  (object-motion 0.48, 60 frames)
- tier3/w03_f01862-01922.jpg  (object-motion 0.45, 60 frames)
- tier3/w04_f01942-02002.jpg  (object-motion 0.48, 60 frames)
- tier3/w05_f02094-02154.jpg  (object-motion 0.49, 60 frames)

## Sync (measured)
```json
{
 "words": 195,
 "visual_events": 27,
 "visual_lead_ms": {
  "n": 27,
  "median": -6.666666666666821,
  "p25": -123.3333333333313,
  "p75": 46.666666666666856
 },
 "captions_present_share": 0.96125,
 "caption_changes": 181,
 "caption_lead_ms": {
  "n": 180,
  "median": -41.6666666666643,
  "p25": -114.16666666666674,
  "p75": 53.33333333333356
 },
 "caption_band_y": [
  0.188,
  0.312
 ],
 "hf_onsets_all": 33,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
