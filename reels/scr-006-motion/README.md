# SCR-006 motion graphics (Remotion)

9:16 motion graphic built on the voice `SCR-006` (silences removed: 45.9 s → 42.95 s, denoised, −14 LUFS).

- `final/`: rendered videos (with / without music).
- `src/Scenes.tsx`: 5 scenes; all timings in the `T` object (seconds of the cut voice).
- `src/transcript.ts`: captions (derja in Arabic script, French in Latin).
- `src/Sound.tsx`: SFX cue list (Mixkit free licence), music "Deep Urban" (Mixkit) at 0.09.
- App footage: `guide-videos/v2-reels-9x16/GV-PRD-01` (mock data).

```bash
npm install
npx remotion studio
npx remotion render Reel out/reel.mp4 --codec=h264 --crf=18
npx remotion render Reel out/reel_nomusic.mp4 --codec=h264 --crf=18 --props='{"music":false}'
```

## V2 (composition `ReelV2`, `src/v2/`)
Same voice, rebuilt in the style analysed in `references/motion/finqube-pin-1132373900083525385/STYLE.md`: kinetic words (no caption box), whip-pan cuts alternating dark (app login theme: charcoal + orange glow) and light (warm white + orange/gold blobs), highlight box with typed word swap, gold doodle, chaos pile → scribble → PayCoin logo spin, team orbit, feature carousel with real app clips (`public/app/*.mp4` cut from `guide-videos/v2-reels-9x16`), 3D scatter, dashboard chips, status ticker + cursor + check ring, end card.

```bash
npx remotion render ReelV2 out/reel_v2.mp4 --codec=h264 --crf=18
```
