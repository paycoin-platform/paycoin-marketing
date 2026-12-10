# SCR-011 · motion graphics ("40 commandet fel nhar")

Style: `references/motion/digital-machine-pin-1102256077590956096/STYLE.md` in PayCoin colours
(navy + orange top glow / cream, 5-frame cross-dissolve between dark and light scenes, top caption word by word with keyword in orange, slow camera drift, card pops, cursor taps).

| # | time | bg | picture |
|---|---|---|---|
| 1 Hook | 0–4.5 | dark | POV phone ringing (3 calls), WhatsApp bubbles, unread counter 0→40, sticky notes |
| 2 Intensifier | 4.5–8.68 | light | browser with 15 tabs, Meta Ads Manager untouched, call pops on screen, clock 50% appels |
| 3 Body | 8.68–14.35 | dark | old orders, rapid switch Converty → Shopify → other platform → notebook "Chkoun kalamt?" |
| 4 Rehook | 14.35–17.5 | light | phone put down, papers pushed aside, tabs close → PayCoin E-com (music beat drop) |
| 5 Body 2 | 17.5–22.98 | dark | real app PRD-01: order list, status pills, double order flagged + toast |
| 6 Payoff | 22.98–26.26 | light | coffee, list left (Pending → Confirmed), Meta Ads clean right |
| 7 CTA | 26.26–29.6 | dark | clean orders list, thumb taps save, Follow @paycoin |

Audio: voice enhanced to −11.5 LUFS; music Mixkit "Lo-Fi 01" (#763) delayed 0.35 s so its beat comes back at 14.45 s; SFX Mixkit (new: clock 1059/1063, buzzer 948/2966, chimes 1108/1106/3108).
Overlays on app frames (status rings, duplicate card, toast, Confirmed pill) are drawn, the app frames are real.
Render: `npx remotion render src/index.ts SCR011 out/scr011.mp4`, then the alimiter pass into `final/`.
