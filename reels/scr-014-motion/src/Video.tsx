import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {F, FPS, K, SHADOW, clamp, lerp, ramp, spr, useT} from './theme';
import {Abs, AppShot, Bill, Brand, Btn, Card, Coin, Conn, IcAlert, IcComment, IcDoc, IcPhone, IcRefresh, IcSend, IcStore, PayLogo, Swoosh, Words, drift, drop} from './kit';

/* Scene cuts (seconds on the voice clock). Blur dips at 12.30 and 25.62, hard cuts elsewhere. */
const S = {s2: 4.62, s3: 8.95, s4: 12.3, s5: 15.3, s6: 20.05, s7: 25.62};
const DIPS = [S.s4, S.s7];

/* pseudo random */
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ================= small UI pieces ================= */
const Dots = () => (
  <div style={{display: 'flex', gap: 8, padding: '16px 20px'}}>
    {['#FF6159', '#FFBD2E', '#28C940'].map((c) => (
      <div key={c} style={{width: 14, height: 14, borderRadius: 14, background: c}} />
    ))}
  </div>
);

const ShopWin: React.FC<{w?: number}> = ({w = 300}) => (
  <Card w={w} h={w * 1.1}>
    <div style={{background: '#F1ECE4', height: 46}}>
      <Dots />
    </div>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, paddingTop: 26}}>
      <div style={{width: 110, height: 110, borderRadius: 28, background: '#FFF0E6', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <IcStore s={70} c={K.orange} />
      </div>
      <div style={{fontWeight: 800, fontSize: 34, color: K.ink}}>Boutique</div>
      <div style={{background: K.orange, color: '#fff', fontWeight: 700, fontSize: 22, padding: '10px 26px', borderRadius: 30}}>Commander</div>
    </div>
  </Card>
);

const WaWin: React.FC<{w?: number}> = ({w = 300}) => (
  <Card w={w} h={w * 1.1}>
    <div style={{background: '#128C7E', height: 72, display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px'}}>
      <Brand name="whatsapp_white" h={40} />
      <div style={{color: '#fff', fontWeight: 800, fontSize: 28}}>WhatsApp</div>
    </div>
    <div style={{background: '#EFE7DD', position: 'absolute', top: 72, left: 0, right: 0, bottom: 0, padding: 18, display: 'flex', flexDirection: 'column', gap: 12}}>
      <div style={{alignSelf: 'flex-start', background: '#fff', borderRadius: 16, padding: '10px 14px', fontSize: 21, fontWeight: 600, color: K.text, maxWidth: '85%'}}>Salem, n7eb ncommandi</div>
      <div style={{alignSelf: 'flex-end', background: '#DCF8C6', borderRadius: 16, padding: '10px 14px', fontSize: 21, fontWeight: 600, color: K.text, maxWidth: '80%'}}>Ahla! Ism w num?</div>
      <div style={{alignSelf: 'flex-start', background: '#fff', borderRadius: 16, padding: '10px 14px', fontSize: 21, fontWeight: 600, color: K.text}}>2 pièces 🙏</div>
    </div>
  </Card>
);

const CallWin: React.FC<{w?: number; t: number; at: number}> = ({w = 300, t, at}) => (
  <Card w={w} h={w * 1.1}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 40, gap: 14}}>
      <div style={{position: 'relative', width: 130, height: 130}}>
        {[0, 1].map((k) => {
          const p = ((((t - at) * 1.1 + k * 0.5) % 1) + 1) % 1;
          return <div key={k} style={{position: 'absolute', inset: 0, borderRadius: 130, border: `4px solid ${K.wa}`, transform: `scale(${1 + p * 0.5})`, opacity: 1 - p}} />;
        })}
        <div style={{position: 'absolute', inset: 0, borderRadius: 130, background: K.wa, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${Math.sin(t * 30) * 8}deg)`}}>
          <IcPhone s={70} c="#fff" />
        </div>
      </div>
      <div style={{fontWeight: 800, fontSize: 30, color: K.ink}}>Appel entrant</div>
      <div style={{display: 'flex', gap: 28}}>
        <div style={{width: 64, height: 64, borderRadius: 64, background: K.red, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(135deg)'}}>
          <IcPhone s={34} c="#fff" />
        </div>
        <div style={{width: 64, height: 64, borderRadius: 64, background: K.wa, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <IcPhone s={34} c="#fff" />
        </div>
      </div>
    </div>
  </Card>
);

const ExcelWin: React.FC<{w?: number}> = ({w = 340}) => (
  <Card w={w} h={w * 0.82} r={24}>
    <div style={{background: K.excel, height: 58, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px'}}>
      <div style={{width: 34, height: 34, borderRadius: 6, background: '#fff', color: K.excel, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>X</div>
      <div style={{color: '#fff', fontWeight: 700, fontSize: 22}}>commandes.xlsx</div>
    </div>
    <svg width={w} height={w * 0.82 - 58}>
      {Array.from({length: 7}).map((_, r) => (
        <line key={'r' + r} x1={0} x2={w} y1={r * 32 + 4} y2={r * 32 + 4} stroke="#D7DDD8" strokeWidth={2} />
      ))}
      {[0.22, 0.55, 0.8].map((c) => (
        <line key={c} x1={w * c} x2={w * c} y1={0} y2={230} stroke="#D7DDD8" strokeWidth={2} />
      ))}
      {Array.from({length: 6}).map((_, r) =>
        [0.03, 0.25, 0.58, 0.83].map((c, j) => <rect key={r + '-' + j} x={w * c} y={r * 32 + 14} width={w * (j === 1 ? 0.24 : 0.12) * (0.6 + rnd(r * 4 + j) * 0.4)} height={11} rx={4} fill={r === 0 ? '#9CB7A6' : '#C9D2CC'} />),
      )}
    </svg>
  </Card>
);

type NotifKind = 'wa' | 'shop' | 'call';
const Notif: React.FC<{kind: NotifKind; title: string; sub: string}> = ({kind, title, sub}) => (
  <Card w={600} h={112} r={28}>
    <div style={{display: 'flex', alignItems: 'center', gap: 20, height: '100%', padding: '0 22px'}}>
      <div style={{width: 68, height: 68, borderRadius: 18, flex: 'none', background: kind === 'wa' ? K.wa : kind === 'shop' ? K.orange : K.red, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {kind === 'wa' ? <Brand name="whatsapp_white" h={40} /> : kind === 'shop' ? <IcStore s={44} c="#fff" /> : <IcPhone s={40} c="#fff" />}
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0}}>
        <div style={{fontWeight: 800, fontSize: 27, color: K.ink}}>{title}</div>
        <div style={{fontWeight: 500, fontSize: 23, color: K.mute, whiteSpace: 'nowrap'}}>{sub}</div>
      </div>
      <div style={{marginLeft: 'auto', fontSize: 20, color: K.mute, fontWeight: 600}}>now</div>
    </div>
  </Card>
);

/** a card that drops in at `at` then floats */
const Drop: React.FC<{x: number; y: number; at: number; rot?: number; seed?: number; amp?: number; children: React.ReactNode}> = ({x, y, at, rot = 0, seed = 0, amp = 1, children}) => {
  const t = useT();
  if (t < at) return null;
  const d = drop(t, at);
  return (
    <Abs x={x} y={y} style={{opacity: d.opacity, transform: `scale(${d.s}) rotate(${rot}deg) ${drift(t, seed, amp)}`}}>
      {children}
    </Abs>
  );
};

/* flying money: bills + coins from a point */
const Money: React.FC<{x: number; y: number; at: number; n: number; seed: number; up?: boolean}> = ({x, y, at, n, seed, up}) => {
  const t = useT();
  if (t < at) return null;
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const t0 = at + i * 0.045;
        const dt = t - t0;
        if (dt < 0 || dt > 1.9) return null;
        const r1 = rnd(seed + i), r2 = rnd(seed + i * 3.1), r3 = rnd(seed + i * 7.7);
        let px: number, py: number;
        if (up) {
          px = x + (r1 - 0.5) * 120 + Math.sin(dt * 4 + i) * 40 + (r1 - 0.5) * 300 * dt;
          py = y - (380 + r2 * 260) * dt - 120 * dt * dt;
        } else {
          const vx = (r1 - 0.5) * 1150;
          const vy = -(450 + r2 * 520);
          px = x + vx * dt;
          py = y + vy * dt + 0.5 * 2100 * dt * dt;
        }
        const op = Math.min(1, dt * 8) * (1 - ramp(t, t0 + 1.3, t0 + 1.8));
        const isCoin = i % 3 === 2;
        return (
          <Abs key={i} x={px} y={py} style={{opacity: op, transform: `rotate(${(r3 - 0.5) * 70 + dt * (r3 - 0.5) * 420}deg) scale(${0.75 + r2 * 0.4})`, filter: 'drop-shadow(0 10px 14px rgba(11,20,48,0.18))'}}>
            {isCoin ? <Coin s={78} /> : <Bill w={160} />}
          </Abs>
        );
      })}
    </>
  );
};

/* ================= scenes ================= */

/* 1 · Hook 0–4.62: Meta Ads drops dinars, they scatter between WhatsApp, calls and the shop */
const S1: React.FC = () => {
  const t = useT();
  const shake = t > 2.85 && t < 3.4 ? Math.sin(t * 60) * 7 * (1 - ramp(t, 2.85, 3.4)) : 0;
  return (
    <>
      <Conn d="M 540 520 C 540 600, 190 600, 190 700" at={0.85} dashed />
      <Conn d="M 540 520 L 540 730" at={1.4} dashed />
      <Conn d="M 540 520 C 540 600, 890 600, 890 700" at={1.85} dashed />
      <Drop x={190} y={880} at={1.02} rot={-3} seed={1}>
        <ShopWin w={330} />
      </Drop>
      <Drop x={540} y={915} at={1.56} rot={1.5} seed={2}>
        <WaWin w={330} />
      </Drop>
      <Drop x={890} y={880} at={1.98} rot={3} seed={3}>
        <CallWin w={330} t={t} at={1.98} />
      </Drop>
      <Btn x={540} y={410} at={0.05} size={220} seed={0.5} style={{transform: `rotate(${shake}deg)`}}>
        <Brand name="meta_color" h={118} />
      </Btn>
      {t > 0.3 && <div style={{position: 'absolute', top: 535, width: 1080, textAlign: 'center', fontFamily: F.ui, fontWeight: 700, fontSize: 30, letterSpacing: 2, color: K.mute, opacity: ramp(t, 0.3, 0.6)}}>META ADS</div>}
      <Money x={540} y={430} at={2.9} n={16} seed={11} />
      <Words
        y={1330}
        size={74}
        toks={[
          {w: 'Commandet', at: 0.16, b: true},
          {w: 'tdhi3', at: 0.54},
          '\n',
          {w: '=', at: 2.6, c: K.mute},
          {w: 'Flous', at: 2.9, b: true, c: K.orange},
          {w: 'pub', at: 3.3, b: true, c: K.orange},
          {w: 'mchet!', at: 3.52, b: true, c: K.orange},
        ]}
      />
      <Swoosh x0={300} x1={900} y={1545} at={3.95} hold={0.3} />
    </>
  );
};

/* 2 · Intensifier 4.62–8.95: ads budget counter climbs, screen floods with notifications, Excel, phone rings */
const S2: React.FC = () => {
  const t = useT();
  const glide = ramp(t, S.s2, S.s2 + 0.5);
  const mx = lerp(540, 150, glide), my = lerp(410, 205, glide), ms = lerp(1, 0.6, glide);
  const val = Math.round(interpolate(t, [4.8, 8.7], [180, 2480], {...clamp, easing: (x) => x * x * (0.6 + 0.4 * x)}) / 10) * 10;
  const chart = ramp(t, 4.85, 8.7, 'inout');
  const pts = Array.from({length: 12}).map((_, i) => [40 + i * 62, 120 - Math.pow(i / 11, 1.6) * 100 - (rnd(i + 3) - 0.5) * 18]);
  const ring = t > 7.84 && t < 8.95;
  return (
    <>
      <Conn d={`M 210 255 L 300 300`} at={4.9} />
      <Drop x={560} y={470} at={4.7} seed={4} amp={0.6}>
        <Card w={820} h={420}>
          <div style={{padding: '30px 40px', display: 'flex', flexDirection: 'column', gap: 6}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <Brand name="meta_color" h={34} />
              <div style={{fontWeight: 800, fontSize: 32, color: K.ink}}>Budget Ads</div>
              <div style={{marginLeft: 'auto', background: '#FFF0E6', color: K.orange, fontWeight: 800, fontSize: 24, padding: '8px 18px', borderRadius: 30}}>▲ yetla3</div>
            </div>
            <div style={{fontWeight: 800, fontSize: 116, color: K.ink, letterSpacing: -4, fontVariantNumeric: 'tabular-nums'}}>
              {val.toLocaleString('fr-FR').replace(/ | /g, ' ')} <span style={{fontSize: 56, color: K.mute}}>DT</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: ramp(t, 5.3, 5.5), transform: `translateY(${(1 - ramp(t, 5.3, 5.5)) * 10}px)`}}>
              <div style={{fontWeight: 600, fontSize: 28, color: K.mute}}>Commandes / nhar</div>
              <div style={{fontWeight: 800, fontSize: 34, color: K.orange}}>40+</div>
            </div>
          </div>
          <svg width={820} height={140} style={{position: 'absolute', bottom: 0, left: 0}}>
            <defs>
              <clipPath id="chartclip">
                <rect x={0} y={0} width={40 + chart * 700} height={140} />
              </clipPath>
            </defs>
            <g clipPath="url(#chartclip)">
              <path d={`M ${pts.map((p) => p.join(' ')).join(' L ')} L ${pts[11][0]} 140 L 40 140 Z`} fill={K.orange} opacity={0.12} />
              <path d={`M ${pts.map((p) => p.join(' ')).join(' L ')}`} stroke={K.orange} strokeWidth={6} fill="none" strokeLinejoin="round" />
            </g>
          </svg>
        </Card>
      </Drop>
      <Abs x={mx} y={my} style={{transform: `scale(${ms})`}}>
        <div style={{width: 220, height: 220, borderRadius: 220, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Brand name="meta_color" h={118} />
        </div>
      </Abs>
      <Conn d="M 60 760 L 1020 760" at={4.62} dur={0.3} dashed />
      <Drop x={390} y={880} at={6.56} rot={-3} seed={5}>
        <Notif kind="wa" title="WhatsApp · Sami" sub="N7eb ncommandi 2 pièces" />
      </Drop>
      <Drop x={650} y={995} at={6.8} rot={2} seed={6}>
        <Notif kind="shop" title="Nouvelle commande" sub="#3118 · Boutique" />
      </Drop>
      <Drop x={360} y={1110} at={7.0} rot={-2} seed={7}>
        <Notif kind="wa" title="WhatsApp · Amira" sub="Win wsolt el commande?" />
      </Drop>
      <Drop x={820} y={1150} at={7.26} rot={8} seed={8}>
        <ExcelWin />
      </Drop>
      <Drop x={600} y={1225} at={7.2} rot={3} seed={9}>
        <Notif kind="call" title="Appel manqué (3)" sub="+216 2• ••• •••" />
      </Drop>
      <Drop x={400} y={1345} at={7.45} rot={-1.5} seed={10}>
        <Notif kind="shop" title="Nouvelle commande" sub="#3119 · Boutique" />
      </Drop>
      <Btn x={870} y={1400} at={7.84} size={190} seed={2} style={{transform: `rotate(${ring ? Math.sin(t * 55) * 10 : 0}deg)`}}>
        <div style={{position: 'relative', width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {ring &&
            [0, 1].map((k) => {
              const p = ((((t - 7.84) * 1.6 + k * 0.5) % 1) + 1) % 1;
              return <div key={k} style={{position: 'absolute', inset: -20, borderRadius: 200, border: `5px solid ${K.red}`, transform: `scale(${1 + p * 0.6})`, opacity: 1 - p}} />;
            })}
          <IcPhone s={96} c={K.red} />
        </div>
      </Btn>
      <Words
        y={1600}
        toks={[
          {w: 'Budget', at: 4.72, b: true},
          {w: 'ads', at: 4.95, b: true},
          {w: 'yetla3...', at: 5.35, c: K.orange, b: true},
          '\n',
          {w: 'w', at: 6.56, low: true},
          {w: 'el', at: 6.72, low: true},
          {w: 'fawdha', at: 7.0, b: true},
          {w: 'tzid', at: 7.3},
        ]}
      />
    </>
  );
};

/* 3 · Body 8.95–12.3: dinars leave unread chat bubbles and fly away while the client closes the page */
const Bubble: React.FC<{icon: React.ReactNode; text: string; badge: number; t: number; at: number}> = ({icon, text, badge, t, at}) => (
  <div style={{position: 'relative', transform: 'scale(1.3)'}}>
    <div style={{background: '#fff', borderRadius: 34, borderBottomLeftRadius: 8, boxShadow: SHADOW, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 18, fontFamily: F.ui}}>
      {icon}
      <div style={{fontWeight: 700, fontSize: 32, color: K.ink, whiteSpace: 'nowrap'}}>{text}</div>
    </div>
    <div style={{position: 'absolute', right: -16, top: -18, width: 54, height: 54, borderRadius: 54, background: K.red, color: '#fff', fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${spr(t, at + 0.15, 9) * (1 + Math.sin((t - at) * 7) * 0.06)})`, boxShadow: '0 6px 14px rgba(229,72,77,0.35)'}}>{badge}</div>
  </div>
);

const S3: React.FC = () => {
  const t = useT();
  const cur = ramp(t, 10.5, 11.05, 'inout');
  const cx = lerp(640, 905, cur), cy = lerp(1480, 1050, cur);
  const close = ramp(t, 11.18, 11.5, 'in');
  const click = t > 11.1 && t < 11.3 ? 0.85 : 1;
  return (
    <>
      <Drop x={400} y={380} at={9.0} rot={-2} seed={12}>
        <Bubble t={t} at={9.0} icon={<IcPhone s={44} c={K.red} />} text="Appel manqué" badge={3} />
      </Drop>
      <Drop x={660} y={590} at={9.54} rot={2} seed={13}>
        <Bubble t={t} at={9.54} icon={<Brand name="whatsapp_color" h={46} />} text="N7eb ncommandi…" badge={5} />
      </Drop>
      <Drop x={420} y={800} at={10.06} rot={-1} seed={14}>
        <Bubble t={t} at={10.06} icon={<IcStore s={46} c={K.orange} />} text="Commande #3120 ?" badge={2} />
      </Drop>
      <Money x={420} y={380} at={10.66} n={6} seed={31} up />
      <Money x={680} y={590} at={10.75} n={6} seed={41} up />
      <Money x={420} y={800} at={10.85} n={6} seed={51} up />
      {close < 1 && (
        <Drop x={540} y={1210} at={9.3} seed={15} amp={0.5}>
          <div style={{opacity: 1 - close, transform: `scale(${1 - close * 0.6}) translateY(${close * 60}px)`}}>
            <Card w={780} h={400}>
              <div style={{background: '#F1ECE4', height: 60, display: 'flex', alignItems: 'center'}}>
                <Dots />
                <div style={{background: '#fff', borderRadius: 14, padding: '6px 18px', fontSize: 22, color: K.mute, fontWeight: 600}}>maboutique.tn</div>
                <div style={{marginLeft: 'auto', marginRight: 22, fontSize: 36, color: K.text, fontWeight: 500}}>×</div>
              </div>
              <div style={{display: 'flex', gap: 28, padding: 30}}>
                <div style={{width: 250, height: 260, borderRadius: 24, background: 'linear-gradient(150deg,#FFE3CF,#FF9A57)'}} />
                <div style={{display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 10}}>
                  <div style={{fontWeight: 800, fontSize: 36, color: K.ink}}>Sac en cuir</div>
                  <div style={{fontWeight: 800, fontSize: 44, color: K.orange}}>89 DT</div>
                  <div style={{width: 300, height: 14, borderRadius: 8, background: '#ECE6DC'}} />
                  <div style={{width: 230, height: 14, borderRadius: 8, background: '#ECE6DC'}} />
                  <div style={{marginTop: 10, background: K.orange, color: '#fff', fontWeight: 800, fontSize: 28, padding: '14px 30px', borderRadius: 40, alignSelf: 'flex-start'}}>Commander</div>
                </div>
              </div>
            </Card>
          </div>
        </Drop>
      )}
      {t > 10.4 && t < 11.6 && (
        <div style={{position: 'absolute', left: cx, top: cy, transform: `scale(${click})`, transformOrigin: '0 0', opacity: 1 - ramp(t, 11.4, 11.6)}}>
          <svg width={64} height={64} viewBox="0 0 24 24">
            <path d="M4 2 L4 19 L8.5 15 L11.5 21.5 L14 20.3 L11 14 L17 14 Z" fill={K.ink} stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" />
          </svg>
        </div>
      )}
      <Words
        y={1520}
        size={74}
        toks={[
          {w: 'Client', at: 10.66, b: true},
          {w: 'yebred', at: 11.14, b: true},
          '\n',
          {w: '=', at: 11.45, c: K.mute},
          {w: 'Pub', at: 11.55, b: true, c: K.orange},
          {w: 'fel', at: 11.68, low: true},
          {w: 'hawa', at: 11.8, b: true, c: K.orange},
        ]}
      />
    </>
  );
};

/* 4 · Rehook 12.3–15.3: scattered windows snap together into the clean PayCoin E-com interface */
const S4: React.FC = () => {
  const t = useT();
  const fly = ramp(t, 14.08, 14.36, 'in');
  const snapped = t >= 14.36;
  const win = (x: number, y: number, rot: number, seed: number, el: React.ReactNode) => {
    if (snapped) return null;
    const px = lerp(x, 540, fly), py = lerp(y, 860, fly);
    return (
      <Abs x={px} y={py} style={{opacity: 1 - fly * 0.6, transform: `scale(${1 - fly * 0.75}) rotate(${rot * (1 - fly)}deg) ${drift(t, seed, 2.2)}`}}>
        {el}
      </Abs>
    );
  };
  const appIn = spr(t, 14.36, 13, 160);
  const burst = ramp(t, 14.36, 14.9);
  return (
    <>
      {win(250, 480, -8, 21, <WaWin w={330} />)}
      {win(830, 420, 7, 22, <CallWin w={330} t={t} at={12} />)}
      {win(560, 820, -3, 23, <Notif kind="wa" title="WhatsApp · Sami" sub="N7eb ncommandi 2 pièces" />)}
      {win(270, 1170, 6, 24, <ShopWin w={330} />)}
      {win(800, 1110, -7, 25, <ExcelWin w={380} />)}
      {win(560, 1420, 4, 26, <Notif kind="call" title="Appel manqué (3)" sub="+216 2• ••• •••" />)}
      {snapped && burst < 1 && (
        <Abs x={540} y={860} style={{width: 300 + burst * 1300, height: 300 + burst * 1300, borderRadius: 3000, border: `${18 * (1 - burst)}px solid ${K.orange2}`, opacity: 1 - burst}} />
      )}
      {snapped && (
        <>
          <Abs x={540} y={860} style={{transform: `scale(${0.82 + 0.18 * appIn})`, opacity: Math.min(1, appIn * 2)}}>
            <AppShot src="" w={880} crop={1300}>
              <Sequence from={Math.round(14.36 * FPS)} layout="none">
                <OffthreadVideo src={staticFile('app/list.mp4')} muted />
              </Sequence>
            </AppShot>
          </Abs>
          <Abs x={540} y={232} style={{transform: `scale(${spr(t, 14.5, 11)})`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 60, padding: '14px 30px 14px 16px', boxShadow: SHADOW, fontFamily: F.ui}}>
              <PayLogo size={64} />
              <div style={{fontWeight: 800, fontSize: 40, color: K.ink}}>
                Pay<span style={{color: K.orange}}>Coin</span> <span style={{fontWeight: 700, color: K.mute}}>E-com</span>
              </div>
            </div>
          </Abs>
        </>
      )}
      <Words
        y={1600}
        toks={[
          {w: 'Kol', at: 14.16, b: true},
          {w: 'chay', at: 14.3, b: true},
          {w: 'fi', at: 14.56, low: true},
          {w: 'blasa', at: 14.62, b: true, c: K.orange},
          {w: 'wahda', at: 14.94, b: true, c: K.orange},
        ]}
      />
    </>
  );
};

/* 5 · Body 2 15.3–20.05: PayCoin E-com hangs Converty / WooCommerce / Shopify, they link into one orders list */
const Chip: React.FC<{logo: string; h: number; label?: string}> = ({logo, h, label}) => (
  <Card w={300} h={124} r={30}>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, height: '100%'}}>
      <Brand name={logo} h={h} style={{maxWidth: 240, objectFit: 'contain'}} />
      {label && <div style={{fontWeight: 800, fontSize: 36, color: K.ink}}>{label}</div>}
    </div>
  </Card>
);

const S5: React.FC = () => {
  const t = useT();
  const grow = ramp(t, 15.32, 15.7);
  const on = ramp(t, 19.3, 19.6);
  const chips: [number, number, string, number, string | undefined][] = [
    [195, 17.28, 'converty', 70, undefined],
    [540, 18.12, 'woocommerce', 64, undefined],
    [885, 18.72, 'shopify', 62, 'Shopify'],
  ];
  return (
    <>
      {chips.map(([x, at]) => (
        <Conn key={'u' + x} d={`M 540 330 C 540 380, ${x} 360, ${x} 405`} at={at - 0.18} dur={0.2} dashed />
      ))}
      {chips.map(([x]) => (
        <Conn key={'d' + x} d={`M ${x} 530 C ${x} 590, 540 575, 540 640`} at={19.08} dur={0.24} color={K.orange} w={5} />
      ))}
      <Abs x={540} y={1080} style={{opacity: ramp(t, 16.28, 16.6), transform: `scale(${0.94 + 0.06 * ramp(t, 16.28, 16.6)}) ${drift(t, 31, 0.35)}`}}>
        <div style={{position: 'relative', filter: `blur(${(1 - on) * 5}px) saturate(${0.4 + 0.6 * on})`}}>
          <AppShot src="" w={860} crop={1100} dim={0.45 * (1 - on)}>
            <Sequence from={Math.round(16.28 * FPS)} layout="none">
              <OffthreadVideo src={staticFile('app/list.mp4')} muted />
            </Sequence>
          </AppShot>
        </div>
        {on > 0 && <div style={{position: 'absolute', inset: -6, borderRadius: 46, border: `6px solid ${K.orange}`, opacity: on * (1 - ramp(t, 19.9, 20.05)) * (0.6 + 0.4 * Math.sin((t - 19.3) * 8))}} />}
      </Abs>
      {chips.map(([x, at, logo, h, label]) => {
        if (t < at) return null;
        const p = ramp(t, at, at + 0.3);
        return (
          <Abs key={logo} x={x + (1 - p) * 140} y={468} style={{opacity: p, transform: `scale(${0.9 + 0.1 * spr(t, at, 10)}) ${drift(t, x, 0.4)}`}}>
            <Chip logo={logo} h={h} label={label} />
          </Abs>
        );
      })}
      <Abs x={540} y={250} style={{transform: `scale(${0.08 + 0.92 * grow})`, opacity: Math.min(1, grow * 3)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, background: '#fff', borderRadius: 70, padding: '16px 36px 16px 18px', boxShadow: SHADOW, fontFamily: F.ui}}>
          <PayLogo size={86} />
          <div style={{fontWeight: 800, fontSize: 54, color: K.ink, letterSpacing: -1}}>
            Pay<span style={{color: K.orange}}>Coin</span>
          </div>
          <div style={{background: K.orange, color: '#fff', fontWeight: 800, fontSize: 30, padding: '8px 18px', borderRadius: 30, transform: `scale(${spr(t, 16.02, 10)})`}}>E-com</div>
        </div>
      </Abs>
      <Words
        y={1600}
        size={62}
        toks={[
          {w: 'Converty', at: 17.28, b: true},
          {w: '+', at: 17.9, c: K.mute},
          {w: 'WooCommerce', at: 18.12, b: true},
          {w: '+', at: 18.6, c: K.mute},
          '\n',
          {w: 'Shopify', at: 18.72, b: true},
          {w: '→', at: 19.3, c: K.mute},
          {w: '1', at: 19.4, b: true, c: K.orange},
          {w: 'liste', at: 19.5, b: true, c: K.orange},
        ]}
      />
    </>
  );
};

/* 6 · Payoff 20.05–25.62: real UI — 18 statuts menu, refresh every 10 s, automatic red badge on double orders */
const S6: React.FC = () => {
  const t = useT();
  const phase = t < 21.55 ? 0 : t < 23.15 ? 1 : 2;
  const W = 900, sc = W / 1080, top = 360;
  const push = phase === 0 ? 1 + 0.05 * ramp(t, 20.05, 21.55, 'inout') : 1;
  const cardIn = drop(t, 20.05);
  const sw = phase === 1 ? ramp(t, 21.55, 21.8) : phase === 2 ? ramp(t, 23.15, 23.4) : 1;
  // double order
  const dupIn = ramp(t, 23.84, 24.15);
  const badge = spr(t, 24.3, 9);
  const toast = spr(t, 24.8, 14, 150);
  const S2c = (v: number) => v * sc;
  return (
    <>
      <div style={{position: 'absolute', left: (1080 - W) / 2, top, opacity: cardIn.opacity, transform: `scale(${cardIn.s * push})`, transformOrigin: '50% 30%'}}>
        <div style={{opacity: sw, transform: `translateY(${(1 - sw) * 30}px)`}}>
          {phase === 0 && (
            <AppShot src="" w={W} crop={1180}>
              <Sequence from={Math.round(20.05 * FPS)} layout="none">
                <OffthreadVideo src={staticFile('app/menu.mp4')} muted />
              </Sequence>
            </AppShot>
          )}
          {phase === 1 && (
            <div style={{position: 'relative'}}>
              <AppShot src="app/list.png" w={W} crop={1180} />
            </div>
          )}
          {phase === 2 && (
            <div style={{position: 'relative'}}>
              <AppShot src="app/pending.png" w={W} crop={1180}>
                <Img src={staticFile('app/pending.png')} />
                {/* new order slides into the first slot: same client, same phone */}
                <div style={{position: 'absolute', left: 8, top: 383, width: 1064, height: 342, background: '#F6F7FC', borderRadius: 30, opacity: dupIn}} />
                <Img src={staticFile('app/card_dup.png')} style={{position: 'absolute', left: 8, top: 383, opacity: dupIn, transform: `translateX(${(1 - dupIn) * 300}px)`}} />
                {[383, 740].map((y) => (
                  <React.Fragment key={y}>
                    <div style={{position: 'absolute', left: 10, top: y + 2, width: 1060, height: 336, borderRadius: 30, border: `5px solid ${K.red}`, opacity: Math.min(1, badge) * (0.75 + 0.25 * Math.sin((t - 24.3) * 9)), boxShadow: '0 0 30px rgba(229,72,77,0.35)'}} />
                    <div style={{position: 'absolute', left: 330, top: y + 26, transform: `scale(${badge})`, transformOrigin: '0 50%', background: K.red, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 26, padding: '6px 16px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8}}>
                      <span style={{fontSize: 24}}>⧉</span> Double
                    </div>
                  </React.Fragment>
                ))}
              </AppShot>
            </div>
          )}
        </div>
      </div>
      {phase === 0 && t > 20.66 && (
        <Abs x={850} y={top + 12} style={{transform: `scale(${spr(t, 20.66, 9)})`}}>
          <div style={{background: K.orange, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 40, padding: '14px 30px', borderRadius: 40, boxShadow: '0 14px 30px rgba(255,94,0,0.35)'}}>18 statuts</div>
        </Abs>
      )}
      {phase === 1 && (
        <Abs x={540 + S2c(380)} y={top + S2c(209)} style={{transform: `scale(${spr(t, 21.6, 10) * 1.0})`}}>
          <div style={{position: 'relative', width: 200, height: 200}}>
            <svg width={200} height={200} style={{position: 'absolute', inset: 0}}>
              <circle cx={100} cy={100} r={92} fill="#fff" />
              <circle cx={100} cy={100} r={84} stroke="#F1E6DA" strokeWidth={12} fill="none" />
              <circle cx={100} cy={100} r={84} stroke={K.orange} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${ramp(t, 21.7, 22.95, 'inout')} 1`} transform="rotate(-90 100 100)" />
            </svg>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: 'drop-shadow(0 18px 30px rgba(11,20,48,0.2))'}}>
              <div style={{transform: `rotate(${(t - 21.6) * 260}deg)`}}>
                <IcRefresh s={92} c={K.orange} />
              </div>
            </div>
            <div style={{position: 'absolute', left: '50%', top: 212, transform: `translateX(-50%) scale(${spr(t, 22.4, 10)})`, background: K.ink, color: '#fff', fontFamily: F.ui, fontWeight: 800, fontSize: 36, padding: '8px 22px', borderRadius: 30, whiteSpace: 'nowrap'}}>10s</div>
          </div>
        </Abs>
      )}
      {phase === 2 && t > 24.8 && (
        <Abs x={540} y={lerp(-120, 215, toast)}>
          <div style={{width: 920, background: '#fff', borderRadius: 34, boxShadow: '0 30px 70px rgba(11,20,48,0.25)', display: 'flex', alignItems: 'center', gap: 22, padding: '24px 28px', fontFamily: F.ui, borderLeft: `10px solid ${K.red}`}}>
            <IcAlert s={64} />
            <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
              <div style={{fontWeight: 800, fontSize: 34, color: K.ink}}>Commande double détectée</div>
              <div style={{fontWeight: 600, fontSize: 26, color: K.mute}}>#3112 = #3102 · Ines Gharbi</div>
            </div>
            <div style={{marginLeft: 'auto'}}>
              <PayLogo size={60} />
            </div>
          </div>
        </Abs>
      )}
      <Words
        y={1520}
        size={64}
        toks={[
          {w: '18', at: 20.66, b: true, c: K.orange},
          {w: 'statuts', at: 21.2, b: true},
          {w: '·', at: 21.5, c: K.mute},
          {w: 'Refresh', at: 21.6, b: true},
          {w: '10s', at: 22.5, b: true, c: K.orange},
          '\n',
          {w: 'Double', at: 23.84, b: true, c: K.red},
          {w: 'commandet', at: 24.1, b: true, c: K.red},
          {w: 'détectée', at: 24.8, b: true},
        ]}
      />
    </>
  );
};

/* 7 · CTA 25.62–end: PayCoin E-com on a clean background, comment button + ECOMTIPS */
const S7: React.FC = () => {
  const t = useT();
  const grow = ramp(t, 25.7, 26.05);
  const word = 'ECOMTIPS';
  const typed = Math.max(0, Math.min(word.length, Math.floor((t - 26.44) / 0.06) + 1));
  const press = t > 27.0 && t < 27.2 ? 0.86 : 1;
  const sent = ramp(t, 27.05, 27.6);
  return (
    <>
      <Abs x={540} y={500} style={{transform: `scale(${0.08 + 0.92 * grow})`, opacity: Math.min(1, grow * 3)}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, fontFamily: F.ui}}>
          <div style={{boxShadow: SHADOW, borderRadius: 50}}>
            <PayLogo size={200} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{fontWeight: 800, fontSize: 84, color: K.ink, letterSpacing: -2}}>
              Pay<span style={{color: K.orange}}>Coin</span>
            </div>
            <div style={{background: K.orange, color: '#fff', fontWeight: 800, fontSize: 42, padding: '8px 22px', borderRadius: 34}}>E-com</div>
          </div>
        </div>
      </Abs>
      <Words y={860} size={80} toks={[{w: 'Commenti', at: 25.75, b: true}]} />
      {t > 26.2 && (
        <Abs x={540} y={1100} style={{opacity: ramp(t, 26.2, 26.45), transform: `scale(${0.92 + 0.08 * ramp(t, 26.2, 26.45)})`}}>
          <div style={{width: 900, height: 160, borderRadius: 80, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', padding: '0 24px 0 44px', gap: 24, fontFamily: F.ui}}>
            <IcComment s={58} c={K.mute} />
            <div style={{fontWeight: 800, fontSize: 76, letterSpacing: 10, color: K.orange}}>
              {word.slice(0, t >= 26.44 ? typed : 0)}
              <span style={{color: K.ink, opacity: Math.sin(t * 14) > 0 && sent < 0.5 ? 1 : 0, fontWeight: 400}}>|</span>
            </div>
            <div style={{marginLeft: 'auto', width: 112, height: 112, borderRadius: 112, background: K.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${press})`, boxShadow: '0 12px 26px rgba(255,94,0,0.35)', position: 'relative'}}>
              {t > 27.0 && <div style={{position: 'absolute', inset: 0, borderRadius: 112, border: `5px solid ${K.orange}`, transform: `scale(${1 + ramp(t, 27.0, 27.6) * 0.9})`, opacity: 1 - ramp(t, 27.0, 27.6)}} />}
              <IcSend s={56} />
            </div>
          </div>
        </Abs>
      )}
      {t > 27.7 && (
        <Abs x={540} y={1390} style={{transform: `scale(${spr(t, 27.76, 9)})`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, background: K.ink, borderRadius: 40, padding: '18px 34px', boxShadow: SHADOW, fontFamily: F.ui}}>
            <IcDoc s={52} c={K.gold} />
            <div style={{fontWeight: 800, fontSize: 40, color: '#fff'}}>Guide E-com</div>
          </div>
        </Abs>
      )}
    </>
  );
};

/* ================= audio ================= */
type Cue = [string, number, number, number?];
const CUES: Cue[] = [
  // 1 hook: whoosh + caisse
  ['woosh_quick', 0.0, 0.45],
  ['long_pop', 0.08, 0.45],
  ['bubble_pop', 1.02, 0.4],
  ['bubble_pop', 1.56, 0.4],
  ['bubble_pop', 1.98, 0.4],
  ['bell_service', 2.86, 0.55],
  ['coins_clink', 2.92, 0.7],
  ['coin_drop', 3.35, 0.3],
  ['woosh_wind', 3.92, 0.25],
  // 2 intensifier: rapid rings
  ['woosh_quick', 4.6, 0.4],
  ['check_box', 4.72, 0.35],
  ['pop_alert', 6.56, 0.38],
  ['pop_alert', 6.8, 0.38],
  ['pop_alert', 7.0, 0.38],
  ['pop_alert', 7.2, 0.38],
  ['plastic_click', 7.26, 0.4],
  ['pop_alert', 7.45, 0.38],
  ['ring_office', 7.84, 0.5],
  ['ring_office', 8.32, 0.45],
  ['ring_marimba', 7.84, 0.22, 1.05],
  // 3 body: air + soft alert
  ['woosh_quick', 8.93, 0.35],
  ['pop_alert', 9.0, 0.32],
  ['pop_alert', 9.54, 0.32],
  ['pop_alert', 10.06, 0.32],
  ['blow_air', 10.62, 0.55, 1.6],
  ['plastic_click', 11.12, 0.45],
  ['msg_alert', 11.22, 0.4],
  // 4 rehook: blur dip + snap
  ['woosh_air_deep', 12.15, 0.45, 1.2],
  ['woosh_quick', 14.05, 0.4],
  ['snap_tap', 14.34, 0.9],
  ['long_pop', 14.5, 0.35],
  // 5 body 2: pops + validation
  ['woosh_quick', 15.28, 0.35],
  ['long_pop', 15.34, 0.45],
  ['bubble_pop', 16.02, 0.3],
  ['bubble_pop', 17.28, 0.45],
  ['bubble_pop', 18.12, 0.45],
  ['bubble_pop', 18.72, 0.45],
  ['confirm_tone', 19.32, 0.5],
  // 6 payoff: clear notification
  ['woosh_quick', 20.03, 0.35],
  ['plastic_click', 20.66, 0.45],
  ['tone_quick', 21.6, 0.35],
  ['plastic_click', 22.95, 0.4],
  ['bubble_pop', 23.84, 0.4],
  ['pop_alert', 24.3, 0.5],
  ['msg_alert', 24.8, 0.6],
  // 7 cta: typing + ding sec
  ['woosh_air_deep', 25.47, 0.4, 1.2],
  ['long_pop', 25.72, 0.4],
  ...Array.from({length: 8}).map((_, i) => ['type_soft', 26.44 + i * 0.06, 0.4] as Cue),
  ['check_box', 27.02, 0.45],
  ['ding_attn', 27.8, 0.55],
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
  const dip = Math.max(0, ...DIPS.map((d) => 1 - Math.abs(t - d) / 0.14));
  const scene =
    t < S.s2 ? <S1 /> : t < S.s3 ? <S2 /> : t < S.s4 ? <S3 /> : t < S.s5 ? <S4 /> : t < S.s6 ? <S5 /> : t < S.s7 ? <S6 /> : <S7 />;
  return (
    <AbsoluteFill style={{background: K.bg, fontFamily: F.ui}}>
      <AbsoluteFill style={{filter: dip > 0 ? `blur(${dip * 22}px)` : undefined, transform: `scale(${1 + dip * 0.05})`}}>{scene}</AbsoluteFill>
      {dip > 0 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(247,242,234,0) 30%, rgba(120,110,100,0.55) 100%)', opacity: dip}} />}
      <div style={{position: 'absolute', bottom: 70, width: 1080, textAlign: 'center', fontFamily: F.ui, fontWeight: 600, fontSize: 28, color: '#C3BCB0', letterSpacing: 1}}>app.paycoin.uno</div>
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('music.wav')} volume={(f) => interpolate(f / FPS, [0, 0.4, 25.5, 26, 28.2, 28.9], [0.19, 0.26, 0.26, 0.32, 0.32, 0], clamp)} />
      <Sfx />
    </AbsoluteFill>
  );
};
