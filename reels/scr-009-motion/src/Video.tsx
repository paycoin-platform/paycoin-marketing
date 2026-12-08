import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {DURATION, F, FPS, clamp, lerp, ramp, useT} from './theme';
import {Icon, IconName} from './Icons';
import {Abs, Avatar, Bubble, Clock, Cursor, GLASS, GLOSS, GLOSS_DARK, K, Logo, Pill, RingButton, Ribbon, Sparkle, SparkleTravel, easeIO, spr} from './kit';

/* ---------- timing (s, cut voice) ---------- */
const TA = 0, TB = 3.96, TC = 6.95, TE = 12.45, TF = 16.74, TG = 21.32, TH = 23.5;

/* one small caption line at the top, swapped per phrase (reference: ≈2.6 % H, top-centre) */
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
const isLight = (t: number) => (t >= 3.5 && t < 6.95) || (t >= 16.6 && t < TG);
const Caption = () => {
  const t = useT();
  let i = -1;
  CAPS.forEach(([a], k) => { if (t >= a - 0.04) i = k; });
  if (i < 0) return null;
  const [a, s] = CAPS[i];
  const p = ramp(t, a - 0.04, a + 0.16);
  return (
    <div style={{position: 'absolute', top: 205, left: 60, right: 60, textAlign: 'center', direction: 'rtl', fontFamily: F.ar, fontWeight: 700, fontSize: 54, lineHeight: 1.35, color: isLight(t) ? K.ink : '#FFFFFF', opacity: p, transform: `translateY(${(1 - p) * 10}px)`, textShadow: isLight(t) ? undefined : '0 2px 14px rgba(0,0,0,0.45)'}}>
      {s}
    </div>
  );
};

/* ---------- backgrounds ---------- */
const DarkBg: React.FC<{glow?: number}> = ({glow = 1}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.navyMid} 0%, ${K.navy} 42%, ${K.navy0} 100%)`}}>
    <div style={{position: 'absolute', left: -300, top: 1250, width: 1700, height: 1000, borderRadius: '50%', background: `radial-gradient(ellipse, ${K.orange}88, transparent 65%)`, opacity: 0.55 * glow, filter: 'blur(30px)'}} />
  </AbsoluteFill>
);
const LightBg = () => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.cream} 0%, #FFE9D8 55%, ${K.peach} 100%)`}}>
    <div style={{position: 'absolute', right: -360, top: -200, width: 900, height: 2400, borderRadius: '50%', background: `linear-gradient(200deg, ${K.orange2}, ${K.orange})`, opacity: 0.16, transform: 'rotate(12deg)'}} />
  </AbsoluteFill>
);

/* ============ A · 0–3.96 dark: phone + rigs + notifications, sphere grows into the next scene ============ */
const SceneA = () => {
  const t = useT();
  if (t >= TB) return null;
  const ph = ramp(t, 0.1, 0.65);
  const tilt = easeIO(t, 1.0, 1.6) * -10;
  const circ = spr(t, 0.12, 14);
  const pop = (at: number, dx: number, dy: number) => {
    const s = spr(t, at, 11, 170);
    return {transform: `translate(${(1 - s) * -dx}px, ${(1 - s) * -dy}px) scale(${s})`, opacity: Math.min(1, s * 2)};
  };
  const grow = easeIO(t, 3.35, 3.96);
  const R = lerp(70, 1700, grow * grow);
  const sphereIn = spr(t, 3.05, 14);
  return (
    <AbsoluteFill>
      <DarkBg />
      <Ribbon x0={-60} y0={-60} x1={250} y1={420} at={0.05} />
      <Ribbon x0={1140} y0={-60} x1={830} y1={420} at={0.1} />
      <Ribbon x0={-60} y0={1980} x1={250} y1={1500} at={0.1} />
      <Ribbon x0={1140} y0={1980} x1={830} y1={1500} at={0.15} />
      {[[250, 420], [830, 420], [250, 1500], [830, 1500]].map(([x, y], i) => <RingButton key={i} x={x} y={y} at={0.15 + i * 0.05} phase={i * 0.25} />)}
      <Abs x={lerp(1000, 540, circ)} y={960} style={{transform: `scale(${circ})`}}>
        <div style={{width: 560, height: 560, borderRadius: 600, background: `radial-gradient(circle at 40% 35%, ${K.orange2}, ${K.orange} 60%, #B94300)`, boxShadow: `0 0 120px ${K.orange}88`}} />
      </Abs>
      <Abs x={lerp(1350, 560, ph)} y={950} style={{transform: `perspective(1400px) rotateY(${lerp(-35, 0, ph)}deg) rotate(${tilt}deg)`}}>
        <div style={{position: 'relative', width: 330, height: 640, borderRadius: 56, background: GLOSS, boxShadow: '0 50px 90px rgba(0,0,0,0.5), inset 0 3px 0 #fff, inset -14px 0 30px rgba(180,60,0,0.35)'}}>
          <div style={{position: 'absolute', left: 120, top: 22, width: 90, height: 24, borderRadius: 20, background: K.navy}} />
          <div style={{position: 'absolute', left: 26, top: 70, right: 26, bottom: 40, borderRadius: 30, background: 'linear-gradient(170deg, rgba(255,255,255,0.7), rgba(255,255,255,0.1))'}} />
        </div>
      </Abs>
      <SparkleTravel a={1.55} b={2.5} x0={720} y0={650} x1={400} y1={1280} />
      {t > 1.96 && <Abs x={380} y={820} style={pop(1.96, -180, 130)}><Pill icon="message" label="Nouveau message" w={380} /></Abs>}
      {t > 2.32 && <Abs x={720} y={1060} style={pop(2.32, 160, -100)}><Pill icon="megaphone" label="Commentaire" w={340} /></Abs>}
      {t > 2.62 && <Abs x={400} y={1260} style={pop(2.62, -140, -260)}><Pill icon="message" label="3andek stock?" w={330} /></Abs>}
      {t > 3.18 && (
        <Abs x={720} y={680} style={{transform: `scale(${spr(t, 3.18, 10, 200)})`}}>
          <div style={{width: 120, height: 120, borderRadius: 120, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 30px rgba(0,0,0,0.4)'}}><Clock size={74} t={t * 1.5} /></div>
        </Abs>
      )}
      {/* sphere at the top grows into the light background of B */}
      {t > 3.05 && <div style={{position: 'absolute', left: 540 - R, top: lerp(110, 900, grow) - R, width: R * 2, height: R * 2, borderRadius: R * 2, background: `radial-gradient(circle at 45% 35%, #FFFFFF, ${K.cream} 40%, ${K.peach} 85%, ${K.orange2})`, boxShadow: `0 0 80px ${K.peach}`, transform: `scale(${sphereIn})`}} />}
    </AbsoluteFill>
  );
};

/* ============ B · 3.96–7.02 light: client waits, cools down, buys elsewhere; wipe up to C ============ */
const SceneB = () => {
  const t = useT();
  if (t < TB || t >= TC + 0.45) return null;
  const s = spr(t, TB, 14);
  const wait = ramp(t, 5.0, 5.6);
  const cold = ramp(t, 5.38, 5.8);
  const shiver = t > 5.4 && t < 5.9 ? Math.sin(t * 90) * 6 : 0;
  const fly = easeIO(t, 6.0, 6.6);
  const page = spr(t, 5.78, 13);
  const ax = lerp(540, 800, fly);
  const ay = lerp(880, 1290, fly) - Math.sin(fly * Math.PI) * 180;
  return (
    <AbsoluteFill>
      <LightBg />
      {/* our store, fades when the client leaves */}
      <Abs x={290} y={1300} style={{opacity: 1 - fly * 0.7, transform: `scale(${spr(t, 4.4, 13)})`}}>
        <div style={{width: 300, height: 210, borderRadius: 34, background: GLASS, boxShadow: '0 20px 40px rgba(150,60,0,0.18)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
          <Icon name="package" size={70} color={K.orange} stroke={2.2} />
          <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: K.ink}}>Ton store</span>
        </div>
      </Abs>
      {t > 5.78 && (
        <Abs x={800} y={1300} style={{transform: `scale(${page})`}}>
          <div style={{width: 300, height: 210, borderRadius: 34, background: '#fff', border: `3px dashed ${K.grey}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
            <Icon name="package" size={70} color={K.grey} stroke={2.2} />
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: '#6B7385'}}>Page okhra</span>
          </div>
        </Abs>
      )}
      <Abs x={ax + shiver} y={ay} style={{transform: `scale(${s * lerp(1, 0.45, fly)})`}}>
        <div style={{position: 'relative'}}>
          <svg width={360} height={360} style={{position: 'absolute', left: -50, top: -50}}>
            <circle cx={180} cy={180} r={165} stroke="rgba(11,20,48,0.1)" strokeWidth={12} fill="none" />
            <circle cx={180} cy={180} r={165} stroke={K.orange} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={wait} transform="rotate(-90 180 180)" opacity={1 - fly} />
          </svg>
          <Avatar size={260} cold={cold} />
        </div>
      </Abs>
      {t > 5.02 && t < 6.0 && <Abs x={760} y={720} style={{transform: `scale(${spr(t, 5.02, 11)})`, opacity: 1 - ramp(t, 5.8, 6.0)}}><div style={{background: K.ink, borderRadius: 40, padding: '12px 26px', display: 'flex', gap: 12, alignItems: 'center'}}><Clock size={44} t={t} /><span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff'}}>2h…</span></div></Abs>}
    </AbsoluteFill>
  );
};

/* ============ C+D · 6.95–12.45 dark: 40+ orders from 3 channels, chaos, retard, porthole ============ */
const SRC: {icon: IconName; label: string; x: number; at: number}[] = [
  {icon: 'package', label: 'Store', x: 230, at: 8.06},
  {icon: 'message', label: 'WhatsApp', x: 540, at: 8.44},
  {icon: 'phoneCall', label: 'Tél', x: 850, at: 8.98},
];
const SceneCD = () => {
  const t = useT();
  if (t < TC || t >= TE + 0.65) return null;
  const wipe = ramp(t, TC, TC + 0.45);
  const n = Math.round(interpolate(t, [7.2, 7.9], [0, 40], clamp));
  const chaos = ramp(t, 10.08, 10.6);
  const suck = easeIO(t, 11.75, 12.25);
  const ring = easeIO(t, 12.0, 13.0);
  return (
    <AbsoluteFill style={{transform: `translateY(${(1 - wipe) * 1920}px)`, overflow: 'hidden'}}>
      <DarkBg glow={1 + chaos * 0.5} />
      {/* counter */}
      <Abs x={540} y={610} style={{opacity: 1 - Math.max(suck, chaos * 0.85), transform: `scale(${spr(t, 7.1, 12) * (1 - suck * 0.6)})`}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, direction: 'ltr'}}>
          <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 230, letterSpacing: -10, background: `linear-gradient(180deg, #FFFFFF, ${K.peach} 45%, ${K.orange})`, WebkitBackgroundClip: 'text', color: 'transparent', filter: `drop-shadow(0 0 30px ${K.orange}88)`}}>+{n}</span>
          <span style={{fontFamily: F.ar, fontWeight: 700, fontSize: 64, color: '#fff'}}>كوموند</span>
        </div>
      </Abs>
      {/* order pills streaming from the channels, then swirling (chaos) */}
      {Array.from({length: 18}, (_, i) => {
        const src = SRC[i % 3];
        const at = src.at + 0.15 + Math.floor(i / 3) * 0.32;
        if (t < at) return null;
        const age = t - at;
        const bx = src.x + Math.sin(i * 2.1) * 90;
        const by = 1180 - Math.min(age, 1.4) * 260 - (i % 4) * 40;
        const ang = (i / 18) * Math.PI * 2 + (t - 10) * 2.2;
        const cx = 540 + Math.cos(ang) * (300 + (i % 3) * 70);
        const cy = 980 + Math.sin(ang) * (420 + (i % 4) * 40);
        const x = lerp(lerp(bx, cx, chaos), 540, suck);
        const y = lerp(lerp(by, cy, chaos), 1000, suck);
        const rot = Math.sin(i) * 8 + chaos * Math.sin(t * 6 + i) * 25;
        const late = t > 11.12 && i % 2 === 0;
        return (
          <Abs key={i} x={x} y={y} style={{transform: `rotate(${rot}deg) scale(${Math.min(1, age * 4) * (1 - suck)})`, opacity: 1 - suck}}>
            <Pill icon={late ? 'x' : 'receipt'} label={`#31${10 + i}`} w={230} tone={late ? 'grey' : 'orange'} />
          </Abs>
        );
      })}
      {SRC.map((s, i) => {
        if (t < s.at) return null;
        const sc = spr(t, s.at, 11, 160);
        const shake = s.icon === 'phoneCall' && t > 9.34 && t < 10.1 ? Math.sin(t * 80) * 12 : 0;
        const jit = chaos * Math.sin(t * 20 + i * 3) * 10;
        const bob = Math.sin((t - s.at) * 2.4 + i) * 10;
        return (
          <Abs key={i} x={lerp(s.x + jit, 540, suck)} y={lerp(1450 + bob, 1000, suck)} style={{transform: `rotate(${shake}deg) scale(${sc * (1 - suck)})`}}>
            <Bubble icon={s.icon} label={s.label} size={190} />
          </Abs>
        );
      })}
      {t > 9.34 && t < 10.2 && [0, 1, 2].map((k) => {
        const p = ((t - 9.34) * 2.2 + k / 3) % 1;
        return <Abs key={k} x={850} y={1450} style={{transform: `scale(${1 + p * 1.4})`, opacity: 1 - p}}><div style={{width: 200, height: 200, borderRadius: 200, border: `5px solid ${K.orange2}`}} /></Abs>;
      })}
      {/* retard badge */}
      {t > 11.12 && (
        <Abs x={540} y={980} style={{transform: `scale(${spr(t, 11.12, 10, 180) * (1 - suck)})`}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
            <div style={{width: 230, height: 230, borderRadius: 230, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 80px ${K.orange}aa`}}><Clock size={140} t={t * 3} /></div>
            <div style={{background: '#fff', borderRadius: 40, padding: '10px 34px', fontFamily: F.ui, fontWeight: 800, fontSize: 52, color: K.orange}}>Retard</div>
          </div>
        </Abs>
      )}
      {/* porthole ring: grows past the camera, scene E inside */}
      {t > 11.9 && (
        <>
          <div style={{position: 'absolute', inset: 0, clipPath: `circle(${lerp(40, 1300, ring * ring)}px at 540px 1000px)`}}>
            <SceneEInner />
          </div>
          <Abs x={540} y={1000} style={{transform: `scale(${lerp(0.08, 2.6, ring * ring)})`}}>
            <div style={{width: 1000, height: 1000, borderRadius: 1000, border: '46px solid transparent', background: `linear-gradient(${K.navy},${K.navy}) padding-box, ${GLOSS} border-box`, boxShadow: `0 0 90px ${K.orange}aa`, WebkitMask: 'radial-gradient(circle, transparent 454px, #000 456px)'}} />
          </Abs>
        </>
      )}
    </AbsoluteFill>
  );
};

/* ============ E · 12.45–16.74: PayCoin, 3 sources → one list ============ */
const SOURCES = [
  {label: 'Converty', at: 14.16, x: 195, logo: 'brands/converty.svg', h: 92, text: false},
  {label: 'WooCommerce', at: 14.72, x: 540, logo: 'brands/woocommerce.svg', h: 120, text: false},
  {label: 'Shopify', at: 15.18, x: 885, logo: 'brands/shopify.svg', h: 74, text: true},
];
const SceneEInner = () => {
  const t = useT();
  const logo = spr(t, 13.24, 12);
  const card = spr(t, 15.62, 14);
  return (
    <AbsoluteFill>
      <DarkBg glow={0.6} />
      {/* light cones from the bottom */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.55}}>
        <defs><linearGradient id="cone" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={K.peach} stopOpacity="0.9" /><stop offset="1" stopColor={K.peach} stopOpacity="0" /></linearGradient></defs>
        <path d="M540 1920 L 60 300 L 300 300 Z" fill="url(#cone)" />
        <path d="M540 1920 L 780 300 L 1020 300 Z" fill="url(#cone)" />
        <path d="M540 1920 L 420 200 L 660 200 Z" fill="url(#cone)" opacity="0.6" />
      </svg>
      <Abs x={540} y={560} style={{transform: `scale(${logo}) rotate(${(1 - logo) * -25}deg)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, direction: 'ltr'}}>
          <Logo size={150} />
          <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 112, letterSpacing: -5, color: '#fff'}}>Pay<span style={{color: K.orange}}>Coin</span></span>
        </div>
      </Abs>
      <SparkleTravel a={13.5} b={14.3} x0={330} y0={490} x1={820} y1={500} />
      {SOURCES.map((s, i) => {
        if (t < s.at) return null;
        const sc = spr(t, s.at, 11, 170);
        const dr = ramp(t, s.at + 0.1, s.at + 0.55);
        const y0 = 860;
        const y1 = 1075;
        return (
          <React.Fragment key={i}>
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
              <path d={`M ${s.x} ${y0 + 85} C ${s.x} ${y0 + 170}, 540 ${y1 - 110}, 540 ${y1}`} stroke={K.peach} strokeWidth={5} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dr} strokeLinecap="round" />
            </svg>
            <Abs x={s.x} y={y0} style={{transform: `scale(${sc})`}}>
              <div style={{width: 310, height: 160, background: '#fff', borderRadius: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, boxShadow: `0 18px 40px rgba(0,0,0,0.4), 0 0 0 4px rgba(255,201,160,0.55)`}}>
                <Img src={staticFile(s.logo)} style={{height: s.h, maxWidth: 250, objectFit: 'contain'}} />
                {s.text && <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 44, color: '#1B1B1B', letterSpacing: -1}}>{s.label}</span>}
              </div>
            </Abs>
          </React.Fragment>
        );
      })}
      {t > 15.6 && (
        <Abs x={540} y={1430} style={{transform: `scale(${0.8 + 0.2 * card})`, opacity: Math.min(1, card * 1.5)}}>
          <div style={{width: 950, height: 700, borderRadius: 44, padding: 12, background: GLOSS, boxShadow: `0 40px 90px rgba(0,0,0,0.5), 0 0 80px ${K.orange}66`}}>
            <div style={{width: '100%', height: '100%', borderRadius: 34, overflow: 'hidden', background: '#fff'}}>
              <Sequence from={Math.round(15.6 * FPS)} layout="none">
                <OffthreadVideo src={staticFile('app/orders.mp4')} muted style={{width: '100%', display: 'block', marginTop: -40}} />
              </Sequence>
            </div>
          </div>
        </Abs>
      )}
      <SparkleTravel a={16.0} b={16.6} x0={180} y0={1200} x1={890} y1={1200} size={60} />
    </AbsoluteFill>
  );
};
const SceneE = () => {
  const t = useT();
  if (t < 13.0 || t >= TF) return null;
  // white ring burst from the card centre grows into the light background of F
  const burst = easeIO(t, 16.25, TF);
  return (
    <AbsoluteFill>
      <SceneEInner />
      {t > 16.25 && <div style={{position: 'absolute', left: 540 - burst * 1500, top: 1430 - burst * 1500, width: burst * 3000, height: burst * 3000, borderRadius: 3000, background: K.cream, border: `${30 * (1 - burst)}px solid #fff`, boxShadow: `0 0 60px #fff`}} />}
    </AbsoluteFill>
  );
};

/* ============ F · 16.74–21.32 light: new orders every 10 s, 18 status, confirm before the client cools ============ */
const STATUSES = ['Abandoned', 'Pending', 'Attempt 1', 'Confirmed', 'Rejected', 'Rescheduled', 'On Hold', 'Uploaded', 'Packed', 'In Deposit', 'In Transit', 'Anomaly'];
const ORDERS = ['#3125 · Amal F.', '#3124 · Karim J.', '#3123 · Ines G.', '#3122 · Nour B.'];
const SceneF = () => {
  const t = useT();
  if (t < TF || t >= TG) return null;
  const card = spr(t, TF, 14);
  const toStatus = easeIO(t, 18.3, 18.75);
  const cy = 1080;
  // cursor path to "Confirmed"
  const rowY = (k: number) => cy - 400 + 72 + k * 64;
  const cur = easeIO(t, 19.0, 19.5);
  const click = t > 19.55 ? ramp(t, 19.55, 19.95) : 0;
  const confirmed = t > 19.6;
  return (
    <AbsoluteFill>
      <LightBg />
      <Abs x={540} y={cy} style={{transform: `scale(${0.85 + 0.15 * card})`, opacity: Math.min(1, card * 1.5)}}>
        <div style={{position: 'relative', width: 780, height: 900, borderRadius: 50, background: GLASS, boxShadow: '0 40px 90px rgba(160,60,0,0.25), inset 0 2px 0 #fff', overflow: 'hidden'}}>
          <div style={{height: 110, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', direction: 'ltr'}}>
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 46, color: '#fff'}}>{toStatus > 0.5 ? 'Status' : 'Orders'}</span>
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: K.orange, background: '#fff', borderRadius: 30, padding: '6px 22px'}}>{toStatus > 0.5 ? '18' : 'Live'}</span>
          </div>
          {/* order list: a new order drops in on each beat */}
          <div style={{position: 'absolute', top: 140, left: 30, right: 30, opacity: 1 - toStatus, transform: `translateX(${-toStatus * 200}px)`}}>
            {ORDERS.map((o, k) => {
              const at = [17.54, 17.05, 16.8, 16.74][k];
              const p = spr(t, at, 13, 170);
              const fresh = k === 0 && t > 17.54 && t < 18.3;
              return (
                <div key={k} style={{height: 150, marginBottom: 20, borderRadius: 30, background: '#fff', boxShadow: fresh ? `0 0 0 4px ${K.orange}` : '0 8px 20px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', transform: `translateY(${(1 - p) * -140}px)`, opacity: p, direction: 'ltr'}}>
                  <div style={{width: 80, height: 80, borderRadius: 80, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="receipt" size={42} color="#fff" stroke={2.4} /></div>
                  <div style={{flex: 1}}>
                    <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 38, color: K.ink}}>{o}</div>
                    <div style={{fontFamily: F.ui, fontWeight: 600, fontSize: 28, color: '#8A8F9E'}}>{['Shopify', 'Converty', 'WooCommerce', 'Converty'][k]}</div>
                  </div>
                  <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 26, color: '#B26A00', background: '#FFF1D6', borderRadius: 20, padding: '6px 16px'}}>Pending</span>
                </div>
              );
            })}
          </div>
          {/* status list cascade (statuses of the app) */}
          {t > 18.3 && (
            <div style={{position: 'absolute', top: 130, left: 30, right: 30, direction: 'ltr'}}>
              {STATUSES.map((s, k) => {
                const p = ramp(t, 18.4 + k * 0.04, 18.7 + k * 0.04);
                const on = s === 'Confirmed' && confirmed;
                return (
                  <div key={s} style={{height: 56, marginBottom: 8, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', background: on ? GLOSS_DARK : 'rgba(255,255,255,0.9)', transform: `translateX(${(1 - p) * 300}px) scale(${on ? 1 + 0.04 * spr(t, 19.6, 8, 220) : 1})`, opacity: p}}>
                    <span style={{fontFamily: F.ui, fontWeight: 700, fontSize: 30, color: on ? '#fff' : K.ink}}>{s}</span>
                    {on ? <Icon name="check" size={34} color="#fff" stroke={3.4} /> : <span style={{fontFamily: F.ui, fontWeight: 700, fontSize: 26, color: '#9AA0AE'}}>{[0, 6, 1, 1, 0, 0, 0, 1, 0, 0, 1, 0][k]}</span>}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Abs>
      {/* 10 s timer badge */}
      {t > 16.96 && t < 18.4 && (
        <Abs x={880} y={620} style={{transform: `scale(${spr(t, 16.96, 11) * (1 - ramp(t, 18.2, 18.4))})`}}>
          <div style={{position: 'relative', width: 170, height: 170}}>
            <svg width={170} height={170} style={{position: 'absolute'}}><circle cx={85} cy={85} r={74} fill={K.ink} /><circle cx={85} cy={85} r={74} stroke={K.orange} strokeWidth={10} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={((t - 16.96) * 0.7) % 1} transform="rotate(-90 85 85)" strokeLinecap="round" /></svg>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 54, color: '#fff'}}>10s</div>
          </div>
        </Abs>
      )}
      {/* big 18 */}
      {t > 18.6 && t < 19.4 && <Abs x={880} y={600} style={{transform: `scale(${spr(t, 18.62, 10, 190) * (1 - ramp(t, 19.2, 19.4))})`}}><div style={{width: 190, height: 190, borderRadius: 190, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 96, color: '#fff', boxShadow: `0 20px 50px ${K.orange}77`}}>18</div></Abs>}
      {t > 18.9 && t < 20.4 && <Cursor x={lerp(980, 700, cur)} y={lerp(1700, rowY(3) + 20, cur)} click={click} />}
      {/* the client stays warm */}
      {t > 20.18 && (
        <Abs x={540} y={1690} style={{transform: `scale(${spr(t, 20.18, 11)})`}}>
          <div style={{position: 'relative'}}>
            <Avatar size={190} />
            <div style={{position: 'absolute', right: -14, bottom: -6, width: 76, height: 76, borderRadius: 76, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(0,0,0,0.2)'}}><Icon name="check" size={46} color={K.orange} stroke={3.4} /></div>
          </div>
        </Abs>
      )}
      {t > 20.3 && <SparkleTravel a={20.3} b={21.1} x0={420} y0={1600} x1={660} y1={1780} size={60} />}
      {/* flash before the match cut */}
      {t > 21.15 && <AbsoluteFill style={{background: '#fff', opacity: ramp(t, 21.15, 21.32)}} />}
    </AbsoluteFill>
  );
};

/* ============ G · 21.32–23.5 dark: everything in front of you; nodes collapse, disc flips ============ */
const NODES: {icon: IconName; x: number; y: number}[] = [
  {icon: 'receipt', x: 270, y: 700}, {icon: 'phoneCall', x: 810, y: 700}, {icon: 'package', x: 270, y: 1240}, {icon: 'truck', x: 810, y: 1240},
];
const SceneG = () => {
  const t = useT();
  if (t < TG || t >= TH + 0.1) return null;
  const settle = lerp(1.15, 1, ramp(t, TG, TG + 0.4));
  const flash = 1 - ramp(t, TG, TG + 0.12);
  const col = easeIO(t, 22.75, 23.05);
  const flip = t > 23.05 ? Math.abs(Math.cos(easeIO(t, 23.05, 23.45) * Math.PI)) : 1;
  const cur = easeIO(t, 21.7, 22.05);
  return (
    <AbsoluteFill>
      <DarkBg />
      <AbsoluteFill style={{transform: `scale(${settle})`}}>
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - col}}>
          {NODES.map((n, i) => (
            <path key={i} d={`M ${n.x} ${n.y} C ${n.x} ${(n.y + 970) / 2}, ${540 + (n.x - 540) * 0.2} 970, 540 970`} stroke={K.orange2} strokeWidth={5} fill="none" opacity={0.85} />
          ))}
        </svg>
        {NODES.map((n, i) => (
          <Abs key={i} x={lerp(n.x, 540, col)} y={lerp(n.y, 970, col)} style={{transform: `scale(${(1 - col * 0.8) * (1 + Math.sin(t * 4 + i) * 0.03)})`, opacity: 1 - col * 0.9}}>
            <div style={{width: 170, height: 170, borderRadius: 170, background: K.navy0, boxShadow: `0 0 0 14px ${K.navy0}, 0 0 40px ${K.orange}55`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Bubble icon={n.icon} size={150} />
            </div>
          </Abs>
        ))}
        <Abs x={540} y={970} style={{transform: `scaleX(${flip})`}}>
          {t < 23.25 ? <Avatar size={240} icon="eye" /> : <div style={{width: 240, height: 240, borderRadius: 240, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 90, height: 90, borderRadius: 90, background: '#fff'}} /></div>}
        </Abs>
        {t > 21.6 && t < 22.75 && <Cursor x={lerp(900, 830, cur)} y={lerp(1500, 1260, cur)} click={t > 22.05 ? ramp(t, 22.05, 22.45) : 0} />}
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
    </AbsoluteFill>
  );
};

/* ============ H · 23.5–end: ellipse tunnel, save + typed end title ============ */
const SceneH = () => {
  const t = useT();
  if (t < TH) return null;
  const z = ramp(t, TH, 24.25);
  const word = 'PayCoin';
  const typed = Math.max(0, Math.min(word.length, Math.floor((t - 24.4) / 0.07) + 1));
  const layers = [K.navyMid, '#2A1A3A', '#7A2E00', K.orange, K.orange2, K.peach];
  return (
    <AbsoluteFill>
      <DarkBg />
      <AbsoluteFill style={{transform: `rotate(-28deg) scale(${lerp(0.25, 1, z)})`}}>
        {layers.map((c, i) => {
          const s = 1 - i * 0.14;
          return <Abs key={i} x={540} y={960} style={{transform: `translate(${i * 14}px, ${i * 20}px)`}}><div style={{width: 1500 * s, height: 2100 * s, borderRadius: '50%', background: `linear-gradient(160deg, ${c}, ${i > 2 ? K.orange : K.navy0})`, boxShadow: '0 30px 80px rgba(0,0,0,0.35)'}} /></Abs>;
        })}
        <Abs x={540 + 6 * 14} y={960 + 6 * 20}><div style={{width: 560, height: 760, borderRadius: '50%', background: `radial-gradient(circle at 45% 40%, #FFFFFF, ${K.cream} 55%, #FFE1C8)`}} /></Abs>
      </AbsoluteFill>
      {/* save bookmark */}
      {t > 23.5 && t < 24.45 && (
        <Abs x={625} y={1080} style={{transform: `scale(${spr(t, 23.55, 10, 200) * (1 - ramp(t, 24.25, 24.45))})`}}>
          <div style={{width: 160, height: 160, borderRadius: 40, background: GLOSS_DARK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 20px 50px ${K.orange}66`}}><Icon name="bookmark" size={90} color="#fff" stroke={2.6} /></div>
        </Abs>
      )}
      {t > 24.35 && (
        <Abs x={625} y={1080}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
            <div style={{transform: `scale(${spr(t, 24.35, 11)})`}}><Logo size={130} /></div>
            <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 104, letterSpacing: -5, color: K.ink, direction: 'ltr', whiteSpace: 'nowrap'}}>
              {word.slice(0, typed).split('').map((ch, i) => <span key={i} style={{color: i >= 3 ? K.orange : K.ink}}>{ch}</span>)}
              <span style={{opacity: Math.sin(t * 12) > 0 ? 1 : 0, color: K.orange}}>|</span>
            </div>
            <div style={{fontFamily: F.ar, fontWeight: 700, fontSize: 40, color: K.ink, opacity: ramp(t, 24.96, 25.2), direction: 'rtl'}}>تبّعنا ✦</div>
          </div>
        </Abs>
      )}
    </AbsoluteFill>
  );
};

/* ---------- sound ---------- */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  ['air_zoom', 0.05, 0.22, 0.9], ['swoosh_quick', 0.12, 0.18, 0.6],
  ['pop_bubble', 1.96, 0.22], ['pop_bubble', 2.32, 0.22], ['pop_bubble', 2.62, 0.18], ['pop_light', 3.18, 0.2],
  ['whoosh_cine', 3.3, 0.2, 1.0],
  ['pop_light', 3.98, 0.18], ['type_click', 5.05, 0.1], ['error_click', 5.4, 0.14, 0.5], ['swoosh_quick', 6.0, 0.18, 0.6],
  ['whoosh_fast', 6.9, 0.22, 0.7], ['tech_slide', 7.2, 0.16, 0.7],
  ['pop_hard', 8.06, 0.2, 0.5], ['pop_hard', 8.44, 0.2, 0.5], ['pop_hard', 8.98, 0.2, 0.5], ['click_ui', 9.4, 0.16], ['click_ui', 9.6, 0.16], ['click_ui', 9.8, 0.16],
  ['glitch_text', 10.1, 0.12, 0.6], ['wrong', 11.12, 0.12, 0.8], ['riser_rev', 11.6, 0.14, 1.0], ['whoosh_cine', 12.0, 0.24, 1.2],
  ['logo_impact', 13.24, 0.3, 1.2], ['pop_light', 14.16, 0.2], ['pop_light', 14.72, 0.2], ['pop_light', 15.18, 0.2], ['sweep_small', 15.62, 0.2],
  ['air_zoom', 16.3, 0.2, 0.8], ['pop_bubble', 16.8, 0.16], ['pop_bubble', 17.05, 0.16], ['pop_bubble', 17.54, 0.2],
  ['swoosh_quick', 18.32, 0.18, 0.6], ['pop_hard', 18.62, 0.18, 0.5], ['select', 19.55, 0.22, 0.5], ['ding', 19.6, 0.2, 1.2], ['confirm', 20.2, 0.16, 1.0],
  ['zoom_impact', 21.3, 0.2, 0.8], ['click_ui', 22.05, 0.24], ['swoosh_quick', 22.72, 0.2, 0.6], ['whoosh_fast', 23.45, 0.2, 0.7],
  ['pop_light', 23.55, 0.22], ...Array.from({length: 7}, (_, i) => ['type_click', 24.4 + i * 0.07, 0.12] as Cue), ['ding', 24.95, 0.16, 1.2],
];

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: K.navy0}}>
    <SceneA /><SceneB /><SceneCD /><SceneE /><SceneF /><SceneG /><SceneH />
    <Caption />
    <Audio src={staticFile('voice.wav')} />
    <Audio src={staticFile('music.mp3')} volume={(f) => interpolate(f, [0, 12, DURATION * FPS - 24, DURATION * FPS], [0, 0.085, 0.085, 0], clamp)} />
    {CUES.map(([f, at, v, len], i) => (
      <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={len ? Math.round(len * FPS) : undefined} layout="none">
        <Audio src={staticFile(`sfx/${f}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
void Sparkle;
