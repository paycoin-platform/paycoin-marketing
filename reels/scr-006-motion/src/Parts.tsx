import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {C, F, clamp, pop, ramp, useT} from './theme';
import {Icon, IconName} from './Icons';

/** Dark background: soft radial glow, drifting warm leaks, fine dot grid */
export const Background: React.FC<{dim?: number}> = ({dim = 0}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 38%, ${C.bg2} 0%, ${C.bg} 62%)`}}>
      <div
        style={{
          position: 'absolute', width: 900, height: 900, borderRadius: 450,
          left: 300 + Math.sin(t * 0.35) * 160, top: 120 + Math.cos(t * 0.27) * 120,
          background: 'radial-gradient(circle, rgba(255,94,0,0.16), rgba(255,94,0,0) 65%)', filter: 'blur(30px)',
        }}
      />
      <div
        style={{
          position: 'absolute', width: 800, height: 800, borderRadius: 400,
          left: -200 + Math.cos(t * 0.3) * 120, top: 1000 + Math.sin(t * 0.4) * 120,
          background: 'radial-gradient(circle, rgba(246,240,228,0.07), rgba(246,240,228,0) 65%)', filter: 'blur(30px)',
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1.6px, transparent 1.6px)',
          backgroundSize: '44px 44px',
          backgroundPosition: `0px ${-(t * 10) % 44}px`,
          maskImage: 'radial-gradient(80% 60% at 50% 45%, black, transparent)',
        }}
      />
      <AbsoluteFill style={{background: '#000', opacity: dim}} />
    </AbsoluteFill>
  );
};

export const Chip: React.FC<{icon: IconName; bg: string; fg: string; size?: number; scale?: number; style?: React.CSSProperties}> = ({icon, bg, fg, size = 84, scale = 1, style}) => (
  <div
    style={{
      width: size, height: size, borderRadius: size * 0.3, background: bg, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${scale})`, ...style,
    }}
  >
    <Icon name={icon} size={size * 0.52} color={fg} stroke={2.2} />
  </div>
);

/** Row that slides in on `at` */
export const Row: React.FC<{at: number; icon: IconName; label: string; tone: 'red' | 'green' | 'ink'; right?: React.ReactNode; highlight?: number; h?: number; fs?: number; chip?: number; style?: React.CSSProperties; labelStyle?: React.CSSProperties}> = ({at, icon, label, tone, right, highlight = 0, h = 104, fs = 40, chip = 76, style, labelStyle}) => {
  const t = useT();
  const p = pop(t, at);
  const fg = tone === 'red' ? C.red : tone === 'green' ? C.green : C.ink;
  const bg = tone === 'red' ? C.redSoft : tone === 'green' ? C.greenSoft : C.cream2;
  return (
    <div
      style={{
        height: h, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', borderRadius: 26,
        background: highlight > 0 ? `rgba(${tone === 'red' ? '229,72,77' : '22,168,100'},${0.12 * highlight})` : 'transparent',
        boxShadow: highlight > 0 ? `inset 0 0 0 ${3 * highlight}px ${fg}` : 'none',
        opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 60}px)`, ...style,
      }}
    >
      <Chip icon={icon} bg={bg} fg={fg} size={chip} scale={0.6 + 0.4 * p} />
      <div style={{flex: 1, fontFamily: F.ui, fontWeight: 700, fontSize: fs, color: C.ink, letterSpacing: -0.8, ...labelStyle}}>{label}</div>
      {right}
    </div>
  );
};

export const CheckDot: React.FC<{at: number; size?: number}> = ({at, size = 56}) => {
  const t = useT();
  const p = pop(t, at + 0.12);
  return (
    <div style={{width: size, height: size, borderRadius: size, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}>
      <Icon name="check" size={size * 0.6} color="#fff" stroke={3.2} />
    </div>
  );
};

/** Text revealed letter by letter */
export const Typed: React.FC<{text: string; at: number; dur?: number; style?: React.CSSProperties}> = ({text, at, dur = 0.5, style}) => {
  const t = useT();
  const n = Math.round(interpolate(t, [at, at + dur], [0, text.length], clamp));
  const caret = t >= at && t < at + dur + 0.4 && Math.floor(t * 4) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, n)}
      <span style={{opacity: caret ? 1 : 0}}>|</span>
    </span>
  );
};

export const Card: React.FC<{x: number; y: number; w: number; h: number; s?: number; children: React.ReactNode; style?: React.CSSProperties; opacity?: number}> = ({x, y, w, h, s = 1, children, style, opacity = 1}) => (
  <div
    style={{
      position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${s})`,
      background: C.cream, borderRadius: 44, overflow: 'hidden', opacity,
      boxShadow: '0 40px 90px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.7)',
      display: 'flex', flexDirection: 'column', ...style,
    }}
  >
    {children}
  </div>
);

export const Wipe: React.FC<{at: number; dur?: number; children: React.ReactNode}> = ({at, dur = 0.45, children}) => {
  const t = useT();
  const p = ramp(t, at, at + dur);
  return <div style={{clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: `translateX(${(1 - p) * -20}px)`}}>{children}</div>;
};
