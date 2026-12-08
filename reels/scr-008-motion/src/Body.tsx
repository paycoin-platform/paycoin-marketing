import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {F, FPS, clamp, lerp, useT} from './theme';
import {K, spr} from './kit';
import {Icon, IconName} from './Icons';

/* ---------- Body: style of pin 1128362881681499150, in PayCoin colours ----------
   one continuous flow (each element becomes the next one), kicker + headline,
   glass pills, panel wipes, phone. Slower than the reference: every idea holds. */

export const T = {
  rise: 15.3, // phone rises
  pull: 16.05, // pull back
  zoom: 17.65, // zoom into the screen
  list: 18.25, // list of orders by status
  wipe: 20.55, // orange glass panels wipe
  calls: 20.95, // calls follow-up
  notif: 22.4, // new order notification
  two: 23.45, // two ways: app alone / with the team
  cta: 26.4, // comment CTA
  end: 29.25, // end card
};

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const IO = Easing.bezier(0.65, 0, 0.35, 1);
const r = (t: number, a: number, b: number, e = OUT) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});

/* ---------- shared pieces ---------- */
const Grid: React.FC<{color?: string}> = ({color = 'rgba(255,255,255,0.06)'}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `linear-gradient(${color} 2px, transparent 2px), linear-gradient(90deg, ${color} 2px, transparent 2px)`,
      backgroundSize: '90px 90px',
      backgroundPosition: '0 0',
    }}
  />
);

const Kicker: React.FC<{text: string; color?: string; size?: number}> = ({text, color = K.orange, size = 46}) => (
  <div style={{fontFamily: F.cond, fontWeight: 500, fontSize: size, letterSpacing: size * 0.14, color, textTransform: 'uppercase'}}>{text}</div>
);

/** headline that rises from a mask */
const Rise: React.FC<{t: number; at: number; children: React.ReactNode; dur?: number}> = ({t, at, children, dur = 0.55}) => {
  const p = r(t, at, at + dur);
  return (
    <div style={{overflow: 'hidden', paddingBottom: 6}}>
      <div style={{transform: `translateY(${(1 - p) * 105}%)`, opacity: p > 0 ? 1 : 0}}>{children}</div>
    </div>
  );
};

const Phone: React.FC<{w?: number; children?: React.ReactNode; glow?: boolean; screen916?: boolean}> = ({w = 470, children, glow, screen916}) => {
  // screen916: the screen is exactly 9:16 so an app recording shows whole, nothing cropped
  const h = screen916 ? w * 0.94 * (16 / 9) + w * 0.06 : w * 2.05;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.16, background: '#0A0B10', padding: w * 0.03, boxSizing: 'border-box', boxShadow: `0 40px 90px rgba(0,0,0,0.45)${glow ? `, 0 0 120px ${K.orange}55` : ''}`, border: '2px solid #2A2D38'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: screen916 ? w * 0.07 : w * 0.13, overflow: 'hidden', background: K.navy}}>
        {children}
        {!screen916 && <div style={{position: 'absolute', left: '50%', top: w * 0.035, width: w * 0.3, height: w * 0.075, borderRadius: w, background: '#000', transform: 'translateX(-50%)'}} />}
      </div>
    </div>
  );
};

const GlassPill: React.FC<{w: number; h?: number; dark?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({w, h = 112, dark, children, style}) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: h,
      background: dark ? 'linear-gradient(160deg, rgba(40,58,120,0.85), rgba(16,27,66,0.9))' : 'linear-gradient(160deg, rgba(255,255,255,0.97), rgba(255,236,220,0.88))',
      border: dark ? '1.5px solid rgba(255,255,255,0.22)' : '1.5px solid rgba(255,255,255,0.9)',
      boxShadow: dark ? '0 16px 36px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.18)' : '0 16px 36px rgba(11,20,48,0.18), inset 0 2px 0 #fff',
      display: 'flex',
      alignItems: 'center',
      boxSizing: 'border-box',
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------- S1: phone rises, pull back, "نظّم الفوضى من بلاصة وحدة", zoom into the screen ---------- */
const S1: React.FC<{t: number}> = ({t}) => {
  if (t < T.rise - 0.05 || t > T.list + 0.1) return null;
  const rise = r(t, T.rise, T.pull + 0.05, IO); // phone from below, huge
  const pull = r(t, T.pull, T.pull + 0.85); // pull back to full phone
  const zoom = interpolate(t, [T.zoom, T.list], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const bgUp = r(t, T.rise, T.rise + 0.7, IO); // cream panel rises with the phone
  const scale = lerp(2.7, 1, pull) * (1 + zoom * 5.5);
  const y = lerp(lerp(2600, 1380, rise), 1130, pull) - zoom * 90;
  const logo = spr(t, T.pull + 0.35, 14, 120);
  const headOut = r(t, T.zoom - 0.05, T.zoom + 0.35, IO);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translateY(${(1 - bgUp) * 100}%)`, background: `linear-gradient(180deg, ${K.cream} 0%, #FFE9D8 100%)`}}>
        <Grid color="rgba(11,20,48,0.05)" />
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 62%, rgba(255,138,61,0.35), rgba(255,138,61,0) 55%)`}} />
      </AbsoluteFill>
      {/* headline */}
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 1 - headOut, transform: `translateY(${-headOut * 80}px)`}}>
        <Rise t={t} at={T.pull + 0.45}>
          <Kicker text="Tout en un" />
        </Rise>
        <Rise t={t} at={T.pull + 0.6}>
          <div style={{fontFamily: F.ar, fontWeight: 800, fontSize: 96, color: K.navy, lineHeight: 1.15, direction: 'rtl'}}>نظّم الفوضى</div>
        </Rise>
        <Rise t={t} at={T.pull + 1.0}>
          <div style={{fontFamily: F.ar, fontWeight: 800, fontSize: 96, color: K.orange, lineHeight: 1.15, direction: 'rtl'}}>من بلاصة وحدة</div>
        </Rise>
      </div>
      <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%,-50%) scale(${scale})`, transformOrigin: '50% 50%'}}>
        <Phone w={470} glow>
          <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${K.navyMid}, ${K.navy} 60%, ${K.navy0})`}} />
          <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{transform: `scale(${0.4 + 0.6 * logo})`, opacity: logo * (1 - zoom * 1.6)}}>
              <Img src={staticFile('logo.png')} style={{width: 170, height: 170, borderRadius: 40, boxShadow: `0 0 60px ${K.orange}88`}} />
            </div>
          </AbsoluteFill>
        </Phone>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- S2: ring → pill "ليستة وحدة" + status pills (navy) ---------- */
const STATUS = [
  {label: 'Nouvelle', n: 12, c: '#5B8CFF'},
  {label: 'À confirmer', n: 9, c: K.orange},
  {label: 'Confirmée', n: 14, c: '#16A864'},
  {label: 'En livraison', n: 5, c: K.gold},
];
const S2: React.FC<{t: number}> = ({t}) => {
  if (t < T.list - 0.05 || t > T.wipe + 0.55) return null;
  const ring = r(t, T.list, T.list + 0.4);
  const morph = r(t, T.list + 0.45, T.list + 0.95, IO);
  const up = r(t, T.list + 1.0, T.list + 1.5, IO);
  const w = lerp(150, 640, morph);
  const h = lerp(150, 118, morph);
  const pillY = lerp(860, 520, up);
  const glow = r(t, 20.05, 20.45);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${K.navyMid} 0%, ${K.navy} 55%, ${K.navy0} 100%)`}}>
      <Grid />
      {/* kicker */}
      <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: up}}>
        <Rise t={t} at={T.list + 1.05}>
          <Kicker text="Tes commandes" color={K.orange2} />
        </Rise>
      </div>
      {/* ring → pill */}
      <div
        style={{
          position: 'absolute',
          left: 540,
          top: pillY,
          width: w,
          height: h,
          transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * ring})`,
          opacity: ring,
          borderRadius: h,
          border: `6px solid ${morph < 0.5 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.6)'}`,
          background: `linear-gradient(150deg, rgba(255,138,61,${morph}), rgba(255,94,0,${morph}))`,
          boxShadow: `0 0 ${40 + 40 * morph}px ${K.orange}${morph > 0.5 ? '88' : '44'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
        }}
      >
        <span style={{fontFamily: F.ar, fontWeight: 800, fontSize: 60, color: '#fff', opacity: r(t, T.list + 0.75, T.list + 1.05), whiteSpace: 'nowrap', direction: 'rtl'}}>ليستة وحدة</span>
      </div>
      {/* status pills, staggered from the right */}
      {STATUS.map((s, i) => {
        const at = T.list + 1.05 + i * 0.22;
        const p = r(t, at, at + 0.6);
        return (
          <div key={i} style={{position: 'absolute', left: 540 + (1 - p) * 900, top: 760 + i * 140, transform: 'translate(-50%,-50%)', opacity: p}}>
            <GlassPill w={680} h={112} dark style={{padding: '0 22px 0 38px', gap: 22}}>
              <div style={{width: 26, height: 26, borderRadius: 26, background: s.c, boxShadow: `0 0 18px ${s.c}`}} />
              <span style={{flex: 1, fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: '#fff'}}>{s.label}</span>
              <div style={{minWidth: 96, height: 72, borderRadius: 72, background: s.c, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${glow * 30}px ${s.c}`, transform: `scale(${1 + glow * 0.08 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 20.05 - i * 0.08) / 0.35)))})`}}>
                <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 38, color: s.c === K.gold ? K.navy : '#fff'}}>{s.n}</span>
              </div>
            </GlassPill>
          </div>
        );
      })}
      {/* total */}
      <div style={{position: 'absolute', top: 1340, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: r(t, 19.95, 20.35)}}>
        <span style={{fontFamily: F.ui, fontWeight: 700, fontSize: 34, color: 'rgba(255,246,238,0.75)'}}>
          Total du jour · <b style={{color: K.orange2}}>40 commandes</b>
        </span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- glass panel wipe (orange/peach), covers then reveals ---------- */
const PanelWipe: React.FC<{t: number; at: number}> = ({t, at}) => {
  if (t < at || t > at + 1.2) return null;
  const P = [
    {y: 120, h: 420, d: 0, c: 'rgba(255,138,61,0.85)'},
    {y: 520, h: 520, d: 0.06, c: 'rgba(255,94,0,0.82)'},
    {y: 980, h: 460, d: 0.02, c: 'rgba(255,201,160,0.9)'},
    {y: 1400, h: 520, d: 0.09, c: 'rgba(255,138,61,0.85)'},
    {y: -120, h: 300, d: 0.12, c: 'rgba(255,246,238,0.85)'},
  ];
  return (
    <AbsoluteFill>
      {P.map((p, i) => {
        const x = interpolate(t, [at + p.d, at + p.d + 1.0], [1300, -1500], {...clamp, easing: IO});
        return <div key={i} style={{position: 'absolute', left: x, top: p.y, width: 1300, height: p.h, borderRadius: 70, background: p.c, boxShadow: '0 30px 60px rgba(0,0,0,0.18), inset 0 2px 0 rgba(255,255,255,0.6)', backdropFilter: 'blur(8px)'}} />;
      })}
    </AbsoluteFill>
  );
};

/* ---------- S3: calls follow-up + new order notification (cream) ---------- */
const CALLS = [
  {name: 'Ines B.', ini: 'IB', chip: 'Appelée ✓ 10:42', c: '#16A864'},
  {name: 'Karim J.', ini: 'KJ', chip: 'Rappeler · 15:00', c: K.orange},
  {name: 'Sami T.', ini: 'ST', chip: 'Pas de réponse ×2', c: '#E5484D'},
];
const S3: React.FC<{t: number}> = ({t}) => {
  if (t < T.wipe + 0.55 || t > T.two + 0.6) return null;
  const mark = r(t, T.calls + 0.75, T.calls + 1.2, IO);
  const nt = spr(t, T.notif, 14, 130);
  const slab = r(t, T.calls + 0.4, T.calls + 0.9);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${K.cream} 0%, #FFE7D4 100%)`}}>
      <Grid color="rgba(11,20,48,0.05)" />
      <div style={{position: 'absolute', top: 260, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
        <Rise t={t} at={T.calls}>
          <Kicker text="Suivi des appels" />
        </Rise>
        <Rise t={t} at={T.calls + 0.15}>
          <div style={{position: 'relative', fontFamily: F.ar, fontWeight: 800, fontSize: 92, color: K.navy, lineHeight: 1.2, direction: 'rtl', padding: '0 18px'}}>
            <div style={{position: 'absolute', right: 0, top: '18%', height: '70%', width: `${mark * 100}%`, background: K.gold, borderRadius: 10, zIndex: 0}} />
            <span style={{position: 'relative'}}>ما عادش تنسى</span>
          </div>
        </Rise>
        <Rise t={t} at={T.calls + 0.35}>
          <div style={{fontFamily: F.ar, fontWeight: 800, fontSize: 70, color: K.orange, lineHeight: 1.2, direction: 'rtl'}}>شكون كلّمت</div>
        </Rise>
      </div>
      {/* glass slab with the call log */}
      <div style={{position: 'absolute', left: 540, top: 1010 + nt * 70, width: 860, transform: `translate(-50%,-50%) translateY(${(1 - slab) * 80}px)`, opacity: slab, borderRadius: 44, background: 'linear-gradient(160deg, rgba(255,255,255,0.96), rgba(255,240,228,0.9))', boxShadow: '0 30px 70px rgba(11,20,48,0.18), inset 0 2px 0 #fff', padding: '30px 34px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18}}>
        {CALLS.map((c, i) => {
          const at = T.calls + 0.75 + i * 0.32;
          const p = r(t, at, at + 0.5);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, padding: '10px 0', borderBottom: i < 2 ? '2px solid rgba(11,20,48,0.07)' : 'none'}}>
              <div style={{width: 84, height: 84, borderRadius: 84, background: `linear-gradient(150deg, ${K.navyMid}, ${K.navy})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: '#fff'}}>{c.ini}</div>
              <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 38, color: K.navy}}>{c.name}</span>
                <span style={{fontFamily: F.ui, fontWeight: 600, fontSize: 24, color: K.grey}}>
                  <Icon name="phoneCall" size={20} color={K.grey} stroke={2.4} style={{verticalAlign: -3, marginRight: 6}} />
                  Commande #10{45 + i}
                </span>
              </div>
              <div style={{padding: '12px 22px', borderRadius: 40, background: `${c.c}1F`, border: `2px solid ${c.c}`, fontFamily: F.ui, fontWeight: 800, fontSize: 26, color: c.c, whiteSpace: 'nowrap'}}>{c.chip}</div>
            </div>
          );
        })}
      </div>
      {/* new order notification drops in */}
      {t >= T.notif && (
        <div style={{position: 'absolute', left: 540, top: lerp(-120, 690, nt), transform: 'translate(-50%,-50%)', opacity: Math.min(1, nt * 2)}}>
          <GlassPill w={800} h={128} dark style={{padding: '0 34px', gap: 22, background: `linear-gradient(160deg, ${K.navyMid}, ${K.navy})`}}>
            <div style={{width: 76, height: 76, borderRadius: 24, background: `linear-gradient(150deg, ${K.orange2}, ${K.orange})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name="package" size={42} color="#fff" stroke={2.4} />
            </div>
            <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
              <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: '#fff'}}>Nouvelle commande</span>
              <span style={{fontFamily: F.ui, fontWeight: 600, fontSize: 25, color: 'rgba(255,246,238,0.7)'}}>#1051 · Sousse · 64 DT · à l’instant</span>
            </div>
            <div style={{width: 18, height: 18, borderRadius: 18, background: K.orange, boxShadow: `0 0 16px ${K.orange}`}} />
          </GlassPill>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- S4: phone with the app + two glass bars pop out (navy) ---------- */
const Bar: React.FC<{t: number; at: number; icon: IconName; title: string; sub: string; x: number; y: number; from: [number, number]}> = ({t, at, icon, title, sub, x, y, from}) => {
  if (t < at) return null;
  const p = spr(t, at, 14, 120);
  return (
    <div style={{position: 'absolute', left: lerp(from[0], x, p), top: lerp(from[1], y, p), transform: `translate(-50%,-50%) scale(${0.55 + 0.45 * p})`, opacity: Math.min(1, p * 1.6)}}>
      <GlassPill w={700} h={150} style={{padding: '0 30px', gap: 24}}>
        <div style={{width: 96, height: 96, borderRadius: 96, background: `linear-gradient(150deg, ${K.orange2}, ${K.orange})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 10px 24px ${K.orange}66`}}>
          <Icon name={icon} size={50} color="#fff" stroke={2.4} />
        </div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
          <span style={{fontFamily: F.ar, fontWeight: 800, fontSize: 52, color: K.navy, direction: 'rtl', lineHeight: 1.15}}>{title}</span>
          <span style={{fontFamily: F.ui, fontWeight: 700, fontSize: 26, color: K.grey}}>{sub}</span>
        </div>
      </GlassPill>
    </div>
  );
};
const S4: React.FC<{t: number}> = ({t}) => {
  if (t < T.two - 0.1 || t > T.cta + 0.4) return null;
  const inP = r(t, T.two - 0.05, T.two + 0.55, IO); // whip-turn in
  const spin = lerp(-70, 0, inP);
  const px = lerp(1500, 540, inP);
  const blur = (1 - inP) * 14;
  const outP = r(t, T.cta - 0.25, T.cta + 0.1, Easing.in(Easing.cubic));
  const bg = r(t, T.two - 0.1, T.two + 0.3);
  return (
    <AbsoluteFill style={{opacity: bg}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, ${K.navyMid} 0%, ${K.navy} 55%, ${K.navy0} 100%)`}} />
      <Grid />
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 60%, rgba(255,94,0,0.28), rgba(255,94,0,0) 50%)`}} />
      <div style={{position: 'absolute', top: 175, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: 1 - outP}}>
        <Rise t={t} at={T.two + 0.3}>
          <Kicker text="Deux façons" color={K.orange2} />
        </Rise>
      </div>
      <div style={{position: 'absolute', left: px, top: 990, transform: `translate(-50%,-50%) perspective(1600px) rotateY(${spin}deg) scale(${1 - outP * 0.3})`, filter: `blur(${blur}px)`, opacity: 1 - outP}}>
        <Phone w={470} screen916>
          <Sequence from={Math.round((T.two - 0.1) * FPS)} layout="none">
            <OffthreadVideo src={staticFile('app/confirm.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        </Phone>
      </div>
      <div style={{opacity: 1 - outP}}>
        <Bar t={t} at={T.two + 0.3} icon="user" title="وحدك من الآب" sub="Toi, depuis l’app" x={540} y={420} from={[540, 760]} />
        {t > T.two + 1.45 && (
          <div style={{position: 'absolute', left: 155, top: 990, transform: `translate(-50%,-50%) scale(${spr(t, T.two + 1.45, 12, 160)})`, width: 120, height: 120, borderRadius: 120, background: K.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.35)', fontFamily: F.ar, fontWeight: 800, fontSize: 52, color: K.orange}}>ولا</div>
        )}
        <Bar t={t} at={T.two + 1.65} icon="users" title="نكمّلو معاك احنا" sub="Avec l’équipe PayCoin" x={540} y={1500} from={[540, 1200]} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- S5: 3D coin + comment CTA (deep navy) ---------- */
const CTA_TEXT = 'E-com tips';
const S5: React.FC<{t: number}> = ({t}) => {
  if (t < T.cta - 0.1 || t > T.end + 0.8) return null;
  const flash = interpolate(t, [T.cta - 0.08, T.cta, T.cta + 0.25], [0, 1, 0], clamp);
  const coin = spr(t, T.cta + 0.05, 13, 110);
  const flip = lerp(200, 0, r(t, T.cta + 0.05, T.cta + 0.9, IO));
  const bob = Math.sin((t - T.cta) * 2) * 10;
  const box = r(t, T.cta + 0.45, T.cta + 0.9);
  const typed = Math.floor(interpolate(t, [T.cta + 0.65, T.cta + 1.45], [0, CTA_TEXT.length], clamp));
  const sent = spr(t, T.cta + 1.6, 12, 170);
  const follow = spr(t, T.cta + 1.95, 12, 150);
  const tap = interpolate(t, [T.cta + 2.3, T.cta + 2.4, T.cta + 2.55], [1, 0.92, 1], clamp);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #1A2350 0%, ${K.navy0} 70%)`}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 30%, rgba(255,94,0,0.25), rgba(255,94,0,0) 45%)'}} />
      {/* coin */}
      <div style={{position: 'absolute', left: 540, top: 560 + bob, transform: `translate(-50%,-50%) perspective(1200px) rotateY(${flip}deg) scale(${coin})`}}>
        <div style={{width: 330, height: 330, borderRadius: 330, background: `radial-gradient(circle at 35% 30%, #FFD9BD 0%, ${K.orange2} 35%, ${K.orange} 70%, #9C3500 100%)`, boxShadow: `0 30px 70px rgba(0,0,0,0.5), 0 0 90px ${K.orange}66, inset -10px -14px 26px rgba(120,30,0,0.5), inset 8px 10px 20px rgba(255,255,255,0.35)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 250, height: 250, borderRadius: 250, border: '5px solid rgba(255,255,255,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Img src={staticFile('logo.png')} style={{width: 150, height: 150, borderRadius: 34}} />
          </div>
        </div>
      </div>
      {/* comment box */}
      <div style={{position: 'absolute', left: 540, top: 1000, transform: `translate(-50%,-50%) translateY(${(1 - box) * 60}px)`, opacity: box}}>
        <div style={{fontFamily: F.ar, fontWeight: 800, fontSize: 56, color: K.cream, textAlign: 'center', direction: 'rtl', marginBottom: 26}}>اكتب في الكومنتار</div>
        <GlassPill w={820} h={130} style={{padding: '0 18px 0 34px', gap: 20}}>
          <Icon name="message" size={46} color={K.grey} stroke={2.4} />
          <span style={{flex: 1, fontFamily: F.ui, fontWeight: 800, fontSize: 52, color: K.navy}}>
            {CTA_TEXT.slice(0, typed)}
            <span style={{opacity: typed < CTA_TEXT.length && Math.floor(t * 3) % 2 === 0 ? 1 : 0, color: K.orange}}>|</span>
          </span>
          <div style={{width: 96, height: 96, borderRadius: 96, background: `linear-gradient(150deg, ${K.orange2}, ${K.orange})`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * sent})`}}>
            <Icon name={sent > 0.5 ? 'check' : 'arrows'} size={46} color="#fff" stroke={2.8} />
          </div>
        </GlassPill>
      </div>
      {/* follow button */}
      {t > T.cta + 1.95 && (
        <div style={{position: 'absolute', left: 540, top: 1300, transform: `translate(-50%,-50%) scale(${follow * tap})`}}>
          <div style={{padding: '26px 70px', borderRadius: 100, background: `linear-gradient(150deg, ${K.orange2}, ${K.orange})`, boxShadow: `0 18px 44px ${K.orange}66, inset 0 2px 0 rgba(255,255,255,0.5)`, display: 'flex', alignItems: 'center', gap: 20}}>
            <span style={{fontFamily: F.ar, fontWeight: 800, fontSize: 60, color: '#fff', direction: 'rtl'}}>تبّعونا</span>
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 64, color: '#fff', marginTop: -6}}>+</span>
          </div>
        </div>
      )}
      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
    </AbsoluteFill>
  );
};

/* ---------- S6: iris to cream + logo end card ---------- */
const S6: React.FC<{t: number}> = ({t}) => {
  if (t < T.end) return null;
  const iris = r(t, T.end, T.end + 0.6, IO);
  const logo = spr(t, T.end + 0.35, 12, 120);
  const word = r(t, T.end + 0.6, T.end + 1.1);
  const url = r(t, T.end + 0.95, T.end + 1.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540, top: 560, width: 2400, height: 2400, borderRadius: 2400, background: `radial-gradient(circle, ${K.cream} 0%, #FFE7D4 100%)`, transform: `translate(-50%,-50%) scale(${iris})`}} />
      <div style={{position: 'absolute', left: 540, top: 820, transform: `translate(-50%,-50%) scale(${logo})`}}>
        <Img src={staticFile('logo.png')} style={{width: 260, height: 260, borderRadius: 62, boxShadow: `0 26px 60px rgba(11,20,48,0.25), 0 0 80px ${K.orange}44`}} />
      </div>
      <div style={{position: 'absolute', top: 1010, left: 0, right: 0, textAlign: 'center', opacity: word, transform: `translateY(${(1 - word) * 30}px)`, fontFamily: F.ui, fontWeight: 800, fontSize: 110, color: K.navy, letterSpacing: -2}}>
        Pay<span style={{color: K.orange}}>Coin</span>
      </div>
      <div style={{position: 'absolute', top: 1170, left: 0, right: 0, textAlign: 'center', opacity: url, fontFamily: F.cond, fontWeight: 500, fontSize: 40, letterSpacing: 6, color: K.grey}}>APP.PAYCOIN.UNO</div>
    </AbsoluteFill>
  );
};

export const Body: React.FC = () => {
  const t = useT();
  if (t < T.rise - 0.05) return null;
  return (
    <AbsoluteFill>
      <S1 t={t} />
      <S2 t={t} />
      <S3 t={t} />
      <PanelWipe t={t} at={T.wipe} />
      <S4 t={t} />
      <S5 t={t} />
      <S6 t={t} />
    </AbsoluteFill>
  );
};
