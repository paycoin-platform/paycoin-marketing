import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {Abs, IcAlert, IcPhone, PayLogo} from './kit';
import {DURATION, F, FPS, K, clamp, lerp, mix, ramp, spr, useT} from './theme';
import {toNew, toOld} from './timemap';

/*
 * SCR-025 · "Colis m3alle9" — base style: references/motion/digital-templates-pin-1125548131922616118
 * (hard cuts, navy <-> cream, one big widget per scene, caption top centre word by word + orange keyword pill)
 * + ~30 % of references/motion/finance-onboarding-ui-pin-599682506661853707
 * (3 screens linked by one orange ribbon, button press -> 3D tilt swipe -> rebuild) in Body 2 and the CTA.
 */

const B = [0, 4.42, 9.35, 14.2, 17.95, 22.85, 27.6, DURATION];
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

/* ================= caption ================= */
type W = [string, number, ('pill' | 'red')?];
type Phrase = {at: number; end: number; w: W[]};
const PHRASES: Phrase[] = [
  {at: 0.0, end: 1.68, w: [['El colis', 0.0], ['ya93ad', 0.36], ['3 ayem', 0.6, 'red'], ['fel livraison,', 1.04]]},
  {at: 1.7, end: 4.42, w: [['ma tfi9', 1.7], ['ken', 2.48], ['ki yechki', 2.88], ['el client.', 3.18, 'pill']]},
  {at: 4.55, end: 6.0, w: [['Client', 4.59], ['ma kalmouch', 5.06, 'red'], ['l livreur,', 5.56]]},
  {at: 6.02, end: 9.35, w: [['ki wselou', 6.02], ['w kalmou...', 6.8], ['ma 9ablouch!', 7.76, 'red']]},
  {at: 9.39, end: 11.96, w: [['El livreur', 9.39], ['7aja,', 9.86], ['el client', 10.42], ['haja okhra,', 11.04, 'pill']]},
  {at: 11.98, end: 14.2, w: [['w ma ta3refch', 11.98], ['9adech men colis', 12.58], ['m3alle9.', 13.34, 'red']]},
  {at: 14.25, end: 15.62, w: [['Ama ba3d', 14.25], ['el confirmation,', 14.96, 'pill']]},
  {at: 15.64, end: 17.95, w: [['chkoun', 15.64], ['ytaba3', 16.62], ['el colis?', 16.88, 'pill']]},
  {at: 17.97, end: 19.48, w: [['PayCoin E-com', 17.97, 'pill'], ['tetlhalek', 18.86]]},
  {at: 19.5, end: 21.18, w: [['bel', 19.5], ['confirmation,', 19.6, 'pill'], ['el packaging,', 20.32, 'pill']]},
  {at: 21.2, end: 22.85, w: [['w ttaba3', 21.2], ['kol colis.', 21.96, 'pill']]},
  {at: 22.92, end: 25.3, w: [['W zid', 22.92], ['tnasse9', 23.56, 'pill'], ['bin el livreur', 23.9], ['w el client,', 24.56]]},
  {at: 25.34, end: 27.6, w: [['hakka', 25.34], ['ton9os', 25.98], ['nesbet el retour.', 26.44, 'pill']]},
  {at: 27.86, end: 29.5, w: [['Save', 27.86, 'pill'], ['el video,', 28.26], ['w taba3na', 28.76, 'pill']]},
  {at: 29.54, end: DURATION, w: [['bech ma yfoutek', 29.54], ['chay.', 30.14]]},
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
const Colis: React.FC<{w?: number; grey?: number; label?: string}> = ({w = 300, grey = 0, label}) => (
  <div style={{width: w, height: w * 0.78, position: 'relative', filter: `grayscale(${grey}) brightness(${1 - grey * 0.25})`}}>
    <div style={{position: 'absolute', inset: 0, background: KRAFT, borderRadius: w * 0.05, boxShadow: '0 24px 40px rgba(0,0,0,0.35), inset 0 -10px 0 rgba(0,0,0,0.08)'}} />
    <div style={{position: 'absolute', left: '42%', width: '16%', top: 0, bottom: 0, background: '#E6C79A'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: '18%', background: 'rgba(0,0,0,0.08)', borderRadius: `${w * 0.05}px ${w * 0.05}px 0 0`}} />
    {label && <div style={{position: 'absolute', left: '8%', bottom: '12%', background: '#fff', borderRadius: 6, padding: `${w * 0.012}px ${w * 0.03}px`, fontFamily: F.mono, fontSize: w * 0.07, color: INK}}>{label}</div>}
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
const Scooter: React.FC<{s: number; c?: string}> = ({s, c = INK}) => (
  <svg width={s} height={s * 0.75} viewBox="0 0 64 48">
    <rect x={30} y={6} width={20} height={16} rx={3} fill={K.orange} />
    <path d="M10 34 H40 L46 24 H54" stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 34 L20 22 H34" stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={12} cy={38} r={7} fill="none" stroke={c} strokeWidth={4} />
    <circle cx={50} cy={38} r={7} fill="none" stroke={c} strokeWidth={4} />
    <path d="M54 24 V16 H58" stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" />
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
const Bookmark: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M6 3h12v18l-6-4.5L6 21z" fill={c} />
  </svg>
);
const Radar: React.FC<{s: number; t: number; c?: string}> = ({s, t, c = K.orange}) => (
  <svg width={s} height={s} viewBox="0 0 48 48">
    {[20, 13, 6].map((r) => (
      <circle key={r} cx={24} cy={24} r={r} fill="none" stroke={c} strokeWidth={2} opacity={0.5} />
    ))}
    <path d={`M24 24 L${24 + 20 * Math.cos(t * 4)} ${24 + 20 * Math.sin(t * 4)}`} stroke={c} strokeWidth={3} strokeLinecap="round" />
    <circle cx={33} cy={17} r={3} fill={c} />
  </svg>
);
const Cursor: React.FC<{s?: number; press?: number}> = ({s = 80, press = 0}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{transform: `scale(${1 - press * 0.15})`, filter: 'drop-shadow(0 6px 10px rgba(11,20,48,0.35))'}}>
    <path d="M4 2.5l15 9.2-6.6 1.4 3.8 7.1-3 1.5-3.7-7.2L4.6 19z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

/* ================= S1 · hook (navy) 0–4.42 ================= */
const S1: React.FC = () => {
  const t = useT();
  const flips = [0.36, 0.9, 1.4, 1.9];
  const day = flips.filter((f) => t >= f).length || 1;
  const last = flips[Math.max(0, day - 1)];
  const flip = ramp(t, last, last + 0.18, 'inout');
  const red = day === 4;
  return (
    <>
      <Label y={470} at={0.05} dark>COLIS M3ALLE9 4 IYEM?</Label>
      {/* tear-off calendar */}
      <Pop at={0.05} x={540} y={700}>
        <div style={{width: 300, height: 290, borderRadius: 30, background: '#fff', boxShadow: SHADOW_D, overflow: 'hidden', fontFamily: F.ui, position: 'relative', perspective: 800}}>
          <div style={{height: 78, background: red ? K.red : K.orange, color: '#fff', fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: 4}}>JOUR</div>
          <div style={{height: 212, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 160, color: red ? K.red : INK, letterSpacing: -6}}>{day}</div>
          {t >= 0.36 && flip < 1 && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 78, height: 212, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 160, color: INK, transformOrigin: '50% 0', transform: `rotateX(${flip * 110}deg) translateY(${-flip * 40}px)`, opacity: 1 - flip, boxShadow: '0 10px 20px rgba(0,0,0,0.2)'}}>
              {day - 1}
            </div>
          )}
        </div>
      </Pop>
      {/* clock chip */}
      <Pop at={0.2} x={810} y={600}>
        <div style={{width: 120, height: 120, borderRadius: 70, background: NCARD, boxShadow: SHADOW_D, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={80} height={80} viewBox="0 0 24 24">
            <circle cx={12} cy={12} r={9.5} fill="none" stroke="#fff" strokeWidth={2} />
            <path d={`M12 12 L${12 + 6.5 * Math.sin(t * 9)} ${12 - 6.5 * Math.cos(t * 9)}`} stroke={K.orange} strokeWidth={2.2} strokeLinecap="round" />
            <path d={`M12 12 L${12 + 4 * Math.sin(t * 1.2)} ${12 - 4 * Math.cos(t * 1.2)}`} stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
          </svg>
        </div>
      </Pop>
      {/* lonely parcel in a dim warehouse */}
      <div style={{position: 'absolute', left: 540 - 420, top: 1000, width: 840, height: 640, background: 'radial-gradient(ellipse 50% 55% at 50% 60%, rgba(255,190,120,0.16), rgba(255,190,120,0) 70%)', opacity: pin(t, 0.1, 0.4)}} />
      <div style={{position: 'absolute', left: 140, top: 1530, width: 800, height: 8, borderRadius: 4, background: '#1C2A4D', opacity: pin(t, 0.1)}} />
      <Pop at={0.15} x={540} y={1380}>
        <div style={{transform: `translateX(${shake(t, 2.88, 3.4, 5)}px)`}}>
          <Colis w={340} label="#3111" />
        </div>
      </Pop>
      {/* dust days */}
      {[0.9, 1.4, 1.9].map((at, i) =>
        t >= at ? (
          <div key={i} style={{position: 'absolute', left: 340 + i * 150, top: 1180 - (t - at) * 30, fontFamily: F.mono, fontSize: 30, color: '#5B6685', opacity: 1 - ramp(t, at + 0.6, at + 1.2)}}>
            +1j
          </div>
        ) : null,
      )}
      {/* client complains */}
      {t >= 2.88 && (
        <Abs x={760} y={1090} style={{transform: `scale(${spr(t, 2.88, 10, 220)})`}}>
          <div style={{background: K.red, color: '#fff', borderRadius: '30px 30px 6px 30px', padding: '20px 30px', fontFamily: F.ui, fontWeight: 800, fontSize: 40, boxShadow: `0 16px 40px ${K.red}66`, display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap'}}>
            <IcAlert s={44} c="#fff" />
            Win el colis?!
          </div>
        </Abs>
      )}
      {t >= 3.18 && (
        <Abs x={900} y={1250} style={{transform: `scale(${spr(t, 3.18, 10, 220)})`}}>
          <div style={{width: 96, height: 96, borderRadius: 50, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_D}}>
            <Person s={60} />
          </div>
        </Abs>
      )}
    </>
  );
};

/* ================= S2 · intensifier (cream) 4.42–9.35 ================= */
const S2: React.FC = () => {
  const t = useT();
  const drive = ramp(t, 6.0, 6.75, 'out');
  const slam = ramp(t, 7.9, 8.02, 'in');
  return (
    <>
      <Label y={500} at={4.5}>MA JAH 7ATA KHBAR → REFUS!</Label>
      {/* client phone: dark, nothing */}
      <Pop at={4.6} x={300} y={1080}>
        <div style={{width: 400, height: 780, borderRadius: 60, background: INK, padding: 16, boxShadow: SHADOW_L}}>
          <div style={{width: '100%', height: '100%', borderRadius: 46, background: '#0B0F1C', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: F.ui}}>
            <div style={{fontFamily: F.mono, fontSize: 64, color: '#3A4566'}}>12:40</div>
            <div style={{width: 120, height: 120, borderRadius: 60, background: '#161D33', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
              <Bell s={64} c="#3A4566" />
            </div>
            <div style={{fontWeight: 800, fontSize: 34, color: '#56617F'}}>0 notification</div>
            <div style={{fontWeight: 700, fontSize: 26, color: '#3A4566', textAlign: 'center', padding: '0 30px'}}>Ma kalmouch 7ad</div>
          </div>
        </div>
      </Pop>
      {/* door */}
      <Pop at={4.7} x={790} y={1080}>
        <div style={{width: 380, height: 700, position: 'relative', perspective: 900}}>
          <div style={{position: 'absolute', inset: 0, background: '#E6DFD3', borderRadius: '24px 24px 0 0', boxShadow: SHADOW_L}} />
          <div style={{position: 'absolute', left: 30, right: 30, top: 30, bottom: 0, background: '#2A2F45', borderRadius: '14px 14px 0 0'}} />
          <div style={{position: 'absolute', left: 30, right: 30, top: 30, bottom: 0, background: '#8C5A3C', borderRadius: '14px 14px 0 0', transformOrigin: '0 50%', transform: `rotateY(${lerp(-62, 0, slam)}deg)`, boxShadow: 'inset 0 0 0 10px rgba(0,0,0,0.08)'}}>
            <div style={{position: 'absolute', right: 34, top: '52%', width: 26, height: 26, borderRadius: 13, background: '#F2B33D'}} />
          </div>
        </div>
      </Pop>
      {/* scooter arrives */}
      {t >= 6.0 && (
        <Abs x={lerp(1250, 790, drive)} y={1500} style={{transform: `rotate(${(1 - drive) * -3 + shake(t, 6.7, 6.9, 2)}deg)`}}>
          <div style={{background: '#fff', borderRadius: 40, padding: '18px 30px', boxShadow: SHADOW_L, display: 'flex', alignItems: 'center', gap: 16}}>
            <Scooter s={150} />
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: INK}}>Livreur</span>
          </div>
        </Abs>
      )}
      {/* calling */}
      {t >= 6.8 && t < 7.9 && (
        <Abs x={790} y={760} style={{transform: `scale(${spr(t, 6.8, 10, 220)}) rotate(${Math.sin(t * 40) * 8}deg)`}}>
          <div style={{width: 110, height: 110, borderRadius: 60, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_L}}>
            <IcPhone s={56} c="#fff" />
          </div>
        </Abs>
      )}
      {/* refus */}
      {t >= 7.98 && (
        <Abs x={790} y={1030} style={{transform: `scale(${spr(t, 7.98, 9, 240)})`}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
            <XMark s={180} />
            <div style={{background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 56, borderRadius: 18, padding: '6px 30px', transform: 'rotate(-6deg)', boxShadow: `0 12px 30px ${K.red}66`}}>REFUS!</div>
          </div>
        </Abs>
      )}
    </>
  );
};

/* ================= S3 · body 1 (navy) 9.35–14.2 : chaos + zoom-through ================= */
const BUBBLES: [number, 'L' | 'R', string, number][] = [
  [9.39, 'L', 'Client ma yjawebch!', 0],
  [10.42, 'R', 'Livreur ma jech!', 1],
  [11.04, 'L', 'Adresse ghalta!', 2],
  [11.42, 'R', 'Ma 3andich flous!', 3],
];
const QS = Array.from({length: 22}).map((_, i) => ({
  at: 11.98 + i * 0.075,
  x: 540 + Math.sin(i * 2.3) * (120 + (i % 5) * 40),
  y: 1330 + Math.cos(i * 1.7) * 90 - (i % 4) * 34,
  rot: Math.sin(i * 3.1) * 25,
  q: i % 3 !== 2,
}));

const S3: React.FC = () => {
  const t = useT();
  const zoom = ramp(t, 13.85, 14.2, 'in');
  const sc = 1 + zoom * 5;
  return (
    <AbsoluteFill style={{transform: `scale(${sc})`, transformOrigin: '540px 1290px', filter: zoom > 0 ? `blur(${zoom * 10}px)` : undefined, opacity: 1 - zoom * 0.6}}>
      <Label y={480} at={9.4} dark>CHNOWA M3ALLE9?</Label>
      {/* courier & client nodes */}
      {[
        [220, 'Livreur', <Scooter s={120} c="#fff" />],
        [860, 'Client', <Person s={90} c="#fff" />],
      ].map(([x, l, ic], i) => (
        <Pop key={i} at={9.4 + i * 0.1} x={x as number} y={760}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `translateY(${Math.sin(t * 9 + i) * (t > 9.39 && t < 12 ? 4 : 0)}px)`}}>
            <div style={{width: 190, height: 190, borderRadius: 100, background: NCARD, border: `4px solid ${K.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_D}}>{ic}</div>
            <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: '#fff'}}>{l}</div>
          </div>
        </Pop>
      ))}
      {/* angry bubbles bouncing */}
      {BUBBLES.map(([at, side, txt, k]) => {
        if (t < at) return null;
        const p = spr(t, at, 8, 240);
        const fromL = side === 'L';
        return (
          <Abs key={k} x={fromL ? 420 + k * 8 : 660 - k * 8} y={980 + k * 70} style={{transform: `scale(${p}) rotate(${fromL ? -4 : 4}deg)`, opacity: 1 - ramp(t, 12.4, 12.8) * 0.5}}>
            <div style={{background: '#fff', borderRadius: fromL ? '28px 28px 28px 6px' : '28px 28px 6px 28px', border: `4px solid ${K.red}`, padding: '12px 24px', fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: K.red, whiteSpace: 'nowrap', boxShadow: SHADOW_D}}>{txt}</div>
          </Abs>
        );
      })}
      {/* merchant buried */}
      <Pop at={9.5} x={540} y={1450}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <div style={{width: 170, height: 170, borderRadius: 90, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_D}}>
            <Store s={100} />
          </div>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff'}}>Enti</div>
        </div>
      </Pop>
      {QS.map((q, i) => {
        if (t < q.at) return null;
        const p = spr(t, q.at, 9, 260);
        return (
          <Abs key={i} x={q.x} y={q.y} style={{transform: `scale(${p}) rotate(${q.rot}deg)`}}>
            {q.q ? (
              <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 96, color: K.red, textShadow: '0 6px 20px rgba(0,0,0,0.5)'}}>?</div>
            ) : (
              <div style={{width: 92, height: 72, borderRadius: 10, background: K.red, boxShadow: '0 8px 20px rgba(0,0,0,0.4)', position: 'relative'}}>
                <div style={{position: 'absolute', left: '42%', width: '16%', top: 0, bottom: 0, background: 'rgba(255,255,255,0.4)'}} />
              </div>
            )}
          </Abs>
        );
      })}
      {t >= 12.58 && (
        <Abs x={540} y={1720} style={{transform: `scale(${spr(t, 12.58, 10, 220)})`}}>
          <div style={{background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 42, borderRadius: 20, padding: '10px 30px', boxShadow: `0 12px 30px ${K.red}66`}}>
            <span style={{fontFamily: F.mono}}>??</span> colis m3all9in
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

/* ================= S4 · rehook (spotlight) 14.2–17.95 ================= */
const S4: React.FC = () => {
  const t = useT();
  const spot = ramp(t, 14.2, 14.5);
  const settle = 1.12 - 0.12 * ramp(t, 14.2, 14.6, 'out');
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 34% 26% at 50% 62%, rgba(255,255,255,${0.16 * spot}), rgba(255,255,255,0) 100%)`}} />
      <div style={{position: 'absolute', left: 540 - 300, top: 0, width: 600, height: 1300, background: `linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,${0.06 * spot}))`, clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)'}} />
      <Label y={500} at={14.3} dark>EL FAWDHA BA3D EL CONFIRMATION</Label>
      <Abs x={540} y={1190} style={{transform: `scale(${settle})`}}>
        <Colis w={380} grey={0.9} label="#3111" />
      </Abs>
      <div style={{position: 'absolute', left: 540 - 260, top: 1385, width: 520, height: 40, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', filter: 'blur(14px)'}} />
      {/* confirmed tag */}
      {t >= 14.96 && (
        <Abs x={740} y={1010} style={{transform: `scale(${spr(t, 14.96, 10, 220)}) rotate(8deg)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 18, padding: '10px 22px', fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: GREEN, boxShadow: SHADOW_D}}>
            <Check s={42} /> Confirmée
          </div>
        </Abs>
      )}
      {/* tracking path into the dark */}
      {t >= 15.64 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d="M 540 1420 C 540 1560, 760 1560, 860 1700" stroke="#5B6685" strokeWidth={6} strokeDasharray="16 14" fill="none" pathLength={1} style={{strokeDashoffset: 0}} opacity={pin(t, 15.64, 0.3)} />
        </svg>
      )}
      {t >= 16.3 && (
        <Abs x={880} y={1730} style={{transform: `scale(${spr(t, 16.3, 10, 220)})`}}>
          <div style={{width: 120, height: 120, borderRadius: 60, border: '5px dashed #5B6685', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 80, color: '#7F8BAA'}}>?</div>
        </Abs>
      )}
      {t >= 16.62 && (
        <Abs x={240} y={1650} style={{opacity: pin(t, 16.62)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.ui, fontWeight: 800, fontSize: 32, color: '#7F8BAA'}}>
            <Radar s={90} t={t} c="#5B6685" />
            Suivi : ?
          </div>
        </Abs>
      )}
    </>
  );
};

/* ================= S5 · body 2 (cream) 17.95–22.85 : onboarding-UI carousel (≈30 % move) ================= */
const STEPS = [19.5, 20.32, 21.2];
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

const S5: React.FC = () => {
  const t = useT();
  // carousel position: 0 -> 1 at 20.32, 1 -> 2 at 21.2 (swipe 0.45 s ease-out, cards staggered)
  const pos = (lag: number) => ramp(t, STEPS[1] - 0.05 + lag, STEPS[1] + 0.4 + lag) + ramp(t, STEPS[2] - 0.05 + lag, STEPS[2] + 0.4 + lag);
  const press = (k: number) => {
    const at = STEPS[k + 1] - 0.18;
    return k < 2 ? ramp(t, at, at + 0.12) : ramp(t, 21.96, 22.1);
  };
  const tiltOf = (lag: number) => {
    const a = ramp(t, STEPS[1] + lag, STEPS[1] + 0.2 + lag) * (1 - ramp(t, STEPS[1] + 0.25 + lag, STEPS[1] + 0.5 + lag));
    const b = ramp(t, STEPS[2] + lag, STEPS[2] + 0.2 + lag) * (1 - ramp(t, STEPS[2] + 0.25 + lag, STEPS[2] + 0.5 + lag));
    return (a + b) * 12;
  };
  const GAP = 700;
  const cards = [
    {
      title: 'Confirmation',
      sub: "L'équipe t3ayet w tconfirmi",
      body: (
        <div style={{position: 'absolute', inset: 0, background: '#FFF4EC'}}>
          <Img src={staticFile('app/sheet.png')} style={{position: 'absolute', width: 640, left: 0, top: -1080 * (640 / 1080)}} />
          {t >= 19.6 && (
            <Abs x={520} y={590} style={{transform: `scale(${spr(t, 19.6, 9, 240)})`}}>
              <Check s={110} />
            </Abs>
          )}
        </div>
      ),
    },
    {
      title: 'Packaging',
      sub: 'Colis m7adher w msakker',
      body: (
        <div style={{position: 'absolute', inset: 0, background: '#FFF4EC', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{transform: `translateY(${(1 - ramp(t, 20.4, 20.7, 'out')) * -260}px) rotate(${(1 - ramp(t, 20.4, 20.7)) * -8}deg)`}}>
            <Colis w={360} label="PAYCOIN" />
          </div>
          <div style={{position: 'absolute', left: 140, top: 300, height: 18, width: 360 * ramp(t, 20.75, 21.0, 'inout'), background: K.orange, borderRadius: 6}} />
        </div>
      ),
    },
    {
      title: 'Suivi',
      sub: 'Kol colis win wsel',
      body: (
        <div style={{position: 'absolute', inset: 0, background: '#FFF4EC'}}>
          <Img src={staticFile('app/list.png')} style={{position: 'absolute', width: 640, left: 0, top: -230 * (640 / 1080)}} />
          <div style={{position: 'absolute', right: 26, top: 26, background: '#fff', borderRadius: 60, padding: 8, boxShadow: SHADOW_L}}>
            <Radar s={110} t={t} />
          </div>
        </div>
      ),
    },
  ];
  return (
    <>
      <Pop at={17.97} x={540} y={540}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: F.ui}}>
          <PayLogo size={70} />
          <span style={{fontWeight: 800, fontSize: 46, color: INK, whiteSpace: 'nowrap'}}>PayCoin E-com</span>
        </div>
      </Pop>
      {/* one orange ribbon linking the screens, slides with them */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: pin(t, 18.0, 0.3)}}>
        <path d={`M ${-900 - pos(0) * 220} 1250 C ${-200 - pos(0) * 220} 1000, ${700 - pos(0) * 220} 1500, ${2000 - pos(0) * 220} 1080`} stroke={K.orange} strokeWidth={150} fill="none" strokeLinecap="round" opacity={0.95} />
      </svg>
      {cards.map((c, i) => {
        const lag = i * 0.05;
        const x = 540 + (i - pos(lag)) * GAP;
        const p = pin(t, 18.0 + i * 0.08, 0.16);
        return (
          <Abs key={i} x={x} y={1190} style={{opacity: p, transform: `perspective(1600px) rotateY(${-tiltOf(lag)}deg) rotateZ(${-tiltOf(lag) * 0.15}deg) scale(${(0.9 + 0.1 * p) * (Math.abs(x - 540) < 10 ? 1 : 0.94)})`}}>
            <CardShell title={c.title} sub={c.sub} btn={press(i)}>
              {c.body}
            </CardShell>
          </Abs>
        );
      })}
      {/* step tracker: check -> box -> radar, parcel dot travels (kol colis) */}
      <div style={{position: 'absolute', left: 200, top: 1785, width: 680, height: 8, borderRadius: 4, background: '#E2DED6', opacity: pin(t, 18.2)}} />
      <div style={{position: 'absolute', left: 200, top: 1785, width: 680 * Math.min(1, ramp(t, 19.5, 19.8) * 0 + interpolate(t, [19.5, 20.32, 21.2, 22.1], [0, 0.5, 1, 1], clamp)), height: 8, borderRadius: 4, background: K.orange}} />
      {['✓', '▣', '◎'].map((g, i) => {
        const on = t >= STEPS[i];
        return (
          <Abs key={i} x={200 + i * 340} y={1789} style={{opacity: pin(t, 18.2)}}>
            <div style={{width: 64, height: 64, borderRadius: 34, background: on ? K.orange : '#fff', color: on ? '#fff' : '#B5AFA4', border: `4px solid ${on ? K.orange : '#E2DED6'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 32, transform: `scale(${on ? 1 + 0.15 * (1 - ramp(t, STEPS[i], STEPS[i] + 0.25)) : 1})`}}>
              {g}
            </div>
          </Abs>
        );
      })}
    </>
  );
};

/* ================= S6 · payoff (navy) 22.85–27.6 ================= */
const S6: React.FC = () => {
  const t = useT();
  const l1 = ramp(t, 23.56, 23.9, 'inout');
  const l2 = ramp(t, 23.7, 24.05, 'inout');
  const drop = ramp(t, 25.98, 26.7, 'out');
  const Node: React.FC<{x: number; at: number; label: string; children: React.ReactNode; ring?: string}> = ({x, at, label, children, ring = '#2A3B66'}) => (
    <Pop at={at} x={x} y={820}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <div style={{width: 200, height: 200, borderRadius: 104, background: NCARD, border: `5px solid ${ring}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_D}}>{children}</div>
        <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: '#fff'}}>{label}</div>
      </div>
    </Pop>
  );
  const flow = (t * 1.6) % 1;
  return (
    <>
      <Label y={480} at={22.92} dark>COORDINATION = RETOUR A9ALL</Label>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d="M 300 820 L 440 820" stroke={K.orange} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${l1} 1`} />
        <path d="M 640 820 L 780 820" stroke={K.orange} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${l2} 1`} />
        {t > 24.1 && <circle cx={lerp(440, 300, flow)} cy={820} r={10} fill="#fff" />}
        {t > 24.6 && <circle cx={lerp(640, 780, flow)} cy={820} r={10} fill="#fff" />}
      </svg>
      <Node x={200} at={23.9} label="Livreur" ring={t > 24.08 ? K.orange : '#2A3B66'}>
        <Scooter s={130} c="#fff" />
      </Node>
      <Pop at={22.95} x={540} y={820}>
        <div style={{width: 210, height: 210, borderRadius: 60, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${60 * l1}px rgba(255,94,0,0.6), ${SHADOW_D}`}}>
          <PayLogo size={150} />
        </div>
      </Pop>
      <Node x={880} at={24.56} label="Client" ring={t > 25.34 ? GREEN : K.orange}>
        <IcPhone s={90} c="#fff" />
      </Node>
      {t >= 25.34 && (
        <Abs x={950} y={720} style={{transform: `scale(${spr(t, 25.34, 9, 240)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, background: GREEN, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 34, borderRadius: 30, padding: '8px 20px 8px 10px', boxShadow: `0 10px 26px ${GREEN}66`}}>
            <Check s={46} c="#fff" /> Livré
          </div>
        </Abs>
      )}
      {/* return rate bar going down */}
      <Pop at={25.4} x={540} y={1400}>
        <div style={{width: 820, height: 420, borderRadius: 34, background: NCARD, boxShadow: SHADOW_D, padding: '34px 44px', fontFamily: F.ui, position: 'relative'}}>
          <div style={{fontWeight: 800, fontSize: 28, letterSpacing: 5, color: '#7F8BAA'}}>NESBET EL RETOUR</div>
          <div style={{position: 'absolute', left: 60, right: 60, bottom: 50, height: 260, display: 'flex', alignItems: 'flex-end', gap: 30}}>
            {[0.95, 0.85, 0.9].map((h, i) => (
              <div key={i} style={{flex: 1, height: `${h * 100}%`, borderRadius: 14, background: '#3A2635', border: `3px solid ${K.red}55`}} />
            ))}
            <div style={{flex: 1, height: `${lerp(0.9, 0.28, drop) * 100}%`, borderRadius: 14, background: mix(K.red, GREEN, drop), boxShadow: `0 0 ${30 * drop}px ${GREEN}66`}} />
          </div>
          {drop > 0 && (
            <div style={{position: 'absolute', right: 40, top: 30, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 44, color: GREEN, opacity: drop}}>
              <svg width={44} height={44} viewBox="0 0 24 24">
                <path d="M12 4v15M5 12l7 7 7-7" stroke={GREEN} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              a9all
            </div>
          )}
        </div>
      </Pop>
    </>
  );
};

/* ================= S7 · CTA (cream) 27.6–31.3 : 3 screens + ribbon (≈30 % move) ================= */
const S7: React.FC = () => {
  const t = useT();
  const saveP = ramp(t, 27.86, 27.98);
  const folP = ramp(t, 28.76, 28.88);
  const bellRing = t > 28.76 && t < 29.6 ? Math.sin(t * 40) * 14 * (1 - ramp(t, 29.3, 29.6)) : 0;
  const card = (w: number, h: number): React.CSSProperties => ({width: w, height: h, borderRadius: 40, background: '#fff', boxShadow: SHADOW_L, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, fontFamily: F.ui});
  const btn = (p: number, icon: React.ReactNode) => (
    <div style={{width: 150, height: 150, borderRadius: lerp(75, 40, p), background: mix('#111111', K.orange, p), border: `6px solid ${mix('#FFFFFF', '#4CC9A4', p)}`, boxShadow: `0 0 0 ${14 * p}px rgba(255,94,0,0.15)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.1 * Math.sin(p * Math.PI)})`}}>{icon}</div>
  );
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: pin(t, 27.65, 0.3)}}>
        <path d={`M -200 ${1200 - ramp(t, 27.65, 28.2) * 60} C 200 980, 800 1500, 1300 1060`} stroke={K.orange} strokeWidth={140} fill="none" strokeLinecap="round" />
      </svg>
      <Pop at={27.65} x={540} y={720}>
        <div style={{...card(520, 380), gap: 18}}>
          <PayLogo size={150} />
          <div style={{fontWeight: 800, fontSize: 50, color: INK, whiteSpace: 'nowrap'}}>PayCoin E-com</div>
        </div>
      </Pop>
      <Pop at={27.86} x={300} y={1250} dy={40}>
        <div style={{...card(400, 470), transform: `perspective(1400px) rotateY(${8 * (1 - ramp(t, 27.9, 28.3))}deg)`}}>
          {btn(saveP, <Bookmark s={70} />)}
          <div style={{fontWeight: 800, fontSize: 54, color: INK}}>Save</div>
        </div>
      </Pop>
      <Pop at={28.76} x={780} y={1250} dy={40}>
        <div style={{...card(400, 470), transform: `perspective(1400px) rotateY(${-8 * (1 - ramp(t, 28.8, 29.2))}deg)`}}>
          {btn(folP, <div style={{transform: `rotate(${bellRing}deg)`}}><Bell s={70} /></div>)}
          <div style={{fontWeight: 800, fontSize: 54, color: INK}}>Follow</div>
          <div style={{fontFamily: F.mono, fontSize: 32, color: K.orange, marginTop: -14}}>@PayCoin</div>
        </div>
      </Pop>
      {t >= 28.0 && t < 28.7 && (
        <Abs x={lerp(520, 330, ramp(t, 27.6, 27.86, 'inout'))} y={lerp(1700, 1250, ramp(t, 27.6, 27.86, 'inout')) + 50}>
          <Cursor s={90} press={saveP * (1 - ramp(t, 28.0, 28.1))} />
        </Abs>
      )}
    </>
  );
};

/* ================= sound ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  // S1 calendar flips + ticking
  ['tick_clock', 0.0, 0.5, 4.3],
  ...[0.36, 0.9, 1.4, 1.9].map((a) => ['paper_quick', a, 0.55, 0.35] as Cue),
  ['bubble_pop', 0.6, 0.5],
  ['buzz_short', 2.88, 0.45, 0.5],
  ['pop_alert', 3.18, 0.5],
  // S2
  ['woosh_quick', 4.42, 0.6, 0.8],
  ['scooter_brake', 6.0, 0.55, 1.0],
  ['ring_office', 6.8, 0.5],
  ['door_slam', 7.9, 0.7],
  ['buzz_wrong', 7.98, 0.45, 0.8],
  // S3 overlapping pings
  ['woosh_quick', 9.35, 0.6, 0.8],
  ...[9.39, 10.42, 11.04, 11.42].map((a) => ['msg_alert', a, 0.5, 0.6] as Cue),
  ...[0, 4, 8, 12, 16, 20].map((i) => ['pop_alert', 11.98 + i * 0.075, 0.35] as Cue),
  ['bubble_pop', 12.58, 0.5],
  ['woosh_air_deep', 13.75, 0.7, 0.7],
  // S4 record stop + silence
  ['record_stop', 14.12, 0.7, 1.1],
  ['check_box', 14.96, 0.5],
  // S5 smooth UI clicks
  ['woosh_quick', 17.95, 0.5, 0.8],
  ['long_pop', 17.97, 0.55],
  ['plastic_click', 19.5, 0.8],
  ['check_box', 19.6, 0.5],
  ['plastic_click', 20.14, 0.8],
  ['woosh_quick', 20.3, 0.45, 0.6],
  ['plastic_click', 21.02, 0.8],
  ['woosh_quick', 21.18, 0.45, 0.6],
  ['snap_tap', 21.96, 0.55],
  // S6 chime & downward slide
  ['woosh_quick', 22.85, 0.6, 0.8],
  ['long_pop', 22.95, 0.5],
  ['woosh_quick', 23.56, 0.35, 0.5],
  ['bubble_pop', 23.9, 0.4],
  ['bubble_pop', 24.56, 0.4],
  ['chime_bell', 25.34, 0.55, 1.5],
  ['woosh_air_deep', 25.98, 0.5, 0.9],
  // S7 pop ding
  ['woosh_quick', 27.6, 0.6, 0.8],
  ['long_pop', 27.65, 0.5],
  ['plastic_click', 27.86, 0.8],
  ['bubble_pop', 27.9, 0.5],
  ['plastic_click', 28.76, 0.8],
  ['ding_attn', 28.8, 0.5, 1.2],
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
const BG = [NAVY, CREAM, NAVY, '#151A27', CREAM, NAVY, CREAM];
export const Video: React.FC = () => {
  const t = useT();
  const i = Math.max(0, B.findIndex((b, k) => t >= b && t < B[k + 1]));
  const dark = BG[i] !== CREAM;
  const Scene = SCENES[i];
  // music drops out on the record stop (rehook), comes back with PayCoin
  return (
    <AbsoluteFill style={{background: BG[i], fontFamily: F.ui}}>
      <div style={{position: 'absolute', top: 96, width: 1080, textAlign: 'center', fontFamily: F.mono, fontSize: 26, color: dark ? '#4A5578' : '#B3AB9E'}}>app.paycoin.uno</div>
      <Scene />
      <Caption dark={dark} />
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(toOld(f / FPS), [0, 0.4, 14.1, 14.35, 17.8, 18.1, 29.9, DURATION], [0.22, 0.26, 0.26, 0.04, 0.04, 0.28, 0.28, 0], clamp)} />
      <Sfx />
    </AbsoluteFill>
  );
};
