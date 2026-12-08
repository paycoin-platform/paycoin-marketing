# Blue data explainer: motion breakdown

Source: https://www.pinterest.com/pin/711639178661916649/ ("Анимации, графика для Instagram Reels…, часть 445"). The video is not committed (third-party).
Measured with `.claude/skills/analyse-video-motion` (report.md, analysis.json, curves.jpg, sheets/, cuts/). Times are seconds, frames are at 30 fps.

## 1. Format and rhythm
- 720x1280 (9:16), 30 fps, 26.8 s, English voice-over (≈ 2.6 words/s), music bed at −18.4 LUFS.
- **It is one continuous camera.** The analyzer only finds 2 hard cuts (12.37 and 20.33 s), but the sheets show **11 scenes**. The other changes are morph transitions:
  - an object grows into the next background;
  - a wipe up;
  - a fly-through a ring.

  Count it as a new picture about every **2.4 s**.
- Something always moves. Every phrase (≈ 1.5–3 s) gets one main move (ease-out ≈ 0.6–1.3 s), then a short hold of 0.3–1.2 s where only small things live: sparkles, pulsing rings, a cursor.
- Brightness alternates in big blocks: dark (0–4.7) → light (4.7–7.6) → mid blue (7.6–12.3) → light/blue (12.4–20.3) → dark (20.3–24) → blue (24–end). See the brightness curve in `curves.jpg`.

## 2. Style tokens
| | value |
|---|---|
| Palette | a single hue, royal blue `#2457CA` / `#316AEC` / `#2C64E4`, plus near-black navy `#000309` / `#08183C` / `#0A152D` and blue-white `#ECF1FA` / `#F2F5FB` / `#C6D6F8` |
| Backgrounds | long vertical gradients (blue top → black bottom, or white → blue) and big curved shapes (an S-curve, ellipses, cones of light) cutting the frame diagonally |
| Objects | glossy 3D-ish shapes with white → blue gradients: a phone, a card, a planet sphere, round bubble icons, rings, user-avatar discs. White rim light and specular glints |
| Light | 4-point **sparkle stars** that slide along edges; radial glow behind the focus object; soft light cones |
| Text | **one small caption line only**, top-centre at y ≈ 10–13 % H, height ≈ 2.6 % H (≈ 34 px at 1280 → ≈ 50 px at 1920). Geometric sans (Montserrat/Gilroy-like, semibold). White on dark, black on light. One phrase at a time, swapped on the voice. Just one big title, at the end: "Power of Data." (58 px ≈ 4.5 % H, black, extra bold) typed in letter by letter |
| UI | tiny glass pills ("new messages", "notifications") popping on the phone; dark avatar discs with a blue ring; connector lines with arrowheads |

## 3. Motion vocabulary (measured)
1. **Orbit rigs.** 4 pulsing ring-buttons sit in the corners, joined to the focus by curved ribbons. The rings expand outward in a loop (≈ 1 s period). Seen at 0–2.6 s, 3.1–4.6 s and 17–20 s.
2. **Spring-in object with tilt.** The phone slides in from the right with a circle behind it (0.1→0.6 s, ease-out), then tilts about 10° (1.0–1.6 s), while a sparkle travels along its edge.
3. **Pop-out notification pills.** At 1.7–2.1 s small glass cards fly out of the phone with stagger (≈ 0.1 s) and a slight overshoot.
4. **Grow-into-next-scene morph.** A small sphere at the top grows into a planet that fills the frame (2.4→2.9 s), and the bright surface becomes the next background. Also at 16.0→16.5 s: a white ring grows into a white disc that becomes the light background.
5. **Diagram build.** The centre avatar appears first. Then dots for the 4 nodes, then the lines draw out with arrowheads (≈ 0.4 s), then the nodes swell into rings or avatars (3.0–3.7 s, 17.1–17.7 s), with ease-out and a stagger of ≈ 0.07 s.
6. **Wipe-up reveal.** The next scene rises from the bottom with a hard horizontal edge (4.6→5.1 s, ease-out). It looks like a pan Y peak on the curve.
7. **Floating 3D icons.** Glossy bubbles appear one by one (5.4, 5.9, 6.2 s), each with a scale 0→1 pop and a slow bob.
8. **Fly-through ring (zoom transition).** A ring/porthole enters and grows past the camera (7.5→8.1 s). Inside it is the next scene, a card in a light cone, which settles with a small rotation.
9. **Sparkle travel.** A 4-point star slides along the card or phone edge for ≈ 1 s during the holds (8.6–9.7 s, 10.7–11.6 s). It is the only motion in that hold.
10. **Tumble-out.** The card rotates and drops into the light cone, shrinking (11.6→12.3 s, ease-in), followed by a hard cut on the next word.
11. **Mirror characters (12.4–15 s).** Two "fish/eye" avatars on either side of an S-curve. Arrows grow, a light flare connects them (14.1 s), then they slide out to the sides (14.8 s, ease-in).
12. **Ring burst.** A dot becomes a ring that expands past the frame (15.1→15.7 s), and the white dot stays as the focus.
13. **Match cut light → dark (20.33 s).** The same diagram is redrawn dark and slightly bigger, then settles with a scale ≈ 1.15 → 1 over 0.4 s (strip `cuts/cut_f610_20.33s.jpg`). There is a short flash at the cut (20.30 s).
14. **Collapse to one.** A cursor clicks, the 4 nodes fly into the centre avatar (22.0→22.3 s), and the avatar flips to a thin edge and back to a disc (22.6–23.0 s, 3D flip).
15. **Tunnel end.** The disc becomes nested ellipses that zoom towards the camera (24.0→24.6 s, ease-out zoom peak). The end title is typed into the white centre (25.3–25.8 s).

## 4. Shot timeline
| time | voice | picture |
|---|---|---|
| 0.0–2.4 | Ever wonder why some businesses just get you? | dark navy, phone + blue circle, 4 ring-buttons on ribbons, notifications pop |
| 2.4–3.0 | — | sphere grows into a planet, morph to the dark diagram |
| 3.0–4.6 | It's all in the data. | avatar centre, 4 rings, lines draw with arrows |
| 4.6–7.5 | They're listening to your needs, wants and habits. | wipe up to light, server box, glossy icons float in |
| 7.5–12.3 | Data helps businesses create amazing experiences for you, | fly-through ring, glass card in light cones, sparkle, tumbles out |
| 12.4–15.0 | making every interaction feel personalized. | hard cut, S-curve, two mirror avatars, flare, slide out |
| 15.0–17.0 | Want to cut through the noise? | ring burst, white disc grows into a light bg |
| 17.0–20.3 | and connect with your customers like never before? | light diagram: 4 character avatars on curved arrows |
| 20.3–22.9 | Data is your answer. | flash + match cut to dark, cursor clicks, nodes collapse |
| 22.9–24.0 | Follow us for simple tips | single avatar flips to a disc |
| 24.0–26.8 | on unlocking the true Power of Data. | tunnel of ellipses, typed end title |

## 5. Sound
- A soft music bed under the voice; whoosh/sweep onsets at almost every main move (0.05, 3.2, 5.1, 8.7, 9.4, 13.9, 15.1, 20.96, 24.0 s). They are mixed low, with no hard hits.

## 6. Mapping to PayCoin (proposal only)
- **Palette:** same one-hue recipe in PayCoin orange: navy/black bottom `#0B0A0D` → orange `#FF5E00` → cream `#FFF4EA`, with gold sparkles in place of the white ones. The reference's navy is close to the PayCoin logo square, so a navy + orange version also works.
- **Diagram build** (moves 5 and 13): fits "team kamla: Confirmation, Stockage, Packaging, Suivi" around the PayCoin logo, with the match cut light → dark on "w enti mel dashboard".
- **Phone + popping notifications** (2–3): new orders coming in on the app, using the recorded app clips as the phone screen.
- **Collapse to one** (14): all the services collapse into the PayCoin logo.
- **Tunnel end** (15): CTA "Ab3athelna message" typed in the centre.
- **Captions:** keep them as small single-line text at the top, like the reference. This is much calmer than V2/V3. Derja in Cairo and French in Plus Jakarta.

## What the tool could not read well
- Morph, wipe and fly-through transitions are not counted as cuts (the frame difference stays low). Read the scenes from `sheets/`.
- The captions are small (≈ 2.6 % H), so they are tagged `ui` in `report.md`. The full list with boxes is in `analysis.json → text`.
- `zoom`/`pan` totals per shot (e.g. "zoom in 134 %") add up object motion, not a real camera move.
