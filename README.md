# saudi-edu-shorts

Production system for original engineering & educational animated shorts in Saudi Arabic.

```
bash tools/setup.sh                                   # install everything (idempotent)
npm run studio                                        # Remotion Studio
.venv/bin/python tools/render/render.py FoundationTest _foundation-test   # smoke test: render + loudnorm + QA
```

See `CLAUDE.md`, `STYLE_BIBLE.md` and `.claude/skills/saudi-edu-shorts/SKILL.md`.
Fonts: OFL (public/fonts/OFL.txt). Skills: see `.claude/skills/SOURCES.txt` (MIT / Remotion licences).
