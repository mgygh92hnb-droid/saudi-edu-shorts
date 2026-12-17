"""Final render: Remotion -> loudness-normalised master -> frame-by-frame QA.

Usage: .venv/bin/python tools/render/render.py <CompositionId> <slug> [--draft] [--frames a-b]
  --draft   half resolution, crf 28, no QA gates (fast preview)
Outputs out/<slug>/raw.mp4, out/<slug>/<slug>.mp4 (final), episodes/<slug>/review/qa/ (report + contact sheets)
"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CFG = json.load(open(os.path.join(ROOT, "config", "production.json")))
comp, slug = sys.argv[1], sys.argv[2]
draft = "--draft" in sys.argv
frames = sys.argv[sys.argv.index("--frames") + 1] if "--frames" in sys.argv else None
out = os.path.join(ROOT, "out", slug); os.makedirs(out, exist_ok=True)
raw = os.path.join(out, "draft.mp4" if draft else "raw.mp4")
os.environ.setdefault("TMPDIR", os.path.join(ROOT, "out", ".tmp")); os.makedirs(os.environ["TMPDIR"], exist_ok=True)

cmd = ["npx", "remotion", "render", "src/index.ts", comp, raw, "--codec", "h264",
       "--crf", "28" if draft else str(CFG["video"]["crf"]), "--scale", "0.5" if draft else str(CFG["video"]["final_scale"]),
       "--audio-codec", "aac", "--audio-bitrate", "320k"]
if frames: cmd += ["--frames", frames]
subprocess.run(cmd, cwd=ROOT, check=True)
if draft:
    print("draft:", raw); sys.exit(0)

# two-pass EBU R128 loudness normalisation, video stream copied untouched
A = CFG["audio"]
ln = f"loudnorm=I={A['target_lufs']}:TP={A['true_peak']}:LRA=7"
e = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-map", "0:a:0", "-af", ln + ":print_format=json", "-f", "null", "-"],
                   capture_output=True, text=True).stderr
m = json.loads(e[e.rfind("{"):e.rfind("}") + 1])
ln2 = (f"{ln}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
       f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
final = os.path.join(out, f"{slug}.mp4")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-map", "0:v:0", "-map", "0:a:0", "-c:v", "copy",
                "-af", ln2 + ",aresample=48000", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", final], check=True)
qa_dir = os.path.join(ROOT, "episodes", slug, "review", "qa")
shots = os.path.join(ROOT, "episodes", slug, "shots.json")
r = subprocess.run([sys.executable, os.path.join(ROOT, "tools", "render", "qa.py"), final, qa_dir] + ([shots] if os.path.exists(shots) else []))
print("final:", final, "| QA", "PASS" if r.returncode == 0 else "FAIL — see " + qa_dir + "/report.md")
sys.exit(r.returncode)
