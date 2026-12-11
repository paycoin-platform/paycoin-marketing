# Neon 3D "visibility" explainer — glass panels on a dark reflective stage

Source: https://www.pinterest.com/pin/1047157350873753407/ ("Are customers discovering you? or your competitors?"). The video is not committed; see `report.md`, `sheets/`, `curves.jpg`.

## 1. Format and rhythm
- 720x1280, 30 fps, **35.7 s**, English voice-over over cinematic music, −14 LUFS.
- Technically **only 1 hard cut** (12.87 s). Every other scene change is a **graphic wipe** (band, slats, iris, shards), so the video reads as ~8 scenes of 3–6 s each.
- **The camera never stops:** a slow continuous push-in on every scene (+79 % zoom over shot 1, +178 % over shot 2), plus a little drift right and up.
- Shot 1 updates in visible steps of ~0.17 s (5 frames), like a stylised low frame rate. Shot 2 is smooth.
- Everything is dark (#00020B → #0F1C35). There is no light/dark alternation: the light comes only from the neon panels and the light rays.
- Something new appears every 1–2 s: a word types on, a panel lights up, or stars fill.

## 2. Style tokens
- **Stage:** a near-black navy background with smoke/fog, a glossy floor that reflects the neon (a mirror reflection fading down), and a vignette.
  - Palette: `#00020B` `#0A162A` `#194576` `#3079B5`.
- **Neon glass panels:**
  - dark translucent cards (`rgba(10,20,40,.7)`) with a **thick saturated neon edge** (red/orange `#FF3B1F`, blue `#1E8BFF`, teal `#19E3C8`);
  - a strong bloom outside the edge and a reflection of the edge on the floor;
  - 2–3 panels in perspective, at slightly different depths, so they look like 3D objects.
- **Panel content:** small white UI text (search result "Best Services", "#1 Rated Service in Your Area", gold stars, "1,200 Reviews", "Get a Free Quote Now!" in orange), icons (eye, chess piece, target), mini dashboards (Analytics: bars, donut, line), and a growth chart with a glowing line and a spark at its tip.
- **Headline text:**
  - white, **italic bold sans** (Montserrat/Poppins Italic-like), ~58–72 px on 1280 (≈ 4.5–5.6 % of the height);
  - the keyword is in **electric blue** `#10B2FE` / `#29D6FF` (e.g. "Are **Customers** discovering you", "or **Your** Competitors?", "Being Online isn't **Enough**");
  - placed at the **top** (y ≈ 8–17 %) and/or the **bottom** (y ≈ 82–92 %), never over the 3D object in the centre;
  - a soft dark shadow, no box.
- **Lists:** stacked lines on the left, with the keyword in blue ("**Visibility** Matters / **Strategy** matters / **Positioning** Matters").
- **People:** dark silhouettes around a glowing dashboard, connected to it by light lines with orange/blue dots (network).

## 3. Motion vocabulary (frame-measured)
1. **Constant push-in:** each scene scales 1.00 → ~1.25 over its 3–6 s, linear or a very soft ease. Panels also drift a little closer in parallax (`curves.jpg`, zoom line always above 0).
2. **Word type-on with blur:** each word appears letter by letter, the newest letters blurred and darker, sharpening in ~3 frames; ~0.1 s per short word, ~0.3 s for "discovering" (`text/text038_1.33s.jpg`: frames 28–50). The line starts as soon as the word is spoken.
3. **Neon power-on:** a panel's edge glow ramps from dim to full and flickers once (2–3 frames). Stars fill one after another (0.1 s each). The button text types on.
4. **Diagonal black band wipe** (4.0–4.3 s): a wide dark diagonal band sweeps across and reveals the next scene behind it.
5. **Vertical slat wipe** (7.0–7.3 s): the frame splits into vertical strips that slide or flip to reveal new glass cards (Visibility / Strategy / Positioning).
6. **Pill iris → bar reveal** (12.3–12.9 s, `cuts/cut_f386_12.87s.jpg`): a rounded vertical pill (capsule) opens in the centre showing the next scene, grows into a full-height bar, the old scene darkens and splits into strips, then the cut lands on the new scene.
7. **Light-shard "A" wipe** (19.5–20.2 s): bright triangular light shards cross the frame to change scene.
8. **Shard / light-burst** (28.2–28.6 s): a burst of light breaks into pieces into the final scene.
9. **Growth line draw:** the chart line draws left → right with a spark at its tip (about 1 s), the bars rise behind it.
10. **End:** CTA card "Get Noticed Online" with a checklist, a "Get Started" button and the brand logo, the pill "Be Seen. Be Chosen.", then fade to black (34.4–35.0 s).

## 4. Shot timeline
| time | voice | picture |
|---|---|---|
| 0.0–4.0 | "Are customers discovering you or your competitors?" | 2 red neon search-result panels (yours behind, competitor's in front) on the reflective stage, push-in; headline top + bottom, stars fill |
| 4.0–7.0 | "Being online isn't enough anymore." | diagonal band wipe → blue laptop/browser panel; "Being Online" top, "isn't **Enough**" bottom |
| 7.0–12.9 | "Visibility matters. Strategy matters. Positioning matters." | slat wipe → 3 glass cards (teal / blue / orange) with icons, stacked list at the top |
| 12.9–19.5 | "The right digital marketing approach helps you reach the right audience at the right time with the right message." | pill iris → cut → Analytics dashboard with silhouettes and light lines, deep push-in |
| 19.5–28.2 | "When your brand shows up consistently and confidently, attention turns into engagement and engagement turns into growth." | light-shard wipe → growth chart, glowing line + spark, rising bars |
| 28.2–35.7 | "Don't just exist online. Be seen. Be chosen." | shard burst → CTA checklist card + "Get Started", logo, pill "Be Seen. Be Chosen.", fade to black |

## 5. Sound
- Cinematic, dark, pulsing music; the onsets follow the beat (59 onsets in total).
- Whooshes on each wipe (0.16 s: whoosh at 1.5 kHz), soft risers before the shard transitions.
- Calm, confident voice. The music sits low under it.

## 6. Mapping to PayCoin (proposal)
- Keep the stage (dark navy + fog + reflective floor), but the **accent is PayCoin orange `#FF5E00`** for the keyword and the main neon (instead of blue), with gold `#F5B841` for stars/sparks and cream `#FFF4E6` for the text. A secondary neon in a cool navy-blue `#2E6BFF` is fine for contrast.
- Glass panels = the real app screens (big, in a neon frame, 3D tilt, floor reflection).
- Headline at the top and/or bottom, italic, typed letter by letter with blur, the keyword in orange.
- Use one graphic wipe per scene change, from this list: diagonal band, slats, pill iris, light shards.
- Constant push-in on every scene.
- Brand logos (Converty, WooCommerce, Shopify, Meta) become small neon glass tiles.
