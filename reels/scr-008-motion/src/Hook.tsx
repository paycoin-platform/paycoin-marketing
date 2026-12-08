import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, interpolate, staticFile} from 'remotion';
import {F, clamp, useT} from './theme';
import {K, spr} from './kit';
import {Icon, IconName} from './Icons';

/* ---------- Hook: style of pin 1067916130411546044 ----------
   one shot, slow ease-in push-in, a cloud of frosted notification cards that grows,
   then the release (12.2 s): the cards dissolve, the light gets warm. */

export const RELEASE = 12.25;
export const HOOK_END = 15.3;

type Tone = 'cream' | 'navy' | 'orange' | 'red' | 'green';
type Card = {
  at: number; // appear (s)
  x: number; // centre in 1080x1920
  y: number;
  z: number; // depth 0 (far) .. 1 (near)
  rx: number; // 3D tilt
  ry: number;
  icon: IconName;
  title: string;
  sub?: string;
  big?: string;
  tone?: Tone;
  tick?: number; // time the card turns "Confirmée"
  timer?: boolean;
};

const CARDS: Card[] = [
  // W1 "أربعين كوموند في النهار والتليفون ما يسكتش"
  {at: 0.05, x: 300, y: 330, z: 0.55, rx: 8, ry: 14, icon: 'package', title: 'Nouvelle commande', sub: '#1041 · Sousse · 89 DT'},
  {at: 0.3, x: 540, y: 560, z: 1, rx: -4, ry: -6, icon: 'receipt', title: 'Commandes du jour', big: '40', tone: 'orange'},
  {at: 0.6, x: 790, y: 300, z: 0.5, rx: 10, ry: -16, icon: 'package', title: 'Nouvelle commande', sub: '#1042 · Tunis · 45 DT'},
  {at: 0.95, x: 250, y: 720, z: 0.7, rx: -6, ry: 18, icon: 'package', title: 'Nouvelle commande', sub: '#1043 · Sfax · 120 DT'},
  {at: 1.3, x: 820, y: 760, z: 0.8, rx: -8, ry: -14, icon: 'phoneCall', title: 'Appel entrant…', sub: 'Client · 98 ••• 214', tone: 'navy'},
  {at: 1.85, x: 560, y: 160, z: 0.35, rx: 12, ry: 4, icon: 'package', title: 'Nouvelle commande', sub: '#1044 · Nabeul · 67 DT'},
  // W2 "باش تكونفرمي فيهم بالكعبة بالكعبة"
  {at: 2.55, x: 330, y: 500, z: 0.85, rx: 4, ry: 16, icon: 'package', title: 'À confirmer', sub: '#1045 · Monastir · 54 DT', tick: 3.6},
  {at: 2.8, x: 770, y: 520, z: 0.75, rx: 6, ry: -18, icon: 'package', title: 'À confirmer', sub: '#1046 · Ariana · 72 DT', tick: 3.95},
  {at: 3.05, x: 560, y: 860, z: 0.6, rx: -10, ry: 6, icon: 'package', title: 'À confirmer', sub: '#1047 · Gabès · 38 DT'},
  // W3 "شطر نهارك يضيع في الأبال"
  {at: 4.95, x: 180, y: 190, z: 0.45, rx: 10, ry: 20, icon: 'phoneCall', title: 'Appels manqués', sub: '3 clients', tone: 'red'},
  {at: 5.4, x: 880, y: 450, z: 0.65, rx: 2, ry: -22, icon: 'phoneCall', title: 'Appel en cours', sub: '', tone: 'navy', timer: true},
  {at: 5.85, x: 380, y: 940, z: 0.5, rx: -12, ry: 12, icon: 'calendar', title: 'Rappeler Ines', sub: 'Aujourd’hui · 15:00'},
  // W4 "والآدس وقتاش تشوفهم"
  {at: 6.95, x: 760, y: 140, z: 0.55, rx: 12, ry: -10, icon: 'megaphone', title: 'Meta Ads', sub: 'Rapport pas encore vu', tone: 'orange'},
  {at: 7.6, x: 300, y: 860, z: 0.9, rx: -8, ry: 14, icon: 'trendingDown', title: 'Budget pub', sub: '−85 DT aujourd’hui'},
  // W5 "ما زلت كي بديت تتكلّم فيهم… وكوموند تخرج بتعليق"
  {at: 9.0, x: 150, y: 600, z: 0.4, rx: 4, ry: 24, icon: 'package', title: 'Nouvelle commande', sub: '#1048 · Bizerte · 95 DT'},
  {at: 9.5, x: 930, y: 640, z: 0.4, rx: 4, ry: -24, icon: 'package', title: 'Nouvelle commande', sub: '#1049 · Kairouan · 61 DT'},
  {at: 10.5, x: 560, y: 330, z: 0.95, rx: 6, ry: 0, icon: 'message', title: 'Commentaire client', sub: '« Rouge, taille L svp »', tone: 'navy'},
  {at: 11.0, x: 840, y: 930, z: 0.5, rx: -12, ry: -12, icon: 'phoneCall', title: 'Appels manqués', sub: '4 clients', tone: 'red'},
  {at: 11.35, x: 390, y: 110, z: 0.3, rx: 14, ry: 10, icon: 'package', title: 'Nouvelle commande', sub: '#1050 · Mahdia · 49 DT'},
];

const toneStyle = (tone: Tone | undefined) => {
  switch (tone) {
    case 'navy':
      return {bg: 'rgba(11,20,48,0.82)', fg: K.cream, sub: 'rgba(255,246,238,0.7)', chip: `linear-gradient(150deg, ${K.orange2}, ${K.orange})`};
    case 'orange':
      return {bg: 'rgba(255,94,0,0.86)', fg: '#fff', sub: 'rgba(255,255,255,0.85)', chip: 'rgba(255,255,255,0.25)'};
    case 'red':
      return {bg: 'rgba(255,246,238,0.84)', fg: '#B3261E', sub: 'rgba(11,20,48,0.65)', chip: '#E5484D'};
    case 'green':
      return {bg: 'rgba(230,248,238,0.88)', fg: '#0F7A47', sub: 'rgba(11,20,48,0.6)', chip: '#16A864'};
    default:
      return {bg: 'rgba(255,246,238,0.8)', fg: K.navy, sub: 'rgba(11,20,48,0.6)', chip: K.navy};
  }
};

const NotifCard: React.FC<{c: Card; t: number; out: number}> = ({c, t, out}) => {
  if (t < c.at - 0.05) return null;
  const s = spr(t, c.at, 15, 120); // soft settle, not too fast
  const fadeIn = interpolate(t, [c.at, c.at + 0.35], [0, 1], clamp);
  const ticked = c.tick !== undefined && t >= c.tick;
  const tone: Tone | undefined = ticked ? 'green' : c.tone;
  const st = toneStyle(tone);
  const w = 330 + c.z * 110;
  // gentle float
  const fx = Math.sin((t + c.at * 3) * 0.9) * 6;
  const fy = Math.cos((t + c.at * 2) * 0.7) * 8;
  // release: drift up/out + fade + blur
  const dx = (c.x - 540) * 0.35 * out;
  const dy = -120 * out - (1 - c.z) * 60 * out;
  const blur = (1 - c.z) * 2.2 + out * 10 + (1 - fadeIn) * 6;
  const op = fadeIn * (0.55 + c.z * 0.45) * (1 - out);
  const tickPop = c.tick !== undefined ? spr(t, c.tick, 12, 180) : 0;
  const timer = Math.floor(Math.max(0, t - c.at) + 402);
  return (
    <div
      style={{
        position: 'absolute',
        left: c.x + fx + dx,
        top: c.y + fy + dy,
        width: w,
        transform: `translate(-50%,-50%) perspective(900px) rotateX(${c.rx}deg) rotateY(${c.ry}deg) scale(${(0.82 + 0.18 * s) * (0.78 + c.z * 0.34)})`,
        opacity: op,
        filter: `blur(${blur}px)`,
      }}
    >
      <div
        style={{
          borderRadius: 26,
          background: st.bg,
          border: '1.5px solid rgba(255,255,255,0.55)',
          boxShadow: '0 18px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.6)',
          padding: '18px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          backdropFilter: 'blur(6px)',
        }}
      >
        <div style={{width: 58, height: 58, borderRadius: 18, background: st.chip, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transform: `scale(${1 + tickPop * 0.15 - (ticked ? 0.15 : 0)})`}}>
          <Icon name={ticked ? 'check' : c.icon} size={32} color="#fff" stroke={2.6} />
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0}}>
          <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 27, color: st.fg, whiteSpace: 'nowrap'}}>{ticked ? 'Confirmée ✓' : c.title}</span>
          {c.big ? (
            <span style={{fontFamily: F.ui, fontWeight: 800, fontSize: 64, lineHeight: 1, color: '#fff'}}>{c.big}</span>
          ) : (
            <span style={{fontFamily: F.ui, fontWeight: 600, fontSize: 21, color: st.sub, whiteSpace: 'nowrap'}}>
              {c.timer ? `0${Math.floor(timer / 60)}:${String(timer % 60).padStart(2, '0')}` : c.sub}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export const Hook: React.FC = () => {
  const t = useT();
  if (t > HOOK_END + 1.2) return null;
  // ease-in push-in 0 → release, then a slow settle
  const pin = interpolate(t, [0, RELEASE], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const settle = interpolate(t, [RELEASE, HOOK_END], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const scale = 1 + pin * 0.26 + settle * 0.04;
  const rot = pin * 1.5 - settle * 1.5;
  const out = interpolate(t, [RELEASE + 0.05, RELEASE + 1.25], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  // the cards layer zooms a little faster than the room (parallax)
  const cardScale = 1 + pin * 0.4;
  const warm = interpolate(t, [RELEASE, RELEASE + 1.6], [0, 1], clamp);
  const dim = interpolate(t, [RELEASE, RELEASE + 0.9], [0, 1], clamp) * (1 - warm);
  return (
    <AbsoluteFill style={{background: K.navy0, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${scale}) rotate(${rot}deg)`, transformOrigin: '470px 1050px'}}>
        <OffthreadVideo src={staticFile('hook.mp4')} muted style={{width: 1080, height: 1920, objectFit: 'cover'}} />
      </AbsoluteFill>
      {/* top darkening so the cards read, opens up at the release */}
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(4,6,13,${0.45 - warm * 0.25}) 0%, rgba(4,6,13,0.1) 45%, rgba(4,6,13,0) 60%, rgba(4,6,13,0.35) 100%)`}} />
      {/* release: short dim, then warm PayCoin glow from the lamp */}
      <AbsoluteFill style={{background: 'rgba(4,6,13,1)', opacity: dim * 0.25}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 75% 62%, rgba(255,138,61,0.55) 0%, rgba(255,94,0,0.18) 35%, rgba(255,94,0,0) 65%)`, opacity: warm * 0.9, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{transform: `scale(${cardScale})`, transformOrigin: '540px 1000px'}}>
        {[...CARDS].sort((a, b) => a.z - b.z).map((c, i) => (
          <NotifCard key={i} c={c} t={t} out={out} />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
