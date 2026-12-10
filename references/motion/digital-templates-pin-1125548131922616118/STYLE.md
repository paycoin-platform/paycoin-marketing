# Style breakdown — "How to get sales with digital video templates" (Pinterest pin 1125548131922616118)

Source: https://www.pinterest.com/pin/1125548131922616118/ (video not committed).
Analyzer output: `report.md`, `analysis.json`, `curves.jpg`, `sheets/`, `cuts/`, `text/`, `shots/`.

## 1. Format and rhythm
- 720x1280 (9:16), 30 fps, 41.0 s, voice-over + soft music, −17.2 LUFS.
- 7 shots, 6 **hard cuts** (6.00, 11.43, 18.70, 25.23, 31.77, 35.77), average shot 5.9 s; one cut = one idea of the script.
- **Dark / light alternation at every cut**: shots 1, 3, 5, 7 dark navy, shots 2, 4, 6 off-white. The "flashes" the tool found at each cut are this brightness jump, not real flashes.
- The frame itself does **not** move. The analyzer reports a slow zoom-in of 16–66 % per shot, but the sheets show a fixed frame: that "zoom" is the content growing (cards and rows stacking under each other). No camera moves.
- Something new every 0.3–0.6 s (a word, a row, a check, a counter tick); holds are short (0.3–1.3 s).
- Fixed layout in 3 bands: **caption top** (y ≈ 3–6 %), **one data widget in the middle** (y ≈ 8–55 %), **cartoon presenter bottom centre** (≈ 30 % of height). Tiny "@yourhandle" watermark at the top.

## 2. Style tokens
| token | value |
|---|---|
| dark bg | flat navy #0B111F, no gradient, no glow |
| dark card | #1A243B / #16213A, radius ≈ 10 px, very soft shadow, small uppercase grey label ("TEMPLATE SALES", "THE MATH") |
| light bg | off-white #F4F4EF |
| light card | white #FFFFFF, radius ≈ 8 px, soft grey shadow |
| accent | **yellow/gold #FCC339** — keyword pill, step numbers, progress bar, final "30" |
| success | flat green (checkboxes, toggle, "Link sent" pills) |
| text | white on dark, near-black #2D303D on light; inactive words/rows in 35 % grey |
| font | geometric sans, bold (Plus Jakarta / Inter-like), caption ≈ 4 % of height, big numbers ≈ 8 % ("0 / 30", "20,000") |
| presenter | flat 2D cartoon man (navy T-shirt, skin #F0BE88), lip-sync + hand gestures that change at each cut (rest, point up, shrug, fist, wave) |

## 3. Motion vocabulary
1. **Caption word by word + keyword pill** — each word comes in grey and 2–3 px lower, turns white/black and settles in 2–3 frames (0.07–0.1 s); the key word gets a **yellow pill** that fades + grows from ~90 % in 3–4 frames ("first 30", "14 days.", "three", "Canva", "Etsy.", "TEMPLATE", "automatically.", "math.", "20,000", "200", "30", "flop,", "PLAN"). The whole caption is **replaced** (not scrolled) at each new phrase, with ~1 empty frame. Strip `text/text004_0.27s.jpg`.
2. **Card pop-in** — the widget fades in from 0 and scales 0.9 → 1 in ~4 frames (0.13 s), ease-out; it then stays put until the cut. Strip `text/text004_0.27s.jpg` (frames 2–6).
3. **List rows stack** — "YOU NEED 3 THINGS": each numbered row (yellow circle + title + grey subtitle) fades/slides in from slightly below in ~4 frames when its word is said (8.2, 9.1, 10.3 s). Sheet 3.
4. **Checklist ticks** — "Days 1–2: build it": 4 rows grey, each box turns green with a check and the row text turns white when the voice says it (11.6, 13.6, 14.8, 16.8 s). Sheets 3–5.
5. **Auto-reply feed** — toggle card on top, comments "TEMPLATE" from named users drop in one by one (~0.2 s apart), then a green "Link sent" pill pops on the right of each row in a cascade (~0.1 s apart). Sheet 6.
6. **Number roll** — big counter rolls fast with ease-out: 7,718 → 13,140 → 16,673 → 18,720 → 19,980 → 20,000 in ~0.8 s (26.67–27.47). Strips `text/text066…073`.
7. **Funnel of trapezoids** — "THE MATH": 20,000 views → small yellow tag "÷ 1% comment" → 200 comments → "15% buy" → **30 sales** in a yellow trapezoid; each step slides down from the previous one and its number rolls up (28.3–30.6 s). Sheets 7–8.
8. **Progress counter payoff** — "TEMPLATE SALES 0 / 30" (the hook card, reused at 32 s on light bg) rolls 0 → 7 → 15 → 21 → 25 → 28 → 29 → 30 in ~0.5 s, the progress bar fills yellow, the number and card border turn yellow/gold at 30 (34.2–34.8). Sheet 9.
9. **Hard cut + colour swap** — no transition effect: the old scene stays to its last frame, the new scene starts on the other colour with an empty caption and the presenter in a new pose; the new widget pops on the first word. Strip `cuts/cut_f757_25.23s.jpg`.
10. **CTA keyword card** — "Comment / **PLAN** / Free 14-day checklist in your DMs": big yellow tilted-straight button with a soft yellow glow, scales 1.1 → 1 in ~5 frames (37.9–38.1). Sheet 10.

## 4. Shot timeline
| t | bg | voice | picture |
|---|---|---|---|
| 0.0–6.0 | dark | Here's how to get your first 30 sales of a digital template in 14 days. | "TEMPLATE SALES 0 / 30" card; pills "first 30", "14 days." |
| 6.0–11.4 | light | You only need three things: one template, ten short videos, and one auto-reply. | "YOU NEED 3 THINGS" list, 3 numbered rows |
| 11.4–18.7 | dark | Day one: pick one problem your buyer hates. Build the fix in Canva and list it on Etsy. | "Days 1–2: build it" checklist, 4 ticks |
| 18.7–25.2 | light | Every video ends the same: comment TEMPLATE, and the link lands in their DMs automatically. | auto-reply toggle, 4 comments, "Link sent" cascade |
| 25.2–31.8 | dark | Now the math. 10 videos, 20,000 views. 1% comment, that's 200 people. 15% buy: 30 sales. | funnel 20,000 → 200 → 30 with number rolls |
| 31.8–35.8 | light | Even if half your videos flop, you still hit 30. | the hook card again (light), 0 → 30 roll, gold |
| 35.8–41.0 | dark | Want my exact 14-day plan? Comment PLAN and I'll send it to you. | "Comment PLAN" yellow button |

## 5. Sound
- Voice on top, soft music bed under it.
- **A whoosh on almost every scene change and widget entrance**: 0.55, 2.31, 3.48, 6.93, 7.73, 11.09, 17.48, 19.37, 19.93, 21.79, 25.72, 28.0, 29.05, 30.54, 35.37, 37.71, 38.72.
- Pops at 1.38 and 14.67 (pill / check). Counter rolls have small tick sounds under the music.

## 6. PayCoin mapping (proposal only)
- Keep the structure: **one idea = one hard cut**, dark ↔ light alternation, one data widget per scene, caption top with one keyword pill.
- Colours: navy #0B111F stays (PayCoin navy), off-white becomes PayCoin cream, the yellow pill becomes **orange #FF5E00** with white text; gold only for the final payoff number (the "30 / 30" moment).
- Widgets that fit PayCoin scripts: commandes counter "0 / 40", checklist of order statuses (Pending → Confirmée → Colis créé), auto-reply / WhatsApp confirmation feed with green "Confirmée" pills, funnel commandes → confirmées → livrées → profit with number rolls, final "Comment / ECOMTIPS" button.
- Where the app is shown, the widget can be a real app screen (big, centred in the middle band) instead of a drawn card.
- The presenter is a cartoon character: for PayCoin either skip it (the user said no character for SCR-016) and enlarge the widget, or use a mascot — to decide with the user.
