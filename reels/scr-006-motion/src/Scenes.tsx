import React from 'react';
import {AbsoluteFill, interpolate, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, F, FPS, clamp, lerp, pop, ramp, useT} from './theme';
import {Icon, IconName} from './Icons';
import {Card, CheckDot, Chip, Row, Typed, Wipe} from './Parts';

/* ------------------------------------------------------------------ */
/* Timings (seconds in the cut voice)                                  */
/* ------------------------------------------------------------------ */
export const T = {
  stampTeam: 2.6,
  stampDepot: 3.14,
  cut2: 3.86, // hard cut -> agent card
  agentTitle: 5.45,
  salary: 7.0,
  orders: 9.1,
  same: 9.95,
  agentOut: 11.15,
  serviceIn: 11.3,
  serviceTitle: 12.6,
  tounes: 14.45,
  confirmation: 17.0,
  stockage: 17.85,
  packing: 18.6,
  suivi: 19.8,
  dashboard: 23.85,
  sweep: 25.62,
  shift: 26.3, // both cards side by side
  together: 26.75,
  lineDraw: 27.0,
  cut5: 27.84, // hard cut -> CTA layout
  ctaSalary: 28.62,
  maTbi3ch: 29.42,
  commission: 31.62,
  livre: 33.12,
  paye: 33.76,
  abonnement: 34.84,
  depotChips: 36.6,
  save: 37.85,
  msgIn: 38.85,
  msg: 39.56,
  logo: 41.95,
};

/* ------------------------------------------------------------------ */
/* 1. Hook: 3andek / ma 3andekch                                       */
/* ------------------------------------------------------------------ */
const Tile: React.FC<{x: number; y: number; icon: IconName; label: string; at: number; empty?: boolean; stamp?: number}> = ({x, y, icon, label, at, empty, stamp}) => {
  const t = useT();
  const p = pop(t, at);
  const pulse = empty ? 1 + 0.07 * Math.sin(Math.PI * ramp(t, at + 0.35, at + 0.85)) : 1;
  const sp = stamp !== undefined ? pop(t, stamp, false) : 0;
  const shake = stamp !== undefined && t > stamp && t < stamp + 0.22 ? Math.sin((t - stamp) * 120) * 9 * (1 - (t - stamp) / 0.22) : 0;
  const size = 300;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, transform: `translateX(${shake}px)`}}>
      <div
        style={{
          width: size, height: size, borderRadius: 64, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: empty ? 'rgba(246,240,228,0.03)' : C.cream,
          border: empty ? '5px dashed rgba(246,240,228,0.55)' : 'none',
          boxShadow: empty ? 'none' : '0 30px 70px rgba(0,0,0,0.5), inset 0 2px 0 #fff',
          transform: `scale(${p * pulse})`, opacity: Math.min(1, p * 1.6),
        }}
      >
        <Icon name={icon} size={150} color={empty ? 'rgba(246,240,228,0.6)' : C.ink} stroke={empty ? 1.4 : 1.7} style={empty ? {strokeDasharray: '2 1.6'} as React.CSSProperties : undefined} />
      </div>
      <div style={{marginTop: 26, textAlign: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 50, letterSpacing: -1, color: empty ? 'rgba(246,240,228,0.75)' : C.cream, opacity: Math.min(1, p * 1.6)}}>
        {label}
      </div>
      {stamp !== undefined && t >= stamp && (
        <div
          style={{
            position: 'absolute', left: 0, top: 0, width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${lerp(2.2, 1, sp)}) rotate(${lerp(-30, -12, sp)}deg)`, opacity: Math.min(1, sp * 2),
          }}
        >
          <div style={{width: 230, height: 230, borderRadius: 230, border: `14px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(229,72,77,0.12)', boxShadow: '0 0 60px rgba(229,72,77,0.45)'}}>
            <Icon name="x" size={170} color={C.red} stroke={3.4} />
          </div>
        </div>
      )}
    </div>
  );
};

const ColHead: React.FC<{x: number; text: string; color: string; at: number}> = ({x, text, color, at}) => {
  const t = useT();
  const p = pop(t, at, false);
  return (
    <div style={{position: 'absolute', left: x - 250, width: 500, top: 300, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
      <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 58, color, letterSpacing: -1.5, padding: '10px 30px', borderRadius: 999, border: `3px solid ${color}`}}>{text}</span>
    </div>
  );
};

export const Hook: React.FC = () => {
  const t = useT();
  const s = 1 + 0.05 * (t / T.cut2);
  return (
    <AbsoluteFill style={{transform: `scale(${s})`}}>
      <ColHead x={290} text="3andek" color="#3DDC8A" at={-0.4} />
      <ColHead x={790} text="Ma 3andekch" color="#FF6B6F" at={1.7} />
      <div style={{position: 'absolute', left: 539, top: 420, width: 2, height: 860, background: 'linear-gradient(transparent, rgba(246,240,228,0.25), transparent)'}} />
      <Tile x={290} y={620} icon="package" label="Produit" at={-0.35} />
      <Tile x={290} y={1030} icon="megaphone" label="Budget ads" at={-0.05} />
      <Tile x={790} y={620} icon="users" label="Équipe" at={1.75} empty stamp={T.stampTeam} />
      <Tile x={790} y={1030} icon="warehouse" label="Dépôt" at={1.95} empty stamp={T.stampDepot} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Agent card (scene 2, reused small in scene 4)                       */
/* ------------------------------------------------------------------ */
const AgentChart: React.FC = () => {
  const t = useT();
  const p = pop(t, T.orders, false);
  const d = ramp(t, T.orders + 0.1, T.orders + 1.0, true);
  const W = 740, H = 210;
  const sal = 78;
  const pts = [[0, 30], [185, 50], [370, 92], [555, 150], [740, 186]];
  const path = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
  const glow = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <div style={{margin: '6px 22px 0', height: H + 20, position: 'relative', opacity: p}}>
      <svg width={W} height={H + 20} style={{overflow: 'visible'}}>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={0} x2={W} y1={20 + i * 60} y2={20 + i * 60} stroke={C.line} strokeWidth={2} strokeDasharray="6 8" />
        ))}
        <line x1={0} x2={W} y1={sal} y2={sal} stroke={C.red} strokeWidth={9} strokeLinecap="round" style={{filter: `drop-shadow(0 0 ${6 + glow * 8}px rgba(229,72,77,0.6))`}} />
        <path d={path} fill="none" stroke={C.ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
        {d > 0.98 && <circle cx={740} cy={186} r={12} fill={C.ink} />}
      </svg>
      <div style={{position: 'absolute', right: 10, top: sal - 48, fontFamily: F.ui, fontWeight: 800, fontSize: 26, color: C.red, letterSpacing: 1}}>SALAIRE</div>
      <div style={{position: 'absolute', right: 40, top: 196 + 2, fontFamily: F.ui, fontWeight: 800, fontSize: 26, color: C.ink, letterSpacing: 1, opacity: d}}>ORDERS</div>
    </div>
  );
};

export const AgentCard: React.FC<{x: number; y: number; s: number; opacity?: number}> = ({x, y, s, opacity}) => {
  const t = useT();
  const arrowBounce = t > T.orders ? Math.abs(Math.sin((t - T.orders) * 6)) * 10 : 0;
  const hi = t >= T.salary ? 0.6 + 0.4 * Math.sin(t * 4) * 0.5 + 0.2 : 0;
  return (
    <Card x={x} y={y} w={880} h={810} s={s} opacity={opacity}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '48px 48px 28px'}}>
        <Chip icon="user" bg={C.redSoft} fg={C.red} size={100} />
        <div>
          <div style={{fontFamily: F.ui, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: C.mute}}>OPTION 1</div>
          <Typed text="Agent confirmation" at={T.agentTitle} dur={0.55} style={{fontFamily: F.ui, fontWeight: 800, fontSize: 58, color: C.ink, letterSpacing: -1.8}} />
        </div>
      </div>
      <div style={{height: 2, margin: '0 48px 18px', background: `repeating-linear-gradient(90deg, ${C.line} 0 12px, transparent 12px 22px)`}} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: '0 26px'}}>
        <Row
          at={T.salary} icon="wallet" label="Salaire kol chhar" tone="red" highlight={hi}
          right={<div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: C.red, background: '#fff', padding: '8px 20px', borderRadius: 16, letterSpacing: 2}}>••• DT</div>}
        />
        <Row
          at={T.orders} icon="trendingDown" label="Orders na9sou" tone="ink"
          right={<div style={{transform: `translateY(${arrowBounce}px)`}}><Icon name="trendingDown" size={64} color={C.red} stroke={3} /></div>}
        />
        <AgentChart />
        <Row at={T.same} icon="lock" label="Salaire yetkhallas kif kif" tone="red" right={<div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 56, color: C.red}}>=</div>} />
      </div>
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/* Service card (scene 3, reused small in scene 4)                     */
/* ------------------------------------------------------------------ */
const Dashboard: React.FC = () => {
  const t = useT();
  const draw = ramp(t, T.dashboard + 0.1, T.dashboard + 0.7, true);
  const vid = ramp(t, T.dashboard + 0.55, T.dashboard + 0.95);
  const W = 784, H = 300;
  return (
    <div style={{position: 'relative', margin: '20px 48px 0', width: W, height: H}}>
      <div style={{position: 'absolute', inset: 6, borderRadius: 26, overflow: 'hidden', opacity: vid, background: '#fff'}}>
        <Sequence from={Math.round((T.dashboard + 0.5) * FPS)} layout="none">
          <OffthreadVideo src={staticFile('app/orders.mp4')} muted style={{width: '100%', height: 'auto', marginTop: -60}} />
        </Sequence>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 90, background: 'linear-gradient(transparent, rgba(246,240,228,0.95))'}} />
      </div>
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={3} y={3} width={W - 6} height={H - 6} rx={28} fill="none" stroke={C.orange} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      </svg>
    </div>
  );
};

export const ServiceCard: React.FC<{x: number; y: number; s: number; opacity?: number}> = ({x, y, s, opacity}) => {
  const t = useT();
  const shine = ramp(t, T.tounes - 0.35, T.tounes + 0.45, true);
  const tp = pop(t, T.tounes);
  const eyeP = t > T.dashboard ? 1 + 0.25 * Math.max(0, Math.sin((t - T.dashboard) * 7)) * Math.max(0, 1 - (t - T.dashboard) / 1.4) : 1;
  const sweep = ramp(t, T.sweep, T.sweep + 0.45, true);
  return (
    <Card x={x} y={y} w={880} h={1040} s={s} opacity={opacity}>
      <div style={{height: 170, background: `linear-gradient(135deg, #1BB86E, ${C.green})`, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', padding: '0 48px', gap: 24}}>
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 160, left: lerp(-200, 1000, shine), background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)', transform: 'skewX(-20deg)'}} />
        <Wipe at={T.serviceTitle} dur={0.4}>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 64, color: '#fff', letterSpacing: -2}}>Service PayCoin</div>
        </Wipe>
        <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(0,0,0,0.18)', padding: '10px 18px', borderRadius: 999, transform: `scale(${tp})`, fontFamily: F.ui, fontWeight: 700, fontSize: 26, color: '#fff'}}>
          <Icon name="pin" size={28} color="#fff" stroke={2.4} /> Tounes
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 6, padding: '26px 26px 0'}}>
        <Row at={T.confirmation} icon="phoneCall" label="Confirmation" tone="green" h={98} right={<CheckDot at={T.confirmation} />} />
        <Row at={T.stockage} icon="warehouse" label="Stockage" tone="green" h={98} right={<CheckDot at={T.stockage} />} />
        <Row
          at={T.packing} icon="packageCheck" label="Packing" tone="green" h={98}
          right={
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{transform: `scale(${pop(t, T.suivi)})`, fontFamily: F.ui, fontWeight: 800, fontSize: 28, color: C.green, background: C.greenSoft, padding: '8px 18px', borderRadius: 999}}>+ Suivi</div>
              <CheckDot at={T.packing} />
            </div>
          }
        />
        <Row
          at={T.dashboard} icon="eye" label="" tone="green" h={98}
          right={<CheckDot at={T.dashboard + 0.6} />}
          labelStyle={{position: 'relative'}}
          style={{position: 'relative'}}
        />
      </div>
      {/* label of 4th row drawn separately so the highlight sweep sits behind it */}
      <div style={{position: 'absolute', left: 26 + 22 + 76 + 22, top: 170 + 26 + 3 * 104 + 24, opacity: Math.min(1, pop(t, T.dashboard) * 1.5)}}>
        <div style={{position: 'absolute', left: -8, right: -8, top: 8, bottom: 2, background: 'rgba(255,94,0,0.28)', borderRadius: 10, transformOrigin: 'left', transform: `scaleX(${sweep})`}} />
        <div style={{position: 'relative', fontFamily: F.ui, fontWeight: 700, fontSize: 38, color: C.ink, letterSpacing: -0.8}}>Taba3 kol chy men comptek</div>
      </div>
      <div style={{position: 'absolute', left: 26 + 22, top: 170 + 26 + 3 * 104 + 11, width: 76, height: 76, transform: `scale(${eyeP})`, borderRadius: 999, boxShadow: eyeP > 1.02 ? `0 0 0 ${(eyeP - 1) * 60}px rgba(22,168,100,0.15)` : 'none'}} />
      {t >= T.dashboard && <Dashboard />}
    </Card>
  );
};

/* ------------------------------------------------------------------ */
/* Stage: scenes 2-4 (cards move continuously)                         */
/* ------------------------------------------------------------------ */
export const Stage: React.FC = () => {
  const t = useT();
  const Y = 790;

  // camera
  let cam = 1;
  let origin = '540px 790px';
  if (t < T.serviceIn) cam = 1 + 0.04 * ramp(t, T.cut2, T.agentOut, true);
  else if (t < T.together) cam = lerp(1.06, 1, ramp(t, T.serviceIn, T.serviceIn + 1.4, true));
  else {
    cam = 1 + 0.08 * ramp(t, T.lineDraw, T.cut5, true);
    origin = '540px 1100px';
  }

  // agent card position
  let ax = 540, as = 1, ay = Y;
  if (t < T.cut2 + 0.45) ax = lerp(1600, 540, ramp(t, T.cut2, T.cut2 + 0.45));
  else if (t < T.shift) ax = lerp(540, -700, ramp(t, T.agentOut, T.agentOut + 0.3, true));
  else {
    as = 0.5;
    ay = 760;
    ax = lerp(lerp(-400, 180, ramp(t, T.shift, T.shift + 0.4, true)), 310, ramp(t, T.together, T.together + 0.3, true));
  }
  // service card position
  let sx = 1700, ss = 1, sy = Y;
  if (t >= T.serviceIn && t < T.shift) sx = lerp(1700, 540, ramp(t, T.serviceIn, T.serviceIn + 0.45));
  else if (t >= T.shift) {
    const a = ramp(t, T.shift, T.shift + 0.4, true);
    sx = lerp(lerp(540, 900, a), 770, ramp(t, T.together, T.together + 0.3, true));
    ss = lerp(1, 0.5, a);
    sy = lerp(Y, 760, a);
  }

  const showAgent = t < T.agentOut + 0.32 || t >= T.shift;
  const showService = t >= T.serviceIn;

  // connecting line (scene 4)
  const line = ramp(t, T.lineDraw, T.lineDraw + 0.6, true);
  const pulse = ramp(t, T.lineDraw + 0.6, T.lineDraw + 1.1, true);
  const ip = pop(t, T.lineDraw + 0.55);

  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: origin}}>
      {showAgent && <AgentCard x={ax} y={ay} s={as} />}
      {showService && <ServiceCard x={sx} y={sy} s={ss} />}
      {t >= T.lineDraw && (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <line x1={310} y1={1100} x2={lerp(310, 770, line)} y2={1100} stroke={C.cream} strokeWidth={4} strokeLinecap="round" />
            <circle cx={310} cy={1100} r={10} fill={C.red} />
            {line > 0.99 && <circle cx={770} cy={1100} r={10} fill={C.green} />}
            {pulse > 0 && pulse < 1 && <circle cx={lerp(310, 770, pulse)} cy={1100} r={16} fill={C.orange} style={{filter: 'drop-shadow(0 0 14px #FF5E00)'}} />}
          </svg>
          <div style={{position: 'absolute', left: 540 - 50, top: 1100 - 50, width: 100, height: 100, borderRadius: 100, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${ip})`, boxShadow: '0 0 40px rgba(255,94,0,0.35)'}}>
            <Icon name="scale" size={56} color={C.ink} stroke={2} />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* 5. CTA                                                              */
/* ------------------------------------------------------------------ */
const Mini: React.FC<{icon: IconName; label: string; at: number; color: string}> = ({icon, label, at, color}) => {
  const t = useT();
  const p = pop(t, at);
  const lit = t >= at;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 999, background: lit ? color : 'rgba(0,0,0,0.06)', color: lit ? '#fff' : C.mute, transform: `scale(${0.85 + 0.15 * p})`, fontFamily: F.ui, fontWeight: 800, fontSize: 26}}>
      <Icon name={icon} size={30} color={lit ? '#fff' : C.mute} stroke={2.4} />
      {label}
    </div>
  );
};

const AgentCTA: React.FC<{x: number; opacity: number}> = ({x, opacity}) => {
  const t = useT();
  const lit = ramp(t, T.ctaSalary, T.ctaSalary + 0.2);
  const glow = lit * (0.6 + 0.4 * Math.sin(t * 6));
  const cp = pop(t, T.maTbi3ch);
  return (
    <Card x={x} y={720} w={490} h={660} opacity={opacity}>
      <div style={{background: C.redSoft, padding: '34px 30px', display: 'flex', alignItems: 'center', gap: 16}}>
        <Chip icon="user" bg="#fff" fg={C.red} size={70} />
        <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 42, color: C.ink, letterSpacing: -1.2, lineHeight: 1.05}}>Agent</div>
      </div>
      <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 22}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '20px 20px', borderRadius: 24, background: lit > 0 ? C.red : C.cream2, boxShadow: `0 0 ${40 * glow}px rgba(229,72,77,${0.7 * glow})`}}>
          <Icon name="wallet" size={44} color={lit > 0 ? '#fff' : C.mute} stroke={2.4} />
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 38, color: lit > 0 ? '#fff' : C.mute}}>Salaire</div>
        </div>
        <div style={{borderRadius: 24, border: `3px dashed ${C.line}`, padding: '22px 20px', textAlign: 'center', opacity: cp, transform: `scale(${0.8 + 0.2 * cp})`}}>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 32, color: C.mute}}>Ma tbi3ch</div>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 150, lineHeight: 1, color: C.ink, letterSpacing: -6, transform: `translateX(${t > T.maTbi3ch && t < T.maTbi3ch + 0.35 ? Math.sin(t * 90) * 6 : 0}px)`}}>0</div>
          <div style={{fontFamily: F.ui, fontWeight: 700, fontSize: 28, color: C.mute}}>order</div>
        </div>
        <div style={{fontFamily: F.ui, fontWeight: 700, fontSize: 28, color: C.red, textAlign: 'center', opacity: ramp(t, T.maTbi3ch + 0.4, T.maTbi3ch + 0.8)}}>Salaire 7atta ken ma tbi3ch</div>
      </div>
    </Card>
  );
};

const ServiceCTA: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
  const t = useT();
  const cl = ramp(t, T.commission, T.commission + 0.25);
  const ap = pop(t, T.abonnement);
  const dp = pop(t, T.depotChips);
  const bp = pop(t, T.save - 0.15);
  const tap = ramp(t, T.save, T.save + 0.5);
  const filled = t >= T.save + 0.08;
  return (
    <Card x={x} y={y} w={490} h={660} s={s} style={{overflow: 'visible'}}>
      <div style={{background: `linear-gradient(135deg, #1BB86E, ${C.green})`, padding: '34px 30px', display: 'flex', alignItems: 'center', gap: 16, borderRadius: '44px 44px 0 0', position: 'relative'}}>
        <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 42, color: '#fff', letterSpacing: -1.2, lineHeight: 1.05}}>Service<br />PayCoin</div>
        {t >= T.save - 0.15 && (
          <div style={{position: 'absolute', right: 26, top: 30, transform: `scale(${bp * (1 - 0.18 * Math.sin(Math.PI * tap))})`}}>
            <div style={{position: 'absolute', inset: -10, borderRadius: 999, border: `4px solid rgba(255,255,255,${1 - tap})`, transform: `scale(${1 + tap * 0.9})`}} />
            <div style={{width: 86, height: 86, borderRadius: 999, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name="bookmark" size={46} color={C.orange} fill={filled ? C.orange : 'none'} stroke={2.4} />
            </div>
            <div style={{position: 'absolute', right: 0, top: 96, background: C.orange, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 24, padding: '4px 14px', borderRadius: 999, opacity: filled ? 1 : 0}}>Save</div>
          </div>
        )}
      </div>
      <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 26}}>
        <div style={{padding: '20px 20px', borderRadius: 24, background: cl > 0 ? C.green : C.cream2, boxShadow: `0 0 ${36 * cl}px rgba(22,168,100,${0.55 * cl})`}}>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 38, color: cl > 0 ? '#fff' : C.mute}}>Commission =</div>
          <div style={{display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap', opacity: Math.max(0.35, cl)}}>
            <Mini icon="truck" label="livré" at={T.livre} color="#0E7A47" />
            <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff', alignSelf: 'center'}}>+</div>
            <Mini icon="badgeCheck" label="payé" at={T.paye} color="#0E7A47" />
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', borderRadius: 20, border: `3px solid ${C.green}`, opacity: Math.min(1, ap * 1.5), transform: `translateY(${(1 - ap) * 20}px)`}}>
          <Icon name="wallet" size={36} color={C.green} stroke={2.4} />
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: C.ink, letterSpacing: -0.6}}>Abonnement mensuel</div>
        </div>
        <div style={{display: 'flex', gap: 10, justifyContent: 'center', opacity: Math.min(1, dp * 1.5), transform: `scale(${0.8 + 0.2 * dp})`}}>
          <Mini icon="warehouse" label="Dépôt" at={T.depotChips} color={C.ink} />
          <Mini icon="package" label="Stockage" at={T.depotChips + 0.3} color={C.ink} />
        </div>
      </div>
    </Card>
  );
};

const MessageButton: React.FC = () => {
  const t = useT();
  const p = pop(t, T.msgIn);
  if (t < T.msgIn) return null;
  const k = t > T.msg ? ((t - T.msg) % 1.0) / 1.0 : -1;
  const press = t > T.msg && t < T.msg + 0.25 ? Math.sin(((t - T.msg) / 0.25) * Math.PI) : 0;
  return (
    <div style={{position: 'absolute', left: 540 - 330, top: 1235 - 60, width: 660, height: 120, transform: `translateY(${(1 - p) * 80}px) scale(${(0.7 + 0.3 * p) * (1 - 0.06 * press)})`, opacity: Math.min(1, p * 1.5)}}>
      {k >= 0 && <div style={{position: 'absolute', inset: 0, borderRadius: 999, border: `5px solid ${C.orange}`, transform: `scale(${1 + k * 0.25}, ${1 + k * 0.6})`, opacity: 1 - k}} />}
      <div style={{position: 'absolute', inset: 0, borderRadius: 999, background: C.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, boxShadow: '0 20px 50px rgba(255,94,0,0.45)'}}>
        <Icon name="message" size={54} color="#fff" stroke={2.4} />
        <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 46, color: '#fff', letterSpacing: -1}}>Ab3athelna message</span>
      </div>
    </div>
  );
};

export const Logo: React.FC = () => {
  const t = useT();
  const p = pop(t, T.logo);
  if (t < T.logo) return null;
  return (
    <div style={{position: 'absolute', right: 56, bottom: 96, display: 'flex', alignItems: 'center', gap: 14, opacity: Math.min(1, p * 1.5), transform: `scale(${0.6 + 0.4 * p})`, transformOrigin: 'right center'}}>
      <div style={{width: 64, height: 64, borderRadius: 16, background: '#FF5E00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, sans-serif', fontWeight: 800, fontSize: 38, color: '#fff'}}>P</div>
      <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: '#fff', letterSpacing: -0.8}}>PayCoin</div>
    </div>
  );
};

export const CTA: React.FC = () => {
  const t = useT();
  const up = ramp(t, T.save - 0.15, T.save + 0.4, true);
  const push = 1 + 0.07 * ramp(t, T.msg, 42.95, true);
  return (
    <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: '540px 1235px'}}>
      {up < 1 && <AgentCTA x={lerp(285, -320, up)} opacity={1 - up} />}
      <ServiceCTA x={lerp(795, 540, up)} y={lerp(720, 700, up)} s={lerp(1, 1.32, up)} />
      <MessageButton />
    </AbsoluteFill>
  );
};

export const useDim = () => {
  const t = useT();
  if (t >= T.lineDraw - 0.2 && t < T.cut5) return 0.35 * ramp(t, T.lineDraw - 0.2, T.lineDraw + 0.2);
  return 0;
};

export {interpolate, clamp};
