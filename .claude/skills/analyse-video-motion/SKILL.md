---
name: analyse-video-motion
description: Analyse video motion — break a reference motion-graphics video / reel (Pinterest, TikTok, Instagram, mp4) down frame by frame and moment by moment (cuts, camera moves, easing, text animations, colours, fonts, SFX, voice timing) so its style can be rebuilt identically in Remotion. Use when the user shares a reference video and says "a3mel kifou", "nekhdmou kifhom", "7alel el video", "analyse video motion", or asks to copy a motion style.
---

# Analyse video motion

Answer in the user's register: Tunisian derja in Latin script mixed with French, short and concrete.

## 1. Get the video
- Local file or upload: copy it to the scratchpad.
- **Pinterest:** fetch the pin page with a browser User-Agent and take the mp4 from the HTML:
  ```bash
  curl -sL -A 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36' "<pin url>" -o pin.html
  grep -oE 'https://v1\.pinimg\.com/videos/iht/expMp4/[^"\\]+_720w\.mp4' pin.html | head -1   # then curl -o ref.mp4
  ```
  The `.m3u8` next to it lists the other sizes. The pin title is in `"title":"…"`.
- Never commit a third-party video to the repo; link it in STYLE.md instead.

## 2. Run the analyzer
```bash
pip install -q opencv-python-headless rapidocr-onnxruntime faster-whisper numpy pillow
python .claude/skills/analyse-video-motion/scripts/analyze.py ref.mp4 --out <scratchpad>/an
```
- ~4–6 min for 45 s at 60 fps on 4 CPUs. Re-runs reuse `frames_cache.npz` and `ocr_samples.json` (delete them to recompute), so only the cheap steps run again.
- `--sheet-step 1` gives contact sheets of **every** frame (default: every fps/10 frame). `--no-transcript` skips Whisper (the words then disappear from the timeline).
- Outputs: `report.md`, `analysis.json` (per-frame data of every frame), `curves.png`, `sheets/`, `cuts/`, `text/`, `shots/`. Details in `README.md` next to this file.

## 3. Look at it (in this order)
1. `curves.png`: where the cuts (red), flashes (white), motion bursts, zooms, pans and brightness changes are, against the audio.
2. Every page of `sheets/` (each tile labelled frame + time): the story, the scenes, the recurring elements.
3. Every strip in `cuts/` (every frame −6…+11 around a cut): how transitions are built (whip-pan blur, flash, match cut…).
4. The `text/` strips of the main words (every 2nd frame): how words enter (rise from a mask, type-on, blur, stagger) and how long it takes.
5. `report.md` for exact numbers: shot table with palettes, motion phases with easing, headline text events (size px, colour, box, typed / moving), full timeline (CUT, FLASH, FADE, MOVE, TEXT, SFX, WORD).

Reading the numbers:
- `zoom`/`pan`/`rot` are per frame from optical flow; shot totals mean "the content moved", not always a real camera move. Confirm on the sheets.
- Easing: `ease-out` = fast start, slow settle (peak in the first 30 % of the move).
- Text `role: headline` = big kinetic text (≥ 4.5 % of frame height); `ui` = small text inside screenshots, OCR on it is noisy, ignore it.
- SFX onsets are mixed with music onsets; only the strong ones (strength ≥ 1.5) go in the timeline.
- Text appears ≈ when its word is spoken; Whisper word times can be 0.3–0.8 s early, so trust the frames for timing.

## 4. Write the breakdown
Create `references/motion/<name>/` and copy `report.md`, `analysis.json`, `curves.png` and the image folders as JPG (quality 82; rewrite `.png` links to `.jpg`). Write `STYLE.md` with:
1. Format and rhythm (duration, fps, number of cuts, average shot, light/dark alternation, how often something moves).
2. Style tokens: bg colours, accent, text colours, glow, font guess, text sizes, UI card look.
3. Numbered motion vocabulary: each recurring effect with its frame-measured timing and the strip that shows it.
4. Shot timeline: time · voice · picture.
5. Sound.
6. How it maps to the PayCoin video in progress (proposal only).
Example: `references/motion/finqube-pin-1132373900083525385/STYLE.md`.

## 5. Report and ask
Tell the user in derja what the style is (5–8 bullets), what the tool could not read well, send `STYLE.md` + `curves.png` + one cut strip with SendUserFile, and ask before rebuilding a video with the style (colours: keep reference or PayCoin orange `#FF5E00`; music).

## Pitfalls
- `faster_whisper` with the installed PyAV can fail on `metadata_errors`; the script feeds it numpy audio decoded by ffmpeg, keep it that way.
- Remotion's Chrome can't load Google Fonts through the proxy (cert error): download woff2 files locally (see `reels/scr-006-motion/src/theme.ts`).
