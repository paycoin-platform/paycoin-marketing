import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {AppShot, Abs, Brand, Card, IcAlert, IcPhone, IcStore, PayLogo} from './kit';
import {DURATION, F, FPS, K, clamp, lerp, ramp, spr, useT} from './theme';

/*
 * SCR-011 · "40 commandet fel nhar" — style: references/motion/digital-machine-pin-1102256077590956096
 * dark (navy + orange top glow) / light (cream) scene alternation, 5-frame cross-dissolve,
 * top caption word by word (fade + un-blur, keyword orange), slow camera drift, card pops, cursor taps.
 */

/* scene boundaries (voice pauses) */
const B = [0, 4.5, 8.68, 14.35, 17.5, 22.98, 26.26, DURATION];
const XF = 0.17; // cross-dissolve length (5 frames)

/* ================= shared look ================= */
const STARS = Array.from({length: 46}).map((_, i) => [((i * 7919) % 1000) / 1000, ((i * 104729) % 997) / 997, 1 + ((i * 31) % 3)]);

const DarkBg: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: K.navy}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 62% 34% at 50% -4%, rgba(255,94,0,0.55) 0%, rgba(255,94,0,0.16) 45%, rgba(255,94,0,0) 75%)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 60% at 50% 110%, rgba(20,40,80,0.55), rgba(8,18,38,0) 70%)'}} />
      {STARS.map(([x, y, s], i) => (
        <div key={i} style={{position: 'absolute', left: x * 1080, top: y * 1920, width: s, height: s, borderRadius: 4, background: '#fff', opacity: 0.12 + 0.1 * Math.sin(t * 1.3 + i)}} />
      ))}
    </AbsoluteFill>
  );
};

const LightBg: React.FC = () => (
  <AbsoluteFill style={{background: K.cream}}>
    <AbsoluteFill
      style={{
        backgroundImage: 'linear-gradient(rgba(11,20,48,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(11,20,48,0.045) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }}
    />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 30% at 50% -6%, rgba(255,94,0,0.10), rgba(255,94,0,0) 70%)'}} />
  </AbsoluteFill>
);

/** slow camera drift over the whole scene (ref vocab 3) */
const Cam: React.FC<{a: number; b: number; z?: number; rot?: number; dy?: number; origin?: string; children: React.ReactNode}> = ({a, b, z = 0.06, rot = 1.2, dy = -20, origin = '50% 55%', children}) => {
  const t = useT();
  const p = ramp(t, a, b + XF, 'inout');
  return <AbsoluteFill style={{transform: `translateY(${dy * p}px) scale(${1 + z * p}) rotate(${rot * (p - 0.5)}deg)`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

/* ---------- top caption, word by word (ref vocab 2) ---------- */
type W = {w: string; at: number; k?: boolean} | '\n';
const Cap: React.FC<{toks: W[]; dark?: boolean; out: number; y?: number; size?: number}> = ({toks, dark, out, y = 200, size = 64}) => {
  const t = useT();
  const lines: Exclude<W, '\n'>[][] = [[]];
  toks.forEach((k) => (k === '\n' ? lines.push([]) : lines[lines.length - 1].push(k)));
  const fade = 1 - ramp(t, out - 0.14, out - 0.04);
  const base = dark ? '#FFFFFF' : K.ink;
  return (
    <div style={{position: 'absolute', top: y, width: 1080, opacity: fade, fontFamily: F.ui}}>
      {lines.map((ln, li) => (
        <div key={li} style={{display: 'flex', justifyContent: 'center', gap: size * 0.26, height: size * 1.25}}>
          {ln.map((k, i) => {
            const p = ramp(t, k.at, k.at + 0.14);
            return (
              <span
                key={i}
                style={{
                  fontSize: size,
                  fontWeight: k.k ? 800 : 700,
                  letterSpacing: -0.8,
                  color: k.k ? K.orange : base,
                  opacity: p,
                  filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined,
                  transform: `translateY(${(1 - p) * 10}px)`,
                  whiteSpace: 'nowrap',
                  textShadow: dark ? '0 4px 24px rgba(0,0,0,0.35)' : undefined,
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

/* ---------- small helpers ---------- */
const pop = (t: number, at: number, d = 11, s = 190) => (t < at ? 0 : spr(t, at, d, s));
const shake = (t: number, a: number, b: number, amp = 6) => (t > a && t < b ? Math.sin(t * 70) * amp * (1 - ramp(t, b - 0.15, b)) : 0);

const Dots: React.FC<{dark?: boolean}> = ({dark}) => (
  <div style={{display: 'flex', gap: 10}}>
    {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
      <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c, opacity: dark ? 0.9 : 1}} />
    ))}
  </div>
);

/** window card (navy on dark scenes, white on light) with macOS dots header */
const Win: React.FC<{w: number; h: number; dark?: boolean; title?: React.ReactNode; children?: React.ReactNode; style?: React.CSSProperties}> = ({w, h, dark, title, children, style}) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 30,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? K.navyCard : '#fff',
      border: dark ? `2px solid ${K.navyLine}` : '2px solid rgba(11,20,48,0.06)',
      boxShadow: dark ? '0 40px 90px rgba(0,0,0,0.5)' : '0 30px 70px rgba(11,20,48,0.16), 0 6px 16px rgba(11,20,48,0.08)',
      fontFamily: F.ui,
      ...style,
    }}
  >
    <div style={{height: 70, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', borderBottom: `2px solid ${dark ? K.navyLine : '#EFEAE2'}`}}>
      <Dots dark={dark} />
      <div style={{fontWeight: 700, fontSize: 28, color: dark ? '#C9D2E6' : K.text, display: 'flex', alignItems: 'center', gap: 12}}>{title}</div>
    </div>
    {children}
  </div>
);

/** pointer hand (ref vocab 5) */
const Hand: React.FC<{s?: number; press?: number}> = ({s = 110, press = 0}) => {
  const parts = (
    <>
      <rect x={12} y={2} width={7} height={24} rx={3.5} />
      <rect x={19} y={12} width={6} height={13} rx={3} />
      <rect x={25} y={14} width={6} height={12} rx={3} />
      <rect x={5} y={17} width={7} height={12} rx={3.5} transform="rotate(-22 8 23)" />
      <rect x={9} y={18} width={22} height={20} rx={7} />
    </>
  );
  return (
    <svg width={s} height={s * 1.2} viewBox="0 0 36 43" style={{transform: `scale(${1 - press * 0.12})`, transformOrigin: '35% 5%', filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.35))'}}>
      <g fill={K.ink} stroke={K.ink} strokeWidth={3.2}>{parts}</g>
      <g fill="#fff">{parts}</g>
    </svg>
  );
};

/** ring waves around a ringing thing */
const Rings: React.FC<{t0: number; t1: number; r?: number; color?: string}> = ({t0, t1, r = 300, color = K.orange}) => {
  const t = useT();
  if (t < t0 || t > t1 + 0.6) return null;
  return (
    <>
      {[0, 0.33, 0.66].map((o) => {
        const ph = ((t - t0) / 1.0 + o) % 1;
        const alive = t < t1 ? 1 : 1 - ramp(t, t1, t1 + 0.5);
        return (
          <div
            key={o}
            style={{position: 'absolute', left: '50%', top: '50%', width: r, height: r, marginLeft: -r / 2, marginTop: -r / 2, borderRadius: r, border: `4px solid ${color}`, opacity: (1 - ph) * 0.55 * alive, transform: `scale(${0.6 + ph * 0.9})`}}
          />
        );
      })}
    </>
  );
};

/* ================= 1 · Hook 0–4.5 (dark): POV, phone never stops ================= */
const Bubble: React.FC<{x: number; y: number; at: number; text: string; side: 'l' | 'r'; rot?: number}> = ({x, y, at, text, side, rot = 0}) => {
  const t = useT();
  const s = pop(t, at, 12, 200);
  if (s <= 0) return null;
  return (
    <Abs x={x} y={y} style={{transform: `scale(${s}) rotate(${rot}deg)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 30, borderBottomLeftRadius: side === 'l' ? 6 : 30, borderBottomRightRadius: side === 'r' ? 6 : 30, padding: '18px 24px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', fontFamily: F.ui}}>
        <Brand name="whatsapp_color" h={46} />
        <span style={{fontWeight: 700, fontSize: 34, color: K.ink, whiteSpace: 'nowrap'}}>{text}</span>
      </div>
    </Abs>
  );
};

const Sticky: React.FC<{x: number; y: number; at: number; rot: number; lines: string[]; color?: string}> = ({x, y, at, rot, lines, color = '#FFD970'}) => {
  const t = useT();
  const s = pop(t, at, 10, 210);
  if (s <= 0) return null;
  return (
    <Abs x={x} y={y} style={{transform: `scale(${s}) rotate(${rot + (1 - s) * 10}deg)`}}>
      <div style={{width: 270, minHeight: 230, background: color, padding: '34px 24px 20px', boxShadow: '0 22px 40px rgba(0,0,0,0.38)', fontFamily: "'Plus Jakarta Sans'", position: 'relative'}}>
        <div style={{position: 'absolute', top: -14, left: 90, width: 90, height: 30, background: 'rgba(255,255,255,0.55)', transform: 'rotate(-4deg)'}} />
        {lines.map((l, i) => (
          <div key={i} style={{fontWeight: 800, fontSize: 34, color: '#3A2A10', lineHeight: 1.3, fontStyle: 'italic'}}>
            {l}
          </div>
        ))}
      </div>
    </Abs>
  );
};

const Phone: React.FC<{w?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({w = 500, children, style}) => (
  <div style={{width: w, height: w * 2.05, borderRadius: w * 0.14, background: '#0B0F1A', padding: w * 0.03, boxShadow: '0 50px 100px rgba(0,0,0,0.55), inset 0 0 0 3px #2A3350', ...style}}>
    <div style={{width: '100%', height: '100%', borderRadius: w * 0.115, overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg,#1B2B52 0%, #0E1A36 100%)'}}>{children}</div>
  </div>
);

const CallScreen: React.FC<{t0: number; name: string; num: string}> = ({t0, name, num}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: F.ui, color: '#fff'}}>
      <div style={{marginTop: 120, fontWeight: 600, fontSize: 28, opacity: 0.7}}>Appel entrant…</div>
      <div style={{marginTop: 60, position: 'relative', width: 190, height: 190}}>
        <Rings t0={t0} t1={99} r={190} color="#fff" />
        <div style={{position: 'absolute', inset: 0, borderRadius: 100, background: K.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 80}}>{name[0]}</div>
      </div>
      <div style={{marginTop: 46, fontWeight: 800, fontSize: 46}}>{name}</div>
      <div style={{marginTop: 8, fontWeight: 600, fontSize: 28, opacity: 0.65}}>{num}</div>
      <div style={{position: 'absolute', bottom: 120, width: '100%', display: 'flex', justifyContent: 'space-around'}}>
        <div style={{width: 120, height: 120, borderRadius: 60, background: K.red, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(135deg)'}}>
          <IcPhone s={60} c="#fff" />
        </div>
        <div style={{width: 120, height: 120, borderRadius: 60, background: '#28C840', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${Math.sin(t * 22) * 12}deg)`}}>
          <IcPhone s={60} c="#fff" />
        </div>
      </div>
    </div>
  );
};

const S1: React.FC = () => {
  const t = useT();
  const calls: [number, string, string][] = [
    [0.0, 'Sami', '+216 98 *** 412'],
    [1.06, 'Ines', '+216 22 *** 742'],
    [2.1, 'Mohamed', '+216 50 *** 371'],
  ];
  const cur = calls.filter((c) => t >= c[0]).pop()!;
  const n = Math.round(interpolate(t, [0.25, 1.6], [0, 40], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)}));
  const ph = pop(t, 0.02, 14, 150);
  const sh = shake(t, 0.05, 0.9, 7) + shake(t, 1.08, 1.9, 7) + shake(t, 2.12, 2.9, 7);
  return (
    <>
      <DarkBg />
      <Cam a={B[0]} b={B[1]} z={0.07}>
        {/* sticky notes on the messy desk (behind) */}
        <Sticky x={170} y={700} at={2.72} rot={-9} lines={['#3088 ??', 'rappeler']} />
        <Sticky x={910} y={720} at={3.0} rot={8} lines={['Sami 98…', 'confirmé?']} color="#FFC98A" />
        <Sticky x={210} y={1580} at={3.28} rot={6} lines={['Ines', 'pas répondu']} color="#FFE69A" />
        <Sticky x={880} y={1560} at={3.72} rot={-7} lines={['#3091', 'adresse ??']} color="#FFD970" />
        {/* phone held in hand (POV) */}
        <Abs x={540} y={1080} style={{transform: `translateY(${(1 - ph) * 500}px) rotate(${-5 + sh * 0.4}deg) translateX(${sh}px)`}}>
          <div style={{position: 'relative'}}>
            <div style={{position: 'absolute', left: '50%', top: '42%', width: 0, height: 0}}>
              <Rings t0={0.05} t1={4.2} r={720} />
            </div>
            <Phone w={480}>
              <CallScreen key={cur[1]} t0={cur[0]} name={cur[1]} num={cur[2]} />
              {/* WhatsApp unread counter */}
              <div style={{position: 'absolute', top: 34, left: 30, display: 'flex', alignItems: 'center', gap: 10}}>
                <Brand name="whatsapp_color" h={50} />
                <div style={{background: K.red, color: '#fff', fontWeight: 800, fontSize: 30, padding: '2px 14px', borderRadius: 20, fontFamily: F.ui, transform: `scale(${1 + 0.15 * Math.max(0, Math.sin(t * 14)) * (t < 1.6 ? 1 : 0)})`}}>{n}</div>
              </div>
            </Phone>
          </div>
        </Abs>
        {/* chat bubbles keep coming */}
        <Bubble x={250} y={760} at={0.4} text="Commande?" side="l" rot={-3} />
        <Bubble x={830} y={880} at={0.75} text="Mazelt?" side="r" rot={3} />
        <Bubble x={245} y={1060} at={1.3} text="Win wsolt??" side="l" rot={-2} />
        <Bubble x={835} y={1230} at={1.9} text="Nheb 2 pièces" side="r" rot={2} />
        <Bubble x={250} y={1380} at={2.4} text="Allo??" side="l" rot={-4} />
        {/* big counter: 40 commandet / nhar */}
        <Abs x={540} y={440} style={{transform: `scale(${pop(t, 0.25, 12)})`}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, fontFamily: F.ui}}>
            <span style={{fontWeight: 800, fontSize: 150, color: K.orange, letterSpacing: -4, textShadow: '0 0 50px rgba(255,94,0,0.45)'}}>{n}</span>
            <span style={{fontWeight: 700, fontSize: 46, color: '#C9D2E6', whiteSpace: 'nowrap'}}>commandet / nhar</span>
          </div>
        </Abs>
      </Cam>
      <Cap
        dark
        out={B[1] + 0.04}
        toks={[
          {w: 'POV:', at: 0.05},
          {w: '40', at: 0.2, k: true},
          {w: 'commandet', at: 0.32, k: true},
          {w: 'fel', at: 0.62},
          {w: 'nhar', at: 0.8},
        ]}
      />
    </>
  );
};

/* ================= 2 · Intensifier 4.5–8.68 (light): half the day on calls, Meta Ads untouched ================= */
const TABS = ['Gmail', 'Converty', 'Shopify', 'WhatsApp', 'Excel', 'Poste', 'Facebook', 'Meta Ads', 'Drive', 'Stock', 'Livreur', 'Notes', 'YouTube', 'Maps', 'Banque'];
const Clock: React.FC<{at: number}> = ({at}) => {
  const t = useT();
  const s = pop(t, at, 12);
  const fill = ramp(t, at + 0.2, at + 1.4, 'inout') * 0.5;
  const sec = (t - at) * 6; // ticking hand
  const a = 2 * Math.PI * fill;
  const R = 130;
  const x = 150 + R * Math.sin(a), y = 150 - R * Math.cos(a);
  return (
    <div style={{transform: `scale(${s})`, position: 'relative', width: 300, height: 300}}>
      <svg width={300} height={300}>
        <circle cx={150} cy={150} r={146} fill="#fff" stroke={K.ink} strokeWidth={6} />
        {fill > 0.001 && <path d={`M150 150 L150 20 A${R} ${R} 0 ${fill > 0.5 ? 1 : 0} 1 ${x} ${y} Z`} fill={K.orange} opacity={0.9} />}
        {Array.from({length: 12}).map((_, i) => (
          <line key={i} x1={150} y1={28} x2={150} y2={44} stroke={K.ink} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30} 150 150)`} />
        ))}
        <line x1={150} y1={150} x2={150} y2={48} stroke={K.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${Math.floor(sec) * 30} 150 150)`} />
        <line x1={150} y1={150} x2={150} y2={86} stroke={K.ink} strokeWidth={9} strokeLinecap="round" transform={`rotate(${fill * 360} 150 150)`} />
        <circle cx={150} cy={150} r={11} fill={K.ink} />
      </svg>
      <div style={{position: 'absolute', left: '50%', top: 318, transform: `translateX(-50%) scale(${pop(t, at + 1.0, 10)})`, background: K.ink, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 36, padding: '8px 22px', borderRadius: 30, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 10}}>
        <IcPhone s={30} c={K.orange} /> 50% appels
      </div>
    </div>
  );
};

const S2: React.FC = () => {
  const t = useT();
  const w = pop(t, B[1] + 0.05, 14, 160);
  const nTabs = Math.floor(interpolate(t, [4.75, 5.55], [1, 15], clamp));
  const meta = ramp(t, 5.75, 6.0);
  const callIn = pop(t, 7.0, 13, 170);
  const q = pop(t, 7.72, 9);
  const sh = shake(t, 7.0, 7.9, 6);
  return (
    <>
      <LightBg />
      <Cam a={B[1]} b={B[2]} z={0.06} rot={-1}>
        <Abs x={540} y={960} style={{transform: `scale(${0.9 + 0.1 * w})`, opacity: w}}>
          <Win w={980} h={700} title={null}>
            {/* tab strip: 15 open tabs */}
            <div style={{position: 'absolute', top: 14, left: 150, right: 20, display: 'flex', gap: 4}}>
              {TABS.slice(0, nTabs).map((n, i) => {
                const isMeta = n === 'Meta Ads';
                return (
                  <div key={n} style={{flex: 1, minWidth: 0, height: 42, borderRadius: 10, background: isMeta ? `rgba(255,94,0,${0.12 + 0.2 * meta})` : '#F1ECE4', border: isMeta && meta > 0 ? `3px solid ${K.orange}` : '2px solid #E5DED3', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(t, 4.75 + i * 0.055, 12, 260)})`}}>
                    {isMeta ? <Brand name="meta_color" h={18} /> : <div style={{width: 14, height: 14, borderRadius: 4, background: ['#E5484D', '#3E7BFA', '#95BF47', '#25D366', '#1D7044', '#F2B33D'][i % 6]}} />}
                  </div>
                );
              })}
            </div>
            {/* page: Meta Ads Manager, untouched */}
            <div style={{position: 'absolute', top: 70, left: 0, right: 0, bottom: 0, padding: 34, opacity: 0.25 + 0.75 * meta}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <Brand name="meta_color" h={52} />
                <div style={{fontWeight: 800, fontSize: 40, color: K.ink}}>Ads Manager</div>
                <div style={{marginLeft: 'auto', fontWeight: 600, fontSize: 24, color: K.mute, background: '#F4F0E9', padding: '8px 16px', borderRadius: 12}}>Dernière visite : il y a 3 jours</div>
              </div>
              {['Campagne Ramadhan', 'Retargeting', 'Nouvelle collection'].map((c, i) => (
                <div key={c} style={{marginTop: i ? 18 : 40, display: 'flex', alignItems: 'center', gap: 18, padding: '22px 24px', borderRadius: 18, background: '#FAF7F2', border: '2px solid #EFE9DF', filter: `grayscale(${meta})`}}>
                  <div style={{width: 22, height: 22, borderRadius: 11, background: '#C7C1B6'}} />
                  <div style={{fontWeight: 700, fontSize: 30, color: K.text}}>{c}</div>
                  <div style={{marginLeft: 'auto', width: 150, height: 14, borderRadius: 7, background: '#E7E1D7'}} />
                  <div style={{fontWeight: 700, fontSize: 26, color: K.mute}}>—</div>
                </div>
              ))}
            </div>
            {/* another call pops on screen */}
            {callIn > 0 && (
              <div style={{position: 'absolute', right: 24, top: 96, transform: `translateX(${(1 - callIn) * 520 + sh}px)`, width: 460, background: K.ink, borderRadius: 24, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 18, boxShadow: '0 24px 50px rgba(11,20,48,0.35)'}}>
                <div style={{position: 'relative', width: 76, height: 76}}>
                  <Rings t0={7.0} t1={8.6} r={76} color="#28C840" />
                  <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: '#28C840', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <IcPhone s={40} c="#fff" />
                  </div>
                </div>
                <div>
                  <div style={{fontWeight: 800, fontSize: 32, color: '#fff'}}>Appel entrant</div>
                  <div style={{fontWeight: 600, fontSize: 24, color: '#9AA5C0'}}>Client · +216 55 *** 108</div>
                </div>
              </div>
            )}
          </Win>
        </Abs>
        {/* question: when do you look at them? */}
        {q > 0 && (
          <Abs x={300} y={1120} style={{transform: `scale(${q})`}}>
            <div style={{width: 120, height: 120, borderRadius: 60, background: K.orange, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 40px rgba(255,94,0,0.4)'}}>?</div>
          </Abs>
        )}
        <Abs x={540} y={1530}>
          <Clock at={4.72} />
        </Abs>
      </Cam>
      <Cap
        out={B[2] + 0.04}
        toks={[
          {w: 'Chtar', at: 4.74},
          {w: 'el', at: 4.9},
          {w: 'nhar', at: 5.0},
          {w: 'appels', at: 5.38, k: true},
        ]}
      />
    </>
  );
};

/* ================= 3 · Body 8.68–14.35 (dark): rapid switching Converty / Shopify / other / notebook ================= */
const OrderRows: React.FC<{rows: [string, string, string][]; dark?: boolean}> = ({rows, dark}) => (
  <div style={{padding: '24px 30px', display: 'flex', flexDirection: 'column', gap: 16}}>
    {rows.map(([id, name, st]) => (
      <div key={id} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 24px', borderRadius: 18, background: dark ? '#182850' : '#F7F5F1', fontFamily: F.ui}}>
        <div style={{fontWeight: 800, fontSize: 32, color: dark ? '#fff' : K.ink, width: 150}}>{id}</div>
        <div style={{fontWeight: 600, fontSize: 30, color: dark ? '#B8C3DC' : K.text}}>{name}</div>
        <div style={{marginLeft: 'auto', fontWeight: 700, fontSize: 24, padding: '6px 16px', borderRadius: 20, background: '#FFF1D6', color: '#A0650C'}}>{st}</div>
      </div>
    ))}
  </div>
);

const SwitchCard: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const t = useT();
  if (t < a - 0.01 || t > b + 0.3) return null;
  const inP = ramp(t, a, a + 0.12);
  const gone = ramp(t, b, b + 0.22);
  return (
    <Abs x={540} y={930} style={{opacity: inP, transform: `translateX(${(1 - inP) * 120}px) translateY(${-gone * 90}px) scale(${(0.96 + 0.04 * inP) * (1 - 0.1 * gone)})`, filter: gone > 0 ? `brightness(${1 - 0.5 * gone})` : undefined, zIndex: 10}}>
      {children}
    </Abs>
  );
};

const S3: React.FC = () => {
  const t = useT();
  const err = pop(t, 13.42, 8, 240);
  const sh = shake(t, 13.42, 13.9, 10);
  // scattered old orders before the switching starts
  const old = [
    ['#3088', -200, 820, -8],
    ['#3091', 210, 900, 6],
    ['#3079', -160, 1150, 4],
    ['#3094', 190, 1240, -5],
  ] as const;
  const oldGone = ramp(t, 10.0, 10.2);
  return (
    <>
      <DarkBg />
      <Cam a={B[2]} b={B[3]} z={0.08} rot={1}>
        {oldGone < 1 &&
          old.map(([id, dx, y, r], i) => (
            <Abs key={id} x={540 + dx} y={y} style={{transform: `scale(${pop(t, 8.62 + i * 0.16, 11)}) rotate(${r}deg)`, opacity: 1 - oldGone}}>
              <div style={{background: K.navyCard, border: `2px solid ${K.navyLine}`, borderRadius: 24, padding: '22px 30px', fontFamily: F.ui, boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>
                <div style={{fontWeight: 800, fontSize: 40, color: '#fff'}}>{id}</div>
                <div style={{fontWeight: 600, fontSize: 26, color: '#FFB27A'}}>ancienne · pas confirmée</div>
              </div>
            </Abs>
          ))}
        {/* Converty */}
        <SwitchCard a={10.1} b={10.96}>
          <Win w={960} h={640} dark title={<><span style={{background: '#fff', borderRadius: 12, padding: '6px 12px', display: 'flex'}}><Brand name="converty" h={52} /></span> Commandes</>}>
            <OrderRows dark rows={[['C-1021', 'Sami Ben Ali', 'En attente'], ['C-1018', 'Ines Gharbi', 'En attente'], ['C-1014', 'Rim Hamdi', 'En attente'], ['C-1009', 'Anis Belhaj', 'En attente']]} />
          </Win>
        </SwitchCard>
        {/* Shopify */}
        <SwitchCard a={10.96} b={11.7}>
          <Win w={960} h={640} dark title={<><span style={{background: '#fff', borderRadius: 12, padding: '4px 12px', display: 'flex'}}><Brand name="shopify" h={50} /></span> Orders</>}>
            <OrderRows dark rows={[['#1187', 'Mohamed T.', 'Unfulfilled'], ['#1185', 'Nour B.', 'Unfulfilled'], ['#1181', 'Amal F.', 'Unfulfilled'], ['#1176', 'Karim J.', 'Unfulfilled']]} />
          </Win>
        </SwitchCard>
        {/* any other platform */}
        <SwitchCard a={11.7} b={13.06}>
          <Win w={960} h={640} dark title="Autre plateforme ?">
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, height: 560}}>
              {[
                <Brand key="w" name="woocommerce" h={46} />,
                <IcStore key="s" s={130} c="#fff" />,
                <div key="m" style={{fontFamily: F.ui, fontWeight: 800, fontSize: 110, color: K.orange, lineHeight: 1}}>+?</div>,
              ].map((el, i) => (
                <div key={i} style={{width: 250, height: 250, borderRadius: 40, background: i === 0 ? '#fff' : '#182850', border: `2px solid ${K.navyLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(t, 11.78 + i * 0.2, 11)})`}}>
                  {el}
                </div>
              ))}
            </div>
          </Win>
        </SwitchCard>
        {/* notebook: who did I call? */}
        <SwitchCard a={13.06} b={99}>
          <div style={{transform: `translateX(${sh}px) rotate(-2deg)`}}>
            <div style={{width: 900, height: 700, borderRadius: 26, background: '#FBF7EE', boxShadow: '0 40px 90px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden', backgroundImage: 'repeating-linear-gradient(transparent 0 88px, #CFE0F0 88px 91px)'}}>
              <div style={{position: 'absolute', left: 110, top: 0, bottom: 0, width: 3, background: '#F1A9A0'}} />
              {[
                ['Sami — 98…', '✓'],
                ['Ines — 22…', '?'],
                ['Mohamed', '??'],
                ['Rim — rappeler', '?'],
                ['#3091 adresse', '…'],
              ].map(([n, m], i) => {
                const p = ramp(t, 13.1 + i * 0.12, 13.3 + i * 0.12);
                return (
                  <div key={i} style={{position: 'absolute', left: 140, top: 30 + i * 91 + 20, fontFamily: "'Plus Jakarta Sans'", fontStyle: 'italic', fontWeight: 700, fontSize: 44, color: '#22305A', clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, display: 'flex', gap: 30, whiteSpace: 'nowrap'}}>
                    {n} <span style={{color: K.red}}>{m}</span>
                  </div>
                );
              })}
              {/* scribbles over the list */}
              <svg width={900} height={700} style={{position: 'absolute', inset: 0}}>
                <path d="M150 210 C 300 170, 420 260, 560 200 S 760 250, 820 190" stroke="#22305A" strokeWidth={6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${ramp(t, 13.5, 13.75)} 1`} />
                <path d="M150 300 C 280 350, 470 260, 600 320 S 760 280, 800 330" stroke="#22305A" strokeWidth={6} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${ramp(t, 13.65, 13.9)} 1`} />
              </svg>
            </div>
            {err > 0 && (
              <div style={{position: 'absolute', right: -30, top: -60, transform: `scale(${err})`, display: 'flex', alignItems: 'center', gap: 14, background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 40, padding: '16px 28px', borderRadius: 24, boxShadow: '0 18px 40px rgba(229,72,77,0.45)'}}>
                <IcAlert s={48} c="#fff" /> Chkoun kalamt?
              </div>
            )}
          </div>
        </SwitchCard>
      </Cam>
      <Cap
        dark
        out={B[3] + 0.04}
        toks={[
          {w: 'Converty', at: 10.12, k: true},
          {w: '+', at: 10.75},
          {w: 'Shopify', at: 10.98, k: true},
          {w: 'wla', at: 11.26},
          '\n',
          {w: 'ay', at: 11.72},
          {w: 'platforme', at: 11.94},
          {w: 'okhra', at: 12.38},
          {w: '+', at: 12.95},
          {w: 'Notes', at: 13.1, k: true},
        ]}
      />
    </>
  );
};

/* ================= 4 · Rehook 14.35–17.5 (light): put the phone down, push papers, close tabs ================= */
const S4: React.FC = () => {
  const t = useT();
  const down = ramp(t, 14.72, 15.2, 'inout');
  const push = ramp(t, 15.45, 15.85, 'inout');
  const closeAt = (i: number) => 16.14 + i * 0.12;
  const calm = pop(t, 17.0, 13, 150);
  const intro = ramp(t, B[3] - 0.08, B[3] + 0.15);
  return (
    <>
      <LightBg />
      <Cam a={B[3]} b={B[4]} z={0.05} rot={-0.8} dy={0}>
        {/* browser with many tabs, closing one by one */}
        <Abs x={540} y={760} style={{opacity: intro}}>
          <Win w={940} h={300} title={null}>
            <div style={{position: 'absolute', top: 14, left: 150, right: 20, display: 'flex', gap: 6}}>
              {Array.from({length: 9}).map((_, i) => {
                const c = ramp(t, closeAt(8 - i), closeAt(8 - i) + 0.1);
                if (i === 0) return <div key={i} style={{flex: 1.8, height: 46, borderRadius: 10, background: 'rgba(255,94,0,0.14)', border: `3px solid ${K.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 22, color: K.orange}}>PayCoin E-com</div>;
                return (
                  <div key={i} style={{flex: 1 - c, minWidth: 0, opacity: 1 - c, height: 46, borderRadius: 10, background: '#F1ECE4', border: '2px solid #E5DED3', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 6, overflow: 'hidden', fontFamily: F.ui, fontWeight: 800, fontSize: 20, color: K.mute}}>
                    ✕
                  </div>
                );
              })}
            </div>
            <div style={{position: 'absolute', top: 100, left: 40, right: 40, display: 'flex', flexDirection: 'column', gap: 18}}>
              {[0.9, 0.7, 0.5].map((w, i) => (
                <div key={i} style={{height: 30, width: `${w * 100}%`, borderRadius: 15, background: '#F1ECE4'}} />
              ))}
            </div>
          </Win>
        </Abs>
        {/* papers pushed aside */}
        {[
          [-1, 280, 1180, -10, '#FFD970', '#3088 ??'],
          [1, 820, 1220, 8, '#FFC98A', 'rappeler'],
          [-1, 300, 1460, 5, '#FFE69A', 'Ines ?'],
        ].map(([dir, x, y, r, c, txt], i) => (
          <Abs key={i} x={(x as number) + (dir as number) * push * 700} y={y as number} style={{transform: `rotate(${(r as number) + (dir as number) * push * 25}deg)`, opacity: intro * (1 - push * 0.4)}}>
            <div style={{width: 250, height: 210, background: c as string, boxShadow: '0 18px 36px rgba(11,20,48,0.18)', padding: '30px 22px', fontFamily: "'Plus Jakarta Sans'", fontStyle: 'italic', fontWeight: 800, fontSize: 34, color: '#3A2A10'}}>{txt}</div>
          </Abs>
        ))}
        {/* phone goes down, ringing stops */}
        <Abs x={540} y={1330 + down * 760} style={{transform: `rotate(${-4 + down * 18}deg) scale(${1 - down * 0.15})`, opacity: intro}}>
          <div style={{position: 'relative'}}>
            <div style={{position: 'absolute', left: '50%', top: '40%', width: 0, height: 0}}>
              <Rings t0={14.2} t1={14.75} r={560} />
            </div>
            <Phone w={330}>
              <CallScreen t0={14.2} name="Client" num="+216 ** *** ***" />
            </Phone>
          </div>
        </Abs>
        {/* calm: one place */}
        {calm > 0 && (
          <Abs x={540} y={1300} style={{transform: `scale(${calm})`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, background: '#fff', borderRadius: 40, padding: '26px 40px', boxShadow: '0 30px 70px rgba(11,20,48,0.16)', fontFamily: F.ui}}>
              <PayLogo size={86} />
              <div style={{fontWeight: 800, fontSize: 50, color: K.ink, whiteSpace: 'nowrap'}}>
                PayCoin <span style={{color: K.orange}}>E-com</span>
              </div>
            </div>
          </Abs>
        )}
      </Cam>
      <Cap
        out={B[4] + 0.04}
        toks={[
          {w: 'Ma3ach', at: 14.98},
          {w: 'tkalem', at: 16.14, k: true},
          {w: 'wahdek', at: 17.06, k: true},
        ]}
      />
    </>
  );
};

/* ================= 5 · Body 2 17.5–22.98 (dark): real app — one list with statuses + duplicate flag ================= */
const AW = 920, AC = 1400, ASC = AW / 1080, ATOP = 400;
const PILLS: [number, number, number][] = [
  [940, 455, 0],
  [936, 810, 1],
  [950, 1165, 2],
  [940, 1520, 3],
];
const S5: React.FC = () => {
  const t = useT();
  const phase = t < 19.2 ? 0 : t < 20.22 ? 1 : 2;
  const cardIn = pop(t, B[4] + 0.02, 15, 140);
  const sw = phase === 1 ? ramp(t, 19.2, 19.4) : phase === 2 ? ramp(t, 20.22, 20.42) : 1;
  const dupIn = ramp(t, 20.3, 20.62);
  const badge = pop(t, 20.8, 9);
  const toast = pop(t, 21.78, 14, 150);
  return (
    <>
      <DarkBg />
      <Cam a={B[4]} b={B[5]} z={0.05} rot={0.6} origin="50% 40%">
        <div style={{position: 'absolute', left: (1080 - AW) / 2, top: ATOP, opacity: Math.min(1, cardIn * 1.4), transform: `translateY(${(1 - cardIn) * 120}px) scale(${0.94 + 0.06 * cardIn})`}}>
          <div style={{background: K.navyCard, border: `2px solid ${K.navyLine}`, borderRadius: 44, padding: 14, boxShadow: '0 50px 110px rgba(0,0,0,0.55), 0 0 90px rgba(255,94,0,0.12)'}}>
            <div style={{height: 52, display: 'flex', alignItems: 'center', gap: 18, padding: '0 14px'}}>
              <Dots dark />
              <div style={{fontFamily: F.ui, fontWeight: 700, fontSize: 26, color: '#C9D2E6', display: 'flex', alignItems: 'center', gap: 10}}>
                <PayLogo size={34} /> PayCoin E-com · Orders
              </div>
            </div>
            <div style={{opacity: sw, transform: `translateY(${(1 - sw) * 24}px)`}}>
              {phase === 0 && (
                <AppShot src="" w={AW - 28} crop={AC}>
                  <Sequence from={Math.round((B[4] - 0.2) * FPS)} layout="none">
                    <OffthreadVideo src={staticFile('app/list.mp4')} muted />
                  </Sequence>
                </AppShot>
              )}
              {phase === 1 && (
                <AppShot src="" w={AW - 28} crop={AC}>
                  <Img src={staticFile('app/list.png')} />
                  {PILLS.map(([x, y, i]) => {
                    const s = pop(t, 19.48 + i * 0.13, 10);
                    return <div key={i} style={{position: 'absolute', left: x - 125, top: y - 38, width: 250, height: 76, borderRadius: 40, border: `6px solid ${K.orange}`, transform: `scale(${s})`, boxShadow: '0 0 26px rgba(255,94,0,0.45)'}} />;
                  })}
                </AppShot>
              )}
              {phase === 2 && (
                <AppShot src="" w={AW - 28} crop={AC}>
                  <Img src={staticFile('app/pending.png')} />
                  <div style={{position: 'absolute', left: 8, top: 383, width: 1064, height: 342, background: '#F6F7FC', borderRadius: 30, opacity: dupIn}} />
                  <Img src={staticFile('app/card_dup.png')} style={{position: 'absolute', left: 8, top: 383, opacity: dupIn, transform: `translateX(${(1 - dupIn) * 300}px)`}} />
                  {[383, 740].map((y) => (
                    <React.Fragment key={y}>
                      <div style={{position: 'absolute', left: 10, top: y + 2, width: 1060, height: 336, borderRadius: 30, border: `6px solid ${K.red}`, opacity: Math.min(1, badge) * (0.75 + 0.25 * Math.sin((t - 20.8) * 9)), boxShadow: '0 0 30px rgba(229,72,77,0.35)'}} />
                      <div style={{position: 'absolute', left: 330, top: y + 24, transform: `scale(${badge})`, transformOrigin: '0 50%', background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 30, padding: '6px 18px', borderRadius: 10}}>⧉ Double</div>
                    </React.Fragment>
                  ))}
                </AppShot>
              )}
            </div>
          </div>
        </div>
      </Cam>
      {toast > 0 && (
        <Abs x={540} y={lerp(300, 470, toast)} style={{opacity: Math.min(1, toast * 1.5)}}>
          <div style={{width: 940, background: '#fff', borderRadius: 34, boxShadow: '0 30px 70px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', gap: 22, padding: '24px 28px', fontFamily: F.ui, borderLeft: `10px solid ${K.red}`}}>
            <IcAlert s={64} />
            <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
              <div style={{fontWeight: 800, fontSize: 36, color: K.ink}}>Commande double détectée</div>
              <div style={{fontWeight: 600, fontSize: 27, color: K.mute}}>#3112 = #3102 · Ines Gharbi</div>
            </div>
            <div style={{marginLeft: 'auto'}}>
              <PayLogo size={62} />
            </div>
          </div>
        </Abs>
      )}
      <Cap
        dark
        y={170}
        size={60}
        out={B[5] + 0.04}
        toks={[
          {w: 'Liste', at: 18.56, k: true},
          {w: 'wahda', at: 19.06, k: true},
          {w: 'bel', at: 19.3},
          {w: 'statut', at: 19.48},
          '\n',
          {w: 'Double', at: 20.26, k: true},
          {w: 'kamandet', at: 20.8},
          {w: 'lkdom', at: 21.36},
        ]}
      />
    </>
  );
};

/* ================= 6 · Payoff 22.98–26.26 (light): coffee, neat list left, Meta Ads clean right ================= */
const Coffee: React.FC = () => {
  const t = useT();
  return (
    <div style={{position: 'relative', width: 260, height: 260}}>
      {[0, 1, 2].map((i) => {
        const ph = ((t * 0.7 + i / 3) % 1);
        return (
          <svg key={i} width={60} height={120} style={{position: 'absolute', left: 60 + i * 50, top: -30 - ph * 40, opacity: Math.sin(ph * Math.PI) * 0.7}}>
            <path d="M30 115 C 5 90, 55 70, 30 45 S 40 10, 30 0" stroke={K.mute} strokeWidth={6} fill="none" strokeLinecap="round" />
          </svg>
        );
      })}
      <svg width={260} height={200} style={{position: 'absolute', top: 80}}>
        <path d="M188 70 h18 a34 34 0 0 1 0 68 h-22" stroke={K.ink} strokeWidth={14} fill="none" />
        <path d="M30 40 h168 v70 a72 72 0 0 1 -72 72 h-24 a72 72 0 0 1 -72 -72 Z" fill={K.ink} />
        <rect x={30} y={40} width={168} height={16} fill={K.orange} />
      </svg>
    </div>
  );
};

const S6: React.FC = () => {
  const t = useT();
  const L = pop(t, B[5] + 0.1, 14, 150);
  const R = pop(t, B[5] + 0.3, 14, 150);
  const lw = 640, lsc = lw / 1080, mw = 400;
  const confirm = (at: number) => pop(t, at, 10, 220);
  const growth = ramp(t, 24.0, 25.6, 'inout');
  return (
    <>
      <LightBg />
      <Cam a={B[5]} b={B[6]} z={-0.04} rot={0.6} dy={10}>
        <Abs x={540} y={520} style={{transform: `scale(${pop(t, B[5] + 0.05, 12)})`}}>
          <Coffee />
        </Abs>
        {/* left: the single neat CRM list (real app) */}
        <div style={{position: 'absolute', left: 30, top: 760, opacity: L, transform: `translateX(${(1 - L) * -80}px) rotate(-1.5deg)`}}>
          <Card w={lw} h={1330 * lsc} r={30}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${lsc})`, transformOrigin: '0 0'}}>
              <Img src={staticFile('app/list.png')} />
              {/* pending -> confirmed: PayCoin confirms for you */}
              {[1165].map((y, i) => {
                const c = confirm(24.92 + i * 0.3);
                return c > 0 ? (
                  <div key={y} style={{position: 'absolute', left: 840, top: y - 30, width: 230, height: 60, borderRadius: 14, background: '#E4F6EA', border: '2px solid #9ED9B1', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontFamily: F.ui, fontWeight: 700, fontSize: 30, color: '#1E7C43', transform: `scale(${c})`}}>
                    ● Confirmed
                  </div>
                ) : null;
              })}
            </div>
          </Card>
        </div>
        {/* right: Meta Ads, opened and clean */}
        <div style={{position: 'absolute', right: 24, top: 860, opacity: R, transform: `translateX(${(1 - R) * 80}px) rotate(1.5deg)`}}>
          <Card w={mw} h={640} r={30}>
            <div style={{padding: 26, fontFamily: F.ui}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <Brand name="meta_color" h={40} />
                <div style={{fontWeight: 800, fontSize: 32, color: K.ink}}>Ads Manager</div>
              </div>
              <svg width={348} height={200} style={{marginTop: 22}} viewBox="0 0 420 220">
                <path d="M0 200 H420" stroke="#EFE9DF" strokeWidth={3} />
                <path d="M10 180 C 90 170, 140 150, 200 120 S 330 50, 410 30" stroke={K.orange} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${0.25 + 0.75 * growth} 1`} />
              </svg>
              {['Ramadhan', 'Retargeting', 'Collection'].map((c, i) => (
                <div key={c} style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 14, background: '#FAF7F2'}}>
                  <div style={{width: 16, height: 16, borderRadius: 8, background: '#28C840'}} />
                  <div style={{fontWeight: 700, fontSize: 26, color: K.text}}>{c}</div>
                  <div style={{marginLeft: 'auto', fontWeight: 800, fontSize: 24, color: '#1E7C43', opacity: ramp(t, 24.2 + i * 0.2, 24.4 + i * 0.2)}}>Active</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        {/* PayCoin E-com in the middle */}
        <Abs x={540} y={1640} style={{transform: `scale(${pop(t, 23.94, 11)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, background: K.ink, borderRadius: 40, padding: '20px 34px', boxShadow: '0 24px 50px rgba(11,20,48,0.3)', fontFamily: F.ui}}>
            <PayLogo size={70} />
            <div style={{fontWeight: 800, fontSize: 40, color: '#fff', whiteSpace: 'nowrap'}}>
              Confirmation <span style={{color: K.orange}}>PayCoin</span>
            </div>
          </div>
        </Abs>
      </Cam>
      <Cap
        out={B[6] + 0.04}
        size={78}
        toks={[
          {w: 'paycoin', at: 23.94, k: true},
          {w: 'E-com', at: 24.28},
        ]}
      />
    </>
  );
};

/* ================= 7 · CTA 26.26–end (dark): thumb taps save, follow @paycoin ================= */
const IcSave: React.FC<{s: number; fill: number}> = ({s, fill}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M6 3h12v18l-6-4.5L6 21z" fill={fill > 0 ? K.orange : 'none'} fillOpacity={fill} stroke={fill > 0.5 ? K.orange : '#fff'} strokeWidth={2} strokeLinejoin="round" />
  </svg>
);
const IcHeart: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M12 20s-7-4.4-9-9a4.6 4.6 0 0 1 9-2 4.6 4.6 0 0 1 9 2c-2 4.6-9 9-9 9z" stroke="#fff" strokeWidth={2} fill="none" strokeLinejoin="round" />
  </svg>
);
const IcChat: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M20 12a8 8 0 1 1-3.2-6.4A8 8 0 0 1 20 12z M20 12l1.5 6.5L16 17" stroke="#fff" strokeWidth={2} fill="none" strokeLinejoin="round" />
  </svg>
);
const IcShare: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M21 3L3 10.5l7 2.5 2.5 7z M10 13l11-10" stroke="#fff" strokeWidth={2} fill="none" strokeLinejoin="round" />
  </svg>
);

const S7: React.FC = () => {
  const t = useT();
  const W = 780;
  const appIn = pop(t, B[6] - 0.17, 15, 140);
  // hand path: enters from bottom right, taps save at 26.6, then follow at 27.8
  const hx = t < 27.3 ? lerp(1100, 958, ramp(t, 26.3, 26.55)) : lerp(958, 330, ramp(t, 27.35, 27.7, 'inout'));
  const hy = (t < 27.3 ? lerp(1900, 1355, ramp(t, 26.3, 26.55)) : lerp(1355, 1580, ramp(t, 27.35, 27.7, 'inout'))) + ramp(t, 28.0, 28.4, 'in') * 500;
  const tap1 = ramp(t, 26.56, 26.62) * (1 - ramp(t, 26.66, 26.76));
  const tap2 = ramp(t, 27.76, 27.82) * (1 - ramp(t, 27.86, 27.96));
  const saved = ramp(t, 26.6, 26.75);
  const follow = pop(t, 27.34, 12);
  const followed = t > 27.82;
  return (
    <>
      <DarkBg />
      <Cam a={B[6]} b={B[7]} z={0.07} rot={0} dy={0} origin="40% 50%">
        {/* camera locks on the clean Orders list */}
        <div style={{position: 'absolute', left: 60, top: 400, opacity: appIn, transform: `translateY(${(1 - appIn) * 100}px)`}}>
          <div style={{background: K.navyCard, border: `2px solid ${K.navyLine}`, borderRadius: 40, padding: 12, boxShadow: '0 50px 110px rgba(0,0,0,0.55), 0 0 90px rgba(255,94,0,0.12)'}}>
            <AppShot src="app/list.png" w={W} crop={1250} />
          </div>
        </div>
        {/* reel action column */}
        <div style={{position: 'absolute', left: 900, top: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 56, opacity: ramp(t, 26.3, 26.5)}}>
          {[<IcHeart key="h" s={84} />, <IcChat key="c" s={84} />, <IcShare key="s" s={84} />].map((el, i) => (
            <div key={i} style={{width: 120, height: 120, borderRadius: 60, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {el}
            </div>
          ))}
          <div style={{position: 'relative', width: 120, height: 120, borderRadius: 60, background: saved > 0 ? `rgba(255,94,0,${0.2 * saved})` : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.25 * Math.sin(saved * Math.PI)})`, boxShadow: saved > 0 ? `0 0 ${50 * saved}px rgba(255,94,0,0.6)` : undefined}}>
            <IcSave s={84} fill={saved} />
            <div style={{position: 'absolute', left: '50%', top: '50%', width: 0, height: 0}}>
              <Rings t0={26.62} t1={27.0} r={170} />
            </div>
          </div>
        </div>
        {saved > 0 && (
          <Abs x={540} y={1140} style={{transform: `scale(${pop(t, 26.7, 11)})`}}>
            <div style={{background: '#fff', borderRadius: 30, padding: '18px 32px', fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: K.ink, display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 24px 50px rgba(0,0,0,0.45)'}}>
              <IcSave s={44} fill={1} /> Video saved
            </div>
          </Abs>
        )}
        {/* follow @paycoin */}
        {follow > 0 && (
          <Abs x={540} y={1580} style={{transform: `scale(${follow * (1 - 0.06 * tap2)})`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, background: followed ? '#fff' : K.orange, borderRadius: 50, padding: '22px 44px 22px 24px', boxShadow: followed ? '0 24px 60px rgba(0,0,0,0.4)' : '0 24px 60px rgba(255,94,0,0.45)', fontFamily: F.ui}}>
              <PayLogo size={84} />
              <div style={{fontWeight: 800, fontSize: 50, color: followed ? K.ink : '#fff', whiteSpace: 'nowrap'}}>{followed ? 'Following ✓' : 'Follow'}</div>
              <div style={{fontWeight: 700, fontSize: 40, color: followed ? K.orange : '#FFE2CF'}}>@paycoin</div>
            </div>
          </Abs>
        )}
      </Cam>
      {t > 26.3 && t < 28.6 && (
        <div style={{position: 'absolute', left: hx - 30, top: hy - 6}}>
          <Hand s={120} press={Math.max(tap1, tap2)} />
        </div>
      )}
      <Cap
        dark
        out={99}
        toks={[
          {w: 'Save', at: 26.5, k: true},
          {w: '+', at: 27.0},
          {w: 'Follow', at: 27.34},
          {w: '@paycoin', at: 27.6, k: true},
        ]}
      />
    </>
  );
};

/* ================= audio ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  // 1 hook: phone ringing + notification pings
  ['ring_office', 0.0, 0.5, 1.0],
  ['msg_alert', 0.4, 0.4],
  ['pop_alert', 0.75, 0.35],
  ['ring_marimba', 1.06, 0.3, 0.95],
  ['msg_alert', 1.3, 0.35],
  ['pop_alert', 1.9, 0.35],
  ['ring_office', 2.1, 0.4, 0.8],
  ['pop_alert', 2.4, 0.3],
  ['plastic_click', 2.72, 0.35],
  ['plastic_click', 3.0, 0.3],
  ['plastic_click', 3.28, 0.3],
  ['plastic_click', 3.72, 0.3],
  ['woosh_quick', 4.4, 0.3],
  // 2 intensifier: ticking clock + call beep
  ['tick_clock', 4.6, 0.32, 3.9],
  ...Array.from({length: 6}).map((_, i) => ['snap_tap', 4.75 + i * 0.13, 0.18] as Cue),
  ['tone_quick', 5.75, 0.3],
  ['tone_quick', 7.0, 0.42],
  ['tone_quick', 7.3, 0.42],
  ['ring_marimba', 7.05, 0.18, 1.4],
  ['bubble_pop', 7.72, 0.3],
  ['woosh_quick', 8.6, 0.32],
  // 3 body: rapid switching + error buzz
  ['bubble_pop', 9.0, 0.22],
  ['bubble_pop', 9.28, 0.22],
  ['woosh_quick', 10.08, 0.28],
  ['snap_tap', 10.12, 0.45],
  ['woosh_quick', 10.94, 0.28],
  ['snap_tap', 10.98, 0.45],
  ['woosh_quick', 11.68, 0.28],
  ['snap_tap', 11.72, 0.45],
  ['woosh_quick', 13.02, 0.28],
  ...Array.from({length: 5}).map((_, i) => ['type_soft', 13.12 + i * 0.12, 0.3] as Cue),
  ['buzz_wrong', 13.42, 0.3, 0.8],
  // 4 rehook: whoosh + calm beat drop (music)
  ['woosh_air_deep', 14.25, 0.45, 1.2],
  ['woosh_wind', 14.75, 0.25, 0.9],
  ['blow_air', 15.45, 0.35, 1.0],
  ...Array.from({length: 8}).map((_, i) => ['plastic_click', 16.14 + i * 0.12, 0.22] as Cue),
  ['long_pop', 17.0, 0.35],
  // 5 body 2: UI clicks
  ['woosh_quick', 17.42, 0.3],
  ['plastic_click', 17.6, 0.4],
  ['check_box', 19.48, 0.35],
  ['bubble_pop', 19.61, 0.25],
  ['bubble_pop', 19.74, 0.25],
  ['bubble_pop', 19.87, 0.25],
  ['plastic_click', 20.26, 0.4],
  ['pop_alert', 20.8, 0.45],
  ['msg_alert', 21.78, 0.5],
  // 6 payoff: clean chime
  ['woosh_quick', 22.92, 0.3],
  ['chime_crystal', 23.94, 0.4],
  ['check_box', 24.92, 0.4],
  // 7 CTA: pop
  ['woosh_air_deep', 26.18, 0.35, 1.0],
  ['plastic_click', 26.58, 0.4],
  ['long_pop', 26.62, 0.5],
  ['plastic_click', 27.78, 0.4],
  ['bubble_pop', 27.82, 0.5],
  ['pop_alert', 28.1, 0.3],
];

const SFX_GAIN = 0.6;
const Sfx: React.FC = () => (
  <>
    {CUES.map(([n, at, v, dur], i) => (
      <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={dur ? Math.round(dur * FPS) : undefined} layout="none">
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v * SFX_GAIN} />
      </Sequence>
    ))}
  </>
);

/* ================= main ================= */
const SCENES = [S1, S2, S3, S4, S5, S6, S7];
const DARK = [true, false, true, false, true, false, true];

export const Video: React.FC = () => {
  const t = useT();
  const i = Math.max(0, B.findIndex((b) => b > t) - 1);
  const Cur = SCENES[Math.min(i, 6)];
  const nextIdx = i + 1;
  const nextStart = B[nextIdx];
  // 5-frame cross-dissolve: next scene fades in over the current one (ref vocab 1)
  const showNext = nextIdx < 7 && t > nextStart - XF;
  const Next = showNext ? SCENES[nextIdx] : null;
  const xf = showNext ? ramp(t, nextStart - XF, nextStart, 'inout') : 0;
  const dark = DARK[Math.min(i, 6)];
  return (
    <AbsoluteFill style={{background: K.navy, fontFamily: F.ui}}>
      <AbsoluteFill>
        <Cur />
      </AbsoluteFill>
      {Next && (
        <AbsoluteFill style={{opacity: xf}}>
          <Next />
        </AbsoluteFill>
      )}
      <div style={{position: 'absolute', bottom: 70, width: 1080, textAlign: 'center', fontFamily: F.ui, fontWeight: 600, fontSize: 28, color: dark ? 'rgba(255,255,255,0.35)' : '#B9B1A4', letterSpacing: 1}}>app.paycoin.uno</div>
      <Audio src={staticFile('voice.wav')} />
      <Audio
        src={staticFile('music.wav')}
        volume={(f) => interpolate(f / FPS, [0, 0.5, 13.9, 14.3, 14.45, 14.7, 19, 26, 26.4, 28.9, 29.6], [0.2, 0.24, 0.24, 0.06, 0.06, 0.3, 0.27, 0.27, 0.32, 0.32, 0], clamp)}
      />
      <Sfx />
    </AbsoluteFill>
  );
};
