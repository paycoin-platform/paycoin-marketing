# "Success is made by action…" — kinetic quote + calendar countdown

Source: https://www.pinterest.com/pin/685462005826411843/ (video not committed; see `report.md`, `sheets/`, `cuts/`, `text/`).

## 1. Format and rhythm
- 720x1280, 30 fps, **11.0 s**. An English motivational voice-over with a soft pad underneath. The voice is quiet (−35.8 LUFS).
- Only **1 hard cut** (7.17 s). Everything else is done *inside* the shot: the text builds, a blind-wipe transition, a 3D card pull-back, a camera drift.
- Dark the whole way through (black → deep purple), with **one light break** (4.5–7.1 s: a grey Instagram-post mockup).
- Something moves on almost every word: one new word every ~0.25 s, one bigger move every ~1 s.

## 2. Style tokens
- **Backgrounds:**
  - near-black `#030003`;
  - deep purple `#1A051D` with a big dark-purple planet/circle `#2A0F4A` at the bottom left;
  - a radial magenta vignette `#3A0A3A` → black behind the centred object.
- **Accent:** magenta/violet `#A41CDB` and `#B04BE0`; the key word "perfect" in pink `#E040E0` with a white core.
- **Text:**
  - white `#F0F0F0` for the support words;
  - accent words in purple/pink with a **strong neon glow** (2 layers of blur, about 12 px and 30 px);
  - a slight **chromatic aberration** (red/blue fringe of 2–3 px) on the white text and the calendar.
- **Font:**
  - a heavy grotesk in *italic* (like Helvetica Neue Heavy Italic or Inter Black Italic), tight letter-spacing;
  - small connector words ("is made by", "for the", "day") in a light italic at ~40 % of the size of the key word.
- **Sizes (at 1280 h):**
  - key word ≈ 86–128 px tall ("succes", "action");
  - connectors ≈ 30–40 px;
  - calendar numbers ≈ 60 px; the end words "you / start / now" ≈ 120–150 px.
- **Highlight:** a solid violet bar *behind the top half* of "succes" (like a marker), which grows from the left.
- **Props:**
  - a chrome pocket watch (3D render) and 2–3 small "thunderbolt meteor" rocks floating around the planet;
  - an iOS-style **calendar month grid**: white numbers, the current day in a **red circle** `#E0262B` with a red glow, and the final "now" day in a **green circle** `#2DB84B`.

## 3. Motion vocabulary (frame-measured)
1. **Cursor + highlight write-on (0.00–0.30 s):**
   - a mouse cursor drags left → right;
   - the violet marker bar grows behind the word, and the word "succes" fades in from a blur (≈ 8 frames, ease-out);
   - the camera **zooms in ~30 %** at the same time (shot 1, ease-out). Strip: `sheets/sheet_01`, frames 0–9.
2. **Connector fade-up (0.40–0.65 s):**
   - "is made by" appears word by word under the key word, small and italic;
   - opacity 0 → 1 with a slight blur over ≈ 4 frames per word.
3. **Letter scramble-in (1.00–1.30 s):**
   - "action" builds **letter by letter in random order** ("a", "o", "t n", "tio", "a on", "ac io", "acti n");
   - each letter fades in from blur in ~2 frames, 9 frames for the whole word;
   - the background changes at the same frame (the planet with meteors appears) with a little zoom punch. Strip: `sheets/sheet_01`, frames 30–39.
4. **Blind / slat wipe (1.90–2.30 s):**
   - the frame is cut into **vertical slats**, which close one after another from left to right (0.4 s, ease-in-out). It reveals the next scene behind (watch + "not by waiting").
   - Seen as a pan-x spike on `curves.jpg` at 2.1 s. Strip: `sheets/sheet_02`, frames 57–69.
5. **Lock-up build (2.33–3.0 s):**
   - the words stack into a tight typographic block next to the object ("not by waiting / for the / **perfect** / day");
   - each new word arrives **in the voice's rhythm** (every 6–8 frames);
   - the key word "perfect" fades in from a dark-pink ghost to full neon in ≈ 6 frames.
6. **3D card pull-back (4.45–4.75 s):**
   - the whole dark frame **shrinks into a rounded card** (corner radius grows, scale 1 → 0.8) and lands inside a **light Instagram-post mockup** (username, ♡ 6 💬 0, caption);
   - 9 frames, ease-out; brightness jumps from 0.05 to 0.75 (`curves.jpg`).
7. **Caption type-on + floating tilt (4.8–7.1 s):**
   - the post caption types on in sync with the voice ("there will always be another reason");
   - meanwhile the card drifts with a slow 3D tilt (rotateY/X ±6°, pan up 27 % H), with a little motion blur.
8. **Zoom-through cut (7.0–7.17 s):** the camera rushes into the card (zoom rate spike), then a hard cut to black.
9. **Calendar countdown (7.17–9.6 s):**
   - a month grid, seen in perspective with a slight tilt;
   - the red "today" circle **jumps day by day** (1 → 2 → 3 … → 30), each step **3–4 frames**, accelerating;
   - the grid scrolls up to keep the red day in the centre.
   - The text "You don't start tomorrow" builds word by word on a thin line above (light-leak streak).
10. **Colour flip on the punch (9.57 s):** the red circle turns into a **green "now"** circle (1 frame), and everything holds 0.4 s.
11. **End stack (10.0–10.9 s):**
    - "you / start / now" rise from below, one word per voice beat (~0.25 s), getting bigger and bolder;
    - "now" in purple with a glow; the camera drifts up and out of focus (zoom −4 %, pan up).

## 4. Shot timeline
| t | voice | picture |
|---|---|---|
| 0.0–1.0 | "Success is made by" | Cursor marks "succes" (violet bar), camera zoom-in, "is made by" fades up |
| 1.0–1.9 | "action" | Letter scramble "action" in neon purple, planet + meteors |
| 1.9–2.3 | "not" | Vertical slat wipe |
| 2.3–4.4 | "not by waiting for the perfect day" | Watch + typographic lock-up, "perfect" neon pink |
| 4.45–7.1 | "there will always be another reason" | Frame shrinks into an Instagram post (light), caption types on, 3D tilt |
| 7.17–9.6 | "You don't start tomorrow" | Hard cut → calendar, red day jumping 1 → 30 |
| 9.57–10.0 | — | Red → green "now" |
| 10.0–11.0 | "you start now" | Stacked end words, "now" in purple |

## 5. Sound
- Soft ambient pad, quiet voice.
- Whooshes at 0.04 / 0.27 / 0.48 s (the write-on) and 4.9 s (the card pull-back).
- Light ticks during the calendar jumps (7.2–7.8 s onsets), with no strong impacts. The energy comes from the visual speed, not from the SFX.

## 6. Mapping to PayCoin (proposal only)
Colours: violet → PayCoin orange `#FF5E00` (glow), black/purple → navy `#081226`/`#0E1B36`, the light break in cream `#F7F2EA`, red/green circles kept (they carry meaning: late/OK).

- **Hook "write-on":** a cursor drags an orange marker under the key word of the hook (e.g. "COMMANDE", "COLIS"), with a 30 % zoom-in. Good for the first 1 s.
- **Letter scramble-in:** for 1 key word per video (e.g. "DUPLICATE", "RETOUR"), a 9-frame letter shuffle with an orange glow.
- **Slat wipe:** a transition between problem → solution (a rehook), 0.4 s.
- **Card pull-back:** a dark scene shrinks into a **PayCoin app screen** or a phone (instead of the IG post). The same 9-frame ease-out, then a slow 3D tilt while a caption/notification types on.
- **Calendar countdown:** very strong for e-com stories about time: "colis ya93ad 3 ayem", COD delays, payment day. The red day jumps day after day, then turns green on "PayCoin".
- **End stack:** CTA words stacked ("Ekteb / ECOMTIPS / tawa"), the last one in orange neon.
