import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {Abs, AppShot, Brand, IcAlert, IcPhone, PayLogo} from './kit';
import {DURATION, F, FPS, K, clamp, lerp, ramp, spr, useT} from './theme';

/*
 * SCR-016 · "Client ma hezzch" — style: references/motion/envelope-challenge-pin-1083467622892420601
 * one continuous paper board (no cuts, no character), sticker props with outline + soft shadow,
 * top-left caption word by word with the keyword in orange italic serif, mono chapter labels,
 * 2 halftone dips between the 3 chapters, tear-off calendar, number punch, stamp slams.
 */

const DIPS = [9.15, 22.79];
const INK = '#1B2238';
const OUTLINE = `3px solid ${INK}`;
const SOFT = '0 16px 30px rgba(11,20,48,0.14), 0 3px 8px rgba(11,20,48,0.08)';

const pop = (t: number, at: number, d = 11, s = 200) => (t < at ? 0 : spr(t, at, d, s));
const out = (t: number, at: number, d = 0.25) => 1 - ramp(t, at, at + d, 'in');
const shake = (t: number, a: number, b: number, amp = 6) => (t > a && t < b ? Math.sin(t * 70) * amp * (1 - ramp(t, b - 0.15, b)) : 0);

/* ================= board ================= */
const Paper: React.FC = () => (
  <AbsoluteFill style={{background: K.cream}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(11,20,48,0.13) 1.6px, transparent 1.8px)', backgroundSize: '40px 40px', backgroundPosition: '20px 20px'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(255,255,255,0.35), rgba(255,255,255,0) 70%)'}} />
  </AbsoluteFill>
);

/** mono chapter labels top left / right (ref) */
const Labels: React.FC = () => {
  const t = useT();
  const ch = t < DIPS[0] ? 0 : t < DIPS[1] ? 1 : t < 26.0 ? 2 : 3;
  const left = ['// 01 — el confirmation', '// 02 — el solution', '// 03 — 2 options', '// 04 — jarreb'][ch];
  const calls = Math.round(interpolate(t, [0, 5.5, 6.6], [3, 8, 30], clamp));
  const right =
    ch === 0 ? (
      <>
        APPELS <span style={{color: K.orange}}>{String(calls).padStart(2, '0')}/30</span>
      </>
    ) : ch === 1 ? (
      t < 14.6 ? (
        <>
          SOURCES <span style={{color: K.orange}}>3 → 1</span>
        </>
      ) : t < 19.6 ? (
        <>
          FILTRE <span style={{color: K.orange}}>PENDING</span>
        </>
      ) : (
        <>
          COLIS <span style={{color: K.orange}}>AUTO</span>
        </>
      )
    ) : ch === 2 ? (
      <>
        OPTIONS <span style={{color: K.orange}}>2</span>
      </>
    ) : (
      <>
        PRO GROWTH <span style={{color: K.orange}}>15 J</span>
      </>
    );
  return (
    <div style={{position: 'absolute', top: 92, left: 100, right: 100, display: 'flex', justifyContent: 'space-between', fontFamily: F.mono, fontWeight: 500, fontSize: 27, color: '#8B8478', letterSpacing: 1}}>
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
};

/* ---------- caption: top left, word by word, keyword orange italic serif (ref vocab 1) ---------- */
type W = {w: string; at: number; k?: boolean} | '\n';
type Phrase = {a: number; b: number; toks: W[]};
const PHRASES: Phrase[] = [
  {a: 0, b: 3.08, toks: [{w: 'Client', at: 0.0}, {w: 'ma', at: 0.3}, {w: 'hezzch,', at: 0.44, k: true}, '\n', {w: 'etheni', at: 0.9}, {w: '9allek', at: 1.4}, {w: 'ib3athli', at: 1.72}, {w: 'taswira.', at: 2.04, k: true}]},
  {a: 3.1, b: 5.36, toks: [{w: 'Mazelt', at: 3.12}, {w: 'tconfirmi', at: 3.34}, {w: 'wahdek', at: 3.84, k: true}, '\n', {w: 'w', at: 4.12}, {w: 'mokech', at: 4.2}, {w: 'lehi', at: 4.34}, {w: 'bel', at: 4.42}, {w: 'ads?', at: 4.56, k: true}]},
  {a: 5.38, b: 8.95, toks: [{w: 'T3awed', at: 5.45}, {w: 'nafs', at: 5.92}, {w: 'el', at: 6.08}, {w: 'jomla', at: 6.14}, '\n', {w: '30 marra,', at: 6.58, k: true}, {w: 'w', at: 7.4}, {w: 'ma', at: 7.56}, {w: 'tal9ach', at: 7.64}, '\n', {w: 'wa9t', at: 7.98}, {w: 'lel', at: 8.26}, {w: 'ads.', at: 8.4, k: true}]},
  {a: 9.4, b: 10.8, toks: [{w: 'Ija', at: 9.5}, {w: 'nwarik', at: 9.62}, {w: 'il', at: 10.0}, {w: 'solution:', at: 10.1, k: true}]},
  {a: 10.8, b: 14.7, toks: [{w: 'paycoin E-com', at: 10.82, k: true}, {w: 'tjamma3lek', at: 11.7}, '\n', {w: 'commandetek', at: 12.44}, {w: 'lkol', at: 13.34}, {w: 'fi', at: 13.58}, '\n', {w: 'liste wahda.', at: 13.7, k: true}]},
  {a: 14.76, b: 17.1, toks: [{w: 'W', at: 14.78}, {w: 'el', at: 14.9}, {w: 'confirmation', at: 15.0, k: true}, {w: 'tawa?', at: 15.42}, '\n', {w: 'Chouf', at: 15.98}, {w: 'kifech', at: 16.1}, {w: 'temchi.', at: 16.36}]},
  {a: 17.12, b: 19.66, toks: [{w: 'Tfiltri', at: 17.2}, {w: 'bel', at: 17.62}, {w: 'Pending,', at: 17.75, k: true}, '\n', {w: 'el', at: 18.3}, {w: 'doublon', at: 18.4, k: true}, {w: 'yodhherlek,', at: 18.92}]},
  {a: 19.68, b: 22.62, toks: [{w: 'tkonfirmi', at: 19.72}, {w: 'w', at: 20.36}, {w: 'paycoin E-com', at: 20.64, k: true}, '\n', {w: 'tesna3', at: 21.38}, {w: 'el', at: 21.6}, {w: 'colis', at: 21.74, k: true}, {w: 'wahdha.', at: 22.0}]},
  {a: 22.95, b: 26.05, toks: [{w: 'Ya', at: 22.97}, {w: 'tekhdem', at: 23.14}, {w: 'wahdek,', at: 23.48, k: true}, '\n', {w: 'ya', at: 23.88}, {w: 'nconfirmiwlek', at: 24.0}, '\n', {w: 'bel', at: 24.7}, {w: 'e-com service.', at: 24.8, k: true}]},
  {a: 26.07, b: 28.42, toks: [{w: 'Jarreb', at: 26.1}, {w: '15 youm', at: 26.48, k: true}, '\n', {w: 'Pro', at: 27.46}, {w: 'Growth', at: 27.8}, {w: 'blech,', at: 28.14, k: true}]},
  {a: 28.42, b: 99, toks: [{w: 'ekteb', at: 28.44}, {w: 'ECOMTIPS', at: 29.08, k: true}, '\n', {w: 'nfasserlek.', at: 29.8}]},
];

const Caption: React.FC = () => {
  const t = useT();
  const ph = PHRASES.find((p) => t >= p.a && t < p.b);
  if (!ph) return null;
  const lines: Exclude<W, '\n'>[][] = [[]];
  ph.toks.forEach((k) => (k === '\n' ? lines.push([]) : lines[lines.length - 1].push(k)));
  const size = 72;
  return (
    <div style={{position: 'absolute', left: 100, top: 168, width: 900, fontFamily: F.ui}}>
      {lines.map((ln, li) => (
        <div key={li} style={{display: 'flex', flexWrap: 'nowrap', gap: size * 0.26, alignItems: 'baseline', height: size * 1.22}}>
          {ln.map((k, i) => {
            if (t < k.at - 0.02) return null;
            const p = ramp(t, k.at, k.at + 0.1);
            const ink = ramp(t, k.at + 0.04, k.at + 0.16);
            return (
              <span
                key={i}
                style={{
                  whiteSpace: 'nowrap',
                  fontFamily: k.k ? F.serif : F.ui,
                  fontStyle: k.k ? 'normal' : 'normal',
                  fontWeight: k.k ? 400 : 600,
                  fontSize: k.k ? size * 1.16 : size,
                  letterSpacing: k.k ? 0 : -1.2,
                  color: k.k ? (ink > 0.5 ? K.orange : '#F3B892') : ink > 0.5 ? INK : '#BDB6AA',
                  opacity: p,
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

/* ---------- halftone dip (ref vocab 3) ---------- */
const Halftone: React.FC = () => {
  const t = useT();
  const d = DIPS.map((c) => 1 - Math.min(1, Math.max(0, (Math.abs(t - c) - 0.04) / 0.24))).reduce((a, b) => Math.max(a, b), 0);
  if (d <= 0) return null;
  const cell = 34;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(circle, #0E1220 ${Math.min(72, d * 80)}%, transparent ${Math.min(73, d * 80 + 1)}%)`,
          backgroundSize: `${cell}px ${cell}px`,
          maskImage: `radial-gradient(ellipse ${Math.max(10, 160 - d * 150)}% ${Math.max(10, 160 - d * 150)}% at 50% 50%, transparent 30%, #000 75%)`,
          WebkitMaskImage: `radial-gradient(ellipse ${Math.max(10, 160 - d * 150)}% ${Math.max(10, 160 - d * 150)}% at 50% 50%, transparent 30%, #000 75%)`,
        }}
      />
      <AbsoluteFill style={{background: '#0E1220', opacity: Math.max(0, (d - 0.6) / 0.4)}} />
    </AbsoluteFill>
  );
};

/* ---------- stickers ---------- */
const Sticker: React.FC<{w?: number; h?: number; r?: number; bg?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({w, h, r = 26, bg = '#fff', style, children}) => (
  <div style={{width: w, height: h, borderRadius: r, background: bg, border: OUTLINE, boxShadow: SOFT, position: 'relative', overflow: 'hidden', fontFamily: F.ui, ...style}}>{children}</div>
);

/** stamp slam: 1.35x -> 1x in 3 frames, slight rotation (ref vocab 6) */
const Stamp: React.FC<{x: number; y: number; at: number; rot?: number; color?: string; size?: number; children: React.ReactNode; until?: number}> = ({x, y, at, rot = -8, color = K.orange, size = 58, children, until = 99}) => {
  const t = useT();
  if (t < at || t > until + 0.25) return null;
  const p = ramp(t, at, at + 0.1);
  const o = until < 99 ? out(t, until) : 1;
  return (
    <Abs x={x} y={y} style={{transform: `rotate(${rot}deg) scale(${1.35 - 0.35 * p})`, opacity: Math.min(1, p * 2) * o}}>
      <div style={{border: `7px solid ${color}`, borderRadius: 16, padding: '10px 26px', color, fontFamily: F.ui, fontWeight: 800, fontSize: size, letterSpacing: 2, whiteSpace: 'nowrap', textTransform: 'uppercase', background: 'rgba(247,242,234,0.55)', boxShadow: `inset 0 0 0 3px rgba(255,255,255,0.4)`, display: 'flex', alignItems: 'center', gap: 16}}>
        {children}
      </div>
    </Abs>
  );
};

const XMark: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={11} fill={K.red} />
    <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth={2.8} strokeLinecap="round" />
  </svg>
);
const Check: React.FC<{s: number; c?: string}> = ({s, c = '#21A453'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={11} fill={c} />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" strokeWidth={2.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Camera: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <rect x={2} y={6.5} width={20} height={14} rx={3.5} fill={INK} />
    <path d="M8 6.5l1.6-2.5h4.8L16 6.5z" fill={INK} />
    <circle cx={12} cy={13.5} r={4.4} fill="#fff" />
    <circle cx={12} cy={13.5} r={2.6} fill={K.orange} />
  </svg>
);
const Pause: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <rect x={6} y={4} width={4.2} height={16} rx={1.4} fill={c} />
    <rect x={13.8} y={4} width={4.2} height={16} rx={1.4} fill={c} />
  </svg>
);
const Headset: React.FC<{s: number; c?: string}> = ({s, c = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke={c} strokeWidth={2.2} fill="none" />
    <rect x={2.5} y={13} width={5} height={7} rx={2} fill={c} />
    <rect x={16.5} y={13} width={5} height={7} rx={2} fill={c} />
    <path d="M19 20c0 1.5-2 2.5-5 2.5" stroke={c} strokeWidth={2} fill="none" />
  </svg>
);
const Person: React.FC<{s: number; c?: string}> = ({s, c = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={8} r={4.5} fill={c} />
    <path d="M3.5 22c0-5 3.8-8 8.5-8s8.5 3 8.5 8z" fill={c} />
  </svg>
);
const Cursor: React.FC<{s?: number; press?: number}> = ({s = 70, press = 0}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{transform: `scale(${1 - press * 0.15})`, filter: 'drop-shadow(0 6px 10px rgba(11,20,48,0.3))'}}>
    <path d="M4 2.5l15 9.2-6.6 1.4 3.8 7.1-3 1.5-3.7-7.2L4.6 19z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);

/** kraft parcel (colis) */
const Colis: React.FC<{w?: number; label?: string}> = ({w = 230, label = 'COLIS'}) => (
  <div style={{width: w, height: w * 0.72, position: 'relative', background: '#C8925E', border: OUTLINE, borderRadius: 14, boxShadow: SOFT}}>
    <div style={{position: 'absolute', left: '42%', width: '16%', top: 0, bottom: 0, background: '#E6C79A', borderLeft: `2px solid rgba(27,34,56,0.25)`, borderRight: `2px solid rgba(27,34,56,0.25)`}} />
    <div style={{position: 'absolute', left: '10%', bottom: '14%', background: '#fff', border: `2px solid ${INK}`, borderRadius: 6, padding: '3px 10px', fontFamily: F.mono, fontSize: w * 0.085, color: INK}}>{label}</div>
  </div>
);

const Phone: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 300, children}) => (
  <div style={{width: w, height: w * 1.95, borderRadius: w * 0.15, background: INK, padding: w * 0.04, boxShadow: SOFT}}>
    <div style={{width: '100%', height: '100%', borderRadius: w * 0.11, background: '#fff', overflow: 'hidden', position: 'relative'}}>{children}</div>
  </div>
);

const Rings: React.FC<{t0: number; t1: number; r: number; color?: string}> = ({t0, t1, r, color = K.orange}) => {
  const t = useT();
  if (t < t0 || t > t1 + 0.5) return null;
  return (
    <>
      {[0, 0.5].map((o) => {
        const ph = ((t - t0) / 0.9 + o) % 1;
        const alive = t < t1 ? 1 : 1 - ramp(t, t1, t1 + 0.4);
        return <div key={o} style={{position: 'absolute', left: '50%', top: '50%', width: r, height: r, marginLeft: -r / 2, marginTop: -r / 2, borderRadius: r, border: `5px solid ${color}`, opacity: (1 - ph) * 0.6 * alive, transform: `scale(${0.6 + ph * 0.9})`}} />;
      })}
    </>
  );
};

const Bubble: React.FC<{x: number; y: number; at: number; until: number; rot?: number; icon: React.ReactNode; who: string; text: string}> = ({x, y, at, until, rot = 0, icon, who, text}) => {
  const t = useT();
  const s = pop(t, at, 10, 210) * out(t, until);
  if (s <= 0) return null;
  return (
    <Abs x={x} y={y} style={{transform: `scale(${s}) rotate(${rot}deg)`}}>
      <Sticker r={34} style={{padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 20, borderBottomLeftRadius: 8}}>
        {icon}
        <div>
          <div style={{fontFamily: F.mono, fontSize: 24, color: K.mute}}>{who}</div>
          <div style={{fontWeight: 800, fontSize: 46, color: INK, whiteSpace: 'nowrap'}}>{text}</div>
        </div>
      </Sticker>
    </Abs>
  );
};

/* ================= chapter 1 · problem 0–9.15 ================= */
const Chapter1: React.FC = () => {
  const t = useT();
  const s1out = out(t, 5.3, 0.3);
  const ring = pop(t, 0.02, 13, 170);
  const sh = shake(t, 0.05, 1.3, 7) + shake(t, 2.1, 3.0, 7);
  // S2: split board
  const split = pop(t, 5.42, 13, 160);
  const n = Math.round(interpolate(t, [5.55, 6.55], [0, 30], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 2)}));
  const punch = t > 6.58 ? 1 + 0.6 * Math.max(0, 1 - (t - 6.58) / 0.22) : 1;
  const blink = t > 7.4 ? 0.5 + 0.5 * Math.sin((t - 7.4) * 14) : 0;
  return (
    <>
      {/* --- hook: parcels, phone that never stops, client bubbles --- */}
      {s1out > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: s1out, transform: `translateX(${(1 - s1out) * -200}px)`}}>
          {[
            [250, 1500, -4, 0.05],
            [430, 1520, 5, 0.15],
            [330, 1335, -2, 0.25],
          ].map(([x, y, r, at], i) => (
            <Abs key={i} x={x} y={y} style={{transform: `scale(${pop(t, at, 12)}) rotate(${r}deg)`}}>
              <Colis w={250} label={['#3111', '#3102', '#3101'][i]} />
            </Abs>
          ))}
          <Abs x={760} y={1230} style={{transform: `translateY(${(1 - ring) * 300}px) rotate(${6 + sh * 0.5}deg) translateX(${sh}px)`}}>
            <div style={{position: 'relative'}}>
              <div style={{position: 'absolute', left: '50%', top: '45%', width: 0, height: 0}}>
                <Rings t0={0.05} t1={3.0} r={560} />
              </div>
              <Phone w={300}>
                <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: F.ui}}>
                  <div style={{marginTop: 70, fontFamily: F.mono, fontSize: 22, color: K.mute}}>appel entrant…</div>
                  <div style={{marginTop: 40, width: 130, height: 130, borderRadius: 70, background: K.orange, color: '#fff', fontWeight: 800, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{t < 2.0 ? 'S' : 'I'}</div>
                  <div style={{marginTop: 26, fontWeight: 800, fontSize: 34, color: INK}}>{t < 2.0 ? 'Client 1' : 'Client 2'}</div>
                  <div style={{position: 'absolute', bottom: 60, display: 'flex', gap: 60}}>
                    <div style={{width: 80, height: 80, borderRadius: 40, background: K.red, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(135deg)'}}>
                      <IcPhone s={40} c="#fff" />
                    </div>
                    <div style={{width: 80, height: 80, borderRadius: 40, background: '#21A453', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${Math.sin(t * 22) * 12}deg)`}}>
                      <IcPhone s={40} c="#fff" />
                    </div>
                  </div>
                </div>
              </Phone>
            </div>
          </Abs>
          <Bubble x={400} y={690} at={0.44} until={5.2} rot={-3} who="Client 1" text="Ma hezzch" icon={<XMark s={64} />} />
          <Bubble x={600} y={820} at={2.04} until={5.2} rot={3} who="Client 2" text="Taswira" icon={<Camera s={64} />} />
          {/* confirming alone: checklist ticked by hand */}
          <Abs x={300} y={1080} style={{transform: `scale(${pop(t, 3.2, 12)}) rotate(-4deg)`}}>
            <Sticker w={330} h={250} style={{padding: '22px 26px'}}>
              <div style={{fontFamily: F.mono, fontSize: 22, color: K.mute}}>confirmation · enti</div>
              {['#3111', '#3102', '#3101'].map((id, i) => (
                <div key={id} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
                  <div style={{width: 36, height: 36, borderRadius: 8, border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{t > 3.4 + i * 0.25 && <span style={{color: K.orange, fontWeight: 800, fontSize: 30, lineHeight: 1}}>✓</span>}</div>
                  <div style={{fontWeight: 700, fontSize: 32, color: INK}}>{id}</div>
                  <div style={{marginLeft: 'auto', width: 70, height: 10, borderRadius: 5, background: '#E7E1D7'}} />
                </div>
              ))}
            </Sticker>
          </Abs>
          {/* ads left alone */}
          <Abs x={840} y={620} style={{transform: `scale(${pop(t, 4.5, 11)}) rotate(5deg)`}}>
            <Sticker w={290} h={150} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', filter: 'grayscale(0.85)', opacity: 0.85}}>
              <Brand name="meta_color" h={54} />
              <div>
                <div style={{fontWeight: 800, fontSize: 30, color: INK}}>Meta Ads</div>
                <div style={{fontFamily: F.mono, fontSize: 22, color: K.mute}}>0 min lyoum</div>
              </div>
            </Sticker>
          </Abs>
        </div>
      )}
      {/* --- intensifier: split board, calls counter vs Meta Ads alone --- */}
      {split > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, split * 1.5)}}>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <path d="M540 560 V1660" stroke={INK} strokeWidth={3} strokeDasharray="4 14" strokeLinecap="round" opacity={0.5} pathLength={1} />
          </svg>
          {/* left: same sentence, 30 times */}
          {Array.from({length: 6}).map((_, i) => {
            const s = pop(t, 5.6 + i * 0.16, 12, 230);
            return (
              <Abs key={i} x={280 + ((i % 2) * 2 - 1) * 14} y={690 + i * 34} style={{transform: `scale(${s}) rotate(${(i % 3) - 1}deg)`, opacity: 0.55 + 0.09 * i}}>
                <Sticker r={26} style={{padding: '14px 22px'}}>
                  <div style={{fontWeight: 700, fontSize: 30, color: INK, whiteSpace: 'nowrap'}}>« Allo, nconfirmi m3ak… »</div>
                </Sticker>
              </Abs>
            );
          })}
          <Abs x={280} y={1180} style={{transform: `scale(${split})`}}>
            <div style={{width: 400, borderRadius: 30, background: '#E8B84A', border: OUTLINE, boxShadow: SOFT, padding: '22px 24px'}}>
              <div style={{fontFamily: F.mono, fontSize: 24, color: INK, textAlign: 'center'}}>APPELS / JOUR</div>
              <div style={{marginTop: 12, background: INK, borderRadius: 18, padding: '10px 0', display: 'flex', justifyContent: 'center', gap: 14}}>
                {String(n).padStart(2, '0')
                  .split('')
                  .map((d, i) => (
                    <div key={i} style={{width: 110, height: 150, borderRadius: 12, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 120, color: n >= 30 ? K.orange : INK, transform: `scale(${punch})`}}>
                      {d}
                    </div>
                  ))}
              </div>
              <div style={{marginTop: 12, display: 'flex', justifyContent: 'center', gap: 10}}>
                <IcPhone s={34} c={INK} />
                <span style={{fontWeight: 800, fontSize: 30, color: INK}}>{n >= 30 ? '30x' : `${n}x`}</span>
              </div>
            </div>
          </Abs>
          <Stamp x={280} y={1480} at={6.58} rot={-7} size={46}>
            30 appels / jour
          </Stamp>
          {/* right: Meta Ads dashboard alone, blinking alert */}
          <Abs x={800} y={1080} style={{transform: `scale(${pop(t, 5.6, 12)}) rotate(2deg)`}}>
            <Sticker w={420} h={560} style={{border: `4px solid ${blink > 0 ? `rgba(229,72,77,${0.4 + 0.6 * blink})` : INK}`, boxShadow: blink > 0 ? `0 0 ${40 * blink}px rgba(229,72,77,0.5), ${SOFT}` : SOFT}}>
              <div style={{padding: '22px 24px', display: 'flex', alignItems: 'center', gap: 14, borderBottom: '2px solid #EFE9DF'}}>
                <Brand name="meta_color" h={46} />
                <div style={{fontWeight: 800, fontSize: 32, color: INK}}>Ads Manager</div>
              </div>
              {['Campagne 1', 'Campagne 2', 'Retargeting'].map((c) => (
                <div key={c} style={{margin: '16px 22px 0', padding: '16px 18px', borderRadius: 14, background: '#FAF7F2', display: 'flex', alignItems: 'center', gap: 12}}>
                  <div style={{width: 16, height: 16, borderRadius: 8, background: '#C7C1B6'}} />
                  <div style={{fontWeight: 700, fontSize: 26, color: K.text}}>{c}</div>
                  <div style={{marginLeft: 'auto', fontFamily: F.mono, fontSize: 22, color: K.mute}}>—</div>
                </div>
              ))}
              <div style={{position: 'absolute', left: 22, right: 22, bottom: 22, display: 'flex', alignItems: 'center', gap: 14, background: K.red, borderRadius: 16, padding: '14px 18px', opacity: t > 7.4 ? 1 : 0.3}}>
                <IcAlert s={40} c="#fff" />
                <div style={{fontWeight: 800, fontSize: 28, color: '#fff'}}>Ma famma 7atta 7ad</div>
              </div>
            </Sticker>
          </Abs>
          <Abs x={800} y={735} style={{transform: `scale(${pop(t, 6.0, 10)})`}}>
            <div style={{width: 110, height: 110, borderRadius: 60, border: `4px dashed ${INK}`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.8}}>
              <span style={{fontWeight: 800, fontSize: 60, color: K.mute}}>?</span>
            </div>
          </Abs>
          <Stamp x={800} y={1480} at={7.98} rot={6} size={44} color={K.red}>
            <Pause s={40} c={K.red} /> Ads : en pause
          </Stamp>
        </div>
      )}
    </>
  );
};

/* ================= chapter 2 · solution 9.15–22.79 (real app, big) ================= */
const AW = 900, AC = 1250, ASC = AW / 1080, ATOP = 520;
const LOGOS: [string, number, number][] = [
  ['converty', 220, 9.62],
  ['woocommerce', 540, 9.85],
  ['shopify', 860, 10.08],
];
const Chapter2: React.FC = () => {
  const t = useT();
  // logos -> fly into the list
  const fly = ramp(t, 11.7, 12.35, 'inout');
  const app = pop(t, 11.75, 14, 140);
  // zoom on the filter bar (rehook)
  const zin = ramp(t, 14.8, 15.45, 'inout');
  const zout = ramp(t, 16.7, 17.05, 'inout');
  const zoom = 1 + 0.75 * zin * (1 - zout);
  // phases of the app content
  const ph = t < 15.1 ? 'list' : t < 16.8 ? 'filtA' : t < 18.35 ? 'filtB' : t < 19.6 ? 'dup' : t < 20.6 ? 'status' : 'sheet';
  const dupIn = ramp(t, 18.4, 18.7);
  const badge = pop(t, 18.92, 9);
  const conf = pop(t, 19.95, 10);
  const sheetUp = ramp(t, 20.6, 20.9);
  const tap = ramp(t, 21.45, 21.5) * (1 - ramp(t, 21.55, 21.65));
  const sheetDown = ramp(t, 21.62, 21.85, 'in');
  const steps: [string, number, string][] = [
    ['1. Pending', 17.75, K.orange],
    ['2. Doublon 24h', 18.4, K.red],
    ['3. Colis créé', 21.74, '#21A453'],
  ];
  return (
    <>
      {/* the three platforms */}
      {LOGOS.map(([n, x, at], i) => {
        const s = pop(t, at, 11);
        if (s <= 0 || fly >= 1) return null;
        const tx = lerp(x, 540, fly), ty = lerp(700, ATOP + 160, fly);
        return (
          <Abs key={n} x={tx} y={ty} style={{transform: `scale(${s * (1 - 0.7 * fly)}) rotate(${(i - 1) * 4 * (1 - fly)}deg)`, opacity: 1 - ramp(t, 12.2, 12.35)}}>
            <Sticker w={270} h={150} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Brand name={n} h={n === 'woocommerce' ? 44 : n === 'converty' ? 74 : 70} />
            </Sticker>
          </Abs>
        );
      })}
      {fly < 1 && t > 11.6 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - fly}}>
          {LOGOS.map(([n, x]) => (
            <path key={n} d={`M${x} 780 C ${x} 900, 540 820, 540 ${ATOP + 120}`} stroke={K.orange} strokeWidth={5} strokeDasharray="3 14" strokeLinecap="round" fill="none" />
          ))}
        </svg>
      )}
      {/* PayCoin E-com sticker stamp */}
      {t > 10.82 && (
        <Abs x={t < 11.75 ? 540 : lerp(540, 300, ramp(t, 11.75, 12.2))} y={t < 11.75 ? 1080 : lerp(1080, ATOP - 30, ramp(t, 11.75, 12.2))} style={{transform: `scale(${(1.3 - 0.3 * ramp(t, 10.82, 10.92)) * (t < 11.75 ? 1 : 1 - 0.35 * ramp(t, 11.75, 12.2))}) rotate(-3deg)`, zIndex: 20}}>
          <Sticker r={40} style={{padding: '20px 34px', display: 'flex', alignItems: 'center', gap: 18}}>
            <PayLogo size={84} />
            <div style={{fontWeight: 800, fontSize: 52, color: INK, whiteSpace: 'nowrap'}}>
              PayCoin <span style={{color: K.orange}}>E-com</span>
            </div>
          </Sticker>
        </Abs>
      )}
      {/* the real app: one list */}
      {app > 0 && (
        <div style={{position: 'absolute', left: (1080 - AW) / 2, top: ATOP, transform: `scale(${0.55 + 0.45 * app})`, transformOrigin: '50% 10%', opacity: Math.min(1, app * 1.4)}}>
          <div style={{width: AW, height: AC * ASC, borderRadius: 40, border: OUTLINE, boxShadow: '0 30px 60px rgba(11,20,48,0.18)', overflow: 'hidden', background: '#fff', position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${ASC * zoom})`, transformOrigin: `${zoom > 1 ? 240 : 0}px ${zoom > 1 ? 200 : 0}px`}}>
              {ph === 'list' && (
                <Sequence from={Math.round(11.6 * FPS)} layout="none">
                  <OffthreadVideo src={staticFile('app/list.mp4')} muted />
                </Sequence>
              )}
              {ph === 'filtA' && (
                <Sequence from={Math.round(15.1 * FPS)} layout="none">
                  <OffthreadVideo src={staticFile('app/filtA.mp4')} muted />
                </Sequence>
              )}
              {ph === 'filtB' && (
                <Sequence from={Math.round(16.8 * FPS)} layout="none">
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
                      <div style={{position: 'absolute', left: 10, top: y + 2, width: 1060, height: 336, borderRadius: 30, border: `6px solid ${K.red}`, opacity: Math.min(1, badge) * (0.75 + 0.25 * Math.sin((t - 18.9) * 9))}} />
                      <div style={{position: 'absolute', left: 330, top: y + 22, transform: `scale(${badge})`, transformOrigin: '0 50%', background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 32, padding: '6px 18px', borderRadius: 10}}>⚠ Doublon 24h</div>
                    </React.Fragment>
                  ))}
                </>
              )}
              {ph === 'status' && (
                <>
                  <Img src={staticFile('app/status.png')} />
                  <div style={{position: 'absolute', left: 676, top: 655, width: 330, height: 56, borderRadius: 12, border: `5px solid #21A453`, background: 'rgba(33,164,83,0.10)', transform: `scale(${conf})`}} />
                  <div style={{position: 'absolute', left: lerp(980, 860, ramp(t, 19.6, 19.9)), top: lerp(520, 668, ramp(t, 19.6, 19.9))}}>
                    <Cursor s={80} press={ramp(t, 19.9, 19.95) * (1 - ramp(t, 20.0, 20.1))} />
                  </div>
                </>
              )}
              {ph === 'sheet' && (
                <div style={{position: 'absolute', left: 0, top: -560, width: 1080, height: 1920}}>
                  <Img src={staticFile('app/pending.png')} style={{position: 'absolute', top: 560}} />
                  <div style={{position: 'absolute', inset: 0, top: 560, background: 'rgba(11,20,48,0.35)', opacity: sheetUp * (1 - sheetDown)}} />
                  <Img src={staticFile('app/sheet.png')} style={{position: 'absolute', top: 0, clipPath: 'inset(1000px 0 0 0)', transform: `translateY(${(1 - sheetUp) * 700 + sheetDown * 900}px)`}} />
                  {sheetDown < 1 && (
                    <div style={{position: 'absolute', left: lerp(1000, 820, ramp(t, 20.95, 21.4)), top: lerp(1800, 1530, ramp(t, 20.95, 21.4)) + sheetDown * 900}}>
                      <Cursor s={80} press={tap} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {/* 18 statuts · refresh 10s */}
      <Abs x={330} y={1640} style={{transform: `scale(${pop(t, 12.9, 10) * out(t, 14.7)})`}}>
        <Sticker r={40} bg={K.orange} style={{padding: '14px 30px', border: OUTLINE}}>
          <div style={{fontWeight: 800, fontSize: 44, color: '#fff', whiteSpace: 'nowrap'}}>18 statuts</div>
        </Sticker>
      </Abs>
      <Abs x={740} y={1640} style={{transform: `scale(${pop(t, 13.45, 10) * out(t, 14.7)})`}}>
        <Sticker r={40} style={{padding: '12px 26px', display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width={52} height={52} viewBox="0 0 24 24" style={{transform: `rotate(${(t - 13.45) * 300}deg)`}}>
            <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8 M4 4v4h4 M4 13a8 8 0 0 0 14.3 4.9L20 16 M20 20v-4h-4" stroke={K.orange} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          </svg>
          <div style={{fontWeight: 800, fontSize: 44, color: INK, whiteSpace: 'nowrap'}}>Refresh 10s</div>
        </Sticker>
      </Abs>
      <Stamp x={760} y={600} at={13.7} rot={7} size={50} until={14.65}>
        → 1 liste
      </Stamp>
      {/* rehook: filter chip */}
      <Abs x={760} y={1640} style={{transform: `scale(${pop(t, 15.0, 10) * out(t, 17.1)})`}}>
        <Sticker r={40} style={{padding: '12px 28px', display: 'flex', alignItems: 'center', gap: 14}}>
          <svg width={48} height={48} viewBox="0 0 24 24">
            <circle cx={12} cy={12} r={10} stroke={K.orange} strokeWidth={2.4} fill="none" />
            <circle cx={12} cy={12} r={5.5} stroke={K.orange} strokeWidth={2.4} fill="none" />
            <circle cx={12} cy={12} r={1.8} fill={K.orange} />
          </svg>
          <div style={{fontWeight: 800, fontSize: 44, color: INK, whiteSpace: 'nowrap'}}>
            Filtre : <span style={{color: K.orange}}>Pending</span>
          </div>
        </Sticker>
      </Abs>
      {/* body 2: 3 steps */}
      {t > 17.6 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 1610, display: 'flex', justifyContent: 'space-between'}}>
          {steps.map(([txt, at, c]) => {
            const on = t >= at;
            const s = on ? pop(t, at, 10) : 1;
            return (
              <div key={txt} style={{transform: `scale(${0.8 + 0.2 * s})`, opacity: on ? 1 : 0.35, display: 'flex', alignItems: 'center', gap: 10, background: on ? '#fff' : 'transparent', border: `3px ${on ? 'solid' : 'dashed'} ${on ? c : INK}`, borderRadius: 30, padding: '12px 20px', boxShadow: on ? SOFT : undefined}}>
                {txt.startsWith('3') ? <Check s={36} /> : txt.startsWith('2') ? <IcAlert s={36} /> : <div style={{width: 20, height: 20, borderRadius: 10, background: K.orange}} />}
                <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 32, color: INK, whiteSpace: 'nowrap'}}>{txt}</span>
              </div>
            );
          })}
        </div>
      )}
      <Stamp x={540} y={1480} at={18.95} rot={-6} size={44} color={K.red} until={19.55}>
        même numéro + produit
      </Stamp>
      {/* colis created automatically */}
      {t > 21.7 && (
        <Abs x={540} y={1020} style={{transform: `scale(${pop(t, 21.7, 10)}) rotate(-4deg)`}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
            <Colis w={330} label="#3111 · Insta Delivery" />
          </div>
        </Abs>
      )}
      <Stamp x={540} y={1290} at={21.78} rot={-8} size={64} color="#21A453">
        <Check s={60} /> Colis créé
      </Stamp>
    </>
  );
};

/* ================= chapter 3 · two options + CTA 22.79–end ================= */
const Chapter3: React.FC = () => {
  const t = useT();
  const s6out = out(t, 25.95, 0.3);
  const L = pop(t, 23.1, 12), R = pop(t, 23.95, 12);
  // tear-off calendar 1 -> 15 (ref vocab 2)
  const day = Math.max(1, Math.min(15, Math.floor(interpolate(t, [26.3, 27.25], [1, 15.99], clamp))));
  const flipP = t > 26.3 && t < 27.3 ? ((t - 26.3) * 14.7) % 1 : 1;
  const typed = 'ECOMTIPS'.slice(0, Math.max(0, Math.min(8, Math.floor((t - 28.95) / 0.07))));
  const plane = ramp(t, 29.8, 30.4, 'inout');
  return (
    <>
      {s6out > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: s6out}}>
          <Abs x={540} y={560} style={{transform: `scale(${pop(t, 22.95, 12)})`}}>
            <Sticker r={40} style={{padding: '16px 30px', display: 'flex', alignItems: 'center', gap: 14}}>
              <Colis w={80} label="" />
              <div style={{fontWeight: 800, fontSize: 40, color: INK}}>Commandetek</div>
            </Sticker>
          </Abs>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
            <path d="M480 620 C 400 720, 280 720, 280 820" stroke={K.orange} strokeWidth={6} fill="none" strokeDasharray="3 14" strokeLinecap="round" pathLength={1} opacity={ramp(t, 23.0, 23.1)} />
            <path d="M600 620 C 680 720, 800 720, 800 820" stroke={K.orange} strokeWidth={6} fill="none" strokeDasharray="3 14" strokeLinecap="round" opacity={ramp(t, 23.85, 23.95)} />
          </svg>
          {/* option 1 */}
          <Abs x={280} y={1180} style={{transform: `scale(${L}) rotate(-2deg)`}}>
            <Sticker w={460} h={720} style={{padding: 24}}>
              <div style={{fontFamily: F.mono, fontSize: 26, color: K.mute}}>OPTION 1</div>
              <div style={{fontWeight: 800, fontSize: 46, color: INK, marginTop: 4}}>CRM wahdek</div>
              <div style={{marginTop: 18, borderRadius: 18, border: `2px solid #EFE9DF`, overflow: 'hidden', height: 420, position: 'relative'}}>
                <Img src={staticFile('app/list.png')} style={{width: 410, position: 'absolute', top: -80}} />
              </div>
              <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 14}}>
                <Person s={52} />
                <span style={{fontWeight: 700, fontSize: 32, color: INK}}>Enti, b raha</span>
              </div>
            </Sticker>
          </Abs>
          {/* option 2 */}
          <Abs x={800} y={1180} style={{transform: `scale(${R}) rotate(2deg)`}}>
            <Sticker w={460} h={720} style={{padding: 24, border: `4px solid ${K.orange}`}}>
              <div style={{fontFamily: F.mono, fontSize: 26, color: K.orange}}>OPTION 2</div>
              <div style={{fontWeight: 800, fontSize: 46, color: INK, marginTop: 4}}>E-com Service</div>
              <div style={{marginTop: 22, display: 'flex', alignItems: 'center', gap: 16, background: '#FFF3EA', borderRadius: 18, padding: '18px 18px'}}>
                <Headset s={64} c={K.orange} />
                <div style={{fontWeight: 700, fontSize: 30, color: INK}}>L'équipe PayCoin tconfirmi</div>
              </div>
              {['#3111', '#3102', '#3101'].map((id, i) => (
                <div key={id} style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', borderRadius: 14, background: '#FAF7F2'}}>
                  <span style={{fontWeight: 800, fontSize: 30, color: INK}}>{id}</span>
                  <span style={{marginLeft: 'auto', transform: `scale(${pop(t, 24.4 + i * 0.25, 10)})`}}>
                    <Check s={40} />
                  </span>
                </div>
              ))}
              <div style={{position: 'absolute', left: 24, right: 24, bottom: 24, display: 'flex', alignItems: 'center', gap: 14, background: INK, borderRadius: 18, padding: '16px 18px', transform: `scale(${pop(t, 25.2, 10)})`}}>
                <Person s={40} c="#fff" />
                <span style={{fontWeight: 700, fontSize: 28, color: '#fff'}}>Enti →</span>
                <Brand name="meta_color" h={34} />
                <span style={{fontWeight: 700, fontSize: 28, color: '#fff'}}>Ads</span>
              </div>
            </Sticker>
          </Abs>
        </div>
      )}
      {/* CTA */}
      {t > 25.95 && (
        <>
          <Abs x={540} y={620} style={{transform: `scale(${pop(t, 26.0, 12)})`}}>
            <Sticker r={44} style={{padding: '22px 38px', display: 'flex', alignItems: 'center', gap: 20}}>
              <PayLogo size={96} />
              <div style={{fontWeight: 800, fontSize: 60, color: INK, whiteSpace: 'nowrap'}}>
                PayCoin <span style={{color: K.orange}}>E-com</span>
              </div>
            </Sticker>
          </Abs>
          {/* tear-off calendar */}
          <Abs x={330} y={1030} style={{transform: `scale(${pop(t, 26.15, 12)}) rotate(-3deg)`}}>
            <div style={{position: 'relative', width: 300, height: 320}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 24, background: '#fff', border: OUTLINE, boxShadow: SOFT, overflow: 'hidden'}}>
                <div style={{height: 74, background: day >= 15 ? K.orange : INK, color: '#fff', fontFamily: F.mono, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{day >= 15 ? 'PRO GROWTH' : 'JOUR'}</div>
                <div style={{height: 246, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 170, color: day >= 15 ? K.orange : INK, letterSpacing: -6}}>{day}</div>
              </div>
              {flipP < 1 && (
                <div style={{position: 'absolute', left: 0, right: 0, top: 74, height: 246, background: '#fff', border: OUTLINE, borderRadius: 18, transformOrigin: '100% 0', transform: `translate(${flipP * 160}px, ${-flipP * 140}px) rotate(${flipP * 40}deg)`, opacity: 1 - flipP, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 170, color: INK}}>
                  {Math.max(1, day - 1)}
                </div>
              )}
              <div style={{position: 'absolute', top: -12, left: 70, width: 22, height: 40, borderRadius: 10, background: INK}} />
              <div style={{position: 'absolute', top: -12, right: 70, width: 22, height: 40, borderRadius: 10, background: INK}} />
            </div>
          </Abs>
          {/* trial ticket */}
          <Abs x={760} y={1030} style={{transform: `scale(${pop(t, 27.46, 11)}) rotate(4deg)`}}>
            <div style={{width: 380, borderRadius: 26, background: K.orange, border: OUTLINE, boxShadow: SOFT, padding: '26px 26px', color: '#fff', position: 'relative'}}>
              <div style={{fontFamily: F.mono, fontSize: 26, opacity: 0.9}}>ESSAI GRATUIT</div>
              <div style={{fontWeight: 800, fontSize: 78, lineHeight: 1, marginTop: 8}}>15 jours</div>
              <div style={{fontWeight: 800, fontSize: 46, marginTop: 6}}>Pro Growth</div>
              <div style={{position: 'absolute', left: -22, top: '50%', width: 40, height: 40, borderRadius: 20, background: K.cream, border: OUTLINE, marginTop: -20}} />
              <div style={{position: 'absolute', right: -22, top: '50%', width: 40, height: 40, borderRadius: 20, background: K.cream, border: OUTLINE, marginTop: -20}} />
            </div>
          </Abs>
          <Stamp x={800} y={1250} at={28.14} rot={-9} size={56} color={INK}>
            blech
          </Stamp>
          {/* comment bar typing ECOMTIPS */}
          <Abs x={540} y={1500} style={{transform: `scale(${pop(t, 28.44, 12)})`}}>
            <Sticker w={920} h={150} r={75} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px'}}>
              <div style={{width: 96, height: 96, borderRadius: 48, background: '#EFE9DF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Person s={60} c={K.mute} />
              </div>
              <div style={{fontWeight: 800, fontSize: 60, color: typed ? INK : '#BDB6AA', letterSpacing: 2, whiteSpace: 'nowrap'}}>
                {typed || 'Ekteb commentaire…'}
                {typed.length > 0 && typed.length < 8 && <span style={{color: K.orange}}>|</span>}
              </div>
              <div style={{marginLeft: 'auto', width: 110, height: 110, borderRadius: 55, background: typed.length >= 8 ? K.orange : '#E7E1D7', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.12 * (ramp(t, 29.7, 29.75) * (1 - ramp(t, 29.8, 29.9)))})`}}>
                <svg width={56} height={56} viewBox="0 0 24 24">
                  <path d="M3 11.5 L21 3 L14 21 L11 13 Z" fill="#fff" />
                </svg>
              </div>
            </Sticker>
          </Abs>
          {/* paper plane flies off (ref vocab 10) */}
          {t > 29.8 && plane < 1 && (
            <>
              <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
                <path d="M930 1480 C 990 1380, 1040 1280, 1100 1160" stroke={K.orange} strokeWidth={5} strokeDasharray="3 14" strokeLinecap="round" fill="none" pathLength={1} strokeDashoffset={0} opacity={0.8} />
              </svg>
              <Abs x={lerp(930, 1100, plane)} y={lerp(1480, 1200, plane) - Math.sin(plane * Math.PI) * 120} style={{transform: `rotate(${-20 - plane * 20}deg)`}}>
                <svg width={90} height={90} viewBox="0 0 24 24">
                  <path d="M3 11.5 L21 3 L14 21 L11 13 Z" fill={K.orange} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
                </svg>
              </Abs>
            </>
          )}
          <Stamp x={540} y={1720} at={30.0} rot={-4} size={48} color={K.orange}>
            Ekteb « ECOMTIPS »
          </Stamp>
        </>
      )}
    </>
  );
};

/* ================= audio ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  // hook: phone ringing
  ['ring_office', 0.0, 0.5, 1.3],
  ['bubble_pop', 0.05, 0.25],
  ['pop_alert', 0.44, 0.4],
  ['buzz_short', 0.5, 0.15],
  ['ring_marimba', 2.0, 0.28, 1.0],
  ['bubble_pop', 2.04, 0.4],
  ['paper_quick', 3.2, 0.3, 0.5],
  ['check_box', 3.4, 0.3],
  ['check_box', 3.65, 0.3],
  ['check_box', 3.9, 0.3],
  ['tone_quick', 4.5, 0.3],
  // intensifier: fast ticking
  ['woosh_quick', 5.32, 0.35],
  ['tick_fast', 5.5, 0.4, 2.4],
  ...Array.from({length: 6}).map((_, i) => ['bubble_pop', 5.6 + i * 0.16, 0.15] as Cue),
  ['stamp_wood', 6.58, 0.55, 0.45],
  ['long_pop', 6.6, 0.3],
  ['msg_alert', 7.4, 0.35],
  ['stamp_soft', 7.98, 0.6, 0.5],
  ['tick_clock', 7.9, 0.3, 0.9],
  // dip 1
  ['woosh_air_deep', 8.85, 0.45, 1.0],
  // body 1: whoosh + pop
  ['bubble_pop', 9.62, 0.35],
  ['bubble_pop', 9.85, 0.35],
  ['bubble_pop', 10.08, 0.35],
  ['stamp_wood', 10.82, 0.5, 0.45],
  ['long_pop', 10.84, 0.35],
  ['woosh_quick', 11.7, 0.45],
  ['pop_alert', 12.3, 0.35],
  ['bubble_pop', 12.9, 0.35],
  ['tone_quick', 13.45, 0.3],
  ['stamp_soft', 13.7, 0.5, 0.5],
  // rehook: zoom + click
  ['woosh_quick', 14.78, 0.35],
  ['plastic_click', 15.9, 0.55],
  // body 2: alert + ding
  ['plastic_click', 17.6, 0.5],
  ['msg_alert', 18.4, 0.45],
  ['buzz_short', 18.92, 0.25],
  ['stamp_soft', 18.95, 0.4, 0.5],
  ['plastic_click', 19.92, 0.5],
  ['check_box', 19.98, 0.35],
  ['woosh_quick', 20.6, 0.25],
  ['plastic_click', 21.48, 0.5],
  ['stamp_wood', 21.78, 0.55, 0.45],
  ['ding_attn', 21.85, 0.45],
  // dip 2
  ['woosh_air_deep', 22.5, 0.4, 1.0],
  // payoff: smooth transition
  ['woosh_wind', 23.0, 0.25, 0.9],
  ['chime_quick', 23.1, 0.3],
  ['woosh_wind', 23.9, 0.25, 0.9],
  ['check_box', 24.4, 0.3],
  ['check_box', 24.65, 0.3],
  ['check_box', 24.9, 0.3],
  ['bubble_pop', 25.2, 0.3],
  // CTA: calendar, stamps, keyboard
  ['woosh_quick', 25.95, 0.35],
  ['long_pop', 26.0, 0.35],
  ['page_turn', 26.3, 0.35, 1.0],
  ['stamp_wood', 27.46, 0.45, 0.45],
  ['stamp_soft', 28.14, 0.55, 0.5],
  ['bubble_pop', 28.44, 0.3],
  ...Array.from({length: 8}).map((_, i) => ['type_soft', 28.95 + i * 0.07, 0.45] as Cue),
  ['plastic_click', 29.72, 0.45],
  ['woosh_quick', 29.8, 0.35],
  ['stamp_soft', 30.0, 0.4, 0.5],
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
export const Video: React.FC = () => {
  const t = useT();
  const ch = t < DIPS[0] ? 1 : t < DIPS[1] ? 2 : 3;
  // slow board push (one continuous board, the camera breathes)
  const breathe = 1 + 0.025 * Math.sin((t / DURATION) * Math.PI);
  return (
    <AbsoluteFill style={{background: K.cream, fontFamily: F.ui}}>
      <Paper />
      <AbsoluteFill style={{transform: `scale(${breathe})`}}>
        {ch === 1 && <Chapter1 />}
        {ch === 2 && <Chapter2 />}
        {ch === 3 && <Chapter3 />}
      </AbsoluteFill>
      <Labels />
      <Caption />
      <div style={{position: 'absolute', bottom: 64, width: 1080, textAlign: 'center', fontFamily: F.mono, fontSize: 26, color: '#B3AB9E', letterSpacing: 1}}>app.paycoin.uno</div>
      <Halftone />
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(f / FPS, [0, 0.5, 8.9, 9.15, 9.5, 22.5, 22.8, 23.1, 30.0, 31.3], [0.2, 0.24, 0.24, 0.1, 0.25, 0.25, 0.1, 0.27, 0.3, 0], clamp)} />
      <Sfx />
    </AbsoluteFill>
  );
};
