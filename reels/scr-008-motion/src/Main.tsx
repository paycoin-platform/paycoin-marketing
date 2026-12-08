import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {DURATION, F, FPS, clamp, useT} from './theme';
import {K} from './kit';
import {Hook, RELEASE} from './Hook';
import {Body, T} from './Body';

/* phrase captions (derja), times = voice */
const CAPS: [number, number, string][] = [
  [0.0, 2.4, 'أربعين كوموند في النهار… والتليفون ما يسكتش'],
  [2.48, 4.7, 'باش تكونفرمي فيهم بالكعبة بالكعبة'],
  [4.85, 6.75, 'شطر نهارك يضيع في الأبال'],
  [6.85, 8.75, 'والآدس… وقتاش تشوفهم؟'],
  [8.9, 12.05, 'ما زلت كي بديت تتكلّم فيهم… وكوموند تخرج بتعليق'],
  [12.2, 15.15, 'اللي مريّق الأمور وما يكلّمش وحدو… مرتاح'],
  [15.28, 18.05, 'أما تنجم تنظّم الفوضى هذي الكل من بلاصة وحدة'],
  [18.2, 20.75, 'الكوموندات متاعك في ليستة وحدة بالستاتو'],
  [20.9, 23.5, 'ما عادش تنسى شكون كلّمت… ودوب الكوموند تظهرلك'],
  [23.62, 26.35, 'يا تخدم وحدك من الآب… يا نكمّلو معاك احنا'],
  [26.55, 29.2, 'اكتب «E-com tips» في الكومنتار وتبّعونا'],
];

const Captions: React.FC = () => {
  const t = useT();
  const c = CAPS.find(([a, b]) => t >= a - 0.05 && t < b + 0.1);
  if (!c) return null;
  const [a, b, text] = c;
  const inP = interpolate(t, [a - 0.05, a + 0.25], [0, 1], clamp);
  const outP = interpolate(t, [b - 0.05, b + 0.1], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1615, display: 'flex', justifyContent: 'center', opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 18}px)`}}>
      <div style={{maxWidth: 940, padding: '16px 34px 20px', borderRadius: 34, background: 'rgba(4,6,13,0.62)', border: '1.5px solid rgba(255,255,255,0.14)', boxShadow: '0 14px 36px rgba(0,0,0,0.3)', backdropFilter: 'blur(10px)'}}>
        <div style={{fontFamily: F.ar, fontWeight: 800, fontSize: 52, lineHeight: 1.35, color: '#fff', textAlign: 'center', direction: 'rtl'}}>{text}</div>
      </div>
    </div>
  );
};

/* ---------- sound ---------- */
type Cue = [number, string, number, number?]; // time, file, volume, max duration (s)
const CUES: Cue[] = [
  // hook: heartbeat hits on each sentence (like the low booms of the reference)
  [0.0, 'boom_heart', 0.55],
  [2.5, 'boom_heart', 0.4],
  [4.86, 'boom_heart', 0.4],
  [6.84, 'boom_heart', 0.45],
  [8.9, 'boom_heart', 0.35],
  // cards
  [0.05, 'notif_pop', 0.3],
  [0.3, 'pop_long', 0.45],
  [0.6, 'notif_dry', 0.3],
  [0.95, 'notif_pop', 0.28],
  [1.3, 'ring_marimba', 0.16, 2.6],
  [1.85, 'notif_dry', 0.25],
  [2.55, 'notif_pop', 0.28],
  [2.8, 'notif_dry', 0.28],
  [3.05, 'notif_pop', 0.25],
  [3.6, 'check_box', 0.7],
  [3.6, 'tone_quick', 0.18],
  [3.95, 'check_box', 0.7],
  [3.95, 'tone_quick', 0.18],
  [4.95, 'notif_dry', 0.3],
  [5.4, 'notif_pop', 0.28],
  [5.85, 'notif_dry', 0.25],
  [6.95, 'notif_pop', 0.32],
  [7.6, 'notif_dry', 0.28],
  [9.0, 'notif_dry', 0.22],
  [9.5, 'notif_pop', 0.22],
  [10.5, 'notif_pop', 0.32],
  [11.0, 'notif_dry', 0.25],
  [11.35, 'notif_pop', 0.2],
  // build and release
  [RELEASE - 2.45, 'swell', 0.32, 3.2],
  [RELEASE, 'sparkle_whoosh', 0.55],
  [RELEASE + 0.1, 'magic_sweep', 0.3],
  // body
  [T.rise, 'swoosh_cine', 0.5],
  [T.pull, 'ui_zoom_out', 0.7],
  [T.pull + 0.6, 'ui_select', 0.25],
  [T.pull + 1.0, 'pop_long', 0.25],
  [T.zoom, 'air_woosh', 0.4],
  [T.zoom + 0.25, 'ui_zoom_in', 0.8],
  [T.list, 'tech_affirm', 0.5],
  [T.list + 0.45, 'sweep_short', 0.35],
  [T.list + 1.05, 'notif_dry', 0.28],
  [T.list + 1.27, 'notif_dry', 0.26],
  [T.list + 1.49, 'notif_dry', 0.26],
  [T.list + 1.71, 'notif_dry', 0.26],
  [20.05, 'sparkle_intro', 0.25],
  [T.wipe, 'swoosh_fly', 0.7],
  [T.calls + 0.15, 'ui_start', 0.25],
  [T.calls + 0.75, 'check_box', 0.6],
  [T.calls + 1.07, 'check_box', 0.5],
  [T.calls + 1.39, 'check_box', 0.5],
  [T.notif, 'notif_pop', 0.6],
  [T.two - 0.1, 'sweep_future', 0.55],
  [T.two + 0.3, 'zoom_move', 0.35],
  [T.two + 0.35, 'pop_long', 0.3],
  [T.two + 1.45, 'notif_dry', 0.3],
  [T.two + 1.65, 'zoom_move', 0.35],
  [T.two + 1.7, 'pop_long', 0.3],
  [T.cta - 0.12, 'swoosh_fast2', 0.5],
  [T.cta + 0.05, 'coin_magic', 0.45],
  [T.cta + 0.65, 'phone_typing', 0.45, 0.85],
  [T.cta + 1.6, 'ui_select', 0.45],
  [T.cta + 1.95, 'pop_long', 0.35],
  [T.cta + 2.3, 'check_box', 0.6],
  [T.end, 'magic_sweep', 0.45],
  [T.end + 0.35, 'logo_hit', 0.55],
  [T.end + 0.45, 'coin_prize', 0.25],
];

const Sfx: React.FC = () => (
  <>
    {CUES.map(([at, f, v, max], i) => (
      <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={max ? Math.round(max * FPS) : undefined} layout="none">
        <Audio
          src={staticFile(`sfx/${f}.wav`)}
          volume={(fr) => (max ? v * interpolate(fr, [max * FPS - 10, max * FPS], [1, 0], clamp) : v)}
        />
      </Sequence>
    ))}
  </>
);

/* music: low-passed and quiet under the hook, opens at the release, full from the phone rise */
const Music: React.FC<{track: 'A' | 'B'}> = ({track}) => {
  const end = DURATION * FPS;
  const full = track === 'A' ? 0.5 : 0.55;
  const lp = track === 'A' ? 0.22 : 0.3;
  return (
    <>
      <Audio
        src={staticFile(`music${track}_lp.wav`)}
        volume={(f) => interpolate(f, [0, 12, (RELEASE + 1.5) * FPS, (T.rise + 0.3) * FPS], [0, lp, lp, 0], clamp)}
      />
      <Audio
        src={staticFile(`music${track}.wav`)}
        volume={(f) =>
          interpolate(
            f,
            [(RELEASE + 0.8) * FPS, (T.rise - 0.1) * FPS, 29.0 * FPS, 29.6 * FPS, end - 24, end],
            [0, full, full, full * 1.45, full * 1.45, 0],
            clamp,
          )
        }
      />
    </>
  );
};

export const Main: React.FC<{music: 'A' | 'B'}> = ({music}) => (
  <AbsoluteFill style={{background: K.navy0}}>
    <Hook />
    <Body />
    <Captions />
    <Audio src={staticFile('voice.wav')} />
    <Music track={music} />
    <Sfx />
  </AbsoluteFill>
);
