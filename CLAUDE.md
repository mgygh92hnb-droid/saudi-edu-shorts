# Saudi engineering & educational animated shorts

Reusable production system for original 45–75 s vertical engineering / mechanical / science shorts in Saudi Arabic.

- **Skill:** use `saudi-engineering-explainer` (`.claude/skills/saudi-engineering-explainer/SKILL.md`) for all video work.
- **Read first, every time:** `STYLE_BIBLE.md`, `SCRIPT_GUIDELINES.md`, `PRODUCTION_WORKFLOW.md`,
  `QUALITY_CHECKLIST.md`, `LESSONS.md`, `ANALYSIS_REPORT.md`. They hold the foundation work: never redo it.
- **Fresh session:** `bash tools/setup.sh`.
- **Other skills:** `remotion-*` (official; router `remotion-best-practices`), `cartoon-3d-short` (three.js technique
  library + look-match method; not our visual style).
- **Status:** foundation v2 complete except the reference analysis (no videos received yet) → then client approval
  before the first episode.

Rules: approval gates 🔒 and paid calls 💰 per PRODUCTION_WORKFLOW (`--approved` only with the client's OK; never
commit keys); white Saudi dialect; every fact sourced; original work only; reference videos never committed;
Arabic `dir="rtl"`, word-level animation; colours/fonts from `src/lib/theme.ts`; renders must PASS `tools/render/qa.py`;
after each video update LESSONS.md and the docs/skill, then commit and push.
