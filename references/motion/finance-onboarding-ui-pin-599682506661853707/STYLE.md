# Style breakdown — "Financial Advice UI UX Mobile App Design" (Pinterest pin 599682506661853707)

Source: https://www.pinterest.com/pin/599682506661853707/ (video not committed).
Analyzer output: `report.md`, `analysis.json`, `curves.jpg`, `sheets/`, `shots/`, plus `strips/transition_0.40-1.47s.jpg` (every 2nd frame of the first transition at full size).

This is not a reel: it is a **Dribbble-style UI shot**, a 7.2 s seamless loop that shows 3 onboarding screens of a finance app. Useful for the moments where a PayCoin video presents app screens, not for a whole voice-over video.

## 1. Format and rhythm
- 720x720 (1:1), 30 fps, 7.20 s, **silent** (audio track at −84 dB).
- 1 continuous shot, 0 cuts: the last frame equals the first, so it loops.
- **3 identical cycles of ≈ 2.35 s**, each one moves the screens one step to the left:
  - press 0.40 · 2.70 · 5.03 s,
  - move ≈ 0.6 s (0.50–1.17, 2.80–3.70, 5.10–6.0) with ease-out / ease-in-out,
  - hold ≈ 1 s (1.20–2.27, 4.17–4.80, 6.70–7.17).
- One thing happens at a time: press → swipe → rebuild → hold.

## 2. Style tokens
| token | value |
|---|---|
| bg | soft lavender #E2E8FB with a lighter centre (radial), no texture |
| phone screens | 3 white #FCFCFC frameless cards (no phone bezel), radius ≈ 18 px at 720p, very soft wide shadow, ≈ 27 % of the width each, gap ≈ 2 % |
| accent | **orange #FA874B / #F47A3A**: a thick curved ribbon that crosses the 3 screens like one continuous band, and the "next" button |
| secondary | black rounded-square button (#111) with a white chevron, mint green #4CC9A4 outline ring around the button, small lilac / teal / yellow decorations (planet, bubbles, coins) |
| illustration | 3D clay characters (white clothes, blue shorts) on top of the ribbon |
| text | black geometric sans, bold title 2 lines ("Set your financial goals", "Follow our tips and tricks", "Enjoy financial success"), small grey body text under it |

## 3. Motion vocabulary
1. **Button press** — the round black button squashes (≈ 0.9×), an orange fill grows from its centre and an outline ring appears around it in ≈ 4 frames (0.40–0.53); then the button morphs to an orange rounded square. Strip `strips/transition_0.40-1.47s.jpg` f12–f20.
2. **3D tilt during the move** — while moving, each card leans in perspective (rotateY ≈ ±10°, tiny rotateZ) and comes back flat when it lands (0.55–1.17). The analyzer measured a total rotation of −16° (content).
3. **Content swipe with the shared ribbon** — the content of each card (ribbon, character, title, button) slides one card to the left, ease-out ≈ 0.6 s. The orange ribbon stays continuous across the 3 screens as it moves: it is the thread that links them. f22–f30.
4. **Stagger** — the cards don't move together: the left one starts first, the next ones follow ≈ 2–3 frames later (wave from left to right).
5. **Empty card rebuild** — the right card is left empty (white) for ≈ 0.4 s; then its content comes back piece by piece: the ribbon slides in from the right (1.47–1.9), the button is drawn (mint ring stroke, then black fill, 1.8–2.1), the title fades up (2.1–2.3), the 3D character drops in last (2.3–2.6). Sheet 1 f40–f78.
6. **Hold** — ≈ 1 s with nothing moving except tiny floating decorations (coins, planet, bubbles bob 2–3 px).

## 4. Timeline (one cycle; the other 2 are the same, shifted by 2.33 s)
| t | picture |
|---|---|
| 0.00–0.40 | hold: 3 screens (goals · tips · success) |
| 0.40–0.55 | the black button of each card is pressed (orange fill + ring) |
| 0.55–1.17 | cards tilt in 3D, content swipes one card left, the shared orange ribbon slides along |
| 1.17–1.47 | the right card is empty |
| 1.47–2.60 | the right card rebuilds: ribbon → button → title → character |
| 2.60–2.70 | hold, then next press |

## 5. Sound
None (silent loop). For a PayCoin use: a soft tap on the press, a light whoosh on the swipe, small pops while the empty card rebuilds.

## 6. PayCoin mapping (proposal only)
- Good for an **"app tour" moment**: 3 real PayCoin E-com screens side by side (orders list · status menu · confirm order) instead of one big screen, swiping one step at each idea of the voice.
- Colours fit PayCoin almost as is: orange ribbon → #FF5E00, lavender bg → PayCoin cream #F7F2EA (or navy for a dark scene), black buttons stay, a touch of gold for the decorations.
- The press → swipe → rebuild cycle (≈ 2.3 s) can follow the voice: press on the keyword, swipe on the next phrase.
- On 9:16 the 3 screens side by side are small; there, keep the **big centre screen** (user rule: the app always big and clear) and show the 2 others only as partial cards on the edges, or use the cycle with one screen at a time.
- The 3D clay characters are not PayCoin assets: replace them with the app screens themselves, product photos or the PayCoin logo.
