# Reference breakdown: "Introducing Finqube" (Pinterest pin 1132373900083525385)

Source: https://www.pinterest.com/pin/1132373900083525385/ (720x1280, 60 fps, 45.35 s, 2721 frames).
Measured with `.claude/skills/analyse-video-motion/scripts/analyze.py`; raw data in `report.md` / `analysis.json`, images in `sheets/` (every 6th frame), `cuts/` (every frame around each cut), `text/` (every 2nd frame of each headline entrance), `shots/`, `curves.png`.

## 1. Format and rhythm
- Voice-over (English, one speaker) + music bed, mix at about −18.7 LUFS. No talking head, no captions box: **the voice IS the text**: each spoken word appears on screen at the moment it is said (kinetic typography), 0–0.1 s after the word starts.
- 9 hard cuts, 10 shots (avg 4.5 s), but the picture never rests: inside a shot something moves every 0.3–0.6 s. Real holds only at: 8.9–10.8 s, 39.2–45 s (end card).
- Shots alternate **light** (white + lime blur) and **dark** (deep green blur): L 0–3.47 · D 3.47–13.47 · L 13.47–16.13 · D 16.15–27.28 · L 27.30–31.82 · D 31.83–35.5 → L (flash-in) 35.5–38.3 · White 38.33–45.1 · black last 0.25 s.
- Every light↔dark change is a **hard cut on a whip-pan**: the outgoing frame blurs sideways for 3–4 frames (see `cuts/cut_f208_3.47s.jpg`), the new shot starts already moving and settles in 0.2–0.3 s (ease-out).

## 2. Look (style tokens)
| token | value |
|---|---|
| dark bg | `#0E3A22` → `#10381C`, big soft blobs `#33563D` / `#567952` / `#3CC174` (blur ≈ 120 px), slow drift |
| light bg | white `#F8FBF0` with lime blobs `#E6F4CC` `#BDE086` `#98C65F` in corners |
| accent lime | highlight box `#C6EF67` / `#C6F26A`, text in box `#469002` |
| glow text on dark | white `#FBFDFC`, or lime-yellow `#F3FEA3` / `#C7FE7E` with soft outer glow |
| doodle | yellow-lime `#F5F04A`-ish stroke, ~8 px, round caps, short arc |
| text on light | near-black `#0C3E09` / `#161A13`, headline green `#268824` |
| font | geometric sans, SemiBold/Bold (Outfit / Plus Jakarta Sans–like), tight tracking, sentence case |
| UI | the product's real screens as white rounded cards (radius ≈ 24 px), soft shadow, slight 3D tilt (rotateX/Y 5–15°) |

Text sizes (1280 px tall frame): kinetic words 70–140 px; feature titles 60–90 px; end-card 60–70 px.

## 3. Motion vocabulary (what to rebuild)
1. **Kinetic sentence line**: words appear one by one at word time, side by side on one baseline; the camera **pans left** as the line grows so the newest word stays centre-right (pan ≈ 1 word width per word, ease-in-out ~0.35 s). The line can stair-step down (second word lower, then aligns) (`text/` strips 3.5–5.5 s).
2. **Word entrance**: rises 20–40 px from below a mask (or from behind a card), opacity 0→1, slight blur → sharp, ~0.2 s ease-out; second word of a pair lands 2–3 frames later (`text/text238_20.25s.jpg`: "Track" then "Income").
3. **Highlight box with typing**: key word in a lime box with thin vertical bars on its edges; letters type in (~25 ms/letter); the **word inside swaps** (Freelancer → Solopreneur → Creator) while the box resizes.
4. **Doodle stroke**: a short lime-yellow arc that orbits/scribbles around the active word, redrawn each 2–3 frames (hand-drawn wiggle), always present in kinetic parts.
5. **Chaos pile-up (problem)**: 3D file icons (XLS / Sheets) and chat bubbles ("Client $$$ – How much do I owe?") fly in tilted, from edges, 0.15–0.3 s apart, until the frame is full (5.3–8 s).
6. **Scribble-out → logo**: the problem line gets scratched into a white ink splash, splash bursts, then the 3D app icon spins in (rotate + scale overshoot) and lands centre (12.5–13.4 s).
7. **Product reveal**: big wordmark + dark dashboard screenshot rising from below, sparkle icon ✦ next to the feature label, then pan to the next element (13.5–16 s).
8. **Orbit diagram**: "Built For" centre, user avatars on dashed orbit rings rotating slowly, glowing lime pill streaks passing (16.2–18.5 s), exit = everything blurs and zooms through.
9. **Feature carousel**: one UI card + one glowing title per feature ("Track Income", "Manage Invoices", "Organize Transactions", "Understand Business"), ≈ 1–1.3 s each; cards change with a **vertical/diagonal whip (motion blur)**, title words rise from behind the card (20–24 s).
10. **3D scatter**: all cards float around the sentence in depth, slow parallax (24–27 s).
11. **Feature tags**: dashboard in centre with lime chips around it (Income, Expenses, AI Sync, Charts, Transactions, Dark Mode), "The Best Part?" typed word by word (27.3–29 s).
12. **Emoji confetti + stacked headline**: "Completely / FREE!! / to Start" centred, three sizes, emojis 😎🤩🔥 pop around, slow push-in (zoom ≈ +90 % over 2.7 s), text swaps in place ("Untill You / Wanna / Upgrade").
13. **Cursor + price ticker**: a mouse arrow wanders, price card counts up fast ($4.38 → $24.99, ~0.15 s per value), the cursor clicks "Get Premium", the card empties, a **ring with orbiting dots** draws a check, then a light flash turns the scene white (34.7–36.2 s).
14. **End card**: whip-blur in, logo top, "Join the Waitlist" typed word by word, dashboard screenshot, URL, dark-green pill button "Join Now" that pops; held still 6 s.

## 4. Shot timeline (seconds)
| t | voice | picture |
|---|---|---|
| 0.00–3.47 | Are you a freelancer, solopreneur, creator who is | light; kinetic line + lime highlight box swapping words; doodle; whip left |
| 3.47–5.30 | still managing finances through | dark; stair-step white words, pan left/down, doodle |
| 5.30–8.00 | spreadsheets, screenshots, and scattered invoices | XLS / Sheets icons + chat bubbles pile up in 3D |
| 8.0–11.7 | wasting hours tracking payments, expenses | words one per beat over the pile, blur-out |
| 11.7–13.47 | where your money went? / Meet FinQ | "Where is my Money?" + flying money, scribble-out, app icon spins in |
| 13.47–16.13 | the AI-powered finance manager | light; wordmark + dashboard rise, "✦ AI Powered Finance Manager" |
| 16.15–18.5 | built for freelancers and small agency owners | dark; "Built For" orbit of avatars |
| 18.5–24.0 | track income, manage invoices, organize transactions, understand your business | card + glowing title carousel with whips |
| 24.0–27.28 | all in one beautifully simple workspace | cards scattered in 3D around the words |
| 27.30–29.05 | the best part? | light; dashboard + feature chips, typed question |
| 29.07–31.82 | completely free forever until you want to upgrade | stacked headline + emoji confetti, push-in |
| 31.83–35.5 | that too at no monthly subscriptions / just one-time payment | dark; yellow kinetic line + cursor; price ticker card |
| 35.5–38.3 | and lifetime access | flash to light; check ring; "∞ Lifetime Access" amid floating widgets |
| 38.33–45.1 | join the waitlist today and take control… | white end card, typed CTA, pill button, hold |

## 5. Sound
Voice on top, music bed under, a whoosh on every whip/cut, small pops on icon/emoji pops, clicks on the cursor, a riser into the flash at 35.5 s. (Onset list in `report.md`, filtered to strong hits.)

## 6. If we apply it to PayCoin (proposal, not done yet)
- Replace lime by PayCoin orange `#FF5E00` (or keep a light/dark pair: cream/white light shots, deep charcoal dark shots with orange blobs).
- Our SCR-006 voice maps cleanly: hook line with highlight box (produit / budget ads → équipe / dépôt swapping, crossed out) · chaos pile (agent salary, orders dropping) · scribble-out → PayCoin icon spins in · feature carousel with real app screens (Confirmation, Stockage, Packing, Dashboard) · comparison price-style card (commission livré + payé vs salaire) · end card with "Save" + "Ab3athelna message" pill.
- Captions disappear: the words themselves are the motion (derja in Arabic script / French in Latin as now).
