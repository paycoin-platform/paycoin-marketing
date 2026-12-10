import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile} from 'remotion';
import {Abs, Brand, IcAlert, IcPhone, IcRefresh, IcSend, PayLogo} from './kit';
import {DURATION, F, FPS, K, clamp, lerp, mix, ramp, spr, useT} from './theme';

/*
 * SCR-010 · "50 tab wala liste wahda?" — style: references/motion/digital-templates-pin-1125548131922616118
 * one idea = one hard cut, navy <-> cream alternation, one big data widget per scene,
 * caption top centre word by word with one keyword pill (orange instead of the reference yellow),
 * number rolls, row cascades, checklist ticks. No character (the widget takes its place).
 */

const B = [0, 5.05, 9.55, 17.65, 20.25, 24.45, 29.95, DURATION];
const NAVY = '#0A1329';
const NCARD = '#14213F';
const NLINE = '#22345C';
const CREAM = K.cream;
const INK = '#141B30';
const GREEN = '#1FA45B';
const SHADOW_D = '0 30px 70px rgba(0,0,0,0.45), 0 6px 16px rgba(0,0,0,0.25)';
const SHADOW_L = '0 26px 60px rgba(11,20,48,0.13), 0 6px 16px rgba(11,20,48,0.07)';

/* ref move 2: card pop-in = fade + 0.9 -> 1 in ~4 frames */
const pin = (t: number, at: number, d = 0.14) => ramp(t, at, at + d);
const popS = (t: number, at: number) => 0.9 + 0.1 * pin(t, at);
const shake = (t: number, a: number, b: number, amp = 6) => (t > a && t < b ? Math.sin(t * 75) * amp * (1 - ramp(t, b - 0.12, b)) : 0);
const roll = (t: number, a: number, b: number, from: number, to: number) => Math.round(interpolate(t, [a, b], [from, to], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)}));

const Pop: React.FC<{at: number; x: number; y: number; dy?: number; until?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, x, y, dy = 0, until = 99, children, style}) => {
  const t = useT();
  if (t < at || t > until) return null;
  const p = pin(t, at);
  return (
    <Abs x={x} y={y + (1 - p) * dy} style={{opacity: p, transform: `scale(${popS(t, at)})`, ...style}}>
      {children}
    </Abs>
  );
};

/* ================= caption: word by word + keyword pill (ref move 1) ================= */
type W = [string, number, ('pill' | 'red')?];
type Phrase = {at: number; end: number; w: W[]};
const PHRASES: Phrase[] = [
  {at: 0.0, end: 1.5, w: [['40 commande', 0.05, 'pill'], ['bin', 0.56], ['el site', 0.72], ['w', 1.06], ['WhatsApp,', 1.16]]},
  {at: 1.52, end: 2.86, w: [['el telifoun', 1.52], ['ma yosketch:', 2.2, 'pill']]},
  {at: 2.88, end: 5.05, w: [['50 tab', 2.88, 'red'], ['wala', 3.72], ['liste wahda?', 4.2, 'pill']]},
  {at: 5.1, end: 7.28, w: [['Ya sidi,', 5.1], ['bin', 5.62], ['el site,', 5.86], ['el chat', 6.3], ['w', 6.76], ['les appels,', 6.92, 'pill']]},
  {at: 7.3, end: 9.55, w: [['ma ta3rafch', 7.3], ['chkoun', 8.1], ['kalamt', 8.26], ['w chkoun', 8.66], ['mazel.', 8.84, 'pill']]},
  {at: 9.8, end: 11.58, w: [['PayCoin E-com', 9.8, 'pill'], ['tjama3lek', 10.3], ['les commandes', 11.06]]},
  {at: 11.6, end: 14.0, w: [['mte3', 11.6], ['Converty,', 11.88], ['WooCommerce', 12.5], ['w Shopify', 13.34]]},
  {at: 14.02, end: 14.78, w: [['fi', 14.02], ['liste wahda,', 14.14, 'pill']]},
  {at: 14.8, end: 17.65, w: [['b', 14.8], ['18 statuts', 15.0, 'pill'], ['w refresh', 16.0], ['kol', 16.52], ['10 secondes.', 16.68, 'pill']]},
  {at: 17.95, end: 20.25, w: [['W zid,', 17.95], ['ki', 18.24], ['tet3awed', 18.4, 'pill'], ['el commande,', 18.76], ['tnabbhek.', 19.26]]},
  {at: 20.45, end: 22.34, w: [['Nafs el noumrou', 20.45], ['w el produit', 20.88], ['fi', 21.44], ['24 se3a?', 21.68, 'pill']]},
  {at: 22.36, end: 24.45, w: [['Todherlek', 22.36], ['alerte', 23.18, 'red'], ['3al blasa.', 23.56]]},
  {at: 24.8, end: 27.24, w: [['Tnejem', 24.8], ['tjarreb', 25.18], ['15 youm Pro Growth', 25.36, 'pill'], ['blech,', 26.88]]},
  {at: 27.26, end: 29.95, w: [['wala', 27.26], ['tkhalli', 27.76], ['el Ecom service', 28.14, 'pill'], ['tetlha', 28.84], ['bel confirmation.', 29.2]]},
  {at: 30.0, end: 31.22, w: [['Ekteb', 30.0], ['ECOMTIPS', 30.54, 'pill']]},
  {at: 31.24, end: DURATION, w: [['wala', 31.24], ['eb3athelna', 31.48], ['message', 31.86, 'pill'], ['bech nfassroulek.', 32.3]]},
];

const Caption: React.FC<{dark: boolean}> = ({dark}) => {
  const t = useT();
  const ph = PHRASES.find((p) => t >= p.at && t < p.end);
  if (!ph) return null;
  const fin = dark ? '#FFFFFF' : INK;
  const ghost = dark ? '#5B6685' : '#B9B4AA';
  return (
    <div style={{position: 'absolute', left: 70, width: 940, top: 230, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', rowGap: 14, fontFamily: F.ui}}>
      {ph.w.map(([w, at, kind], i) => {
        if (t < at) return null;
        const p = ramp(t, at, at + 0.1);
        const base: React.CSSProperties = {fontSize: 62, fontWeight: 800, letterSpacing: -1, margin: '0 11px', whiteSpace: 'nowrap', display: 'inline-block'};
        if (kind) {
          const bg = kind === 'red' ? K.red : K.orange;
          const pp = ramp(t, at, at + 0.13);
          return (
            <span key={i} style={{...base, color: '#fff', background: bg, borderRadius: 14, padding: '2px 16px 6px', opacity: pp, transform: `scale(${0.88 + 0.12 * pp})`, boxShadow: `0 8px 24px ${bg}55`}}>
              {w}
            </span>
          );
        }
        return (
          <span key={i} style={{...base, color: mix(ghost, fin.length === 7 ? fin : '#FFFFFF', p), transform: `translateY(${(1 - p) * 4}px)`}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

const Label: React.FC<{y: number; at: number; dark?: boolean; children: React.ReactNode}> = ({y, at, dark, children}) => {
  const t = useT();
  return (
    <div style={{position: 'absolute', top: y, width: 1080, textAlign: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 28, letterSpacing: 5, color: dark ? '#7F8BAA' : '#9C968B', opacity: pin(t, at)}}>
      {children}
    </div>
  );
};

/* ================= small icons ================= */
const Check: React.FC<{s: number; on?: number}> = ({s, on = 1}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <rect x={1.5} y={1.5} width={21} height={21} rx={6} fill={mix('#E4E1DA', GREEN, on)} />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" strokeWidth={2.8} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${on} 1`} />
  </svg>
);
const Cursor: React.FC<{s?: number; press?: number}> = ({s = 80, press = 0}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{transform: `scale(${1 - press * 0.15})`, filter: 'drop-shadow(0 6px 10px rgba(11,20,48,0.35))'}}>
    <path d="M4 2.5l15 9.2-6.6 1.4 3.8 7.1-3 1.5-3.7-7.2L4.6 19z" fill="#fff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);
const Globe: React.FC<{s: number; c?: string}> = ({s, c = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={2} strokeLinecap="round">
    <circle cx={12} cy={12} r={9} />
    <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
  </svg>
);
const Headset: React.FC<{s: number; c?: string}> = ({s, c = '#fff'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke={c} strokeWidth={2.2} fill="none" />
    <rect x={2.5} y={13} width={5} height={7} rx={2} fill={c} />
    <rect x={16.5} y={13} width={5} height={7} rx={2} fill={c} />
    <path d="M19 20c0 1.5-2 2.5-5 2.5" stroke={c} strokeWidth={2} fill="none" />
  </svg>
);
const Clock: React.FC<{s: number; t: number; c?: string}> = ({s, t, c = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={9.5} fill="none" stroke={c} strokeWidth={2.2} />
    <path d={`M12 12 L${12 + 6 * Math.sin(t * 6)} ${12 - 6 * Math.cos(t * 6)}`} stroke={K.orange} strokeWidth={2.4} strokeLinecap="round" />
    <path d={`M12 12 L${12 + 4 * Math.sin(t * 0.8)} ${12 - 4 * Math.cos(t * 0.8)}`} stroke={c} strokeWidth={2.4} strokeLinecap="round" />
  </svg>
);
const Logo: React.FC<{name: string; h: number}> = ({name, h}) => <Brand name={name} h={h} />;

/* ================= S1 · hook (dark) 0–5.05 ================= */
const FAV = ['converty', 'woocommerce', 'shopify', 'whatsapp_color'];
const MESS = [
  [-250, -120, -6, 0.3], [180, -150, 5, 0.55], [-60, 40, -2, 0.8], [260, 60, 7, 1.0], [-280, 150, 4, 1.25], [40, -40, 9, 1.45],
  [150, 190, -5, 1.7], [-170, -10, 6, 1.95], [300, -60, -8, 2.2], [-40, 200, 3, 2.45], [90, 80, -7, 2.7], [-230, 60, -9, 2.95],
  [200, -20, 4, 3.2], [-110, -160, 8, 3.45], [10, 120, -4, 3.7], [-300, -40, 2, 3.95],
] as const;
const NAMES = ['Anis B.', 'Ines G.', 'Amal F.', 'Karim J.', 'Rim H.', 'Nour B.', 'Yassine D.', 'Sami T.'];

const S1: React.FC = () => {
  const t = useT();
  const n = t < 4.2 ? Math.max(1, Math.round(interpolate(t, [0.3, 3.44], [1, 50], {...clamp, easing: (x) => x * x}))) : 1;
  const snap = ramp(t, 4.2, 4.42, 'in');
  const clean = t >= 4.32;
  const winY = 1235;
  const tabW = Math.max(14, 820 / n);
  return (
    <>
      <Label y={470} at={0.05} dark>COMMANDES EL YOUM</Label>
      {/* hook counter card (ref "0 / 30") */}
      <Pop at={0.05} x={540} y={630}>
        <div style={{width: 640, height: 170, borderRadius: 30, background: NCARD, boxShadow: SHADOW_D, display: 'flex', alignItems: 'center', padding: '0 46px', gap: 26, fontFamily: F.ui}}>
          <div style={{fontSize: 120, fontWeight: 800, color: '#fff', letterSpacing: -3, width: 160}}>{roll(t, 0.1, 0.75, 0, 40)}</div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 34, fontWeight: 700, color: '#AEB8D3'}}>commandes / jour</div>
            <div style={{height: 14, borderRadius: 8, background: NLINE, marginTop: 16, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${ramp(t, 0.1, 0.75) * 100}%`, background: K.orange, borderRadius: 8}} />
            </div>
          </div>
        </div>
      </Pop>
      {/* browser window */}
      <Pop at={0.2} x={540} y={winY}>
        <div style={{width: 900, height: 820, borderRadius: 30, background: '#F4F2EE', boxShadow: SHADOW_D, overflow: 'hidden', position: 'relative', fontFamily: F.ui, transform: `translateX(${shake(t, 1.55, 2.85, 5)}px)`}}>
          {/* tab strip */}
          <div style={{height: 78, background: '#DCD8D0', display: 'flex', alignItems: 'flex-end', padding: '0 14px', gap: 2, position: 'relative'}}>
            {Array.from({length: n}).map((_, i) => (
              <div key={i} style={{width: clean ? 420 : tabW - 2, height: 56, borderRadius: '12px 12px 0 0', background: i === n - 1 ? '#F4F2EE' : '#EAE6DF', display: 'flex', alignItems: 'center', gap: 10, padding: '0 10px', overflow: 'hidden', flexShrink: 0}}>
                {clean ? (
                  <>
                    <PayLogo size={34} />
                    <span style={{fontWeight: 800, fontSize: 26, color: INK, whiteSpace: 'nowrap'}}>PayCoin E-com · Orders</span>
                  </>
                ) : (
                  <Logo name={FAV[i % 4]} h={Math.min(30, tabW - 8)} />
                )}
              </div>
            ))}
            {!clean && (
              <div style={{position: 'absolute', right: 16, top: 8, background: n >= 50 ? K.red : K.orange, color: '#fff', fontWeight: 800, fontSize: 28, borderRadius: 30, padding: '2px 16px', boxShadow: '0 4px 14px rgba(0,0,0,0.25)'}}>{n} tabs</div>
            )}
          </div>
          {/* address bar */}
          <div style={{height: 64, display: 'flex', alignItems: 'center', padding: '0 24px'}}>
            <div style={{flex: 1, height: 42, borderRadius: 22, background: '#fff', border: '2px solid #E2DED6', display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 24, color: '#8B93A7', fontFamily: F.mono}}>
              {clean ? 'app.paycoin.uno/orders' : t < 1.16 ? 'mystore.converty.shop/admin/orders' : t < 2.2 ? 'web.whatsapp.com' : 'admin.shopify.com/orders'}
            </div>
          </div>
          {/* chaos */}
          {!clean && (
            <div style={{position: 'absolute', left: 0, top: 142, width: 900, height: 678, opacity: 1 - snap, transform: `scale(${1 - 0.6 * snap})`}}>
              {MESS.filter((m) => t >= m[3]).map(([x, y, r, at], i) => {
                const p = pin(t, at, 0.1);
                return (
                  <div key={i} style={{position: 'absolute', left: 450 + x - 150, top: 330 + y - 50, width: 300, height: 100, borderRadius: 18, background: '#fff', boxShadow: '0 8px 20px rgba(11,20,48,0.15)', transform: `rotate(${r}deg) scale(${0.8 + 0.2 * p})`, opacity: p, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px'}}>
                    <Logo name={FAV[i % 4]} h={38} />
                    <div>
                      <div style={{fontWeight: 800, fontSize: 26, color: INK}}>#31{String(i + 2).padStart(2, '0')}</div>
                      <div style={{fontWeight: 600, fontSize: 20, color: '#8B93A7'}}>{NAMES[i % 8]}</div>
                    </div>
                    <div style={{marginLeft: 'auto', fontWeight: 800, fontSize: 30, color: K.orange}}>?</div>
                  </div>
                );
              })}
              {/* WhatsApp pings */}
              {[1.16, 1.3, 1.44].map((at, i) => {
                if (t < at) return null;
                const p = spr(t, at, 11, 220);
                return (
                  <div key={i} style={{position: 'absolute', left: [40, 520, 300][i], top: [40, 110, 520][i], transform: `scale(${p})`, background: '#DCF8C6', borderRadius: '24px 24px 24px 6px', padding: '14px 22px', boxShadow: '0 10px 24px rgba(11,20,48,0.2)', display: 'flex', alignItems: 'center', gap: 12}}>
                    <Logo name="whatsapp_color" h={40} />
                    <span style={{fontWeight: 700, fontSize: 28, color: INK, whiteSpace: 'nowrap'}}>{['Salam, commande?', 'Wselt?', 'Prix?'][i]}</span>
                  </div>
                );
              })}
              {/* phone that never stops */}
              {t >= 1.52 && (
                <div style={{position: 'absolute', left: 450 - 190, top: 250, width: 380, transform: `scale(${spr(t, 1.52, 11, 200)}) rotate(${shake(t, 1.6, 4.2, 3)}deg)`, background: INK, borderRadius: 30, padding: '22px 26px', boxShadow: '0 20px 40px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', gap: 20}}>
                  <div style={{width: 76, height: 76, borderRadius: 40, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <IcPhone s={44} c="#fff" />
                  </div>
                  <div>
                    <div style={{color: '#fff', fontWeight: 800, fontSize: 32}}>Appel entrant</div>
                    <div style={{color: '#AEB8D3', fontWeight: 700, fontSize: 26}}>x{Math.min(12, 1 + Math.floor((t - 1.52) * 3))} appels manqués</div>
                  </div>
                </div>
              )}
            </div>
          )}
          {/* snap: one clean table */}
          {clean && (
            <div style={{position: 'absolute', left: 30, top: 160, width: 840}}>
              <div style={{display: 'flex', fontWeight: 800, fontSize: 24, color: '#8B93A7', letterSpacing: 2, padding: '0 20px 14px'}}>
                <span style={{width: 150}}>ORDER</span>
                <span style={{flex: 1}}>CLIENT</span>
                <span style={{width: 110}}>SOURCE</span>
                <span style={{width: 200, textAlign: 'right'}}>STATUT</span>
              </div>
              {[
                ['#3111', 'Anis Belhaj', 'converty', 'Pending', '#B7791F', '#FDF0D5'],
                ['#3110', 'Ines Gharbi', 'shopify', 'Confirmed', '#1F8A4C', '#DDF4E6'],
                ['#3109', 'Karim Jlassi', 'woocommerce', 'Attempt 1', '#C2410C', '#FFE4D6'],
                ['#3108', 'Nour Bouazizi', 'converty', 'In Transit', '#2563EB', '#DCE8FF'],
                ['#3107', 'Yassine Dridi', 'shopify', 'Delivered', '#0F766E', '#D5F3EF'],
              ].map(([id, name, src, st, c, bg], i) => {
                const p = pin(t, 4.34 + i * 0.06, 0.12);
                return (
                  <div key={i} style={{height: 106, borderRadius: 18, background: '#fff', marginBottom: 14, display: 'flex', alignItems: 'center', padding: '0 20px', boxShadow: '0 4px 12px rgba(11,20,48,0.06)', opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
                    <span style={{width: 150, fontFamily: F.mono, fontSize: 30, fontWeight: 500, color: INK}}>{id}</span>
                    <span style={{flex: 1, fontWeight: 800, fontSize: 32, color: INK}}>{name}</span>
                    <span style={{width: 110}}>
                      <Logo name={src} h={src === 'woocommerce' ? 24 : 42} />
                    </span>
                    <span style={{width: 200, display: 'flex', justifyContent: 'flex-end'}}>
                      <span style={{background: bg, color: c, fontWeight: 800, fontSize: 24, borderRadius: 20, padding: '6px 16px', whiteSpace: 'nowrap'}}>● {st}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Pop>
    </>
  );
};

/* ================= S2 · intensifier (light) 5.05–9.55 ================= */
const SOURCES: [string, number, React.ReactNode][] = [
  ['Site', 5.86, <Globe s={44} />],
  ['WhatsApp', 6.3, <Logo name="whatsapp_color" h={46} />],
  ['Appels', 6.92, <IcPhone s={40} c={INK} />],
];
const ROWS2 = [
  ['Anis B.', 0, 5.95, -1.5, 12],
  ['Ines G.', 1, 6.4, 1.2, -8],
  ['Amal F.', 0, 6.6, 0.8, 18],
  ['Karim J.', 2, 6.98, -1, -14],
  ['Rim H.', 1, 7.15, 1.8, 6],
  ['Sami T.', 2, 7.35, -0.6, -4],
] as const;

const S2: React.FC = () => {
  const t = useT();
  const jit = shake(t, 8.84, 9.4, 4);
  return (
    <>
      {/* source chips */}
      {SOURCES.map(([name, at, ic], i) => (
        <Pop key={i} at={at} x={220 + i * 320} y={560} dy={20}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 26, padding: '20px 30px', boxShadow: SHADOW_L, fontFamily: F.ui, fontWeight: 800, fontSize: 36, color: INK}}>
            {ic}
            {name}
          </div>
        </Pop>
      ))}
      {/* messy sheet */}
      <Pop at={5.1} x={540} y={1180}>
        <div style={{width: 920, height: 900, borderRadius: 28, background: '#fff', boxShadow: SHADOW_L, overflow: 'hidden', fontFamily: F.ui, position: 'relative', transform: `translateX(${jit}px) rotate(${jit * 0.15}deg)`}}>
          <div style={{height: 92, background: '#1D7044', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 16, color: '#fff'}}>
            <div style={{width: 46, height: 46, borderRadius: 10, background: '#fff', color: '#1D7044', fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>X</div>
            <span style={{fontWeight: 800, fontSize: 32}}>commandes_final_v3.xlsx</span>
            <span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.16)', borderRadius: 20, padding: '6px 14px'}}>
              <Clock s={34} t={t} c="#fff" />
              <span style={{fontFamily: F.mono, fontSize: 28}}>{`00:${String(Math.min(59, 12 + Math.floor((t - 5.1) * 9))).padStart(2, '0')}`}</span>
            </span>
          </div>
          <div style={{display: 'flex', height: 64, alignItems: 'center', background: '#F1F3F1', borderBottom: '2px solid #DADFDB', fontWeight: 800, fontSize: 24, color: '#6B7280', letterSpacing: 2}}>
            <span style={{width: 70, textAlign: 'center'}}>#</span>
            <span style={{width: 330, paddingLeft: 20}}>CLIENT</span>
            <span style={{width: 220}}>SOURCE</span>
            <span style={{flex: 1}}>KALAMTOU?</span>
          </div>
          {ROWS2.map(([name, src, at, rot, dx], i) => {
            if (t < at) return null;
            const p = ramp(t, at, at + 0.22);
            const q = 7.72 + i * 0.16;
            const qm = pin(t, q, 0.12);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', height: 104, borderBottom: '2px solid #ECEFEC', fontSize: 34, fontWeight: 700, color: INK, opacity: Math.min(1, p * 2), transform: `translate(${dx * p}px, ${(1 - p) * -260}px) rotate(${rot}deg)`}}>
                <span style={{width: 70, textAlign: 'center', color: '#9CA3AF', fontSize: 26}}>{i + 2}</span>
                <span style={{width: 330, paddingLeft: 20}}>{name}</span>
                <span style={{width: 220, display: 'flex', alignItems: 'center', gap: 10}}>
                  {SOURCES[src][2]}
                </span>
                <span style={{flex: 1, display: 'flex', alignItems: 'center'}}>
                  {t >= q && (
                    <span style={{width: 58, height: 58, borderRadius: 30, background: i % 2 ? '#FFE4D6' : '#FDE2E1', color: i % 2 ? K.orange : K.red, fontWeight: 800, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * qm + (t > 8.84 ? 0.06 * Math.sin(t * 18 + i) : 0)})`, opacity: qm}}>?</span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </Pop>
    </>
  );
};

/* ================= S3 · body 1 (dark) 9.55–17.65 ================= */
const STORES: [string, number, number][] = [
  ['converty', 11.88, 230],
  ['woocommerce', 12.5, 540],
  ['shopify', 13.34, 850],
];
const STATUTS: [string, string][] = [
  ['Pending', '#F2B33D'], ['Attempt 1', '#FF8A3D'], ['Attempt 2', '#FF6A2B'], ['Attempt 3', '#E5484D'], ['Confirmed', '#1FA45B'], ['Rejected', '#D93636'],
  ['On Hold', '#E0A100'], ['Rescheduled', '#8B5CF6'], ['Duplicate', '#F43F5E'], ['Packed', '#A0784E'], ['Shipped', '#3B82F6'], ['In Transit', '#0EA5E9'],
  ['Out for delivery', '#06B6D4'], ['Delivered', '#10B981'], ['Returned', '#F97316'], ['Exchange', '#A855F7'], ['Cancelled', '#64748B'], ['Paid', '#F2B33D'],
];

const S3: React.FC = () => {
  const t = useT();
  const shrink = ramp(t, 14.8, 15.1, 'inout');
  const sc = lerp(1, 0.74, shrink);
  const fuse = ramp(t, 14.14, 14.45, 'in');
  const glow = t > 14.3 ? Math.max(0, 1 - (t - 14.3) / 0.6) : 0;
  const sweep = ramp(t, 16.98, 17.4, 'inout');
  return (
    <>
      {/* PayCoin E-com header */}
      <Pop at={9.8} x={540} y={520}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: F.ui}}>
          <PayLogo size={72} />
          <span style={{fontWeight: 800, fontSize: 46, color: '#fff', whiteSpace: 'nowrap'}}>PayCoin E-com</span>
        </div>
      </Pop>
      {/* real app list, big */}
      <Pop at={9.9} x={540} y={600 + (1060 * 0.82 * sc) / 2}>
        <div style={{position: 'relative'}}>
          <div style={{width: 1080 * 0.82 * sc, height: 1060 * 0.82 * sc, borderRadius: 40, overflow: 'hidden', boxShadow: `${SHADOW_D}, 0 0 0 ${6 * glow}px ${K.orange}`, background: '#fff', position: 'relative'}}>
            <Img src={staticFile('app/list.png')} style={{width: 1080 * 0.82 * sc, display: 'block'}} />
            {/* orders landing */}
            {STORES.map(([, at], i) => {
              const hl = t > at + 0.3 ? Math.max(0, 1 - (t - at - 0.3) / 0.5) : 0;
              return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: (238 + i * 0.0) * 0.82 * sc, height: 220 * 0.82 * sc, background: K.orange, opacity: hl * 0.18}} />;
            })}
            {/* refresh sweep */}
            {sweep > 0 && sweep < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: `${sweep * 110 - 10}%`, height: '12%', background: 'linear-gradient(180deg, rgba(255,94,0,0), rgba(255,94,0,0.22), rgba(255,94,0,0))'}} />}
          </div>
          {/* "1 liste" badge */}
          {t >= 14.2 && (
            <div style={{position: 'absolute', left: -24, top: -30, transform: `scale(${spr(t, 14.2, 10, 220)})`, background: K.orange, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 36, borderRadius: 18, padding: '8px 22px', boxShadow: '0 10px 26px rgba(255,94,0,0.45)'}}>1 liste</div>
          )}
          {/* refresh 10s chip */}
          {t >= 16.0 && (
            <div style={{position: 'absolute', right: -24, top: -34, transform: `scale(${spr(t, 16.0, 10, 220)})`, background: '#fff', borderRadius: 40, padding: '10px 22px 10px 12px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 10px 26px rgba(0,0,0,0.3)', fontFamily: F.ui}}>
              <div style={{position: 'relative', width: 58, height: 58}}>
                <svg width={58} height={58} style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg)'}}>
                  <circle cx={29} cy={29} r={25} stroke="#EEE" strokeWidth={6} fill="none" />
                  <circle cx={29} cy={29} r={25} stroke={K.orange} strokeWidth={6} fill="none" pathLength={1} strokeDasharray={`${ramp(t, 16.0, 16.98, 'inout')} 1`} strokeLinecap="round" />
                </svg>
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${ramp(t, 16.98, 17.4, 'inout') * 360}deg)`}}>
                  <IcRefresh s={30} c={INK} />
                </div>
              </div>
              <span style={{fontWeight: 800, fontSize: 34, color: INK}}>{t < 16.98 ? `${Math.max(1, 10 - Math.floor(ramp(t, 16.0, 16.98) * 10))}s` : 'Refresh'}</span>
            </div>
          )}
        </div>
      </Pop>
      {/* stores -> list */}
      {STORES.map(([name, at, x], i) => {
        if (t < at || fuse >= 1) return null;
        const p = pin(t, at);
        const fly = ramp(t, at + 0.05, at + 0.4, 'inout');
        return (
          <React.Fragment key={i}>
            <Abs x={lerp(x, 540, fuse)} y={lerp(1640, 1100, fuse)} style={{opacity: p * (1 - fuse), transform: `scale(${popS(t, at) * (1 - 0.6 * fuse)})`}}>
              <div style={{width: 280, height: 140, borderRadius: 28, background: '#fff', boxShadow: SHADOW_D, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Logo name={name} h={name === 'woocommerce' ? 62 : 80} />
              </div>
            </Abs>
            {fly > 0 && fly < 1 && (
              <Abs x={lerp(x, 540, fly)} y={lerp(1560, 900, fly)} style={{opacity: 1 - ramp(t, at + 0.3, at + 0.4), transform: `scale(${1 - 0.3 * fly})`}}>
                <div style={{background: '#fff', border: `4px solid ${K.orange}`, borderRadius: 18, padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 12, fontFamily: F.ui, fontWeight: 800, fontSize: 30, color: INK, boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
                  <Logo name={name} h={34} />#31{12 + i}
                </div>
              </Abs>
            )}
          </React.Fragment>
        );
      })}
      {/* 18 statuts grid */}
      {t >= 14.8 && (
        <>
          <div style={{position: 'absolute', top: 1405, width: 1080, textAlign: 'center', fontFamily: F.ui, opacity: pin(t, 14.85)}}>
            <span style={{fontWeight: 800, fontSize: 64, color: '#fff'}}>{roll(t, 14.9, 15.6, 0, 18)}</span>
            <span style={{fontWeight: 800, fontSize: 30, color: '#7F8BAA', letterSpacing: 5, marginLeft: 16}}>STATUTS</span>
          </div>
          <div style={{position: 'absolute', left: 60, top: 1500, width: 960, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center'}}>
            {STATUTS.map(([s, c], i) => {
              const p = pin(t, 15.0 + i * 0.04, 0.12);
              return (
                <span key={i} style={{opacity: p, transform: `scale(${0.85 + 0.15 * p})`, background: `${c}26`, border: `2px solid ${c}`, color: mix(c, '#FFFFFF', 0.35), fontFamily: F.ui, fontWeight: 800, fontSize: 27, borderRadius: 24, padding: '6px 18px', whiteSpace: 'nowrap'}}>
                  ● {s}
                </span>
              );
            })}
          </div>
        </>
      )}
    </>
  );
};

/* ================= S4 · rehook (light) 17.65–20.25 ================= */
const CW = 960;
const CS = CW / 1064;
const S4: React.FC = () => {
  const t = useT();
  const y1 = 780;
  const y2 = 1170;
  const alert = t >= 19.26;
  const flash = alert ? 0.55 + 0.45 * Math.cos((t - 19.26) * 14) : 0;
  const cur = ramp(t, 18.85, 19.2, 'inout');
  const cx = lerp(1060, 820, cur);
  const cy = lerp(1600, y2 + 40, cur);
  return (
    <>
      <Label y={520} at={17.95}>ORDERS · PAYCOIN E-COM</Label>
      <Pop at={17.95} x={540} y={y1}>
        <Img src={staticFile('app/card_orig.png')} style={{width: CW, display: 'block', filter: 'drop-shadow(0 18px 30px rgba(11,20,48,0.14))'}} />
      </Pop>
      <Pop at={18.76} x={540} y={y2} dy={80}>
        <div style={{position: 'relative', transform: alert ? `translateX(${shake(t, 19.26, 19.6, 6)}px)` : undefined}}>
          <Img src={staticFile('app/card_dup.png')} style={{width: CW, display: 'block', filter: 'drop-shadow(0 18px 30px rgba(11,20,48,0.14))'}} />
          {alert && <div style={{position: 'absolute', inset: -6, borderRadius: 40, border: `7px solid ${K.red}`, opacity: flash}} />}
        </div>
      </Pop>
      {/* same phone highlighted on both */}
      {alert &&
        [y1, y2].map((y, i) => (
          <div key={i} style={{position: 'absolute', left: 60 + 138 * CS, top: y - (342 * CS) / 2 + 128 * CS, width: 210 * CS, height: 54 * CS, borderRadius: 14, border: `5px solid ${K.red}`, opacity: pin(t, 19.3 + i * 0.08)}} />
        ))}
      {alert && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <path d={`M ${60 + 138 * CS - 20} ${y1 - (342 * CS) / 2 + 155 * CS} C ${40} ${y1 + 60}, ${40} ${y2 - 120}, ${60 + 138 * CS - 20} ${y2 - (342 * CS) / 2 + 155 * CS}`} stroke={K.red} strokeWidth={5} strokeDasharray="14 12" fill="none" opacity={pin(t, 19.4)} />
        </svg>
      )}
      {/* duplicate badge */}
      {alert && (
        <Abs x={540} y={y2 + 250} style={{transform: `scale(${spr(t, 19.26, 9, 230)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 46, borderRadius: 26, padding: '16px 34px', boxShadow: `0 14px 40px ${K.red}88`, opacity: 0.75 + 0.25 * flash}}>
            <IcAlert s={50} c="#fff" />
            <span>Commandet t3awdet!</span>
          </div>
        </Abs>
      )}
      {t >= 18.85 && (
        <Abs x={cx + 30} y={cy + 30}>
          <Cursor s={90} press={ramp(t, 19.18, 19.24) * (1 - ramp(t, 19.3, 19.4))} />
        </Abs>
      )}
    </>
  );
};

/* ================= S5 · body 2 (dark) 20.25–24.45 ================= */
const S5: React.FC = () => {
  const t = useT();
  const Row: React.FC<{at: number; k: string; a: React.ReactNode; b: React.ReactNode}> = ({at, k, a, b}) => {
    const on = t >= at;
    const p = pin(t, at, 0.12);
    return (
      <div style={{display: 'flex', alignItems: 'center', height: 132, margin: '0 30px', borderBottom: '2px solid #EFEDE8', position: 'relative'}}>
        <div style={{position: 'absolute', inset: '10px -14px', borderRadius: 20, background: '#FFE8DA', border: `3px solid ${K.orange}`, opacity: p}} />
        <span style={{position: 'relative', width: 200, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: '#8B93A7'}}>{k}</span>
        <span style={{position: 'relative', flex: 1, fontWeight: 800, fontSize: 38, color: INK, display: 'flex', alignItems: 'center', gap: 12}}>{a}</span>
        <span style={{position: 'relative', width: 70, textAlign: 'center', fontWeight: 800, fontSize: 52, color: K.orange, opacity: p, transform: `scale(${on ? spr(t, at, 9, 240) : 0})`}}>=</span>
        <span style={{position: 'relative', flex: 1, fontWeight: 800, fontSize: 38, color: INK, display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-end'}}>{b}</span>
      </div>
    );
  };
  const watch = <span style={{width: 46, height: 46, borderRadius: 12, background: '#1D6FE0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 28}}>⌚</span>;
  const ring = ramp(t, 21.68, 22.2, 'inout');
  return (
    <Pop at={20.45} x={540} y={1130}>
      <div style={{width: 940, borderRadius: 34, background: '#fff', boxShadow: SHADOW_D, overflow: 'hidden', fontFamily: F.ui}}>
        <div style={{height: 120, background: K.red, display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px', color: '#fff'}}>
          <div style={{width: 72, height: 72, borderRadius: 40, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.08 * Math.sin(t * 12)})`}}>
            <IcAlert s={46} />
          </div>
          <span style={{fontWeight: 800, fontSize: 44}}>Alerte Duplicate</span>
          <span style={{marginLeft: 'auto', background: 'rgba(255,255,255,0.22)', borderRadius: 18, padding: '6px 18px', fontWeight: 800, fontSize: 34}}>24h</span>
        </div>
        <div style={{display: 'flex', padding: '26px 30px 10px', fontFamily: F.mono, fontSize: 34, color: INK}}>
          <span style={{width: 200}} />
          <span style={{flex: 1}}>#3102</span>
          <span style={{width: 70}} />
          <span style={{flex: 1, textAlign: 'right', color: K.red}}>#3112</span>
        </div>
        <Row at={20.55} k="NOUMROU" a={<span style={{fontFamily: F.mono}}>2100100742</span>} b={<span style={{fontFamily: F.mono}}>2100100742</span>} />
        <Row at={21.08} k="PRODUIT" a={<>{watch}Montre</>} b={<>{watch}Montre</>} />
        <Row
          at={21.68}
          k="WA9T"
          a={<span style={{fontFamily: F.mono, fontSize: 32}}>22/11 12:20</span>}
          b={
            <>
              <svg width={52} height={52} style={{transform: 'rotate(-90deg)'}}>
                <circle cx={26} cy={26} r={21} stroke="#EEE" strokeWidth={7} fill="none" />
                <circle cx={26} cy={26} r={21} stroke={K.red} strokeWidth={7} fill="none" pathLength={1} strokeDasharray={`${ring * 0.9} 1`} />
              </svg>
              <span style={{color: K.red}}>&lt; 24h</span>
            </>
          }
        />
        {/* call attempts */}
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '30px 30px 10px', opacity: pin(t, 22.36)}}>
          <span style={{width: 200, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: '#8B93A7'}}>APPELS</span>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{width: 64, height: 64, borderRadius: 34, background: i === 0 ? K.orange : '#F1EEE8', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t >= 22.4 + i * 0.1 ? spr(t, 22.4 + i * 0.1, 10, 220) : 0})`}}>
              <IcPhone s={32} c={i === 0 ? '#fff' : '#B5AFA4'} />
            </span>
          ))}
          <span style={{fontWeight: 800, fontSize: 34, color: INK, marginLeft: 6}}>1 / 3</span>
        </div>
        {/* actions */}
        <div style={{display: 'flex', gap: 18, padding: '26px 30px 34px'}}>
          {[
            ['Confirm', GREEN, 23.18],
            ['Reject', K.red, 23.38],
            ['Reschedule', '#7C5CE0', 23.56],
          ].map(([l, c, at], i) => (
            <div key={i} style={{flex: 1, height: 100, borderRadius: 24, background: c as string, color: '#fff', fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pin(t, at as number), transform: `scale(${popS(t, at as number)})`}}>
              {l}
            </div>
          ))}
        </div>
      </div>
    </Pop>
  );
};

/* ================= S6 · payoff (light) 24.45–29.95 ================= */
const S6: React.FC = () => {
  const t = useT();
  const days = roll(t, 25.36, 25.95, 0, 15);
  const full = days >= 15;
  const blech = t >= 26.88;
  const right = t >= 27.26;
  const card: React.CSSProperties = {width: 460, height: 960, borderRadius: 34, background: '#fff', boxShadow: SHADOW_L, fontFamily: F.ui, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 30px', position: 'relative'};
  const tag = (s: string) => <div style={{fontWeight: 800, fontSize: 26, letterSpacing: 5, color: '#9C968B', marginBottom: 30}}>{s}</div>;
  return (
    <>
      <Pop at={24.8} x={295} y={1100}>
        <div style={{...card, border: full ? `4px solid ${K.gold}` : '4px solid transparent', opacity: right ? lerp(1, 0.6, ramp(t, 27.26, 27.5)) : 1}}>
          {tag('OPTION 1')}
          <PayLogo size={110} />
          <div style={{fontWeight: 800, fontSize: 44, color: INK, marginTop: 22}}>Pro Growth</div>
          <div style={{display: 'flex', alignItems: 'baseline', marginTop: 50}}>
            <span style={{fontWeight: 800, fontSize: 190, letterSpacing: -6, color: full ? K.gold : INK, lineHeight: 1}}>{days}</span>
            <span style={{fontWeight: 800, fontSize: 44, color: '#8B93A7', marginLeft: 10}}>youm</span>
          </div>
          <div style={{width: '100%', height: 18, borderRadius: 10, background: '#EFEDE8', marginTop: 34, overflow: 'hidden'}}>
            <div style={{width: `${(days / 15) * 100}%`, height: '100%', background: full ? K.gold : K.orange, borderRadius: 10}} />
          </div>
          {blech && (
            <div style={{marginTop: 70, transform: `scale(${1.3 - 0.3 * ramp(t, 26.88, 27.0)}) rotate(-4deg)`, background: K.orange, color: '#fff', fontWeight: 800, fontSize: 66, borderRadius: 22, padding: '12px 40px', boxShadow: '0 14px 34px rgba(255,94,0,0.45)'}}>BLECH</div>
          )}
          {blech && <div style={{marginTop: 22, fontFamily: F.mono, fontSize: 32, color: '#8B93A7', opacity: pin(t, 27.0)}}>0 DT · 15 jours</div>}
        </div>
      </Pop>
      <Pop at={24.8} x={785} y={1100}>
        <div style={{...card, opacity: right ? 1 : 0.45, border: right ? `4px solid ${K.orange}` : '4px solid transparent'}}>
          {tag('OPTION 2')}
          <div style={{width: 110, height: 110, borderRadius: 60, background: K.orange, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Headset s={62} />
          </div>
          <div style={{fontWeight: 800, fontSize: 44, color: INK, marginTop: 22}}>E-com Service</div>
          {/* team */}
          <div style={{display: 'flex', marginTop: 44}}>
            {['#FF5E00', '#0A1329', '#F2B33D'].map((c, i) => (
              <div key={i} style={{width: 92, height: 92, borderRadius: 50, background: c, border: '5px solid #fff', marginLeft: i ? -22 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${t >= 27.76 + i * 0.08 ? spr(t, 27.76 + i * 0.08, 10, 220) : 0})`}}>
                <Headset s={46} />
              </div>
            ))}
          </div>
          <div style={{fontWeight: 700, fontSize: 30, color: '#8B93A7', marginTop: 16, opacity: pin(t, 28.84)}}>l'équipe tetlha</div>
          <div style={{alignSelf: 'stretch', marginTop: 50, display: 'flex', flexDirection: 'column', gap: 22}}>
            {[
              ['Confirmation', 29.2],
              ['Livraison', 29.5],
            ].map(([l, at], i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, background: '#F7F5F1', borderRadius: 20, padding: '18px 22px', opacity: right ? 1 : 0.5}}>
                <Check s={50} on={ramp(t, at as number, (at as number) + 0.15)} />
                <span style={{fontWeight: 800, fontSize: 36, color: t >= (at as number) ? INK : '#A8A29A'}}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </Pop>
      {t >= 27.26 && (
        <Abs x={540} y={1100} style={{transform: `scale(${spr(t, 27.26, 10, 220)})`}}>
          <div style={{width: 110, height: 110, borderRadius: 60, background: NAVY, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW_L, border: `5px solid ${CREAM}`}}>wala</div>
        </Abs>
      )}
    </>
  );
};

/* ================= S7 · CTA (dark) 29.95–34.2 ================= */
const S7: React.FC = () => {
  const t = useT();
  const word = 'ECOMTIPS';
  const n = Math.max(0, Math.min(8, Math.floor((t - 30.54) / 0.07) + 1));
  const done = t >= 31.12;
  const bump = done ? 1 + 0.08 * (1 - ramp(t, 31.12, 31.4)) : 1;
  return (
    <>
      <Pop at={30.0} x={540} y={600}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: F.ui}}>
          <PayLogo size={120} />
          <span style={{fontWeight: 800, fontSize: 60, color: '#fff', whiteSpace: 'nowrap'}}>PayCoin E-com</span>
        </div>
      </Pop>
      <Label y={800} at={30.0} dark>EKTEB FEL COMMENTAIRE</Label>
      <Pop at={30.4} x={540} y={980}>
        <div style={{transform: `scale(${bump})`, width: 780, height: 210, borderRadius: 36, background: K.orange, boxShadow: `0 0 ${done ? 90 : 30}px rgba(255,94,0,${done ? 0.6 : 0.3}), 0 24px 50px rgba(0,0,0,0.4)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 130, color: '#fff', letterSpacing: 4}}>
          {word.slice(0, t >= 30.54 ? n : 0)}
          {!done && <span style={{width: 8, height: 110, background: '#fff', marginLeft: 8, opacity: Math.floor(t * 4) % 2 ? 1 : 0.2}} />}
        </div>
      </Pop>
      <Label y={1130} at={31.12} dark>
        WALA
      </Label>
      <Pop at={31.48} x={540} y={1330} dy={40}>
        <div style={{width: 760, height: 170, borderRadius: 34, background: '#fff', boxShadow: SHADOW_D, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 26, fontFamily: F.ui, position: 'relative'}}>
          <div style={{width: 110, height: 110, borderRadius: 60, background: K.orange, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <IcSend s={56} />
          </div>
          <div>
            <div style={{fontWeight: 800, fontSize: 44, color: INK}}>Message</div>
            <div style={{fontWeight: 700, fontSize: 30, color: '#8B93A7'}}>→ PayCoin E-com</div>
          </div>
          {t >= 32.3 && (
            <div style={{marginLeft: 'auto', background: '#F1EEE8', borderRadius: 30, padding: '16px 22px', display: 'flex', gap: 10, opacity: pin(t, 32.3)}}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{width: 16, height: 16, borderRadius: 8, background: '#8B93A7', transform: `translateY(${Math.sin(t * 10 - i) * 5}px)`}} />
              ))}
            </div>
          )}
          {t >= 31.86 && (
            <div style={{position: 'absolute', left: 104, top: 18, width: 46, height: 46, borderRadius: 24, background: K.red, color: '#fff', fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${spr(t, 31.86, 9, 240)})`, border: '4px solid #fff'}}>1</div>
          )}
        </div>
      </Pop>
    </>
  );
};

/* ================= sound ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  // S1
  ['woosh_quick', 0.0, 0.5, 0.8],
  ['tick_fast', 0.1, 0.45, 0.65],
  ...[0.3, 0.55, 0.8, 1.0, 1.25, 1.45, 1.7, 1.95, 2.2, 2.45, 2.7, 2.95, 3.2, 3.45, 3.7, 3.95].map((a) => ['plastic_click', a, 0.35] as Cue),
  ['bubble_pop', 0.05, 0.5],
  ['msg_alert', 1.16, 0.55],
  ['ring_office', 1.52, 0.6],
  ['bubble_pop', 2.2, 0.5],
  ['bubble_pop', 2.88, 0.45],
  ['woosh_air_deep', 4.15, 0.75, 1.0],
  ['snap_tap', 4.32, 0.7],
  // S2
  ['woosh_quick', 5.05, 0.6, 0.8],
  ['tick_clock', 5.1, 0.25, 4.4],
  ['pop_alert', 5.86, 0.6],
  ['msg_alert', 6.3, 0.55],
  ['ring_office', 6.92, 0.45],
  ['bubble_pop', 6.92, 0.45],
  ...[0, 1, 2, 3, 4, 5].map((i) => ['pop_alert', 7.72 + i * 0.16, 0.3] as Cue),
  ['buzz_short', 8.84, 0.35, 0.6],
  // S3
  ['woosh_quick', 9.55, 0.6, 0.8],
  ['long_pop', 9.8, 0.6],
  ['plastic_click', 11.88, 0.8],
  ['woosh_quick', 11.95, 0.3, 0.5],
  ['plastic_click', 12.5, 0.8],
  ['woosh_quick', 12.57, 0.3, 0.5],
  ['plastic_click', 13.34, 0.8],
  ['woosh_quick', 13.41, 0.3, 0.5],
  ['woosh_air_deep', 14.1, 0.5, 0.8],
  ['snap_tap', 14.2, 0.6],
  ['tick_fast', 14.9, 0.4, 0.7],
  ...[0, 3, 6, 9, 12, 15].map((i) => ['type_soft', 15.0 + i * 0.04, 0.3] as Cue),
  ['plastic_click', 16.0, 0.6],
  ['snap_tap', 16.98, 0.6],
  // S4
  ['woosh_quick', 17.65, 0.6, 0.8],
  ['long_pop', 17.95, 0.5],
  ['woosh_quick', 18.76, 0.45, 0.6],
  ['plastic_click', 19.2, 0.7],
  ['chime_crystal', 19.26, 0.6, 1.4],
  // S5
  ['woosh_quick', 20.25, 0.6, 0.8],
  ['pop_alert', 20.45, 0.7],
  ['bubble_pop', 20.55, 0.5],
  ['bubble_pop', 21.08, 0.5],
  ['bubble_pop', 21.68, 0.5],
  ['check_box', 22.4, 0.5],
  ['ding_attn', 23.18, 0.5, 1.2],
  ['plastic_click', 23.38, 0.6],
  ['plastic_click', 23.56, 0.6],
  // S6
  ['woosh_quick', 24.45, 0.6, 0.8],
  ['long_pop', 24.8, 0.5],
  ['tick_fast', 25.36, 0.45, 0.6],
  ['chime_bell', 26.88, 0.55, 1.6],
  ['woosh_quick', 27.26, 0.45, 0.6],
  ['bubble_pop', 27.76, 0.4],
  ['check_box', 29.2, 0.7],
  ['check_box', 29.5, 0.7],
  // S7
  ['woosh_quick', 29.95, 0.6, 0.8],
  ['long_pop', 30.0, 0.55],
  ...Array.from({length: 8}).map((_, i) => ['type_soft', 30.54 + i * 0.07, 0.45] as Cue),
  ['bubble_pop', 31.12, 0.55],
  ['pop_alert', 31.48, 0.6],
  ['bubble_pop', 31.86, 0.5],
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
export const Video: React.FC = () => {
  const t = useT();
  const i = Math.max(0, B.findIndex((b, k) => t >= b && t < B[k + 1]));
  const dark = i % 2 === 0;
  const Scene = SCENES[i];
  return (
    <AbsoluteFill style={{background: dark ? NAVY : CREAM, fontFamily: F.ui}}>
      <div style={{position: 'absolute', top: 96, width: 1080, textAlign: 'center', fontFamily: F.mono, fontSize: 26, color: dark ? '#4A5578' : '#B3AB9E'}}>app.paycoin.uno</div>
      <Scene />
      <Caption dark={dark} />
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(f / FPS, [0, 0.4, 32.6, DURATION], [0.22, 0.26, 0.28, 0], clamp)} />
      <Sfx />
    </AbsoluteFill>
  );
};
