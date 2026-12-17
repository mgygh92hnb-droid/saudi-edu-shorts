# 7713608329079115026 — analysis index

720x1280 30.00 fps 99.9s · 11 shots · 260 words (2.60/s)

Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json

## Tier 1 — 1 fps overview (read all)
- sheets/overview_000.jpg
- sheets/overview_030.jpg
- sheets/overview_060.jpg
- sheets/overview_090.jpg

## Tier 2 — 4 fps important moments (read the ones Tier 1 raised questions about)
- tier2/w00_f00000-00105_hook.jpg  (hook, 14 frames)
- tier2/w01_f00248-00308_cut+spike.jpg  (cut+spike, 8 frames)
- tier2/w02_f00452-00492_spike.jpg  (spike, 5 frames)
- tier2/w03_f00502-00539_spike.jpg  (spike, 5 frames)
- tier2/w04_f00836-00872_pan.jpg  (pan, 5 frames)
- tier2/w05_f00948-00979_pan.jpg  (pan, 4 frames)
- tier2/w06_f00992-01052_cut.jpg  (cut, 8 frames)
- tier2/w07_f01077-01160_cut+pan.jpg  (cut+pan, 11 frames)
- tier2/w08_f01165-01199_pan.jpg  (pan, 5 frames)
- tier2/w09_f01261-01350_cut.jpg  (cut, 12 frames)
- tier2/w10_f01428-01479_pan.jpg  (pan, 7 frames)
- tier2/w11_f01656-01716_cut.jpg  (cut, 8 frames)
- tier2/w12_f01791-01830_pan.jpg  (pan, 5 frames)
- tier2/w13_f01848-01908_cut.jpg  (cut, 8 frames)
- tier2/w14_f02138-02198_cut.jpg  (cut, 8 frames)
- tier2/w15_f02222-02263_pan.jpg  (pan, 6 frames)
- tier2/w16_f02345-02421_pan+cut.jpg  (pan+cut, 10 frames)
- tier2/w17_f02652-02697_pan.jpg  (pan, 6 frames)
- tier2/w18_f02698-02791_pan+cut.jpg  (pan+cut, 12 frames)
- tier2/w19_f02906-02996_ending+zoom.jpg  (ending+zoom, 12 frames)

## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)
- tier3/w00_f00427-00487.jpg  (object-motion 1.29, 60 frames)
- tier3/w01_f00506-00566.jpg  (object-motion 1.05, 60 frames)
- tier3/w02_f00593-00653.jpg  (object-motion 1.24, 60 frames)
- tier3/w03_f00658-00718.jpg  (object-motion 1.29, 60 frames)
- tier3/w04_f01271-01331.jpg  (object-motion 1.35, 60 frames)
- tier3/w05_f01371-01431.jpg  (object-motion 1.50, 60 frames)

## Sync (measured)
```json
{
 "words": 260,
 "visual_events": 87,
 "visual_lead_ms": {
  "n": 87,
  "median": -46.666666666666856,
  "p25": -106.66666666666913,
  "p75": 55.000000000000604
 },
 "captions_present_share": 1.0,
 "caption_changes": 120,
 "caption_lead_ms": {
  "n": 120,
  "median": -26.666666666660177,
  "p25": -46.666666666666856,
  "p75": 0.0
 },
 "caption_band_y": [
  0.688,
  0.812
 ],
 "hf_onsets_all": 100,
 "sfx_onsets_outside_speech": 0,
 "sfx_per_10s": 0.0,
 "sfx_vs_visual_ms": null,
 "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted)."
}
```
