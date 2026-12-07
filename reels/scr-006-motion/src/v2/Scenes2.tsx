import React from 'react';
import {AbsoluteFill} from 'remotion';
import {F, lerp, pop, ramp, useT} from '../theme';
import {Icon} from '../Icons';
import {AppCard, Chip, CheckRing, Cursor, Doodle, Emoji, Flash, HLBox, IconTile, K, Logo, Notif, Orbit, Shot, Word, Words, Wd, goldGlow} from './kit';

const w = (word: string, at: number, k?: Wd['k'], s?: number): Wd => ({w: word, at, k, s});

/* 1 ─ hook (light) 0–3.86 */
const S1: React.FC = () => {
  const t = useT();
  const up = ramp(t, 1.7, 2.05, true);
  const size = 116;
  return (
    <Shot from={0} to={3.86} bg="light" inDir="none" outDir="left" cam={(tt) => `scale(${1 + tt * 0.015})`}>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 760 + (1 - up) * 110 - up * 40}}>
        <div style={{display: 'flex', direction: 'rtl', justifyContent: 'center', alignItems: 'center', columnGap: 34}}>
          <Word d={w('عندك', 0.0)} size={size} dark={false} />
          <HLBox items={[{w: 'produit', at: 0.26}, {w: 'budget ads', at: 0.86}]} size={size} dark={false} />
        </div>
        <div style={{display: 'flex', direction: 'rtl', justifyContent: 'center', alignItems: 'center', columnGap: 34, marginTop: 40}}>
          <Word d={w('ما عندكش', 1.74)} size={size} dark={false} />
          <HLBox items={[{w: 'équipe', at: 2.52}, {w: 'dépôt', at: 3.1}]} size={size} dark={false} no strikes={[2.66, 3.24]} />
        </div>
      </div>
      <Doodle cx={540} cy={860} R={330} speed={1.9} />
      <Doodle cx={540} cy={860} R={380} speed={-1.3} phase={2.5} size={50} from={1.7} />
    </Shot>
  );
};

/* 2 ─ agent (dark) 3.86–8.3 */
const S2: React.FC = () => (
  <Shot from={3.86} to={8.3} bg="dark" inDir="left" outDir="up" cam={(t) => `translate(${-(t - 3.86) * 14}px, ${(t - 3.86) * 6}px)`}>
    <Words dark from={3.86} to={5.1} y={700} stair={70} lines={[[w('أول', 3.86), w('حاجة', 4.18)], [w('تفكّر', 4.5), w('فيها', 4.8)]]} />
    <Words dark from={5.1} to={6.55} y={680} lines={[[w('نجيب', 5.14, undefined, 1.15)], [w('agent', 5.5, 'gold'), w('confirmation', 5.72, 'gold')]]} size={92} />
    <Words dark from={6.55} to={8.3} y={600} stair={60} lines={[[w('تخلّصو', 6.58), w('salaire', 7.0, 'gold')], [w('كل', 7.4), w('شهر', 7.56)]]} />
    <Notif icon="wallet" title="Agent confirmation" sub="Salaire kol chhar · ••• DT" tone="orange" x={560} y={1160} at={7.0} rot={-4} from="right" />
    <Notif icon="calendar" title="Salaire" sub="Chhar jdid · ••• DT" tone="orange" x={500} y={1330} at={7.56} rot={5} from="left" />
    <Doodle cx={560} cy={820} R={360} speed={1.7} from={3.9} />
  </Shot>
);

/* 3 ─ chaos -> scribble -> logo (dark) 8.3–13.5 */
const S3: React.FC = () => {
  const t = useT();
  const SC = 12.28;
  const scr = ramp(t, 12.1, 12.32);
  const splash = ramp(t, 12.26, 12.42) * (1 - ramp(t, 12.42, 12.56));
  const lp = pop(t, 12.38);
  const spin = (1 - ramp(t, 12.38, 12.95)) * 540;
  return (
    <Shot from={8.3} to={13.5} bg="dark" inDir="up" outDir="left" cam={(tt) => (tt < 12.3 ? `scale(${1 + (tt - 8.3) * 0.012})` : `scale(${1 + (tt - 12.3) * 0.03})`)}>
      <Notif icon="wallet" title="Salaire" sub="Kol chhar · ••• DT" tone="orange" x={330} y={330} at={8.45} rot={-8} from="left" scatter={SC} />
      <IconTile icon="trendingDown" color={K.red} x={880} y={300} at={8.62} scatter={SC} />
      <Notif icon="trendingDown" title="Orders" sub="Na9sou ce mois" tone="red" x={740} y={1210} at={9.15} rot={6} from="right" scatter={SC} />
      <IconTile icon="phoneCall" color="#3B3B3B" x={160} y={1060} at={9.35} rot={-12} scatter={SC} />
      <Notif icon="receipt" title="Charge" sub="Salaire yetkhallas kif kif" tone="orange" x={360} y={1420} at={9.95} rot={-5} from="left" scatter={SC} />
      <IconTile icon="wallet" color={K.orange} x={930} y={1520} at={10.2} scatter={SC} />
      <Notif icon="phoneCall" title="Client" sub="Ma jewbech 3al confirmation" tone="red" x={700} y={180} at={10.45} rot={7} from="top" scatter={SC} />
      <IconTile icon="receipt" color={K.red} x={150} y={620} at={10.65} rot={-8} scatter={SC} />
      <Notif icon="trendingDown" title="Orders" sub="Ma tbi3ch" tone="red" x={500} y={1690} at={10.9} rot={-4} from="bottom" scatter={SC} />
      {/* readable zone behind the words */}
      {t < 12.4 && <div style={{position: 'absolute', left: 40, right: 40, top: 560, height: 520, background: 'radial-gradient(closest-side, rgba(11,10,13,0.92), rgba(11,10,13,0))'}} />}
      <Words dark from={8.3} to={9.85} y={640} lines={[[w('أما', 8.3), w('حتى', 8.49), w('كان', 8.77), w('الـ', 8.93)], [w('orders', 9.13, 'red', 1.15), w('نقصو', 9.33, 'red', 1.15)]]} />
      <Words dark from={9.85} to={11.15} y={640} stair={40} lines={[[w('الـ', 9.89), w('charge', 9.95, 'gold', 1.2)], [w('مش', 10.29), w('باش', 10.45), w('يوقف', 10.61)]]} />
      <Words dark from={11.15} to={12.33} y={640} lines={[[w('أما', 11.2), w('كان', 11.44), w('مازلت', 11.6)], [w('ما', 11.88), w('سمعتش', 12.02)]]} />
      {scr > 0 && t < 12.33 && (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M120 700 L960 760 L140 840 L940 900 L160 980 L900 1040" stroke={K.goldLight} strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - scr} style={{filter: 'drop-shadow(0 0 16px rgba(245,185,66,0.8))'}} />
        </svg>
      )}
      {splash > 0 && <div style={{position: 'absolute', left: 540 - 700, top: 860 - 700, width: 1400, height: 1400, borderRadius: '46% 54% 41% 59% / 52% 44% 56% 48%', background: '#FFF4E6', transform: `scale(${splash}) rotate(${t * 200}deg)`, opacity: splash}} />}
      {t >= 12.38 && (
        <>
          <div style={{position: 'absolute', left: 540 - 300, top: 860 - 300, width: 600, height: 600, borderRadius: 300, background: 'radial-gradient(circle, rgba(255,94,0,0.5), transparent 65%)', transform: `scale(${lp})`}} />
          <div style={{position: 'absolute', left: 540 - 150, top: 860 - 150, transform: `perspective(900px) rotateY(${spin}deg) rotateZ(${spin * 0.08}deg) scale(${lp})`}}>
            <Logo size={300} />
          </div>
          <Words dark y={1080} size={96} lines={[[w('بـ', 12.38, 'dim'), w('Service', 12.58, 'gold'), w('PayCoin', 12.76, 'gold')]]} />
        </>
      )}
    </Shot>
  );
};

/* 4 ─ product reveal (light) 13.5–15.4 */
const S4: React.FC = () => {
  const t = useT();
  const rise = ramp(t, 13.55, 14.05);
  const hp = pop(t, 13.52, false);
  return (
    <Shot from={13.5} to={15.4} bg="light" inDir="left" outDir="left" cam={(tt) => `translateX(${-(tt - 13.5) * 20}px)`}>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 210, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, opacity: hp, transform: `translateY(${(1 - hp) * 40}px)`}}>
        <Logo size={124} />
        <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 118, letterSpacing: -4, color: K.ink}}>PayCoin</div>
      </div>
      <Words dark={false} y={400} size={86} lines={[[w('كل', 13.54), w('شي', 13.9), w('يتبدّل', 14.16)], [w('توّا', 14.52, 'orange'), w('في', 14.62), w('تونس', 14.74, 'orange')]]} />
      <div style={{position: 'absolute', left: 140, top: 430, transform: `scale(${pop(t, 14.2)}) rotate(${t * 40}deg)`}}>
        <Icon name="sparkle" size={70} color={K.gold} stroke={2.6} />
      </div>
      <AppCard src="app/orders.mp4" start={13.5} x={540} y={lerp(2400, 1390, rise)} w={660} h={1150} rx={lerp(25, 4, rise)} />
    </Shot>
  );
};

/* 5 ─ team orbit (dark) 15.4–16.95 */
const S5: React.FC = () => (
  <Shot from={15.4} to={16.95} bg="dark" inDir="left" outDir="up" cam={(t) => `scale(${1 + (t - 15.4) * 0.05})`}>
    <Orbit
      cx={540}
      cy={960}
      items={[
        {icon: 'phoneCall', label: 'Confirmation', r: 230, a: -0.6, at: 15.5},
        {icon: 'warehouse', label: 'Stockage', r: 340, a: 1.9, at: 15.65},
        {icon: 'packageCheck', label: 'Packing', r: 450, a: 3.7, at: 15.8},
        {icon: 'eye', label: 'Suivi', r: 340, a: 4.9, at: 15.95},
        {icon: 'truck', label: 'Livraison', r: 450, a: 0.9, at: 16.1},
      ]}
    />
    <div style={{position: 'absolute', left: 300, top: 780, width: 480, height: 360, background: 'radial-gradient(closest-side, rgba(11,10,13,0.9), rgba(11,10,13,0))'}} />
    <Words dark y={820} size={86} lines={[[w('تخيّل', 15.4), w('team', 15.7, 'gold', 1.15)], [w('كاملة', 16.0), w('تقوملك', 16.46)]]} />
  </Shot>
);

/* 6 ─ feature carousel + 3D scatter (dark) 16.95–23.05 */
const FEAT = [
  {pre: 'بالـ', title: 'confirmation', at: 16.95, src: 'app/confirm.mp4'},
  {pre: 'والـ', title: 'stockage', at: 17.82, src: 'app/stock.mp4'},
  {pre: 'والـ', title: 'packaging', at: 18.56, src: 'app/packing.mp4'},
  {pre: 'والـ', title: 'suivi', at: 19.6, src: 'app/suivi.mp4'},
];
const S6: React.FC = () => {
  const t = useT();
  const scatterAt = 20.2;
  return (
    <Shot from={16.95} to={23.05} bg="dark" inDir="up" outDir="left">
      {t < scatterAt &&
        FEAT.map((f, i) => {
          const end = FEAT[i + 1]?.at ?? scatterAt;
          if (t < f.at - 0.02 || t >= end) return null;
          const pin = ramp(t, f.at - 0.02, f.at + 0.22);
          const pout = ramp(t, end - 0.08, end);
          const dy = (1 - pin) * 700 - pout * 800;
          const blur = (1 - pin) * 18 + pout * 22;
          return (
            <AbsoluteFill key={i} style={{transform: `translateY(${dy}px)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined}}>
              <AppCard src={f.src} start={f.at} x={540} y={1080} w={640} h={820} rx={8} ry={-10} rz={-2} />
              <Words dark y={430} size={120} lines={[[w(f.pre, f.at, 'dim', 0.6), w(f.title, f.at + 0.05, 'gold')]]} />
            </AbsoluteFill>
          );
        })}
      {t >= scatterAt && (
        <>
          {[
            ['app/confirm.mp4', 230, 430, -9, 0],
            ['app/stock.mp4', 860, 380, 8, 1],
            ['app/packing.mp4', 190, 1470, 7, 2],
            ['app/suivi.mp4', 890, 1500, -7, 3],
            ['app/delivery.mp4', 560, 160, 3, 4],
            ['app/payments.mp4', 560, 1760, -3, 5],
          ].map(([src, x, y, rz, i]) => {
            const p = pop(t, scatterAt + (i as number) * 0.07, false);
            const drift = Math.sin(t * 0.8 + (i as number)) * 20;
            return (
              <AppCard key={i as number} src={src as string} start={scatterAt} x={lerp(540, x as number, p)} y={lerp(960, (y as number) + drift, p)} w={400} h={500} rz={rz as number} rx={10} ry={(i as number) % 2 ? -14 : 14} s={lerp(0.2, 0.82, p)} opacity={Math.min(1, p * 1.5)} />
            );
          })}
          <div style={{position: 'absolute', left: 60, right: 60, top: 700, height: 520, background: 'radial-gradient(closest-side, rgba(11,10,13,0.95), rgba(11,10,13,0))'}} />
          <Words dark from={scatterAt} to={20.9} y={860} size={120} lines={[[w('en', 20.2, 'gold'), w('même', 20.46, 'gold'), w('temps', 20.62, 'gold')]]} />
          <Words dark from={20.9} to={23.05} y={780} size={108} stair={40} lines={[[w('باش', 20.93), w('يبقى', 21.4)], [w('ديما', 22.27), w('طايح', 22.49, 'gold')]]} />
          <Doodle cx={540} cy={940} R={320} speed={1.8} from={20.2} />
        </>
      )}
    </Shot>
  );
};

/* 7 ─ dashboard + chips (light) 23.05–26.55 */
const S7: React.FC = () => {
  const t = useT();
  const rise = ramp(t, 23.08, 23.5);
  const eye = pop(t, 25.7);
  return (
    <Shot from={23.05} to={26.55} bg="light" inDir="left" outDir="left" cam={(tt) => `scale(${1 + (tt - 23.05) * 0.012})`}>
      <AppCard src="app/orders.mp4" start={23.05} x={540} y={lerp(1700, 1130, rise)} w={560} h={820} rx={6} ry={-8} />
      <Chip label="Confirmation" icon="phoneCall" x={210} y={760} at={23.9} rot={-5} />
      <Chip label="Stock" icon="warehouse" x={900} y={820} at={24.05} rot={4} />
      <Chip label="Livraison" icon="truck" x={180} y={1180} at={24.2} rot={3} />
      <Chip label="Paiements" icon="wallet" x={905} y={1230} at={24.35} rot={-4} />
      <Chip label="Suivi" icon="eye" x={200} y={1560} at={24.5} rot={-3} />
      <Chip label="Packing" icon="packageCheck" x={890} y={1620} at={24.65} rot={5} />
      <Words dark={false} from={23.05} to={24.4} y={250} size={96} lines={[[w('وإنتي', 23.1), w('من', 23.73)], [w('dashboard', 23.87, 'orange', 1.1)]]} />
      <Words dark={false} from={24.4} to={25.62} y={250} size={96} lines={[[w('تنجم', 24.41), w('تتبّع', 24.89)], [w('كل', 25.27), w('شي', 25.45)]]} />
      <Words dark={false} from={25.62} y={300} size={118} lines={[[w('على', 25.67), w('عينيك', 25.81, 'hl')]]} />
      <div style={{position: 'absolute', left: 540 - 60, top: 140, transform: `scale(${eye * (1 + 0.15 * Math.max(0, Math.sin((t - 25.7) * 9)) * (1 - ramp(t, 25.7, 26.4)))})`}}>
        <div style={{width: 120, height: 120, borderRadius: 999, background: K.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 30px rgba(255,94,0,0.45)'}}>
          <Icon name="eye" size={70} color="#fff" stroke={2.4} />
        </div>
      </div>
    </Shot>
  );
};

/* 8 ─ re-hook (dark) 26.55–27.9 */
const S8: React.FC = () => (
  <Shot from={26.55} to={27.9} bg="dark" inDir="left" outDir="left" cam={(t) => `scale(${1 + (t - 26.55) * 0.08})`}>
    <Words dark y={700} size={150} stair={60} lines={[[w('أما', 26.62, 'gold'), w('موش', 26.8, 'gold')], [w('هكا', 27.04, 'gold'), w('وكاهو', 27.32, 'gold')]]} />
    <Doodle cx={540} cy={900} R={380} speed={2.2} from={26.6} />
    <Doodle cx={540} cy={900} R={300} speed={-1.6} phase={3} size={46} from={26.9} />
  </Shot>
);

/* 9 ─ agent salary (light) 27.9–29.93 */
const S9: React.FC = () => {
  const t = useT();
  const cp = pop(t, 28.62);
  return (
    <Shot from={27.9} to={29.93} bg="light" inDir="left" outDir="up">
      <Words dark={false} y={260} size={100} lines={[[w('الـ', 27.95), w('agent', 28.1, 'orange'), w('ياخو', 28.3)], [w('salaire', 28.66, 'red', 1.3)]]} />
      <div style={{position: 'absolute', left: 540 - 300, top: 720, width: 600, background: '#fff', borderRadius: 34, padding: '30px 36px', boxShadow: '0 30px 70px rgba(120,50,0,0.2)', transform: `scale(${cp}) rotate(${-3 * cp}deg)`}}>
        {[
          ['wallet', 'Salaire', '••• DT', K.red, 28.66],
          ['trendingDown', 'Ventes', '0', K.ink, 29.44],
        ].map(([ic, l, v, c, at], i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 0', borderTop: i ? `2px dashed ${K.orangeSoft}` : undefined, opacity: t >= (at as number) ? 1 : 0.25}}>
            <div style={{width: 70, height: 70, borderRadius: 20, background: i ? '#F1ECE6' : '#FDE3E2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name={ic as 'wallet'} size={40} color={c as string} stroke={2.4} />
            </div>
            <div style={{flex: 1, fontFamily: F.ui, fontWeight: 800, fontSize: 42, color: K.ink}}>{l as string}</div>
            <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: i ? 76 : 44, color: c as string, transform: `scale(${i ? pop(t, at as number) : 1})`}}>{v as string}</div>
          </div>
        ))}
      </div>
      <Words dark={false} y={1130} size={110} lines={[[w('حتى', 28.96), w('كي', 29.16)], [w('ما', 29.38), w('تبيعش', 29.44, 'red')]]} />
      <Emoji e="💸" x={900} y={680} at={28.7} />
      <Emoji e="😬" x={170} y={1000} at={29.45} size={110} />
      <Emoji e="💸" x={880} y={1500} at={29.55} size={80} />
    </Shot>
  );
};

/* 10 ─ commission (dark) 29.93–34.55 */
const STATUS = [
  ['Pending', '#B98900', 32.8],
  ['Confirmed', '#2563EB', 32.9],
  ['In transit', '#0891B2', 33.0],
  ['Livré ✓', K.green, 33.14],
] as const;
const S10: React.FC = () => {
  const t = useT();
  const cardP = pop(t, 32.72);
  const fade = ramp(t, 33.95, 34.1);
  let st: readonly [string, string, number] = STATUS[0];
  for (const s of STATUS) if (t >= s[2]) st = s;
  const paid = t >= 33.78;
  return (
    <Shot from={29.93} to={34.55} bg="dark" inDir="up" outDir="none">
      <Words dark from={29.93} to={31.3} y={700} size={110} lines={[[w('أما', 29.96), w('مع', 30.26)], [w('Service', 30.4, 'gold'), w('PayCoin', 30.64, 'gold')]]} />
      {t < 31.3 && (
        <div style={{position: 'absolute', left: 540 - 80, top: 470, transform: `scale(${pop(t, 30.45)}) rotate(${(1 - ramp(t, 30.45, 30.8)) * -40}deg)`}}>
          <Logo size={160} />
        </div>
      )}
      <Words dark from={31.3} to={32.72} y={640} size={110} stair={40} lines={[[w('الـ', 31.32), w('commission', 31.66, 'gold')], [w('متاعو', 31.84), w('مربوطة', 32.3)]]} />
      <Words dark from={32.72} y={300} size={100} lines={[[w('بالـ', 32.76), w('order', 32.94)], [w('livré', 33.14, 'gold'), w('و', 33.6), w('payé', 33.78, 'gold')]]} />
      {t >= 32.72 && (
        <div style={{position: 'absolute', left: 540 - 330, top: 760, width: 660, height: 460, background: '#fff', borderRadius: 40, transform: `scale(${cardP})`, boxShadow: '0 40px 90px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
          <div style={{opacity: 1 - fade, padding: '36px 40px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: F.ui, fontWeight: 800, fontSize: 40, color: K.ink}}>
              <Icon name="package" size={46} color={K.orange} stroke={2.4} /> Order
              <span style={{marginLeft: 'auto', fontSize: 28, color: K.mute, fontWeight: 700}}>Service PayCoin</span>
            </div>
            {[
              ['truck', 'Livraison', st[0], st[1]],
              ['badgeCheck', 'Paiement', paid ? 'Payé ✓' : 'En attente', paid ? K.green : '#9A8F84'],
            ].map(([ic, l, v, c], i) => (
              <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 34}}>
                <Icon name={ic as 'truck'} size={48} color={K.ink} stroke={2.2} />
                <div style={{flex: 1, fontFamily: F.ui, fontWeight: 700, fontSize: 38, color: K.ink}}>{l}</div>
                <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff', background: c, padding: '10px 26px', borderRadius: 999, transform: `scale(${i ? pop(t, 33.78) * 0.2 + (paid ? 0.8 : 1) : 1})`}}>{v}</div>
              </div>
            ))}
            <div style={{marginTop: 34, height: 70, borderRadius: 20, background: K.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.ui, fontWeight: 800, fontSize: 34, color: '#fff'}}>Commission ✓</div>
          </div>
        </div>
      )}
      <CheckRing x={540} y={990} at={34.0} r={110} color={K.green} />
      <Cursor path={[[32.8, 960, 1700], [33.55, 790, 1050], [33.9, 800, 1060]]} clicks={[33.72]} />
      <Emoji e="🔥" x={150} y={1450} at={33.82} />
      <Emoji e="😎" x={930} y={1430} at={33.88} />
      <Emoji e="🤑" x={920} y={640} at={33.92} size={80} />
      <Emoji e="🪙" x={160} y={700} at={33.96} size={80} />
      <Flash at={34.55} />
    </Shot>
  );
};

/* 11 ─ abonnement (light) 34.55–37.75 */
const S11: React.FC = () => {
  const t = useT();
  const b = pop(t, 34.62);
  return (
    <Shot from={34.55} to={37.75} bg="light" inDir="zoom" outDir="left" cam={(tt) => `scale(${1 + (tt - 34.55) * 0.015})`}>
      <AppCard src="app/stock.mp4" start={34.55} x={200} y={1450} w={340} h={440} rz={-8} ry={14} s={pop(t, 34.75, false)} />
      <AppCard src="app/inventory.mp4" start={34.55} x={880} y={1480} w={340} h={440} rz={7} ry={-14} s={pop(t, 34.85, false)} />
      <AppCard src="app/delivery.mp4" start={34.55} x={880} y={330} w={300} h={330} rz={6} s={pop(t, 34.95, false)} />
      <AppCard src="app/payments.mp4" start={34.55} x={200} y={320} w={300} h={330} rz={-6} s={pop(t, 35.05, false)} />
      <div style={{position: 'absolute', left: 540 - 95, top: 440, width: 190, height: 190, borderRadius: 999, background: `radial-gradient(circle at 35% 30%, ${K.goldLight}, ${K.orange})`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${b})`, boxShadow: '0 20px 50px rgba(255,94,0,0.45)'}}>
        <Icon name="calendar" size={100} color="#fff" stroke={2.2} />
      </div>
      <Words dark={false} from={34.55} to={35.88} y={720} size={86} lines={[[w('وفمّا', 34.62)], [w('abonnement', 34.86, 'orange'), w('mensuel', 35.4, 'orange')]]} />
      <Words dark={false} from={35.88} y={700} size={96} lines={[[w('كأنّك', 35.9), w('باش', 36.2), w('تستحقّ', 36.4)]]} />
      <Chip label="Dépôt" icon="warehouse" x={360} y={1000} at={36.68} rot={-4} />
      <Words dark={false} from={35.88} y={950} size={70} x={540} lines={[[w('ولا', 36.96, 'dim')]]} />
      <Chip label="Stockage" icon="package" x={740} y={1080} at={37.16} rot={4} />
    </Shot>
  );
};

/* 12 ─ end card (white) 37.75–end */
const S12: React.FC = () => {
  const t = useT();
  const bk = pop(t, 37.85);
  const tap = ramp(t, 38.0, 38.4);
  const btn = pop(t, 39.56);
  const k = t > 39.6 ? ((t - 39.6) % 1.1) / 1.1 : -1;
  return (
    <Shot from={37.75} to={99} bg="white" inDir="left" outDir="none" cam={(tt) => `scale(${1 + (tt - 37.75) * 0.006})`}>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 150, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, opacity: pop(t, 37.8, false)}}>
        <Logo size={96} />
        <div style={{fontFamily: F.ui, fontWeight: 800, fontSize: 80, letterSpacing: -3, color: K.ink}}>PayCoin</div>
      </div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 330, display: 'flex', direction: 'rtl', justifyContent: 'center', alignItems: 'center', columnGap: 26}}>
        <div style={{width: 110, height: 110, borderRadius: 30, background: t >= 38.1 ? K.orange : '#fff', border: `5px solid ${K.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${bk * (1 - 0.15 * Math.sin(Math.PI * tap))})`, position: 'relative'}}>
          <div style={{position: 'absolute', inset: -14, borderRadius: 40, border: `4px solid rgba(255,94,0,${1 - tap})`, transform: `scale(${1 + tap * 0.5})`}} />
          <Icon name="bookmark" size={60} color={t >= 38.1 ? '#fff' : K.orange} fill={t >= 38.1 ? '#fff' : 'none'} stroke={2.4} />
        </div>
        <Word d={w('Save', 37.89, 'orange')} size={100} dark={false} />
        <Word d={w('الفيديو', 38.25)} size={100} dark={false} />
      </div>
      <AppCard src="app/orders.mp4" start={37.75} x={540} y={lerp(1500, 860, ramp(t, 37.8, 38.3))} w={560} h={560} rx={6} />
      <Words dark={false} y={1180} size={100} lines={[[w('وابعثلنا', 38.87), w('message', 39.59, 'orange')]]} />
      {t >= 39.5 && (
        <div style={{position: 'absolute', left: 540 - 360, top: 1400, width: 720, height: 140, transform: `scale(${btn})`}}>
          {k >= 0 && <div style={{position: 'absolute', inset: 0, borderRadius: 999, border: `6px solid ${K.orange}`, transform: `scale(${1 + k * 0.18}, ${1 + k * 0.5})`, opacity: 1 - k}} />}
          <div style={{position: 'absolute', inset: 0, borderRadius: 999, background: `linear-gradient(135deg, #FF7A1A, ${K.orange})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, boxShadow: '0 24px 50px rgba(255,94,0,0.45), inset 0 2px 0 rgba(255,255,255,0.35)'}}>
            <Icon name="message" size={60} color="#fff" stroke={2.4} />
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 52, color: '#fff', letterSpacing: -1}}>Ab3athelna message</span>
          </div>
        </div>
      )}
      <Words dark={false} y={1600} size={50} gap={0.3} lines={[[w('باش', 39.9, 'dim'), w('نفسّرلك', 40.11, 'dim'), w('أحسن', 40.69, 'dim'), w('procédure', 41.15, 'orange')], [w('تمشي', 41.47, 'dim'), w('مع', 41.91, 'dim'), w('الـ', 41.99, 'dim'), w('projet', 42.05, 'dim'), w('متاعك', 42.37, 'dim')]]} />
    </Shot>
  );
};

export const AllScenes: React.FC = () => (
  <>
    <S1 />
    <S2 />
    <S3 />
    <S4 />
    <S5 />
    <S6 />
    <S7 />
    <S8 />
    <S9 />
    <S10 />
    <S11 />
    <S12 />
  </>
);

export {goldGlow};
