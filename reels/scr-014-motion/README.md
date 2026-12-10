# SCR-014 · motion graphics (Remotion)

Voice: `SCR-014-voice-over.wav`, the first 0.33 s of silence trimmed, then denoise, presence EQ, compression and stronger compression + −11 LUFS → `public/voice.wav` (28.26 s, voice pushed up at the user's request). SFX at 0.6 (`SFX_GAIN`).
Style: InsiderForce pin 901986631649632953 (`references/motion/insiderforce-pin-901986631649632953/STYLE.md`), in PayCoin colours:
- flat cream background;
- word-by-word ink-in text;
- white cards with a long soft shadow and a slow drift;
- icons hung on thin lines;
- blur dip between acts.

Music: "Curiosity" (Mixkit). SFX: Mixkit, in `public/sfx`.

```bash
npx remotion render SCR014 out/scr014.mp4 --codec=h264 --crf=18
ffmpeg -i out/scr014.mp4 -c:v copy -af "alimiter=limit=0.87:level=disabled" -c:a aac -b:a 256k "final/SCR-014 - motion graphics.mp4"
```

Scenes (`src/Video.tsx`, following the script):

| # | time | picture | text |
|---|---|---|---|
| 1 | 0–4.62 | Meta Ads drops dinars between Boutique / WhatsApp / appels (caisse SFX) | Commandet tdhi3 = Flous pub mchet! |
| 2 | 4.62–8.95 | split: Budget Ads counter climbs / notifications, Excel, phone rings | Budget ads yetla3... w el fawdha tzid |
| 3 | 8.95–12.3 | dinars fly out of unread chats, the client closes the page | Client yebred = Pub fel hawa |
| 4 | 12.3–15.3 | blur dip; scattered windows snap into the PayCoin E-com app | Kol chay fi blasa wahda |
| 5 | 15.3–20.05 | PayCoin E-com → Converty, WooCommerce, Shopify → one orders list (app recording) | Converty + WooCommerce + Shopify → 1 liste |
| 6 | 20.05–25.62 | status menu (app recording) + "18 statuts", refresh 10 s, red "Double" badges + toast | 18 statuts · Refresh 10s · Double commandet détectée |
| 7 | 25.62–28.9 | blur dip; PayCoin E-com, comment box typing ECOMTIPS, ding | Commenti ECOMTIPS |

App footage: `guide-videos/v2-reels-9x16/GV-PRD-01` (orders list 1–8 s, status menu 8.6–12 s, Pending list frame 13.6 s).
- The "Double" badge, the 10 s refresh ring and the toast are overlays drawn in the app's style; they were not recorded.
- `card_dup.png` is card #3102 with its id changed to #3112.
