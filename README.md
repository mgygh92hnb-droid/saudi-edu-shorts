# saudi-edu-shorts

Production system for original engineering, mechanical and science animated shorts in Saudi Arabic
(Remotion + SVG / Canvas / three.js, ElevenLabs narration, whisper.cpp, FFmpeg).

```
bash tools/setup.sh                                                     # install everything (idempotent)
npm run studio                                                          # Remotion Studio (ComponentGallery, FoundationTest)
.venv/bin/python tools/render/render.py FoundationTest _foundation-test # smoke test: render + loudnorm + QA
.venv/bin/python -I tools/analyze/analyze_refs.py                       # analyse references/videos/*
```

| doc | contents |
|---|---|
| `STYLE_BIBLE.md` | visual identity «مُخطَّط», colour, technique choice, mechanical motion, camera, transitions, text |
| `SCRIPT_GUIDELINES.md` | story structure, Saudi narration, writing for TTS, accuracy |
| `PRODUCTION_WORKFLOW.md` | the 11-step process with commands, approval gates and paid-call rules |
| `QUALITY_CHECKLIST.md` | technical, visual, mechanical, editorial and sync checks |
| `ANALYSIS_REPORT.md` | reference-video analysis (method + findings) |
| `LESSONS.md` | lessons learned, appended after every production |

Skill: `.claude/skills/saudi-engineering-explainer/`. Fonts: OFL (`public/fonts/OFL.txt`).
Third-party skills: `.claude/skills/SOURCES.txt`.
