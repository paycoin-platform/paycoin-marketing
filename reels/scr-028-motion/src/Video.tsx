import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {Abs, Brand, Coin, PayLogo} from './kit';
import {DURATION, F, FPS, clamp, lerp, mix, ramp, spr, useT} from './theme';
import {toNew, toOld} from './timemap';

/*
 * SCR-028 · "Colis wa9fin" — two analysed styles mixed, in PayCoin colours (dark navy + orange neon):
 *  A. references/motion/success-action-pin-685462005826411843 : kinetic italic text with neon glow,
 *     cursor + marker write-on, letter scramble, slat wipe, card pull-back into a light screen,
 *     calendar countdown, zoom-through, end word stack.
 *  B. references/motion/business-cards-carousel-pin-1108448527028335140 : neon glass cards with a
 *     gradient header + round badge, stat bars cascade, cursor click on ◁|▷ -> 3D swipe with peeking
 *     side cards, spotlight that takes the colour of the card.
 * Silences of the voice are cut (timemap.ts); every time below is in ORIGINAL voice time.
 */

const B = [0, 5.81, 8.65, 13.57, 17.0, 22.34, 26.2, DURATION];
const BLACK = '#04060D';
const NAVY = '#0E1B36';
const OR = '#FF5E00';
const OR2 = '#FF8A3D';
const GOLD = '#F2B33D';
const RED = '#E5484D';
const GREEN = '#2DB84B';
const WHITE = '#F4F1EA';

const pin = (t: number, at: number, d = 0.14) => ramp(t, at, at + d);
const shake = (t: number, a: number, b: number, amp = 8) => (t > a && t < b ? Math.sin(t * 80) * amp * (1 - ramp(t, a, b)) : 0);
const neon = (c: string, s = 1) => `0 0 ${8 * s}px ${c}, 0 0 ${22 * s}px ${c}, 0 0 ${46 * s}px ${c}88`;

/* ================= caption (ref A typography: heavy italic, neon keyword) ================= */
type W = [string, number, ('k' | 'r' | 's')?];
type Phrase = {at: number; end: number; w: W[]};
const PHRASES: Phrase[] = [
  {at: 1.62, end: 3.9, w: [['20 colis', 1.62, 's'], ['wa9fin', 2.44, 'r'], ['fel société', 2.8], ['de livraison,', 3.32]]},
  {at: 3.9, end: 5.81, w: [['w khallest', 3.9], ['3al', 4.82], ['pub', 4.92, 'k'], ['mte3hom.', 5.26]]},
  {at: 5.93, end: 7.95, w: [['Chouf:', 5.93], ['manghir', 6.18], ['suivi,', 6.92, 'k']]},
  {at: 7.3, end: 8.65, w: [['yarj3ou', 7.3], ['RETOUR.', 7.98, 'r']]},
  {at: 8.79, end: 9.47, w: [['El 7all', 8.79], ['bsit.', 9.06, 'k']]},
  {at: 9.48, end: 11.37, w: [['Switch', 9.48, 's'], ['fi', 10.16], ['PayCoin E-com', 10.3, 'k']]},
  {at: 11.38, end: 13.57, w: [['twarrilek', 11.38], ['ken', 11.82], ['el colis', 12.14], ['mtakhrin.', 12.72, 'r']]},
  {at: 13.68, end: 14.49, w: [['Ama mouch', 13.68], ['hedha bark.', 14.02]]},
  {at: 14.5, end: 17.0, w: [['Kifech', 14.5], ['tab3ahom', 15.2], ['bel statut', 15.68, 'k'], ['wel wa9t.', 16.42, 'k']]},
  {at: 17.06, end: 18.89, w: [['Kol colis', 17.06], ['mratba', 17.82], ['bel priorité,', 18.24, 's']]},
  {at: 18.9, end: 20.53, w: [['b notes', 18.9, 'k'], ['w 9addech', 19.76], ['3andha', 20.24]]},
  {at: 20.54, end: 22.34, w: [['testanna', 20.54, 'k'], ['men awel', 21.08], ['statut.', 21.66]]},
  {at: 22.49, end: 24.49, w: [['Règles', 22.49, 's'], ['7adhrin:', 23.04, 'k'], ['el mrigla', 23.58]]},
  {at: 24.5, end: 26.2, w: [['tokhrej', 24.5], ['wa7dha', 24.9], ['lel archive', 25.3, 'k'], ['bel trace.', 25.76]]},
];

/** letters appear in a random order (ref A "action", 9 frames) */
const Scramble: React.FC<{text: string; at: number; dur?: number}> = ({text, at, dur = 0.3}) => {
  const t = useT();
  const n = text.length;
  return (
    <>
      {text.split('').map((ch, i) => {
        const order = ((i * 7 + 3) % n) / n;
        const p = ramp(t, at + order * dur * 0.7, at + order * dur * 0.7 + dur * 0.3);
        return (
          <span key={i} style={{opacity: p, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined}}>
            {ch}
          </span>
        );
      })}
    </>
  );
};

const Caption: React.FC = () => {
  const t = useT();
  const ph = PHRASES.find((p) => t >= p.at && t < p.end);
  if (!ph) return null;
  return (
    <div style={{position: 'absolute', left: 60, width: 960, top: 215, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', rowGap: 6, fontFamily: F.ui, fontStyle: 'italic'}}>
      {ph.w.map(([w, at, kind], i) => {
        if (t < at) return null;
        const p = ramp(t, at, at + 0.13);
        const base: React.CSSProperties = {fontSize: 66, fontWeight: 800, letterSpacing: -1.5, margin: '0 12px', whiteSpace: 'nowrap', display: 'inline-block', transform: `translateY(${(1 - p) * 10}px)`};
        if (kind) {
          const c = kind === 'r' ? RED : OR;
          return (
            <span key={i} style={{...base, fontSize: 76, color: kind === 'r' ? '#FFD9DA' : '#FFE2CC', textShadow: neon(c, 1)}}>
              {kind === 's' ? <Scramble text={w} at={at} /> : <span style={{opacity: p, filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined}}>{w}</span>}
            </span>
          );
        }
        return (
          <span key={i} style={{...base, color: WHITE, opacity: p, filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined, textShadow: '0 0 14px rgba(255,255,255,0.25)'}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

const Label: React.FC<{at: number; children: React.ReactNode; y?: number}> = ({at, children, y = 440}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 27, letterSpacing: 5, color: '#8C97B8', opacity: pin(t, at, 0.25)}}>
      {children}
    </div>
  );
};

/* ================= ref B pieces ================= */
const NeonCard: React.FC<{w: number; h: number; c: string; small: string; big: string; badge: React.ReactNode; bigAt?: number; children?: React.ReactNode; glow?: number}> = ({w, h, c, small, big, badge, bigAt, children, glow = 1}) => {
  return (
    <div style={{width: w, height: h, borderRadius: 40, position: 'relative', background: `linear-gradient(180deg, ${NAVY} 0%, #070C1C 100%)`, border: '2px solid rgba(255,255,255,0.32)', boxShadow: `0 0 ${40 * glow}px ${c}66, 0 0 ${110 * glow}px ${c}33, inset 0 0 60px ${c}1F`, overflow: 'hidden', fontFamily: F.ui}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 210, background: `linear-gradient(180deg, ${c} 0%, ${c}AA 45%, ${c}00 100%)`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', color: '#fff'}}>
        <div style={{fontWeight: 800, fontSize: 28, letterSpacing: 6, opacity: 0.9}}>{small}</div>
        <div style={{fontWeight: 800, fontSize: 92, letterSpacing: -2, fontStyle: 'italic', lineHeight: 1.05, textShadow: '0 0 18px rgba(255,255,255,0.55)'}}>
          {bigAt === undefined ? big : <Scramble text={big} at={bigAt} dur={0.4} />}
        </div>
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 196, height: 3, background: 'rgba(255,255,255,0.55)'}} />
      <div style={{position: 'absolute', left: w / 2 - 54, top: 144, width: 108, height: 108, borderRadius: 60, background: '#0A1128', border: '4px solid rgba(255,255,255,0.8)', boxShadow: `0 0 24px ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{badge}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 270, bottom: 0}}>{children}</div>
    </div>
  );
};

const StatBar: React.FC<{label: string; at: number; v: number; c: string; dur?: number; right?: React.ReactNode; from?: number}> = ({label, at, v, c, dur = 0.42, right, from = 0}) => {
  const t = useT();
  const p = ramp(t, at, at + dur);
  const val = lerp(from, v, p);
  return (
    <div style={{opacity: t < at ? 0.35 : 1, marginBottom: 30}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 24, letterSpacing: 3, color: '#C9D0E4', marginBottom: 10}}>
        <span>{label}</span>
        <span style={{color: c, textShadow: `0 0 10px ${c}`}}>{right}</span>
      </div>
      <div style={{height: 18, borderRadius: 10, background: '#1C2645', overflow: 'hidden'}}>
        <div style={{width: `${val * 100}%`, height: '100%', borderRadius: 10, background: c, boxShadow: `0 0 14px ${c}, 0 0 28px ${c}88`}} />
      </div>
    </div>
  );
};

const NavPill: React.FC<{y: number; click?: number[]}> = ({y, click = []}) => {
  const t = useT();
  const hit = click.some((c) => t > c && t < c + 0.18);
  return (
    <Abs x={540} y={y}>
      <div style={{display: 'flex', alignItems: 'center', gap: 0, borderRadius: 40, border: '2px solid rgba(255,255,255,0.45)', background: 'rgba(255,255,255,0.05)', boxShadow: '0 0 18px rgba(255,255,255,0.15)', padding: '8px 10px'}}>
        <svg width={64} height={50} viewBox="0 0 24 24"><path d="M15 6l-7 6 7 6z" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinejoin="round" /></svg>
        <div style={{width: 2, height: 40, background: 'rgba(255,255,255,0.4)'}} />
        <svg width={64} height={50} viewBox="0 0 24 24" style={{filter: hit ? `drop-shadow(0 0 10px ${OR})` : undefined}}>
          <path d="M9 6l7 6-7 6z" fill={hit ? OR : 'none'} stroke="#fff" strokeWidth={1.8} strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: -360, right: -360, top: '50%', height: 2, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)', zIndex: -1}} />
    </Abs>
  );
};

const Cursor: React.FC<{s?: number; press?: number; c?: string}> = ({s = 80, press = 0, c = GOLD}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{transform: `scale(${1 - press * 0.18})`, filter: `drop-shadow(0 0 8px ${c}AA) drop-shadow(0 6px 10px rgba(0,0,0,0.5))`}}>
    <path d="M4 2.5l15 9.2-6.6 1.4 3.8 7.1-3 1.5-3.7-7.2L4.6 19z" fill={c} stroke="#2A1A00" strokeWidth={1.2} strokeLinejoin="round" />
  </svg>
);

/** 3D swipe position of a carousel slot: k = card index - current position */
const slot = (k: number) => ({
  x: 540 + k * 700,
  rot: -k * 28,
  sc: 1 - Math.min(1, Math.abs(k)) * 0.2,
  dim: Math.min(1, Math.abs(k)) * 0.55,
  blur: Math.min(1, Math.abs(k)) * 3,
});

/* ================= icons ================= */
const Parcel: React.FC<{s: number; c?: string}> = ({s, c = '#C8925E'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M3 7.5l9-4.5 9 4.5v9l-9 4.5-9-4.5z" fill={c} />
    <path d="M3 7.5l9 4.5 9-4.5M12 12v9" stroke="rgba(0,0,0,0.25)" strokeWidth={1.2} fill="none" />
    <path d="M7.5 5.2l9 4.6" stroke="rgba(255,255,255,0.45)" strokeWidth={1.6} />
  </svg>
);
const Truck: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round">
    <path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8z" />
    <circle cx={6} cy={17.5} r={1.8} fill={NAVY} />
    <circle cx={17} cy={17.5} r={1.8} fill={NAVY} />
  </svg>
);
const Clock: React.FC<{s: number; c?: string; t?: number}> = ({s, c = '#fff', t = 0}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={9.5} fill="none" stroke={c} strokeWidth={2} />
    <path d={`M12 12 L${12 + 6 * Math.sin(t * 6)} ${12 - 6 * Math.cos(t * 6)}`} stroke={c} strokeWidth={2} strokeLinecap="round" />
    <path d="M12 12 L12 8" stroke={c} strokeWidth={2} strokeLinecap="round" />
  </svg>
);
const Folder: React.FC<{s: number; open?: number}> = ({s, open = 0}) => (
  <svg width={s} height={s * 0.82} viewBox="0 0 120 98">
    <path d="M6 18 a8 8 0 0 1 8-8 h30 l10 10 h52 a8 8 0 0 1 8 8 v58 a8 8 0 0 1-8 8 H14 a8 8 0 0 1-8-8z" fill="#B8430A" />
    <path d={`M6 ${36 - open * 6} h108 v50 a8 8 0 0 1-8 8 H14 a8 8 0 0 1-8-8z`} fill={OR} />
    <text x={60} y={74} textAnchor="middle" fontFamily="Plus Jakarta Sans" fontWeight={800} fontSize={17} fill="#fff" letterSpacing={2}>ARCHIVE</text>
  </svg>
);
const Lock: React.FC<{s: number; on: number}> = ({s, on}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d={`M7.5 11 V8 a4.5 4.5 0 0 1 9 0 V${lerp(6, 11, on)}`} stroke="#fff" strokeWidth={2.2} fill="none" strokeLinecap="round" />
    <rect x={5} y={11} width={14} height={10} rx={2.5} fill={on > 0.5 ? OR : '#56607E'} />
  </svg>
);
const Bookmark: React.FC<{s: number; fill: number}> = ({s, fill}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M6 3h12v18l-6-4.5L6 21z" fill={fill > 0.5 ? OR : 'none'} stroke="#fff" strokeWidth={1.8} strokeLinejoin="round" />
  </svg>
);
const Chat: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M4 5h16v11H9l-5 4z" fill="#fff" />
  </svg>
);

/* ================= S1 · hook 0–5.81 ================= */
/* A: cursor + marker write-on with zoom-in, then B: two neon cards with a 3D swipe */
const HookText: React.FC = () => {
  const t = useT();
  const zoom = 1 + 0.25 * ramp(t, 0.0, 1.5, 'out');
  const out = ramp(t, 1.45, 1.62, 'in');
  const mark = ramp(t, 0.9, 1.35, 'out');
  const cx = lerp(170, 930, mark);
  const w = (at: number) => ({opacity: pin(t, at, 0.12), filter: t < at + 0.12 ? `blur(${(1 - pin(t, at, 0.12)) * 10}px)` : undefined});
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom * (1 + out * 1.6)})`, transformOrigin: '540px 1000px', opacity: 1 - out}}>
      <div style={{position: 'absolute', top: 790, width: 1080, textAlign: 'center', fontFamily: F.ui, fontStyle: 'italic', fontWeight: 800, color: WHITE}}>
        <div style={{fontSize: 60, ...w(0.0)}}>Ya sidi,</div>
        <div style={{fontSize: 76, marginTop: 6, ...w(0.76)}}>tbi3</div>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 4}}>
          {/* marker bar behind the top half (grows with the cursor) */}
          <div style={{position: 'absolute', left: -20, top: 22, height: 74, width: `${mark * 104}%`, background: `linear-gradient(90deg, ${OR}, ${OR2})`, boxShadow: neon(OR, 0.8), borderRadius: 6}} />
          <div style={{position: 'relative', fontSize: 150, letterSpacing: -4, lineHeight: 1.1, color: '#FFF4EC', textShadow: '0 0 20px rgba(255,255,255,0.5)', ...w(1.04)}}>EN LIGNE?</div>
        </div>
      </div>
      {t > 0.75 && t < 1.55 && (
        <Abs x={cx + 20} y={1080 + Math.sin(mark * 3) * 6}>
          <Cursor s={90} c="#fff" />
        </Abs>
      )}
    </div>
  );
};

const Hook: React.FC = () => {
  const t = useT();
  const pos = ramp(t, 3.7, 4.15, 'inout');
  const tilt = Math.sin(pos * Math.PI);
  const enter = ramp(t, 1.58, 1.95, 'out');
  const grid = Array.from({length: 20});
  const drain = ramp(t, 4.05, 5.3, 'inout');
  const cards = [
    {
      c: OR,
      small: 'SOCIÉTÉ DE',
      big: 'LIVRAISON',
      badge: <Truck s={62} />,
      bigAt: 1.66,
      body: (
        <div style={{padding: '30px 48px'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18, justifyContent: 'center'}}>
            <span style={{fontWeight: 800, fontStyle: 'italic', fontSize: 130, color: '#FFE2CC', textShadow: neon(OR, 1.2), lineHeight: 1}}>{Math.round(interpolate(t, [1.62, 2.15], [0, 20], clamp))}</span>
            <span style={{fontWeight: 800, fontSize: 40, color: '#fff', letterSpacing: 2}}>COLIS</span>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginTop: 22}}>
            {grid.map((_, i) => {
              const at = 1.7 + i * 0.045;
              const p = spr(t, at, 11, 240);
              const stop = t >= 2.44 + (i % 5) * 0.03;
              return (
                <div key={i} style={{height: 80, borderRadius: 18, background: '#111A36', border: `2px solid ${stop ? RED + 'AA' : 'rgba(255,255,255,0.12)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', transform: `translateY(${(1 - p) * -60}px) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2), boxShadow: stop ? `0 0 14px ${RED}66` : undefined}}>
                  <Parcel s={54} />
                  {stop && <div style={{position: 'absolute', right: 6, top: 6, width: 16, height: 16, borderRadius: 8, background: RED, boxShadow: `0 0 10px ${RED}`, opacity: 0.6 + 0.4 * Math.cos((t - 2.44) * 9 + i)}} />}
                </div>
              );
            })}
          </div>
          {t >= 2.44 && (
            <div style={{marginTop: 30, display: 'flex', justifyContent: 'center', transform: `scale(${spr(t, 2.44, 9, 240)})`}}>
              <div style={{background: RED, color: '#fff', fontWeight: 800, fontSize: 40, letterSpacing: 4, borderRadius: 18, padding: '8px 30px', boxShadow: neon(RED, 0.8)}}>⏸ WA9FIN</div>
            </div>
          )}
        </div>
      ),
    },
    {
      c: '#3B6BFF',
      small: 'PUB',
      big: 'META ADS',
      badge: <Brand name="meta_color" h={44} />,
      bigAt: 4.0,
      body: (
        <div style={{padding: '40px 52px', position: 'relative'}}>
          <StatBar label="BUDGET PUB" at={4.0} v={0.04} from={1} dur={1.3} c={drain > 0.6 ? RED : OR} right={drain > 0.92 ? 'KHALLES ✓' : `${Math.round((1 - drain * 0.96) * 100)} %`} />
          <StatBar label="COLIS LIVRÉS" at={4.5} v={0.08} c={RED} right="—" />
          <StatBar label="COLIS WA9FIN" at={4.7} v={1} c={RED} right="20" />
          <div style={{marginTop: 20, height: 330, position: 'relative'}}>
            {Array.from({length: 7}).map((_, i) => {
              const at = 4.3 + i * 0.16;
              if (t < at) return null;
              const k = t - at;
              return (
                <div key={i} style={{position: 'absolute', left: 60 + ((i * 97) % 440), top: k * 700 - 40, opacity: 1 - ramp(t, at + 0.35, at + 0.5), transform: `rotate(${k * 400}deg)`}}>
                  <Coin s={72} />
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
  ];
  return (
    <>
      {t < 1.62 && <HookText />}
      {t >= 1.55 && (
        <>
          <Label at={1.7}>20 COLIS WA9FIN • PUB KHALLESET 3LIHA</Label>
          {cards.map((c, i) => {
            const s = slot(i - pos);
            const p = i === 0 ? enter : 1;
            return (
              <Abs key={i} x={s.x} y={1130 + (1 - p) * 120} style={{opacity: (i === 0 ? p : 1) * (1 - s.dim), filter: s.blur > 0.2 ? `blur(${s.blur}px)` : undefined, transform: `perspective(1800px) rotateY(${s.rot + (i === Math.round(pos) ? tilt * 0 : 0)}deg) scale(${s.sc * (0.92 + 0.08 * p)})`}}>
                <NeonCard w={700} h={960} c={c.c} small={c.small} big={c.big} badge={c.badge} bigAt={c.bigAt} glow={1 - s.dim}>
                  {c.body}
                </NeonCard>
              </Abs>
            );
          })}
          <NavPill y={1705} click={[3.62]} />
          {t > 3.2 && t < 4.4 && (
            <Abs x={lerp(820, 612, ramp(t, 3.2, 3.58))} y={lerp(1860, 1722, ramp(t, 3.2, 3.58))}>
              <Cursor s={70} press={t > 3.62 && t < 3.75 ? 1 : 0} />
            </Abs>
          )}
        </>
      )}
    </>
  );
};

/* ================= S2 · intensifier 5.81–8.65 : ref A calendar countdown ================= */
const Calendar: React.FC = () => {
  const t = useT();
  // red day jumps 1 -> 9, accelerating (manghir suivi = days pass)
  const steps = [6.0, 6.34, 6.64, 6.9, 7.12, 7.3, 7.46, 7.6, 7.72];
  let day = 0;
  steps.forEach((s, i) => {
    if (t >= s) day = i + 1;
  });
  const ret = t >= 7.98;
  const row = Math.floor((Math.max(day, 1) - 1) / 7);
  const scroll = interpolate(t, [6.0, 7.8], [0, row * 150], clamp);
  const sh = shake(t, 7.98, 8.3, 16);
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translateX(${sh}px)`}}>
      <Label at={5.9}>MANGHIR SUIVI = RETOUR</Label>
      {/* parcel chip */}
      <Abs x={540} y={640} style={{opacity: pin(t, 5.95, 0.2)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: '#fff', whiteSpace: 'nowrap', background: 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,255,255,0.25)', borderRadius: 26, padding: '10px 26px'}}>
          <Parcel s={52} /> Colis #3100
          <span style={{color: ret ? RED : '#8C97B8', fontSize: 30, display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap'}}>
            <Clock s={34} c={ret ? RED : '#8C97B8'} t={t} /> {day} {day > 1 ? 'jours' : 'jour'} bla suivi
          </span>
        </div>
      </Abs>
      {/* the month grid, in perspective */}
      <div style={{position: 'absolute', left: 90, top: 760, width: 900, height: 820, overflow: 'hidden', perspective: 1400, maskImage: 'linear-gradient(180deg, transparent 0%, #000 18%, #000 75%, transparent 100%)', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 18%, #000 75%, transparent 100%)'}}>
        <div style={{transform: `rotateX(18deg) rotateZ(-3deg) translateY(${140 - scroll}px)`, transformOrigin: '50% 30%'}}>
          {Array.from({length: 4}).map((_, r) => (
            <div key={r} style={{display: 'flex', justifyContent: 'space-between', height: 150, alignItems: 'center'}}>
              {Array.from({length: 7}).map((__, c) => {
                const d = r * 7 + c + 1;
                const on = d === Math.max(day, 1) && t >= 6.0;
                const past = d < day;
                return (
                  <div key={c} style={{width: 112, height: 112, borderRadius: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 700, fontSize: on && ret ? 30 : 56, color: on ? '#fff' : past ? '#5D6888' : '#C9D0E4', background: on ? RED : 'transparent', boxShadow: on ? `0 0 26px ${RED}, 0 0 60px ${RED}88` : undefined, textShadow: on ? undefined : '1.5px 0 rgba(255,60,60,0.35), -1.5px 0 rgba(60,140,255,0.35)', transform: on ? `scale(${1 + 0.15 * (1 - ramp(t, steps[day - 1] ?? 0, (steps[day - 1] ?? 0) + 0.12))})` : undefined}}>
                    {on && ret ? 'RETOUR' : d}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {/* the parcel goes back, red RETOUR tag */}
      {ret && (
        <Abs x={lerp(820, 220, ramp(t, 8.0, 8.5, 'inout'))} y={1680} style={{opacity: 1 - ramp(t, 8.45, 8.62)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{transform: 'scaleX(-1)'}}>
              <Truck s={110} c={RED} />
            </div>
            <div style={{background: RED, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 34, borderRadius: 14, padding: '4px 18px', boxShadow: neon(RED, 0.6)}}>↩ RETOUR</div>
          </div>
        </Abs>
      )}
      {ret &&
        [0, 1, 2, 3].map((i) => {
          const k = t - 8.0 - i * 0.08;
          return k > 0 ? (
            <Abs key={i} x={300 + i * 160} y={560 + k * 1600} style={{opacity: 1 - ramp(t, 8.35 + i * 0.08, 8.6)}}>
              <Coin s={70} />
            </Abs>
          ) : null;
        })}
    </div>
  );
};

/* ================= S3 · body 1 8.65–13.57 : slat wipe in, card pull-back to the real app, switch ================= */
const PHONE_W = 760;
const Phone: React.FC<{children: React.ReactNode; h?: number}> = ({children, h = 1180}) => (
  <div style={{width: PHONE_W, height: h, borderRadius: 56, background: '#000', padding: 10, boxShadow: `0 0 0 2px rgba(255,255,255,0.3), 0 0 60px ${OR}55, 0 40px 90px rgba(0,0,0,0.6)`}}>
    <div style={{width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', background: '#F5F6FA', position: 'relative'}}>{children}</div>
  </div>
);
const SC_LIST = (PHONE_W - 20) / 1080; // list.png is 1080 wide
const SC_SUIVI = (PHONE_W - 20) / 720; // suivi frames are 720 wide

const Body1: React.FC = () => {
  const t = useT();
  const pull = ramp(t, 8.8, 9.3, 'out'); // card pull-back (ref A move 6)
  const sc = lerp(1.55, 1, pull);
  const flip = ramp(t, 9.6, 9.75);
  const swap = ramp(t, 9.85, 10.3, 'inout');
  const cur = ramp(t, 9.2, 9.55, 'inout');
  const sx = 154 * SC_SUIVI + 10; // switch icon in phone coords
  const sy = 221 * SC_SUIVI + 10;
  const badges = [
    [24 + 66, 496, 12.14],
    [24 + 70, 780, 12.34],
    [24 + 80, 1064, 12.54],
  ];
  const zoomOut = ramp(t, 13.3, 13.57, 'in'); // zoom-through to S4 (ref A move 8)
  return (
    <>
      <Abs x={540} y={525} style={{opacity: pin(t, 9.0, 0.25) * (1 - zoomOut)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: F.ui, fontWeight: 800, fontSize: 44, color: '#fff'}}>
          <PayLogo size={64} /> PayCoin E-com
        </div>
      </Abs>
      <Abs x={540} y={1250} style={{transform: `scale(${sc * (1 + zoomOut * 2.2)})`, transformOrigin: '30% 25%', opacity: 1 - ramp(t, 13.45, 13.57)}}>
        <Phone>
          {/* noisy full list */}
          <div style={{position: 'absolute', inset: 0, opacity: 1 - swap, transform: `scaleY(${1 - swap * 0.7})`, transformOrigin: '50% 30%'}}>
            <Img src={staticFile('app/list.png')} style={{width: 1080 * SC_LIST, display: 'block'}} />
          </div>
          {/* problem-only view (real app) */}
          <div style={{position: 'absolute', inset: 0, opacity: swap, transform: `translateY(${(1 - swap) * 60}px)`}}>
            <Img src={staticFile('app/suivi.png')} style={{width: 720 * SC_SUIVI, display: 'block'}} />
            {badges.map(([x, y, at], i) =>
              t >= at ? (
                <div key={i} style={{position: 'absolute', left: x * SC_SUIVI - 80, top: y * SC_SUIVI - 30, width: 160, height: 56, borderRadius: 30, border: `4px solid ${OR}`, boxShadow: neon(OR, 0.6), opacity: pin(t, at) * (0.7 + 0.3 * Math.cos((t - at) * 10)), transform: `scale(${1.2 - 0.2 * pin(t, at)})`}} />
              ) : null,
            )}
          </div>
          {/* click ring on the switch */}
          {t > 9.55 && t < 10.3 && <div style={{position: 'absolute', left: sx - 50, top: sy - 50, width: 100, height: 100, borderRadius: 50, border: `4px solid ${OR}`, opacity: 1 - ramp(t, 9.6, 10.1), transform: `scale(${0.6 + ramp(t, 9.6, 10.1)})`}} />}
        </Phone>
      </Abs>
      {/* big neon toggle (ref B button) next to the real switch */}
      {t >= 9.4 && (
        <Abs x={540} y={615} style={{transform: `scale(${spr(t, 9.4, 11, 220) * (1 - zoomOut)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#0A1128', border: '2px solid rgba(255,255,255,0.4)', borderRadius: 30, padding: '14px 24px', boxShadow: `0 0 ${30 * flip}px ${OR}AA, 0 20px 40px rgba(0,0,0,0.5)`, fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff', whiteSpace: 'nowrap'}}>
            <div style={{width: 96, height: 54, borderRadius: 30, background: mix('#39425F', OR, flip), position: 'relative', boxShadow: flip > 0.5 ? neon(OR, 0.5) : undefined}}>
              <div style={{position: 'absolute', top: 5, left: lerp(5, 47, flip), width: 44, height: 44, borderRadius: 22, background: '#fff'}} />
            </div>
            Colis b mochkla
          </div>
        </Abs>
      )}
      {t > 9.1 && t < 10.2 && (
        <Abs x={lerp(900, 540 - PHONE_W / 2 + sx + 20, cur)} y={lerp(1500, 1250 - 590 + sy + 24, cur)}>
          <Cursor s={76} press={t > 9.58 && t < 9.7 ? 1 : 0} />
        </Abs>
      )}
    </>
  );
};

/** ref A slat wipe: vertical slats close left -> right over the old frame */
const SlatWipe: React.FC<{at: number; dur?: number; close?: boolean}> = ({at, dur = 0.4, close}) => {
  const t = useT();
  if (t < at - 0.01 || t > at + dur + 0.05) return null;
  const n = 8;
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const q = ramp(t, at + (i / n) * dur * 0.6, at + (i / n) * dur * 0.6 + dur * 0.4, 'inout');
        const p = close ? 1 - q : q;
        const w = 1080 / n;
        return <div key={i} style={{position: 'absolute', top: 0, height: 1920, left: i * w + (w * p) / 2, width: w * (1 - p), background: `linear-gradient(180deg, #1A0E05, ${BLACK})`, boxShadow: p > 0 && p < 1 ? `0 0 30px ${OR}88` : undefined}} />;
      })}
    </>
  );
};

/* ================= S4 · rehook 13.57–17.0 : flagged parcels snap into priority rows ================= */
const ROWS3 = [
  {id: '#3100', name: 'Sarra Ben Youssef', pr: 'High', c: RED, wait: '4j 2h', st: 'Unsolved', stc: RED},
  {id: '#3101', name: 'Mohamed Trabelsi', pr: 'High', c: RED, wait: '2j 23h', st: 'Unsolved', stc: RED},
  {id: '#3102', name: 'Ines Gharbi', pr: 'Medium', c: GOLD, wait: '1j 11h', st: 'In follow', stc: OR},
];
const Rehook: React.FC = () => {
  const t = useT();
  const snap = (i: number) => ramp(t, 14.5 + i * 0.08, 14.85 + i * 0.08, 'out');
  const scat = [
    [260, 780, -14],
    [820, 1520, 11],
    [330, 1380, 7],
  ];
  const zin = ramp(t, 13.57, 13.9, 'out');
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(1.5, 1, zin)})`, opacity: zin}}>
      <Label at={13.7}>SUIVI BEL STATUT WEL WA9T</Label>
      {ROWS3.map((r, i) => {
        const p = snap(i);
        const x = lerp(scat[i][0], 540, p);
        const y = lerp(scat[i][1], 760 + i * 300, p);
        const stOn = ramp(t, 15.68 + i * 0.1, 15.85 + i * 0.1);
        const tmOn = ramp(t, 16.42 + i * 0.1, 16.6 + i * 0.1);
        return (
          <Abs key={i} x={x} y={y} style={{transform: `rotate(${lerp(scat[i][2], 0, p)}deg) scale(${lerp(0.8, 1, p)})`, opacity: pin(t, 13.68 + i * 0.1, 0.2)}}>
            <div style={{width: 920, height: 250, borderRadius: 34, background: `linear-gradient(90deg, ${r.c}33, ${NAVY} 40%, #070C1C)`, border: '2px solid rgba(255,255,255,0.3)', boxShadow: `0 0 ${30 * p}px ${r.c}55`, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 28, fontFamily: F.ui, position: 'relative'}}>
              <div style={{width: 96, height: 96, borderRadius: 50, border: `4px solid ${r.c}`, color: '#fff', fontWeight: 800, fontStyle: 'italic', fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 18px ${r.c}`, opacity: 0.3 + 0.7 * p}}>{i + 1}</div>
              <div style={{flex: 1}}>
                <div style={{fontFamily: F.mono, fontSize: 30, color: '#8C97B8'}}>{r.id}</div>
                <div style={{fontWeight: 800, fontSize: 44, color: '#fff'}}>{r.name}</div>
                <div style={{display: 'flex', gap: 14, marginTop: 12}}>
                  <span style={{background: mix('#2A3352', r.stc, stOn), color: '#fff', borderRadius: 14, padding: '4px 16px', fontWeight: 800, fontSize: 26, boxShadow: stOn > 0.5 ? `0 0 14px ${r.stc}` : undefined}}>● {r.st}</span>
                  <span style={{background: mix('#2A3352', r.c, stOn), color: '#fff', borderRadius: 14, padding: '4px 16px', fontWeight: 800, fontSize: 26}}>{r.pr}</span>
                </div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: 0.35 + 0.65 * tmOn}}>
                <Clock s={64} c={tmOn > 0.5 ? GOLD : '#56607E'} t={t * (tmOn > 0.5 ? 3 : 0)} />
                <span style={{fontWeight: 800, fontSize: 34, color: tmOn > 0.5 ? '#FFE9B8' : '#56607E', textShadow: tmOn > 0.5 ? `0 0 12px ${GOLD}` : undefined}}>{r.wait}</span>
              </div>
            </div>
          </Abs>
        );
      })}
    </div>
  );
};

/* ================= S5 · body 2 17.0–22.34 : ref B stat card on the real order ================= */
const Body2: React.FC = () => {
  const t = useT();
  const enter = ramp(t, 17.0, 17.4, 'out');
  const out = ramp(t, 22.0, 22.34, 'inout');
  const NOTE = 'Customer not answering, retry tomorrow';
  const typed = NOTE.slice(0, Math.max(0, Math.floor((t - 18.95) / 0.022)));
  const mins = Math.floor(interpolate(t, [19.76, 22.3], [0, 37], clamp));
  const tl = ramp(t, 21.08, 21.7, 'out');
  const s0 = slot(-out);
  const side = (k: number, label: string, c: string) => {
    const s = slot(k - out);
    return (
      <Abs x={s.x} y={1160} style={{opacity: 0.45, filter: 'blur(3px)', transform: `perspective(1800px) rotateY(${s.rot}deg) scale(${s.sc})`}}>
        <NeonCard w={720} h={1130} c={c} small="PRIORITÉ" big={label} badge={<Parcel s={56} />} glow={0.4} />
      </Abs>
    );
  };
  return (
    <>
      <Label at={17.1}>PRIORITÉ + TEMPS D'ATTENTE + NOTES</Label>
      {side(-1, 'HIGH', RED)}
      {side(1, 'HIGH', RED)}
      <Abs x={s0.x} y={1160 + (1 - enter) * 140} style={{opacity: enter, transform: `perspective(1800px) rotateY(${s0.rot}deg) scale(${(0.9 + 0.1 * enter) * s0.sc})`}}>
        <NeonCard w={720} h={1130} c={RED} small="PRIORITÉ #1" big="HIGH" badge={<Parcel s={56} />} bigAt={17.06}>
          <div style={{padding: '0 34px'}}>
            {/* the real order row from the app */}
            <div style={{borderRadius: 22, overflow: 'hidden', height: 262, position: 'relative', boxShadow: `0 0 0 3px ${t >= 18.24 ? RED : 'rgba(255,255,255,0.25)'}, 0 0 ${t >= 18.24 ? 26 : 0}px ${RED}`}}>
              <Img src={staticFile('app/suivi.png')} style={{position: 'absolute', width: 652, left: 0, top: -257 * (652 / 720)}} />
            </div>
            <div style={{marginTop: 34}}>
              <StatBar label="PRIORITÉ" at={18.24} v={1} c={RED} right="HIGH" />
              {/* notes, typed */}
              <div style={{opacity: t < 18.9 ? 0.35 : 1, marginBottom: 28}}>
                <div style={{fontWeight: 800, fontSize: 24, letterSpacing: 3, color: '#C9D0E4', marginBottom: 10}}>NOTES</div>
                <div style={{minHeight: 58, borderRadius: 14, background: '#1C2645', border: `2px solid ${t >= 18.9 ? GOLD : 'transparent'}`, boxShadow: t >= 18.9 ? `0 0 14px ${GOLD}66` : undefined, padding: '10px 16px', fontWeight: 600, fontSize: 27, color: '#FFF1D0'}}>
                  ✎ {typed}
                  {t >= 18.9 && t < 20 && <span style={{opacity: Math.floor(t * 5) % 2 ? 1 : 0}}>|</span>}
                </div>
              </div>
              <StatBar label="TESTANNA" at={19.76} v={0.86} dur={1.6} c={GOLD} right={t >= 19.76 ? `4j 2h ${String(mins).padStart(2, '0')}m` : ''} />
              {/* since the first courier status */}
              <div style={{opacity: t < 21.08 ? 0.35 : 1, display: 'flex', alignItems: 'center', gap: 14, fontWeight: 700, fontSize: 25, color: '#C9D0E4'}}>
                <span style={{width: 18, height: 18, borderRadius: 9, background: '#4FB3FF', boxShadow: '0 0 10px #4FB3FF'}} />
                <span>In Transit · 20/11</span>
                <div style={{flex: 1, height: 4, background: '#1C2645', position: 'relative'}}>
                  <div style={{width: `${tl * 100}%`, height: '100%', background: `linear-gradient(90deg, #4FB3FF, ${GOLD})`, boxShadow: `0 0 10px ${GOLD}`}} />
                </div>
                <Clock s={36} c={GOLD} t={t * 3} />
                <span style={{color: '#FFE9B8'}}>tawa</span>
              </div>
            </div>
          </div>
        </NeonCard>
      </Abs>
      <NavPill y={1790} click={[21.95]} />
      {t > 21.5 && t < 22.3 && (
        <Abs x={lerp(860, 612, ramp(t, 21.5, 21.9))} y={lerp(1900, 1810, ramp(t, 21.5, 21.9))}>
          <Cursor s={70} press={t > 21.95 && t < 22.08 ? 1 : 0} />
        </Abs>
      )}
    </>
  );
};

/* ================= S6 · payoff 22.34–26.2 : rule cards lock in, solved parcel slides to the archive ================= */
const RULES: [string, string, React.ReactNode][] = [
  ['Mochkla', '→ Suivi', <IcFlag key="a" />],
  ['Solved', '→ Archive', <Folder key="b" s={70} />],
  ['Trace', 'kamla', <Clock key="c" s={60} c={GOLD} />],
];
function IcFlag() {
  return (
    <svg width={60} height={60} viewBox="0 0 24 24">
      <path d="M5 21V4h11l-2 4 2 4H5" fill={RED} stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
}
const Payoff: React.FC = () => {
  const t = useT();
  const up = ramp(t, 23.45, 23.8, 'inout'); // rule cards move up into a locked row
  const solved = t >= 23.58;
  const slide = ramp(t, 24.5, 25.25, 'inout');
  const bump = t > 25.25 && t < 25.5 ? Math.sin(((t - 25.25) / 0.25) * Math.PI) : 0;
  const listIn = ramp(t, 23.5, 23.85, 'out');
  const TRACE = ['In Transit · 22/11 12:20', 'Medium · 1j 11h', '✎ Called the customer, he will be home at 5pm', 'Solved ✓', 'Archivé'];
  return (
    <>
      <Label at={22.45}>RULES 7ADHRIN → ARCHIVE BEL TRACE</Label>
      {RULES.map(([a, b, ic], i) => {
        const p = spr(t, 22.5 + i * 0.14, 12, 200);
        const lock = ramp(t, 23.04 + i * 0.08, 23.16 + i * 0.08);
        const x = lerp(540 + (i - 1) * 320, 540 + (i - 1) * 300, up);
        const y = lerp(900, 640, up);
        const sc = lerp(1, 0.62, up);
        return (
          <Abs key={i} x={x} y={y + (1 - p) * 200} style={{opacity: Math.min(1, p * 2), transform: `rotate(${(i - 1) * 6 * (1 - lock) * (1 - up)}deg) scale(${sc * (0.8 + 0.2 * p)})`}}>
            <div style={{width: 280, height: 380, borderRadius: 32, background: `linear-gradient(180deg, ${OR}CC 0%, ${NAVY} 42%, #070C1C)`, border: `2px solid ${lock > 0.5 ? OR : 'rgba(255,255,255,0.3)'}`, boxShadow: `0 0 ${40 * lock}px ${OR}88`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 22, fontFamily: F.ui, color: '#fff'}}>
              <div style={{fontWeight: 800, fontSize: 22, letterSpacing: 5}}>RÈGLE</div>
              <div style={{marginTop: 24, height: 90, display: 'flex', alignItems: 'center'}}>{ic}</div>
              <div style={{marginTop: 20, fontWeight: 800, fontStyle: 'italic', fontSize: 42, textShadow: '0 0 12px rgba(255,255,255,0.4)'}}>{a}</div>
              <div style={{fontWeight: 700, fontSize: 30, color: '#FFD2B3'}}>{b}</div>
              <div style={{marginTop: 'auto', marginBottom: 20}}>
                <Lock s={50} on={lock} />
              </div>
            </div>
          </Abs>
        );
      })}
      {/* active list */}
      <Abs x={500} y={1270} style={{opacity: listIn, transform: `translateY(${(1 - listIn) * 80}px)`}}>
        <div style={{width: 820, padding: '22px 24px', borderRadius: 34, background: 'rgba(14,27,54,0.85)', border: '2px solid rgba(255,255,255,0.25)', fontFamily: F.ui}}>
          <div style={{fontWeight: 800, fontSize: 24, letterSpacing: 4, color: '#8C97B8', marginBottom: 14}}>COLIS B MOCHKLA</div>
          {ROWS3.map((r, i) => {
            const me = i === 2;
            const gone = me ? slide : 0;
            return (
              <div key={i} style={{height: me ? lerp(110, 0, ramp(t, 24.9, 25.3)) : 110, marginBottom: me ? 0 : 12, position: 'relative'}}>
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px', borderRadius: 22, background: '#111A36', border: `2px solid ${me && solved ? GREEN : 'rgba(255,255,255,0.12)'}`, boxShadow: me && solved ? `0 0 18px ${GREEN}88` : undefined, transform: `translate(${gone * 420}px, ${gone * 260}px) scale(${1 - gone * 0.7})`, opacity: me ? 1 - ramp(t, 25.05, 25.3) : 1}}>
                  <span style={{fontFamily: F.mono, fontSize: 28, color: '#8C97B8'}}>{r.id}</span>
                  <span style={{fontWeight: 800, fontSize: 32, color: '#fff', flex: 1}}>{r.name}</span>
                  <span style={{background: me && solved ? GREEN : r.stc, color: '#fff', borderRadius: 12, padding: '4px 14px', fontWeight: 800, fontSize: 24}}>{me && solved ? 'Solved ✓' : r.st}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Abs>
      {/* archive folder */}
      <Abs x={880} y={1600} style={{opacity: pin(t, 23.7, 0.25), transform: `scale(${1 + bump * 0.15})`, filter: `drop-shadow(0 0 ${20 + bump * 30}px ${OR}88)`}}>
        <Folder s={200} open={bump} />
      </Abs>
      {/* trace history pops out of the archive */}
      {t >= 25.7 && (
        <Abs x={450} y={1650} style={{transform: `scale(${Math.min(1, spr(t, 25.7, 12, 220))})`, transformOrigin: '90% 30%'}}>
          <div style={{width: 640, padding: '18px 24px', borderRadius: 26, background: '#F7F2EA', boxShadow: `0 0 30px ${OR}66, 0 20px 40px rgba(0,0,0,0.5)`, fontFamily: F.ui}}>
            <div style={{fontWeight: 800, fontSize: 22, letterSpacing: 4, color: '#9C968B', marginBottom: 8}}>TRACE · #3102</div>
            {TRACE.map((l, i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 22, color: '#141B30', opacity: pin(t, 25.76 + i * 0.07, 0.1), height: 38, whiteSpace: 'nowrap', overflow: 'hidden'}}>
                <span style={{width: 12, height: 12, borderRadius: 6, background: i === 3 ? GREEN : OR, flex: 'none'}} />
                {l}
              </div>
            ))}
          </div>
        </Abs>
      )}
    </>
  );
};

/* ================= S7 · CTA 26.2–30.0 : ref A end word stack + ref B card ================= */
const CTA: React.FC = () => {
  const t = useT();
  const w = (at: number) => {
    const p = ramp(t, at, at + 0.18);
    return {opacity: p, transform: `translateY(${(1 - p) * 60}px)`, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined};
  };
  const save = ramp(t, 26.5, 26.62);
  const dm = t >= 27.48;
  const press = ramp(t, 27.48, 27.6) * (1 - ramp(t, 27.62, 27.8));
  return (
    <>
      <Abs x={540} y={520} style={{opacity: pin(t, 26.25, 0.25)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: '#fff'}}>
          <PayLogo size={60} /> PayCoin E-com
        </div>
      </Abs>
      <div style={{position: 'absolute', top: 640, width: 1080, textAlign: 'center', fontFamily: F.ui, fontStyle: 'italic', fontWeight: 800}}>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, ...w(26.26)}}>
          <span style={{fontSize: 190, color: '#FFE2CC', letterSpacing: -6, textShadow: neon(OR, 1.4), lineHeight: 1}}>SAVE</span>
          <div style={{transform: `scale(${1 + 0.25 * Math.sin(save * Math.PI)})`, filter: save > 0.5 ? `drop-shadow(0 0 16px ${OR})` : undefined}}>
            <Bookmark s={130} fill={save} />
          </div>
        </div>
        <div style={{fontSize: 96, color: WHITE, marginTop: 4, ...w(27.02)}}>el video</div>
      </div>
      {/* DM button (ref B press) */}
      <Abs x={540} y={1240} style={{...w(27.44), transform: `${w(27.44).transform} scale(${1 - press * 0.08})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 46px', borderRadius: 60, background: dm ? `linear-gradient(90deg, ${OR}, ${OR2})` : '#111A36', border: '2px solid rgba(255,255,255,0.5)', boxShadow: dm ? `${neon(OR, 0.8)}, 0 0 0 ${14 + Math.sin(t * 8) * 6}px rgba(255,94,0,0.18)` : undefined, fontFamily: F.ui, fontWeight: 800, fontSize: 52, color: '#fff', whiteSpace: 'nowrap'}}>
          <Chat s={60} /> Ab3ath message
        </div>
      </Abs>
      <Abs x={540} y={1430} style={w(27.94)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 28px', borderRadius: 30, border: `2px solid ${GOLD}`, boxShadow: `0 0 16px ${GOLD}66`, fontFamily: F.mono, fontSize: 36, color: '#FFE9B8'}}>
          🔗 app.paycoin.uno
        </div>
      </Abs>
      <div style={{position: 'absolute', top: 1560, width: 1080, textAlign: 'center', fontFamily: F.ui, fontStyle: 'italic', fontWeight: 800, fontSize: 84, color: '#FFE2CC', textShadow: neon(OR, 1), ...w(28.28)}}>bech nfasserlek</div>
    </>
  );
};

/* ================= sound ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  // S1 whoosh + notification pings
  ['woosh_air_deep', 0.0, 0.6, 0.9],
  ['snap_tap', 0.76, 0.45],
  ['woosh_quick', 0.95, 0.5, 0.6],
  ['woosh_quick', 1.5, 0.7, 0.7],
  ['tick_fast', 1.62, 0.45, 0.5],
  ['msg_alert', 2.16, 0.45, 0.8],
  ['msg_alert', 2.4, 0.4, 0.8],
  ['buzz_short', 2.46, 0.4, 0.4],
  ['plastic_click', 3.62, 0.8],
  ['woosh_quick', 3.68, 0.55, 0.6],
  ['woosh_quick', 4.05, 0.5, 0.6],
  ['coins_clink', 4.35, 0.5, 0.8],
  ['coin_drop', 4.92, 0.6],
  // S2 coin drop + low thud
  ['woosh_air_deep', 5.81, 0.6, 0.8],
  ...[6.0, 6.34, 6.64, 6.9, 7.12, 7.3, 7.46, 7.6, 7.72].map((s) => ['tick_clock', s, 0.35, 0.25] as Cue),
  ['door_slam', 7.98, 0.75],
  ['coin_drop', 8.02, 0.6],
  // S3 crisp toggle click
  ['woosh_wind', 8.62, 0.55, 0.7],
  ['long_pop', 9.0, 0.5],
  ['plastic_click', 9.6, 1.0],
  ['tone_quick', 9.65, 0.4],
  ['woosh_quick', 9.85, 0.5, 0.6],
  ['pop_alert', 12.14, 0.45],
  ['pop_alert', 12.34, 0.4],
  ['pop_alert', 12.54, 0.4],
  // S4 fast swoosh
  ['woosh_air_deep', 13.35, 0.75, 0.9],
  ['snap_tap', 14.5, 0.6],
  ['snap_tap', 14.58, 0.5],
  ['snap_tap', 14.66, 0.5],
  ['check_box', 15.68, 0.6],
  ['tick_fast', 16.42, 0.5, 0.6],
  // S5 subtle tick + pop
  ['woosh_quick', 17.0, 0.55, 0.7],
  ['long_pop', 17.06, 0.5],
  ['bubble_pop', 18.24, 0.55],
  ...Array.from({length: 10}).map((_, i) => ['type_soft', 18.95 + i * 0.09, 0.35] as Cue),
  ['tick_clock', 19.76, 0.4, 1.2],
  ['pop_alert', 21.08, 0.45],
  ['plastic_click', 21.95, 0.8],
  ['woosh_quick', 22.0, 0.55, 0.6],
  ['woosh_quick', 22.3, 0.45, 0.6],
  // S6 smooth slide + chime
  ['long_pop', 22.5, 0.4],
  ['stamp_soft', 23.04, 0.6],
  ['stamp_soft', 23.12, 0.5],
  ['stamp_soft', 23.2, 0.5],
  ['check_box', 23.58, 0.6],
  ['woosh_air_deep', 24.5, 0.55, 0.9],
  ['page_turn', 25.25, 0.6],
  ['chime_bell', 25.7, 0.5, 1.4],
  // S7 gentle chime
  ['woosh_quick', 26.2, 0.6, 0.7],
  ['bubble_pop', 26.5, 0.6],
  ['long_pop', 27.02, 0.45],
  ['plastic_click', 27.48, 0.9],
  ['ding_attn', 27.94, 0.45, 1.0],
  ['chime_crystal', 28.28, 0.45, 1.5],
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
const SCENES = [Hook, Calendar, Body1, Rehook, Body2, Payoff, CTA];
// spotlight colour per scene (ref B: the glow follows the card)
const SPOT = [OR, RED, OR, GOLD, RED, OR, OR];
export const Video: React.FC = () => {
  const t = useT();
  const i = Math.max(0, B.findIndex((b, k) => t >= b && t < B[k + 1]));
  const Scene = SCENES[i];
  const spot = i === 0 && t < 1.6 ? OR : SPOT[i];
  return (
    <AbsoluteFill style={{background: BLACK, fontFamily: F.ui, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 540 - 900, top: 1150 - 900, width: 1800, height: 1800, background: `radial-gradient(circle, ${spot}30 0%, ${spot}10 35%, transparent 65%)`}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.65) 100%)'}} />
      <div style={{position: 'absolute', top: 96, width: 1080, textAlign: 'center', fontFamily: F.mono, fontSize: 26, color: '#4A5578'}}>app.paycoin.uno</div>
      <Scene />
      {i === 1 && <SlatWipe at={8.33} dur={0.32} close />}
      {i === 2 && <SlatWipe at={8.65} dur={0.34} />}
      <Caption />
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(toOld(f / FPS), [0, 0.5, 28.9, DURATION], [0.2, 0.24, 0.26, 0], clamp)} />
      <Sfx />
    </AbsoluteFill>
  );
};
