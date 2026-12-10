# Style breakdown — "Digital product sale machine" (Pinterest pin 1102256077590956096)

Source: https://www.pinterest.com/pin/1102256077590956096/ (video not committed; title not found in the pin page).
Analyzer output: `report.md`, `analysis.json`, `curves.jpg`, `sheets/`, `cuts/`, `text/`, `shots/`.

## 1. Format and rhythm
- 720x1280 (9:16), 30 fps, 45.2 s, voice-over all the way + soft music bed, −17.1 LUFS.
- 10 real scenes (the 18 "cuts" in report.md are the start/end of ~0.1 s cross-dissolves, counted twice).
- Scenes alternate **dark ↔ light**: dark 0–4.1, light 4.2–7.3, dark 7.5–10.3, light 10.4–14.4, dark 14.6–17.2, light 17.4–20.6, dark 20.7–32.6, light 32.7–40.5, dark 40.7–45.2.
- Scene length 1.4–7.9 s (average ≈ 4.5 s); inside a scene something moves every 0.3–0.6 s (move → short hold → move).
- Camera is never static: slow push-in / zoom-out of 3–50 % over the whole scene, with a tiny rotation (±3°).

## 2. Style tokens
| token | value |
|---|---|
| dark bg | deep navy #070F1B / #050E19, faint star dust, **orange light glow from top centre** (soft radial, ~30 % of width) |
| light bg | cool light grey #E9EEF1 with a very faint grid |
| accent | orange #F88E3F → #FA7A1D → #EB7319 (keywords, buttons, dots, clock) |
| text | white on dark, navy #0B1430-ish on light; keyword in orange |
| caption | top centre, y ≈ 4 % of height, small bold geometric sans (Inter/Plus Jakarta style), ~3 % of height, 1–2 lines |
| cards | white (light) or navy #121F36 (dark), radius ~12 px, soft long shadow, macOS 3 dots in the header, tiny mono labels |
| status | green pills "delivered", green check, red X for "No" |
| big number | "3:02 AM" orange, 65 px at 720p (~9 % of width), small "AM" |

## 3. Motion vocabulary
1. **Cross-dissolve between dark and light scenes** — 5 frames (0.17 s) linear, the outgoing caption fades out 2 frames earlier; new caption starts writing right after. Strip: `cuts/cut_f221_7.37s.jpg` (also 4.10, 10.30, 14.47, 17.23, 20.60, 32.63, 40.57). The "FLASH" events in report.md are just bright light scenes, not white flashes.
2. **Caption word-by-word** — each word fades + un-blurs in ~4 frames, on the spoken word; the keyword arrives in orange. Line 2 appears under line 1. Strip: `text/text178_26.67s.jpg`.
3. **Slow camera drift per scene** — zoom 3–50 % + pan + ±3° rotation, ease-in-out over the whole scene (shots 1, 12, 14, 15).
4. **Card pop** — UI cards enter with a 0.1–0.2 s ease-out scale/rise, then hold 0.3–0.6 s before the next element.
5. **Hand cursor tap** — cursor slides to a button, button presses (scale 0.95) + pop SFX (3.15 s "Buy now").
6. **Notification slide-in** — "Someone tapped Buy" card slides from the side, ease-out 0.3 s.
7. **Vertical timeline of dots** — dots light up orange one by one (checkout → order → email → download).
8. **Red X draw-on** — three dark tiles (packing / shipping / post office), red X drawn one after another (~0.2 s each, 0.3 s apart).
9. **Node graph with travelling dots** — rounded nodes linked by navy lines; small orange dots travel the lines in a loop (≈1 s per segment); dim nodes later light up with orange outlines ("only starts when someone finds you").
10. **Big number fade-up** — "3:02 AM" fades + blurs in under the graph, then a small toast "order #1057 · file sent · you: asleep" slides under it (`text/text178_26.67s.jpg`).
11. **Grid fill** — grid of squares filling orange day by day (habit/calendar idea).
12. **CTA** — ebook cover with orange "FREE GUIDE" badge + comment bar typing "GUIDE" letter by letter, then "Post" button.

## 4. Shot timeline
| t | voice (summary) | picture |
|---|---|---|
| 0.0–4.1 | Someone just tapped buy on your digital product. Here's what happens next. | dark; phone with orange product card, cursor taps "Buy now", notification slides in |
| 4.2–7.3 | checkout … you don't lift a finger | light; timeline dots, checkout card + coffee card "0 min, on a break" |
| 7.5–10.3 | your store creates the order | dark; orders table, green "delivered" pills |
| 10.4–14.4 | email + download link, tap | light; email "Thanks for your order", download button, phone PDF + green check |
| 14.6–17.2 | it's theirs, no packing | dark; tiles crossed by red X |
| 17.4–20.6 | no shipping, files ready for next buyer / better version | light; file icons, editor card "fix a typo / add a page" |
| 20.7–32.6 | that's the whole machine, works at 3 in the morning … but nobody tells you | dark; node graph, moon, "3:02 AM", then dim nodes light up |
| 32.7–40.5 | your real job is being seen: one short video a day about the buyer's problem | light; checklist "Your real job", grid fill, phone with orange video, house "your shop gets found" |
| 40.7–45.2 | Comment GUIDE and I'll send you the free guide | dark; ebook "FREE GUIDE" + comment bar typing GUIDE |

## 5. Sound
- Soft lo-fi music bed under the voice the whole time, no drops.
- Few, quiet SFX: whooshes at 6.54, 10.47, 20.94, 24.98, 25.85, 26.22, 37.07; pops at 3.15, 25.27; click at 12.70. No SFX on most dissolves.

## 6. PayCoin mapping (proposal only)
- Palette is already very close to PayCoin: navy bg + orange #FF5E00 glow, light scenes in cream #F7F2EA instead of cool grey, a touch of gold on numbers.
- The node graph fits the PayCoin order flow: Converty/WooCommerce/Shopify → Commande → Statut → Livraison → Paiement, with orange dots travelling.
- "3:02 AM" moment → "Commande #3102 confirmée · enti nayem".
- Dark/light alternation per idea + 5-frame dissolve; captions top centre in derja/French, keyword in orange.
- App screens (PRD-0X) go inside the navy/white cards, big and readable.
- CTA "Commenti ECOMTIPS" with the comment bar typing, same as the reference.
