"""Sound effects + music beds.

  .venv/bin/python tools/audio/sfx.py synth                      # (re)build the synthesized base library -> public/sfx/*.wav
  .venv/bin/python tools/audio/sfx.py gen "<prompt>" NAME [SECONDS]   # ElevenLabs text-to-SFX -> public/sfx/gen/NAME.mp3 (cached)
  .venv/bin/python tools/audio/sfx.py music "<prompt>" NAME SECONDS   # ElevenLabs music bed -> public/music/NAME.mp3 (cached)
  .venv/bin/python tools/audio/sfx.py list                        # show the library

gen/music are PAID: they print the request and exit unless --approved is passed (client approval).
Prompts for gen/music are in English (better results). Music: instrumental only, no vocals, no copyrighted references.
"""
import hashlib, json, os, sys
import numpy as np, soundfile as sf
try:  # the ElevenLabs key may live in the git-ignored .env at the project root
    from dotenv import load_dotenv; load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), ".env"))
except ImportError:
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SR = 48000
OUT = os.path.join(ROOT, "public", "sfx")
rng = np.random.default_rng(7)


def t(d): return np.arange(int(d * SR)) / SR
def env(x, a=0.005, r=None):
    n = len(x); e = np.ones(n); k = max(1, int(a * SR)); e[:k] = np.linspace(0, 1, k)
    if r: e *= np.exp(-np.arange(n) / SR * r)
    return x * e
def noise(d): return rng.standard_normal(int(d * SR))
def lp(x, fc):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(4, fc / (SR / 2), "low", output="sos"), x)
def bp(x, lo, hi):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, [lo / (SR / 2), hi / (SR / 2)], "band", output="sos"), x)
def sweep_bp(x, f0, f1):
    """Band-pass whose centre glides f0->f1 (block-wise)."""
    out, B = np.zeros_like(x), 1024
    for i in range(0, len(x), B):
        fc = f0 + (f1 - f0) * i / len(x)
        out[i:i + B] = bp(x[max(0, i - 4096):i + B], fc * 0.6, min(fc * 1.6, 22000))[-len(x[i:i + B]):]
    return out
def norm(x, peak=0.9): return x / (np.abs(x).max() + 1e-9) * peak
def stereo(x, w=0.0):
    d = int(0.004 * SR * w)
    return np.c_[x, np.r_[np.zeros(d), x[:len(x) - d]]] if d else np.c_[x, x]


def library():
    L = {}
    d = 0.7; x = noise(d); L["whoosh"] = env(sweep_bp(x, 300, 4000) * np.sin(np.pi * t(d) / d) ** 2)
    L["whoosh_rev"] = L["whoosh"][::-1]
    tt = t(0.25); L["pop"] = env(np.sin(2 * np.pi * (900 - 2400 * tt) * tt), 0.001, 28)
    tt = t(0.05); L["click"] = env(bp(noise(0.05), 2000, 8000), 0.0005, 120)
    tt = t(0.08); L["tick"] = env(np.sin(2 * np.pi * 2600 * tt) + 0.3 * bp(noise(0.08), 3000, 9000), 0.0005, 70)
    tt = t(0.9); L["hit"] = env(np.sin(2 * np.pi * (55 + 120 * np.exp(-tt * 22)) * tt), 0.001, 6) + 0.35 * env(lp(noise(0.9), 3000), 0.001, 25)
    tt = t(1.6); L["metal_clank"] = sum(env(np.sin(2 * np.pi * f * tt), 0.001, r) * g for f, r, g in ((523, 3, 1), (1247, 5, .6), (2210, 8, .4), (3391, 12, .25))) + 0.4 * env(bp(noise(1.6), 2000, 9000), 0.001, 60)
    tt = t(2.0); L["riser"] = sweep_bp(noise(2.0), 200, 6000) * (tt / 2.0) ** 2 + 0.25 * np.sin(2 * np.pi * (110 + 330 * (tt / 2) ** 2) * tt) * (tt / 2)
    tt = t(1.2); L["ding"] = env(np.sin(2 * np.pi * 1318.5 * tt) + 0.4 * np.sin(2 * np.pi * 2637 * tt) + 0.15 * np.sin(2 * np.pi * 3955 * tt), 0.002, 4)
    tt = t(0.5); L["success"] = np.r_[env(np.sin(2 * np.pi * 784 * t(0.12)), 0.002, 10), env(np.sin(2 * np.pi * 1175 * t(0.38)), 0.002, 7)]
    tt = t(0.45); L["error"] = env(np.sign(np.sin(2 * np.pi * 140 * tt)) * 0.5 + np.sin(2 * np.pi * 147 * tt), 0.003, 5)
    tt = t(0.35); L["swipe"] = env(sweep_bp(noise(0.35), 6000, 1500) * np.sin(np.pi * tt / 0.35), 0.002)
    tt = t(1.5); L["impact_boom"] = env(lp(noise(1.5), 180) * 3 + np.sin(2 * np.pi * (38 + 60 * np.exp(-tt * 8)) * tt), 0.002, 3.5)
    L["typing"] = np.concatenate([np.r_[env(bp(noise(0.03), 1500, 7000), 0.0005, 150) * (0.6 + 0.4 * rng.random()), np.zeros(int((0.04 + 0.05 * rng.random()) * SR))] for _ in range(9)])
    tt = t(3.0); L["hum_machine"] = (np.sin(2 * np.pi * 60 * tt) + 0.5 * np.sin(2 * np.pi * 120 * tt) + 0.2 * lp(noise(3.0), 400)) * np.minimum(1, np.minimum(tt / 0.3, (3 - tt) / 0.3))
    tt = t(0.8); L["electric_zap"] = env(bp(noise(0.8), 800, 6000) * (np.sin(2 * np.pi * 50 * tt) > 0.3) + 0.4 * np.sign(np.sin(2 * np.pi * 100 * tt)), 0.001, 5)
    return L


def synth():
    os.makedirs(OUT, exist_ok=True)
    for k, x in library().items():
        sf.write(os.path.join(OUT, f"{k}.wav"), stereo(norm(x), 1).astype(np.float32), SR, subtype="PCM_24")
    print("synth library:", ", ".join(sorted(library())))


def eleven(kind, prompt, name, seconds):
    import requests
    cfg = json.load(open(os.path.join(ROOT, "config", "production.json")))["elevenlabs"]
    H = {"xi-api-key": os.environ.get("ELEVENLABS_API_KEY", "injected-by-proxy"), "Content-Type": "application/json"}
    if kind == "gen":
        url, body, d = f"{cfg['api_base']}/v1/sound-generation", {"text": prompt, "prompt_influence": 0.5}, os.path.join(OUT, "gen")
        if seconds: body["duration_seconds"] = float(seconds)
    else:
        url, body, d = f"{cfg['api_base']}/v1/music", {"prompt": prompt + ". Instrumental only, no vocals.", "music_length_ms": int(float(seconds) * 1000)}, os.path.join(ROOT, "public", "music")
    os.makedirs(d, exist_ok=True)
    h = hashlib.sha1(json.dumps([url, body], sort_keys=True).encode()).hexdigest()[:16]
    cache = os.path.join(ROOT, ".cache", kind, h + ".mp3"); os.makedirs(os.path.dirname(cache), exist_ok=True)
    if not os.path.exists(cache):
        if "--approved" not in sys.argv:
            sys.exit(f"PAID CALL NOT MADE ({kind}: {body}). Get the client's approval, then re-run with --approved.")
        r = requests.post(url, headers=H, json=body, timeout=600)
        if not r.ok: sys.exit(f"ElevenLabs {r.status_code}: {r.text[:400]}")
        open(cache, "wb").write(r.content)
    dst = os.path.join(d, f"{name}.mp3")
    open(dst, "wb").write(open(cache, "rb").read())
    json.dump({"prompt": prompt, "seconds": seconds, "hash": h}, open(dst + ".json", "w"))
    print(dst)


if __name__ == "__main__":
    argv = [a for a in sys.argv if a != "--approved"]
    cmd = argv[1] if len(argv) > 1 else "list"
    if cmd == "synth": synth()
    elif cmd in ("gen", "music"): eleven(cmd, argv[2], argv[3], argv[4] if len(argv) > 4 else None)
    else:
        for r, _, fs in os.walk(OUT):
            for f in sorted(fs): print(os.path.relpath(os.path.join(r, f), ROOT))
