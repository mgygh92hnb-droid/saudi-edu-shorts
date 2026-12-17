"""Tighten narration pauses to the reference pace (no pause > ~0.3 s), keeping word timings exact.

Usage: .venv/bin/python tools/voice/tighten.py <slug> [--max-gap 0.18] [--tempo 1.0]
Reads   public/episodes/<slug>/voice.wav + words.json   (backs them up once as *.orig.*)
Writes  voice.wav, voice.mp3, words.json with every inter-word gap longer than --max-gap cut down to it
        (the middle of the gap is removed with 10 ms crossfades), then an optional pitch-preserving tempo.
Free: local only.
"""
import argparse, json, os, shutil, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug")
    ap.add_argument("--max-gap", type=float, default=0.18)
    ap.add_argument("--tempo", type=float, default=1.0)
    A = ap.parse_args()
    d = os.path.join(ROOT, "public", "episodes", A.slug)
    for f in ("voice.wav", "words.json"):
        o = os.path.join(d, f.replace(".", ".orig.", 1))
        if not os.path.exists(o):
            shutil.copy(os.path.join(d, f), o)
    x, sr = sf.read(os.path.join(d, "voice.orig.wav"), always_2d=True)
    words = json.load(open(os.path.join(d, "words.orig.json"), encoding="utf-8"))
    fade = int(0.01 * sr)
    keep = []          # (src_start, src_end) sample ranges
    cut_before = []    # cumulative ms removed before each word
    removed, pos = 0, 0
    for i, w in enumerate(words):
        if i:
            g0, g1 = words[i - 1]["endMs"] / 1000, w["startMs"] / 1000
            if g1 - g0 > A.max_gap:
                half = A.max_gap / 2
                a, b = int((g0 + half) * sr), int((g1 - half) * sr)
                keep.append((pos, a)); pos = b
                removed += (b - a) / sr * 1000
        cut_before.append(removed)
    keep.append((pos, len(x)))
    parts = []
    for s, e in keep:
        seg = x[s:e].copy()
        n = min(fade, len(seg) // 2)
        if n:
            ramp = np.linspace(0, 1, n)[:, None]
            seg[:n] *= ramp; seg[-n:] *= ramp[::-1]
        parts.append(seg)
    y = np.concatenate(parts)
    out = []
    for w, c in zip(words, cut_before):
        w = dict(w)
        for k in ("startMs", "endMs", "timestampMs"):
            w[k] = round((w[k] - c) / A.tempo)
        out.append(w)
    wav = os.path.join(d, "voice.wav")
    sf.write(wav + ".tmp.wav", y, sr)
    flt = ["-af", f"atempo={A.tempo}"] if A.tempo != 1.0 else []
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav + ".tmp.wav", *flt, wav], check=True)
    os.remove(wav + ".tmp.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-b:a", "192k", os.path.join(d, "voice.mp3")], check=True)
    json.dump(out, open(os.path.join(d, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    dur = out[-1]["endMs"] / 1000
    print(f"removed {removed / 1000:.2f} s of pause; tempo {A.tempo}; {dur:.2f} s, {len(out) / dur:.2f} words/s")


if __name__ == "__main__":
    main()
