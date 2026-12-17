"""ElevenLabs narration with word timings.

Usage: .venv/bin/python tools/voice/tts.py <slug> [--voice VOICE_ID] [--model MODEL] [--list-voices]
Reads   episodes/<slug>/script.md  (narration = the text inside the ```narration fenced block)
Writes  public/episodes/<slug>/voice.mp3, voice.wav (48 kHz), alignment.json (raw chars), words.json (Remotion Caption[])

The API key: env ELEVENLABS_API_KEY (also read from the git-ignored .env), or the session's network-secret proxy (injects the key for api.elevenlabs.io).
Responses are cached by text+voice+model+settings hash, so re-running never pays twice for the same audio.
PAID: without --approved the tool only prints the character count / credit estimate and exits.
"""
import base64, hashlib, json, os, re, subprocess, sys, argparse
import requests

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CFG = json.load(open(os.path.join(ROOT, "config", "production.json")))["elevenlabs"]
try:  # the key may live in the git-ignored .env at the project root
    from dotenv import load_dotenv; load_dotenv(os.path.join(ROOT, ".env"))
except ImportError:
    pass
KEY = os.environ.get("ELEVENLABS_API_KEY", "injected-by-proxy")
H = {"xi-api-key": KEY, "Content-Type": "application/json"}


def narration(slug):
    md = open(os.path.join(ROOT, "episodes", slug, "script.md"), encoding="utf-8").read()
    m = re.search(r"```narration\s*\n(.*?)```", md, re.S)
    if not m:
        sys.exit("script.md has no ```narration block")
    return re.sub(r"\s+", " ", m.group(1)).strip()


def words_from_alignment(al):
    """Group ElevenLabs character timings into words -> Remotion Caption[] (leading space on all but first)."""
    chars, a, b = al["characters"], al["character_start_times_seconds"], al["character_end_times_seconds"]
    words, cur, s, e = [], "", None, None
    for ch, t0, t1 in zip(chars, a, b):
        if ch.isspace():
            if cur: words.append((cur, s, e)); cur, s = "", None
            continue
        if s is None: s = t0
        cur += ch; e = t1
    if cur: words.append((cur, s, e))
    out = []
    for i, (w, s, e) in enumerate(words):
        ms0, ms1 = round(s * 1000), round(e * 1000)
        out.append({"text": (" " if i else "") + w, "startMs": ms0, "endMs": max(ms1, ms0 + 60),
                    "timestampMs": (ms0 + ms1) // 2, "confidence": 1})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slug", nargs="?")
    ap.add_argument("--voice", default=CFG["voice_id"])
    ap.add_argument("--model", default=CFG["model_id"])
    ap.add_argument("--list-voices", action="store_true")
    ap.add_argument("--text", help="override narration text (auditions)")
    ap.add_argument("--out", help="override output dir (auditions)")
    ap.add_argument("--stability", type=float, help="override voice_settings.stability (eleven_v3: 0.0 creative / 0.5 natural / 1.0 robust)")
    ap.add_argument("--speed", type=float, help="override voice_settings.speed")
    ap.add_argument("--approved", action="store_true", help="the client approved this paid call (PRODUCTION_WORKFLOW step 4)")
    A = ap.parse_args()
    if A.list_voices:
        r = requests.get(f"{CFG['api_base']}/v2/voices", headers=H, params={"page_size": 100}, timeout=60); r.raise_for_status()
        for v in r.json()["voices"]:
            lab = v.get("labels", {})
            print(v["voice_id"], "|", v["name"], "|", lab.get("accent", ""), lab.get("gender", ""), lab.get("language", ""))
        return
    if not A.voice:
        sys.exit("No voice_id: set elevenlabs.voice_id in config/production.json or pass --voice")
    text = A.text or narration(A.slug)
    out = A.out or os.path.join(ROOT, "public", "episodes", A.slug)
    os.makedirs(out, exist_ok=True)
    vs = dict(CFG["voice_settings"])
    if A.stability is not None: vs["stability"] = A.stability
    if A.speed is not None: vs["speed"] = A.speed
    body = {"text": text, "model_id": A.model, "voice_settings": vs}
    if CFG.get("language_code") and A.model != "eleven_multilingual_v2":
        body["language_code"] = CFG["language_code"]
    h = hashlib.sha1(json.dumps([body, A.voice], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]
    cache = os.path.join(ROOT, ".cache", "tts", h + ".json"); os.makedirs(os.path.dirname(cache), exist_ok=True)
    if os.path.exists(cache):
        res = json.load(open(cache))
        print("cache hit — no API call")
    elif not A.approved:
        n = len(text)
        sys.exit(f"PAID CALL NOT MADE: {n} characters (~{n} credits on {A.model}; multilingual/v3 bill ≈1 credit/char).\n"
                 f"Get the client's approval, then re-run with --approved.")
    else:
        r = requests.post(f"{CFG['api_base']}/v1/text-to-speech/{A.voice}/with-timestamps",
                          params={"output_format": CFG["output_format"]}, headers=H, json=body, timeout=300)
        if r.status_code == 400 and "language_code" in body:
            body.pop("language_code")
            r = requests.post(f"{CFG['api_base']}/v1/text-to-speech/{A.voice}/with-timestamps",
                              params={"output_format": CFG["output_format"]}, headers=H, json=body, timeout=300)
        if not r.ok:
            sys.exit(f"ElevenLabs {r.status_code}: {r.text[:500]}")
        res = r.json(); json.dump(res, open(cache, "w"))
    mp3 = os.path.join(out, "voice.mp3")
    open(mp3, "wb").write(base64.b64decode(res["audio_base64"]))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-ar", "48000", "-ac", "2", os.path.join(out, "voice.wav")], check=True)
    al = res.get("alignment") or res["normalized_alignment"]
    json.dump(al, open(os.path.join(out, "alignment.json"), "w", encoding="utf-8"), ensure_ascii=False)
    words = words_from_alignment(al)
    json.dump(words, open(os.path.join(out, "words.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    dur = words[-1]["endMs"] / 1000
    print(f"voice: {len(words)} words, {dur:.2f} s, {len(words) / dur:.2f} words/s -> {out}")


if __name__ == "__main__":
    main()
