import React from 'react';
import {Img, staticFile, spring} from 'remotion';
import {F, FPS, lerp, ramp, useT} from './theme';
import {Icon, IconName} from './Icons';

/* PayCoin palette in the one-hue recipe of the blue-data reference (navy + orange + cream, gold sparkles) */
export const K = {
  navy0: '#04060D',
  navy: '#0B1430',
  navyMid: '#16275A',
  orange: '#FF5E00',
  orange2: '#FF8A3D',
  peach: '#FFC9A0',
  cream: '#FFF6EE',
  gold: '#FFD77A',
  ink: '#0B1430',
  grey: '#9AA3B5',
};
export const GLOSS = `linear-gradient(150deg, #FFFFFF 0%, #FFE6D2 30%, ${K.orange2} 72%, ${K.orange} 100%)`;
export const GLOSS_DARK = `linear-gradient(150deg, ${K.orange2} 0%, ${K.orange} 45%, #A83A00 100%)`;
export const GLASS = 'linear-gradient(160deg, rgba(255,255,255,0.95), rgba(255,236,220,0.78))';

export const spr = (t: number, at: number, damping = 13, stiffness = 140) =>
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 1}});
export const easeIO = (t: number, a: number, b: number) => ramp(t, a, b, true);

export const Abs: React.FC<{x: number; y: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, style, children}) => (
  <div style={{position: 'absolute', left: x, top: y, ...style, transform: `translate(-50%,-50%) ${style?.transform ?? ''}`}}>{children}</div>
);

/* pulsing ring button (corner rigs of the reference) */
export const RingButton: React.FC<{x: number; y: number; at: number; size?: number; phase?: number}> = ({x, y, at, size = 70, phase = 0}) => {
  const t = useT();
  if (t < at) return null;
  const s = spr(t, at, 12);
  return (
    <Abs x={x} y={y} style={{transform: `scale(${s})`}}>
      <div style={{position: 'relative', width: size, height: size}}>
        {[0, 1].map((k) => {
          const p = (((t - at) * 0.9 + k * 0.5 + phase) % 1 + 1) % 1;
          return <div key={k} style={{position: 'absolute', inset: 0, borderRadius: size, border: `3px solid ${K.orange2}`, transform: `scale(${1 + p * 1.1})`, opacity: 1 - p}} />;
        })}
        <div style={{position: 'absolute', inset: size * 0.08, borderRadius: size, border: '3px solid rgba(255,255,255,0.85)'}} />
        <div style={{position: 'absolute', inset: size * 0.3, borderRadius: size, background: '#fff', boxShadow: `0 0 20px ${K.orange2}`}} />
      </div>
    </Abs>
  );
};

/* glossy ribbon from a corner to a point */
export const Ribbon: React.FC<{x0: number; y0: number; x1: number; y1: number; at: number; w?: number}> = ({x0, y0, x1, y1, at, w = 90}) => {
  const t = useT();
  const p = ramp(t, at, at + 0.6);
  if (p <= 0) return null;
  const xe = lerp(x0, x1, p);
  const ye = lerp(y0, y1, p);
  const mx = (x0 + xe) / 2 + (ye - y0) * 0.25;
  const my = (y0 + ye) / 2 - (xe - x0) * 0.25;
  const id = `rb${Math.round(x0)}${Math.round(y0)}`;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id={id} x1={x0} y1={y0} x2={x1} y2={y1} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={K.orange} stopOpacity="0.95" />
          <stop offset="1" stopColor={K.peach} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <path d={`M ${x0} ${y0} Q ${mx} ${my} ${xe} ${ye}`} stroke={`url(#${id})`} strokeWidth={w} strokeLinecap="round" fill="none" opacity={0.9} />
      <path d={`M ${x0} ${y0} Q ${mx} ${my} ${xe} ${ye}`} stroke="rgba(255,255,255,0.35)" strokeWidth={w * 0.18} strokeLinecap="round" fill="none" transform="translate(-10,-6)" />
    </svg>
  );
};

/* 4-point sparkle star */
export const Sparkle: React.FC<{x: number; y: number; size?: number; rot?: number; op?: number}> = ({x, y, size = 60, rot = 0, op = 1}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `rotate(${rot}deg)`, opacity: op, filter: `drop-shadow(0 0 10px ${K.gold})`, overflow: 'visible'}}>
    <path d="M0 -50 C 6 -8, 8 -6, 50 0 C 8 6, 6 8, 0 50 C -6 8, -8 6, -50 0 C -8 -6, -6 -8, 0 -50 Z" fill="#FFF8E6" />
  </svg>
);
/** sparkle that travels from (x0,y0) to (x1,y1) between a and b */
export const SparkleTravel: React.FC<{a: number; b: number; x0: number; y0: number; x1: number; y1: number; size?: number}> = ({a, b, x0, y0, x1, y1, size = 70}) => {
  const t = useT();
  if (t < a || t > b) return null;
  const p = easeIO(t, a, b);
  const op = Math.min(1, (t - a) / 0.15, (b - t) / 0.15);
  return <Sparkle x={lerp(x0, x1, p)} y={lerp(y0, y1, p)} size={size * (0.7 + 0.3 * Math.sin(p * Math.PI))} rot={p * 90} op={op} />;
};

/* glass notification pill */
export const Pill: React.FC<{icon: IconName; label: string; w?: number; tone?: 'orange' | 'grey'}> = ({icon, label, w = 340, tone = 'orange'}) => (
  <div style={{width: w, height: w * 0.27, borderRadius: w, background: GLASS, boxShadow: '0 18px 40px rgba(0,0,0,0.28), inset 0 2px 0 #fff', display: 'flex', alignItems: 'center', gap: w * 0.04, padding: `0 ${w * 0.05}px`, boxSizing: 'border-box'}}>
    <div style={{width: w * 0.17, height: w * 0.17, borderRadius: w, background: tone === 'orange' ? GLOSS_DARK : K.grey, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <Icon name={icon} size={w * 0.095} color="#fff" stroke={2.6} />
    </div>
    <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: w * 0.085, color: K.ink, whiteSpace: 'nowrap'}}>{label}</span>
  </div>
);

/* glossy 3D bubble with an icon */
export const Bubble: React.FC<{icon: IconName; size?: number; label?: string}> = ({icon, size = 170, label}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
    <div style={{width: size, height: size, borderRadius: size, background: `radial-gradient(circle at 32% 28%, #FFFFFF 0%, #FFD9BD 22%, ${K.orange2} 55%, ${K.orange} 78%, #9C3500 100%)`, boxShadow: `0 ${size * 0.15}px ${size * 0.35}px rgba(0,0,0,0.4), inset -${size * 0.06}px -${size * 0.08}px ${size * 0.15}px rgba(120,30,0,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Icon name={icon} size={size * 0.44} color="#fff" stroke={2.3} />
    </div>
    {label && <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: size * 0.17, color: '#fff', textShadow: '0 4px 14px rgba(0,0,0,0.5)'}}>{label}</span>}
  </div>
);

/* avatar disc (client / dashboard eye) */
export const Avatar: React.FC<{size?: number; cold?: number; icon?: IconName}> = ({size = 260, cold = 0, icon = 'user'}) => (
  <div style={{position: 'relative', width: size, height: size, borderRadius: size, background: GLOSS_DARK, boxShadow: `0 ${size * 0.12}px ${size * 0.3}px rgba(0,0,0,0.35), 0 0 ${size * 0.4}px ${K.orange}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(150deg, #E7ECF5, ${K.grey} 60%, #5E6A80)`, opacity: cold}} />
    <div style={{position: 'absolute', left: '12%', top: '8%', width: '45%', height: '30%', borderRadius: '50%', background: 'rgba(255,255,255,0.35)', filter: 'blur(8px)'}} />
    <Icon name={icon} size={size * 0.5} color="#fff" stroke={2.2} />
  </div>
);

/* clock icon (not in Icons) */
export const Clock: React.FC<{size: number; t: number; color?: string}> = ({size, t, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="40" stroke={color} strokeWidth="9" fill="none" />
    <line x1="50" y1="50" x2="50" y2="24" stroke={color} strokeWidth="9" strokeLinecap="round" transform={`rotate(${t * 360} 50 50)`} />
    <line x1="50" y1="50" x2="68" y2="50" stroke={color} strokeWidth="9" strokeLinecap="round" transform={`rotate(${t * 30} 50 50)`} />
  </svg>
);

export const Logo: React.FC<{size: number}> = ({size}) => (
  <Img src={staticFile('logo.png')} style={{width: size, height: size, borderRadius: size * 0.24, boxShadow: '0 18px 44px rgba(0,0,0,0.4)'}} />
);

/* mouse cursor */
export const Cursor: React.FC<{x: number; y: number; click?: number}> = ({x, y, click = 0}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    {click > 0 && click < 1 && <div style={{position: 'absolute', left: -40, top: -40, width: 80, height: 80, borderRadius: 80, border: `4px solid ${K.orange}`, transform: `scale(${0.4 + click})`, opacity: 1 - click}} />}
    <svg width={56} height={64} viewBox="0 0 28 32" style={{filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))', transform: `scale(${1 - (click > 0 && click < 0.4 ? 0.12 : 0)})`}}>
      <path d="M2 2 L2 26 L8.5 20 L13 30 L17.5 28 L13 18.5 L22 18.5 Z" fill="#fff" stroke="#111" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  </div>
);
