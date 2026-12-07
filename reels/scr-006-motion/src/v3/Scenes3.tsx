import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {DURATION, F, clamp, lerp, ramp, useT} from '../theme';
import {Icon, IconName} from '../Icons';
import {PAGES} from '../transcript';
import {BigSlide, Badge, Device, Fall, Hourglass, Line, Node, NotifCard, Pages, Pill, Pile, Sc, Tile, Up, Wordmark, page, spr, usePal} from './kit3';

/* Scene cuts (s) — MOT moments of MOTION_REF_1 mapped on the cut voice */
export const T3 = {s1: 0, s2: 3.86, s3: 8.3, s4: 12.3, s5: 15.4, s6: 20.4, s7: 23.05, s8: 26.55, s9: 29.93, s10: 34.55, s11: 37.75, end: DURATION};

/* S1 · MOT-001 hook: word-by-word pop, highlight boxes, static camera */
const S1 = () => {
  return (
    <Sc from={T3.s1} to={T3.s2} v={0} enter="blur">
      <Pages idx={[0, 1]} y={860} size={118} dark={false} end={1.7} />
      <Pages idx={[2, 3]} y={860} size={118} dark={false} end={T3.s2} strikeR />
      <Pill at={0.15} dur={1.4} x0={330} y0={1010} x1={360} y1={1000} w={70} />
    </Sc>
  );
};

/* S2 · MOT-002 big sliding words + floating notifs & icons, push-in */
const S2 = () => {
  const items: [number, number, number, React.ReactNode, number, number][] = [
    // at, x, y0, node, rot, z
    [3.9, 300, -150, <NotifCard title="Agent confirmation" sub="Salaire: ••• DT / mois" icon="user" />, -5, 1],
    [4.1, 860, -120, <Tile icon="receipt" label="SALAIRE" />, 12, 0.9],
    [4.35, 180, -100, <Tile icon="wallet" />, -10, 0.7],
    [4.7, 700, -160, <NotifCard title="Agent" sub="Ena jit, nebdew lyoum?" icon="message" />, 4, 0.95],
    [5.2, 940, -100, <Tile icon="phoneCall" />, 8, 0.75],
    [5.7, 240, -140, <Tile icon="calendar" label="30 J" />, -12, 1],
    [5.9, 760, -150, <NotifCard title="Fin du mois" sub="Salaire agent à payer" icon="calendar" />, -4, 1],
    [6.9, 150, -100, <Tile icon="receipt" label="DT" />, 10, 0.8],
    [7.3, 880, -100, <Tile icon="wallet" />, -8, 0.9],
  ];
  return (
    <Sc from={T3.s2} to={T3.s3} dark enter="left" cam={(t) => `scale(${lerp(1, 1.12, ramp(t, T3.s2, T3.s3, true))})`}>
      {items.map(([at, x, y0, n, rot, z], i) => (
        <Fall key={i} at={at} dur={3.2} x={x} y0={y0} y1={2200} rot={rot} z={z}>{n}</Fall>
      ))}
      <BigSlide ws={page(4, {plain: true})} y={640} size={110} align="right" to={5.1} />
      <BigSlide ws={page(5)} y={780} size={100} align="right" to={6.55} />
      <BigSlide ws={page(6)} y={720} size={100} align="right" to={T3.s3} />
    </Sc>
  );
};

/* S3 · MOT-003 hourglass: problems fall through the funnel into a growing pile */
const FUNNEL: [IconName, string | undefined][] = [['receipt', 'DT'], ['trendingDown', undefined], ['user', undefined], ['package', undefined], ['wallet', 'DT'], ['phoneCall', undefined], ['x', undefined], ['receipt', 'CHARGE'], ['trendingDown', undefined], ['package', undefined]];
const S3 = () => {
  const t = useT();
  const pileTop = lerp(1980, 1300, ramp(t, 8.55, 9.35)) + lerp(0, 760, ramp(t, 11.05, 11.6, true));
  const sink = lerp(0, 760, ramp(t, 11.05, 11.6, true));
  return (
    <Sc from={T3.s3} to={T3.s4} dark enter="up">
      <Hourglass />
      {/* last notifications of the chaos, falling into the funnel */}
      <Fall at={8.3} dur={1.0} x={360} y0={120} y1={1500} rot={-6} z={0.9}><NotifCard title="Orders" sub="−40% had el jom3a" icon="trendingDown" /></Fall>
      <Fall at={8.36} dur={1.0} x={720} y0={260} y1={1600} rot={5} z={0.85}><NotifCard title="Charge" sub="Salaire + loyer + pub" icon="receipt" /></Fall>
      {FUNNEL.map(([ic, lb], i) => {
        const at = 8.32 + i * 0.07;
        if (t < at) return null;
        const p = Math.min(1, (t - at) / 0.95);
        const g = Easing.in(Easing.quad)(p);
        const x0 = 160 + ((i * 337) % 760);
        const rest = 200 + ((i * 211) % 680);
        const restY = 1400 + ((i * 73) % 220) + sink;
        const y = lerp(-140, restY, g);
        const funnel = interpolate(y, [300, 860, 1300], [0, 1, 0], clamp);
        const x = lerp(lerp(x0, rest, g), 540, funnel * 0.85);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${(1 - p) * (i % 2 ? 160 : -140) + (i % 3) * 8 - 8}deg)`}}>
            <Tile icon={ic} label={lb} size={104} />
          </div>
        );
      })}
      <Pile top={pileTop} />
      <Pages idx={[7, 8]} y={820 + sink * 0.5} size={92} dark end={11.15} plain />
      <Line ws={page(9, {plain: true})} y={760} size={92} dark />
      {/* money leaving: coins flying up (the "Where is my money" beat) */}
      {[0, 1, 2, 3, 4].map((i) => {
        const at = 11.25 + i * 0.12;
        if (t < at) return null;
        const p = (t - at) / 1.2;
        return (
          <div key={i} style={{position: 'absolute', left: 260 + i * 140 + Math.sin(p * 6 + i) * 40, top: lerp(1900, 900, p), width: 90, height: 90, borderRadius: 90, background: 'radial-gradient(circle at 35% 30%, #FFE9A8, #F5B942 55%, #C98B12)', boxShadow: '0 0 24px rgba(245,185,66,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: '#7A4E00', transform: `rotateY(${p * 540}deg)`}}>DT</div>
        );
      })}
    </Sc>
  );
};

/* S4 · MOT-004 brand + dashboard reveal (scale 0.8->1, damping 15), zoom punch-in */
const S4 = () => {
  const t = useT();
  const d = spr(t, 12.62, 15);
  const wm = spr(t, 12.38, 14);
  return (
    <Sc from={T3.s4} to={T3.s5} v={2} enter="blur" cam={(tt) => `scale(${lerp(1, 1.06, ramp(tt, 12.6, T3.s5, true))})`}>
      <Pages idx={[10, 11]} y={200} size={76} dark={false} end={T3.s5} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', opacity: Math.min(1, wm * 1.5), transform: `scale(${0.8 + 0.2 * wm})`}}><Wordmark size={130} /></div>
      <Pill at={12.4} dur={0.6} x0={120} y0={260} x1={170} y1={250} w={80} />
      <div style={{position: 'absolute', left: 540, top: 1270, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * d})`, opacity: Math.min(1, d * 1.4)}}>
        <Device src="app/orders.mp4" start={12.5} w={900} h={1300} />
      </div>
    </Sc>
  );
};

/* S5 · MOT-005 network: centre text, dashed orbits, nodes spring in (damping 12, staggered) */
const NODES: {icon: IconName; label?: string; r: number; a: number; at: number; s?: number}[] = [
  {icon: 'users', r: 300, a: -150, at: 15.55, s: 70},
  {icon: 'truck', r: 430, a: 25, at: 15.7, s: 70},
  {icon: 'wallet', r: 300, a: 120, at: 15.85, s: 64},
  {icon: 'phoneCall', label: 'Confirmation', r: 430, a: -95, at: 16.98},
  {icon: 'warehouse', label: 'Stockage', r: 430, a: -20, at: 17.85},
  {icon: 'package', label: 'Packaging', r: 430, a: 135, at: 18.6},
  {icon: 'truck', label: 'Suivi', r: 430, a: 90, at: 19.65},
];
const S5 = () => {
  const P = usePal();
  const t = useT();
  const cx = 540;
  const cy = 960;
  const exp = lerp(0.85, 1, ramp(t, 15.4, 16.4));
  const rot = (t - 15.4) * 7;
  const scat = ramp(t, 20.15, 20.4);
  return (
    <Sc from={T3.s5} to={T3.s6} dark enter="blur">
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, transform: `rotate(${rot}deg) scale(${exp})`, transformOrigin: `${cx}px ${cy}px`}}>
        {[300, 430].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={2.5} strokeDasharray="10 12" />)}
        <circle cx={cx} cy={cy} r={170} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={2} strokeDasharray="6 10" />
      </svg>
      {NODES.map((n, i) => {
        if (t < n.at) return null;
        const s = spr(t, n.at, 12, 150);
        const a = ((n.a + rot) * Math.PI) / 180;
        const r = n.r * exp * (1 + scat * 1.4);
        return (
          <div key={i} style={{position: 'absolute', left: cx + Math.cos(a) * r, top: cy + Math.sin(a) * r, transform: `translate(-50%,-50%) scale(${s})`, filter: scat ? `blur(${scat * 14}px)` : undefined}}>
            <Node icon={n.icon} label={n.label} size={n.s ?? 118} />
          </div>
        );
      })}
      <div style={{opacity: 1 - scat, filter: scat ? `blur(${scat * 12}px)` : undefined}}>
        <Pages idx={[12, 13, 14, 15, 16]} y={cy} size={66} dark end={T3.s6} maxW={1000} />
      </div>
      <Pill at={15.5} dur={0.7} x0={-80} y0={1500} x1={420} y1={1450} />
      <Pill at={16.6} dur={0.8} x0={1150} y0={420} x1={700} y1={260} />
      <Pill at={18.2} dur={0.7} x0={-80} y0={600} x1={300} y1={760} w={70} />
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: `inset 0 0 220px ${P.dark}`}} />
    </Sc>
  );
};

/* S6 · floating 3D app cards (reference 18.6-20 s) — "en même temps, bech yab9a dima ..." */
const CARDS: [string, number, number, number, number, number][] = [
  // src, at, x, y, ry, z
  ['app/confirm.mp4', 20.42, 300, 560, 18, 0.95],
  ['app/stock.mp4', 20.55, 800, 820, -16, 0.8],
  ['app/packing.mp4', 20.68, 330, 1330, 14, 0.75],
  ['app/suivi.mp4', 20.8, 790, 1500, -20, 1],
];
const S6 = () => {
  const t = useT();
  return (
    <Sc from={T3.s6} to={T3.s7} dark enter="blur">
      {CARDS.map(([src, at, x, y, ry, z], i) => {
        if (t < at) return null;
        const p = ramp(t, at, at + 0.5);
        const drift = (t - at) * 40;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y - drift + (1 - p) * 300, transform: `translate(-50%,-50%) perspective(1400px) rotateY(${ry * (0.6 + 0.4 * (1 - p))}deg) rotateX(8deg) scale(${z * lerp(0.7, 1, p)})`, opacity: p, filter: z < 0.9 ? `blur(${(0.9 - z) * 10}px)` : undefined}}>
            <div style={{width: 400, height: 711, borderRadius: 30, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.5)', background: '#fff'}}>
              <Device src={src} start={at} w={400} h={711} />
            </div>
          </div>
        );
      })}
      <Pill at={20.6} dur={0.6} x0={1150} y0={1100} x1={760} y1={1180} />
      <Pill at={21.5} dur={0.7} x0={-60} y0={300} x1={260} y1={180} w={70} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.55) 90%)'}} />
      <Pages idx={[16, 17]} y={1700} size={104} dark end={T3.s7} />
    </Sc>
  );
};

/* S7 · MOT-004 again: dashboard punch-in, "على عينيك" */
const S7 = () => {
  const P = usePal();
  const t = useT();
  const d = spr(t, 23.2, 15);
  const eye = spr(t, 25.67, 12);
  return (
    <Sc from={T3.s7} to={T3.s8} v={0} enter="up" cam={(tt) => `scale(${lerp(1, 1.07, ramp(tt, 23.3, T3.s8, true))})`}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center'}}><Wordmark size={70} /></div>
      <Pages idx={[18, 19, 20]} y={330} size={96} dark={false} end={T3.s8} />
      <div style={{position: 'absolute', left: 540, top: 1200, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * d})`, opacity: Math.min(1, d * 1.4)}}>
        <Device src="app/payments.mp4" start={23.2} w={860} h={1240} />
      </div>
      {t > 25.67 && (
        <div style={{position: 'absolute', left: 860, top: 640, width: 170, height: 170, borderRadius: 170, background: P.box, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(-50%,-50%) scale(${eye})`, boxShadow: `0 20px 50px ${P.accent}66`}}>
          <Icon name="eye" size={96} color={P.boxInk} stroke={2.4} />
        </div>
      )}
    </Sc>
  );
};

/* S8 · MOT-002 re-hook: big sliding words + falling salary notifs */
const S8 = () => (
  <Sc from={T3.s8} to={T3.s9} dark enter="left" cam={(t) => `scale(${lerp(1, 1.1, ramp(t, T3.s8, T3.s9, true))})`}>
    {[
      [27.95, 320, <NotifCard title="Salaire agent" sub="••• DT · payé" icon="wallet" />, -6, 1],
      [28.2, 830, <Tile icon="receipt" label="SALAIRE" />, 10, 0.85],
      [28.6, 760, <NotifCard title="Ventes" sub="0 order livré had el jom3a" icon="trendingDown" />, 5, 0.95],
      [29.0, 200, <Tile icon="x" />, -12, 0.8],
      [29.35, 880, <Tile icon="trendingDown" label="0" />, 8, 1],
    ].map(([at, x, n, rot, z], i) => (
      <Fall key={i} at={at as number} dur={2.4} x={x as number} y0={-150} y1={2150} rot={rot as number} z={z as number}>{n as React.ReactNode}</Fall>
    ))}
    <BigSlide ws={page(21, {plain: true})} y={760} size={130} align="right" to={27.9} />
    <BigSlide ws={page(22)} y={680} size={104} align="right" to={28.94} />
    <BigSlide ws={page(23)} y={860} size={104} align="right" to={T3.s9} />
  </Sc>
);

/* S9 · MOT-006 white card with pulsing badge + radiating dots; commission tied to order livré & payé */
const S9 = () => {
  const P = usePal();
  const t = useT();
  const c = spr(t, 30.05, 14);
  const stage = t < 31.6 ? 0 : t < 33.72 ? 1 : 2;
  const chip = (label: string, at: number, x: number) => {
    if (t < at) return null;
    const s = spr(t, at, 12, 170);
    return (
      <div style={{position: 'absolute', left: x, top: 1500, transform: `translate(-50%,-50%) scale(${s})`, display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 60, padding: '18px 34px', boxShadow: '0 18px 40px rgba(0,0,0,0.12)', fontFamily: F.ui, fontWeight: 800, fontSize: 46, color: P.ink}}>
        <span style={{width: 50, height: 50, borderRadius: 50, background: P.box, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="check" size={32} color={P.boxInk} stroke={3.2} /></span>
        {label}
      </div>
    );
  };
  return (
    <Sc from={T3.s9} to={T3.s10} v={1} enter="blur">
      <Pages idx={[24, 25, 26]} y={330} size={94} dark={false} end={T3.s10} />
      <div style={{position: 'absolute', left: 540, top: 1000, width: 620, height: 620, transform: `translate(-50%,-50%) scale(${c})`, background: '#fff', borderRadius: 56, boxShadow: '0 40px 90px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Badge t0={30.05} size={300} burst={33.78}>
          {stage === 0 && <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 130, color: '#fff', letterSpacing: -6}}>P</span>}
          {stage === 1 && <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 92, color: '#fff', letterSpacing: -3}}>%</span>}
          {stage === 2 && <div style={{transform: `scale(${spr(t, 33.78, 10, 200)})`}}><Icon name="check" size={170} color="#fff" stroke={3.4} /></div>}
        </Badge>
        {stage === 1 && <div style={{position: 'absolute', bottom: 46, fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: P.ink, opacity: ramp(t, 31.66, 31.9)}}>Commission</div>}
        {stage === 2 && <div style={{position: 'absolute', bottom: 46, fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: P.head}}>Order #2418 · Payé</div>}
      </div>
      {chip('Livré', 33.14, 370)}
      {chip('Payé', 33.78, 720)}
    </Sc>
  );
};

/* S10 · MOT-002 on dark: "abonnement mensuel" + "dépôt / stockage" boxes */
const S10 = () => {
  const t = useT();
  const cal = spr(t, 34.86, 12);
  return (
    <Sc from={T3.s10} to={T3.s11} dark enter="blur" cam={(tt) => `scale(${lerp(1, 1.08, ramp(tt, T3.s10, T3.s11, true))})`}>
      {[
        [35.0, 200, 'warehouse', -10, 0.8], [35.3, 880, 'package', 8, 0.9], [35.8, 260, 'calendar', 12, 0.75], [36.3, 820, 'warehouse', -6, 0.85], [36.8, 180, 'receipt', 10, 0.8],
      ].map(([at, x, ic, rot, z], i) => (
        <Fall key={i} at={at as number} dur={2.8} x={x as number} y0={-150} y1={2150} rot={rot as number} z={z as number}><Tile icon={ic as IconName} /></Fall>
      ))}
      <BigSlide ws={page(27)} y={480} size={96} align="right" to={35.88} />
      <div style={{position: 'absolute', left: 540, top: 960, transform: `translate(-50%,-50%) scale(${cal}) rotate(${(1 - cal) * -20}deg)`}}>
        <Tile icon="calendar" size={230} label="MENSUEL" />
      </div>
      <Pages idx={[28, 29]} y={1380} size={104} dark end={T3.s11} />
    </Sc>
  );
};

/* S11 · MOT-007 final screen: stack slides up 20px with fade, button pulses */
const S11 = () => {
  const P = usePal();
  const t = useT();
  const pulse = 1 + Math.max(0, Math.sin((t - 39.6) * 6)) * 0.04;
  return (
    <Sc from={T3.s11} to={T3.end} v={2} enter="up">
      <Up at={37.8} y={190}><Wordmark size={92} /></Up>
      <Line ws={page(30)} y={370} size={104} dark={false} to={38.83} />
      <Line ws={[{w: 'وابعثلنا', at: 38.87}, {w: 'message', at: 39.59, acc: true}]} y={370} size={112} dark={false} />
      <Up at={38.0} y={1000} spring>
        <Device src="app/orders.mp4" start={38.0} w={720} h={940} />
      </Up>
      <Up at={38.3} y={1530}>
        <div style={{fontFamily: F.ui, fontWeight: 700, fontSize: 42, color: P.head, letterSpacing: -0.5}}>app.paycoin.uno</div>
      </Up>
      <Up at={39.55} y={1660}>
        <div style={{transform: `scale(${pulse})`, display: 'flex', alignItems: 'center', gap: 18, background: P.box, color: P.boxInk, borderRadius: 80, padding: '26px 56px', fontFamily: F.ui, fontWeight: 800, fontSize: 50, whiteSpace: 'nowrap', boxShadow: `0 20px 50px ${P.accent}55`}}>
          <Icon name="message" size={46} color={P.boxInk} stroke={2.6} />
          Ab3athelna message
        </div>
      </Up>
      <Pages idx={[32, 33]} y={1800} size={44} dark={false} end={T3.end + 1} plain />
    </Sc>
  );
};

export const AllScenes3 = () => (
  <AbsoluteFill>
    <S1 /><S2 /><S3 /><S4 /><S5 /><S6 /><S7 /><S8 /><S9 /><S10 /><S11 />
  </AbsoluteFill>
);
void PAGES;
