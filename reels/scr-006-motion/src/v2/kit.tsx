import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {F, FPS, lerp, pop, ramp, useT} from '../theme';
import {Icon, IconName} from '../Icons';

// PayCoin app theme (login screen: charcoal + orange glow) + a touch of gold
export const K = {
  dark: '#0B0A0D',
  orange: '#FF5E00',
  orangeSoft: '#FFD8A6',
  orangeInk: '#C24600',
  gold: '#F5B942',
  goldLight: '#FFD77A',
  cream: '#FFF8F0',
  ink: '#16120F',
  mute: '#8A8178',
  red: '#E5484D',
  green: '#16A864',
};
export const goldGlow = '0 0 28px rgba(245,185,66,0.55), 0 0 6px rgba(255,215,122,0.6)';
export const ar = (s: string) => /[؀-ۿ]/.test(s);

/* ---------------- backgrounds ---------------- */
export const Bg: React.FC<{mode: 'dark' | 'light' | 'white'}> = ({mode}) => {
  const t = useT();
  const blob = (x: number, y: number, r: number, c: string, sx: number, sy: number) => (
    <div style={{position: 'absolute', width: r * 2, height: r * 2, borderRadius: r, left: x - r + Math.sin(t * sx) * 70, top: y - r + Math.cos(t * sy) * 70, background: `radial-gradient(circle, ${c}, transparent 68%)`, filter: 'blur(40px)'}} />
  );
  if (mode === 'dark')
    return (
      <AbsoluteFill style={{background: K.dark}}>
        {blob(900, 250, 520, 'rgba(255,94,0,0.42)', 0.31, 0.27)}
        {blob(120, 1500, 560, 'rgba(160,60,5,0.45)', 0.24, 0.35)}
        {blob(800, 1750, 420, 'rgba(245,185,66,0.18)', 0.4, 0.22)}
        {blob(150, 500, 380, 'rgba(255,120,30,0.14)', 0.2, 0.3)}
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill style={{background: mode === 'white' ? '#FFFFFF' : '#FFFAF5'}}>
      {mode === 'light' && (
        <>
          {blob(980, 120, 480, 'rgba(255,170,90,0.55)', 0.3, 0.25)}
          {blob(80, 1780, 560, 'rgba(255,140,40,0.45)', 0.22, 0.33)}
          {blob(950, 1600, 380, 'rgba(245,185,66,0.35)', 0.35, 0.2)}
          {blob(60, 300, 300, 'rgba(255,216,166,0.6)', 0.25, 0.3)}
        </>
      )}
      {mode === 'white' && (
        <>
          {blob(1000, 1850, 420, 'rgba(255,170,90,0.28)', 0.3, 0.25)}
          {blob(60, 60, 300, 'rgba(245,185,66,0.2)', 0.22, 0.33)}
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- shot with whip-pan in/out ---------------- */
type Dir = 'left' | 'right' | 'up' | 'down' | 'zoom' | 'none';
const vec = (d: Dir) => (d === 'left' ? [-1, 0] : d === 'right' ? [1, 0] : d === 'up' ? [0, -1] : d === 'down' ? [0, 1] : [0, 0]);
export const Shot: React.FC<{from: number; to: number; bg: 'dark' | 'light' | 'white'; inDir?: Dir; outDir?: Dir; children: React.ReactNode; cam?: (t: number) => string}> = ({from, to, bg, inDir = 'left', outDir = 'left', children, cam}) => {
  const t = useT();
  if (t < from || t >= to) return null;
  const pin = ramp(t, from, from + 0.28);
  const pout = ramp(t, to - 0.1, to);
  const [ix, iy] = vec(inDir);
  const [ox, oy] = vec(outDir);
  // incoming content travels in the whip direction and settles
  const tx = -ix * (1 - pin) * 420 + ox * pout * 520;
  const ty = -iy * (1 - pin) * 520 + oy * pout * 620;
  const blur = (1 - pin) * (inDir === 'none' ? 0 : 26) + pout * (outDir === 'none' ? 0 : 34);
  const sc = inDir === 'zoom' ? lerp(1.35, 1, pin) : 1;
  const bx = Math.abs(ix) + Math.abs(ox) > 0 ? 1 : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Bg mode={bg} />
      <AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${sc}) ${cam ? cam(t) : ''}`, filter: blur > 0.5 ? `blur(${blur * (bx ? 1 : 0.8)}px)` : undefined}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- kinetic words ---------------- */
export type Wd = {w: string; at: number; k?: 'gold' | 'orange' | 'red' | 'hl' | 'dim'; s?: number};
const wordColor = (k: Wd['k'], dark: boolean) =>
  k === 'gold' ? K.goldLight : k === 'orange' ? K.orange : k === 'red' ? '#FF5A5F' : k === 'dim' ? (dark ? 'rgba(255,255,255,0.55)' : K.mute) : dark ? '#FFFFFF' : K.ink;

export const Word: React.FC<{d: Wd; size: number; dark: boolean}> = ({d, size, dark}) => {
  const t = useT();
  if (t < d.at - 0.06) return <span style={{display: 'inline-block', opacity: 0, fontSize: size * (d.s ?? 1), fontFamily: ar(d.w) ? F.ar : F.ui, fontWeight: 800}}>{d.w}</span>;
  const p = ramp(t, d.at - 0.06, d.at + 0.22);
  const latin = !ar(d.w);
  const fs = size * (d.s ?? 1) * (latin ? 0.92 : 1);
  const col = wordColor(d.k, dark);
  const hl = d.k === 'hl';
  return (
    <span style={{display: 'inline-block', clipPath: 'inset(-40% -20% -8% -20%)', verticalAlign: 'bottom'}}>
      <span
        style={{
          display: 'inline-block', fontFamily: latin ? F.ui : F.ar, fontWeight: 800, fontSize: fs, lineHeight: latin ? 1.15 : 1.35,
          letterSpacing: latin ? -fs * 0.03 : 0, color: hl ? (dark ? K.dark : K.orangeInk) : col,
          transform: `translateY(${(1 - p) * fs * 0.75}px)`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, opacity: Math.min(1, p * 1.6),
          textShadow: d.k === 'gold' && dark ? goldGlow : undefined,
          background: hl ? (dark ? K.gold : K.orangeSoft) : undefined, padding: hl ? '0 0.18em' : undefined, borderRadius: hl ? 10 : undefined,
          direction: latin ? 'ltr' : 'rtl',
        }}
      >
        {d.w}
      </span>
    </span>
  );
};

/** consecutive Latin words stay in reading order (LTR) inside the RTL line */
const groupRuns = (ln: Wd[]) => {
  const out: Wd[][] = [];
  for (const d of ln) {
    const last = out[out.length - 1];
    if (last && !ar(d.w) && !ar(last[last.length - 1].w)) last.push(d);
    else out.push([d]);
  }
  return out;
};

/** Stacked kinetic lines (RTL), each word rises on its time. stair = horizontal offset per line */
export const Words: React.FC<{lines: Wd[][]; y: number; size?: number; dark: boolean; stair?: number; from?: number; to?: number; gap?: number; x?: number}> = ({lines, y, size = 104, dark, stair = 0, from, to, gap = 0.26, x = 540}) => {
  const t = useT();
  if (from !== undefined && t < from - 0.07) return null;
  if (to !== undefined && t >= to) return null;
  const out = to !== undefined ? ramp(t, to - 0.16, to) : 0;
  return (
    <div style={{position: 'absolute', left: x - 540, width: 1080, top: y, transform: `translateY(${-out * 90}px)`, opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined}}>
      {lines.map((ln, i) => (
        <div key={i} style={{display: 'flex', flexDirection: 'row', direction: 'rtl', justifyContent: 'center', alignItems: 'flex-end', columnGap: size * gap, transform: `translateX(${(i % 2 ? -1 : 1) * stair * (lines.length > 1 ? 1 : 0)}px)`}}>
          {groupRuns(ln).map((run, j) =>
            run.length === 1 ? (
              <Word key={j} d={run[0]} size={size} dark={dark} />
            ) : (
              <div key={j} style={{display: 'flex', direction: 'ltr', alignItems: 'flex-end', columnGap: size * gap}}>
                {run.map((d, q) => (
                  <Word key={q} d={d} size={size} dark={dark} />
                ))}
              </div>
            ),
          )}
        </div>
      ))}
    </div>
  );
};

/** Highlight box whose word is typed and swapped (Freelancer -> Solopreneur style) */
export const HLBox: React.FC<{items: {w: string; at: number}[]; size: number; dark: boolean; no?: boolean; strikes?: number[]}> = ({items, size, dark, no, strikes = []}) => {
  const t = useT();
  const first = items[0].at;
  if (t < first - 0.05) return null;
  let cur = items[0];
  for (const it of items) if (t >= it.at) cur = it;
  const n = Math.min(cur.w.length, Math.floor((t - cur.at) / 0.035) + 1);
  const bp = pop(t, first - 0.05, false);
  const latin = !ar(cur.w);
  const col = no ? '#B4262B' : dark ? K.dark : K.orangeInk;
  const bg = no ? 'rgba(229,72,77,0.13)' : dark ? K.gold : K.orangeSoft;
  const bar = no ? K.red : K.orange;
  let strike = 0;
  for (const s of strikes) if (t >= s) strike = ramp(t, s, s + 0.22);
  return (
    <span style={{position: 'relative', display: 'inline-flex', alignItems: 'center', height: size * 1.32, padding: `0 ${size * 0.22}px`, background: bg, border: no ? `4px dashed ${K.red}` : undefined, transform: `scaleX(${bp})`, transformOrigin: 'right center', borderRadius: 6}}>
      <span style={{position: 'absolute', left: -6, top: -10, bottom: -10, width: 7, background: bar, borderRadius: 4}} />
      <span style={{position: 'absolute', right: -6, top: -10, bottom: -10, width: 7, background: bar, borderRadius: 4}} />
      <span style={{fontFamily: latin ? F.ui : F.ar, fontWeight: 800, fontSize: size * 0.9, color: col, letterSpacing: -size * 0.025, direction: latin ? 'ltr' : 'rtl', whiteSpace: 'nowrap'}}>
        {cur.w.slice(0, n)}
        <span style={{opacity: 0.25}}>{cur.w.slice(n)}</span>
      </span>
      {strike > 0 && (
        <svg style={{position: 'absolute', left: -20, top: 0, width: 'calc(100% + 40px)', height: '100%', overflow: 'visible'}} viewBox="0 0 100 40" preserveAspectRatio="none">
          <path d="M2 24 C 20 14, 32 30, 50 20 S 80 12, 98 22" stroke={K.gold} strokeWidth={4.5} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - strike} vectorEffect="non-scaling-stroke" style={{strokeWidth: 12}} />
        </svg>
      )}
    </span>
  );
};

/** spinning gold doodle stroke orbiting a point */
export const Doodle: React.FC<{cx: number; cy: number; R?: number; speed?: number; phase?: number; from?: number; to?: number; size?: number}> = ({cx, cy, R = 260, speed = 1.6, phase = 0, from = -1, to = 999, size = 70}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const a = phase + t * speed;
  const x = cx + Math.cos(a) * R;
  const y = cy + Math.sin(a * 1.3) * R * 0.55;
  const rot = (t * 520 + phase * 90) % 360;
  const op = Math.min(1, ramp(t, from, from + 0.2) * 1.2);
  return (
    <svg width={size * 2} height={size * 2} style={{position: 'absolute', left: x - size, top: y - size, transform: `rotate(${rot}deg)`, opacity: op, overflow: 'visible', filter: 'drop-shadow(0 0 10px rgba(245,185,66,0.7))'}}>
      <path d={`M ${size * 0.3} ${size * 1.2} Q ${size} ${size * 0.4} ${size * 1.7} ${size * 1.1}`} stroke={K.goldLight} strokeWidth={size * 0.17} strokeLinecap="round" fill="none" />
    </svg>
  );
};

/* ---------------- app screen card ---------------- */
export const AppCard: React.FC<{src: string; start: number; x: number; y: number; w: number; h: number; rx?: number; ry?: number; rz?: number; s?: number; offsetY?: number; opacity?: number; radius?: number}> = ({src, start, x, y, w, h, rx = 0, ry = 0, rz = 0, s = 1, offsetY = 0, opacity = 1, radius = 34}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `perspective(1600px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`, opacity}}>
    <div style={{width: '100%', height: '100%', borderRadius: radius, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 90px rgba(0,0,0,0.45), 0 0 0 2px rgba(255,255,255,0.6)'}}>
      <Sequence from={Math.round(start * FPS)} layout="none">
        <OffthreadVideo src={staticFile(src)} muted style={{width: '100%', display: 'block', marginTop: -offsetY}} />
      </Sequence>
    </div>
  </div>
);

export const Logo: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
  <Img src={staticFile('logo.png')} style={{width: size, height: size, borderRadius: size * 0.22, boxShadow: '0 20px 50px rgba(0,0,0,0.45)', ...style}} />
);

/* ---------------- chaos notification ---------------- */
export const Notif: React.FC<{icon: IconName; title: string; sub: string; tone?: 'red' | 'orange' | 'gray'; x: number; y: number; at: number; rot?: number; from?: 'left' | 'right' | 'top' | 'bottom'; scatter?: number}> = ({icon, title, sub, tone = 'gray', x, y, at, rot = -6, from = 'right', scatter}) => {
  const t = useT();
  if (t < at) return null;
  const p = pop(t, at);
  const dx = from === 'left' ? -900 : from === 'right' ? 900 : 0;
  const dy = from === 'top' ? -900 : from === 'bottom' ? 900 : 0;
  const sc = scatter !== undefined ? ramp(t, scatter, scatter + 0.35) : 0;
  const ang = Math.atan2(y - 960, x - 540);
  const c = tone === 'red' ? K.red : tone === 'orange' ? K.orange : '#3B3B3B';
  return (
    <div style={{position: 'absolute', left: x - 310, top: y - 62, width: 620, height: 124, transform: `translate(${dx * (1 - p) + Math.cos(ang) * sc * 1100}px, ${dy * (1 - p) + Math.sin(ang) * sc * 1100}px) rotate(${rot * p + (1 - p) * rot * 3}deg)`, opacity: 1 - sc, background: 'rgba(238,236,232,0.96)', borderRadius: 30, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxShadow: '0 24px 50px rgba(0,0,0,0.45)', filter: sc > 0 ? `blur(${sc * 12}px)` : undefined}}>
      <div style={{width: 72, height: 72, borderRadius: 20, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
        <Icon name={icon} size={42} color="#fff" stroke={2.4} />
      </div>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: '#1d1d1d'}}>{title}</div>
        <div style={{fontFamily: F.ui, fontWeight: 600, fontSize: 26, color: '#6b6b6b', whiteSpace: 'nowrap', overflow: 'hidden'}}>{sub}</div>
      </div>
      <div style={{fontFamily: F.ui, fontWeight: 600, fontSize: 22, color: '#9a9a9a', alignSelf: 'flex-start', marginTop: 22}}>now</div>
    </div>
  );
};

export const IconTile: React.FC<{icon: IconName; color: string; x: number; y: number; at: number; size?: number; rot?: number; scatter?: number}> = ({icon, color, x, y, at, size = 130, rot = 10, scatter}) => {
  const t = useT();
  if (t < at) return null;
  const p = pop(t, at);
  const sc = scatter !== undefined ? ramp(t, scatter, scatter + 0.35) : 0;
  const ang = Math.atan2(y - 960, x - 540);
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size * 0.26, background: `linear-gradient(145deg, ${color}, ${color}CC)`, boxShadow: `0 18px 40px rgba(0,0,0,0.45), inset 0 3px 0 rgba(255,255,255,0.35), inset 0 -6px 0 rgba(0,0,0,0.18)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${Math.cos(ang) * sc * 1000}px, ${Math.sin(ang) * sc * 1000}px) scale(${p}) rotate(${rot + Math.sin(t * 2 + x) * 4}deg)`, opacity: 1 - sc}}>
      <Icon name={icon} size={size * 0.55} color="#fff" stroke={2.3} />
    </div>
  );
};

export const Chip: React.FC<{label: string; icon?: IconName; x: number; y: number; at: number; dark?: boolean; rot?: number}> = ({label, icon, x, y, at, dark, rot = 0}) => {
  const t = useT();
  if (t < at) return null;
  const p = pop(t, at);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(${rot}deg) translateY(${Math.sin(t * 2.2 + x) * 6}px)`, display: 'flex', alignItems: 'center', gap: 10, padding: '14px 24px', borderRadius: 999, background: dark ? 'rgba(255,255,255,0.1)' : '#FFFFFF', border: `3px solid ${dark ? K.gold : K.orangeSoft}`, boxShadow: '0 14px 30px rgba(120,50,0,0.18)', fontFamily: F.ui, fontWeight: 800, fontSize: 32, color: dark ? K.goldLight : K.orangeInk, whiteSpace: 'nowrap'}}>
      {icon && <Icon name={icon} size={36} color={dark ? K.goldLight : K.orange} stroke={2.4} />}
      {label}
    </div>
  );
};

export const Emoji: React.FC<{e: string; x: number; y: number; at: number; size?: number}> = ({e, x, y, at, size = 90}) => {
  const t = useT();
  if (t < at) return null;
  const p = pop(t, at);
  return <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, fontSize: size, lineHeight: 1, fontFamily: 'Noto Color Emoji', transform: `scale(${p}) translateY(${Math.sin(t * 3 + x) * 8}px) rotate(${Math.sin(t * 2 + y) * 8}deg)`}}>{e}</div>;
};

export const Cursor: React.FC<{path: [number, number, number][]; clicks?: number[]}> = ({path, clicks = []}) => {
  const t = useT();
  if (t < path[0][0]) return null;
  let x = path[0][1], y = path[0][2];
  for (let i = 0; i < path.length - 1; i++) {
    const [t0, x0, y0] = path[i];
    const [t1, x1, y1] = path[i + 1];
    if (t >= t0) {
      const p = ramp(t, t0, t1, true);
      x = lerp(x0, x1, p);
      y = lerp(y0, y1, p);
    }
  }
  let press = 0;
  for (const c of clicks) if (t >= c && t < c + 0.2) press = Math.sin(((t - c) / 0.2) * Math.PI);
  return (
    <svg width={80} height={80} viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, transform: `scale(${1 - press * 0.18})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.4))'}}>
      <path d="M4 2 L4 19 L8.5 14.8 L11.5 21.5 L14.2 20.3 L11.3 13.7 L17.5 13.5 Z" fill="#fff" stroke="#111" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
};

/** ring that draws + dots converging + check */
export const CheckRing: React.FC<{x: number; y: number; at: number; r?: number; color?: string}> = ({x, y, at, r = 120, color = K.green}) => {
  const t = useT();
  if (t < at) return null;
  const ring = ramp(t, at, at + 0.35);
  const dots = ramp(t, at, at + 0.4, true);
  const chk = ramp(t, at + 0.25, at + 0.5);
  return (
    <svg width={r * 4} height={r * 4} style={{position: 'absolute', left: x - r * 2, top: y - r * 2, overflow: 'visible'}}>
      {Array.from({length: 12}).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + t * 2;
        const rr = lerp(r * 1.9, r * 1.12, dots);
        return <circle key={i} cx={r * 2 + Math.cos(a) * rr} cy={r * 2 + Math.sin(a) * rr} r={9} fill={color} opacity={1 - dots * 0.3} />;
      })}
      <circle cx={r * 2} cy={r * 2} r={r} fill="none" stroke={color} strokeWidth={22} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform={`rotate(-90 ${r * 2} ${r * 2})`} />
      <path d={`M ${r * 1.55} ${r * 2.02} L ${r * 1.88} ${r * 2.35} L ${r * 2.5} ${r * 1.7}`} fill="none" stroke={color} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - chk} />
    </svg>
  );
};

export const Flash: React.FC<{at: number; color?: string}> = ({at, color = '#FFFFFF'}) => {
  const t = useT();
  const a = ramp(t, at - 0.12, at) * (1 - ramp(t, at, at + 0.25));
  if (a <= 0) return null;
  return <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, ${color}, ${color}EE 40%, ${color}00 90%)`, opacity: a, transform: `scale(${0.6 + a})`}} />;
};

export const Orbit: React.FC<{cx: number; cy: number; items: {icon: IconName; label: string; r: number; a: number; at: number}[]}> = ({cx, cy, items}) => {
  const t = useT();
  return (
    <>
      {[230, 340, 450].map((r, i) => (
        <div key={i} style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: r, border: '2px dashed rgba(255,215,122,0.3)', transform: `scale(${pop(t, 15.4 + i * 0.08, false)})`}} />
      ))}
      {items.map((it, i) => {
        if (t < it.at) return null;
        const p = pop(t, it.at);
        const a = it.a + t * 0.35 * (i % 2 ? -1 : 1);
        const x = cx + Math.cos(a) * it.r;
        const y = cy + Math.sin(a) * it.r;
        return (
          <div key={i} style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, transform: `scale(${p})`, textAlign: 'center'}}>
            <div style={{width: 108, height: 108, margin: '0 auto', borderRadius: 999, background: `radial-gradient(circle at 35% 30%, ${K.goldLight}, ${K.orange})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(255,94,0,0.55)'}}>
              <Icon name={it.icon} size={56} color="#fff" stroke={2.3} />
            </div>
            <div style={{marginTop: 8, fontFamily: F.ui, fontWeight: 700, fontSize: 24, color: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap', marginLeft: -40, marginRight: -40}}>{it.label}</div>
          </div>
        );
      })}
    </>
  );
};
