# Business "stat cards" carousel — neon game-select UI

Source: https://www.pinterest.com/pin/1108448527028335140/ (video not committed; see `report.md`, `sheets/`, `curves.jpg`).

## 1. Format and rhythm
- 720x1280, 30 fps, **9.6 s**.
- **No voice** (Whisper finds no words): background music only, with whooshes on the swipes.
- **0 cuts.** It is one continuous "screen", like a game's character-select menu.
- **4 cards × ~2.35 s each:** Social Media Marketing (blue) → Drop Shipping (yellow) → Content Agency (red) → **YOU** (green).
- Fixed cycle per card: swipe in (0.5 s) → title type-on + stat bars fill in a row (1.2 s) → short hold (0.4–0.6 s) → swipe out.
- Background: black, with a soft radial spotlight under the centre card (the brightness follows the colour of the card).

## 2. Style tokens
- **Background:** `#030104` with a radial glow `#1B1010` behind the card, and a thin horizontal line at the level of the nav buttons.
- **Card:** ~52 % of the width, rounded corners (r ≈ 4 % W).
  - Body: dark glass tinted in the card's colour (blue `#0B1A4A`, gold `#3A3410`, red `#4A0A10`, green `#0E3A12`).
  - Top: a **gradient header** in the card colour (blue `#2B57C9`, yellow `#D4C32A`, red `#C01E28`, green `#2FA52A`).
  - A thin light border (1–2 px, white at 40 %) and a **coloured outer glow** around the card.
- **Card title:** 2 lines.
  - Small caps on top ("SOCIAL MEDIA", "DROP", "CONTENT"), ~22 px.
  - Big **condensed bold caps** below ("MARKETING", "SHIPPING", "AGENCY", "YOU"), ~62–79 px, light text with a white glow.
- **Round badge** with a brand icon (Facebook / Shopify / YouTube / user), centred on the line under the title. It overlaps the title (on purpose, like a medal).
- **4 stat rows:** START CAPITAL / COMPETITION / RISK / MARGIN.
  - Tiny caps label, then a track (dark grey) with a **neon bar** (colour = how good the value is: green good, yellow medium, orange/red bad), with a glow.
- **Nav pill** under the card: ◁ | ▷ in a glass capsule. A small gold arrow cursor clicks ▷ (or ◁) before each swipe.
- **Side cards:** the previous and next cards peek out at the left and right edges (≈ 15 % visible), darker and blurred.

## 3. Motion vocabulary (frame-measured)
1. **Fade-up intro (0.0–0.5 s):** from black, the card rises slightly and zooms in (zoom spike at 0.3 s), brightness 0 → full in 15 frames (`curves.jpg`).
2. **Title type-on:**
   - the big word builds from the left, letter by letter with a soft blur ("SH", "SHI", "SHIPP…"), ≈ 12 frames for the word;
   - the badge appears first, and the small top line appears before the big word.
3. **Stat bars cascade:**
   - the 4 bars fill **one after another**, each starting when the one before it is ~60 % done;
   - each fill takes ≈ 10–14 frames with ease-out, and the label fades in with its bar;
   - the bar's colour is final from the start: the length is the message.
4. **Cursor click → 3D swipe (2.0–2.6 s, 4.0–4.6 s, 6.7–7.3 s):**
   - the cursor taps ▷;
   - the current card **slides left with motion blur and a perspective tilt** (rotateY ≈ −25°, it shrinks to the side slot), while the next card comes in from the right, **grows from the side slot** (scale 0.8 → 1) and gets brighter;
   - ≈ 0.45 s each way, ease-in-out; seen as zoom/pan-x dips on `curves.jpg`;
   - the spotlight takes the colour of the new card.
5. **Card "arrive" settle:** the incoming card overshoots slightly and the header glow pulses once (+20 % brightness, 6 frames).
6. **Payoff contrast:** on the last card "YOU", every bar is red/empty **except MARGIN**, which fills completely in green. It holds and the nav fades out (9.0–9.6 s).

## 4. Timeline
| t | picture |
|---|---|
| 0.0–0.5 | Fade-up of the blue SOCIAL MEDIA MARKETING card |
| 0.4–1.6 | Bars fill: capital orange (short), competition green (full), risk orange, margin yellow (long) |
| 1.6–2.0 | Hold; the cursor clicks ▷ |
| 2.0–2.6 | 3D swipe to the yellow DROP SHIPPING card (Shopify badge) |
| 2.6–3.9 | Title type-on, bars fill (all green, margin yellow ~50 %) |
| 4.0–4.6 | Swipe to the red CONTENT AGENCY card (YouTube badge) |
| 4.6–6.6 | Bars: capital red (tiny), competition green, risk yellow, margin orange |
| 6.7–7.3 | Swipe to the green YOU card (user badge) |
| 7.4–9.0 | "YOU" types on; 3 tiny red bars, then MARGIN fills all the way in green |
| 9.0–9.6 | Hold, the nav fades out |

## 5. Sound
- Ambient electronic music with a constant level (−26 LUFS).
- Paired **whooshes** on each swipe (1.55/1.65, 3.64/3.75, 6.41/6.51 s): one on the click and one when the card lands.

## 6. Mapping to PayCoin (proposal only)
- **"Compare the options" scenes.** For example, 3 ways to manage COD orders: **Excel / Pages + WhatsApp / PayCoin E-com**. Each card has stat bars such as *Wa9t / Erreurs / Retours / Contrôle*. The last card, **PayCoin** (orange `#FF5E00` glow instead of green), is the only one with good bars.
- **Platforms carousel:** the Converty / WooCommerce / Shopify logos in the badge, with cards that sync into one list.
- **Card look in PayCoin colours:**
  - navy glass body `#0E1B36`, header gradient in orange `#FF5E00` → `#FF8A3D`, gold `#F2B33D` for "medium" bars;
  - keep red/green for bad/good values.
- **Re-usable moves:**
  - stat bars cascade (10–14 frames each, starting at 60 % of the bar before);
  - cursor click → 3D swipe with peeking side cards;
  - final card where only one bar fills, for the payoff.
