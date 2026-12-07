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

## V3 — MOTION_REF_1 / REF-333 (7 motion moments)

Built from the motion style guide (PDF + MD, Finqube pin 1132373900083525385): one component per move in `src/v3/kit3.tsx`, scenes in `src/v3/Scenes3.tsx`, SFX in `src/v3/Main3.tsx`.

| Time (s) | Moment | Content |
|---|---|---|
| 0–3.86 | MOT-001 word pop + highlight boxes (spring d14, box 6 frames) | hook, équipe / dépôt struck |
| 3.86–8.3 | MOT-002 big words + falling notifs/icons, push-in | agent confirmation, salaire |
| 8.3–12.3 | MOT-003 hourglass, icons fall into a pile | orders na9sou, charge, coins leave |
| 12.3–15.4 | MOT-004 wordmark + dashboard scale 0.8→1 (d15) | Service PayCoin, orders screen |
| 15.4–20.4 | MOT-005 network, dashed orbits, nodes (d12, staggered) | team: confirmation, stockage, packaging, suivi |
| 20.4–23.05 | floating 3D app cards | en même temps |
| 23.05–26.55 | MOT-004 dashboard punch-in | dashboard, على عينيك |
| 26.55–29.93 | MOT-002 re-hook | agent salary even with 0 sales |
| 29.93–34.55 | MOT-006 white card, badge pulse 1+sin(f/5)·0.05, dots | commission → Livré / Payé |
| 34.55–37.75 | MOT-002 on dark | abonnement mensuel, dépôt / stockage |
| 37.75–end | MOT-007 stack slide-up 20 px / 15 frames | logo, message, app, URL, button |

Palettes: `ReelV3` = PayCoin orange + gold (default), `ReelV3Green` = the guide's own green/lime.
