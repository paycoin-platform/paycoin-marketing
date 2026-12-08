import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {DURATION, F, FPS, clamp, lerp, ramp, useT} from './theme';
import {Icon, IconName} from './Icons';
import {Abs, Avatar, Bubble, Clock, Cursor, GLASS, GLOSS, GLOSS_DARK, K, Logo, RingButton, SparkleTravel, Sparkle, easeIO, spr} from './kit';

/* V2: the pin 711639178661916649 rebuilt move by move, on its own timeline (scene times = reference times),
   PayCoin colours, and the reference's own music + SFX bed (voice removed with Demucs). */

const CAPS: [number, string][] = [
  [0.0, 'ماشي في بالك الكوموندات'],
  [1.36, 'اللي جايّة من messages و commentaires'],
  [2.96, 'باش يستنّاو؟'],
  [3.96, 'شوف، الكليان كي يستنّى'],
  [5.38, 'يبرد ويشري من page أخرى'],
  [7.02, 'فوق الربعين كوموند'],
  [7.92, 'بين store، WhatsApp وتليفون'],
  [9.34, 'ما يسكتش'],
  [10.08, 'الفوضى هاذي تعمل retard'],
  [11.7, 'إيجا نوريك solution'],
  [13.08, 'في PayCoin، الكوموندات'],
  [14.16, 'Converty، WooCommerce، Shopify'],
  [15.62, 'في ليستة وحدة'],
  [16.74, 'كل عشرة ثواني تظهرلك'],
  [18.34, 'وبـ 18 statut تـconfirmي'],
  [20.18, 'قبل ما يبرد الكليان'],
  [21.32, 'كل كوموند قدّام عينيك'],
  [22.72, 'ما غير ما تضيّع'],
  [23.5, 'Save الفيديو وتبّعنا'],
  [24.96, 'باش ما يفوتك شي'],
];
const light = (t: number) => (t >= 2.55 && t < 2.9) || (t >= 4.75 && t < 7.95) || (t >= 16.4 && t < 20.3);
const Caption = () => {
  const t = useT();
  let i = -1;
  CAPS.forEach(([a], k) => { if (t >= a - 0.04) i = k; });
  if (i < 0) return null;
  const [a, s] = CAPS[i];
  const p = ramp(t, a - 0.04, a + 0.14);
  return (
    <div style={{position: 'absolute', top: 190, left: 60, right: 60, textAlign: 'center', direction: 'rtl', fontFamily: F.ar, fontWeight: 700, fontSize: 52, lineHeight: 1.35, color: light(t) ? K.ink : '#fff', opacity: p, textShadow: light(t) ? undefined : '0 2px 14px rgba(0,0,0,0.45)'}}>{s}</div>
  );
};

const NavyBg: React.FC<{glow?: 'bl' | 'br' | 'none'}> = ({glow = 'bl'}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.navyMid} 0%, ${K.navy} 40%, ${K.navy0} 100%)`}}>
    {glow !== 'none' && <div style={{position: 'absolute', left: glow === 'bl' ? -700 : 300, top: 1300, width: 1500, height: 1100, borderRadius: '50%', background: `radial-gradient(ellipse, ${K.orange}cc, transparent 62%)`, filter: 'blur(20px)', transform: `rotate(${glow === 'bl' ? -30 : 30}deg)`}} />}
  </AbsoluteFill>
);
const CreamBg = () => (
  <AbsoluteFill style={{background: `linear-gradient(170deg, #FFFFFF 0%, ${K.cream} 45%, ${K.peach} 80%, ${K.orange2} 100%)`}} />
);

/* ===== 1 · 0–2.9 phone, circle, ring rigs with beams, notification pills, sphere passes the camera ===== */
const RIGS: [number, number][] = [[300, 470], [780, 470], [300, 1430], [780, 1430]];
const Beam: React.FC<{x: number; y: number; up: boolean; left: boolean; at: number}> = ({x, y, up, left, at}) => {
  const t = useT();
  const p = ramp(t, at, at + 0.5);
  const ex = left ? x - 260 : x + 260;
  const ey = up ? -40 : 1960;
  const w = 70;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: p}}>
      <defs>
        <linearGradient id={`bm${x}${y}`} x1={x} y1={y} x2={ex} y2={ey} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE6D2" stopOpacity="0.95" /><stop offset="1" stopColor={K.orange} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path d={`M ${x - 18} ${y} Q ${x - 30} ${lerp(y, ey, 0.5)} ${ex - w * p * 2} ${ey} L ${ex + w * p * 2} ${ey} Q ${x + 30} ${lerp(y, ey, 0.5)} ${x + 18} ${y} Z`} fill={`url(#bm${x}${y})`} />
    </svg>
  );
};
const S1 = () => {
  const t = useT();
  if (t >= 2.95) return null;
  const circ = spr(t, 0.08, 15);
  const ph = ramp(t, 0.1, 0.6);
  const tilt = easeIO(t, 1.0, 1.6);
  const pill = (at: number) => spr(t, at, 11, 180);
  // sphere: small at the top (1.85) → passes the camera (2.45–2.9)
  const sIn = spr(t, 1.85, 14);
  const pass = easeIO(t, 2.42, 2.92);
  const sR = lerp(55, 900, Math.sin(pass * Math.PI * 0.75));
  const sY = lerp(60, 2300, pass * pass);
  if (t > 2.78) return t > 1.85 ? <div style={{position: 'absolute', left: 540 - sR, top: sY - sR, width: sR * 2, height: sR * 2, borderRadius: sR * 2, background: `radial-gradient(circle at 45% 38%, #FFFFFF, ${K.cream} 35%, ${K.peach} 70%, ${K.orange} 100%)`, boxShadow: `0 0 ${60 + pass * 120}px ${K.peach}`}} /> : null;
  return (
    <AbsoluteFill>
      <NavyBg glow="none" />
      {/* light wave on top, black silhouette at the bottom */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs><linearGradient id="topw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={K.orange2} /><stop offset="1" stopColor={K.orange} stopOpacity="0.2" /></linearGradient></defs>
        <path d={`M0 0 H1080 V${300 + Math.sin(t * 2) * 10} C 860 360, 700 120, 540 200 C 380 280, 220 120, 0 ${330 + Math.cos(t * 2) * 10} Z`} fill="url(#topw)" opacity={0.55} />
        <path d="M0 1920 V1560 C 120 1500, 160 1640, 300 1640 C 440 1640, 420 1500, 540 1500 C 660 1500, 640 1640, 780 1640 C 920 1640, 960 1500, 1080 1560 V1920 Z" fill={K.navy0} />
      </svg>
      {RIGS.map(([x, y], i) => <Beam key={i} x={x} y={y} up={y < 960} left={x < 540} at={0.05 + i * 0.05} />)}
      {RIGS.map(([x, y], i) => <RingButton key={i} x={x} y={y} at={0.1 + i * 0.05} size={86} phase={i * 0.25} />)}
      <Abs x={lerp(820, 540, circ)} y={960} style={{transform: `scale(${circ})`}}>
        <div style={{width: 680, height: 680, borderRadius: 680, background: `radial-gradient(circle at 40% 35%, ${K.orange2}, ${K.orange} 62%, #B54200)`}} />
      </Abs>
      <Abs x={lerp(1400, 560, ph)} y={960} style={{transform: `perspective(1500px) rotateY(${lerp(-30, 0, ph) + tilt * 14}deg) rotate(${tilt * 12}deg) translateX(${tilt * 30}px)`}}>
        <div style={{position: 'relative', width: 380, height: 650, borderRadius: 60, background: GLOSS, boxShadow: '0 50px 90px rgba(0,0,0,0.5), inset 0 3px 0 #fff, inset -16px 0 30px rgba(180,60,0,0.35), 18px 18px 0 #C24600'}}>
          <div style={{position: 'absolute', left: 145, top: 26, width: 90, height: 24, borderRadius: 20, background: K.navy}} />
        </div>
      </Abs>
      <SparkleTravel a={1.0} b={1.7} x0={360} y0={1260} x1={330} y1={1240} size={60} />
      <SparkleTravel a={1.65} b={2.45} x0={740} y0={640} x1={730} y1={600} size={110} />
      {t > 1.72 && (
        <Abs x={lerp(560, 430, pill(1.72))} y={lerp(960, 830, pill(1.72))} style={{transform: `rotate(-8deg) scale(${pill(1.72)})`}}>
          <GlassChip icon="message" label="new messages" stack={t > 1.95} />
        </Abs>
      )}
      {t > 1.86 && (
        <Abs x={lerp(560, 700, pill(1.86))} y={lerp(960, 1080, pill(1.86))} style={{transform: `rotate(-8deg) scale(${pill(1.86)})`}}>
          <GlassChip icon="megaphone" label="commentaires" stack={t > 2.1} />
        </Abs>
      )}
      {t > 1.85 && (
        <div style={{position: 'absolute', left: 540 - sR, top: sY - sR, width: sR * 2, height: sR * 2, borderRadius: sR * 2, transform: `scale(${sIn})`, background: `radial-gradient(circle at 45% 38%, #FFFFFF, ${K.cream} 35%, ${K.peach} 70%, ${K.orange} 100%)`, boxShadow: `0 0 ${60 + pass * 120}px ${K.peach}`}} />
      )}
    </AbsoluteFill>
  );
};
const GlassChip: React.FC<{icon: IconName; label: string; stack?: boolean}> = ({icon, label, stack}) => (
  <div style={{position: 'relative'}}>
    {stack && <div style={{position: 'absolute', left: 10, top: 12, width: 300, height: 92, borderRadius: 26, background: 'rgba(255,230,210,0.6)'}} />}
    <div style={{position: 'relative', width: 300, height: 92, borderRadius: 26, background: GLASS, boxShadow: '0 16px 34px rgba(0,0,0,0.35), inset 0 2px 0 #fff', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', boxSizing: 'border-box'}}>
      <div style={{width: 44, height: 44, borderRadius: 44, background: K.navy, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name={icon} size={24} color="#fff" stroke={2.6} /></div>
      <div style={{background: K.navy, borderRadius: 14, padding: '6px 14px', fontFamily: F.ui, fontWeight: 700, fontSize: 24, color: '#fff', whiteSpace: 'nowrap'}}>{label}</div>
    </div>
  </div>
);

/* ===== 2 · 2.9–4.65 dark diagram: avatar flips in, dots → rings, elbow connectors ===== */
const DG: [number, number][] = [[300, 660], [780, 660], [300, 1300], [780, 1300]];
const Diagram = ({t0}: {t0: number}) => {
  const t = useT();
  const flip = easeIO(t, t0, t0 + 0.25);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {DG.map(([x, y], i) => {
          const p = ramp(t, t0 + 0.4 + i * 0.03, t0 + 0.8 + i * 0.03);
          const up = y < 960;
          const ey = up ? 900 : 1020;
          const ex = x < 540 ? 455 : 625;
          const d = `M ${x} ${up ? y + 115 : y - 115} V ${ey} H ${ex}`;
          return (
            <g key={i}>
              <path d={d} stroke="#fff" strokeWidth={4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
              {p > 0.95 && <circle cx={ex} cy={ey} r={7} fill="#fff" />}
            </g>
          );
        })}
      </svg>
      {DG.map(([x, y], i) => {
        const dot = spr(t, t0 + 0.02 * i, 14);
        const ring = spr(t, t0 + 0.2 + i * 0.05, 12);
        const pulse = ((t - t0) * 0.8 + i * 0.2) % 1;
        const bottom = y > 960;
        return (
          <Abs key={i} x={x} y={y}>
            <div style={{position: 'relative', width: 230, height: 230}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 300, border: `4px solid ${bottom ? K.orange2 : '#fff'}`, transform: `scale(${ring * (1 + pulse * 0.08)})`, opacity: ring}} />
              <div style={{position: 'absolute', inset: 30, borderRadius: 300, border: `12px solid ${bottom ? K.orange : '#fff'}`, transform: `scale(${ring})`}} />
              <div style={{position: 'absolute', inset: 72, borderRadius: 300, background: 'radial-gradient(circle at 40% 35%, #fff, #FFE6D2)', transform: `scale(${dot})`, boxShadow: `0 0 30px ${K.orange2}`}} />
            </div>
          </Abs>
        );
      })}
      <Abs x={540} y={960} style={{transform: `scaleX(${Math.max(0.05, flip)})`}}><Avatar size={190} /></Abs>
    </>
  );
};
const S2 = () => {
  const t = useT();
  if (t < 2.75 || t >= 5.1) return null;
  const waitP = ramp(t, 5.0, 5.1);
  return (
    <AbsoluteFill>
      <NavyBg glow="br" />
      <Diagram t0={2.95} />
      {t > 4.0 && (
        <Abs x={540} y={1120} style={{transform: `scale(${spr(t, 4.0, 12)})`, opacity: 1 - waitP}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', borderRadius: 30, padding: '8px 20px'}}><Clock size={34} t={t} color={K.orange} /><span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 28, color: K.ink}}>en attente…</span></div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

/* ===== 3 · 4.63–7.55 wipe up to light: stacked boxes ("page okhra") + floating glossy bubbles ===== */
const S3 = () => {
  const t = useT();
  if (t < 4.6 || t >= 8.1) return null;
  const up = ramp(t, 4.63, 5.15);
  const box = spr(t, 5.15, 13);
  const bub = (at: number) => spr(t, at, 11, 150);
  const items: [IconName, number, number, number][] = [['message', 5.4, 720, 640], ['user', 5.9, 330, 780], ['wallet', 6.2, 780, 1000]];
  return (
    <AbsoluteFill style={{transform: `translateY(${(1 - up) * 1920}px)`}}>
      <CreamBg />
      {/* bulb-shaped light */}
      <div style={{position: 'absolute', left: 200, top: 520, width: 680, height: 1000, borderRadius: '45% 45% 20% 20%', background: 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.95), rgba(255,255,255,0) 70%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 300, background: `linear-gradient(180deg, transparent, ${K.navy0})`}} />
      <Abs x={540} y={1440} style={{transform: `translateY(${(1 - box) * 200}px)`}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{width: 520 - k * 0, height: 74, borderRadius: 14, background: 'linear-gradient(90deg, #F4F1EE, #FFFFFF 40%, #D9D2CC)', boxShadow: 'inset -20px 0 30px rgba(0,0,0,0.12)', position: 'relative'}}>
              <div style={{position: 'absolute', left: 18, top: 26, width: 34, height: 22, borderRadius: 4, background: '#fff', boxShadow: '0 0 0 2px #E7DDD4'}} />
            </div>
          ))}
          <div style={{width: 560, height: 170, borderRadius: 18, background: GLOSS, boxShadow: '0 30px 60px rgba(0,0,0,0.3)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{position: 'absolute', left: 30, top: 60, width: 44, height: 56, borderRadius: 6, background: '#fff'}} />
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: '#fff'}}>Page okhra</span>
          </div>
        </div>
      </Abs>
      {items.map(([ic, at, x, y], i) => {
        if (t < at) return null;
        const s = bub(at);
        const fromBox = i === 0;
        const yy = fromBox ? lerp(1300, y, s) : y;
        return <Abs key={i} x={x} y={yy + Math.sin((t - at) * 2 + i) * 14} style={{transform: `scale(${s}) rotate(${Math.sin(t + i) * 8}deg)`}}><Bubble icon={ic} size={170} /></Abs>;
      })}
      {/* the client cools: bubble greys */}
      {t > 5.38 && <Abs x={330} y={780 + Math.sin((t - 5.9) * 2 + 1) * 14} style={{opacity: ramp(t, 5.4, 5.8) * (t > 5.9 ? 1 : 0)}}><div style={{width: 170, height: 170, borderRadius: 170, background: `linear-gradient(150deg, #E7ECF5, ${K.grey} 60%, #5E6A80)`, opacity: 0.75, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="user" size={74} color="#fff" stroke={2.3} /></div></Abs>}
    </AbsoluteFill>
  );
};

/* ===== 4 · 7.5–12.33 fly-through ring → glass card in light cones, sparkles, tumble-out ===== */
const CardRoom = () => {
  const t = useT();
  const settle = easeIO(t, 7.9, 8.5);
  const tumble = ramp(t, 11.6, 12.33);
  const tum = tumble * tumble;
  const n = Math.round(interpolate(t, [7.24, 7.95], [0, 40], clamp));
  const shake = t > 9.34 && t < 10.0 ? Math.sin(t * 70) * 3 : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.orange} 0%, ${K.orange2} 30%, ${K.peach} 70%, #FFF6EE 100%)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="wl" x1="0" x2="1"><stop offset="0" stopColor={K.navy0} /><stop offset="1" stopColor={K.navy} stopOpacity="0.7" /></linearGradient>
          <linearGradient id="wr" x1="1" x2="0"><stop offset="0" stopColor={K.navy0} /><stop offset="1" stopColor={K.navy} stopOpacity="0.7" /></linearGradient>
          <linearGradient id="cn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <path d="M0 0 L 230 0 L 230 1150 L 0 1500 Z" fill="url(#wl)" />
        <path d="M1080 0 L 850 0 L 850 1150 L 1080 1500 Z" fill="url(#wr)" />
        <path d="M0 1500 L 230 1150 L 540 1460 Z" fill={K.navy0} opacity={0.55} />
        <path d="M1080 1500 L 850 1150 L 540 1460 Z" fill={K.navy0} opacity={0.55} />
        <path d="M540 1430 L 120 1920 L 960 1920 Z" fill="url(#cn)" opacity={0.85} />
        <path d="M540 1430 L 330 1920 L 750 1920 Z" fill="#fff" opacity={0.5} />
        <path d="M540 1430 L 300 300 L 780 300 Z" fill="url(#cn)" opacity={0.25} />
      </svg>
      <Abs x={540 + shake} y={lerp(860, 1500, tum)} style={{transform: `perspective(1500px) rotateY(${lerp(-22, 0, settle) + tum * 10}deg) rotate(${lerp(-10, 0, settle) + tum * 30}deg) scale(${lerp(0.85, 1, settle) * (1 - tum * 0.75)})`}}>
        <div style={{position: 'relative', width: 560, height: 760, borderRadius: 30, background: 'linear-gradient(160deg, rgba(255,255,255,0.95), rgba(255,200,160,0.85) 55%, rgba(255,110,30,0.9))', boxShadow: '0 40px 90px rgba(0,0,0,0.4), inset 0 2px 0 #fff', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 30, top: 30, bottom: 30, width: 46, borderRadius: 10, background: '#fff'}} />
          <div style={{position: 'absolute', left: 110, right: 30, top: 70, textAlign: 'center', direction: 'ltr'}}>
            <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 190, letterSpacing: -10, color: '#fff', textShadow: `0 10px 30px ${K.orange}`}}>+{n}</div>
            <div style={{fontFamily: F.ar, fontWeight: 700, fontSize: 58, color: K.ink, marginTop: -20}}>كوموند</div>
          </div>
          <div style={{position: 'absolute', left: 110, right: 30, bottom: 70, display: 'flex', justifyContent: 'space-around'}}>
            {([['package', 8.06, 'Store'], ['message', 8.44, 'WhatsApp'], ['phoneCall', 8.98, 'Tél']] as [IconName, number, string][]).map(([ic, at, lb]) => (
              <div key={lb} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, transform: `scale(${spr(t, at, 11, 170)}) rotate(${lb === 'Tél' && t > 9.34 && t < 10.1 ? Math.sin(t * 80) * 14 : 0}deg)`}}>
                <div style={{width: 104, height: 104, borderRadius: 104, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 24px rgba(0,0,0,0.25)'}}><Icon name={ic} size={52} color="#fff" stroke={2.4} /></div>
                <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 26, color: K.ink}}>{lb}</span>
              </div>
            ))}
          </div>
          {t > 11.12 && <div style={{position: 'absolute', inset: 0, background: 'rgba(11,20,48,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ramp(t, 11.12, 11.3)}}><div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 50, padding: '14px 34px', transform: `scale(${spr(t, 11.12, 10, 200)})`}}><Clock size={60} t={t * 3} color={K.orange} /><span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 56, color: K.orange}}>Retard</span></div></div>}
        </div>
      </Abs>
      <SparkleTravel a={8.55} b={9.75} x0={780} y0={500} x1={810} y1={470} size={120} />
      <SparkleTravel a={10.65} b={11.6} x0={270} y0={1240} x1={290} y1={1230} size={90} />
    </AbsoluteFill>
  );
};
const S4 = () => {
  const t = useT();
  if (t < 7.4 || t >= 12.37) return null;
  const ring = easeIO(t, 7.5, 8.15);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, clipPath: `ellipse(${lerp(30, 1500, ring * ring)}px ${lerp(40, 1900, ring * ring)}px at ${lerp(330, 540, ring)}px ${lerp(1250, 960, ring)}px)`}}><CardRoom /></div>
      {ring < 1 && (
        <Abs x={lerp(330, 540, ring)} y={lerp(1250, 960, ring)} style={{transform: `rotate(-25deg) scale(${lerp(0.1, 3.4, ring * ring)})`, opacity: 1 - ramp(t, 8.0, 8.15)}}>
          <div style={{width: 640, height: 820, borderRadius: '50%', border: '38px solid transparent', background: `linear-gradient(${K.navy},${K.navy}) padding-box, ${GLOSS} border-box`, WebkitMask: 'radial-gradient(ellipse 50% 50%, transparent 92%, #000 93%)', boxShadow: `0 0 80px ${K.peach}`}} />
        </Abs>
      )}
    </AbsoluteFill>
  );
};

/* ===== 5 · 12.37–15.0 S-curve, two mirror characters, arrows, lens + flare, slide out ===== */
const Blob: React.FC<{mirror?: boolean; logo?: boolean}> = ({mirror, logo}) => (
  <div style={{position: 'relative', width: 230, height: 230, transform: mirror ? 'scaleX(-1)' : undefined}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 200, height: 200, borderRadius: 200, background: `radial-gradient(circle at 35% 30%, #fff, ${K.peach} 50%, ${K.orange2})`}} />
    <div style={{position: 'absolute', left: 40, top: 70, width: 160, height: 160, borderRadius: 160, background: `radial-gradient(circle at 40% 35%, ${K.orange2}, ${K.orange} 60%, #A63B00)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {logo && <div style={{transform: mirror ? 'scaleX(-1)' : undefined}}><Logo size={92} /></div>}
    </div>
    <div style={{position: 'absolute', left: 120, top: 22, width: 58, height: 58, borderRadius: 58, background: '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.25)'}}>
      <div style={{position: 'absolute', left: 22, top: 16, width: 24, height: 24, borderRadius: 24, background: K.navy}} />
    </div>
  </div>
);
const S5 = () => {
  const t = useT();
  if (t < 12.37 || t >= 15.05) return null;
  const inL = spr(t, 12.62, 13);
  const inR = spr(t, 12.4, 13);
  const arr = ramp(t, 13.55, 14.0);
  const lens = spr(t, 13.95, 12);
  const flare = Math.max(0, Math.sin(ramp(t, 14.05, 14.75) * Math.PI));
  const out = ramp(t, 14.7, 15.0);
  const o2 = out * out;
  const lx = lerp(-150, 270, inL) - o2 * 500;
  const rx = lerp(1230, 810, inR) + o2 * 500;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.orange} 0%, ${K.orange2} 50%, #FFF1E6 100%)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs><linearGradient id="sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={K.orange} /><stop offset="0.6" stopColor="#C24600" /><stop offset="1" stopColor={K.navy0} /></linearGradient></defs>
        <path d="M0 0 H 700 C 520 500, 640 900, 520 1200 C 420 1500, 200 1700, 0 1920 Z" fill="url(#sc)" />
      </svg>
      {/* lenses */}
      {lens > 0 && (
        <>
          <Abs x={lx + 10} y={960} style={{transform: `scale(${lens})`}}><Lens color="#fff" /></Abs>
          <Abs x={rx - 10} y={960} style={{transform: `scale(${lens}) scaleX(-1)`}}><Lens color={K.navy} /></Abs>
        </>
      )}
      {/* arrows at the sides */}
      <Abs x={lx - 170 - arr * 20} y={960} style={{opacity: arr}}><div style={{width: 0, height: 0, borderTop: `${36 * arr}px solid transparent`, borderBottom: `${36 * arr}px solid transparent`, borderRight: `${56 * arr}px solid #fff`}} /></Abs>
      <Abs x={rx + 170 + arr * 20} y={960} style={{opacity: arr}}><div style={{width: 0, height: 0, borderTop: `${36 * arr}px solid transparent`, borderBottom: `${36 * arr}px solid transparent`, borderLeft: `${56 * arr}px solid ${K.navy}`}} /></Abs>
      <Abs x={lx} y={960}><Blob /></Abs>
      <Abs x={rx} y={960}><Blob mirror logo /></Abs>
      {/* labels */}
      <Abs x={lx} y={1150} style={{opacity: ramp(t, 13.1, 13.4) * (1 - out)}}><span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff', background: K.navy, borderRadius: 24, padding: '6px 18px'}}>Ton store</span></Abs>
      <Abs x={rx} y={1150} style={{opacity: ramp(t, 13.24, 13.5) * (1 - out)}}><span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: K.orange, background: '#fff', borderRadius: 24, padding: '6px 18px'}}>PayCoin</span></Abs>
      {/* flare between the two */}
      {flare > 0 && (
        <>
          <Abs x={540} y={960}><div style={{width: 520 * flare, height: 30 * flare, borderRadius: 40, background: 'radial-gradient(ellipse, #fff, rgba(255,215,122,0.6) 50%, transparent 75%)', filter: 'blur(4px)'}} /></Abs>
          <Sparkle x={540} y={960} size={150 * flare} rot={t * 120} />
        </>
      )}
    </AbsoluteFill>
  );
};
const Lens: React.FC<{color: string}> = ({color}) => (
  <svg width={420} height={300} viewBox="0 0 420 300" style={{overflow: 'visible'}}>
    <path d="M 0 150 C 60 20, 300 -10, 400 150 C 300 310, 60 280, 0 150 Z" fill={color} opacity={0.95} />
  </svg>
);

/* ===== 6 · 15.0–16.6 ring burst, white disc grows into the light background ===== */
const S6 = () => {
  const t = useT();
  if (t < 15.0 || t >= 16.75) return null;
  const ring = easeIO(t, 15.02, 15.75);
  const dot = spr(t, 15.05, 13);
  const grow = easeIO(t, 16.0, 16.6);
  const R = lerp(115, 1400, grow * grow);
  const cy = lerp(1250, 960, easeIO(t, 15.8, 16.6));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.orange} 0%, ${K.orange2} 50%, #FFF1E6 100%)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d="M0 0 H 700 C 520 500, 640 900, 520 1200 C 420 1500, 200 1700, 0 1920 Z" fill="#C24600" opacity={0.85} />
      </svg>
      {ring < 1 && <Abs x={540} y={1250}><div style={{width: lerp(20, 2600, ring), height: lerp(20, 2600, ring), borderRadius: 3000, border: `${lerp(30, 6, ring)}px solid rgba(255,255,255,${1 - ring * 0.6})`}} /></Abs>}
      <Abs x={540} y={cy}><div style={{width: R * 2, height: R * 2, borderRadius: R * 2, background: '#fff', transform: `scale(${dot})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.15)'}}><div style={{width: 110, height: 110, borderRadius: 110, background: K.orange}} /></div></Abs>
    </AbsoluteFill>
  );
};

/* ===== 7 · 16.6–20.33 light diagram: 4 client avatars on curved arrows, orders flow in, confirmed ===== */
const LD: [number, number][] = [[290, 620], [790, 620], [290, 1300], [790, 1300]];
const Person: React.FC<{k: number}> = ({k}) => (
  <div style={{position: 'relative', width: 250, height: 250, borderRadius: 250, background: k % 2 ? K.navy : '#fff', border: `16px solid ${K.navy}`, overflow: 'hidden', boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: 64, top: 34, width: 90, height: 90, borderRadius: 90, background: k % 2 ? K.peach : '#FFE0C8'}} />
    <div style={{position: 'absolute', left: 52, top: 20, width: 110, height: 52, borderRadius: '60px 60px 20px 20px', background: K.navy0}} />
    <div style={{position: 'absolute', left: 22, top: 130, width: 180, height: 140, borderRadius: '90px 90px 0 0', background: GLOSS_DARK}} />
    <div style={{position: 'absolute', left: k < 2 ? 110 : 40, top: 140, width: 110, height: 72, borderRadius: 10, background: k % 2 ? '#fff' : K.navy, transform: 'skewX(-8deg)'}} />
  </div>
);
const S7 = () => {
  const t = useT();
  if (t < 16.6 || t >= 20.33) return null;
  const shrink = lerp(1, 0.88, ramp(t, 20.0, 20.33));
  return (
    <AbsoluteFill>
      <CreamBg />
      <AbsoluteFill style={{transform: `scale(${shrink})`}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          {LD.map(([x, y], i) => {
            const p = ramp(t, 17.2 + i * 0.03, 17.6 + i * 0.03);
            const up = y < 960;
            const sx = 540 + (x < 540 ? -30 : 30);
            const sy = 960 + (up ? -18 : 18);
            const ey = up ? y + 140 : y - 140;
            const d = `M ${sx} ${sy} C ${x} ${sy}, ${x} ${(sy + ey) / 2}, ${x} ${ey}`;
            return <path key={i} d={d} stroke={K.navy} strokeWidth={5} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} markerEnd="" />;
          })}
          {/* order pings travelling to the centre every beat */}
          {[16.96, 17.66, 18.02, 18.64, 19.2].map((at, k) => {
            if (t < at || t > at + 0.6) return null;
            const [x, y] = LD[k % 4];
            const p = easeIO(t, at, at + 0.6);
            return <circle key={k} cx={lerp(x, 540, p)} cy={lerp(y, 960, p)} r={16} fill={K.orange} />;
          })}
        </svg>
        <Abs x={540} y={960}><div style={{width: 260, height: 260, borderRadius: 260, background: 'rgba(255,255,255,0.9)', boxShadow: `0 0 60px #fff`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 110, height: 110, borderRadius: 110, background: K.orange, transform: `scale(${1 + Math.max(0, Math.sin((t - 16.9) * 9)) * 0.06})`}} /></div></Abs>
        {LD.map(([x, y], i) => {
          const dot = spr(t, 17.05 + i * 0.03, 14);
          const big = spr(t, 17.5 + i * 0.06, 12);
          const conf = t > 19.5 + i * 0.12 ? spr(t, 19.5 + i * 0.12, 10, 220) : 0;
          return (
            <Abs key={i} x={x} y={y}>
              <div style={{position: 'relative'}}>
                <div style={{transform: `scale(${Math.max(dot * 0.12, big)})`}}><Person k={i} /></div>
                {conf > 0 && <div style={{position: 'absolute', right: -10, bottom: 0, width: 84, height: 84, borderRadius: 84, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${conf})`, boxShadow: '0 8px 20px rgba(0,0,0,0.25)'}}><Icon name="check" size={50} color="#fff" stroke={3.4} /></div>}
              </div>
            </Abs>
          );
        })}
        {/* status chip ("18 statut") */}
        {t > 18.6 && <Abs x={540} y={1140} style={{transform: `scale(${spr(t, 18.62, 11, 180)})`}}><div style={{background: K.navy, borderRadius: 40, padding: '10px 26px', fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff', direction: 'ltr', whiteSpace: 'nowrap'}}>18 statuts · <span style={{color: K.orange2}}>Confirmed</span></div></Abs>}
      </AbsoluteFill>
      {t > 20.2 && <AbsoluteFill style={{background: '#fff', opacity: ramp(t, 20.2, 20.33)}} />}
    </AbsoluteFill>
  );
};

/* ===== 8–9 · 20.33–24.0 dark: spheres around the avatar, cursor, collapse, flip ===== */
const SP: [number, number][] = [[290, 700], [790, 700], [290, 1220], [790, 1220]];
const S8 = () => {
  const t = useT();
  if (t < 20.33 || t >= 24.1) return null;
  const settle = lerp(1.15, 1, ramp(t, 20.33, 20.75));
  const flash = 1 - ramp(t, 20.33, 20.5);
  const glow = Math.max(0, Math.sin(ramp(t, 20.4, 21.6) * Math.PI));
  const col = easeIO(t, 22.0, 22.3);
  const flipP = easeIO(t, 22.55, 23.0);
  const fl = Math.abs(Math.cos(flipP * Math.PI));
  const swapped = flipP > 0.5;
  const cx = lerp(980, 820, easeIO(t, 21.4, 21.9));
  const cy2 = lerp(1500, 1250, easeIO(t, 21.4, 21.9));
  const cursorX = t < 21.95 ? cx : lerp(820, 560, easeIO(t, 21.95, 22.25));
  const cursorY = t < 21.95 ? cy2 : lerp(1250, 1060, easeIO(t, 21.95, 22.25));
  return (
    <AbsoluteFill>
      <NavyBg glow="bl" />
      <AbsoluteFill style={{transform: `scale(${settle})`}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - col}}>
          {SP.map(([x, y], i) => <path key={i} d={`M ${x} ${y} Q ${lerp(x, 540, 0.15)} 960, 540 960`} stroke={K.orange2} strokeWidth={6} fill="none" opacity={0.6 + glow * 0.4} style={{filter: `drop-shadow(0 0 ${8 + glow * 16}px ${K.orange})`}} />)}
        </svg>
        {SP.map(([x, y], i) => (
          <Abs key={i} x={lerp(x, 540, col)} y={lerp(y, 960, col)} style={{transform: `scale(${1 - col * 0.6})`, opacity: 1 - col * 0.8}}>
            <div style={{width: 230, height: 230, borderRadius: 230, background: K.navy0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${i % 2 ? 10 : -10}px, ${i < 2 ? -10 : 10}px)`}}>
              <div style={{width: 160, height: 160, borderRadius: 160, background: `radial-gradient(circle at 38% 32%, #fff, ${K.peach} 40%, ${K.orange} 100%)`, boxShadow: `0 0 ${20 + glow * 40}px ${K.orange}`}} />
            </div>
          </Abs>
        ))}
        <Abs x={540} y={960} style={{transform: `scaleX(${Math.max(0.03, fl)})`}}>
          {!swapped ? <Avatar size={250} icon={t > 21.32 ? 'eye' : 'user'} /> : <div style={{width: 250, height: 250, borderRadius: 250, background: GLOSS_DARK}}>{t > 23.85 && <div style={{position: 'absolute', left: 85, top: 85, width: 80, height: 80, borderRadius: 80, background: '#fff', transform: `scale(${spr(t, 23.85, 12)})`}} />}</div>}
        </Abs>
        {/* loading bar under the avatar */}
        <Abs x={540} y={1120}><div style={{width: 230, height: 12, borderRadius: 12, background: 'rgba(255,255,255,0.15)', overflow: 'hidden'}}><div style={{width: `${ramp(t, 20.5, 23.6) * 100}%`, height: '100%', background: K.orange2}} /></div></Abs>
        {t > 21.35 && <Cursor x={cursorX} y={cursorY} click={t > 21.95 && t < 22.35 ? ramp(t, 21.95, 22.35) : 0} />}
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
    </AbsoluteFill>
  );
};

/* ===== 10 · 24.0–end ellipse tunnel, typed end title ===== */
const S10 = () => {
  const t = useT();
  if (t < 23.95) return null;
  const z = easeIO(t, 23.95, 24.6);
  const word = 'PayCoin.';
  const typed = Math.max(0, Math.min(word.length, Math.floor((t - 24.96) / 0.055) + 1));
  const layers = ['#1B2A60', '#3A2140', '#8A3200', K.orange, K.orange2];
  return (
    <AbsoluteFill>
      <NavyBg glow="none" />
      <AbsoluteFill style={{transform: `rotate(-32deg) scale(${lerp(0.12, 1, z)})`}}>
        {layers.map((c, i) => {
          const s = 1 - i * 0.15;
          return <Abs key={i} x={540 + i * 22} y={960 + i * 26}><div style={{width: 1700 * s, height: 2300 * s, borderRadius: '50%', background: `linear-gradient(150deg, ${c}, ${i >= 3 ? K.orange : K.navy0})`}} /></Abs>;
        })}
        <Abs x={540 + 5 * 22} y={960 + 5 * 26}><div style={{width: 620, height: 860, borderRadius: '50%', background: `radial-gradient(circle at 45% 40%, #FFFFFF, ${K.cream} 50%, ${K.peach})`}} /></Abs>
      </AbsoluteFill>
      <Abs x={560} y={1010}><div style={{width: 300, height: 300, borderRadius: 300, background: '#fff', transform: `scale(${spr(t, 24.15, 13)})`}} /></Abs>
      {t > 24.4 && <Abs x={560} y={960}><div style={{fontFamily: F.ar, fontWeight: 700, fontSize: 40, color: K.ink, direction: 'rtl', whiteSpace: 'nowrap', opacity: ramp(t, 24.4, 24.6)}}>تبّعنا باش ما يفوتك شي</div></Abs>}
      {t > 24.96 && (
        <Abs x={560} y={1040}>
          <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 118, letterSpacing: -5, color: K.ink, direction: 'ltr', whiteSpace: 'nowrap'}}>
            {word.slice(0, typed).split('').map((ch, i) => <span key={i} style={{color: i >= 3 && i < 7 ? K.orange : K.ink}}>{ch}</span>)}
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

export const Video2: React.FC = () => (
  <AbsoluteFill style={{background: K.navy0}}>
    <S2 /><S1 /><S3 /><S4 /><S5 /><S6 /><S7 /><S8 /><S10 />
    <Caption />
    <Audio src={staticFile('voice.wav')} />
    {/* the reference's own sound, rebuilt: its music (Demucs 'other' stem, clear part looped) + its SFX cut one by one and placed on our moves */}
    <Audio src={staticFile('ref_music.wav')} volume={(f) => interpolate(f, [0, 10, DURATION * FPS], [0, 1.4, 1.4], clamp)} />
    <Audio src={staticFile('ref_sfx.wav')} volume={0.75} />
  </AbsoluteFill>
);
void Bubble; void Clock;
