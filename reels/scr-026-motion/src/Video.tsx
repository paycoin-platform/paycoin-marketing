import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {Abs, Brand, IcAlert, IcPhone, PayLogo} from './kit';
import {DURATION, F, FPS, K, clamp, lerp, mix, ramp, spr, useT} from './theme';
import {toNew, toOld} from './timemap';

/*
 * SCR-026 · "Zouz colis" — base style: references/motion/digital-templates-pin-1125548131922616118
 * (hard cuts, navy <-> cream, one big widget per scene, caption top centre word by word + orange keyword pill)
 * + ~30 % of references/motion/finance-onboarding-ui-pin-599682506661853707
 * (3 screens linked by one orange ribbon, button press -> 3D tilt swipe -> rebuild) in Body 2 and the CTA.
 * Silences of the voice are cut (timemap.ts); every time below is in ORIGINAL voice time.
 */


/* ================= caption ================= */
type W = [string, number, ('pill' | 'red')?];
type Phrase = {at: number; end: number; w: W[]};

const B = [0, 5.57, 10.39, 13.84, 16.98, 23.98, 27.3, DURATION];
const NAVY = '#0A1329';
const NCARD = '#14213F';
const CREAM = K.cream;
const INK = '#141B30';
const GREEN = '#1FA45B';
const KRAFT = '#C8925E';
const SHADOW_D = '0 30px 70px rgba(0,0,0,0.45), 0 6px 16px rgba(0,0,0,0.25)';
const SHADOW_L = '0 26px 60px rgba(11,20,48,0.13), 0 6px 16px rgba(11,20,48,0.07)';

const pin = (t: number, at: number, d = 0.14) => ramp(t, at, at + d);
const popS = (t: number, at: number) => 0.9 + 0.1 * pin(t, at);
const shake = (t: number, a: number, b: number, amp = 6) => (t > a && t < b ? Math.sin(t * 75) * amp * (1 - ramp(t, b - 0.12, b)) : 0);

const Pop: React.FC<{at: number; x: number; y: number; dy?: number; until?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, x, y, dy = 0, until = 99, children, style}) => {
  const t = useT();
  if (t < at || t > until) return null;
  const p = pin(t, at);
  return (
    <Abs x={x} y={y + (1 - p) * dy} style={{opacity: p, transform: `scale(${popS(t, at)})`, ...style}}>
      {children}
    </Abs>
  );
};

const PHRASES: Phrase[] = [
  {at: 0.0, end: 1.7, w: [['Ya khouya,', 0.0], ['3adit', 0.58], ['commande wahda..', 0.98, 'pill']]},
  {at: 1.72, end: 3.3, w: [['chbih', 1.72], ['el livreur', 2.22], ['jeyni', 2.6], ['b zouz?!', 2.82, 'red']]},
  {at: 3.82, end: 5.57, w: [['hedha lklem', 3.82], ['li 9alou', 4.36], ['lclient mte3na', 4.84, 'pill']]},
  {at: 6.14, end: 7.92, w: [['Nafs el client', 6.14], ['kharjoulou', 6.74], ['zouz cmandet', 7.08, 'red']]},
  {at: 8.3, end: 10.39, w: [['yekhi khallest', 8.3], ['livraison', 9.18, 'pill'], ['w retour', 9.46, 'red'], ['men jibek!', 9.9]]},
  {at: 10.83, end: 12.0, w: [['Fel Excel', 10.83], ['w les appels,', 11.5]]},
  {at: 12.04, end: 13.84, w: [['ma tfi9ch', 12.04], ['bel commandes', 12.54], ['li t3awdou.', 13.16, 'red']]},
  {at: 14.2, end: 16.0, w: [['Ama chouf', 14.2], ['ki yetsajlou', 14.8], ['fi blasa wahda', 15.32, 'pill']]},
  {at: 16.02, end: 16.98, w: [['9bal', 16.02], ['el confirmation.', 16.28, 'pill']]},
  {at: 17.55, end: 20.13, w: [['Converty,', 17.55], ['WooCommerce', 17.98], ['w ay plateforme okhra', 18.68]]},
  {at: 20.13, end: 21.12, w: [['fi', 20.13], ['liste wahda.', 20.2, 'pill']]},
  {at: 21.13, end: 22.7, w: [['Nafs el noumrou', 21.13], ['w el produit?', 21.56, 'red']]},
  {at: 22.72, end: 23.98, w: [['PayCoin', 22.72, 'pill'], ['tnabbhek', 23.1], ['toul!', 23.62]]},
  {at: 24.45, end: 25.9, w: [['Colis wahed,', 24.45, 'pill'], ['livraison wahda,', 25.0, 'pill']]},
  {at: 25.92, end: 27.3, w: [['w flousek', 25.92], ['teb9a fi jibek.', 26.6, 'pill']]},
  {at: 27.52, end: 28.66, w: [['Ekteb', 27.52], ['ECOMTIPS', 28.06, 'pill']]},
  {at: 28.68, end: DURATION, w: [['fel commentaire', 28.68], ['w tab3ouna.', 29.28, 'pill']]},
];

const Caption: React.FC<{dark: boolean}> = ({dark}) => {
  const t = useT();
  const ph = PHRASES.find((p) => t >= p.at && t < p.end);
  if (!ph) return null;
  const fin = dark ? '#FFFFFF' : INK;
  const ghost = dark ? '#5B6685' : '#B9B4AA';
  return (
    <div style={{position: 'absolute', left: 70, width: 940, top: 230, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', rowGap: 14, fontFamily: F.ui}}>
      {ph.w.map(([w, at, kind], i) => {
        if (t < at) return null;
        const p = ramp(t, at, at + 0.1);
        const base: React.CSSProperties = {fontSize: 62, fontWeight: 800, letterSpacing: -1, margin: '0 11px', whiteSpace: 'nowrap', display: 'inline-block'};
        if (kind) {
          const bg = kind === 'red' ? K.red : K.orange;
          const pp = ramp(t, at, at + 0.13);
          return (
            <span key={i} style={{...base, color: '#fff', background: bg, borderRadius: 14, padding: '2px 16px 6px', opacity: pp, transform: `scale(${0.88 + 0.12 * pp})`, boxShadow: `0 8px 24px ${bg}55`}}>
              {w}
            </span>
          );
        }
        return (
          <span key={i} style={{...base, color: mix(ghost, fin, p), transform: `translateY(${(1 - p) * 4}px)`}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

const Label: React.FC<{y: number; at: number; dark?: boolean; children: React.ReactNode}> = ({y, at, dark, children}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: dark ? '#7F8BAA' : '#9C968B', opacity: pin(t, at)}}>
      {children}
    </div>
  );
};


/* ================= drawn props ================= */
const Colis: React.FC<{w?: number; label?: string; tint?: string}> = ({w = 300, label, tint}) => (
  <div style={{width: w, height: w * 0.78, position: 'relative'}}>
    <div style={{position: 'absolute', inset: 0, background: tint ?? KRAFT, borderRadius: w * 0.05, boxShadow: '0 20px 34px rgba(0,0,0,0.3), inset 0 -10px 0 rgba(0,0,0,0.08)'}} />
    <div style={{position: 'absolute', left: '42%', width: '16%', top: 0, bottom: 0, background: 'rgba(255,255,255,0.35)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: '18%', background: 'rgba(0,0,0,0.08)', borderRadius: `${w * 0.05}px ${w * 0.05}px 0 0`}} />
    {label && <div style={{position: 'absolute', left: '8%', bottom: '12%', background: '#fff', borderRadius: 6, padding: `${w * 0.015}px ${w * 0.035}px`, fontFamily: F.mono, fontSize: w * 0.085, color: INK, whiteSpace: 'nowrap'}}>{label}</div>}
  </div>
);
const Check: React.FC<{s: number; on?: number; c?: string}> = ({s, on = 1, c = GREEN}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={11} fill={mix('#D9D5CC', c, on)} />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" strokeWidth={2.8} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${on} 1`} />
  </svg>
);
const XMark: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={11} fill={K.red} />
    <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" />
  </svg>
);
const Person: React.FC<{s: number; c?: string}> = ({s, c = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={8} r={4.5} fill={c} />
    <path d="M3.5 22c0-5 3.8-8 8.5-8s8.5 3 8.5 8z" fill={c} />
  </svg>
);
const Store: React.FC<{s: number; c?: string}> = ({s, c = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9 L4.5 4 H19.5 L21 9 Z" />
    <path d="M3 9 c0 1.6 1.3 2.6 3 2.6 s3-1 3-2.6 c0 1.6 1.3 2.6 3 2.6 s3-1 3-2.6 c0 1.6 1.3 2.6 3 2.6 s3-1 3-2.6" />
    <path d="M5 12 V20 H19 V12 M10 20 V15 H14 V20" />
  </svg>
);
const Bell: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z" fill={c} />
    <path d="M10 21a2 2 0 0 0 4 0" fill={c} />
  </svg>
);
const Wallet: React.FC<{s: number; c?: string}> = ({s, c = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <rect x={2.5} y={6} width={19} height={14} rx={3} fill={c} />
    <path d="M5 6l10-3 1.5 3" fill={c} />
    <rect x={14} y={11} width={7.5} height={4.5} rx={2} fill={K.gold} />
  </svg>
);
const Coin: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 80 80">
    <circle cx={40} cy={40} r={37} fill="#E7A92F" />
    <circle cx={40} cy={40} r={30} fill="#F7C95C" stroke="#D99A22" strokeWidth={3} />
    <text x={40} y={48} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={22} fill="#9A6510">DT</text>
  </svg>
);
const Cursor: React.FC<{s?: number; press?: number}> = ({s = 80, press = 0}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{transform: `scale(${1 - press * 0.15})`, filter: 'drop-shadow(0 6px 10px rgba(11,20,48,0.35))'}}>
    <path d="M4 2.5l15 9.2-6.6 1.4 3.8 7.1-3 1.5-3.7-7.2L4.6 19z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);
const IcExcel: React.FC<{s: number}> = ({s}) => (
  <div style={{width: s, height: s, borderRadius: s * 0.2, background: '#1D7044', color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: s * 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>X</div>
);

/** door scene shared by the hook and the payoff */
const Door: React.FC<{open: number; children?: React.ReactNode}> = ({open, children}) => (
  <div style={{width: 420, height: 760, position: 'relative', perspective: 1000}}>
    <div style={{position: 'absolute', inset: 0, background: '#E6DFD3', borderRadius: '26px 26px 0 0', boxShadow: SHADOW_D}} />
    <div style={{position: 'absolute', left: 32, right: 32, top: 32, bottom: 0, background: '#F3D9B5', borderRadius: '14px 14px 0 0', overflow: 'hidden'}}>{children}</div>
    <div style={{position: 'absolute', left: 32, right: 32, top: 32, bottom: 0, background: '#8C5A3C', borderRadius: '14px 14px 0 0', transformOrigin: '0 50%', transform: `rotateY(${-72 * open}deg)`, boxShadow: 'inset 0 0 0 10px rgba(0,0,0,0.08)'}}>
      <div style={{position: 'absolute', right: 34, top: '52%', width: 26, height: 26, borderRadius: 13, background: '#F2B33D'}} />
    </div>
  </div>
);

/* ================= S1 · hook (navy) 0–5.57 ================= */
/* 0–2.2 : the order ticket (1 commande) — stamp, glitch-duplicate, zoom-through into the door scene */
const Ticket: React.FC<{id: string; ghost?: boolean}> = ({id, ghost}) => {
  const t = useT();
  const row = (at: number): React.CSSProperties => ({opacity: ghost ? 1 : pin(t, at), transform: `translateX(${ghost ? 0 : (1 - ramp(t, at, at + 0.18)) * -30}px)`});
  return (
    <div style={{width: 700, fontFamily: F.ui, filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.5))'}}>
      <div style={{background: K.orange, borderRadius: '34px 34px 0 0', padding: '30px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff'}}>
        <span style={{fontWeight: 800, fontSize: 46}}>Commande</span>
        <span style={{fontFamily: F.mono, fontSize: 44}}>{id}</span>
      </div>
      <div style={{background: '#fff', padding: '34px 40px 50px', display: 'flex', flexDirection: 'column', gap: 26, position: 'relative'}}>
        <div style={{...row(0.28), display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{width: 96, height: 96, borderRadius: 24, background: '#FFF1E6', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Colis w={64} />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontWeight: 800, fontSize: 40, color: INK}}>Montre</div>
            <div style={{fontWeight: 600, fontSize: 28, color: '#8B93A7'}}>Ines Gharbi · 2100100742</div>
          </div>
        </div>
        <div style={{...row(0.58), height: 3, background: 'repeating-linear-gradient(90deg,#DDD8CF 0 14px,transparent 14px 26px)'}} />
        <div style={{...row(0.58), display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 36, color: INK}}>
          <span>Quantité</span>
          <span style={{fontFamily: F.mono}}>x1</span>
        </div>
        <div style={{...row(0.98), display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 36, color: INK}}>
          <span>Paiement</span>
          <span style={{background: '#FFF1E6', color: K.orange, borderRadius: 12, padding: '2px 16px', fontWeight: 800}}>COD</span>
        </div>
      </div>
      {/* zigzag tear */}
      <svg width={700} height={30} viewBox="0 0 700 30" style={{display: 'block', marginTop: -1}}>
        <path d={'M0 0 ' + Array.from({length: 20}).map((_, i) => `L${i * 35 + 17.5} 26 L${(i + 1) * 35} 0`).join(' ') + ' Z'} fill="#fff" />
      </svg>
    </div>
  );
};

const HookTicket: React.FC = () => {
  const t = useT();
  const enter = spr(t, 0.0, 13, 150);
  const zoom = ramp(t, 1.98, 2.22, 'in');
  const glitch = t >= 1.72 && t < 2.0;
  const gx = glitch ? (Math.floor(t * 60) % 3 - 1) * 14 : 0;
  const stampP = spr(t, 1.3, 9, 260);
  const ghostP = ramp(t, 1.72, 1.95, 'out');
  const sh = shake(t, 1.3, 1.5, 10) + shake(t, 1.72, 1.98, 7);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ramp(t, 2.08, 2.22), transform: `scale(${1 + zoom * 2.2})`, transformOrigin: '540px 1150px'}}>
      {/* radial burst behind */}
      <div style={{position: 'absolute', left: 540 - 600, top: 1150 - 600, width: 1200, height: 1200, borderRadius: 600, background: 'radial-gradient(circle, rgba(255,94,0,0.28) 0%, rgba(255,94,0,0) 62%)', transform: `scale(${0.4 + 0.6 * enter})`}} />
      {[0, 1].map((k) => {
        const r = ramp(t, 0.05 + k * 0.12, 0.7 + k * 0.12);
        return <div key={k} style={{position: 'absolute', left: 540 - 450, top: 1150 - 450, width: 900, height: 900, borderRadius: 450, border: `6px solid ${K.orange}`, opacity: (1 - r) * 0.6, transform: `scale(${0.5 + r * 0.8})`}} />;
      })}
      {/* ghost duplicate that slides out from behind on "chbih" */}
      {t >= 1.72 && (
        <Abs x={540 + ghostP * 150} y={1150 + ghostP * 70} style={{transform: `rotate(${4 + ghostP * 6}deg)`, opacity: 0.9}}>
          <div style={{filter: 'saturate(0.85)'}}>
            <Ticket id="#3112" ghost />
          </div>
        </Abs>
      )}
      <Abs x={540 + sh + gx} y={1150 + (1 - enter) * 900} style={{transform: `perspective(1600px) rotateX(${(1 - enter) * 35}deg) rotate(${-4 + (1 - enter) * -10}deg)`}}>
        <div style={{position: 'relative'}}>
          {glitch && (
            <>
              <div style={{position: 'absolute', inset: 0, transform: 'translateX(-12px)', mixBlendMode: 'screen', opacity: 0.7, filter: 'hue-rotate(160deg)'}}>
                <Ticket id="#3102" ghost />
              </div>
              <div style={{position: 'absolute', inset: 0, transform: 'translateX(12px)', mixBlendMode: 'screen', opacity: 0.5, filter: 'hue-rotate(-40deg)'}}>
                <Ticket id="#3102" ghost />
              </div>
            </>
          )}
          <Ticket id="#3102" />
          {/* stamp "1 commande" lands on "wahda" */}
          {t >= 1.3 && (
            <div style={{position: 'absolute', right: -60, top: 120, width: 230, height: 230, borderRadius: 120, border: `10px solid ${K.orange}`, background: 'rgba(255,255,255,0.92)', color: K.orange, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, transform: `rotate(14deg) scale(${2.2 - 1.2 * stampP})`, opacity: Math.min(1, stampP * 1.5), boxShadow: '0 16px 40px rgba(255,94,0,0.35)'}}>
              <span style={{fontSize: 110, lineHeight: 1}}>1</span>
              <span style={{fontSize: 30, letterSpacing: 3}}>SEULE</span>
            </div>
          )}
        </div>
      </Abs>
      {/* glitch scan bars */}
      {glitch &&
        [0, 1, 2].map((k) => (
          <div key={k} style={{position: 'absolute', left: 0, width: 1080, top: 700 + ((Math.floor(t * 30) * (k + 3) * 97) % 900), height: 18 + k * 10, background: k === 1 ? 'rgba(229,72,77,0.55)' : 'rgba(255,255,255,0.25)'}} />
        ))}
    </div>
  );
};

/* 2.1–5.57 : door, livreur with TWO parcels */
const S1: React.FC = () => {
  const t = useT();
  const open = ramp(t, 2.2, 2.6, 'out');
  const lift = (i: number) => spr(t, 2.82 + i * 0.12, 10, 200);
  const inP = ramp(t, 2.05, 2.3, 'out');
  return (
    <>
      <Label y={470} at={0.05} dark>TALABT MRIYOUL WAHED... ZOUZ COLIS?!</Label>
      {t < 2.22 && <HookTicket />}
      {t >= 2.05 && (
        <div style={{position: 'absolute', inset: 0, opacity: inP, transform: `scale(${0.8 + 0.2 * inP})`, transformOrigin: '540px 1150px'}}>
          <Abs x={330} y={1120}>
            <Door open={open}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', opacity: ramp(t, 2.35, 2.6)}}>
                <Person s={300} c="#2B3557" />
              </div>
            </Door>
          </Abs>
          {/* confused client */}
          {t >= 2.6 && (
            <Abs x={330} y={675} style={{transform: `scale(${spr(t, 2.6, 9, 230)}) rotate(${Math.sin(t * 6) * 6}deg)`}}>
              <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 130, color: K.orange, textShadow: '0 8px 24px rgba(0,0,0,0.5)'}}>?!</div>
            </Abs>
          )}
          {/* livreur holding two identical COD parcels */}
          <Abs x={800 + (1 - ramp(t, 2.2, 2.55, 'out')) * 400} y={1140}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
              <div style={{width: 170, height: 170, borderRadius: 90, background: NCARD, border: `5px solid ${K.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_D}}>
                <Person s={110} c="#fff" />
              </div>
              <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff', marginBottom: 14}}>Livreur</div>
              {[0, 1].map((i) => (
                <div key={i} style={{transform: `translateY(${(1 - lift(i)) * 30}px) scale(${0.9 + 0.1 * lift(i)}) rotate(${i ? 3 : -3}deg)`, marginTop: i ? -30 : 0, opacity: t < 2.82 && i === 1 ? 0 : 1}}>
                  <Colis w={260} label={i ? 'COD #3112' : 'COD #3102'} />
                </div>
              ))}
            </div>
          </Abs>
          {t >= 2.82 && (
            <Abs x={960} y={1260} style={{transform: `scale(${spr(t, 2.95, 9, 240)}) rotate(10deg)`}}>
              <div style={{background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 54, borderRadius: 18, padding: '6px 22px', boxShadow: `0 12px 30px ${K.red}66`}}>x2</div>
            </Abs>
          )}
        </div>
      )}
      {/* "hedha lklem li 9alou lclient mte3na" : quote card */}
      {t >= 3.82 && (
        <Abs x={540} y={1760} style={{transform: `scale(${spr(t, 3.82, 10, 220)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, background: NCARD, borderRadius: 24, padding: '14px 28px', fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#AEB8D3', boxShadow: SHADOW_D, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: F.serif, fontSize: 70, color: K.orange, lineHeight: 0.6}}>“</span>
            9ossa 7a9i9iya mta3 client
          </div>
        </Abs>
      )}
    </>
  );
};

/* ================= S2 · intensifier (cream) 5.57–10.39 : two parcels leave, second comes back ================= */
const S2: React.FC = () => {
  const t = useT();
  const go = (i: number) => ramp(t, 6.74 + i * 0.34, 7.4 + i * 0.34, 'inout');
  const back = ramp(t, 9.46, 10.0, 'inout');
  const path = (p: number): [number, number] => [lerp(220, 860, p), 1080 - Math.sin(p * Math.PI) * 160];
  return (
    <>
      <Label y={470} at={5.6}>2 COMMANDES = LIVRAISON + RETOUR MEN JIBEK</Label>
      <Pop at={5.6} x={200} y={1080}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <div style={{width: 200, height: 200, borderRadius: 50, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_L}}>
            <Store s={120} />
          </div>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: INK}}>Store mte3ek</div>
        </div>
      </Pop>
      <Pop at={6.14} x={880} y={1080}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <div style={{width: 200, height: 200, borderRadius: 100, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_L}}>
            <Person s={120} />
          </div>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: INK}}>Nafs el client</div>
        </div>
      </Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: pin(t, 6.6, 0.3)}}>
        <path d="M 300 1080 Q 540 760 780 1080" stroke="#D8D2C7" strokeWidth={6} strokeDasharray="16 14" fill="none" />
      </svg>
      {[0, 1].map((i) => {
        if (t < 6.74 + i * 0.34) return null;
        const p = i === 1 ? go(1) * (1 - back) : go(0);
        const [x, y] = path(p);
        const ret = i === 1 && t >= 9.46;
        return (
          <Abs key={i} x={x} y={y - 120} style={{transform: `scale(${0.6 + 0.4 * pin(t, 6.74 + i * 0.34)})`}}>
            <div style={{position: 'relative'}}>
              <Colis w={170} label={i ? '#3112' : '#3102'} tint={ret ? '#D98A7A' : undefined} />
              {ret && (
                <div style={{position: 'absolute', right: -40, top: -40, transform: `scale(${spr(t, 9.46, 9, 240)})`}}>
                  <XMark s={80} />
                </div>
              )}
            </div>
          </Abs>
        );
      })}
      {/* cost card: livraison + retour men jibek */}
      <Pop at={9.18} x={540} y={1560}>
        <div style={{width: 820, borderRadius: 30, background: '#fff', boxShadow: SHADOW_L, padding: '28px 36px', fontFamily: F.ui, display: 'flex', flexDirection: 'column', gap: 18}}>
          {[
            ['Livraison #3112', 9.18, '#141B30'],
            ['Retour #3112', 9.46, K.red],
          ].map(([l, at, c], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: pin(t, at as number), transform: `translateY(${(1 - pin(t, at as number)) * 14}px)`}}>
              <Wallet s={56} c={c as string} />
              <span style={{fontWeight: 800, fontSize: 40, color: c as string, flex: 1}}>{l}</span>
              <span style={{fontWeight: 800, fontSize: 40, color: K.red}}>− men jibek</span>
            </div>
          ))}
        </div>
      </Pop>
      {/* coins leaving */}
      {[0, 1, 2].map((i) =>
        t >= 9.9 + i * 0.1 ? (
          <Abs key={i} x={260 + i * 40} y={1460 - (t - 9.9 - i * 0.1) * 500} style={{opacity: 1 - ramp(t, 10.1 + i * 0.1, 10.39)}}>
            <Coin s={70} />
          </Abs>
        ) : null,
      )}
    </>
  );
};

/* ================= S3 · body 1 (navy) 10.39–13.84 : messy Excel + phone ================= */
const ROWS = [
  ['Anis B.', '21040711', 'Montre'],
  ['Ines Gharbi', '2100100742', 'Montre'],
  ['Amal F.', '22102226', 'Sac'],
  ['Karim J.', '21010113', 'Casque'],
  ['Rim H.', '24103398', 'Montre'],
  ['Nour B.', '21002968', 'Parfum'],
  ['Sami T.', '25100371', 'Sac'],
  ['Ines Gharbi', '2100100742', 'Montre'],
  ['Yassine D.', '21002597', 'Casque'],
];
const S3: React.FC = () => {
  const t = useT();
  const scroll = interpolate(t, [10.5, 12.9], [0, 140], {...clamp, easing: (x) => x * (2 - x)});
  const found = t >= 13.16;
  const flash = found ? 0.6 + 0.4 * Math.cos((t - 13.16) * 14) : 0;
  return (
    <>
      <Label y={470} at={10.45} dark>EXCEL W FAWDHA = DOUBLE COMMANDES MKHABYA</Label>
      <Pop at={10.45} x={540} y={1150}>
        <div style={{width: 940, height: 1020, borderRadius: 28, background: '#fff', boxShadow: SHADOW_D, overflow: 'hidden', fontFamily: F.ui, position: 'relative'}}>
          <div style={{height: 90, background: '#1D7044', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 16, color: '#fff'}}>
            <div style={{width: 46, height: 46, borderRadius: 10, background: '#fff', color: '#1D7044', fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>X</div>
            <span style={{fontWeight: 800, fontSize: 32}}>commandes_final_v4.xlsx</span>
          </div>
          <div style={{display: 'flex', height: 62, alignItems: 'center', background: '#F1F3F1', borderBottom: '2px solid #DADFDB', fontWeight: 800, fontSize: 24, color: '#6B7280', letterSpacing: 2}}>
            <span style={{width: 70, textAlign: 'center'}}>#</span>
            <span style={{width: 330, paddingLeft: 16}}>CLIENT</span>
            <span style={{width: 290}}>NOUMROU</span>
            <span style={{flex: 1}}>PRODUIT</span>
          </div>
          <div style={{position: 'relative', height: 868, overflow: 'hidden'}}><div style={{transform: `translateY(${-scroll}px)`}}>
            {ROWS.map(([n, ph, pr], i) => {
              const dup = i === 1 || i === 7;
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', height: 96, borderBottom: '2px solid #ECEFEC', fontSize: 32, fontWeight: 700, color: INK, position: 'relative', background: dup && found ? `rgba(229,72,77,${0.12 * flash})` : undefined}}>
                  <span style={{width: 70, textAlign: 'center', color: '#9CA3AF', fontSize: 24}}>{i + 2}</span>
                  <span style={{width: 330, paddingLeft: 16}}>{n}</span>
                  <span style={{width: 290, fontFamily: F.mono, fontSize: 30}}>{ph}</span>
                  <span style={{flex: 1}}>{pr}</span>
                  {dup && found && <div style={{position: 'absolute', inset: 4, border: `5px solid ${K.red}`, borderRadius: 12, opacity: flash}} />}
                </div>
              );
            })}
          </div></div>
          {found && (
            <svg width={940} height={1020} style={{position: 'absolute', inset: 0}}>
              <path d={`M 30 ${152 + 96 * 1 + 48 - scroll} C -20 ${400 - scroll}, -20 ${700 - scroll}, 30 ${152 + 96 * 7 + 48 - scroll}`} stroke={K.red} strokeWidth={6} strokeDasharray="14 12" fill="none" opacity={pin(t, 13.2)} />
            </svg>
          )}
        </div>
      </Pop>
      {/* phone ringing non-stop */}
      {t >= 11.5 && (
        <Abs x={900} y={660} style={{transform: `scale(${spr(t, 11.5, 10, 220)}) rotate(${Math.sin(t * 40) * 10}deg)`}}>
          <div style={{width: 140, height: 140, borderRadius: 74, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 14px rgba(31,164,91,0.25), 0 16px 40px rgba(0,0,0,0.4)'}}>
            <IcPhone s={70} c="#fff" />
          </div>
        </Abs>
      )}
      {found && (
        <Abs x={540} y={1730} style={{transform: `scale(${spr(t, 13.2, 9, 240)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 42, borderRadius: 22, padding: '12px 30px', boxShadow: `0 12px 30px ${K.red}66`, whiteSpace: 'nowrap'}}>
            <IcAlert s={46} c="#fff" /> Ma tfi9ch biha!
          </div>
        </Abs>
      )}
    </>
  );
};

/* ================= S4 · rehook (cream) 13.84–16.98 : whip-pan into the real recording ================= */
const S4: React.FC = () => {
  const t = useT();
  const whip = ramp(t, 13.84, 14.12, 'out');
  const blur = (1 - whip) * 40;
  return (
    <>
      <Label y={470} at={14.0}>NAFS EL CLIENT, AMA FI PAYCOIN E-COM ✓</Label>
      <Abs x={lerp(1700, 540, whip)} y={1150} style={{filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
        <div style={{position: 'relative'}}>
          <div style={{width: 760, height: 1180, borderRadius: 50, overflow: 'hidden', boxShadow: SHADOW_L, background: '#fff', border: '10px solid #141B30'}}>
            <OffthreadVideo src={staticFile('app/list.mp4')} muted style={{width: 740, height: 1315, objectFit: 'cover', marginTop: -30}} />
          </div>
          {t >= 15.32 && (
            <div style={{position: 'absolute', left: -40, top: -36, transform: `scale(${spr(t, 15.32, 10, 220)})`, display: 'flex', alignItems: 'center', gap: 12, background: K.orange, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 36, borderRadius: 20, padding: '10px 24px', boxShadow: '0 10px 26px rgba(255,94,0,0.45)'}}>
              <PayLogo size={44} /> 1 liste
            </div>
          )}
          {t >= 16.28 && (
            <div style={{position: 'absolute', right: -40, bottom: 60, transform: `scale(${spr(t, 16.28, 10, 220)})`, display: 'flex', alignItems: 'center', gap: 12, background: '#fff', color: INK, fontFamily: F.ui, fontWeight: 800, fontSize: 34, borderRadius: 20, padding: '10px 24px', boxShadow: SHADOW_L}}>
              <Check s={40} /> 9bal el confirmation
            </div>
          )}
        </div>
      </Abs>
    </>
  );
};

/* ================= S5 · body 2 (cream) 16.98–23.98 : onboarding-UI carousel (≈30 % move) ================= */
const CardShell: React.FC<{title: string; sub: string; btn: number; children: React.ReactNode}> = ({title, sub, btn, children}) => (
  <div style={{width: 640, height: 1060, borderRadius: 46, background: '#fff', boxShadow: SHADOW_L, overflow: 'hidden', position: 'relative', fontFamily: F.ui}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 700, overflow: 'hidden'}}>{children}</div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 740}}>
      <div style={{fontWeight: 800, fontSize: 56, color: INK, letterSpacing: -1}}>{title}</div>
      <div style={{fontWeight: 600, fontSize: 30, color: '#8B93A7', marginTop: 10}}>{sub}</div>
    </div>
    {/* "next" button: black -> orange on press (ref move 1) */}
    <div style={{position: 'absolute', left: 320 - 52, bottom: 50, width: 104, height: 104, borderRadius: lerp(52, 28, btn), background: mix('#111111', K.orange, btn), border: `5px solid ${mix('#FFFFFF', '#4CC9A4', btn)}`, boxShadow: `0 0 0 ${10 * btn}px rgba(255,94,0,0.15)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.1 * Math.sin(btn * Math.PI)})`}}>
      <svg width={40} height={40} viewBox="0 0 24 24">
        <path d="M9 5l7 7-7 7" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </div>
);


const SW = [21.13, 22.72];
const S5: React.FC = () => {
  const t = useT();
  const pos = (lag: number) => ramp(t, SW[0] - 0.05 + lag, SW[0] + 0.4 + lag) + ramp(t, SW[1] - 0.05 + lag, SW[1] + 0.4 + lag);
  const press = (k: number) => (k < 2 ? ramp(t, SW[k] - 0.18, SW[k] - 0.06) : 0);
  const tiltOf = (lag: number) =>
    SW.reduce((acc, s) => acc + ramp(t, s + lag, s + 0.2 + lag) * (1 - ramp(t, s + 0.25 + lag, s + 0.5 + lag)), 0) * 12;
  const GAP = 700;
  const STORES: [string, number][] = [
    ['converty', 17.55],
    ['woocommerce', 17.98],
    ['store', 18.68],
  ];
  const dupOn = t >= 21.56;
  const cards = [
    {
      title: '1 liste',
      sub: 'Converty, WooCommerce w ay plateforme',
      body: (
        <div style={{position: 'absolute', inset: 0, background: '#FFF4EC'}}>
          <Img src={staticFile('app/list.png')} style={{position: 'absolute', width: 640, left: 0, top: -230 * (640 / 1080)}} />
          <div style={{position: 'absolute', left: 20, right: 20, bottom: 20, display: 'flex', gap: 14, justifyContent: 'center'}}>
            {STORES.map(([n, at], i) => (
              <div key={i} style={{width: 180, height: 90, borderRadius: 20, background: '#fff', boxShadow: SHADOW_L, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pin(t, at), transform: `translateY(${(1 - ramp(t, at, at + 0.3, 'out')) * 80}px)`}}>
                {n === 'store' ? (
                  <div style={{display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 24, color: INK}}>
                    <Store s={40} /> +
                  </div>
                ) : (
                  <Brand name={n} h={n === 'woocommerce' ? 36 : 50} />
                )}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Duplicate ⚠️',
      sub: 'Même numéro + produit (24h)',
      body: (
        <div style={{position: 'absolute', inset: 0, background: '#FFF4EC'}}>
          {['card_orig', 'card_dup'].map((c, i) => (
            <div key={c} style={{position: 'absolute', left: 16, top: 60 + i * 300, width: 608}}>
              <Img src={staticFile(`app/${c}.png`)} style={{width: 608, display: 'block', filter: 'drop-shadow(0 10px 18px rgba(11,20,48,0.12))'}} />
              {dupOn && <div style={{position: 'absolute', left: 79, top: 73, width: 118, height: 30, borderRadius: 8, border: `4px solid ${K.red}`, opacity: pin(t, 21.6 + i * 0.08)}} />}
              {dupOn && i === 1 && <div style={{position: 'absolute', inset: -4, borderRadius: 26, border: `6px solid ${K.red}`, opacity: 0.6 + 0.4 * Math.cos((t - 21.56) * 14)}} />}
            </div>
          ))}
          {dupOn && (
            <div style={{position: 'absolute', right: 20, top: 360, transform: `scale(${spr(t, 21.7, 9, 240)})`, display: 'flex', alignItems: 'center', gap: 10, background: K.red, color: '#fff', fontWeight: 800, fontSize: 30, borderRadius: 16, padding: '8px 18px', boxShadow: `0 10px 24px ${K.red}66`}}>
              <IcAlert s={34} c="#fff" /> 24h
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Tnabbhek toul',
      sub: '9bal ma tconfirmi',
      body: (
        <div style={{position: 'absolute', inset: 0, background: '#FFF4EC'}}>
          <Img src={staticFile('app/status.png')} style={{position: 'absolute', width: 640 * 1.15, left: -60, top: -60}} />
          <div style={{position: 'absolute', left: 30, right: 30, top: 470, transform: `scale(${t >= 22.9 ? spr(t, 22.9, 9, 240) : 0})`, background: '#fff', borderRadius: 24, border: `4px solid ${K.red}`, boxShadow: '0 20px 40px rgba(229,72,77,0.3)', padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 16}}>
            <IcAlert s={56} />
            <div>
              <div style={{fontWeight: 800, fontSize: 32, color: K.red}}>Commande t3awdet!</div>
              <div style={{fontWeight: 600, fontSize: 24, color: '#8B93A7'}}>#3112 = #3102 · 2100100742</div>
            </div>
          </div>
        </div>
      ),
    },
  ];
  const cur = ramp(t, 22.95, 23.3, 'inout');
  return (
    <>
      <Pop at={17.0} x={540} y={540}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: F.ui}}>
          <PayLogo size={70} />
          <span style={{fontWeight: 800, fontSize: 46, color: INK, whiteSpace: 'nowrap'}}>PayCoin E-com</span>
        </div>
      </Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: pin(t, 17.0, 0.3)}}>
        <path d={`M ${-900 - pos(0) * 220} 1250 C ${-200 - pos(0) * 220} 1000, ${700 - pos(0) * 220} 1500, ${2000 - pos(0) * 220} 1080`} stroke={K.orange} strokeWidth={150} fill="none" strokeLinecap="round" opacity={0.95} />
      </svg>
      {cards.map((c, i) => {
        const lag = i * 0.05;
        const x = 540 + (i - pos(lag)) * GAP;
        const p = pin(t, 17.05 + i * 0.08, 0.16);
        return (
          <Abs key={i} x={x} y={1190} style={{opacity: p, transform: `perspective(1600px) rotateY(${-tiltOf(lag)}deg) rotateZ(${-tiltOf(lag) * 0.15}deg) scale(${(0.9 + 0.1 * p) * (Math.abs(x - 540) < 10 ? 1 : 0.94)})`}}>
            <CardShell title={c.title} sub={c.sub} btn={press(i)}>
              {c.body}
            </CardShell>
          </Abs>
        );
      })}
      {t >= 22.9 && (
        <Abs x={lerp(900, 640, cur)} y={lerp(1700, 1290, cur)}>
          <Cursor s={90} />
        </Abs>
      )}
    </>
  );
};

/* ================= S6 · payoff (navy) 23.98–27.3 : same door, one parcel, paid ================= */
const S6: React.FC = () => {
  const t = useT();
  const open = ramp(t, 24.1, 24.45, 'out');
  const give = ramp(t, 25.0, 25.5, 'inout');
  const pay = ramp(t, 25.92, 26.5, 'inout');
  return (
    <>
      <Label y={470} at={24.05} dark>COLIS WAHED ✓ LIVRAISON WAHDA ✓</Label>
      <Pop at={24.0} x={300} y={1060}>
        <Door open={open}>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'center', opacity: ramp(t, 24.3, 24.6)}}>
            <Person s={300} c="#2B3557" />
          </div>
        </Door>
      </Pop>
      <Abs x={lerp(780, 420, give)} y={lerp(1060, 1180, give)} style={{opacity: pin(t, 24.45)}}>
        <Colis w={240} label="COD #3102" />
      </Abs>
      {t >= 25.5 && (
        <Abs x={300} y={680} style={{transform: `scale(${spr(t, 25.5, 9, 240)})`}}>
          <div style={{fontSize: 120}}>
            <Check s={140} />
          </div>
        </Abs>
      )}
      {/* coin goes into the wallet */}
      {t >= 25.92 && (
        <Abs x={lerp(380, 820, pay)} y={lerp(1000, 900, pay) - Math.sin(pay * Math.PI) * 140} style={{opacity: 1 - ramp(t, 26.45, 26.6)}}>
          <Coin s={90} />
        </Abs>
      )}
      <Pop at={25.92} x={820} y={920}>
        <div style={{width: 190, height: 190, borderRadius: 100, background: NCARD, border: `5px solid ${t > 26.5 ? GREEN : K.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${t > 26.5 ? 50 : 0}px ${GREEN}66, ${SHADOW_D}`, transform: `scale(${1 + 0.08 * (t > 26.5 ? 1 - ramp(t, 26.5, 26.8) : 0)})`}}>
          <Wallet s={110} c="#fff" />
        </div>
      </Pop>
      {/* split graphic: 1 parcel, 1 delivery */}
      <div style={{position: 'absolute', left: 90, top: 1560, width: 900, display: 'flex', gap: 30}}>
        {[
          ['1 colis', 24.45],
          ['1 livraison', 25.0],
          ['Flousek fi jibek', 26.6],
        ].map(([l, at], i) => (
          <div key={i} style={{flex: 1, height: 150, borderRadius: 26, background: NCARD, boxShadow: SHADOW_D, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: pin(t, at as number), transform: `scale(${popS(t, at as number)})`}}>
            <Check s={52} on={ramp(t, at as number, (at as number) + 0.2)} />
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: '#fff', whiteSpace: 'nowrap'}}>{l}</span>
          </div>
        ))}
      </div>
    </>
  );
};

/* ================= S7 · CTA (cream) 27.3–30.8 : phone with Orders CRM + comment / follow (≈30 % move) ================= */
const S7: React.FC = () => {
  const t = useT();
  const word = 'ECOMTIPS';
  const n = Math.max(0, Math.min(8, Math.floor((t - 28.06) / 0.06) + 1));
  const cP = ramp(t, 28.68, 28.8);
  const fP = ramp(t, 29.28, 29.4);
  const btn = (p: number, icon: React.ReactNode) => (
    <div style={{width: 120, height: 120, borderRadius: lerp(60, 32, p), background: mix('#111111', K.orange, p), border: `6px solid ${mix('#FFFFFF', '#4CC9A4', p)}`, boxShadow: `0 0 0 ${12 * p}px rgba(255,94,0,0.15)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.1 * Math.sin(p * Math.PI)})`}}>{icon}</div>
  );
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: pin(t, 27.35, 0.3)}}>
        <path d={`M -200 ${1300 - ramp(t, 27.35, 27.9) * 60} C 200 1080, 800 1600, 1300 1160`} stroke={K.orange} strokeWidth={140} fill="none" strokeLinecap="round" />
      </svg>
      {/* phone showing the Orders CRM */}
      <Pop at={27.35} x={330} y={1080}>
        <div style={{width: 460, height: 860, borderRadius: 54, background: INK, padding: 14, boxShadow: SHADOW_L, transform: `perspective(1400px) rotateY(${10 * (1 - ramp(t, 27.4, 27.9))}deg)`}}>
          <div style={{width: '100%', height: '100%', borderRadius: 42, overflow: 'hidden', background: '#fff'}}>
            <Img src={staticFile('app/list.png')} style={{width: 432, marginTop: -10}} />
          </div>
        </div>
      </Pop>
      {/* comment card */}
      <Pop at={27.52} x={790} y={900} dy={30}>
        <div style={{width: 420, borderRadius: 36, background: '#fff', boxShadow: SHADOW_L, padding: '30px 26px', fontFamily: F.ui, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <div style={{fontWeight: 800, fontSize: 30, letterSpacing: 4, color: '#9C968B'}}>EKTEB</div>
          <div style={{width: '100%', height: 96, borderRadius: 24, background: K.orange, color: '#fff', fontWeight: 800, fontSize: 58, letterSpacing: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: t >= 28.55 ? '0 0 50px rgba(255,94,0,0.55)' : undefined}}>
            {word.slice(0, t >= 28.06 ? n : 0)}
            {t < 28.55 && <span style={{width: 6, height: 60, background: '#fff', marginLeft: 6, opacity: Math.floor(t * 4) % 2 ? 1 : 0.2}} />}
          </div>
          {btn(cP, <svg width={56} height={56} viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="#fff" /></svg>)}
          <div style={{fontWeight: 800, fontSize: 34, color: INK}}>fel commentaire</div>
        </div>
      </Pop>
      <Pop at={29.28} x={790} y={1420} dy={30}>
        <div style={{width: 420, borderRadius: 36, background: '#fff', boxShadow: SHADOW_L, padding: '24px 26px', fontFamily: F.ui, display: 'flex', alignItems: 'center', gap: 22}}>
          {btn(fP, <div style={{transform: `rotate(${t > 29.3 && t < 30 ? Math.sin(t * 40) * 14 : 0}deg)`}}><Bell s={60} /></div>)}
          <div>
            <div style={{fontWeight: 800, fontSize: 44, color: INK}}>Follow</div>
            <div style={{fontFamily: F.mono, fontSize: 28, color: K.orange}}>@PayCoin</div>
          </div>
        </div>
      </Pop>
      {/* pointing down to comments */}
      {t >= 28.68 && (
        <Abs x={790} y={1680 + Math.sin(t * 8) * 14} style={{opacity: pin(t, 28.68)}}>
          <svg width={90} height={90} viewBox="0 0 24 24">
            <path d="M12 3v16M5 12l7 7 7-7" stroke={K.orange} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Abs>
      )}
    </>
  );
};

/* ================= sound ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  // S1 doorbell + record scratch
  ['woosh_air_deep', 0.0, 0.6, 0.8],
  ['pop_alert', 0.12, 0.5],
  ['plastic_click', 0.28, 0.5],
  ['plastic_click', 0.58, 0.5],
  ['plastic_click', 0.98, 0.5],
  ['stamp_wood', 1.3, 0.8],
  ['buzz_short', 1.72, 0.45, 0.3],
  ['tick_fast', 1.75, 0.4, 0.25],
  ['woosh_quick', 2.0, 0.6, 0.6],
  ['doorbell', 2.15, 0.45, 1.3],
  ['record_stop', 2.75, 0.65, 1.0],
  ['pop_alert', 2.95, 0.5],
  ['bubble_pop', 3.82, 0.45],
  // S2 error buzz
  ['woosh_quick', 5.57, 0.6, 0.8],
  ['woosh_quick', 6.74, 0.4, 0.6],
  ['woosh_quick', 7.08, 0.4, 0.6],
  ['pop_alert', 9.18, 0.5],
  ['woosh_quick', 9.46, 0.4, 0.6],
  ['buzz_wrong', 9.5, 0.5, 0.8],
  ['coins_clink', 9.9, 0.45, 0.6],
  // S3 phone ring
  ['woosh_quick', 10.39, 0.6, 0.8],
  ['ring_office', 11.5, 0.5],
  ['ring_office', 12.55, 0.4],
  ['buzz_short', 13.16, 0.45, 0.5],
  // S4 whip whoosh
  ['woosh_air_deep', 13.78, 0.75, 0.9],
  ['long_pop', 15.32, 0.5],
  ['check_box', 16.28, 0.6],
  // S5 alert ping
  ['woosh_quick', 16.98, 0.5, 0.8],
  ['long_pop', 17.0, 0.5],
  ['plastic_click', 17.55, 0.7],
  ['plastic_click', 17.98, 0.7],
  ['plastic_click', 18.68, 0.7],
  ['snap_tap', 20.2, 0.5],
  ['plastic_click', 20.95, 0.8],
  ['woosh_quick', 21.1, 0.45, 0.6],
  ['chime_crystal', 21.56, 0.5, 1.2],
  ['plastic_click', 22.54, 0.8],
  ['woosh_quick', 22.7, 0.45, 0.6],
  ['pop_alert', 22.9, 0.7],
  ['ding_attn', 22.95, 0.45, 1.0],
  // S6 chime
  ['woosh_quick', 23.98, 0.6, 0.8],
  ['doorbell', 24.0, 0.3, 1.2],
  ['check_box', 24.45, 0.5],
  ['check_box', 25.0, 0.5],
  ['chime_bell', 25.5, 0.55, 1.5],
  ['coin_drop', 26.45, 0.5],
  // S7 pop
  ['woosh_quick', 27.3, 0.6, 0.8],
  ['long_pop', 27.35, 0.5],
  ...Array.from({length: 8}).map((_, i) => ['type_soft', 28.06 + i * 0.06, 0.45] as Cue),
  ['plastic_click', 28.68, 0.8],
  ['bubble_pop', 28.72, 0.5],
  ['plastic_click', 29.28, 0.8],
  ['ding_attn', 29.32, 0.45, 1.2],
];

const SFX_GAIN = 0.6;
const Sfx: React.FC = () => (
  <>
    {CUES.map(([n, at, v, dur], i) => (
      <Sequence key={i} from={Math.round(toNew(at) * FPS)} durationInFrames={dur ? Math.round(dur * FPS) : undefined} layout="none">
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v * SFX_GAIN} />
      </Sequence>
    ))}
  </>
);


/* ================= main ================= */
const SCENES = [S1, S2, S3, S4, S5, S6, S7];
const BG = [NAVY, CREAM, NAVY, CREAM, CREAM, NAVY, CREAM];
export const Video: React.FC = () => {
  const t = useT();
  const i = Math.max(0, B.findIndex((b, k) => t >= b && t < B[k + 1]));
  const dark = BG[i] !== CREAM;
  const Scene = SCENES[i];
  return (
    <AbsoluteFill style={{background: BG[i], fontFamily: F.ui}}>
      <div style={{position: 'absolute', top: 96, width: 1080, textAlign: 'center', fontFamily: F.mono, fontSize: 26, color: dark ? '#4A5578' : '#B3AB9E'}}>app.paycoin.uno</div>
      <Scene />
      <Caption dark={dark} />
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(toOld(f / FPS), [0, 0.4, 29.6, DURATION], [0.22, 0.26, 0.28, 0], clamp)} />
      <Sfx />
    </AbsoluteFill>
  );
};
