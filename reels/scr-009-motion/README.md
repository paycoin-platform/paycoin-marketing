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
Sound = the reference's music + SFX: its voice removed with Demucs (`htdemucs`, two-stems) → `public/ref_bed.wav` (not committed: third-party audio). To rebuild it:
```bash
python3 -m demucs --two-stems=vocals -n htdemucs -o stems ref.wav   # ref.wav = audio of the pin video
ffmpeg -i stems/htdemucs/ref/no_vocals.wav -t 25.75 -af "acompressor=threshold=-24dB:ratio=3:attack=10:release=150,loudnorm=I=-20:TP=-3:LRA=9,afade=t=out:st=25.0:d=0.75" -ar 48000 public/ref_bed.wav
npx remotion render SCR009V2 out/scr009_v2.mp4 --codec=h264 --crf=18
```
