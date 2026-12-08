#!/usr/bin/env python3
"""Motion-graphics video analyzer.

Breaks a reference video down frame by frame so it can be rebuilt identically:
  - every frame: brightness, saturation, change vs previous frame, global camera
    motion (zoom / pan / rotation from optical flow), local motion box
  - hard cuts, flashes, fades, and the shots between them
  - per shot: duration, camera move, motion energy, colour palette, keyframes
  - on-screen text (OCR) as events: first/last frame, box, size, colour,
    with a frame strip of its entrance animation
  - audio: loudness envelope, onsets (SFX hits / whooshes / clicks), optional
    word-timed transcription
  - one merged timeline of every moment + contact sheets of the whole video

Usage:
  python analyze.py VIDEO --out DIR [--sheet-step 6] [--ocr-step 0.25] [--no-ocr] [--no-transcript]

Outputs in DIR: analysis.json, report.md, curves.png, sheets/, cuts/, text/, shots/
"""
import argparse, json, math, os, subprocess, sys
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

# --------------------------------------------------------------------------- utils

def sh(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, check=True).stdout

def probe(path):
    d = json.loads(sh(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', path]))
    v = next(s for s in d['streams'] if s['codec_type'] == 'video')
    num, den = map(int, v['r_frame_rate'].split('/'))
    return {
        'width': int(v['width']), 'height': int(v['height']), 'fps': num / den,
        'duration': float(d['format']['duration']),
        'has_audio': any(s['codec_type'] == 'audio' for s in d['streams']),
    }

def frames(path, w, h):
    """Yield RGB frames (h, w, 3) of the whole video, every frame."""
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         stdout=subprocess.PIPE)
    n = w * h * 3
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).reshape(h, w, 3)
    p.wait()

def font(size):
    for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()

def hexc(rgb):
    rgb = np.asarray(rgb, dtype=float).reshape(-1)
    if rgb.size != 3 or not np.all(np.isfinite(rgb)):
        return None
    return '#%02X%02X%02X' % tuple(int(x) for x in rgb)

def palette(img, k=5):
    px = img.reshape(-1, 3).astype(np.float32)
    px = px[np.random.default_rng(0).choice(len(px), min(4000, len(px)), replace=False)]
    crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0)
    _, lab, cen = cv2.kmeans(px, k, None, crit, 2, cv2.KMEANS_PP_CENTERS)
    cnt = np.bincount(lab.ravel(), minlength=k)
    order = np.argsort(-cnt)
    return [{'hex': hexc(cen[i]), 'share': round(float(cnt[i] / cnt.sum()), 3)} for i in order]

def tc(t):
    return f'{int(t // 60):02d}:{t % 60:05.2f}'

# --------------------------------------------------------------------------- pass 1: every frame

def frame_pass(path, info, aw):
    ah = int(round(aw * info['height'] / info['width'] / 2) * 2)
    fw, fh = aw // 2, ah // 2  # optical flow resolution
    ys, xs = np.mgrid[4:fh:8, 4:fw:8]
    grid = np.stack([xs.ravel(), ys.ravel()], 1).astype(np.float32)
    rows, prev_g, prev_hist, prev_small = [], None, None, None
    thumbs = []
    for i, rgb in enumerate(frames(path, aw, ah)):
        hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
        g = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
        small = cv2.resize(g, (fw, fh), interpolation=cv2.INTER_AREA)
        hist = cv2.calcHist([hsv], [0, 1, 2], None, [16, 8, 8], [0, 180, 0, 256, 0, 256])
        hist = cv2.normalize(hist, hist).ravel()
        r = {'f': i, 't': round(i / info['fps'], 4), 'luma': round(float(g.mean()) / 255, 4),
             'sat': round(float(hsv[..., 1].mean()) / 255, 4)}
        if prev_g is not None:
            r['diff'] = round(float(np.abs(g.astype(np.int16) - prev_g).mean()) / 255, 5)
            r['hist'] = round(float(cv2.compareHist(prev_hist, hist, cv2.HISTCMP_BHATTACHARYYA)), 4)
            flow = cv2.calcOpticalFlowFarneback(prev_small, small, None, 0.5, 3, 15, 3, 5, 1.2, 0)
            fv = flow[grid[:, 1].astype(int), grid[:, 0].astype(int)]
            mag = np.linalg.norm(fv, axis=1)
            r['flow'] = round(float(mag.mean()) * 2 / aw, 5)  # mean motion, fraction of width per frame
            moving = mag > 0.15
            if moving.sum() > 30:
                M, _ = cv2.estimateAffinePartial2D(grid[moving], grid[moving] + fv[moving], method=cv2.RANSAC, ransacReprojThreshold=1.0)
            else:
                M = None
            if M is not None:
                s = math.hypot(M[0, 0], M[1, 0])
                # express translation relative to frame centre
                cx, cy = fw / 2, fh / 2
                c2 = M[:, :2] @ np.array([cx, cy]) + M[:, 2]
                r['zoom'] = round(s - 1, 5)          # >0 zoom in (content grows), per frame
                r['rot'] = round(math.degrees(math.atan2(M[1, 0], M[0, 0])), 4)
                r['pan_x'] = round(float(c2[0] - cx) / fw, 5)
                r['pan_y'] = round(float(c2[1] - cy) / fh, 5)
                pred = grid @ M[:, :2].T + M[:, 2] - grid
                res = np.linalg.norm(fv - pred, axis=1)
            else:
                r['zoom'] = r['rot'] = r['pan_x'] = r['pan_y'] = 0.0
                res = mag
            loc = res > max(0.4, np.percentile(res, 90) * 0.5)
            r['local'] = round(float(res.mean()) * 2 / aw, 5)
            if loc.sum() > 6:
                p = grid[loc]
                r['box'] = [round(float(p[:, 0].min()) / fw, 3), round(float(p[:, 1].min()) / fh, 3),
                            round(float(p[:, 0].max()) / fw, 3), round(float(p[:, 1].max()) / fh, 3)]
        rows.append(r)
        prev_g, prev_hist, prev_small = g.astype(np.int16), hist, small
        thumbs.append(cv2.resize(rgb, (aw // 2, ah // 2), interpolation=cv2.INTER_AREA))
    return rows, thumbs, (aw, ah)

# --------------------------------------------------------------------------- cuts, flashes, fades, shots

def detect_events(rows, fps):
    h = np.array([r.get('hist', 0) for r in rows])
    d = np.array([r.get('diff', 0) for r in rows])
    lu = np.array([r['luma'] for r in rows])
    med = np.median(h); mad = np.median(np.abs(h - med)) + 1e-6
    cuts = []
    for i in range(1, len(rows)):
        local = np.median(h[max(1, i - 8):i + 9])
        if h[i] > max(0.28, med + 12 * mad) and h[i] > 2.2 * local and d[i] > 0.03:
            if cuts and i - cuts[-1]['f'] < 3:
                if h[i] > cuts[-1]['strength']:
                    cuts[-1] = {'f': i, 't': rows[i]['t'], 'strength': round(float(h[i]), 3)}
                continue
            cuts.append({'f': i, 't': rows[i]['t'], 'strength': round(float(h[i]), 3)})
    flashes = []
    for i in range(2, len(rows) - 2):
        base = (lu[max(0, i - 6):i - 1].mean() + lu[i + 2:i + 7].mean()) / 2 if i + 7 < len(lu) else lu[i]
        if lu[i] - base > 0.18 and lu[i] >= lu[i - 1] and lu[i] >= lu[i + 1]:
            if not flashes or i - flashes[-1]['f'] > 4:
                flashes.append({'f': i, 't': rows[i]['t'], 'peak_luma': round(float(lu[i]), 3)})
    fades = []
    w = int(fps * 0.25)
    for i in range(w, len(rows)):
        a, b = lu[i - w], lu[i]
        if abs(b - a) > 0.25 and np.all(np.abs(np.diff(lu[i - w:i + 1])) < 0.06):
            kind = 'to_black' if b < 0.08 else 'to_white' if b > 0.9 else ('brighten' if b > a else 'darken')
            if not fades or i - fades[-1]['f_end'] > w:
                fades.append({'f_start': i - w, 'f_end': i, 't_start': rows[i - w]['t'], 't_end': rows[i]['t'], 'kind': kind})
    return cuts, flashes, fades

def describe_camera(seg):
    z = sum(r.get('zoom', 0) for r in seg)
    px = sum(r.get('pan_x', 0) for r in seg)
    py = sum(r.get('pan_y', 0) for r in seg)
    rot = sum(r.get('rot', 0) for r in seg)
    parts = []
    if abs(z) > 0.02: parts.append(f"zoom {'in' if z > 0 else 'out'} {abs(z) * 100:.0f}%")
    if abs(px) > 0.03: parts.append(f"pan {'right' if px > 0 else 'left'} {abs(px) * 100:.0f}% W (content moves)")
    if abs(py) > 0.03: parts.append(f"pan {'down' if py > 0 else 'up'} {abs(py) * 100:.0f}% H (content moves)")
    if abs(rot) > 2: parts.append(f"rotate {rot:+.0f} deg")
    return {'zoom_total': round(z, 4), 'pan_x_total': round(px, 4), 'pan_y_total': round(py, 4), 'rot_total': round(rot, 2),
            'summary': ', '.join(parts) or 'static'}

def motion_phases(seg, fps):
    """Split a shot into moments where things move vs hold, with easing guess."""
    e = np.array([r.get('flow', 0) + r.get('diff', 0) for r in seg])
    if len(e) < 3:
        return []
    k = max(1, int(fps * 0.05))
    e = np.convolve(e, np.ones(k) / k, mode='same')
    thr = max(0.0015, np.percentile(e, 60) * 0.6)
    on = e > thr
    out, i = [], 0
    while i < len(on):
        j = i
        while j < len(on) and on[j] == on[i]:
            j += 1
        dur = (j - i) / fps
        if on[i] and dur >= 0.08:
            curve = e[i:j]
            pk = int(np.argmax(curve))
            pos = pk / max(1, len(curve) - 1)
            ease = 'ease-out (fast start, slow settle)' if pos < 0.3 else 'ease-in (slow start, fast end)' if pos > 0.7 else 'ease-in-out'
            out.append({'t_start': seg[i]['t'], 't_end': seg[j - 1]['t'], 'dur': round(dur, 3), 'peak_t': seg[i + pk]['t'],
                        'energy': round(float(curve.mean()), 4), 'easing': ease})
        elif not on[i] and dur >= 0.25:
            out.append({'t_start': seg[i]['t'], 't_end': seg[j - 1]['t'], 'dur': round(dur, 3), 'hold': True})
        i = j
    return out

# --------------------------------------------------------------------------- OCR

def ocr_pass(path, info, step_s, outdir):
    try:
        from rapidocr_onnxruntime import RapidOCR
    except ImportError:
        print('  rapidocr not installed: OCR skipped', file=sys.stderr)
        return []
    eng = RapidOCR()
    W, H = info['width'], info['height']
    step = max(1, int(round(step_s * info['fps'])))
    samples = []
    for i, rgb in enumerate(frames(path, W, H)):
        if i % step:
            continue
        res, _ = eng(rgb)
        items = []
        for box, text, conf in res or []:
            if float(conf) < 0.6 or not text.strip():
                continue
            b = np.array(box)
            x0, y0, x1, y1 = b[:, 0].min(), b[:, 1].min(), b[:, 0].max(), b[:, 1].max()
            crop = rgb[int(y0):int(y1), int(x0):int(x1)].reshape(-1, 3)
            if len(crop):
                lum = crop.mean(1)
                ink = crop[lum <= np.percentile(lum, 25)] if np.median(lum) > 128 else crop[lum >= np.percentile(lum, 75)]
                bg = crop[lum >= np.percentile(lum, 50)] if np.median(lum) > 128 else crop[lum <= np.percentile(lum, 50)]
            items.append({'text': text.strip(), 'box': [round(x0 / W, 3), round(y0 / H, 3), round(x1 / W, 3), round(y1 / H, 3)],
                          'height_px': int(y1 - y0), 'color': hexc(np.median(ink, 0)) if len(crop) else None,
                          'bg': hexc(np.median(bg, 0)) if len(crop) else None})
        samples.append({'f': i, 't': round(i / info['fps'], 3), 'items': items})
    return samples


def _similar(a, b):
    a, b = a.lower().replace(' ', ''), b.lower().replace(' ', '')
    if min(len(a), len(b)) < 2:
        return a == b
    return a.startswith(b) or b.startswith(a) or a in b or b in a


def merge_text(samples, gap=2):
    """Group OCR sightings into text events. A word typed letter by letter (Free -> Freela -> Freelancer)
    or a line that grows word by word stays one event; it may move (camera pan) and may miss `gap` samples."""
    events, open_ = [], []
    for si, s in enumerate(samples):
        used = set()
        for it in s['items']:
            cy = (it['box'][1] + it['box'][3]) / 2
            best = None
            for k, e in enumerate(open_):
                if k in used:
                    continue
                ecy = (e['boxes'][-1][1] + e['boxes'][-1][3]) / 2
                if abs(ecy - cy) < 0.06 and _similar(e['text_last'], it['text']):
                    best = k
                    break
            if best is None:
                open_.append({**it, 'text_first': it['text'], 'text_last': it['text'], 'f_first': s['f'], 't_first': s['t'],
                              'f_last': s['f'], 't_last': s['t'], 'boxes': [it['box']], 'seen': si, 'variants': [it['text']]})
                used.add(len(open_) - 1)
            else:
                e = open_[best]
                used.add(best)
                e.update(f_last=s['f'], t_last=s['t'], seen=si, text_last=it['text'])
                e['boxes'].append(it['box'])
                if it['text'] not in e['variants']:
                    e['variants'].append(it['text'])
                if len(it['text']) >= len(e['text']):
                    e.update({k: it[k] for k in ('text', 'height_px', 'color', 'bg')})
        keep = []
        for e in open_:
            (keep if si - e['seen'] <= gap else events).append(e)
        open_ = keep
    events += open_
    out = []
    for e in events:
        b = np.array(e.pop('boxes'), float)
        e.pop('seen'); e.pop('text_last')
        if len(b) < 2 and len(e['text']) < 3:
            continue  # one-sample noise
        e['box'] = [round(float(x), 3) for x in b[0]]
        e['box_end'] = [round(float(x), 3) for x in b[-1]]
        e['moved'] = bool(np.abs(b[-1] - b[0]).max() > 0.03)
        e['typed'] = len(e['variants']) > 2 and e['text_first'] != e['text']
        e['variants'] = e['variants'][:12]
        out.append(e)
    out.sort(key=lambda e: e['t_first'])
    return out

# --------------------------------------------------------------------------- audio

def audio_pass(path, outdir, transcript):
    wav = os.path.join(outdir, 'audio.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', '22050', wav], check=True)
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-f', 'f32le', '-ac', '1', '-ar', '22050', '-'],
                                     capture_output=True, check=True).stdout, np.float32)
    sr, hop, n = 22050, 220, 1024
    frames_ = np.lib.stride_tricks.sliding_window_view(np.pad(a, (n // 2, n // 2)), n)[::hop]
    win = np.hanning(n)
    spec = np.abs(np.fft.rfft(frames_ * win, axis=1))
    rms = np.sqrt((frames_ ** 2).mean(1))
    db = 20 * np.log10(rms + 1e-7)
    flux = np.maximum(0, np.diff(np.log1p(spec), axis=0)).sum(1)
    flux = np.concatenate([[0], flux])
    freqs = np.fft.rfftfreq(n, 1 / sr)
    cent = (spec * freqs).sum(1) / (spec.sum(1) + 1e-9)
    thr = np.median(flux) + 2.5 * np.std(flux)
    onsets = []
    for i in range(2, len(flux) - 2):
        if flux[i] > thr and flux[i] == flux[i - 3:i + 4].max():
            c = float(cent[i:i + 5].mean())
            # crude type from spectrum + decay
            seg = db[i:i + 30]
            decay = float(seg[0] - seg[-1]) if len(seg) > 1 else 0
            kind = 'low hit / boom' if c < 900 else 'click / tick / pop' if c > 3500 and decay > 12 else 'whoosh / sweep' if decay < 6 else 'hit / pop'
            onsets.append({'t': round(i * hop / sr, 3), 'strength': round(float(flux[i] / thr), 2), 'centroid_hz': int(c), 'type_guess': kind})
    env = [{'t': round(i * hop / sr, 2), 'db': round(float(db[i]), 1)} for i in range(0, len(db), 5)]
    lufs = None
    try:
        out = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
        lufs = float(out.rsplit('I:', 1)[1].split('LUFS')[0])
    except Exception:
        pass
    words = []
    if transcript:
        try:
            from faster_whisper import WhisperModel
            m = WhisperModel('medium', device='cpu', compute_type='int8')
            a16 = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'],
                                               capture_output=True, check=True).stdout, np.float32)
            segs, inf = m.transcribe(a16, word_timestamps=True, vad_filter=True)
            for s in segs:
                for w in s.words:
                    words.append({'w': w.word.strip(), 't': round(w.start, 2), 'end': round(w.end, 2)})
        except Exception as e:
            print('  transcription skipped:', e, file=sys.stderr)
    return {'onsets': onsets, 'envelope': env, 'lufs': lufs, 'words': words}, db, hop / sr

# --------------------------------------------------------------------------- images

def label(img, txt, size=13):
    im = Image.fromarray(img)
    d = ImageDraw.Draw(im)
    f = font(size)
    d.rectangle([0, 0, d.textlength(txt, font=f) + 8, size + 6], fill=(0, 0, 0))
    d.text((4, 2), txt, fill=(255, 255, 0), font=f)
    return np.array(im)

def grid_img(tiles, cols):
    th, tw = tiles[0].shape[:2]
    rows = (len(tiles) + cols - 1) // cols
    out = np.full((rows * (th + 4), cols * (tw + 4), 3), 30, np.uint8)
    for k, t in enumerate(tiles):
        r, c = divmod(k, cols)
        out[r * (th + 4):r * (th + 4) + th, c * (tw + 4):c * (tw + 4) + tw] = t
    return out

def make_sheets(thumbs, fps, step, outdir, per=40, cols=10):
    os.makedirs(os.path.join(outdir, 'sheets'), exist_ok=True)
    idx = list(range(0, len(thumbs), step))
    paths = []
    for p in range(0, len(idx), per):
        part = idx[p:p + per]
        tiles = [label(thumbs[i], f'{i} {i / fps:.2f}s') for i in part]
        fn = os.path.join(outdir, 'sheets', f'sheet_{p // per + 1:02d}_{part[0] / fps:05.2f}-{part[-1] / fps:05.2f}s.png')
        Image.fromarray(grid_img(tiles, cols)).save(fn)
        paths.append(fn)
    return paths

def strip(thumbs, fps, f0, f1, step, fn, cols=12):
    f0, f1 = max(0, f0), min(len(thumbs) - 1, f1)
    tiles = [label(thumbs[i], f'{i} {i / fps:.2f}s') for i in range(f0, f1 + 1, step)]
    if tiles:
        Image.fromarray(grid_img(tiles, min(cols, len(tiles)))).save(fn)
    return fn

def curves_png(rows, cuts, flashes, db, dt_audio, onsets, fn, dur):
    W, Hs = 2400, 160
    names = [('diff', 'frame change'), ('flow', 'motion (flow)'), ('zoom', 'zoom rate'), ('pan_x', 'pan x'), ('pan_y', 'pan y'), ('luma', 'brightness')]
    im = Image.new('RGB', (W, Hs * (len(names) + 1) + 30), (18, 18, 20))
    d = ImageDraw.Draw(im)
    f = font(16)
    X = lambda t: int(60 + (W - 80) * t / dur)
    for k, (key, nm) in enumerate(names):
        y0 = 20 + k * Hs
        v = np.array([r.get(key, 0) for r in rows], float)
        lo, hi = (v.min(), v.max()) if key in ('luma',) else (-np.abs(v).max(), np.abs(v).max()) if key in ('zoom', 'pan_x', 'pan_y') else (0, v.max())
        if hi - lo < 1e-9: hi = lo + 1
        pts = [(X(r['t']), y0 + Hs - 20 - (Hs - 40) * (val - lo) / (hi - lo)) for r, val in zip(rows, v)]
        d.line(pts, fill=(120, 200, 255), width=2)
        d.text((62, y0), nm, fill=(255, 255, 255), font=f)
    y0 = 20 + len(names) * Hs
    pts = [(X(i * dt_audio), y0 + Hs - 20 - (Hs - 40) * (max(-60, x) + 60) / 60) for i, x in enumerate(db)]
    d.line(pts, fill=(255, 170, 60), width=1)
    d.text((62, y0), 'audio dB (dots = onsets)', fill=(255, 255, 255), font=f)
    for o in onsets:
        d.ellipse([X(o['t']) - 4, y0 + 8, X(o['t']) + 4, y0 + 16], fill=(255, 80, 80))
    for c in cuts:
        d.line([(X(c['t']), 0), (X(c['t']), im.height)], fill=(255, 60, 60), width=1)
    for fl in flashes:
        d.line([(X(fl['t']), 0), (X(fl['t']), im.height)], fill=(255, 255, 255), width=1)
    for s in range(int(dur) + 1):
        d.text((X(s) - 6, im.height - 20), str(s), fill=(150, 150, 150), font=font(12))
    im.save(fn)

# --------------------------------------------------------------------------- main

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--out', required=True)
    ap.add_argument('--width', type=int, default=360, help='analysis width')
    ap.add_argument('--sheet-step', type=int, default=0, help='frames between contact-sheet tiles (default: fps/10)')
    ap.add_argument('--ocr-step', type=float, default=0.25)
    ap.add_argument('--no-ocr', action='store_true')
    ap.add_argument('--no-transcript', action='store_true')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    info = probe(a.video)
    fps = info['fps']
    print(f"[1/6] {info['width']}x{info['height']} {fps:.2f}fps {info['duration']:.2f}s: per-frame pass")
    cache = os.path.join(a.out, 'frames_cache.npz')
    if os.path.exists(cache):
        z = np.load(cache, allow_pickle=True)
        rows, thumbs = list(z['rows']), list(z['thumbs'])
        print('  (reused frames_cache.npz)')
    else:
        rows, thumbs, _ = frame_pass(a.video, info, a.width)
        np.savez_compressed(cache, rows=np.array(rows, dtype=object), thumbs=np.stack(thumbs))
    info['frames'] = len(rows)

    print('[2/6] cuts, flashes, fades, shots')
    cuts, flashes, fades = detect_events(rows, fps)
    bounds = [0] + [c['f'] for c in cuts] + [len(rows)]
    shots = []
    os.makedirs(os.path.join(a.out, 'shots'), exist_ok=True)
    full = None
    for k in range(len(bounds) - 1):
        f0, f1 = bounds[k], bounds[k + 1] - 1
        seg = rows[f0 + 1:f1 + 1] if f0 + 1 <= f1 else rows[f0:f1 + 1]
        mid = (f0 + f1) // 2
        kf = []
        for tag, fi in (('start', f0), ('mid', mid), ('end', f1)):
            fn = os.path.join(a.out, 'shots', f'shot{k + 1:02d}_{tag}_f{fi}.png')
            Image.fromarray(thumbs[fi]).resize((thumbs[fi].shape[1] * 2, thumbs[fi].shape[0] * 2)).save(fn)
            kf.append(os.path.relpath(fn, a.out))
        shots.append({'shot': k + 1, 'f_start': f0, 'f_end': f1, 't_start': rows[f0]['t'], 't_end': rows[f1]['t'],
                      'dur': round((f1 - f0 + 1) / fps, 3), 'camera': describe_camera(seg),
                      'motion_energy': round(float(np.mean([r.get('flow', 0) for r in seg] or [0])), 5),
                      'phases': motion_phases(seg, fps), 'palette': palette(thumbs[mid]), 'keyframes': kf,
                      'mean_luma': round(float(np.mean([r['luma'] for r in seg])), 3)})

    print('[3/6] contact sheets + cut strips')
    step = a.sheet_step or max(1, int(round(fps / 10)))
    sheets = make_sheets(thumbs, fps, step, a.out)
    os.makedirs(os.path.join(a.out, 'cuts'), exist_ok=True)
    for c in cuts:
        c['strip'] = os.path.relpath(strip(thumbs, fps, c['f'] - 6, c['f'] + 11, 1, os.path.join(a.out, 'cuts', f"cut_f{c['f']}_{c['t']:.2f}s.png")), a.out)

    text = []
    if not a.no_ocr:
        print('[4/6] on-screen text (OCR)')
        cache = os.path.join(a.out, 'ocr_samples.json')
        if os.path.exists(cache):
            samples = json.load(open(cache))
        else:
            samples = ocr_pass(a.video, info, a.ocr_step, a.out)
            json.dump(samples, open(cache, 'w'), ensure_ascii=False)
        text = merge_text(samples)
        for e in text:  # big kinetic text vs small UI text inside screenshots / cards
            e['role'] = 'headline' if e['height_px'] >= 0.045 * info['height'] else 'ui'
        import shutil; shutil.rmtree(os.path.join(a.out, 'text'), ignore_errors=True)
        os.makedirs(os.path.join(a.out, 'text'), exist_ok=True)
        ocr_step_f = int(round(a.ocr_step * fps))
        for n, e in enumerate(text):
            if e['role'] != 'headline':
                continue
            # entrance strip: from one OCR step before first sighting, every 2nd frame
            fn = os.path.join(a.out, 'text', f"text{n + 1:03d}_{e['t_first']:.2f}s.png")
            e['entrance_strip'] = os.path.relpath(strip(thumbs, fps, e['f_first'] - ocr_step_f - 4, e['f_first'] + int(fps * 0.35), 2, fn), a.out)
    print('[5/6] audio')
    audio, db, dta = (audio_pass(a.video, a.out, not a.no_transcript) if info['has_audio'] else ({'onsets': [], 'envelope': [], 'words': []}, np.zeros(1), 1))
    curves_png(rows, cuts, flashes, db, dta, audio['onsets'], os.path.join(a.out, 'curves.png'), info['duration'])

    print('[6/6] timeline + report')
    tl = []
    for c in cuts: tl.append((c['t'], 'CUT', f"hard cut (strength {c['strength']})"))
    for fl in flashes: tl.append((fl['t'], 'FLASH', f"flash, peak brightness {fl['peak_luma']}"))
    for fd in fades: tl.append((fd['t_start'], 'FADE', f"{fd['kind']} until {fd['t_end']:.2f}s"))
    for s in shots:
        for p in s['phases']:
            if not p.get('hold'):
                tl.append((p['t_start'], 'MOVE', f"shot {s['shot']}: motion {p['dur']:.2f}s, peak {p['peak_t']:.2f}s, {p['easing']}"))
    for e in [e for e in text if e.get('role') == 'headline']: tl.append((e['t_first'], 'TEXT', f"\"{e['text']}\" in until {e['t_last']:.2f}s, h {e['height_px']}px, {e['color']} on {e['bg']}, box {e['box']}{' typed: ' + ' > '.join(e['variants'][:5]) if e['typed'] else ''}{' (moves to ' + str(e['box_end']) + ')' if e['moved'] else ''}"))
    for o in audio['onsets']:
        if o['strength'] >= 1.5: tl.append((o['t'], 'SFX', f"{o['type_guess']} (x{o['strength']}, {o['centroid_hz']} Hz)"))
    for w in audio['words']: tl.append((w['t'], 'WORD', w['w']))
    tl.sort(key=lambda x: (x[0], x[1]))

    result = {'video': os.path.abspath(a.video), 'info': info, 'cuts': cuts, 'flashes': flashes, 'fades': fades, 'shots': shots,
              'text': text, 'audio': {k: v for k, v in audio.items()}, 'timeline': [{'t': t, 'kind': k, 'what': w} for t, k, w in tl],
              'frames': rows, 'sheets': [os.path.relpath(p, a.out) for p in sheets]}
    json.dump(result, open(os.path.join(a.out, 'analysis.json'), 'w'), ensure_ascii=False, indent=1)

    L = [f"# Motion analysis: {os.path.basename(a.video)}", '',
         f"- {info['width']}x{info['height']}, {fps:.2f} fps, {info['duration']:.2f} s, {len(rows)} frames",
         f"- {len(shots)} shots, {len(cuts)} hard cuts, {len(flashes)} flashes, {len(fades)} fades, {len(text)} text events, {len(audio['onsets'])} audio onsets",
         f"- average shot {np.mean([s['dur'] for s in shots]):.2f} s; loudness {audio.get('lufs')} LUFS", '',
         '## Shots', '', '| # | time | dur | camera | motion | palette | keyframes |', '|---|---|---|---|---|---|---|']
    for s in shots:
        L.append(f"| {s['shot']} | {tc(s['t_start'])}–{tc(s['t_end'])} | {s['dur']:.2f}s | {s['camera']['summary']} | {s['motion_energy']:.4f} | "
                 + ' '.join(p['hex'] for p in s['palette'][:4]) + ' | ' + ' '.join(f"[{k.split('_')[1]}]({k})" for k in s['keyframes']) + ' |')
    L += ['', '## Motion phases per shot', '']
    for s in shots:
        L.append(f"**Shot {s['shot']}** ({tc(s['t_start'])}–{tc(s['t_end'])}): " + '; '.join(
            (f"hold {p['t_start']:.2f}–{p['t_end']:.2f}s" if p.get('hold') else f"move {p['t_start']:.2f}–{p['t_end']:.2f}s ({p['easing']})") for p in s['phases']))
    heads = [e for e in text if e.get('role') == 'headline']
    L += ['', f"## On-screen headline text ({len(heads)} events; {len(text) - len(heads)} small UI texts only in analysis.json)", '', '| in | out | text | height | colour | box (x0 y0 x1 y1) | entrance |', '|---|---|---|---|---|---|---|']
    for e in heads:
        L.append(f"| {e['t_first']:.2f} | {e['t_last']:.2f} | {e['text']}{' (typed)' if e['typed'] else ''}{' (moves)' if e['moved'] else ''} | {e['height_px']}px | {e['color']} on {e['bg']} | {e['box']} | [strip]({e['entrance_strip']}) |")
    L += ['', '## Full timeline (every moment)', '', '| t | kind | what |', '|---|---|---|']
    L += [f"| {t:.2f} | {k} | {w} |" for t, k, w in tl]
    L += ['', '## Files', '', '- `curves.png`: frame change, motion, zoom, pan, brightness, audio, with cuts (red) and flashes (white)',
          '- `sheets/`: every ' + str(step) + 'th frame of the whole video, labelled frame + time', '- `cuts/`: every frame around each cut',
          '- `text/`: entrance animation of each text', '- `shots/`: start / mid / end frame of each shot', '- `analysis.json`: all data, including every frame']
    open(os.path.join(a.out, 'report.md'), 'w').write('\n'.join(L))
    print('done:', os.path.join(a.out, 'report.md'))

if __name__ == '__main__':
    main()
