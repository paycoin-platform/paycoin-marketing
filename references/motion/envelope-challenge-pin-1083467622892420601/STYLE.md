# Style breakdown — "100 envelope challenge, the 28th trick" (Pinterest pin 1083467622892420601)

Source: https://www.pinterest.com/pin/1083467622892420601/ (video not committed; pin title empty).
Analyzer output: `report.md`, `analysis.json`, `curves.jpg`, `sheets/`, `cuts/`, `text/`, `shots/`.

## 1. Format and rhythm
- 720x1280 (9:16), 30 fps, 24.8 s, voice-over + light music, −17.1 LUFS.
- **One continuous "explainer board"**: no hard cuts. The same paper background and the same cartoon presenter stay all the way; props come in, move, leave.
- Only 2 transitions, both a **halftone dot dip to black** (6.50–7.00 and 20.23–20.73) that splits the story in 3 chapters (problem → trick → share).
- Something moves every 0.1–0.5 s: the board is always busy, short holds of 0.3–0.6 s only.
- Small mono chapter labels top left / top right change with the chapter ("// 01 — the 28th", "DAY 23", "LEFT $15", "END OF MONTH 9/10", "SEND TO 1 FRIEND").

## 2. Style tokens
| token | value |
|---|---|
| bg | warm off-white paper #EEEDE9 / #EFEDE8 with a faint dot grid |
| ink | near-black #15130F, navy #222A38 (calendar headers, presenter jacket) |
| accent | tomato red #F93A25 / #E1645C (keyword, stamps, badges, $ amounts) |
| money | flat green #5FA77E-ish jar fill and bills, kraft brown boxes #A9744A, gold till #E2B53C |
| caption | top left (x ≈ 11 %, y ≈ 13–18 %), sans 58–75 px at 720p, black, 1–2 lines, left aligned |
| keyword | **italic serif in red** ("twenty-eighth", "cracked", "payday", "55", "3", "Send") |
| props | flat vector stickers with a thin dark outline and a soft drop shadow: tear-off calendar, envelopes with airmail stripes, money jar with tap, padlock + chain, brown box, slot-machine counter, paper plane, comment card |
| presenter | 2D cartoon avatar bottom right (≈ 30 % of height), lip-sync + hand gestures, reacts (shock lines, hands on mouth, red glow) |

## 3. Motion vocabulary
1. **Caption word by word, left aligned** — each word fades in grey then turns black in ~3 frames; the keyword writes in red italic serif; the whole line is replaced (not scrolled) at each new phrase. Strip `text/text024_1.60s.jpg`.
2. **Tear-off calendar flip** — the old page flies up-right with a rotation (~0.25 s), the next number is under it; days 21→28 in 2 s (≈ 0.25 s per day), the target day turns red with a red header. Sheet 1 (0–2.3 s), sheet 5 (17.8–18.2 s).
3. **Halftone dot dip** — dots grow from the edges over 5 frames, full black 2 frames, dots shrink over 6 frames on the next chapter (6.50–7.00). Strip `cuts/cut_f203_6.77s.jpg`.
4. **Jar draining / filling** — green level slides down/up over 0.5–0.8 s, bills spill from the tap; big red "$15" + "LEFT" pill pops.
5. **Number punch** — the amount ("$80", "$55") pops 1.6× in red with a white card, holds 0.2 s, then shrinks into its slot; a dashed red line links it to the jar (comparison).
6. **Stamp slam** — red rubber stamp ("COVERED", "END OF MONTH", "BEFORE THE 28TH") lands from 1.3× to 1× in 3 frames, slight rotation, with a little dust.
7. **Arc fan of envelopes** — #1…#10 fly out one by one into an arc, a green coin/badge with the amount on each, then they sum into the till counter that rolls $00 → $55.
8. **Padlock unlocks** — chain + lock on the #100 envelope, the lock drops and bounces off (8.0–8.5 s) when "cracked it".
9. **Presenter reactions** — shock lines, hands on mouth, red glow behind the head on bad news; thumbs up on good news.
10. **Send flow (CTA)** — card with a "Send" button, cursor taps, paper plane flies on a dashed path to "your friend" card, "2 of you" chip.

## 4. Shot timeline
| t | voice | picture |
|---|---|---|
| 0.0–2.3 | The hundred envelope challenge, on the twenty-eighth. | 100 ENVELOPE CHALLENGE sign, envelopes fan, calendar 21→28 |
| 2.8–6.5 | 15 bucks left, and today's envelope says 80. Ouch. | jar drains to $15 LEFT; envelope #80 slides in; $80 punch; presenter shocked |
| 6.5–7.0 | — | halftone dip |
| 7.0–8.4 | Someone in our comments cracked it. | comment card "big ones on payday", #100 locked, lock falls |
| 8.5–12.1 | Do the big envelopes right after payday, while the money's actually there, | jar full; #100 #99 #98 drop into "PAYDAY" box; calendar 31→1 red; "COVERED" stamp |
| 12.2–14.4 | and save the small ones for the end of the month. | small envelopes arc into "END OF MONTH" box; 28TH flag |
| 14.6–17.1 | Your 10 smallest add up to 55 dollars. | arc #1…#10 with coins, till rolls to $55, stamp |
| 17.2–20.2 | So on the 28th, grab envelope 3. Keep going. | calendar 27→28 red, claw picks #3, "#3 = $3", $15→$12, "KEEP GOING" |
| 20.2–20.7 | — | halftone dip |
| 20.7–24.7 | Send this to the friend doing it with you before their 28th hits. | Send button + cursor, paper plane to "your friend", calendar 25→28, "BEFORE THE 28TH" stamp |

## 5. Sound
- Voice on top, soft music bed with small rhythmic hits.
- SFX few and short: whoosh 3.04, 4.37; click 6.37 (before the dip); pop 8.47 (lock), 14.70 (arc). Calendar flips and stamps get tiny paper/pop sounds under the music.

## 6. PayCoin mapping (proposal only)
- Swap the paper white for PayCoin cream #F7F2EA, red keyword for orange #FF5E00 (red stays for problems: "Double", "Annulée"), navy for calendar headers, a touch of gold for the till counter.
- Keep one continuous board per video, 2 halftone dips for the chapters (problème → solution → CTA).
- Props that fit PayCoin: tear-off calendar (jours de livraison, fin du mois), carton colis instead of envelopes, compteur (caisse) that rolls the COD amount, stamps "CONFIRMÉE", "LIVRÉE", "DOUBLE".
- The cartoon presenter needs a character design (or the client's mascot) — to decide with the user.
- CTA "Commenti …" / "Save" with the cursor + paper plane flow.
