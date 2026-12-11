import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Abs, Brand, PayLogo} from './kit';
import {DURATION, F, FPS, clamp, lerp, ramp, spr, useT} from './theme';
import {toNew, toOld} from './timemap';

/*
 * SCR-016 · "Client ma hezzch" — style: references/motion/neon-3d-visibility-pin-1047157350873753407
 * dark navy stage with fog + glossy reflective floor, neon glass panels in 3D, constant slow push-in,
 * italic captions typed letter by letter with blur (keyword in PayCoin orange), graphic wipes between scenes
 * (diagonal band, slats, pill iris, light shards, burst). All times below are OLD (original voice) time.
 */

const C = {
  bg0: '#02040C',
  bg1: '#0A162A',
  navy: '#0E1B36',
  or: '#FF5E00',
  or2: '#FF8A3D',
  gold: '#F5B841',
  cream: '#FFF4E6',
  blue: '#2E7BFF',
  red: '#FF3B30',
  green: '#22C55E',
  mute: '#8FA0BF',
};

/* scene bounds (old time) */
const T1 = 5.37; // diagonal band
const T2 = 9.15; // slats
const T3 = 14.76; // pill iris
const T4 = 22.8; // light shards
const T5 = 26.05; // burst

/* ================= helpers ================= */
const glowOn = (t: number, at: number, d = 0.22) => {
  if (t < at) return 0;
  const p = ramp(t, at, at + d);
  const k = t - at;
  const flick = k < 0.2 ? (Math.floor(k * 30) % 3 === 1 ? 0.35 : 1) : 1;
  return p * flick;
};
const out = (t: number, at: number, d = 0.22) => 1 - ramp(t, at, at + d, 'in');
const push = (t: number, a: number, b: number, amt = 0.12) => 1 + amt * Math.min(1, Math.max(0, (t - a) / (b - a)));

const hexA = (hex: string, a: number) => {
  const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${n[0]},${n[1]},${n[2]},${a})`;
};

/* ================= stage ================= */
const Stage: React.FC<{tint: string; tint2?: string}> = ({tint, tint2 = C.blue}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% 42%, ${C.bg1} 0%, ${C.bg0} 70%)`}}>
      {/* fog blobs drifting */}
      {[
        [260, 700, 620, 0.0, tint2, 0.1],
        [820, 980, 700, 1.7, tint, 0.09],
        [540, 420, 820, 3.1, '#3A5A8C', 0.12],
      ].map(([x, y, s, ph, c, a], i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: (x as number) + Math.sin(t * 0.25 + (ph as number)) * 60 - (s as number) / 2,
            top: (y as number) + Math.cos(t * 0.2 + (ph as number)) * 40 - (s as number) / 2,
            width: s as number,
            height: s as number,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${hexA(c as string, a as number)} 0%, rgba(0,0,0,0) 70%)`,
            filter: 'blur(30px)',
          }}
        />
      ))}
      {/* floor */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1450, bottom: 0, background: 'linear-gradient(180deg, rgba(20,32,58,0.55) 0%, rgba(4,7,16,0.9) 60%, #010208 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1448, height: 3, background: `linear-gradient(90deg, rgba(0,0,0,0), ${hexA('#9FB6E0', 0.28)}, rgba(0,0,0,0))`}} />
      {/* floor puddle glow */}
      <div style={{position: 'absolute', left: 140, width: 800, top: 1470, height: 260, borderRadius: '50%', background: `radial-gradient(ellipse, ${hexA(tint, 0.32)} 0%, rgba(0,0,0,0) 70%)`, filter: 'blur(20px)'}} />
      {/* dust */}
      {Array.from({length: 26}).map((_, i) => {
        const sx = (i * 397) % 1080;
        const sy = (i * 613) % 1700;
        const y = (sy - t * (14 + (i % 5) * 6) + 1900) % 1900;
        return <div key={i} style={{position: 'absolute', left: sx + Math.sin(t + i) * 12, top: y, width: 3 + (i % 3), height: 3 + (i % 3), borderRadius: 6, background: i % 4 === 0 ? C.or2 : '#BFD3FF', opacity: 0.18 + (i % 4) * 0.06, filter: 'blur(0.6px)'}} />;
      })}
      {/* vignette */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 60% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.65) 100%)'}} />
    </AbsoluteFill>
  );
};

/* ================= neon glass panel ================= */
const Glass: React.FC<{
  w: number;
  h: number;
  color: string;
  at: number;
  r?: number;
  reflect?: boolean;
  dim?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({w, h, color, at, r = 34, reflect = true, dim = 0, style, children}) => {
  const t = useT();
  if (t < at) return null;
  const g = glowOn(t, at) * (1 - dim * 0.7);
  const a = ramp(t, at, at + 0.25);
  const body = (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: r,
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(160deg, rgba(22,34,62,0.88) 0%, rgba(8,13,28,0.94) 100%)',
        border: `4px solid ${hexA(color, 0.35 + 0.65 * g)}`,
        boxShadow: `0 0 ${18 * g}px ${hexA(color, 0.9 * g)}, 0 0 ${70 * g}px ${hexA(color, 0.45 * g)}, inset 0 0 ${36 * g}px ${hexA(color, 0.22 * g)}`,
        fontFamily: F.ui,
        color: C.cream,
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 38%)'}} />
      <div style={{position: 'relative', width: '100%', height: '100%', opacity: 1 - dim * 0.5}}>{children}</div>
    </div>
  );
  return (
    <div style={{position: 'relative', width: w, height: h, opacity: a, transform: `scale(${0.94 + 0.06 * a})`, ...style}}>
      {body}
      {reflect && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: h + 14,
            transform: 'scaleY(-1)',
            transformOrigin: '50% 0',
            opacity: 0.22,
            filter: 'blur(3px)',
            maskImage: 'linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 45%)',
            WebkitMaskImage: 'linear-gradient(0deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 45%)',
            pointerEvents: 'none',
          }}
        >
          {body}
        </div>
      )}
    </div>
  );
};

/* ================= caption: typed letter by letter with blur ================= */
type W = {w: string; at: number; k?: boolean} | '\n';
type Phrase = {a: number; b: number; toks: W[]};
const PHRASES: Phrase[] = [
  {a: 0, b: 3.08, toks: [{w: 'Client', at: 0.0}, {w: 'ma', at: 0.3}, {w: 'hezzch,', at: 0.44, k: true}, '\n', {w: 'etheni', at: 0.9}, {w: '9allek', at: 1.4}, '\n', {w: 'ib3athli', at: 1.72}, {w: 'taswira.', at: 2.04, k: true}]},
  {a: 3.1, b: 5.36, toks: [{w: 'Mazelt', at: 3.12}, {w: 'tconfirmi', at: 3.34}, {w: 'wahdek', at: 3.84, k: true}, '\n', {w: 'w', at: 4.12}, {w: 'mokech', at: 4.2}, {w: 'lehi', at: 4.34}, {w: 'bel', at: 4.42}, {w: 'ads?', at: 4.56, k: true}]},
  {a: 5.38, b: 8.95, toks: [{w: 'T3awed', at: 5.45}, {w: 'nafs', at: 5.92}, {w: 'el', at: 6.08}, {w: 'jomla', at: 6.14}, '\n', {w: '30 marra,', at: 6.58, k: true}, {w: 'w', at: 7.4}, {w: 'ma', at: 7.56}, {w: 'tal9ach', at: 7.64}, '\n', {w: 'wa9t', at: 7.98}, {w: 'lel', at: 8.26}, {w: 'ads.', at: 8.4, k: true}]},
  {a: 9.4, b: 10.8, toks: [{w: 'Ija', at: 9.5}, {w: 'nwarik', at: 9.62}, '\n', {w: 'il', at: 10.0}, {w: 'solution:', at: 10.1, k: true}]},
  {a: 10.8, b: 14.7, toks: [{w: 'PayCoin E-com', at: 10.82, k: true}, '\n', {w: 'tjamma3lek', at: 11.7}, {w: 'commandetek', at: 12.44}, '\n', {w: 'lkol', at: 13.34}, {w: 'fi', at: 13.58}, {w: 'liste wahda.', at: 13.7, k: true}]},
  {a: 14.76, b: 17.1, toks: [{w: 'W', at: 14.78}, {w: 'el', at: 14.9}, {w: 'confirmation', at: 15.0, k: true}, {w: 'tawa?', at: 15.42}, '\n', {w: 'Chouf', at: 15.98}, {w: 'kifech', at: 16.1}, {w: 'temchi.', at: 16.36}]},
  {a: 17.12, b: 19.66, toks: [{w: 'Tfiltri', at: 17.2}, {w: 'bel', at: 17.62}, {w: 'Pending,', at: 17.75, k: true}, '\n', {w: 'el', at: 18.3}, {w: 'doublon', at: 18.4, k: true}, {w: 'yodhherlek,', at: 18.92}]},
  {a: 19.68, b: 22.62, toks: [{w: 'tkonfirmi', at: 19.72}, {w: 'w', at: 20.36}, {w: 'PayCoin E-com', at: 20.64, k: true}, '\n', {w: 'tesna3', at: 21.38}, {w: 'el', at: 21.6}, {w: 'colis', at: 21.74, k: true}, {w: 'wahdha.', at: 22.0}]},
  {a: 22.95, b: 26.05, toks: [{w: 'Ya', at: 22.97}, {w: 'tekhdem', at: 23.14}, {w: 'wahdek,', at: 23.48, k: true}, '\n', {w: 'ya', at: 23.88}, {w: 'nconfirmiwlek', at: 24.0}, '\n', {w: 'bel', at: 24.7}, {w: 'E-com Service.', at: 24.8, k: true}]},
  {a: 26.07, b: 28.42, toks: [{w: 'Jarreb', at: 26.1}, {w: '15 youm', at: 26.48, k: true}, '\n', {w: 'Pro', at: 27.46}, {w: 'Growth', at: 27.8}, {w: 'blech,', at: 28.14, k: true}]},
  {a: 28.42, b: 99, toks: [{w: 'ekteb', at: 28.44}, {w: 'ECOMTIPS', at: 29.08, k: true}, '\n', {w: 'w', at: 29.6}, {w: 'nfasserlek.', at: 29.8}]},
];

const Caption: React.FC = () => {
  const t = useT();
  const ph = PHRASES.find((p) => t >= p.a && t < p.b);
  if (!ph) return null;
  const lines: Exclude<W, '\n'>[][] = [[]];
  ph.toks.forEach((k) => (k === '\n' ? lines.push([]) : lines[lines.length - 1].push(k)));
  const size = 66;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 150, fontFamily: F.it, fontWeight: 800}}>
      {lines.map((ln, li) => (
        <div key={li} style={{display: 'flex', justifyContent: 'center', gap: size * 0.28, height: size * 1.22, alignItems: 'baseline'}}>
          {ln.map((k, i) => {
            if (t < k.at - 0.01) return null;
            const n = k.w.length;
            const dur = Math.min(0.32, 0.03 * n + 0.04);
            return (
              <span key={i} style={{whiteSpace: 'nowrap', fontSize: size, letterSpacing: -0.5}}>
                {k.w.split('').map((ch, ci) => {
                  const ca = k.at + (ci / n) * dur;
                  const p = ramp(t, ca, ca + 0.1);
                  if (p <= 0) return <span key={ci} style={{opacity: 0}}>{ch}</span>;
                  const col = k.k ? C.or : C.cream;
                  return (
                    <span
                      key={ci}
                      style={{
                        opacity: 0.25 + 0.75 * p,
                        filter: `blur(${(1 - p) * 9}px)`,
                        color: p < 0.6 ? '#7C879C' : col,
                        textShadow: k.k ? `0 0 22px ${hexA(C.or, 0.6 * p)}, 0 3px 10px rgba(0,0,0,0.7)` : '0 3px 12px rgba(0,0,0,0.75)',
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/* ================= icons ================= */
const XMark: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={11} fill={C.red} />
    <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" />
  </svg>
);
const Check: React.FC<{s: number; c?: string}> = ({s, c = C.green}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={11} fill={c} />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" strokeWidth={2.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Camera: React.FC<{s: number; c?: string}> = ({s, c = C.cream}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <rect x={2} y={6.5} width={20} height={14} rx={3.5} fill="none" stroke={c} strokeWidth={1.8} />
    <path d="M8 6.5l1.6-2.5h4.8L16 6.5" fill="none" stroke={c} strokeWidth={1.8} />
    <circle cx={12} cy={13.5} r={4} fill="none" stroke={C.or} strokeWidth={2} />
  </svg>
);
const Headset: React.FC<{s: number; c?: string}> = ({s, c = C.cream}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke={c} strokeWidth={2} fill="none" />
    <rect x={2.5} y={13} width={5} height={7} rx={2} fill={c} />
    <rect x={16.5} y={13} width={5} height={7} rx={2} fill={c} />
    <path d="M19 20c0 1.5-2 2.5-5 2.5" stroke={c} strokeWidth={1.8} fill="none" />
  </svg>
);
const Phone: React.FC<{s: number; c?: string}> = ({s, c = C.cream}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z" fill={c} />
  </svg>
);
const Pause: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <rect x={6} y={4} width={4.2} height={16} rx={1.4} fill={c} />
    <rect x={13.8} y={4} width={4.2} height={16} rx={1.4} fill={c} />
  </svg>
);
const Box: React.FC<{s: number; c?: string}> = ({s, c = C.gold}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z" fill={hexA(c, 0.18)} stroke={c} strokeWidth={1.6} strokeLinejoin="round" />
    <path d="M3 7.5 12 12l9-4.5M12 12v9M7.5 5.2l9 4.6" stroke={c} strokeWidth={1.6} fill="none" />
  </svg>
);
const Cursor: React.FC<{s?: number; press?: number}> = ({s = 74, press = 0}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{transform: `scale(${1 - 0.18 * press})`, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))'}}>
    <path d="M5 3l14 8-6 1.6L9.6 19z" fill="#fff" stroke="#0B1430" strokeWidth={1.4} strokeLinejoin="round" />
  </svg>
);
const Ring: React.FC<{t: number; at: number; x: number; y: number; c?: string}> = ({t, at, x, y, c = C.or}) => {
  const p = ramp(t, at, at + 0.45);
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', left: x - 60 * (1 + p), top: y - 60 * (1 + p), width: 120 * (1 + p), height: 120 * (1 + p), borderRadius: '50%', border: `4px solid ${hexA(c, 1 - p)}`}} />;
};

/** glass pill chip */
const Chip: React.FC<{x: number; y: number; at: number; until?: number; color?: string; size?: number; children: React.ReactNode}> = ({x, y, at, until = 99, color = C.or, size = 40, children}) => {
  const t = useT();
  if (t < at || t > until + 0.25) return null;
  const s = spr(t, at, 11, 200) * out(t, until);
  const g = glowOn(t, at);
  return (
    <Abs x={x} y={y} style={{transform: `scale(${s})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 60, background: 'rgba(10,16,32,0.88)', border: `3px solid ${hexA(color, 0.4 + 0.6 * g)}`, boxShadow: `0 0 ${16 * g}px ${hexA(color, 0.8 * g)}, 0 0 ${44 * g}px ${hexA(color, 0.35 * g)}`, fontFamily: F.ui, fontWeight: 800, fontSize: size, color: C.cream, whiteSpace: 'nowrap'}}>{children}</div>
    </Abs>
  );
};

/* ================= scene 1 · hook (0 – 5.37) ================= */
const ChatPanel: React.FC<{who: string; at: number; msgAt: number; text: string; icon: React.ReactNode; dim?: number; w?: number}> = ({who, at, msgAt, text, icon, dim = 0, w = 560}) => {
  const t = useT();
  const typing = t >= at + 0.15 && t < msgAt;
  const m = ramp(t, msgAt, msgAt + 0.2);
  const shown = Math.round(text.length * ramp(t, msgAt, msgAt + 0.3, 'inout'));
  return (
    <Glass w={w} h={330} color={C.or} at={at} dim={dim}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '26px 30px 18px', borderBottom: `2px solid ${hexA(C.or, 0.25)}`}}>
        <div style={{width: 66, height: 66, borderRadius: 40, background: hexA(C.or, 0.2), border: `2px solid ${C.or}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Phone s={34} c={C.or2} />
        </div>
        <div>
          <div style={{fontWeight: 800, fontSize: 36}}>{who}</div>
          <div style={{fontFamily: F.mono, fontSize: 22, color: C.mute}}>appel en cours…</div>
        </div>
      </div>
      <div style={{padding: '26px 30px', display: 'flex', alignItems: 'center', gap: 16}}>
        {typing && (
          <div style={{display: 'flex', gap: 10, padding: '20px 26px', borderRadius: 26, background: 'rgba(255,255,255,0.08)'}}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{width: 14, height: 14, borderRadius: 10, background: C.cream, opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 12 - i))}} />
            ))}
          </div>
        )}
        {t >= msgAt && (
          <>
            <div style={{padding: '18px 26px', borderRadius: 26, background: 'rgba(255,255,255,0.1)', fontWeight: 800, fontSize: 42, opacity: m, whiteSpace: 'nowrap'}}>« {text.slice(0, shown)} »</div>
            <div style={{transform: `scale(${spr(t, msgAt + 0.25, 9, 220)})`}}>{icon}</div>
          </>
        )}
      </div>
    </Glass>
  );
};

const Scene1: React.FC = () => {
  const t = useT();
  const s = push(t, 0, T1, 0.13);
  const back = ramp(t, 3.1, 3.5, 'inout');
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
      <div style={{position: 'absolute', inset: 0, perspective: 1600}}>
        {/* the two client panels move back when the "wahdek" part starts */}
        <div style={{position: 'absolute', left: 50, top: lerp(700, 600, back), transform: `rotateY(20deg) translateZ(${-back * 260}px)`, transformStyle: 'preserve-3d'}}>
          <ChatPanel who="Client 1" at={0.15} msgAt={0.44} text="Ma hezzch" icon={<XMark s={56} />} dim={back} w={600} />
        </div>
        <div style={{position: 'absolute', left: 380, top: lerp(1080, 940, back), transform: `rotateY(-16deg) translateZ(${-back * 260}px)`, transformStyle: 'preserve-3d'}}>
          <ChatPanel who="Client 2" at={0.9} msgAt={1.72} text="Ab3athli taswira" icon={<Camera s={60} />} dim={back} w={640} />
        </div>
        {/* camera flash on "taswira" */}
        {t > 2.04 && t < 2.3 && <AbsoluteFill style={{background: '#fff', opacity: 0.25 * (1 - ramp(t, 2.04, 2.3))}} />}
        {/* you, alone, confirming */}
        <div style={{position: 'absolute', left: 60, top: 1360, transform: 'rotateY(14deg)'}}>
          <Glass w={470} h={250} color={C.or} at={3.34}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '34px 30px'}}>
              <div style={{width: 110, height: 110, borderRadius: 30, background: hexA(C.or, 0.16), border: `2px solid ${C.or}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Headset s={70} c={C.or2} />
              </div>
              <div>
                <div style={{fontFamily: F.mono, fontSize: 22, color: C.mute}}>CONFIRMATION</div>
                <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.1}}>
                  <span style={{color: C.or}}>wahdek</span>
                  <br />à la main
                </div>
              </div>
            </div>
          </Glass>
        </div>
        <div style={{position: 'absolute', left: 560, top: 1360, transform: 'rotateY(-14deg)'}}>
          <Glass w={460} h={250} color={C.blue} at={4.56}>
            <div style={{padding: '28px 30px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Brand name="meta_color" h={44} />
                <div style={{fontWeight: 800, fontSize: 36}}>Meta Ads</div>
              </div>
              <div style={{marginTop: 24, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 20px', borderRadius: 18, background: hexA(C.red, 0.18 + 0.12 * Math.max(0, Math.sin(t * 9))), border: `2px solid ${C.red}`, width: 'fit-content'}}>
                <Pause s={34} c={C.red} />
                <div style={{fontWeight: 800, fontSize: 34, color: '#FFB3AE'}}>en pause</div>
              </div>
            </div>
          </Glass>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================= scene 2 · intensifier (5.37 – 9.15) ================= */
const Scene2: React.FC = () => {
  const t = useT();
  const s = push(t, T1, T2, 0.12);
  const n = Math.round(interpolate(t, [5.45, 6.75], [0, 30], {...clamp, easing: (x) => 1 - (1 - x) * (1 - x)}));
  const punch = t > 6.75 ? 1 + 0.12 * (1 - ramp(t, 6.75, 7.0)) : 1;
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 50%'}}>
      {/* tunnel of the same sentence, coming at the camera */}
      <div style={{position: 'absolute', inset: 0, perspective: 1200}}>
        {Array.from({length: 9}).map((_, i) => {
          const at = 5.5 + i * 0.13;
          if (t < at) return null;
          const z = -1400 + ((t - at) * 380 + i * 40);
          const side = i % 2 === 0 ? -1 : 1;
          const op = ramp(t, at, at + 0.2) * (z > 100 ? 0 : 0.85);
          return (
            <div key={i} style={{position: 'absolute', left: 540 + side * (200 + (i % 3) * 40) - 260, top: 560 + (i % 4) * 230, transform: `translateZ(${z}px) rotateY(${-side * 12}deg)`, opacity: op}}>
              <div style={{width: 520, padding: '22px 30px', borderRadius: 30, background: 'rgba(14,22,44,0.85)', border: `3px solid ${hexA(C.or, 0.8)}`, boxShadow: `0 0 26px ${hexA(C.or, 0.45)}`, fontFamily: F.ui, fontWeight: 700, fontSize: 34, color: C.cream, display: 'flex', alignItems: 'center', gap: 16}}>
                <Phone s={36} c={C.or2} />« Allo, t2akkedli el commande ? »
              </div>
            </div>
          );
        })}
      </div>
      {/* the counter */}
      <Abs x={540} y={1040} style={{transform: `scale(${spr(t, 5.45, 12, 180) * punch})`}}>
        <div style={{textAlign: 'center'}}>
          <div style={{fontFamily: F.it, fontWeight: 800, fontSize: 330, lineHeight: 1, color: C.or, textShadow: `0 0 30px ${hexA(C.or, 0.8)}, 0 0 90px ${hexA(C.or, 0.45)}`, fontVariantNumeric: 'tabular-nums'}}>{String(n).padStart(2, '0')}</div>
          <div style={{fontFamily: F.mono, fontSize: 40, color: C.cream, letterSpacing: 4, marginTop: 6}}>APPELS / JOUR</div>
        </div>
      </Abs>
      {/* no time left for the ads */}
      <div style={{position: 'absolute', left: 170, top: 1420}}>
        <Glass w={740} h={230} color={C.blue} at={7.98}>
          <div style={{padding: '28px 34px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'space-between'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Brand name="meta_color" h={44} />
                <div style={{fontWeight: 800, fontSize: 36}}>Wa9t lel ads</div>
              </div>
              <div style={{fontFamily: F.mono, fontWeight: 500, fontSize: 40, color: C.red}}>0 min</div>
            </div>
            <div style={{marginTop: 28, height: 22, borderRadius: 12, background: 'rgba(255,255,255,0.1)', overflow: 'hidden'}}>
              <div style={{width: `${(1 - ramp(t, 8.1, 8.6)) * 70}%`, height: '100%', borderRadius: 12, background: C.red, boxShadow: `0 0 16px ${C.red}`}} />
            </div>
          </div>
        </Glass>
      </div>
    </AbsoluteFill>
  );
};

/* ================= scene 3 · solution (9.15 – 14.76) ================= */
const LOGOS: [string, number, number][] = [
  ['converty', 200, 11.7],
  ['woocommerce', 540, 11.9],
  ['shopify', 880, 12.1],
];
const PW = 760;
const PSC = PW / 1080;
const PH = 1500 * PSC;
const PTOP = 530;

const Scene3: React.FC = () => {
  const t = useT();
  const s = push(t, T2, T3, 0.08);
  const big = ramp(t, 10.82, 10.95);
  const toCorner = ramp(t, 11.75, 12.15, 'inout');
  const app = ramp(t, 11.9, 12.3);
  const tilesOut = out(t, 12.85);
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 50%'}}>
      {/* light beam on "solution" */}
      {t > 10.0 && (
        <div style={{position: 'absolute', left: 540 - 220, top: 0, width: 440, height: 1500, background: `linear-gradient(180deg, ${hexA(C.or, 0)} 0%, ${hexA(C.or, 0.18 * ramp(t, 10.0, 10.5))} 60%, ${hexA(C.or, 0)} 100%)`, filter: 'blur(30px)', opacity: 1 - app * 0.6}} />
      )}
      {/* the app list (real) */}
      {app > 0 && (
        <div style={{position: 'absolute', left: (1080 - PW) / 2, top: PTOP, transform: `perspective(1600px) rotateX(${(1 - app) * 12}deg) scale(${0.86 + 0.14 * app})`, opacity: app}}>
          <AppFrame w={PW} h={PH} at={11.9}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${PSC})`, transformOrigin: '0 0'}}>
              <Sequence from={Math.round(toNew(11.9) * FPS)} layout="none">
                <OffthreadVideo src={staticFile('app/list.mp4')} muted />
              </Sequence>
            </div>
          </AppFrame>
        </div>
      )}
      {/* PayCoin E-com tile: big on "solution", then docks above the app */}
      {t > 10.82 && (
        <Abs x={lerp(540, 540, toCorner)} y={lerp(900, PTOP - 10, toCorner)} style={{transform: `scale(${(1.25 - 0.25 * big) * (1 - 0.4 * toCorner)})`, zIndex: 5}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '24px 40px', borderRadius: 40, background: 'rgba(10,16,32,0.92)', border: `4px solid ${C.or}`, boxShadow: `0 0 26px ${hexA(C.or, 0.9)}, 0 0 90px ${hexA(C.or, 0.45)}`}}>
            <PayLogo size={96} />
            <div style={{fontFamily: F.it, fontWeight: 800, fontSize: 62, color: C.cream, whiteSpace: 'nowrap'}}>
              PayCoin <span style={{color: C.or}}>E-com</span>
            </div>
          </div>
        </Abs>
      )}
      {/* 3 sources -> 1 list */}
      {LOGOS.map(([n, x, at]) => {
        if (t < at || tilesOut <= 0) return null;
        const line = ramp(t, at + 0.15, at + 0.5);
        return (
          <React.Fragment key={n}>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: tilesOut}}>
              <path d={`M${x} 1585 C ${x} 1480, 540 1500, 540 ${PTOP + PH - 40}`} stroke={C.or} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={`${line} 1`} style={{filter: `drop-shadow(0 0 8px ${C.or})`}} />
              {line > 0 && line < 1 && <circle cx={lerp(x, 540, line)} cy={lerp(1585, PTOP + PH - 40, line)} r={9} fill={C.gold} style={{filter: `drop-shadow(0 0 10px ${C.gold})`}} />}
            </svg>
            <Abs x={x} y={1660} style={{opacity: tilesOut}}>
              <Glass w={270} h={150} color={C.or} at={at} r={30}>
                <div style={{position: 'absolute', inset: 16, borderRadius: 20, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Brand name={n} h={n === 'woocommerce' ? 40 : n === 'converty' ? 66 : 62} />
                </div>
              </Glass>
            </Abs>
          </React.Fragment>
        );
      })}
      <Chip x={300} y={1660} at={12.9} until={14.6}>
        18 statuts
      </Chip>
      <Chip x={790} y={1660} at={13.45} until={14.6}>
        <svg width={44} height={44} viewBox="0 0 24 24" style={{transform: `rotate(${(t - 13.45) * 300}deg)`}}>
          <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8 M4 4v4h4 M4 13a8 8 0 0 0 14.3 4.9L20 16 M20 20v-4h-4" stroke={C.or} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </svg>
        Refresh 10s
      </Chip>
      <Chip x={540} y={1100} at={13.7} until={14.6} size={54} color={C.gold}>
        3 sources <span style={{color: C.or}}>→ 1 liste</span>
      </Chip>
    </AbsoluteFill>
  );
};

/** neon frame for the real app screen (no mirrored copy: puddle glow instead) */
const AppFrame: React.FC<{w: number; h: number; at: number; color?: string; children: React.ReactNode}> = ({w, h, at, color = C.or, children}) => {
  const t = useT();
  const g = glowOn(t, at, 0.3);
  return (
    <div style={{position: 'relative', width: w, height: h}}>
      <div style={{position: 'absolute', inset: -10, borderRadius: 50, border: `5px solid ${hexA(color, 0.4 + 0.6 * g)}`, boxShadow: `0 0 ${22 * g}px ${hexA(color, 0.9 * g)}, 0 0 ${90 * g}px ${hexA(color, 0.4 * g)}`}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', background: '#fff'}}>{children}</div>
      <div style={{position: 'absolute', left: w * 0.1, right: w * 0.1, top: h + 30, height: 90, borderRadius: '50%', background: hexA(color, 0.35 * g), filter: 'blur(28px)'}} />
    </div>
  );
};

/* ================= scene 4 · the app (14.76 – 22.8) ================= */
const AW = 840;
const ASC = AW / 1080;
const AH = 1640 * ASC;
const ATOP = 440;

const Scene4: React.FC = () => {
  const t = useT();
  const s = push(t, T3, T4, 0.035);
  const ph = t < 15.1 ? 'list' : t < 16.8 ? 'filtA' : t < 17.7 ? 'filtB' : t < 19.66 ? 'dup' : t < 20.55 ? 'status' : 'sheet';
  const dupIn = ramp(t, 18.4, 18.65);
  const badge = spr(t, 18.92, 10, 200);
  const conf = spr(t, 20.05, 11, 220);
  const sheetUp = ramp(t, 20.6, 20.9);
  const sheetDown = ramp(t, 21.45, 21.7, 'in');
  const tap = ramp(t, 21.3, 21.35) * (1 - ramp(t, 21.4, 21.5));
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', left: (1080 - AW) / 2, top: ATOP}}>
        <AppFrame w={AW} h={AH} at={14.7}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${ASC})`, transformOrigin: '0 0'}}>
            {ph === 'list' && <Img src={staticFile('app/list.png')} />}
            {ph === 'filtA' && (
              <Sequence from={Math.round(toNew(15.1) * FPS)} layout="none">
                <OffthreadVideo src={staticFile('app/filtA.mp4')} muted />
              </Sequence>
            )}
            {ph === 'filtB' && (
              <Sequence from={Math.round(toNew(16.8) * FPS)} layout="none">
                <OffthreadVideo src={staticFile('app/filtB.mp4')} muted />
              </Sequence>
            )}
            {ph === 'dup' && (
              <>
                <Img src={staticFile('app/pending.png')} />
                <div style={{position: 'absolute', left: 8, top: 383, width: 1064, height: 342, background: '#F6F7FC', borderRadius: 30, opacity: dupIn}} />
                <Img src={staticFile('app/card_dup.png')} style={{position: 'absolute', left: 8, top: 383, opacity: dupIn, transform: `translateX(${(1 - dupIn) * 300}px)`}} />
                {[383, 740].map((y) => (
                  <React.Fragment key={y}>
                    <div style={{position: 'absolute', left: 10, top: y + 2, width: 1060, height: 336, borderRadius: 30, border: `7px solid ${C.red}`, boxShadow: `0 0 24px ${hexA(C.red, 0.6)}`, opacity: Math.min(1, badge) * (0.75 + 0.25 * Math.sin((t - 18.9) * 9))}} />
                    <div style={{position: 'absolute', left: 330, top: y + 22, transform: `scale(${badge})`, transformOrigin: '0 50%', background: C.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 34, padding: '6px 18px', borderRadius: 10}}>⚠ Doublon 24h</div>
                  </React.Fragment>
                ))}
              </>
            )}
            {ph === 'status' && (
              <>
                <Img src={staticFile('app/status.png')} />
                <div style={{position: 'absolute', left: 676, top: 655, width: 330, height: 56, borderRadius: 12, border: `5px solid ${C.green}`, background: 'rgba(33,164,83,0.12)', transform: `scale(${conf})`}} />
                <div style={{position: 'absolute', left: lerp(980, 860, ramp(t, 19.7, 20.0)), top: lerp(520, 668, ramp(t, 19.7, 20.0))}}>
                  <Cursor s={84} press={ramp(t, 20.0, 20.05) * (1 - ramp(t, 20.1, 20.2))} />
                </div>
              </>
            )}
            {ph === 'sheet' && (
              <>
                <Img src={staticFile('app/pending.png')} />
                <div style={{position: 'absolute', inset: 0, background: 'rgba(11,20,48,0.4)', opacity: sheetUp * (1 - sheetDown)}} />
                <Img src={staticFile('app/sheet.png')} style={{position: 'absolute', top: 0, clipPath: 'inset(1000px 0 0 0)', transform: `translateY(${(1 - sheetUp) * 700 + sheetDown * 900}px)`}} />
                {sheetDown < 1 && sheetUp > 0.5 && (
                  <div style={{position: 'absolute', left: lerp(1000, 820, ramp(t, 20.9, 21.28)), top: lerp(1800, 1530, ramp(t, 20.9, 21.28)) + sheetDown * 900}}>
                    <Cursor s={84} press={tap} />
                  </div>
                )}
              </>
            )}
          </div>
        </AppFrame>
      </div>
      {/* parcel created */}
      {t > 21.74 && (
        <Abs x={540} y={ATOP + AH - 260} style={{transform: `scale(${spr(t, 21.74, 10, 200)})`}}>
          <Glass w={720} h={210} color={C.gold} at={21.74} reflect={false}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 36px'}}>
              <Box s={120} />
              <div>
                <div style={{fontFamily: F.it, fontWeight: 800, fontSize: 56, display: 'flex', alignItems: 'center', gap: 16}}>
                  Colis créé <Check s={50} />
                </div>
                <div style={{fontFamily: F.mono, fontSize: 28, color: C.mute}}>#3111 · Insta Delivery · auto</div>
              </div>
            </div>
          </Glass>
        </Abs>
      )}
      <Chip x={540} y={1790} at={15.0} until={17.55}>
        <svg width={44} height={44} viewBox="0 0 24 24">
          <path d="M3 5h18l-7 8v6l-4 2v-8z" stroke={C.or} strokeWidth={2.2} fill="none" strokeLinejoin="round" />
        </svg>
        Filtre : <span style={{color: C.or}}>Pending</span>
      </Chip>
      {/* 3 steps under the phone */}
      {t > 17.7 && (
        <div style={{position: 'absolute', left: 40, right: 40, top: 1755, display: 'flex', justifyContent: 'center', gap: 18}}>
          {(
            [
              ['Pending', 17.75, C.or],
              ['Doublon', 18.92, C.red],
              ['Confirmed', 20.05, C.green],
              ['Colis', 21.74, C.gold],
            ] as [string, number, string][]
          ).map(([txt, at, c], i) => {
            const on = t >= at;
            const g = glowOn(t, at);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18}}>
                {i > 0 && <div style={{width: 26, height: 4, borderRadius: 2, background: on ? c : 'rgba(255,255,255,0.18)'}} />}
                <div style={{padding: '12px 22px', borderRadius: 40, border: `3px solid ${on ? c : 'rgba(255,255,255,0.18)'}`, boxShadow: on ? `0 0 ${18 * g}px ${hexA(c, 0.7 * g)}` : 'none', background: 'rgba(10,16,32,0.85)', fontFamily: F.ui, fontWeight: 800, fontSize: 32, color: on ? C.cream : '#5D6A84', whiteSpace: 'nowrap'}}>{txt}</div>
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ================= scene 5 · payoff (22.8 – 26.05) ================= */
const OptionCard: React.FC<{n: string; title: string; sub: string; icon: React.ReactNode; color: string; at: number; items: string[]}> = ({n, title, sub, icon, color, at, items}) => {
  const t = useT();
  return (
    <Glass w={430} h={640} color={color} at={at} r={40}>
      <div style={{padding: '36px 34px'}}>
        <div style={{fontFamily: F.mono, fontSize: 26, color, letterSpacing: 3}}>{n}</div>
        <div style={{marginTop: 26, width: 130, height: 130, borderRadius: 34, background: hexA(color, 0.16), border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{icon}</div>
        <div style={{marginTop: 30, fontFamily: F.it, fontWeight: 800, fontSize: 52, lineHeight: 1.05}}>{title}</div>
        <div style={{marginTop: 10, fontSize: 30, color: C.mute, fontWeight: 600}}>{sub}</div>
        <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 14}}>
          {items.map((it, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, fontSize: 28, fontWeight: 700, opacity: ramp(t, at + 0.3 + i * 0.15, at + 0.45 + i * 0.15)}}>
              <Check s={30} c={color} />
              {it}
            </div>
          ))}
        </div>
      </div>
    </Glass>
  );
};

const Scene5: React.FC = () => {
  const t = useT();
  const s = push(t, T4, T5, 0.12);
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
      <div style={{position: 'absolute', inset: 0, perspective: 1700}}>
        <div style={{position: 'absolute', left: 70, top: 700, transform: 'rotateY(16deg)'}}>
          <OptionCard
            n="OPTION 1"
            title="CRM wahdek"
            sub="tekhdem wahdek"
            color={C.blue}
            at={23.14}
            icon={<PayLogo size={86} />}
            items={['1 liste', 'Filtre + doublons', 'Colis auto']}
          />
        </div>
        <div style={{position: 'absolute', left: 580, top: 700, transform: 'rotateY(-16deg)'}}>
          <OptionCard n="OPTION 2" title="E-com Service" sub="nconfirmiwlek" color={C.or} at={24.0} icon={<Headset s={84} c={C.or2} />} items={['Équipe confirmation', 'Appels clients', 'Toi: ads']} />
        </div>
      </div>
      <Abs x={540} y={1010} style={{transform: `scale(${spr(t, 23.88, 9, 220)})`}}>
        <div style={{width: 110, height: 110, borderRadius: 60, background: C.bg0, border: `3px solid ${C.gold}`, boxShadow: `0 0 24px ${hexA(C.gold, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.it, fontWeight: 800, fontSize: 44, color: C.gold}}>ya</div>
      </Abs>
    </AbsoluteFill>
  );
};

/* ================= scene 6 · CTA (26.05 – end) ================= */
const Scene6: React.FC = () => {
  const t = useT();
  const s = push(t, T5, DURATION, 0.07);
  const typed = 'ECOMTIPS'.slice(0, Math.max(0, Math.min(8, Math.floor((t - 28.95) / 0.07) + 1)));
  const sent = ramp(t, 29.75, 30.2, 'inout');
  return (
    <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', left: 110, top: 560}}>
        <Glass w={860} h={830} color={C.or} at={26.1} r={46}>
          <div style={{padding: '40px 46px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <PayLogo size={84} />
              <div style={{fontFamily: F.it, fontWeight: 800, fontSize: 54}}>
                PayCoin <span style={{color: C.or}}>E-com</span>
              </div>
            </div>
            <div style={{marginTop: 36, fontFamily: F.mono, fontSize: 28, color: C.mute, letterSpacing: 3}}>ESSAI GRATUIT</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 4}}>
              <div style={{fontFamily: F.it, fontWeight: 800, fontSize: 210, lineHeight: 1, color: C.or, textShadow: `0 0 26px ${hexA(C.or, 0.8)}, 0 0 80px ${hexA(C.or, 0.4)}`, transform: `scale(${t < 26.48 ? 0 : spr(t, 26.48, 10, 200)})`, transformOrigin: '0 80%'}}>15</div>
              <div style={{fontFamily: F.it, fontWeight: 800, fontSize: 80, opacity: ramp(t, 26.6, 26.8)}}>jours</div>
            </div>
            <div style={{marginTop: 26, display: 'flex', gap: 18, alignItems: 'center'}}>
              {t > 27.46 && (
                <div style={{padding: '14px 30px', borderRadius: 40, background: hexA(C.or, 0.15), border: `3px solid ${C.or}`, fontWeight: 800, fontSize: 44, transform: `scale(${spr(t, 27.46, 10, 210)})`}}>Pro Growth</div>
              )}
              {t > 28.14 && (
                <div style={{padding: '14px 30px', borderRadius: 40, background: C.gold, color: '#1A1206', fontFamily: F.it, fontWeight: 800, fontSize: 44, transform: `rotate(-4deg) scale(${1.4 - 0.4 * ramp(t, 28.14, 28.26)})`, opacity: ramp(t, 28.14, 28.2), boxShadow: `0 0 30px ${hexA(C.gold, 0.6)}`}}>blech · 0 DT</div>
              )}
            </div>
            <div style={{marginTop: 40, display: 'flex', flexDirection: 'column', gap: 16}}>
              {['Commandes fi liste wahda', 'Filtre Pending + doublons', 'Colis yetsna3 wahdou'].map((it, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 700, opacity: ramp(t, 26.7 + i * 0.25, 26.9 + i * 0.25)}}>
                  <Check s={38} c={C.or} />
                  {it}
                </div>
              ))}
            </div>
          </div>
        </Glass>
      </div>
      {/* comment bar */}
      {t > 28.44 && (
        <Abs x={540} y={1600} style={{transform: `scale(${spr(t, 28.44, 11, 200)})`}}>
          <div style={{width: 860, height: 120, borderRadius: 60, background: 'rgba(10,16,32,0.92)', border: `3px solid ${hexA(C.cream, 0.35)}`, display: 'flex', alignItems: 'center', padding: '0 14px 0 40px', gap: 20, boxShadow: `0 0 30px ${hexA(C.or, 0.25)}`}}>
            <div style={{flex: 1, fontFamily: F.ui, fontWeight: 800, fontSize: 46, color: typed ? C.cream : C.mute, opacity: 1 - sent}}>
              {typed || 'Ajouter un commentaire…'}
              {typed && typed.length < 8 && <span style={{color: C.or, opacity: Math.floor(t * 4) % 2}}>|</span>}
            </div>
            <div style={{width: 92, height: 92, borderRadius: 50, background: C.or, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 24px ${hexA(C.or, 0.8)}`, transform: `scale(${1 - 0.15 * ramp(t, 29.72, 29.76) * (1 - ramp(t, 29.8, 29.9))})`}}>
              <svg width={46} height={46} viewBox="0 0 24 24" style={{transform: `translate(${sent * 400}px, ${-sent * 300}px)`, opacity: 1 - sent}}>
                <path d="M3 11.5 L21 3 L14 21 L11 13 Z" fill="#fff" />
              </svg>
            </div>
          </div>
        </Abs>
      )}
      <Chip x={540} y={1780} at={30.0} color={C.gold} size={36}>
        nfasserlek fel <span style={{color: C.or}}>DM</span>
      </Chip>
    </AbsoluteFill>
  );
};

/* ================= transitions ================= */
/** diagonal dark band sweeping across (ref 4.0–4.3 s) */
const BandWipe: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const p = ramp(t, at - 0.2, at + 0.2, 'inout');
  if (p <= 0 || p >= 1) return null;
  const x = lerp(-2600, 1500, p);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: x, top: -600, width: 1700, height: 3200, transform: 'rotate(24deg)', background: `linear-gradient(90deg, rgba(1,2,8,0) 0%, #010208 18%, #010208 82%, rgba(1,2,8,0) 100%)`}}>
        <div style={{position: 'absolute', right: 300, top: 0, bottom: 0, width: 6, background: C.or, boxShadow: `0 0 30px ${C.or}`}} />
      </div>
    </AbsoluteFill>
  );
};

/** vertical slats close then open (ref 7.0–7.3 s) */
const SlatWipe: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  if (t < at - 0.22 || t > at + 0.24) return null;
  const N = 8;
  return (
    <AbsoluteFill>
      {Array.from({length: N}).map((_, i) => {
        const d = i * 0.015;
        const close = ramp(t, at - 0.2 + d, at - 0.04 + d, 'inout');
        const open = ramp(t, at + 0.02 + d, at + 0.2 + d, 'inout');
        const w = close * (1 - open);
        return <div key={i} style={{position: 'absolute', top: 0, bottom: 0, left: (1080 / N) * i, width: 1080 / N + 1, background: '#010208', transform: `scaleX(${w})`, transformOrigin: i % 2 ? '0 50%' : '100% 50%', borderRight: w > 0.05 ? `2px solid ${hexA(C.or, 0.6)}` : undefined}} />;
      })}
    </AbsoluteFill>
  );
};

/** light shards crossing (ref 19.5–20.2 s) */
const ShardWipe: React.FC<{at: number; burst?: boolean}> = ({at, burst}) => {
  const t = useT();
  const p = ramp(t, at - 0.18, at + 0.2, 'inout');
  if (p <= 0 || p >= 1) return null;
  const flash = 1 - Math.min(1, Math.abs(t - at) / 0.12);
  const shards = Array.from({length: 7});
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {shards.map((_, i) => {
        const ang = burst ? (i / shards.length) * 360 : 0;
        const off = burst ? p * 1500 : lerp(-1400, 1400, p) + (i - 3) * 160;
        const c = i % 3 === 0 ? C.cream : i % 3 === 1 ? C.or : C.gold;
        return (
          <svg key={i} width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.85 * (1 - Math.abs(p - 0.5) * 1.6)}}>
            <g transform={burst ? `translate(540 960) rotate(${ang}) translate(${off * 0.3} 0)` : `translate(${off} ${(i - 3) * 200}) rotate(-30 540 960)`}>
              <polygon points={burst ? `0,-30 ${300 + i * 40},0 0,30` : `${400 + i * 20},${300 + i * 140} ${700 + i * 10},${900 + i * 60} ${460 + i * 30},${1500}`} fill={hexA(c, 0.7)} style={{filter: `drop-shadow(0 0 20px ${c})`}} />
            </g>
          </svg>
        );
      })}
      <AbsoluteFill style={{background: burst ? C.cream : '#FFE2CC', opacity: flash * (burst ? 0.5 : 0.4)}} />
    </AbsoluteFill>
  );
};

/* ================= sound ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  ['woosh_air_deep', 0.0, 0.45],
  ['tone_quick', 0.15, 0.35],
  ['buzz_wrong', 0.62, 0.3, 0.5],
  ['msg_alert', 0.9, 0.4],
  ['snap_tap', 2.06, 0.55],
  ['woosh_quick', 3.15, 0.3],
  ['tone_quick', 3.34, 0.35],
  ['pop_alert', 4.56, 0.45],
  ['woosh_wind', 5.17, 0.55, 0.8],
  ['tick_fast', 5.45, 0.4, 1.3],
  ['stamp_soft', 6.75, 0.5],
  ['buzz_short', 7.98, 0.35],
  ['woosh_quick', 8.95, 0.5],
  ['chime_crystal', 10.1, 0.35],
  ['long_pop', 10.82, 0.5],
  ['plastic_click', 11.7, 0.35],
  ['plastic_click', 11.9, 0.35],
  ['plastic_click', 12.1, 0.35],
  ['woosh_quick', 12.2, 0.3],
  ['pop_alert', 12.9, 0.35],
  ['snap_tap', 13.45, 0.35],
  ['stamp_wood', 13.7, 0.4],
  ['woosh_air_deep', 14.6, 0.5],
  ['plastic_click', 15.45, 0.4],
  ['plastic_click', 17.0, 0.4],
  ['woosh_quick', 18.4, 0.3],
  ['buzz_wrong', 18.92, 0.35, 0.5],
  ['plastic_click', 20.02, 0.45],
  ['paper_quick', 20.6, 0.35],
  ['plastic_click', 21.3, 0.45],
  ['stamp_wood', 21.74, 0.45],
  ['confirm_tone', 21.85, 0.35],
  ['woosh_wind', 22.62, 0.55, 0.8],
  ['tone_quick', 23.14, 0.35],
  ['bubble_pop', 23.88, 0.35],
  ['tone_quick', 24.0, 0.35],
  ['chime_quick', 24.8, 0.35],
  ['woosh_air_deep', 25.9, 0.55],
  ['chime_bell', 26.48, 0.35],
  ['check_box', 26.7, 0.3],
  ['check_box', 26.95, 0.3],
  ['check_box', 27.2, 0.3],
  ['pop_alert', 27.46, 0.4],
  ['stamp_soft', 28.14, 0.5],
  ['coin_drop', 28.2, 0.3],
  ['bubble_pop', 28.44, 0.3],
  ...Array.from({length: 8}).map((_, i) => ['type_soft', 28.95 + i * 0.07, 0.45] as Cue),
  ['plastic_click', 29.72, 0.45],
  ['woosh_quick', 29.8, 0.35],
  ['pop_alert', 30.0, 0.35],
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
const TINT: [number, string][] = [
  [0, C.or],
  [T1, C.or],
  [T2, C.or],
  [T3, C.or],
  [T4, C.blue],
  [T5, C.or],
];

export const Video: React.FC = () => {
  const t = useT();
  const frame = useCurrentFrame();
  const tint = [...TINT].reverse().find(([a]) => t >= a)?.[1] ?? C.or;
  const iris = ramp(t, T3 - 0.16, T3 + 0.34, 'inout');
  const end = 1 - ramp(t, DURATION - 0.35, DURATION);
  const scene = (() => {
    if (t < T1) return <Scene1 />;
    if (t < T2) return <Scene2 />;
    if (t < T3 - 0.16) return <Scene3 />;
    if (t < T4) {
      if (iris >= 1) return <Scene4 />;
      // pill iris: new scene opens in a capsule that grows into the full frame
      const w = lerp(120, 1300, iris);
      const h = lerp(420, 2400, Math.pow(iris, 0.7));
      return (
        <>
          <AbsoluteFill style={{opacity: 1 - 0.6 * iris}}>
            <Scene3 />
          </AbsoluteFill>
          <AbsoluteFill style={{clipPath: `inset(${(1920 - h) / 2}px ${(1080 - w) / 2}px round ${w / 2}px)`}}>
            <Stage tint={C.or} />
            <Scene4 />
          </AbsoluteFill>
          <div style={{position: 'absolute', left: (1080 - w) / 2, top: (1920 - h) / 2, width: w, height: h, borderRadius: w / 2, border: `4px solid ${hexA(C.or, 1 - iris)}`, boxShadow: `0 0 40px ${hexA(C.or, 0.8 * (1 - iris))}`}} />
        </>
      );
    }
    if (t < T5) return <Scene5 />;
    return <Scene6 />;
  })();
  return (
    <AbsoluteFill style={{background: C.bg0, fontFamily: F.ui}}>
      <AbsoluteFill style={{opacity: end}}>
        <Stage tint={tint} />
        {scene}
        <Caption />
        <div style={{position: 'absolute', bottom: 40, width: 1080, textAlign: 'center', fontFamily: F.mono, fontSize: 24, color: '#5D6A84', letterSpacing: 2}}>app.paycoin.uno</div>
        <BandWipe at={T1} />
        <SlatWipe at={T2} />
        <ShardWipe at={T4} />
        <ShardWipe at={T5} burst />
      </AbsoluteFill>
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(toOld(f / FPS), [0, 0.4, 29.6, DURATION], [0.0, 0.26, 0.28, 0], clamp)} />
      <Sfx />
      {frame < 0 && null}
    </AbsoluteFill>
  );
};
