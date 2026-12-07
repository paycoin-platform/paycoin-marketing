import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {DURATION, FPS} from '../theme';
import {AllScenes} from './Scenes2';

// [sfx file, at (s), volume, max length (s)]
type Cue = [string, number, number, number?];
const whip = (at: number, v = 0.32): Cue[] => [['whoosh_fast', at - 0.12, v, 0.9]];
const typing = (at: number, n: number): Cue[] => Array.from({length: n}, (_, i) => ['type_click', at + i * 0.035 * 2, 0.12] as Cue);

const CUES: Cue[] = [
  ['bass_hit', 0, 0.3, 0.9],
  ['pop_light', 0.02, 0.3],
  ...typing(0.26, 4), ...typing(0.86, 5),
  ['pop_light', 1.74, 0.28],
  ...typing(2.52, 3), ['thud_wood', 2.66, 0.45], ['error_click', 2.68, 0.18, 0.5],
  ...typing(3.1, 3), ['thud_wood', 3.24, 0.45], ['error_click', 3.26, 0.18, 0.5],
  ...whip(3.86),
  ['pop_light', 5.5, 0.25], ['pop_bubble', 7.0, 0.3], ['pop_bubble', 7.56, 0.26],
  ...whip(8.3, 0.28),
  ...[8.45, 8.62, 9.15, 9.35, 9.95, 10.2, 10.45, 10.65, 10.9].map((a, i) => [i % 2 ? 'pop_hard' : 'swoosh_quick', a, 0.2, 0.5] as Cue),
  ['error_click', 9.15, 0.2, 0.5],
  ['tech_slide', 12.08, 0.3, 0.5], ['air_zoom', 12.2, 0.3, 0.8], ['logo_impact', 12.38, 0.34, 1.2], ['bleep_ok', 12.6, 0.2],
  ...whip(13.5), ['pop_light', 13.55, 0.25], ['sweep_small', 13.6, 0.2],
  ...whip(15.4), ...[15.5, 15.65, 15.8, 15.95, 16.1].map((a) => ['pop_bubble', a, 0.18] as Cue),
  ...whip(16.95, 0.3), ['swoosh_quick', 17.8, 0.26, 0.6], ['swoosh_quick', 18.54, 0.26, 0.6], ['swoosh_quick', 19.58, 0.26, 0.6],
  ['confirm2', 17.05, 0.16, 0.5], ['confirm2', 17.92, 0.16, 0.5], ['confirm2', 18.66, 0.16, 0.5], ['confirm2', 19.7, 0.16, 0.5],
  ['whoosh_cine', 20.15, 0.26, 1.2],
  ...whip(23.05), ...[23.9, 24.05, 24.2, 24.35, 24.5, 24.65].map((a) => ['pop_light', a, 0.22] as Cue), ['ding', 25.72, 0.18, 1.0],
  ...whip(26.55), ['riser_rev', 26.6, 0.12, 1.3],
  ...whip(27.9), ['error_click', 28.66, 0.2, 0.5], ['wrong', 29.44, 0.12, 0.8], ['pop_bubble', 28.7, 0.2],
  ...whip(29.93, 0.28), ['logo_impact', 30.45, 0.18, 0.8], ['bleep_ok', 31.66, 0.2],
  ['pop_hard', 32.72, 0.2, 0.5], ['click_ui', 32.8, 0.2], ['click_ui', 32.9, 0.2], ['click_ui', 33.0, 0.2], ['confirm2', 33.14, 0.22, 0.6],
  ['select', 33.72, 0.25, 0.5], ['coin_win', 33.78, 0.2, 1.4], ['confirm', 34.0, 0.2, 1.0], ['riser_rev', 34.0, 0.14, 0.6], ['zoom_impact', 34.5, 0.22, 0.8],
  ['pop_light', 34.62, 0.26], ['pop_bubble', 36.68, 0.26], ['pop_bubble', 37.16, 0.26],
  ...whip(37.75), ['click_ui', 38.0, 0.35], ['select', 38.05, 0.2, 0.5], ['pop_hard', 39.56, 0.22, 0.5], ['ding', 39.62, 0.24, 1.6],
];

export const Main2: React.FC<{music: boolean}> = ({music}) => (
  <AbsoluteFill style={{backgroundColor: '#0B0A0D'}}>
    <AllScenes />
    <Audio src={staticFile('voice.wav')} />
    {music && <Audio src={staticFile('music.mp3')} volume={(f) => interpolate(f, [0, 15, DURATION * FPS - 20, DURATION * FPS], [0, 0.085, 0.085, 0], {extrapolateRight: 'clamp'})} />}
    {CUES.map(([f, at, v, len], i) => (
      <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={len ? Math.round(len * FPS) : undefined} layout="none">
        <Audio src={staticFile(`sfx/${f}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
