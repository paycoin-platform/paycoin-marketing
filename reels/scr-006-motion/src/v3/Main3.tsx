import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {DURATION, FPS} from '../theme';
import {AllScenes3, T3} from './Scenes3';
import {PALS, PalProvider} from './kit3';

// [sfx file, at (s), volume, max length (s)]
type Cue = [string, number, number, number?];
const cut = (at: number, v = 0.26): Cue => ['swoosh_quick', at - 0.08, v, 0.7];
const pops = (ats: number[], v = 0.2, f = 'pop_light'): Cue[] => ats.map((a) => [f, a, v] as Cue);

const CUES: Cue[] = [
  ['bass_hit', 0, 0.26, 0.9],
  ...pops([0.0, 0.26, 0.86, 1.36]), ...pops([1.74, 2.52, 3.1], 0.22),
  ['paper_slide', 2.84, 0.22, 0.5], ['paper_slide', 3.42, 0.22, 0.5],
  cut(T3.s2), ...pops([3.95, 4.15, 4.75, 5.75, 6.35], 0.16, 'pop_bubble'), ['whoosh_fast', 5.45, 0.18, 0.7], ['whoosh_fast', 6.55, 0.16, 0.7],
  cut(T3.s3), ['air_zoom', 8.35, 0.22, 0.9], ['thud_wood', 9.2, 0.3], ...pops([9.0, 9.1, 9.25, 9.35], 0.14, 'pop_hard'), ['coins', 11.25, 0.22, 1.2],
  cut(T3.s4), ['logo_impact', 12.38, 0.32, 1.2], ['sweep_small', 12.62, 0.2],
  cut(T3.s5), ...pops([15.55, 15.7, 15.85], 0.16, 'pop_bubble'), ...pops([16.98, 17.85, 18.6, 19.65], 0.24, 'pop_bubble'), ['whoosh_cine', 20.12, 0.24, 1.1],
  ...pops([20.42, 20.55, 20.68, 20.8], 0.14, 'swoosh_quick'),
  cut(T3.s7), ['sweep_small', 23.2, 0.2], ['ding', 25.67, 0.2, 1.0],
  cut(T3.s8), ['riser_rev', 26.6, 0.12, 1.2], ...pops([27.95, 28.6], 0.16, 'pop_bubble'), ['error_click', 28.66, 0.18, 0.5], ['wrong', 29.44, 0.12, 0.8],
  cut(T3.s9), ['pop_hard', 30.05, 0.22, 0.5], ['bleep_ok', 31.66, 0.2], ['confirm2', 33.14, 0.22, 0.6], ['coin_win', 33.78, 0.22, 1.4], ['confirm', 33.8, 0.18, 1.0],
  cut(T3.s10), ['pop_hard', 34.86, 0.22, 0.5], ...pops([36.68, 37.16], 0.22),
  cut(T3.s11), ['click_ui', 37.85, 0.3], ['pop_light', 38.0, 0.2], ['pop_light', 39.59, 0.24], ['ding', 39.62, 0.22, 1.6],
];

export const Main3: React.FC<{music: boolean; pal: 'paycoin' | 'green'}> = ({music, pal}) => (
  <PalProvider value={PALS[pal]}>
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AllScenes3 />
      <Audio src={staticFile('voice.wav')} />
      {music && <Audio src={staticFile('music.mp3')} volume={(f) => interpolate(f, [0, 15, DURATION * FPS - 20, DURATION * FPS], [0, 0.085, 0.085, 0], {extrapolateRight: 'clamp'})} />}
      {CUES.map(([f, at, v, len], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={len ? Math.round(len * FPS) : undefined} layout="none">
          <Audio src={staticFile(`sfx/${f}.mp3`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  </PalProvider>
);
