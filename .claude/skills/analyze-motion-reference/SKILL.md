---
name: analyze-motion-reference
description: Analyse a reference motion-graphics / reel video (Pinterest, TikTok, mp4) frame by frame so its style can be copied identically in Remotion. Use when the user shares a reference video and says to make videos like it, or asks to analyse a motion graphic.
---
1. Get the file. Pinterest: `curl -A 'Mozilla/5.0 …' <pin url>` and grep `https://v1.pinimg.com/videos/iht/expMp4/[^"]+720w.mp4`. Do not commit third-party videos.
2. Run `python tools/motion-analyzer/analyze.py <video> --out <scratch>/an` (deps in `tools/motion-analyzer/README.md`). ~4–6 min for 45 s @ 60 fps.
3. Look, in this order: `curves.png`, every `sheets/` page, every `cuts/` strip, the `text/` strips of the main words. Use `report.md` for exact times.
4. Write `references/motion/<name>/STYLE.md`: format & rhythm, style tokens (colours from the palettes, font guess, sizes), numbered motion vocabulary with timings, shot timeline (voice ↔ picture), sound, and how it maps to the PayCoin video. Copy report.md, analysis.json, curves.png and the image folders as JPG next to it.
5. Tell the user in Tunisian derja what the style is, and ask before rebuilding a video with it.
