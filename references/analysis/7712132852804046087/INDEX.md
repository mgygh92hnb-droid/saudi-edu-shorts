# 7712132852804046087 — analysis index

720x1280 30.00 fps 116.2s · 3 shots · 312 words (2.69/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook+spike+pan.jpg  (hook+spike+pan, 14 frames)
- tier2/w01_f00189-00229_pan.jpg  (pan, 5 frames)
- tier2/w02_f00287-00329_pan.jpg  (pan, 6 frames)
- tier2/w03_f00345-00405_pan.jpg  (pan, 8 frames)
- tier2/w04_f00439-00499_cut.jpg  (cut, 8 frames)
- tier2/w05_f00516-00560_pan.jpg  (pan, 6 frames)
- tier2/w06_f00795-00834_pan.jpg  (pan, 5 frames)
- tier2/w07_f01944-01989_pan.jpg  (pan, 6 frames)
- tier2/w08_f02503-02543_pan.jpg  (pan, 5 frames)
- tier2/w09_f02552-02666_pan.jpg  (pan, 15 frames)
- tier2/w10_f02775-02810_pan.jpg  (pan, 5 frames)
- tier2/w11_f03102-03162_cut.jpg  (cut, 8 frames)
- tier2/w12_f03254-03293_pan.jpg  (pan, 5 frames)
- tier2/w13_f03395-03485_ending.jpg  (ending, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00407-00467.jpg  (object-motion 0.71, 60 frames)
- tier3/w01_f00852-00912.jpg  (object-motion 1.05, 60 frames)
- tier3/w02_f01471-01531.jpg  (object-motion 0.72, 60 frames)
- tier3/w03_f01743-01803.jpg  (object-motion 0.70, 60 frames)
- tier3/w04_f01968-02028.jpg  (object-motion 0.73, 60 frames)
- tier3/w05_f02996-03056.jpg  (object-motion 0.85, 60 frames)

## Sync (measured)
```json
{
 "words": 312,
 "visual_events": 80,
 "visual_lead_ms": {
  "n": 80,
  "median": 3.333333333332078,
  "p25": -69.1666666666606,
  "p75": 73.33333333333236
 },
 "captions_present_share": 0.999713055954089,
 "caption_changes": 150,
 "caption_lead_ms": {
  "n": 150,
  "median": -26.66666666666906,
  "p25": -63.33333333333524,
  "p75": 3.333333333332966
 },
 "caption_band_y": [
  0.688,
  0.812
 ],
 "hf_onsets_all": 87,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
