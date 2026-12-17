"""Check the generated narration with whisper.cpp: did the voice say the script? (word error rate + diffs)
Usage: .venv/bin/python tools/voice/verify_voice.py <slug>
Writes episodes/<slug>/review/voice_check.md. WER > 15 % or any dropped number/term = regenerate that sentence.
"""
import difflib, glob, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
slug = sys.argv[1]
WH = os.path.join(ROOT, "tools", "whisper", "src", "build", "bin", "whisper-cli")
models = sorted(glob.glob(os.path.join(ROOT, "tools", "whisper", "models", "ggml-*.bin")), key=os.path.getsize, reverse=True)
if not (os.path.exists(WH) and models):
    sys.exit("whisper.cpp or model missing: run tools/setup.sh")
pub = os.path.join(ROOT, "public", "episodes", slug)
wav16 = os.path.join(pub, "_16k.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(pub, "voice.wav"), "-ar", "16000", "-ac", "1", wav16], check=True)
base = os.path.join(pub, "_whisper")
subprocess.run([WH, "-m", models[0], "-l", "ar", "-otxt", "-of", base, "-f", wav16], capture_output=True, check=True)
heard = open(base + ".txt", encoding="utf-8").read()
norm = lambda s: re.sub(r"[\u064B-\u065F\u0670\u0640]", "", s).replace("أ", "ا").replace("إ", "ا").replace("آ", "ا").replace("ة", "ه").replace("ى", "ي")
tok = lambda s: re.findall(r"[\w٠-٩]+", norm(s))
said = tok(heard)
want = tok(" ".join(w["text"] for w in json.load(open(os.path.join(pub, "words.json"), encoding="utf-8"))))
sm = difflib.SequenceMatcher(a=want, b=said, autojunk=False)
errs = sum(max(i2 - i1, j2 - j1) for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal")
wer = errs / max(1, len(want))
lines = [f"# Voice check — {slug}", f"WER {wer:.1%} ({errs}/{len(want)})  {'OK' if wer <= 0.15 else 'REGENERATE'}", "", "## Differences (script → heard)"]
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op != "equal":
        lines.append(f"- {op}: «{' '.join(want[i1:i2])}» → «{' '.join(said[j1:j2])}»")
os.makedirs(os.path.join(ROOT, "episodes", slug, "review"), exist_ok=True)
open(os.path.join(ROOT, "episodes", slug, "review", "voice_check.md"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
for f in (wav16, base + ".txt"): os.remove(f)
print("\n".join(lines[:2]))
