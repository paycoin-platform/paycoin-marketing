# SCR-028 · "Colis wa9fin" (motion graphics)

Remotion 4, 1080x1920, 30 fps. The voice is processed to ≈ −10 LUFS and its silences are cut (29.08 s → 28.76 s, `src/timemap.ts`). All times in `src/Video.tsx` are in the original voice time.

It mixes the two analysed styles, in PayCoin colours (dark navy, orange neon, a little gold):
- **A** · `references/motion/success-action-pin-685462005826411843`: heavy italic captions with a neon keyword, cursor + marker write-on (hook), letter scramble, calendar countdown (S2), slat wipe (S2 → S3), card pull-back into the real app (S3), zoom-through (S3 → S4), end word stack (CTA).
- **B** · `references/motion/business-cards-carousel-pin-1108448527028335140`: neon glass cards with a gradient header and a round badge, stat bars cascade, cursor click on ◁|▷ → 3D swipe with peeking side cards, spotlight in the card colour (S1, S5, S6).

| # | Old time (s) | Scene |
|---|---|---|
| S1 | 0–5.81 | "EN LIGNE?" marker write-on + zoom, then the card SOCIÉTÉ DE LIVRAISON (20 colis wa9fin), then a swipe to the META ADS card (budget drains, coins fall). |
| S2 | 5.81–8.65 | Calendar: the red day jumps 1 → 9 (manghir suivi), turns into "RETOUR", and the truck goes back. |
| S3 | 8.65–13.57 | Slat wipe. The real Orders list (`app/list.png`); the cursor clicks the switch, the neon toggle "Colis b mochkla" turns on, and the view changes to the real problem-only view (`app/suivi.png`, from the SCR-009 recording). The late parcels are ringed. |
| S4 | 13.57–17.0 | Zoom-through. 3 flagged parcels snap into priority rows; the status, then the timer, light up. |
| S5 | 17.0–22.34 | HIGH card with the real row #3100: priority bar, typed note, waiting time bar with a live clock, "since the first status" line. |
| S6 | 22.34–26.2 | 3 rule cards lock in; #3102 turns Solved, slides into the Archive folder, and the trace pops out. |
| S7 | 26.2–30.0 | SAVE + bookmark, "el video", "Ab3ath message" button, app.paycoin.uno link, "bech nfasserlek". |

```bash
npx remotion render src/index.ts SCR028 out/SCR-028.mp4 --concurrency=4 --log=error
ffmpeg -i out/SCR-028.mp4 -c:v copy -af "alimiter=limit=0.84:level=disabled" -c:a aac -b:a 256k "final/SCR-028 - motion graphics.mp4"
```

Music: Mixkit 623 "Deep Urban" (free licence). SFX: Mixkit.
