# Hook reference: "cloud of rejections" (pin 1067916130411546044)

Source: https://www.pinterest.com/pin/1067916130411546044/ (video not committed, third-party).
Use: **hook** of the next PayCoin video (first ~3–10 s).

Files: `report.md` (numbers), `analysis.json` (every frame), `curves.jpg`, `sheets/` (every 2nd frame),
`text/` (card strips), `shots/`, `dissolve_strip.jpg` (8.2–9.6 s, the release moment).

## 1. Format and rhythm
- 704x1280 (9:16), 24 fps, 10.06 s, **one single shot, 0 cuts, 0 flashes**.
- It is an AI-generated clip (Grok watermark bottom right), a realistic photo-like scene, not flat motion design.
- The whole rhythm is one camera move: **slow continuous push-in, ease-in** (slow start, fastest at 8.5 s),
  total zoom +42 %, slight pan right (7 % W) and +4° roll. Holds still 9.58–10.0 s.
- Something is always moving: the cards drift and parallax against the room, the man breathes and rubs his head.

## 2. Style tokens
- Scene: a man at a desk at night, head in his hand, laptop open, desk lamp (warm), the rest cold blue.
- Palette: dark #101012, greys #434044 / #6D6E74, cold blue-grey #969EA7; warm lamp light as the only warm spot.
  Brightness rises slowly 0→8 s (the push-in goes into the lit area), then drops 8→9.5 s when the cards vanish.
- **The cards** (the core element): ~25 small notification/e-mail cards floating in a dome above his head.
  - Frosted glass: light grey-blue fill #A1ACBC–#AEB9C5, ~70–85 % opaque, soft white edge, small shadow.
  - Text dark grey #434346–#4E4F56, simple sans (Inter/SF-like), medium weight, 1–2 lines.
  - Each card slightly tilted in 3D (±5–20°), at different depths: the far ones smaller and softer (depth of field).
  - Texts: "Application Rejected", "Position Closed", "No Response", "Unsuccessful", "Better Luck Next Time",
    "We have moved forward with another candidate", "Thank you for your interest".
- No caption, no logo, no headline: the cards ARE the text.

## 3. Motion vocabulary (frame-measured)
1. **Slow push-in (ease-in)** 0.04–9.54 s: scale 1.00 → 1.42, the speed grows (peak 8.5 s). Pan right 7 %, roll +4°.
   Curves: `curves.jpg` (zoom rate flat then rising after 7.5 s).
2. **Card cloud parallax**: the cards drift a little faster than the room (they come towards the camera),
   each one with a tiny independent float (±2–4 px/frame), so the cloud "breathes". Sheets 1–2.
3. **Card cloud grows**: at 0 s ~15 cards, by 2.5 s ~22, by 4 s ~25: new cards fade in at the back/edges
   (opacity 0→1 in ~0.5 s), never pop. Sheets 1–2.
4. **Release / dissolve** 8.3–9.5 s (`dissolve_strip.jpg`, sheet 3): the man drops his hand from his head (8.4 s)
   and the whole cloud fades out from 100 % to 0 % in ~1.1 s, with a slight outward/upward drift and blur.
   Brightness drops at the same time. 9.5–10 s: clean room, calm, hold.
5. **Body acting**: head in hand, a small rub (≈3 s and ≈6 s), hand comes down at 8.4 s = the turning point.

## 4. Timeline
| t | picture |
|---|---|
| 0.0–2.5 | wide-ish, man with head in hand, ~15–20 cards floating above; push-in starts very slow |
| 2.5–6.5 | cloud fills up (~25 cards), camera keeps creeping in, lamp light gets brighter |
| 6.5–8.3 | push-in accelerates, cards fill the top half of the frame |
| 8.3–9.5 | **release**: hand drops, cards fade away, light dims |
| 9.5–10.0 | still, empty room, calm |

## 5. Sound
- Very quiet mix (−35.5 LUFS), no voice: dark ambient pad.
- Low hits / booms at 1.41, 2.69, 3.38, 5.25 s (≈370–540 Hz centroid): like a heartbeat of "bad news".
- Whoosh cluster 6.54–6.81 s (2.2–2.6 kHz): the build before the release.
- Hit at 7.55 s, small pop at 10.0 s (end).
- For our version: one soft "notification/thud" per card wave on the low hits, one whoosh before the release.

## 6. PayCoin mapping (proposal only, waiting for instructions)
- Same idea, our problem: a shop owner / freelancer at the desk, and the floating cards are the
  pain of getting paid: "Paiement refusé", "Virement en attente", "Client ma khallasch", "Retard +40 jours",
  "Frais bancaires", "Mafamech réponse"… (exact texts from the script).
- Cards keep the frosted look but tinted PayCoin: navy glass `#0B1430` @ 80 % with cream text `#FFF6EE`,
  or cream glass with navy text; one card in orange `#FF5E00` as the worst one.
- Release moment (8.4 s in the ref) = the turn to PayCoin: hand drops, cards dissolve, an orange PayCoin
  glow/notification "Paiement reçu ✓" appears, then cut to the body style (pin 1128362881681499150).
- How to make it: (a) AI-generate the man scene (Higgsfield image + image-to-video with slow push-in), then
  add the cards in Remotion on top (3D-tilted glass cards with parallax); or (b) full Remotion with a still
  generated background + CSS 3D cards. The cards must be ours (Remotion), not baked in the AI clip, so the
  text is sharp and in derja/French.
