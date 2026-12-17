"""Scaffold a new episode.  .venv/bin/python tools/new_episode.py <slug> <CompositionId> "<Arabic title>"
Creates episodes/<slug>/ (research, script, storyboard, review), public/episodes/<slug>/, src/episodes/<slug>/
(copied from src/episodes/_template) and registers the composition in src/episodes/registry.tsx.
"""
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
slug, comp, title = sys.argv[1], sys.argv[2], sys.argv[3]
assert re.fullmatch(r"[a-z0-9-]+", slug), "slug: lowercase latin, digits, dashes"
assert re.fullmatch(r"[A-Z][A-Za-z0-9]+", comp), "CompositionId: PascalCase"
ep, pub, src = (os.path.join(ROOT, *p) for p in (("episodes", slug), ("public", "episodes", slug), ("src", "episodes", slug)))
if os.path.exists(ep): sys.exit(f"{ep} exists")
shutil.copytree(os.path.join(ROOT, "episodes", "_template"), ep)
os.makedirs(os.path.join(ep, "review"), exist_ok=True); os.makedirs(pub, exist_ok=True)
shutil.copytree(os.path.join(ROOT, "src", "episodes", "_template"), src)
for d, names in ((ep, os.listdir(ep)), (src, os.listdir(src))):
    for n in names:
        p = os.path.join(d, n)
        if os.path.isfile(p):
            s = open(p, encoding="utf-8").read().replace("__SLUG__", slug).replace("__COMP__", comp).replace("__TITLE__", title)
            open(p, "w", encoding="utf-8").write(s)
reg = os.path.join(ROOT, "src", "episodes", "registry.tsx")
s = open(reg, encoding="utf-8").read()
s = s.replace('// Register every episode here', f'import {{ {comp} }} from "./{slug}/Episode";\n// Register every episode here', 1)
s = s.replace("  // @episodes-insert", f'  {{ id: "{comp}", slug: "{slug}", component: {comp} }},\n  // @episodes-insert')
open(reg, "w", encoding="utf-8").write(s)
print(f"created {slug}: episodes/{slug}/, src/episodes/{slug}/, public/episodes/{slug}/ ; composition {comp}")
