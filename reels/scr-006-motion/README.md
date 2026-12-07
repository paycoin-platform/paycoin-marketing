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
