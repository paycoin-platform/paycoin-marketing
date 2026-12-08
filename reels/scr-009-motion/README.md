# SCR-009 · motion graphics (Remotion)

Voice: `voice-SCR-009-script-2026-12-08-09-06.wav`, silences cut, denoised, presence EQ + compression, −14 LUFS → `public/voice.wav` (25.75 s).
Style: Pinterest pin 711639178661916649 (`references/motion/blue-data-pin-711639178661916649/STYLE.md`) in PayCoin colours (navy + orange + cream, gold sparkles). Music: Deep Urban (Mixkit).

```bash
npx remotion render SCR009 out/scr009.mp4 --codec=h264 --crf=18
```

Scenes (`src/Video.tsx`): A phone + rigs + notifications → sphere morph · B client waits and leaves → wipe up · C/D +40 orders from Store / WhatsApp / Tél, chaos, retard → porthole · E PayCoin, Converty / WooCommerce / Shopify → one list (app recording) → ring burst · F new orders, 18 status (app statuses), Confirmed · G flash + match cut, nodes collapse · H ellipse tunnel, Save, typed PayCoin.
Captions: `CAPS` in `src/Video.tsx` (check "فوق الربعين" and "18 statut").

## V2 (`SCR009V2`, `src/Video2.tsx`)
The pin rebuilt move by move on the reference's own timeline (scene times = reference times), PayCoin colours.
Sound = the reference's own music + SFX, rebuilt (not committed: third-party audio):
- Demucs `htdemucs_ft` (4 stems) on the pin audio.
- Music: the `other` stem from 12.8 s to 26.0 s (the part where the music is clearly audible) looped with 1 s crossfades → `public/ref_music.wav` (−26 LUFS, played at ×1.4). In the reference, the music is almost silent under the voice for the first 12 s, so the full bed had gaps.
- SFX: each transition hit cut from drums+bass+other (0.25, 2.7, 5.05, 7.5, 8.6, 11.05, 12.05, 16.15, 24.15, 26.0 s) and placed on the same moves; some are reused for our extra moves (15.0, 20.2, 21.95, 22.55, 1.68 s) → `public/ref_sfx.wav`.
