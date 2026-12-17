# QUALITY CHECKLIST

Run before every 🔒 gate that shows pictures, and on every final. Automatic items are checked by
`tools/render/qa.py`; the rest by a reviewer (a fresh sub-agent at high effort when available) with frame references.

## A. Technical (automatic — qa.py GATES)
- [ ] 1080×1920, 30 fps, H.264 + AAC 48 kHz
- [ ] Loudness −14 LUFS ±1, true peak ≤ −1 dBTP
- [ ] No black frames, no unplanned white frames
- [ ] No frozen span ≥ 12 frames
- [ ] ≤ 3 unplanned pops (crossfades/flashes/kicks listed in shots.json)
- [ ] Duration 45–75 s; voice starts by frame 4; video ends ≤ 0.8 s after the last word

## B. Visual
- [ ] Every colour/font from theme.ts; ≤ 3 saturated hues per shot; accent marks the current focus only
- [ ] Ink line weight consistent across 2D and 3D in the same shot
- [ ] Nothing important in unsafe areas (top 220 / bottom 420 / sides 70 px); captions never cover the key part
- [ ] Labels ≥ 40 px, ≤ 2 at once, readable for ≥ 1 s
- [ ] Every hold creeps; no unmotivated camera moves; transitions per STYLE_BIBLE §8
- [ ] No cut-off objects at frame edges unless intentional; no clipping/z-fighting in 3D
- [ ] Style matches STYLE_BIBLE (compare stills side by side with the gallery / previous approved episode)

## C. Mechanical & scientific correctness
- [ ] Gear teeth mesh (no overlap/gaps), speed ratio = tooth ratio, adjacent gears turn opposite ways
- [ ] Linkages obey their kinematics (crank-slider law, fixed pivots stay fixed, rods keep length)
- [ ] Cause before effect (input moves first); directions of force/flow/current/heat are correct
- [ ] Cross-sections: cut walls hatched, hollow interiors shaded darker, internal parts plausibly sized
- [ ] Numbers/units on screen = research.md values; SI units; graph axes labelled

## D. Editorial
- [ ] One idea; hook ≤ 3 s; every claim sourced in research.md
- [ ] Natural white Saudi dialect (read aloud); no mispronounced terms (voice_check WER ≤ 15 %)
- [ ] Every sentence illustrated; picture doesn't merely repeat the words
- [ ] Original: no copied script lines, characters, shots, music or branding from references

## E. Sync
- [ ] Visual reactions land 0–3 frames before their word (spot-check 5 words on tier-3 sheets)
- [ ] Caption highlight on the spoken word (±2 frames)
- [ ] SFX on the visual event (±2 frames); music ducks under speech
