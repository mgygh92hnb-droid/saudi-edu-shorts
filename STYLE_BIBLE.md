# STYLE BIBLE — visual identity, animation and camera


> **Client decision (2026-12-17):** episodes follow the reference channel's newest look — toon-shaded three.js world
> with ink outlines, warm sky, one-word white captions with shadow at ~70 % height, colour = state — built by us in
> code; never their assets, logos or characters. The «مُخطَّط» blueprint identity below stays as the fallback
> look for pure engineering explainers when the client asks for it.

> **Status: FOUNDATION v2 (2026-12-17). Reference analysis NOT yet run — no reference videos have been received.**
> ✅ = our decision, final. ⏳ = provisional default, to be replaced with measured values from `ANALYSIS_REPORT.md`
> (method: skill step 0). Never present a ⏳ value as "what the references do".
> Companion docs: `SCRIPT_GUIDELINES.md` (story + Saudi narration) · `PRODUCTION_WORKFLOW.md` (process) ·
> `QUALITY_CHECKLIST.md` (gates) · `ANALYSIS_REPORT.md` (evidence) · `LESSONS.md` (what we learned).

## 1. Identity: «مُخطَّط» (Mukhattat — "the blueprint") ✅ concept / ⏳ exact values
An original look for engineering, mechanical and science explainers: **a clean engineering drawing that comes alive**.
- The world is a dark technical sheet; objects are drawn with confident ink lines and flat, readable colour.
- One idea = one accent colour. The viewer's eye always knows where to look.
- Mechanisms are *correct* (real ratios, real kinematics) — correctness is part of the brand.
- Built only from general principles (clarity, contrast, motion with purpose). No copied artwork, characters,
  layouts, logos, palettes or signature transitions from any reference.

## 2. Format ✅
1080×1920, 9:16, 30 fps, 45–75 s. Safe areas: top 220 px, bottom 420 px, sides 70 px (`SAFE` in theme.ts).

## 3. Colour ⏳ (tokens in `src/lib/theme.ts` — change there only)
| role | token | value | use |
|---|---|---|---|
| ground | `bg` / `bgLift` | #0E1A2B / #16273F | background, panels |
| grid | `grid` | #2A4466 | blueprint grid, 55 % opacity, major line every 5 cells |
| ink | `ink` | #0B0A0C | all outlines |
| system | `primary` | #2F8FFF | the main object / the system being explained |
| focus | `accent` | #FFB23F | THE thing to look at now, active caption word, section faces of solids |
| failure | `danger` | #FF5A4E | overload, heat, error, breakage — never decoration |
| ok | `success` | #3DDC97 | correct result, safe state |
| metal | `steel` | #9AA7B8 | metal parts, neutral mechanics |
| paper | `paper` | #F4EFE6 | labels, dimension lines, graphs |
Rules: max 3 saturated hues on screen at once (+ neutrals). Hollow parts in section use a darker shade of their own
colour (see LESSONS L-004). To measure from references: median luma, contrast, p2/p98, saturation, palette per shot.

## 4. Line, shape, texture ⏳
- Ink outline ≈ 5 px at 1080 w on all 2D objects (`LINE` in mechanisms.tsx); 3D objects get ink via drei `<Edges>`.
- Flat fills + at most one shade step; 3D uses toon/standard materials, warm key (upper right) + cool fill.
- Cross-sections: 45° hatch (ISO style) for cut solid walls, `HatchDefs`. Section faces of solids in `accent`.
- No photo textures, no stock imagery, no film grain.

## 5. Choosing the technique — simplest that reaches the quality ✅
| need | use | components |
|---|---|---|
| diagram, schematic, labels, graph, line reveal, 2D mechanism (gears, crank, spring, flow) | **SVG** | `svg/primitives`, `svg/mechanisms`, `@remotion/paths`, `@remotion/shapes` |
| many particles, fields, heat, fluid, electrons, sparks | **Canvas 2D** | `canvas/ParticleField` (seeded `random()`) |
| object must rotate / be seen from a moving camera / real occlusion / 3D cutaway | **three.js** | `three/ThreeStage`, `three/Cutaway3D` (`CutMesh`, `InkMesh`) |
| small licensed UI/icon animation | Lottie | `@remotion/lottie` |
Default is SVG. Go 3D only when depth carries meaning. Never mix 2D and 3D styles inside one shot.

## 6. Mechanical motion ✅
- Drive every mechanism from physics/kinematics, not keyframes: `GearTrain` (ratios z₁/z₂, mesh phase),
  `crankSlider` (exact piston law), springs from the displacement, flow speed from the narrated quantity.
- Speed for readability: one full cycle of a mechanism in 1.5–3 s; slow it down (and say so) rather than blur it.
- Show cause before effect: the input moves first (≥ 4 frames earlier), then the output.

## 7. Camera & motion ⏳ (provisional = cartoon-3d-short measurements)
- Every hold creeps: push-in 0.15–0.35 %/frame, 0.6 %/frame on a punch word (`creep()`); no static hold ≥ 4 f.
- Moves: smootherstep glides 18–40 f, or ease-out bursts (peak on frame 1, decay over 8–10 f).
- Impacts: sign-flipping shake decaying over 7 f (`kick()`), max 14 px.
- Zoom into detail = scale about the detail's centre, never about the frame centre.
- Visual reactions land 0–3 frames **before** their word (`wordFrame(..., lead=2)`).
- To measure: hold/creep/pan/zoom/whip shares, move length, peak speed, roll (`motion.json`).

## 8. Transitions ⏳
- Hard cut on a big jump of place/scale; 6–8 frame crossfade on a time/place change.
- Signature: **"zoom-through"** — push into a component until it fills the frame and cut to its cross-section
  (our original device for going inside machines). Second device: follow the moving quantity (electron, drop,
  force arrow) from one scene to the next.
- To measure: cuts/min, median shot length, transition types (`shots.json`, tier-2 sheets).

## 9. On-screen text ✅
- Subtitles ON: `ArabicCaptions` — 2–3 words per page, Tajawal ExtraBold 78 px, white, 10 px black stroke, active
  word `accent`, centred at 68 % height. Must never cover the mechanism's key part (move the mechanism, not the caption).
- Labels: `Callout` (IBM Plex Sans Arabic Bold ≥ 40 px), max 2 labels visible at once, appear on their word.
- Arabic: `dir="rtl"` + `lang="ar"`; SVG text `direction="rtl"`; animate words, never letters; no letter-spacing.
- Units in Latin (V, A, N, kg, m/s, °C); numbers per episode consistently Latin or Arabic-Indic.

## 10. Sound picture ✅ (levels ⏳)
✅ Narrator: «Jeddawi» (deep, calm, confident Saudi male; public ElevenLabs voice, approved). Pace 2.3–2.7 words/s.
Voice loudest; music bed ~18 dB under speech; an SFX on every physical event (gear engage = tick/clank, flow = hiss,
cut = swipe, appear = pop). Master −14 LUFS / −1 dBTP.
