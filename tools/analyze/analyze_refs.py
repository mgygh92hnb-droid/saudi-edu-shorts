"""Progressive frame-by-frame analysis of reference videos.

Usage:  .venv/bin/python -I tools/analyze/analyze_refs.py [references/videos] [references/analysis]

Passes (progressive: measure everything in code, show the model only the tiered sheets listed in INDEX.md;
each pass is cached, so re-running only does what is missing):
  1. META      ffprobe specs, duration, fps, resolution, audio.
  2. SHOTS     PySceneDetect (content + adaptive) -> shot list, cut rate, shot-length stats.
  3. PERFRAME  every frame at 270x480: luma mean/std/p2/p98, saturation, edge density (line-art vs soft),
               frame difference, and global camera motion from optical flow (pan dx/dy, zoom, roll) ->
               per-frame motion class: hold / creep / pan / zoom / whip / cut.
  4. PALETTE   k-means palette per shot (6 colours, hex + share), plus first/mid/last keyframes of each shot.
  5. TIER 1    1 fps overview sheets (structure + style).
  7. TIER 2/3  4 fps sheets around hook/cuts/moves/spikes/end; native-fps sheets where objects move under a still camera.
  8. SYNC      visual events vs word starts, caption changes vs words, SFX onsets vs visual events (sync.json).
  6. AUDIO     EBU R128 loudness, LRA, true peak, silences; whisper.cpp word-level transcript if a model is
               installed -> words/second, pause stats, first-word time.
Writes references/analysis/<video>/{meta.json, shots.json, perframe.npz, motion.json, palette.json,
keyframes/, sheets/, transcript.json, REPORT.md} and references/analysis/SUMMARY.md (all videos).

The qualitative pass (storytelling, objects, camera language, transitions, narration tone) is done by
Claude reading the sheets/keyframes + transcripts and is written into STYLE_BIBLE.md (see the skill).
"""
import json, os, subprocess, sys, glob, statistics as st
import numpy as np
import cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import progressive as PG
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "references", "videos")
DST = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "references", "analysis")
WHISPER = os.path.join(ROOT, "tools", "whisper", "src", "build", "bin", "whisper-cli")
MODELS = sorted(glob.glob(os.path.join(ROOT, "tools", "whisper", "models", "ggml-*.bin")), key=os.path.getsize, reverse=True)
VIDEO_EXT = (".mp4", ".mov", ".mkv", ".webm", ".avi", ".m4v")
AW, AH = 270, 480  # analysis size (vertical); landscape videos are letterboxed by aspect below



def _save(obj, path):
    """Atomic JSON write (a crash never leaves a half-written cache file)."""
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(obj, fh, ensure_ascii=False, indent=1, default=lambda o: o.item() if hasattr(o, "item") else str(o))
    os.replace(tmp, path)

def run(*a):
    return subprocess.run(a, capture_output=True, text=True)


def p1_meta(vid, out):
    f = os.path.join(out, "meta.json")
    if os.path.exists(f):
        return json.load(open(f))
    pr = json.loads(run("ffprobe", "-v", "error", "-show_entries",
                        "stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels:format=duration",
                        "-of", "json", vid).stdout)
    v = next(s for s in pr["streams"] if s["codec_type"] == "video")
    num, den = map(int, v["r_frame_rate"].split("/"))
    m = {"file": os.path.basename(vid), "width": v["width"], "height": v["height"], "fps": num / den,
         "duration": float(pr["format"]["duration"]),
         "audio": [s for s in pr["streams"] if s["codec_type"] == "audio"]}
    _save(m, f)
    return m


def p2_shots(vid, out, meta):
    f = os.path.join(out, "shots.json")
    if os.path.exists(f):
        return json.load(open(f))
    from scenedetect import open_video, SceneManager
    from scenedetect.detectors import ContentDetector, AdaptiveDetector
    res = {}
    for name, det in (("content", ContentDetector(threshold=27)), ("adaptive", AdaptiveDetector())):
        sm = SceneManager(); sm.add_detector(det)
        sm.detect_scenes(open_video(vid))
        res[name] = [[s.get_frames(), e.get_frames()] for s, e in sm.get_scene_list()]
    shots = res["adaptive"] or res["content"] or [[0, int(meta["duration"] * meta["fps"])]]
    lens = [(b - a) / meta["fps"] for a, b in shots]
    d = {"shots": shots, "alt_content_detector": res["content"], "count": len(shots),
         "cuts_per_min": (len(shots) - 1) / meta["duration"] * 60,
         "shot_len_s": {"median": st.median(lens), "min": min(lens), "max": max(lens), "mean": st.mean(lens)}}
    _save(d, f)
    return d


def read_frames(vid, meta):
    w, h = (AW, AH) if meta["height"] >= meta["width"] else (AH, AW)
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", vid, "-vf", f"scale={w}:{h}:flags=area", "-f", "rawvideo",
                          "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3)


def global_motion(prev, cur):
    """Fit flow to pan + zoom + roll about the frame centre. Returns dx, dy (px at analysis size), zoom %/f, roll deg/f."""
    flow = cv2.calcOpticalFlowFarneback(prev, cur, None, 0.5, 3, 21, 3, 5, 1.1, 0)
    h, w = prev.shape
    ys, xs = np.mgrid[0:h:6, 0:w:6]
    fx, fy = flow[ys, xs, 0].ravel(), flow[ys, xs, 1].ravel()
    x, y = (xs.ravel() - w / 2), (ys.ravel() - h / 2)
    # [fx;fy] = [1 0 x -y; 0 1 y x] [dx dy s r]
    A = np.zeros((2 * len(x), 4)); A[0::2, 0] = 1; A[1::2, 1] = 1
    A[0::2, 2] = x; A[1::2, 2] = y; A[0::2, 3] = -y; A[1::2, 3] = x
    b = np.empty(2 * len(x)); b[0::2] = fx; b[1::2] = fy
    sol, *_ = np.linalg.lstsq(A, b, rcond=None)
    resid = np.abs(A @ sol - b).mean()
    return sol[0], sol[1], sol[2] * 100, np.degrees(sol[3]), resid


def p3_perframe(vid, out, meta, shots):
    f = os.path.join(out, "perframe.npz")
    if os.path.exists(f):
        return dict(np.load(f)), json.load(open(os.path.join(out, "motion.json")))
    F = read_frames(vid, meta)
    n = len(F)
    # chunked statistics: never hold float copies of the whole video (OOM on 110 s+ videos, LESSONS L-014)
    W3 = np.array([0.2126, 0.7152, 0.0722], np.float32)
    keys = ("luma_mean", "luma_std", "p2", "p98", "sat")
    acc = {k: [] for k in keys}
    for c in range(0, n, 200):
        f32 = F[c:c + 200].astype(np.float32) / 255
        L = (f32 @ W3).reshape(len(f32), -1)
        mx, mn = f32.max(-1), f32.min(-1)
        sat = np.where(mx > 0.06, (mx - mn) / np.maximum(mx, 1e-6), 0).reshape(len(f32), -1)
        acc["luma_mean"].append(L.mean(1)); acc["luma_std"].append(L.std(1))
        acc["p2"].append(np.percentile(L, 2, 1)); acc["p98"].append(np.percentile(L, 98, 1)); acc["sat"].append(sat.mean(1))
        del f32, L, mx, mn, sat
    acc = {k: np.concatenate(v) for k, v in acc.items()}
    gray = [cv2.cvtColor(fr, cv2.COLOR_RGB2GRAY) for fr in F]
    edges = np.array([(cv2.Canny(g, 80, 160) > 0).mean() for g in gray])
    diff = np.r_[0, [np.abs(F[i].astype(np.int16) - F[i - 1]).mean() for i in range(1, n)]]
    cut_frames = {a for a, _ in shots["shots"][1:]}
    mot = np.zeros((n, 5))
    for i in range(1, n):
        if i in cut_frames:
            continue
        mot[i] = global_motion(gray[i - 1], gray[i])
    speed = np.hypot(mot[:, 0], mot[:, 1]) * (720 / F.shape[2])  # px/frame normalised to 720 wide
    zoom = mot[:, 2]
    cls = []
    for i in range(n):
        if i in cut_frames: cls.append("cut")
        elif speed[i] > 25: cls.append("whip")
        elif speed[i] > 2: cls.append("pan")
        elif abs(zoom[i]) > 0.3: cls.append("zoom")
        elif speed[i] > 0.5 or abs(zoom[i]) > 0.08: cls.append("creep")
        else: cls.append("hold")
    stats = {**acc, "edges": edges, "diff": diff, "pan_dx": mot[:, 0], "pan_dy": mot[:, 1],
             "zoom_pct": zoom, "roll_deg": mot[:, 3], "flow_resid": mot[:, 4], "speed720": speed}
    share = {c: cls.count(c) / n for c in ("hold", "creep", "pan", "zoom", "whip", "cut")}
    # moves = runs of pan/zoom/whip
    moves, s0 = [], None
    for i, c in enumerate(cls + ["hold"]):
        moving = c in ("pan", "zoom", "whip")
        if moving and s0 is None: s0 = i
        if not moving and s0 is not None:
            seg = speed[s0:i]
            moves.append({"a": s0, "b": i, "frames": i - s0, "peak_px_f": float(seg.max()),
                          "peak_at": int(np.argmax(seg)), "zoom_total_pct": float(zoom[s0:i].sum()), "class": cls[s0]})
            s0 = None
    m = {"share": share, "moves": moves, "classes": cls,
         "move_len_median_f": st.median([x["frames"] for x in moves]) if moves else 0}
    _save(m, os.path.join(out, "motion.json"))
    np.savez_compressed(f + ".tmp.npz", **stats); os.replace(f + ".tmp.npz", f)  # marker written last
    return stats, m


def p4_palette(vid, out, meta, shots):
    f = os.path.join(out, "palette.json")
    if os.path.exists(f):
        return json.load(open(f))
    kd = os.path.join(out, "keyframes"); os.makedirs(kd, exist_ok=True)
    fps, pal = meta["fps"], []
    for k, (a, b) in enumerate(shots["shots"]):
        picks = sorted({a, (a + b) // 2, max(a, b - 2)})
        imgs = []
        for fr in picks:
            p = os.path.join(kd, f"s{k:02d}_f{fr:05d}.jpg")
            run("ffmpeg", "-v", "error", "-y", "-ss", f"{fr / fps:.4f}", "-i", vid, "-frames:v", "1", "-q:v", "3", p)
            if os.path.exists(p): imgs.append(np.asarray(Image.open(p).convert("RGB").resize((90, 160))))
        if not imgs: continue
        px = np.concatenate([i.reshape(-1, 3) for i in imgs]).astype(np.float32)
        crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5)
        _, lab, cen = cv2.kmeans(px, 6, None, crit, 3, cv2.KMEANS_PP_CENTERS)
        cnt = np.bincount(lab.ravel(), minlength=6) / len(lab)
        order = np.argsort(-cnt)
        pal.append({"shot": k, "frames": [a, b], "colors": [{"hex": "#%02x%02x%02x" % tuple(int(c) for c in cen[i]),
                                                            "share": round(float(cnt[i]), 3)} for i in order]})
    _save(pal, f)
    return pal


def sheet(frames, labels, cols, cw, path):
    ch = int(cw * frames[0].shape[0] / frames[0].shape[1])
    rows = (len(frames) + cols - 1) // cols
    S = Image.new("RGB", (cw * cols, ch * rows), "black"); d = ImageDraw.Draw(S)
    for j, (fr, lb) in enumerate(zip(frames, labels)):
        x, y = (j % cols) * cw, (j // cols) * ch
        S.paste(Image.fromarray(fr).resize((cw, ch)), (x, y))
        d.rectangle([x, y, x + 8 * len(lb) + 4, y + 13], fill="black"); d.text((x + 2, y + 1), lb, fill="yellow")
    S.save(path, quality=85)


def p5_sheets(vid, out, meta):
    sd = os.path.join(out, "sheets")
    if os.path.isdir(sd) and os.listdir(sd):
        return
    os.makedirs(sd, exist_ok=True)
    F = read_frames(vid, meta)
    fps = round(meta["fps"])
    idx = list(range(0, len(F), fps))
    for k in range(0, len(idx), 30):  # overview: 1 frame per second, 30 per sheet
        part = idx[k:k + 30]
        sheet([F[i] for i in part], [f"{i / fps:.0f}s" for i in part], 10, 135, os.path.join(sd, f"overview_{k:03d}.jpg"))  # Tier 1



def p6_audio(vid, out, meta):
    f = os.path.join(out, "audio.json")
    if os.path.exists(f):
        return json.load(open(f))
    a = {}
    if not meta["audio"]:
        _save(a, f); return a
    e = run("ffmpeg", "-i", vid, "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    tail = e[e.rfind("Summary:"):]
    for key, tag in (("lufs", "I:"), ("lra", "LRA:"), ("true_peak", "Peak:")):
        for l in tail.splitlines():
            if l.strip().startswith(tag):
                a[key] = float(l.split(":")[1].split()[0]); break
    e = run("ffmpeg", "-i", vid, "-map", "0:a:0", "-af", "silencedetect=n=-40dB:d=0.25", "-f", "null", "-").stderr
    a["silences"] = [l.split("] ")[-1] for l in e.splitlines() if "silence_end" in l]
    wav = os.path.join(out, "_audio16k.wav")
    run("ffmpeg", "-v", "error", "-y", "-i", vid, "-ar", "16000", "-ac", "1", wav)
    if os.path.exists(WHISPER) and MODELS:
        base = os.path.join(out, "transcript")
        run(WHISPER, "-m", MODELS[0], "-l", "ar", "-ojf", "-ml", "1", "-sow", "-of", base, "-f", wav)
        if os.path.exists(base + ".json"):
            words = []
            for seg in json.load(open(base + ".json", encoding="utf-8")).get("transcription", []):
                t = seg["text"].strip()
                if t: words.append({"text": t, "a": seg["offsets"]["from"] / 1000, "b": seg["offsets"]["to"] / 1000})
            if words:
                span = words[-1]["b"] - words[0]["a"]
                gaps = [w2["a"] - w1["b"] for w1, w2 in zip(words, words[1:])]
                a.update({"words": len(words), "words_per_s": len(words) / max(span, 0.1), "first_word_s": words[0]["a"],
                          "pauses_over_0_3s": sum(g > 0.3 for g in gaps)})
                # full text stays local (git-ignored): never publish another creator's script
                open(base + ".txt", "w", encoding="utf-8").write(" ".join(w["text"] for w in words) + "\n")
                _save(words, base + "_words.json")
    else:
        a["transcript"] = "SKIPPED: no whisper model in tools/whisper/models (run tools/setup.sh --whisper-model)"
    os.remove(wav)
    _save(a, f)
    return a


def med(x):
    return float(np.median(x))


def main():
    vids = sorted(p for p in glob.glob(os.path.join(SRC, "*")) if p.lower().endswith(VIDEO_EXT))
    if not vids:
        sys.exit(f"No reference videos in {SRC}. Put them there (they are git-ignored) and re-run.")
    os.makedirs(DST, exist_ok=True)
    rows = []
    for v in vids:
        name = os.path.splitext(os.path.basename(v))[0]
        out = os.path.join(DST, name); os.makedirs(out, exist_ok=True)
        print(f"== {name}", flush=True)
        meta = p1_meta(v, out); print("  1 meta", flush=True)
        shots = p2_shots(v, out, meta); print(f"  2 shots: {shots['count']}", flush=True)
        stats, mot = p3_perframe(v, out, meta, shots); print("  3 per-frame + motion", flush=True)
        pal = p4_palette(v, out, meta, shots); print("  4 palette + keyframes", flush=True)
        p5_sheets(v, out, meta); print("  5 sheets", flush=True)
        au = p6_audio(v, out, meta); print("  6 audio + transcript", flush=True)
        need = not (os.path.exists(os.path.join(out, "tiers.json")) and os.path.exists(os.path.join(out, "sync.json")))
        F = read_frames(v, meta) if need else None
        tiers = PG.p7_tiers(F, out, meta, shots, stats, mot); print(f"  7 tiers: {len(tiers['tier2'])} x 4fps, {len(tiers['tier3'])} x native", flush=True)
        sync = PG.p8_sync(F, v, out, meta, shots, mot); print("  8 sync", flush=True)
        del F
        PG.write_index(out, name, meta, shots, tiers, sync, au)
        r = {"video": name, "res": f"{meta['width']}x{meta['height']}", "fps": round(meta["fps"], 2), "dur": round(meta["duration"], 1),
             "shots": shots["count"], "cuts_min": round(shots["cuts_per_min"], 1), "shot_med_s": round(shots["shot_len_s"]["median"], 2),
             "luma": round(med(stats["luma_mean"]), 3), "contrast": round(med(stats["luma_std"]), 3), "p2": round(med(stats["p2"]), 3),
             "p98": round(med(stats["p98"]), 3), "sat": round(med(stats["sat"]), 3), "edges": round(med(stats["edges"]), 4),
             "hold%": round(100 * mot["share"]["hold"]), "creep%": round(100 * mot["share"]["creep"]),
             "pan%": round(100 * mot["share"]["pan"]), "zoom%": round(100 * mot["share"]["zoom"]), "whips": sum(m["class"] == "whip" for m in mot["moves"]),
             "move_med_f": mot["move_len_median_f"], "lufs": au.get("lufs"), "lra": au.get("lra"), "wps": round(au["words_per_s"], 2) if "words_per_s" in au else None,
             "first_word_s": au.get("first_word_s"),
             "vis_lead_ms": round(sync["visual_lead_ms"]["median"]) if sync.get("visual_lead_ms") else None,
             "cap_share": round(sync["captions_present_share"], 2), "sfx_10s": round(sync["sfx_per_10s"], 1), "top_colors": " ".join(c["hex"] for c in (pal[0]["colors"][:4] if pal else []))}
        rows.append(r)
        with open(os.path.join(out, "REPORT.md"), "w", encoding="utf-8") as fh:
            fh.write(f"# {name}\n\n```json\n{json.dumps(r, ensure_ascii=False, indent=1)}\n```\n\n## Shots\n")
            for k, (a, b) in enumerate(shots["shots"]):
                p = next((x for x in pal if x["shot"] == k), None)
                fh.write(f"- {k:02d} f{a}-{b - 1} ({(b - a) / meta['fps']:.2f}s) " + (" ".join(c['hex'] for c in p['colors'][:4]) if p else "") + "\n")
            fh.write("\n## Camera moves (pan/zoom/whip runs)\n")
            for m in mot["moves"][:80]:
                fh.write(f"- f{m['a']}-{m['b']} {m['class']} {m['frames']}f peak {m['peak_px_f']:.1f}px/f @+{m['peak_at']} zoom {m['zoom_total_pct']:+.1f}%\n")
            fh.write("\n## Transcript\n\nLocal only: transcript.txt / transcript_words.json (git-ignored).\n")
    keys = list(rows[0].keys())
    with open(os.path.join(DST, "SUMMARY.md"), "w", encoding="utf-8") as fh:
        fh.write(f"# Reference measurements ({len(rows)} videos)\n\n| " + " | ".join(keys) + " |\n|" + "---|" * len(keys) + "\n")
        for r in rows:
            fh.write("| " + " | ".join(str(r[k]) for k in keys) + " |\n")
        fh.write("\n## Medians across videos\n\n")
        for k in keys[3:]:
            vals = [r[k] for r in rows if isinstance(r[k], (int, float))]
            if vals: fh.write(f"- {k}: {st.median(vals)}\n")
    print(open(os.path.join(DST, "SUMMARY.md"), encoding="utf-8").read())


if __name__ == "__main__":
    main()
