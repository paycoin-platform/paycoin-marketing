import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile} from 'remotion';
import {F, FPS, clamp, lerp, ramp, useT} from '../theme';
import {Icon, IconName} from '../Icons';
import {PAGES} from '../transcript';

/* ============ palettes (MOTION_REF_1 / REF-333) ============
   green  = the guide's own palette (Finqube: deep green + lime)
   paycoin = same recipe, lime swapped for the PayCoin app orange + gold */
export type Pal = {
  dark: string; darkMid: string; blobsD: string[];
  light: string; blobsL: string[];
  box: string; boxInk: string; ink: string; head: string;
  glow: string; glowShadow: string; accent: string; accentInk: string;
  pile: [string, string]; pill: string; tile: [string, string];
};
export const PALS: Record<'paycoin' | 'green', Pal> = {
  paycoin: {
    dark: '#0D0806', darkMid: '#2A1206', blobsD: ['rgba(255,94,0,0.42)', 'rgba(150,55,8,0.55)', 'rgba(245,185,66,0.22)'],
    light: '#FFFBF6', blobsL: ['rgba(255,196,130,0.75)', 'rgba(255,140,40,0.55)', 'rgba(245,185,66,0.45)'],
    box: '#FF5E00', boxInk: '#FFFFFF', ink: '#1A120C', head: '#FF5E00',
    glow: '#FFD77A', glowShadow: '0 0 30px rgba(245,185,66,0.6), 0 0 8px rgba(255,215,122,0.55)', accent: '#FF5E00', accentInk: '#FFFFFF',
    pile: ['#FFE3A0', '#F5A623'], pill: '#FFD77A', tile: ['#FF8A3D', '#E04E00'],
  },
  green: {
    dark: '#0A2416', darkMid: '#0E3A22', blobsD: ['rgba(60,193,116,0.35)', 'rgba(86,121,82,0.6)', 'rgba(198,239,103,0.22)'],
    light: '#F8FBF0', blobsL: ['rgba(230,244,204,0.95)', 'rgba(189,224,134,0.75)', 'rgba(152,198,95,0.6)'],
    box: '#C6EF67', boxInk: '#2F6A00', ink: '#161A13', head: '#268824',
    glow: '#F3FEA3', glowShadow: '0 0 30px rgba(199,254,126,0.55), 0 0 8px rgba(243,254,163,0.5)', accent: '#2FB45E', accentInk: '#FFFFFF',
    pile: ['#E6F7A6', '#A9D35A'], pill: '#F5F04A', tile: ['#3CC174', '#1E8E49'],
  },
};
const PalCtx = createContext<Pal>(PALS.paycoin);
export const PalProvider = PalCtx.Provider;
export const usePal = () => useContext(PalCtx);

export const isAr = (s: string) => /[؀-ۿ]/.test(s);
/** spring from absolute second `at` (guide: damping 14 for text, 15 dashboard, 12 nodes) */
export const spr = (t: number, at: number, damping = 14, stiffness = 120) =>
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 1}});

/* ============ backgrounds ============ */
const Blob: React.FC<{x: number; y: number; r: number; c: string; sx: number; sy: number; amp?: number}> = ({x, y, r, c, sx, sy, amp = 60}) => {
  const t = useT();
  return <div style={{position: 'absolute', width: r * 2, height: r * 2, borderRadius: r, left: x - r + Math.sin(t * sx) * amp, top: y - r + Math.cos(t * sy) * amp, background: `radial-gradient(circle, ${c}, transparent 66%)`, filter: 'blur(50px)'}} />;
};
/** soft white with corner glows (MOT-001 / 006 / 007) */
export const BgLight: React.FC<{v?: number}> = ({v = 0}) => {
  const P = usePal();
  const [a, b, c] = P.blobsL;
  return (
    <AbsoluteFill style={{background: P.light}}>
      {v === 0 && (<><Blob x={1020} y={60} r={560} c={a} sx={0.3} sy={0.25} /><Blob x={80} y={1900} r={620} c={b} sx={0.22} sy={0.33} /><Blob x={-40} y={1500} r={360} c={c} sx={0.35} sy={0.2} /></>)}
      {v === 1 && (<><Blob x={1080} y={1880} r={600} c={b} sx={0.3} sy={0.25} /><Blob x={0} y={0} r={420} c={a} sx={0.22} sy={0.33} /></>)}
      {v === 2 && (<><Blob x={1000} y={-60} r={520} c={a} sx={0.3} sy={0.25} /><Blob x={1080} y={1900} r={480} c={c} sx={0.25} sy={0.3} /></>)}
    </AbsoluteFill>
  );
};
/** deep gradient with big soft blobs (MOT-002 / 003 / 005) */
export const BgDark: React.FC = () => {
  const P = usePal();
  const [a, b, c] = P.blobsD;
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 45%, ${P.darkMid}, ${P.dark})`}}>
      <Blob x={880} y={1500} r={620} c={a} sx={0.28} sy={0.22} amp={90} />
      <Blob x={160} y={300} r={520} c={b} sx={0.2} sy={0.3} amp={80} />
      <Blob x={700} y={1900} r={420} c={c} sx={0.33} sy={0.25} amp={70} />
    </AbsoluteFill>
  );
};

/* ============ scene wrapper: short blur/zoom cut ============ */
export const Sc: React.FC<{from: number; to: number; dark?: boolean; v?: number; cam?: (t: number) => string; enter?: 'blur' | 'up' | 'left'; children: React.ReactNode}> = ({from, to, dark, v, cam, enter = 'blur', children}) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const p = ramp(t, from, from + 0.22);
  const tr = enter === 'up' ? `translateY(${(1 - p) * 260}px)` : enter === 'left' ? `translateX(${(1 - p) * 320}px)` : `scale(${lerp(1.08, 1, p)})`;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {dark ? <BgDark /> : <BgLight v={v} />}
      <AbsoluteFill style={{transform: `${tr} ${cam ? cam(t) : ''}`, filter: p < 1 ? `blur(${(1 - p) * 18}px)` : undefined}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============ MOT-001 word-by-word pop with highlight boxes ============ */
export type W3 = {w: string; at: number; hl?: boolean; strike?: number; acc?: boolean};
export const PopWord: React.FC<{d: W3; size: number; dark: boolean}> = ({d, size, dark}) => {
  const P = usePal();
  const t = useT();
  const latin = !isAr(d.w);
  const fs = size * (latin ? 0.94 : 1);
  const s = spr(t, d.at - 0.03, 14, 170);
  const box = interpolate(t, [d.at - 0.03, d.at - 0.03 + 6 / FPS], [0, 1], clamp);
  const st = d.strike !== undefined ? ramp(t, d.strike, d.strike + 0.2) : 0;
  const col = d.hl ? P.boxInk : d.acc ? (dark ? P.glow : P.head) : dark ? '#FFFFFF' : P.ink;
  return (
    <span style={{position: 'relative', display: 'inline-block', margin: `0 ${fs * 0.1}px`, padding: d.hl ? `0 ${fs * 0.16}px` : 0, opacity: Math.min(1, s * 1.6), transform: `scale(${0.8 + 0.2 * s})`}}>
      {d.hl && <span style={{position: 'absolute', inset: `${fs * 0.08}px 0 ${fs * 0.02}px 0`, background: P.box, borderRadius: fs * 0.16, transform: `scaleX(${box})`, transformOrigin: latin ? 'left center' : 'right center'}} />}
      <span style={{position: 'relative', fontFamily: latin ? F.ui : F.ar, fontWeight: 800, fontSize: fs, lineHeight: latin ? 1.22 : 1.42, letterSpacing: latin ? -fs * 0.035 : 0, color: col, textShadow: dark && (d.acc || !d.hl) ? (d.acc ? P.glowShadow : '0 4px 30px rgba(0,0,0,0.25)') : undefined, whiteSpace: 'nowrap', direction: latin ? 'ltr' : 'rtl'}}>{d.w}</span>
      {st > 0 && <span style={{position: 'absolute', left: -fs * 0.08, top: '54%', height: fs * 0.1, width: `calc(${st * 100}% + ${fs * 0.16}px)`, background: P.ink, borderRadius: fs, transform: 'rotate(-5deg)', transformOrigin: latin ? 'left' : 'right', ...(latin ? {} : {left: 'auto', right: -fs * 0.08})}} />}
    </span>
  );
};

const groupRuns = (ln: W3[]) => {
  const out: W3[][] = [];
  for (const d of ln) {
    const last = out[out.length - 1];
    if (last && !isAr(d.w) && !isAr(last[last.length - 1].w)) last.push(d);
    else out.push([d]);
  }
  return out;
};
export const Line: React.FC<{ws: W3[]; y: number; size: number; dark: boolean; from?: number; to?: number; maxW?: number}> = ({ws, y, size, dark, from, to, maxW = 960}) => {
  const t = useT();
  const a = from ?? ws[0].at - 0.05;
  if (t < a || (to !== undefined && t >= to)) return null;
  const out = to !== undefined ? ramp(t, to - 0.1, to) : 0;
  return (
    <div style={{position: 'absolute', left: 540 - maxW / 2, width: maxW, top: y, transform: 'translateY(-50%)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', direction: 'rtl', rowGap: size * 0.05, opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined}}>
      {groupRuns(ws).map((g, i) => (
        <span key={i} style={{display: 'inline-flex', direction: 'ltr', alignItems: 'center'}}>
          {g.map((d, j) => <PopWord key={j} d={d} size={size} dark={dark} />)}
        </span>
      ))}
    </div>
  );
};
/** transcript page i -> words (k/g = highlight box, r = accent text, or struck box when strikeR) */
export const page = (i: number, o: {strikeR?: boolean; plain?: boolean} = {}): W3[] =>
  PAGES[i].map(([w, at, s]) => ({w, at, hl: !o.plain && (s === 'k' || s === 'g' || (o.strikeR && s === 'r')), strike: o.strikeR && s === 'r' ? at + 0.32 : undefined, acc: s === 'r' && !o.strikeR}));
/** consecutive pages, each replaced by the next */
export const Pages: React.FC<{idx: number[]; y: number; size: number; dark: boolean; end: number; strikeR?: boolean; plain?: boolean; maxW?: number}> = ({idx, y, size, dark, end, strikeR, plain, maxW}) => (
  <>
    {idx.map((i, k) => {
      const nxt = k + 1 < idx.length ? PAGES[idx[k + 1]][0][1] - 0.04 : end;
      return <Line key={i} ws={page(i, {strikeR, plain})} y={y} size={size} dark={dark} to={nxt} maxW={maxW} />;
    })}
  </>
);

/* ============ MOT-002 big sliding text ============ */
export const BigSlide: React.FC<{ws: W3[]; y: number; size: number; align?: 'left' | 'right'; to: number}> = ({ws, y, size, to}) => {
  const P = usePal();
  const t = useT();
  const a = ws[0].at - 0.08;
  if (t < a || t >= to) return null;
  const drift = (t - a) * 30;
  const out = ramp(t, to - 0.14, to);
  return (
    <div style={{position: 'absolute', left: 50, width: 980, top: y, transform: `translateY(-50%) translateX(${-drift - out * 300}px)`, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', direction: 'rtl', columnGap: size * 0.25, opacity: 1 - out, filter: out ? `blur(${out * 16}px)` : undefined}}>
      {groupRuns(ws).map((g, i) => (
        <span key={i} style={{display: 'inline-flex', direction: 'ltr', gap: size * 0.22, whiteSpace: 'nowrap'}}>
          {g.map((d, j) => {
            const p = ramp(t, d.at - 0.06, d.at + 0.3);
            const latin = !isAr(d.w);
            return (
              <span key={j} style={{display: 'inline-block', fontFamily: latin ? F.ui : F.ar, fontWeight: 800, fontSize: size * (latin ? 0.95 : 1), lineHeight: 1.3, letterSpacing: latin ? -size * 0.035 : 0, color: d.hl || d.acc ? P.glow : '#FFFFFF', textShadow: (d.hl || d.acc ? P.glowShadow + ', ' : '') + '0 0 40px rgba(0,0,0,0.55)', transform: `translateX(${(1 - p) * 220}px)`, opacity: Math.min(1, p * 1.8), filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined}}>
                {d.w}
              </span>
            );
          })}
        </span>
      ))}
    </div>
  );
};

/* ============ falling / floating items (MOT-002) ============ */
export const Tile: React.FC<{icon: IconName; size?: number; label?: string}> = ({icon, size = 120, label}) => {
  const P = usePal();
  return (
    <div style={{width: size, height: size * 1.12, borderRadius: size * 0.2, background: `linear-gradient(160deg, ${P.tile[0]}, ${P.tile[1]})`, boxShadow: `inset 0 3px 0 rgba(255,255,255,0.35), 0 ${size * 0.12}px ${size * 0.3}px rgba(0,0,0,0.35)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: size * 0.04}}>
      <Icon name={icon} size={size * 0.5} color="#fff" stroke={2.2} />
      {label && <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: size * 0.17, color: '#fff', letterSpacing: 0.5}}>{label}</span>}
    </div>
  );
};
export const NotifCard: React.FC<{title: string; sub: string; icon?: IconName; w?: number}> = ({title, sub, icon = 'message', w = 560}) => {
  const P = usePal();
  return (
    <div style={{width: w, height: w * 0.2, borderRadius: w * 0.06, background: 'rgba(240,240,238,0.95)', display: 'flex', alignItems: 'center', gap: w * 0.03, padding: `0 ${w * 0.04}px`, boxShadow: '0 20px 40px rgba(0,0,0,0.35)', boxSizing: 'border-box'}}>
      <div style={{width: w * 0.105, height: w * 0.105, borderRadius: w * 0.03, background: P.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <Icon name={icon} size={w * 0.065} color="#fff" stroke={2.4} />
      </div>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: w * 0.048, color: '#1d1d1d'}}>{title}</div>
        <div style={{fontFamily: F.ui, fontWeight: 600, fontSize: w * 0.042, color: '#6b6b6b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{sub}</div>
      </div>
      <div style={{fontFamily: F.ui, fontWeight: 600, fontSize: w * 0.036, color: '#9a9a9a', alignSelf: 'flex-start', marginTop: w * 0.035}}>now</div>
    </div>
  );
};
/** item drops in from above and keeps floating down with drift (interpolate yStart->yEnd) */
export const Fall: React.FC<{at: number; dur: number; x: number; y0: number; y1: number; rot?: number; drift?: number; z?: number; children: React.ReactNode}> = ({at, dur, x, y0, y1, rot = 8, drift = 40, z = 1, children}) => {
  const t = useT();
  if (t < at) return null;
  const p = (t - at) / dur;
  const y = lerp(y0, y1, p);
  const fade = Math.min(1, (t - at) / 0.25);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateX(${Math.sin((t - at) * 2.2 + x) * drift}px) rotate(${rot + Math.sin((t - at) * 1.7 + x) * 6}deg) scale(${z})`, opacity: fade, filter: z < 0.8 ? `blur(${(0.8 - z) * 12}px)` : undefined}}>
      {children}
    </div>
  );
};

/* ============ MOT-003 hourglass + pile ============ */
export const Hourglass: React.FC = () => {
  const P = usePal();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="hgL" x1="0" x2="1"><stop offset="0" stopColor={P.dark} stopOpacity="0.95" /><stop offset="1" stopColor={P.dark} stopOpacity="0.55" /></linearGradient>
        <linearGradient id="hgR" x1="1" x2="0"><stop offset="0" stopColor={P.dark} stopOpacity="0.95" /><stop offset="1" stopColor={P.dark} stopOpacity="0.55" /></linearGradient>
        <filter id="hgB"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <path d="M -40 -40 L 120 -40 C 160 380, 470 560, 450 860 C 430 1150, 120 1350, 60 1960 L -40 1960 Z" fill="url(#hgL)" filter="url(#hgB)" />
      <path d="M 1120 -40 L 960 -40 C 920 380, 610 560, 630 860 C 650 1150, 960 1350, 1020 1960 L 1120 1960 Z" fill="url(#hgR)" filter="url(#hgB)" />
    </svg>
  );
};
export const Pile: React.FC<{top: number}> = ({top}) => {
  const P = usePal();
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <radialGradient id="pileG" cx="0.5" cy="0.1" r="0.9"><stop offset="0" stopColor={P.pile[0]} /><stop offset="1" stopColor={P.pile[1]} /></radialGradient>
        <filter id="grain" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="26" />
        </filter>
      </defs>
      <ellipse cx={540} cy={top + 900} rx={1150} ry={900} fill="url(#pileG)" filter="url(#grain)" />
    </svg>
  );
};

/* ============ MOT-004 brand wordmark + dashboard frame ============ */
export const Logo: React.FC<{size: number}> = ({size}) => (
  <Img src={staticFile('logo.png')} style={{width: size, height: size, borderRadius: size * 0.24, boxShadow: '0 14px 34px rgba(0,0,0,0.25)'}} />
);
export const Wordmark: React.FC<{size: number; dark?: boolean}> = ({size, dark}) => {
  const P = usePal();
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: size * 0.22, direction: 'ltr'}}>
      <Logo size={size * 0.95} />
      <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: size, letterSpacing: -size * 0.045, color: dark ? '#fff' : P.ink}}>
        Pay<span style={{color: P.head}}>Coin</span>
      </span>
    </div>
  );
};
export const Device: React.FC<{src: string; start: number; w: number; h: number; offsetY?: number}> = ({src, start, w, h, offsetY = 0}) => {
  const P = usePal();
  return (
    <div style={{width: w, height: h, borderRadius: 44, padding: 14, background: '#121214', boxShadow: `0 40px 90px rgba(0,0,0,0.35), 0 0 90px ${P.accent}40`, boxSizing: 'border-box'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 32, overflow: 'hidden', background: '#fff'}}>
        <Sequence from={Math.round(start * FPS)} layout="none">
          <OffthreadVideo src={staticFile(src)} muted style={{width: '100%', display: 'block', marginTop: -offsetY}} />
        </Sequence>
      </div>
    </div>
  );
};
/** glowing capsule doodle that flies across (the lime pills of the reference) */
export const Pill: React.FC<{at: number; dur: number; x0: number; y0: number; x1: number; y1: number; w?: number}> = ({at, dur, x0, y0, x1, y1, w = 90}) => {
  const P = usePal();
  const t = useT();
  if (t < at || t > at + dur) return null;
  const p = ramp(t, at, at + dur, true);
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return <div style={{position: 'absolute', left: lerp(x0, x1, p) - w / 2, top: lerp(y0, y1, p) - w * 0.19, width: w, height: w * 0.38, borderRadius: w, background: P.pill, boxShadow: `0 0 26px ${P.pill}`, transform: `rotate(${ang}deg)`, filter: 'blur(1.5px)'}} />;
};

/* ============ MOT-005 network node ============ */
export const Node: React.FC<{icon: IconName; label?: string; size?: number}> = ({icon, label, size = 110}) => {
  const P = usePal();
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
      <div style={{width: size, height: size, borderRadius: size, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 34px ${P.pill}66, 0 10px 24px rgba(0,0,0,0.35)`}}>
        <div style={{width: size * 0.7, height: size * 0.7, borderRadius: size, background: `linear-gradient(160deg, ${P.tile[0]}, ${P.tile[1]})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name={icon} size={size * 0.38} color="#fff" stroke={2.4} />
        </div>
      </div>
      {label && <div style={{background: '#fff', borderRadius: 30, padding: '6px 18px', fontFamily: F.ui, fontWeight: 800, fontSize: 28, color: P.ink, whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(0,0,0,0.25)'}}>{label}</div>}
    </div>
  );
};

/* ============ MOT-006 pulsing badge with radiating dots ============ */
export const Badge: React.FC<{t0: number; size?: number; children: React.ReactNode; burst?: number}> = ({t0, size = 300, children, burst}) => {
  const P = usePal();
  const t = useT();
  const f = (t - t0) * FPS;
  const pulse = 1 + Math.sin(f / 5) * 0.05;
  const b = burst !== undefined && t >= burst ? ramp(t, burst, burst + 0.6) : 0;
  const dots = 10;
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      <div style={{position: 'absolute', inset: -size * 0.1, borderRadius: size, border: `${size * 0.035}px solid ${P.accent}`, transform: `rotate(${f * 1.2}deg)`}}>
        {Array.from({length: dots}, (_, i) => {
          const a = (i / dots) * Math.PI * 2;
          const r = size * 0.6 + b * size * 0.5;
          return <div key={i} style={{position: 'absolute', left: '50%', top: '50%', width: size * 0.07, height: size * 0.07, borderRadius: size, background: P.accent, transform: `translate(-50%,-50%) translate(${Math.cos(a) * r}px, ${Math.sin(a) * r}px)`, opacity: 1 - b * 0.9}} />;
        })}
      </div>
      <div style={{position: 'absolute', inset: 0, borderRadius: size, background: `linear-gradient(160deg, ${P.tile[0]}, ${P.tile[1]})`, transform: `scale(${pulse})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 20px 50px ${P.accent}55`}}>{children}</div>
    </div>
  );
};

/** stack element: slides up 20px and fades in over 15 frames (MOT-007) */
export const Up: React.FC<{at: number; x?: number; y: number; children: React.ReactNode; spring?: boolean}> = ({at, x = 540, y, children, spring: sp}) => {
  const t = useT();
  if (t < at) return null;
  const p = interpolate(t, [at, at + 15 / FPS], [0, 1], clamp);
  const s = sp ? 0.8 + 0.2 * spr(t, at, 15) : 1;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - p) * 20}px) scale(${s})`, opacity: p}}>{children}</div>;
};
