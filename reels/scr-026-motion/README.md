# SCR-026 · "Zouz colis" (motion graphics)

Remotion 4, 1080x1920, 30 fps. Voice: SCR-026 voice-over, processed to ≈ −9.5 LUFS, silences cut (30.06 s → 28.09 s).

- **Style:** `references/motion/digital-templates-pin-1125548131922616118`. Hard cuts, navy ↔ cream, one big widget per scene, caption word by word with an orange/red keyword pill.
- **About 30 % of** `references/motion/finance-onboarding-ui-pin-599682506661853707`, in Body 2 (S5) and the CTA (S7): 3 cards on one orange ribbon, a black → orange button press, then a 3D tilt swipe.
- **Silence cut:** `src/timemap.ts` lists the pauses in the original voice time. Every scene, caption and SFX time is written in the original time. `useT()` converts the frame to original time, and `Sfx` converts back with `toNew`.

| # | Old time (s) | Scene |
|---|---|---|
| S1 | 0–5.57 | Hook (navy): 0–2.2 s order ticket #3102 (stamp "1 SEULE" on "wahda", glitch + ghost copy #3112 on "chbih", zoom-through); then the door, client, livreur with 2 identical COD parcels #3102 / #3112, x2. Doorbell + record stop. |
| S2 | 5.57–10.39 | Store → same client, 2 parcels leave, the 2nd one comes back with a red X; livraison + retour men jibek. Error buzz. |
| S3 | 10.39–13.84 | Messy Excel, phone ringing; the 2 identical rows (Ines Gharbi 2100100742) are flagged too late. |
| S4 | 13.84–16.98 | Whip-pan into the real PRD-01 Orders list recording (`public/app/list.mp4`). Whoosh. |
| S5 | 16.98–23.98 | PayCoin E-com: 3 cards (1 liste with the Converty / WooCommerce / any-store logos → duplicate flag on the same number + product, 24h → alert before confirmation). Alert ping. |
| S6 | 23.98–27.3 | Payoff (navy): one parcel delivered, the client pays, the coin goes into the wallet. Chime. |
| S7 | 27.3–30.8 | CTA: Orders CRM on a phone, ECOMTIPS typed, comment and follow buttons pressed. Pop. |

## Render

```bash
npx remotion render src/index.ts SCR026 out/SCR-026.mp4 --concurrency=4 --log=error
ffmpeg -i out/SCR-026.mp4 -c:v copy -af "alimiter=limit=0.84:level=disabled" -c:a aac -b:a 256k "final/SCR-026 - motion graphics.mp4"
```

Sources: SFX from Mixkit (free licence), including the doorbell (Mixkit 109). Music: Mixkit 767.
