import React from 'react';
import {Img, staticFile} from 'remotion';
import {F, K, SHADOW, lerp, mix, ramp, spr, useT} from './theme';

/* ---------- layout helpers ---------- */
export const Abs: React.FC<{x: number; y: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, ...style, transform: `translate(-50%,-50%) ${style?.transform ?? ''}`}}>{children}</div>
);

/** slow float of a card after it lands (ref move 8) */
export const drift = (t: number, seed: number, amp = 1) =>
  `translate(${Math.sin(t * 0.7 + seed) * 7 * amp}px, ${Math.cos(t * 0.55 + seed * 1.7) * 6 * amp}px) rotate(${Math.sin(t * 0.45 + seed * 2.3) * 1.2 * amp}deg)`;

/** card drop: scale 0.92 -> 1 + fade, 0.25 s (ref move 8) */
export const drop = (t: number, at: number) => {
  const p = ramp(t, at, at + 0.28);
  return {opacity: p, s: 0.92 + 0.08 * p};
};

/* ---------- word-by-word ink-in (ref move 1 + 2) ---------- */
export type Tok = {w: string; at: number; b?: boolean; c?: string; low?: boolean} | '\n';

export const Words: React.FC<{toks: Tok[]; y: number; size?: number; width?: number; out?: number}> = ({toks, y, size = 66, width = 960, out}) => {
  const t = useT();
  const lines: Exclude<Tok, '\n'>[][] = [[]];
  toks.forEach((k) => (k === '\n' ? lines.push([]) : lines[lines.length - 1].push(k)));
  const fade = out ? 1 - ramp(t, out, out + 0.2) : 1;
  return (
    <div style={{position: 'absolute', left: (1080 - width) / 2, width, top: y, opacity: fade, fontFamily: F.ui}}>
      {lines.map((ln, li) => (
        <div key={li} style={{display: 'flex', justifyContent: 'center', alignItems: 'baseline', height: ln.some((k) => t >= k.at) ? size * 1.28 : 0, transition: 'none'}}>
          {ln.map((k, i) => {
            if (t < k.at) return null;
            const grow = ramp(t, k.at, k.at + 0.16);
            const ink = ramp(t, k.at, k.at + 0.34);
            const fin = k.c ?? (k.b ? K.ink : K.text);
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  maxWidth: grow * 900,
                  paddingBottom: size * 0.12,
                  marginBottom: -size * 0.12,
                  marginRight: size * 0.26 * grow,
                  fontSize: size * (k.low ? 0.9 : 1),
                  fontWeight: k.b ? 800 : 500,
                  letterSpacing: k.b ? -1 : -0.5,
                  color: mix(K.ghost.length === 7 ? K.ghost : '#CBC6BD', fin.startsWith('#') ? fin : K.ink, ink),
                  transform: `translateY(${(1 - ink) * 12 + (k.low ? size * 0.12 : 0)}px)`,
                }}
              >
                {k.w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/* ---------- hand-drawn underline (ref move 3) ---------- */
export const Swoosh: React.FC<{x0: number; x1: number; y: number; at: number; hold?: number; color?: string}> = ({x0, x1, y, at, hold = 0.6, color = K.orange}) => {
  const t = useT();
  const on = ramp(t, at, at + 0.28);
  const off = ramp(t, at + 0.28 + hold, at + 0.56 + hold, 'inout');
  if (on <= 0 || off >= 1) return null;
  const w = x1 - x0;
  const d = `M ${x0} ${y + 8} C ${x0 + w * 0.3} ${y - 6}, ${x0 + w * 0.7} ${y - 8}, ${x1} ${y + 4}`;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <path d={d} stroke={color} strokeWidth={9} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${on - off} 1`} strokeDashoffset={-off} />
    </svg>
  );
};

/* ---------- connector line that draws (ref move 9 / 10) ---------- */
export const Conn: React.FC<{d: string; at: number; dur?: number; dashed?: boolean; color?: string; w?: number; op?: number}> = ({d, at, dur = 0.25, dashed, color = K.line, w = 3, op = 1}) => {
  const t = useT();
  const p = ramp(t, at, at + dur);
  if (p <= 0) return null;
  const id = 'm' + Array.from(d + at).reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) | 0, 7).toString(36).replace('-', 'n');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: op}}>
      <defs>
        <mask id={id}>
          <path d={d} stroke="#fff" strokeWidth={w + 6} fill="none" pathLength={1} strokeDasharray={`${p} 1`} />
        </mask>
      </defs>
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={dashed ? '2 12' : undefined} mask={`url(#${id})`} />
    </svg>
  );
};

/* ---------- round white icon button (ref move 4) ---------- */
export const Btn: React.FC<{x: number; y: number; at: number; size?: number; children?: React.ReactNode; seed?: number; style?: React.CSSProperties}> = ({x, y, at, size = 170, children, seed = 0, style}) => {
  const t = useT();
  if (t < at) return null;
  const s = spr(t, at, 10, 190);
  return (
    <Abs x={x} y={y} style={{transform: `scale(${s}) ${drift(t, seed, 0.6)}`, ...style}}>
      <div style={{width: size, height: size, borderRadius: size, background: K.white, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
    </Abs>
  );
};

export const Card: React.FC<{w: number; h?: number; r?: number; dark?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({w, h, r = 34, dark, style, children}) => (
  <div style={{width: w, height: h, borderRadius: r, background: dark ? '#141B33' : K.white, boxShadow: SHADOW, overflow: 'hidden', position: 'relative', fontFamily: F.ui, ...style}}>{children}</div>
);

/* ---------- icons ---------- */
export const Brand: React.FC<{name: string; h: number; style?: React.CSSProperties}> = ({name, h, style}) => <Img src={staticFile(`brands/${name}.svg`)} style={{height: h, ...style}} />;

export const PayLogo: React.FC<{size: number}> = ({size}) => <Img src={staticFile('logo.png')} style={{width: size, height: size, borderRadius: size * 0.24}} />;

const stroke = (c: string, w = 2) => ({stroke: c, strokeWidth: w, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const});

export const IcStore: React.FC<{s: number; c?: string}> = ({s, c = K.ink}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M3 9 L4.5 4 H19.5 L21 9 Z" {...stroke(c)} />
    <path d="M3 9 c0 1.6 1.3 2.6 3 2.6 s3-1 3-2.6 c0 1.6 1.3 2.6 3 2.6 s3-1 3-2.6 c0 1.6 1.3 2.6 3 2.6 s3-1 3-2.6" {...stroke(c)} />
    <path d="M5 12 V20 H19 V12 M10 20 V15 H14 V20" {...stroke(c)} />
  </svg>
);
export const IcPhone: React.FC<{s: number; c?: string}> = ({s, c = K.ink}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z" fill={c} />
  </svg>
);
export const IcRefresh: React.FC<{s: number; c?: string}> = ({s, c = K.ink}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8 M4 4v4h4 M4 13a8 8 0 0 0 14.3 4.9L20 16 M20 20v-4h-4" {...stroke(c, 2.2)} />
  </svg>
);
export const IcAlert: React.FC<{s: number; c?: string}> = ({s, c = K.red}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M12 3 L22 20 H2 Z" fill={c} stroke={c} strokeWidth={2} strokeLinejoin="round" />
    <path d="M12 9.5 V14" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
    <circle cx={12} cy={17} r={1.3} fill="#fff" />
  </svg>
);
export const IcSend: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M3 11.5 L21 3 L14 21 L11 13 Z" fill={c} />
  </svg>
);
export const IcDoc: React.FC<{s: number; c?: string}> = ({s, c = K.ink}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M6 2h8l5 5v15H6z" fill={c} />
    <path d="M14 2v5h5" fill="#fff" opacity={0.5} />
    <path d="M9 12h7M9 15.5h7M9 19h4" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
  </svg>
);
export const IcComment: React.FC<{s: number; c?: string}> = ({s, c = K.ink}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M4 5h16v11H9l-5 4z" {...stroke(c, 2.2)} />
  </svg>
);

/* ---------- money (a little gold) ---------- */
export const Bill: React.FC<{w?: number}> = ({w = 170}) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 170 85">
    <rect x={2} y={2} width={166} height={81} rx={10} fill="#5FA77E" stroke="#3E7D59" strokeWidth={3} />
    <rect x={12} y={12} width={146} height={61} rx={6} fill="none" stroke="#CFEBD8" strokeWidth={2} opacity={0.7} />
    <circle cx={85} cy={42} r={20} fill="#CFEBD8" opacity={0.85} />
    <text x={85} y={50} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={22} fill="#2F6B49">DT</text>
    <text x={24} y={34} fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={16} fill="#E8F6EC">50</text>
    <text x={130} y={68} fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={16} fill="#E8F6EC">50</text>
  </svg>
);
export const Coin: React.FC<{s?: number}> = ({s = 80}) => (
  <svg width={s} height={s} viewBox="0 0 80 80">
    <circle cx={40} cy={40} r={37} fill="#E7A92F" />
    <circle cx={40} cy={40} r={30} fill="#F7C95C" stroke="#D99A22" strokeWidth={3} />
    <text x={40} y={48} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={22} fill="#9A6510">DT</text>
  </svg>
);

/* ---------- app recording card: real screen, big and clear ---------- */
export const AppShot: React.FC<{src: string; w: number; crop?: number; video?: boolean; startFrom?: number; style?: React.CSSProperties; children?: React.ReactNode; dim?: number}> = ({w, crop = 1920, style, children, dim = 0, src}) => {
  const sc = w / 1080;
  return (
    <Card w={w} h={crop * sc} r={40} style={style}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sc})`, transformOrigin: '0 0'}}>{children ?? <Img src={staticFile(src)} />}</div>
      {dim > 0 && <div style={{position: 'absolute', inset: 0, background: K.bg, opacity: dim}} />}
    </Card>
  );
};

export const lerpPt = (a: [number, number], b: [number, number], p: number): [number, number] => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
