# Style: InsiderForce / "Power Your Business With Knowledge!" (pin 901986631649632953)

Source: https://www.pinterest.com/pin/901986631649632953/ (the video is not committed).
Analyzer output: `report.md`, `analysis.json`, `curves.jpg`, `sheets/`, `cuts/`, `text/`, `shots/`.

## 1. Format and rhythm
- 720x1280 at 30 fps, 104.5 s, −14.8 LUFS. It is a voice-over explainer with music under it.
- 19 shots and 18 hard cuts, with an average of 5.5 s per shot. The real rhythm is faster than that, because **each sentence is a mini-scene** of 2–4 s. Inside a shot, the layout gets rebuilt in place (a new icon or card, then new text).
- The whole video stays **light**: a flat grey #EFEFEF / #F2F2F2 background. Brightness never alternates. The only "dark" moments are dark UI cards: the code editor, the dark data cards, and a black globe.
- Something moves almost all the time, but softly: a short move (0.1–0.9 s, ease-out or ease-in-out), then a hold of 0.3–1 s, then another move. There is no shake and no whip-pan.
- The watermark "insiderforce.io" sits at the bottom centre the whole time (grey #C8C8C8, small).

## 2. Style tokens
- **Background:** flat light grey #EFEFEF to #F2F2F2. There is no gradient, apart from a very soft vignette during the blur transitions.
- **Accent:** one warm coral/orange, #D77258 to #D87153 (the pixel mascot and the price card). Deep accent: #AC4935. Everything else is greyscale: ink #1B1B1B to #2C2C2C, mid grey #979797, light grey #B6B6B6 to #D6D6D6.
- **Text:** a clean grotesk sans (it looks like Inter / SF Pro). Headline words are 58–78 px at 720 width (≈ 4.5–6 % of the frame height), in sentence case and centred, on 2–4 lines.
  - Weight is mixed **inside the sentence**: keywords are SemiBold/Bold in #262626 ("**AI agent**", "**live data**", "**trusted**", "**40**", "**pay**"), and the other words are Regular in a darker grey.
  - Some words sit a little **lower or smaller** (baseline shifted by +4–8 px, e.g. "has a", "guesses", "with"). This gives a handwritten, uneven rhythm.
- **Cards:**
  - Light cards: white #FFFFFF or cream #FBF8F4, radius ~10 px at 720 width, with a **long, soft drop shadow** (offset down-right ~12 px, blur ~30 px, about 25 % black). They look like paper floating over the bg.
  - Dark cards: #17191F, with white text.
  - Small "pill" chips (logo + name + "38 endpoints") are white with the same shadow.
- **Icons:**
  - round white "buttons" (circle Ø ~70 px at 720 width) with a black glyph and a soft shadow;
  - black filled icons (people, phone, file, globe);
  - a coral **pixel-art mascot** (8-bit creature), which is the recurring character.
- **Lines:**
  - thin 1–2 px grey connector lines (#555) between the mascot and the cards/icons;
  - a dashed arc that leads the eye to the next element;
  - a hand-drawn black **underline swoosh** under the key phrase.

## 3. Motion vocabulary (frame-measured at 30 fps)
1. **Word-by-word reveal ("ink-in").** Each word appears at the moment it is spoken. Each word goes through these stages:
   - It starts at about 35 % opacity in light grey #C8C8C8, and sits 4–8 px low.
   - Over **6–8 frames** (0.2–0.27 s) it darkens to its final colour and rises into place.
   - Words never fly in; they "develop" like ink.

   Previous words stay visible, so the whole sentence builds up. See `sheets/sheet_03`, `sheet_06`, `sheet_13`, and `text/text014_8.27s.jpg`.
2. **Line re-centring.** While the sentence grows, the block re-centres itself (each new word pushes the line left and right), and when a new line starts the block slides up a little. This is visible as small pan-x/pan-y ticks in `curves.jpg`. Use ease-out, ~6 frames.
3. **Underline swoosh.** It comes after the key phrase is complete, and has three phases:
   - It **draws on** left to right in about 8 frames (strokeDashoffset, ease-out).
   - It holds for about 0.5 s.
   - It **erases** from the left in about 8 frames.

   Example: 10.8–11.7 s ("live data problem"), `sheet_03`.
4. **Icon pop-in.** Circle icons are born from a dot (scale 0 → 1.08 → 1) in 4–6 frames (spring) and have a soft shadow.
   - They appear one after another in a 2×2 grid, about 0.35 s apart ("if you use" plus 4 icons, 0.6–3.9 s, `sheet_01`).
   - Afterwards, **dotted connector lines** grow between them.
5. **Blur dip transition (the signature move).** It ends an act and starts a new one:
   - The whole frame gets a Gaussian blur, a grey vignette darkens the edges, and the content scales up a little, in 3–4 frames.
   - On the blurred frame the content is swapped.
   - The new content un-blurs in 3–4 frames.
   - Total time is ~0.27 s.

   Seen at 8.0 s, 15.7 s (out), 97.8 s, and `text/text014_8.27s.jpg`.
6. **Hard cut + re-layout.** The scene is cut to empty bg and the kept element (the mascot) jumps to a new spot, then **glides** to its new place with ease-out over 0.5–0.7 s. The other elements are rebuilt. See `cuts/cut_f1030_34.33s.jpg`.
7. **Grow-from-nothing.** After an empty frame, the mascot appears tiny and **scales up to full size in about 10 frames** (ease-out). Its connector line grows down from it, and the next word appears. See `cuts/cut_f1168_38.93s.jpg`.
8. **Card drop.** A UI card appears with a slight scale (0.92 → 1) and fades in over 6–8 frames, with the shadow appearing at the same time. Then it **floats**: a very slow drift (pan 10–30 % over the shot, plus a small rotate of ±2–5°) until the next beat. Lists of chips arrive **one by one from the right**, staggered by ~0.35 s (Ahrefs, Apollo, ZoomInfo…; 50.6–52 s, `sheet_13`).
9. **Tree / branch.**
   - The mascot sits on top, and thin lines go **down to two or three children** (icons or cards).
   - Each line draws in about 6 frames before its child pops (`sheet_10`, 38–40 s).
   - Cards also hang from the mascot or a globe by one vertical line, like a label tag.
10. **Dashed arc pointer.** A dashed curve draws from the text toward a small character, which pops at the end of the curve (21.6–22.0 s, `sheet_06`).
11. **Comparison card.** A split card shows "Official website price $129/month" on white versus "With Glasser **$0.66**/call" on orange, with a black "vs" badge in the middle. It enters as one piece (rule 8) at 86.3 s (`sheet_22`).
12. **Alert badge.** A red triangle "!" pops onto the corner of a dark code card (scale spring, 5 frames).
13. **Text with icon bullets.** Short lines start with a black icon (phone, file), and the second line types in word by word below the first (84–86 s).
14. **CTA end.**
    - "Comment" fades in, then **"DATA"** in quotes types **letter by letter** with wide tracking (6 frames), and it is bold.
    - After that come the "and I will send you…" words.
    - Last: "make sure you Follow **InsiderForce**", with a black 3D logo (crown) and a slow push-in.
    - It ends on black for about 0.5 s.

## 4. Shot timeline (time · voice · picture)
| time | voice (approx.) | picture |
|---|---|---|
| 0.0–3.9 | "if you use…" | "if you use" types at the top, and 5 tool icons pop in a grid with dotted links |
| 4.3–8.0 | "your setup has been missing… it is the reason your agent keeps getting things wrong" | the mascot with "!" marks, and the text builds under it. Blur dip at 8.0 |
| 8.0–11.7 | "every AI agent you use right now has a live data problem" | text only, centred, plus the underline swoosh |
| 11.8–16.0 | "it reasons from training data that is months old and guesses" | the mascot hangs over a dark chat card with a "?" |
| 16.1–20.2 | "there is a tool that feeds your agent with live premium data you can actually trust" | a logo tile over the mascot, joined by a line |
| 20.2–23.2 | "most people have never seen what an agent becomes when it has it" | a people icon, the text, and a dashed arc to a detective mascot |
| 23.2–28.2 | "Glasser.AI … and there is one thing you need to know before anything else" | a website card floats, then the text |
| 28.3–38.9 | "when you ask your agent … company headcount / a domain's backlinks …" | the mascot hangs a series of **dark data cards** (price tag "≈ $0.13"), swapped every 1.5–2 s |
| 38.9–44.5 | "it genuinely cannot … it has…" | a tree: the mascot with 2 icon children, and a black label "it genuinely cannot" |
| 44.5–50.5 | "Glasser closes that gap … that skill gives it access … over 40 of the most trusted data providers in the world" | swoosh, then a big website card |
| 50.6–60.0 | "Ahrefs, Apollo, ZoomInfo, Semrush… all of them behind one key" | a stack of chips one by one, then an empty frame and italic text |
| 60–75.6 | use cases: "ask it to pull the keywords… find companies in your ICP… it comes back with…" | API cards with result cards hanging under them |
| 75.6–86.2 | "and here is the part that changes how your agent works completely… exact price before every single call… a failed call costs nothing" | the mascot over an app window, a code card with an alert, icon-bullet lines |
| 86.3–97.9 | "and pay only for what you actually use… over 1900 premium data endpoints from 40 plus…" | the price comparison card, then the website card over a globe. Blur dip at 97.8 |
| 98.0–104.4 | "Comment DATA and I will send you… make sure you follow InsiderForce" | the CTA on a plain bg, the crown logo, then black |

## 5. Sound
- Calm male VO in English, close-mic, at a steady pace of about 2.6 words/s. Each word appears on screen when it is spoken.
- Soft electronic / lo-fi music sits low under the voice. Onsets are regular, but no hard drops.
- About 35 detected SFX, almost all **soft whooshes / air sweeps** (2–5 kHz) on scene changes and card entrances, plus a few light **pops** on icon pop-ins (e.g. 4.4 s). There are no impacts, risers or glitches; the sound design is minimal.

## 6. Mapping to PayCoin (proposal only)
- **Background:** keep the flat light bg, but make it PayCoin cream (#FFF6EC → #F6EFE6) instead of grey.
- **Accent:** replace the coral with **orange #FF5E00**. Use navy #0B1A3A as the "ink" for bold words and dark cards, and a touch of gold only on the price/€ highlights.
- **Mascot:** the pixel mascot is the signature element of the reference. Its PayCoin equivalent can be the **P coin**, or a small "colis" (parcel) character in pixel or flat style. It would hang the cards (orders, suivi, statuts) on thin lines.
- **Derja text:** do the word-by-word ink-in in Arabic (RTL), with bold keywords ("**كوموند**", "**PayCoin**", "**10 ثواني**") and lighter filler words. The text re-centres while it grows.
- **App cards:**
  - real app screens (the orders list, confirmation, suivi) as floating white cards with a long soft shadow and a slow drift;
  - Converty / WooCommerce / Shopify as **chips stacked one by one**;
  - a comparison card "بلا PayCoin vs مع PayCoin" in white/orange split.
- **Transitions:** a blur dip between acts (hook → problem → solution → CTA), and inside an act, hard cut + re-layout / grow-from-nothing.
- **Sound:** soft whooshes and pops only, with calm music under the voice. This is the opposite of the "boom" style of SCR-008.
