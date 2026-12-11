# SCR-025 · motion graphics ("Colis m3alle9")

Base style: `references/motion/digital-templates-pin-1125548131922616118/STYLE.md` (hard cuts, navy ↔ cream, one big widget
per scene, caption top centre word by word + orange keyword pill, red pill for problems), plus ~30 % of
`references/motion/finance-onboarding-ui-pin-599682506661853707/STYLE.md` (3 screens linked by one orange ribbon,
button press black → orange, 3D tilt swipe, staggered cards) in Body 2 and the CTA. No character.

| # | time | bg | widget |
|---|---|---|---|
| 1 Hook | 0–4.42 | navy | tear-off calendar JOUR 1→4 + clock, lonely parcel, "Win el colis?!" |
| 2 Intensifier | 4.42–9.35 | cream | dark client phone (0 notification), scooter brakes at the door, call, door slams, X + REFUS! |
| 3 Body 1 | 9.35–14.2 | navy | Livreur / Client angry bubbles, "Enti" buried under ? and red parcels, zoom-through |
| 4 Rehook | 14.2–17.95 | grey spotlight | record stop, grey parcel, "Confirmée" tag, tracking path to "?", radar "Suivi : ?" |
| 5 Body 2 | 17.95–22.85 | cream | PayCoin E-com: 3 screens + ribbon — Confirmation (real Confirm order sheet), Packaging (drawn), Suivi (real list + radar); press → swipe on each word; step tracker |
| 6 Payoff | 22.85–27.6 | navy | Livreur ↔ PayCoin ↔ Client lines, "Livré ✓", return-rate bar drops (no figures) |
| 7 CTA | 27.6–31.3 | cream | PayCoin E-com card, Save (bookmark) and Follow @PayCoin (bell) with ribbon + button press |

App frames: `sheet.png`, `list.png` (GV-PRD-01). Audio: voice −9.5 LUFS; music Mixkit #765 at −20 LUFS (drops on the
record stop 14.1–17.9); SFX ×0.6, new Mixkit: 704 record stop, 194 door slam, 2726 scooter decelerating; final −9.5 LUFS. Voice silences shortened to 0.22–0.35 s (src/timemap.ts): 31.3 s → 28.1 s, motion keeps its old timings through toOld().
