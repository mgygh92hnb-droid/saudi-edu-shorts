"""Progressive tiers + programmatic sync measurements (used by analyze_refs.py).

Token budget idea: the model only ever looks at the sheets listed in INDEX.md, in this order:
  Tier 1  1 fps overview of the whole video                         (structure, style)       ~1 sheet / 30 s
  Tier 2  4 fps windows around the hook, cuts, camera moves, spikes, the end  (motion, transitions)
  Tier 3  native fps windows where OBJECTS move while the camera holds  (mechanical motion)  capped
Everything that can be measured (colour, camera motion, cut timing, caption timing, SFX timing,
narration pace) is measured here and never needs a frame to be sent to the model.
"""
import json, os, subprocess
import numpy as np
from PIL import Image, ImageDraw

TIER2_FPS = 4
TIER3_MAX_FRAMES = 360          # per video (6 sheets of 60)
TIER2_MAX_WINDOWS = 24



def _save(obj, path):
    """Atomic JSON write (a crash never leaves a half-written cache file)."""
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, ensure_ascii=False, indent=1, default=lambda o: o.item() if hasattr(o, "item") else str(o))
    os.replace(tmp, path)

def _sheet(F, idx, labels, cols, cw, path):
    ch = int(cw * F.shape[1] / F.shape[2])
    rows = (len(idx) + cols - 1) // cols
    S = Image.new("RGB", (cw * cols, ch * rows), "black"); d = ImageDraw.Draw(S)
    for j, (i, lb) in enumerate(zip(idx, labels)):
        x, y = (j % cols) * cw, (j // cols) * ch
        S.paste(Image.fromarray(F[i]).resize((cw, ch)), (x, y))
        d.rectangle([x, y, x + 7 * len(lb) + 4, y + 13], fill="black"); d.text((x + 2, y + 1), lb, fill="yellow")
    S.save(path, quality=85)


def _merge(wins, n):
    wins = sorted((int(max(0, a)), int(min(n, b)), why) for a, b, why in wins)
    out = []
    for a, b, why in wins:
        if out and a <= out[-1][1]:
            out[-1] = (out[-1][0], max(out[-1][1], b), out[-1][2] + "+" + why if why not in out[-1][2] else out[-1][2])
        else:
            out.append((a, b, why))
    return out


def p7_tiers(F, out, meta, shots, stats, mot):
    """Write tier2/ and tier3/ sheets + tiers.json. Needs all frames F (n,h,w,3) at analysis size."""
    f = os.path.join(out, "tiers.json")
    if os.path.exists(f):
        return json.load(open(f))
    n, fps = len(F), meta["fps"]
    s = lambda sec: int(round(sec * fps))
    # ---- Tier 2: important moments ----
    w2 = [(0, s(3.5), "hook"), (n - s(3), n, "ending")]
    for a, _ in shots["shots"][1:]:
        w2.append((a - s(1), a + s(1), "cut"))
    for m in sorted(mot["moves"], key=lambda m: -m["peak_px_f"])[:12]:
        w2.append((m["a"] - s(0.3), m["b"] + s(0.3), m["class"]))
    diff = stats["diff"]
    if len(diff) > 10:
        thr = np.median(diff) + 4 * (np.median(np.abs(diff - np.median(diff))) + 1e-3)
        for i in np.where(diff > thr)[0][:20]:
            w2.append((i - s(0.5), i + s(0.5), "spike"))
    w2 = _merge(w2, n)[:TIER2_MAX_WINDOWS]
    d2 = os.path.join(out, "tier2"); os.makedirs(d2, exist_ok=True)
    step = max(1, int(round(fps / TIER2_FPS)))
    t2 = []
    for k, (a, b, why) in enumerate(w2):
        idx = list(range(a, b, step))
        p = os.path.join(d2, f"w{k:02d}_f{a:05d}-{b:05d}_{why[:30]}.jpg")
        _sheet(F, idx, [f"{i / fps:.2f}s" for i in idx], 8, 135, p)
        t2.append({"sheet": os.path.relpath(p, out), "a": a, "b": b, "why": why, "frames": len(idx)})
    # ---- Tier 3: object motion while the camera is (nearly) still ----
    # optical-flow residual after removing the global camera fit = things moving inside the frame
    resid = stats["flow_resid"].copy()
    camstill = stats["speed720"] < 2.0
    score = np.where(camstill, resid, 0)
    k = 15
    smooth = np.convolve(score, np.ones(k) / k, mode="same")
    cand, used, w3 = np.argsort(-smooth), np.zeros(n, bool), []
    budget = TIER3_MAX_FRAMES
    floor = np.percentile(smooth, 75) if n else 0
    for c in cand:
        if budget <= 0 or smooth[c] <= floor or smooth[c] < 0.15:
            break
        a, b = max(0, c - 30), min(n, c + 30)
        if used[a:b].any():
            continue
        used[a:b] = True; budget -= b - a
        w3.append((a, b, f"object-motion {smooth[c]:.2f}"))
    w3.sort()
    d3 = os.path.join(out, "tier3"); os.makedirs(d3, exist_ok=True)
    t3 = []
    for k2, (a, b, why) in enumerate(w3):
        idx = list(range(a, b))
        p = os.path.join(d3, f"w{k2:02d}_f{a:05d}-{b:05d}.jpg")
        _sheet(F, idx, [str(i) for i in idx], 10, 108, p)
        t3.append({"sheet": os.path.relpath(p, out), "a": a, "b": b, "why": why, "frames": len(idx)})
    res = {"tier2": t2, "tier3": t3}
    _save(res, f)
    return res


def _audio_onsets(vid, sr=16000):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", vid, "-map", "0:a:0", "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                         capture_output=True).stdout
    x = np.frombuffer(raw, np.float32)
    if len(x) < sr:
        return [], []
    hop, win = 160, 1024
    frames = np.lib.stride_tricks.sliding_window_view(x, win)[::hop] * np.hanning(win)
    S = np.abs(np.fft.rfft(frames, axis=1))
    hi = S[:, int(2500 / (sr / win)):]           # >2.5 kHz: SFX transients stand out over voice
    flux = np.maximum(0, np.diff(np.log1p(hi), axis=0)).sum(1)
    med = np.median(flux); mad = np.median(np.abs(flux - med)) + 1e-6
    peaks = [i for i in range(1, len(flux) - 1) if flux[i] > med + 6 * mad and flux[i] >= flux[i - 1] and flux[i] >= flux[i + 1]]
    keep, last = [], -999
    for i in peaks:
        if i - last > 8:                            # 80 ms refractory
            keep.append(i); last = i
    return [(i + 1) * hop / sr for i in keep], [float((flux[i] - med) / mad) for i in keep]


def _dist(v):
    if not v:
        return None
    v = np.array(v)
    return {"n": int(len(v)), "median": float(np.median(v)), "p25": float(np.percentile(v, 25)), "p75": float(np.percentile(v, 75))}


def p8_sync(F, vid, out, meta, shots, mot):
    """Measure visual-narration-caption-SFX alignment. Positive lead_ms = visual happens BEFORE the word."""
    f = os.path.join(out, "sync.json")
    if os.path.exists(f):
        return json.load(open(f))
    fps, n, H = meta["fps"], len(F), F.shape[1]
    wpath = os.path.join(out, "transcript_words.json")
    words = json.load(open(wpath, encoding="utf-8")) if os.path.exists(wpath) else []
    starts = np.array([w["a"] for w in words]) if words else np.array([])
    # visual events: cuts + starts of camera moves
    vis = [a / fps for a, _ in shots["shots"][1:]] + [m["a"] / fps for m in mot["moves"]]

    def lead_to_words(times, window=0.6):
        if not len(starts):
            return []
        r = []
        for t in times:
            j = np.argmin(np.abs(starts - t))
            if abs(starts[j] - t) <= window:
                r.append((starts[j] - t) * 1000)
        return r
    # Caption band is found, not assumed: scan horizontal strips (12.5 % of height, 50 % overlap); in each, a
    # caption swap = many strongly changed pixels in the strip while the rest of the frame is calmer. Pick the strip
    # whose swaps line up best with Whisper word starts (captions are word-timed; mechanisms are not).
    # per-row share of strongly changed pixels, frame by frame (no whole-video int16 copies: OOM, LESSONS L-014)
    row_frac = np.stack([(np.abs(F[i].astype(np.int16) - F[i - 1]).max(-1) > 60).mean(axis=1) for i in range(1, n)])  # (n-1, h)
    sh, best = max(4, H // 8), None
    for y0 in range(0, H - sh + 1, sh // 2):
        bd = np.r_[0, row_frac[:, y0:y0 + sh].mean(1)]
        rd = np.r_[0, np.concatenate([row_frac[:, :y0], row_frac[:, y0 + sh:]], axis=1).mean(1)]
        raw = [i for i in range(1, n) if bd[i] > 0.006 and bd[i] > 3 * rd[i] + 0.002]
        ev = [i for k, i in enumerate(raw) if k == 0 or i - raw[k - 1] > 2]
        if len(ev) < 5:
            continue
        hits = sum(1 for i in ev if len(starts) and np.min(np.abs(starts - i / fps)) <= 0.12) if len(starts) else 0
        score = hits / len(ev) * min(1, len(ev) / max(1, len(words) * 0.3)) if len(starts) else len(ev)
        if best is None or score > best[0]:
            best = (score, y0, ev)
    if best:
        _, cy0, cap_ev = best
        bright = np.array([(F[i, cy0:cy0 + sh].min(-1) > 225).mean() for i in range(n)])
        cap_present = float((bright > 0.004).mean())
        cap_band = [round(cy0 / H, 3), round((cy0 + sh) / H, 3)]
    else:
        cap_ev, cap_present, cap_band = [], 0.0, None
    onsets, strength = _audio_onsets(vid) if meta["audio"] else ([], [])
    # >2.5 kHz transients also fire on sibilants (س ش ص): keep only onsets outside word spans as SFX
    spans = [(w["a"] - 0.03, w["b"] + 0.03) for w in words]
    clean = [t for t in onsets if not any(a <= t <= b for a, b in spans)] if words else onsets

    def nearest_offsets(a, b, window=0.25):
        b = np.array(b)
        if not len(b):
            return []
        return [float((b[np.argmin(np.abs(b - t))] - t) * 1000) for t in a if np.min(np.abs(b - t)) <= window]
    res = {
        "words": len(words),
        "visual_events": len(vis),
        "visual_lead_ms": _dist(lead_to_words(vis)),
        "captions_present_share": cap_present,
        "caption_changes": len(cap_ev),
        "caption_lead_ms": _dist(lead_to_words([i / fps for i in cap_ev], 0.4)),
        "caption_band_y": cap_band,
        "hf_onsets_all": len(onsets),
        "sfx_onsets_outside_speech": len(clean),
        "sfx_per_10s": len(clean) / meta["duration"] * 10,
        "sfx_vs_visual_ms": _dist(nearest_offsets(vis, clean)),
        "sfx_onsets_s": [round(t, 3) for t in clean][:300],
        "caption_change_frames": cap_ev[:300],
        "note": "lead_ms > 0: visual/caption appears before the word. sfx_vs_visual_ms > 0: sound after picture. SFX = HF transients outside speech (SFX under speech are not counted).",
    }
    _save(res, f)
    return res


def write_index(out, name, meta, shots, tiers, sync, audio):
    """Reading order for the visual pass: cheapest first; stop as soon as the question is answered."""
    ov = sorted(x for x in os.listdir(os.path.join(out, "sheets")) if x.startswith("overview"))
    L = [f"# {name} — analysis index", "",
         f"{meta['width']}x{meta['height']} {meta['fps']:.2f} fps {meta['duration']:.1f}s · {shots['count']} shots · "
         f"{audio.get('words', '?')} words ({audio.get('words_per_s', 0) or 0:.2f}/s)", "",
         "Measured (no frames needed): REPORT.md, motion.json, palette.json, sync.json, audio.json, transcript_words.json", "",
         "## Tier 1 — 1 fps overview (read all)"] + [f"- sheets/{x}" for x in ov] + \
        ["", f"## Tier 2 — {TIER2_FPS} fps important moments (read the ones Tier 1 raised questions about)"] + \
        [f"- {t['sheet']}  ({t['why']}, {t['frames']} frames)" for t in tiers["tier2"]] + \
        ["", "## Tier 3 — native fps object/mechanical motion (only for mechanism timing/easing)"] + \
        [f"- {t['sheet']}  ({t['why']}, {t['frames']} frames)" for t in tiers["tier3"]] + \
        ["", "## Sync (measured)", "```json", json.dumps({k: v for k, v in sync.items() if not k.endswith(("_s", "_frames"))}, indent=1), "```"]
    open(os.path.join(out, "INDEX.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
