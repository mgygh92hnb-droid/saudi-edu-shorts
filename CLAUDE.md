# Saudi engineering & educational animated shorts

Automated production of original 45–75 s vertical shorts in Saudi Arabic with Remotion.

- **Workflow:** use the project skill `saudi-edu-shorts` (`.claude/skills/saudi-edu-shorts/SKILL.md`) for any
  video work. It defines the 7 steps, the tools and the client approval gates (G0–G4). Never skip a gate.
- **Style:** `STYLE_BIBLE.md` is the source of truth for story, voice, look, motion, captions, sound. Read it first.
  If its status says FOUNDATION and `references/videos/` has videos, run skill step 0 before anything else.
- **Fresh session:** `bash tools/setup.sh` (installs npm + Python deps, builds whisper.cpp, downloads the model).
- **Other installed skills:** `remotion-*` (official Remotion skills, router: `remotion-best-practices`),
  `cartoon-3d-short` (three.js toon/ink pipeline + look-match method, reused as a technique library).
- **Status:** foundation complete, waiting for client approval before the first episode.

Rules: Saudi "white" dialect; every fact sourced; original story/characters/music only; reference videos never
committed or redistributed; Arabic text `dir="rtl"` and word-level animation only; colours/fonts only from
`src/lib/theme.ts`; renders must PASS `tools/render/qa.py`.
