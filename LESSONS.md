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
- **L-010 — Caption band was assumed (55–85 % height) but the references put one-word captions at ~25–37 %** · fix:
  scan horizontal strips and keep the one whose swaps align with Whisper word starts · `progressive.py` `p8_sync`.
- **L-011 — ">2.5 kHz transient" SFX counter fired on sibilants (س ش ص) — 15/10 s** · fix: count only transients
  outside word spans as SFX (0.4/10 s on the same video); SFX under speech are not measured · `progressive.py`.
- **L-012 — TikTok reference downloads** · yt-dlp (+curl_cffi) works for the profile list via www.tiktok.com; files
  come from v19-/v16-webapp-prime.us.tiktok.com, all allowed in the project environment "saudi-edu-shorts". Exclude
  the channel's promo videos (`references/selection/excluded_promos.txt`).
- **L-013 — Public repo: reference-derived frames, sheets and transcripts must stay local** · they republish another
  creator's pictures and script · fix: commit only numbers (meta/shots/motion/palette/sync/audio JSON, REPORT/INDEX);
  `.gitignore` covers keyframes/, sheets/, tier2/, tier3/, transcript* · quotes in ANALYSIS_REPORT ≤ 1 line.
- **L-014 — Analyzer was OOM-killed on 110 s+ references** · float32 copies of every frame (~5 GB) · fix: chunked
  statistics and frame-pair diffs (peak ~2.4 GB) · `analyze_refs.py` p3, `progressive.py` p8. Long batches run
  detached (`tools/analyze/run_all_detached.sh`, log `references/analysis/_batch.log`), never under a tool timeout.

## L-015 · ElevenLabs key lives in the git-ignored `.env`
The MCP OAuth sign-in cannot finish from a cloud session (the browser can't reach the container). The key was put in
`.env` (`ELEVENLABS_API_KEY=`, mode 600, git-ignored); `tts.py` and `sfx.py` load it with python-dotenv. Verify with
`npx -y @elevenlabs/cli@latest onboard check --env-path .env` — never cat the file. `.env` is per-container: a fresh
session needs it again (or a network secret for api.elevenlabs.io on the environment).

## L-016 · Narrator voice chosen by measured tone match
The client asked for the reference channel's tone. We never clone a real person's voice; we ranked 875 public
Arabic library voices by speaker-embedding cosine (WeSpeaker ResNet34 ONNX, 10 × 10 s windows of the newest
reference) against their previews. «Jeddawi – Calm, Confident, and Deep» (`yXEnnEln9armDCyhkXcA`, public
professional voice) scored 0.76; the next best 0.52. Our audition on `eleven_multilingual_v2` at speed 1.15
scored 0.72, on `eleven_v3` only 0.55 → multilingual_v2 is now the default model, v3 the fallback.
Reference pace is 2.3–2.7 words/s; tune `voice_settings.speed` (max 1.2) before atempo.

## L-017 · ElevenLabs pauses are 3× the reference's → tighten in post
pdr-dent came back at 1.98 words/s with 17 pauses > 0.3 s (9.4 s total); the reference channel has none.
`tools/voice/tighten.py <slug> --max-gap 0.2 --tempo 1.08` cuts each long gap to 0.2 s (10 ms crossfades), applies a
pitch-preserving tempo, and shifts words.json exactly → 53.6 s, 2.37 words/s, WER unchanged. Originals kept as
voice.orig.wav / words.orig.json. Whisper word starts are biased early by ~0.2 s, so check timings against a baseline.
