# LESSONS LEARNED

Format: **L-NNN — problem** · cause · fix · where the fix lives now. Read before every production; append after.

- **L-001 — Remotion can't download its Chrome in sandboxed cloud sessions** (remotion.media blocked) · fix: use the
  pre-installed headless shell · `remotion.config.ts` (`/opt/pw-browsers/chromium_headless_shell` or `REMOTION_BROWSER`).
- **L-002 — QA flags crossfades and intentional shakes as "pops"** · fix: list them in `episodes/<slug>/shots.json`
  (`xfade`, `planned`) · PRODUCTION_WORKFLOW step 6, qa.py.
- **L-003 — Gear trains with an odd tooth count overlapped** · mesh phase was missing the +π term · fix:
  a = −r·a_prev + dir·(1+r) + π + π/z · `GearTrain` in `src/components/svg/mechanisms.tsx`.
- **L-004 — 3D cutaway interior read as flat paint** · bright section colour on hollow parts · fix: hollow parts use
  a darker shade of their own colour; bright `accent` only for solid section faces · `Cutaway3D.tsx`, STYLE_BIBLE §3.
- **L-005 — three.js clipping did nothing** · `localClippingEnabled` is a renderer property, not a constructor
  option · fix: set it in `onCreated` · `ThreeStage.tsx`.
- **L-006 — Remotion version-mismatch warning** · zod must be exactly the version Remotion pins (4.6.7 for 4.0.550)
  · fix: `npx remotion versions` after any upgrade · package.json.
- **L-007 — Caption-change detector missed small text** · mean band difference diluted it · fix: fraction of strongly
  changed pixels; counts page swaps + word-highlight swaps (both word-synced) · `tools/analyze/progressive.py`.
- **L-008 — Interrupted analysis left a corrupt cache file** · fix: atomic `_save()` and cache marker written last ·
  `tools/analyze/*.py`.
- **L-009 — Hugging Face model downloads redirect to CDN hosts** (us.aws.cdn.hf.co, cas-bridge.xethub.hf.co) · they
  must be in the environment's allowed hosts along with huggingface.co.
