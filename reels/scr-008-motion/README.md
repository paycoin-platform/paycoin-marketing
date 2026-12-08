# SCR-008 · motion graphics (Remotion)

Voice: `voice-SCR-008-script-2026-12-08-09-53.wav`.
- Enhanced with the usual chain (highpass, denoise, presence EQ, compression), −14 LUFS → `public/voice.wav` (29.48 s).
- Natural pauses kept, so the pacing stays calm.

Style:
- **Hook 0–15.3 s** follows pin 1067916130411546044 (`references/motion/hook-pin-1067916130411546044/STYLE.md`):
  - one shot with a slow ease-in push-in;
  - a cloud of frosted notification cards that grows: orders, "À confirmer", calls, Meta Ads, comments;
  - release at 12.25 s: the cards dissolve and the light turns warm orange.
  - Background: Higgsfield still (gpt_image_2_6) → Seedance 2.5 image-to-video (13 s, 1080p).
    It is time-remapped to the voice: 0–9.5 s of the clip over 0–12.2 s, then the relief over 12.2–15.3 s → `public/hook.mp4`.
- **Body 15.3 s → end** follows pin 1128362881681499150 (`references/motion/body-pin-1128362881681499150/STYLE.md`), in PayCoin colours, slower than the reference. Moves used:
  - phone rise + pull back + zoom into the screen;
  - ring → pill + staggered status pills;
  - orange glass panel wipe;
  - kicker + headline with a gold marker;
  - glass slab call log + new-order drop;
  - phone whip-turn with the app recording (`app/confirm.mp4`) and two glass bars;
  - flash → 3D PayCoin coin + typed comment CTA;
  - iris to the end card.
- Captions: phrase captions in derja (`CAPS` in `src/Main.tsx`).

Sound:
- SFX: new Mixkit sounds (none of the SCR-009 ones) in `public/sfx/`, peak-normalised; cues in `CUES` (`src/Main.tsx`).
- Music, two versions. Each is low-passed and quiet under the hook, opens at the release and plays full from 15.3 s:
  - **A** (`SCR008A`): Mixkit "Tech House vibes" (#130, 123 BPM), same tempo and energy as the body reference. Starts at 16.2 s of the track, so its full part lands at 15.3 s.
  - **B** (`SCR008B`): Mixkit "Odd Beats 01" (#722, ~117 BPM, soft and dark). It is the Mixkit track closest (MFCC / tempo / brightness) to the music of the previous video (SCR-009 V2, the blue-data reference). Starts at 1.2 s.

```bash
npx remotion render SCR008A out/scr008A.mp4 --codec=h264 --crf=18 --audio-bitrate=256k
npx remotion render SCR008B out/scr008B.mp4 --codec=h264 --crf=18 --audio-bitrate=256k
# then: ffmpeg -i out/scr008A.mp4 -c:v copy -af "alimiter=limit=0.87:level=disabled" -c:a aac -b:a 256k "final/…"
```

To check: the 9–12 s line was heard as « وكوموند تخرج بتعليق », and the CTA as « اكتب E-com tips في الكومنتار ».
