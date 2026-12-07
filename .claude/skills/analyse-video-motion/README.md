# analyse-video-motion: script reference

Breaks a reference motion-graphics video down frame by frame so it can be rebuilt identically in Remotion.

```bash
pip install opencv-python-headless rapidocr-onnxruntime faster-whisper numpy pillow
python .claude/skills/analyse-video-motion/scripts/analyze.py ref.mp4 --out work/ref-analysis
```

Options: `--sheet-step N` (frames between contact-sheet tiles; default fps/10, use 1 for every frame), `--ocr-step 0.25` (seconds between OCR samples), `--no-ocr`, `--no-transcript`, `--width 360` (analysis width).
Re-runs reuse `frames_cache.npz` and `ocr_samples.json` in the output folder (delete them to recompute).

| output | what |
|---|---|
| `report.md` | shots (time, camera move, palette, keyframes), motion phases with easing, headline text events (in/out, size, colour, box, typed/moving), full timeline of every moment (cuts, flashes, fades, moves, text, SFX onsets, words) |
| `analysis.json` | everything, including the per-frame data of **every frame** (brightness, saturation, change, optical-flow zoom/pan/rotation, local motion box) and all OCR text |
| `curves.png` | per-frame curves: change, motion, zoom, pan x/y, brightness, audio dB + onsets, with cuts (red) and flashes (white) |
| `sheets/` | contact sheets of the whole video, each tile labelled frame + time |
| `cuts/` | every frame from −6 to +11 around each cut (transition anatomy) |
| `text/` | every 2nd frame around each headline's entrance (text animation anatomy) |
| `shots/` | start / mid / end frame of each shot |

Downloading a Pinterest video: fetch the pin page with a browser User-Agent and take the `v1.pinimg.com/videos/iht/expMp4/...720w.mp4` URL from the HTML.

How to use the result: read `curves.png` and the sheets first, then the cut and text strips for exact timings, and write a `STYLE.md` (tokens, motion vocabulary, shot timeline) next to the report. Example: `references/motion/finqube-pin-1132373900083525385/`.
