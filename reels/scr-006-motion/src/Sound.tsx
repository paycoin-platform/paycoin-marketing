import React from 'react';
import {Audio, Sequence, staticFile, interpolate} from 'remotion';
import {FPS, DURATION} from './theme';
import {T} from './Scenes';

// [file, at (s), volume, max length (s)]
type Cue = [string, number, number, number?];

const CUES: Cue[] = [
  ['bass_hit', 0.0, 0.32, 0.9],
  ['pop_light', 0.02, 0.35],
  ['pop_light', 0.3, 0.3],
  ['sweep_small', 1.72, 0.18],
  ['pop_bubble', 1.95, 0.2],
  ['thud_wood', T.stampTeam, 0.55],
  ['error_click', T.stampTeam + 0.02, 0.22, 0.5],
  ['thud_wood', T.stampDepot, 0.55],
  ['error_click', T.stampDepot + 0.02, 0.22, 0.5],
  // scene 2
  ['whoosh_fast', T.cut2 - 0.08, 0.32, 1.0],
  ...[0, 0.09, 0.18, 0.27, 0.36, 0.45].map((d) => ['type_click', T.agentTitle + d, 0.16] as Cue),
  ['pop_bubble', T.salary, 0.3],
  ['error_click', T.orders + 0.05, 0.25, 0.6],
  ['tech_slide', T.orders + 0.1, 0.16, 1.0],
  ['pop_bubble', T.same, 0.28],
  // scene 3
  ['swoosh_quick', T.agentOut - 0.05, 0.3, 0.8],
  ['whoosh_cine', T.serviceIn, 0.3, 1.2],
  ['bleep_ok', T.serviceTitle, 0.3],
  ['air_zoom', T.tounes - 0.5, 0.18, 1.2],
  ['pop_light', T.tounes, 0.3],
  ['confirm2', T.confirmation + 0.1, 0.22, 0.6],
  ['confirm2', T.stockage + 0.1, 0.22, 0.6],
  ['confirm2', T.packing + 0.1, 0.22, 0.6],
  ['pop_light', T.suivi, 0.3],
  ['tech_slide', T.dashboard, 0.22, 1.2],
  ['click_ui', T.dashboard + 0.6, 0.3],
  ['sweep_small', T.sweep, 0.22],
  // scene 4
  ['whoosh_fast', T.shift - 0.05, 0.3, 1.0],
  ['swoosh_quick', T.together - 0.05, 0.2, 0.7],
  ['riser_rev', T.lineDraw - 0.3, 0.16, 1.1],
  ['pop_hard', T.lineDraw + 0.55, 0.22, 0.5],
  // scene 5
  ['bass_hit', T.cut5, 0.4, 1.0],
  ['error_click', T.ctaSalary, 0.25, 0.5],
  ['wrong', T.maTbi3ch, 0.14, 0.9],
  ['confirm', T.commission, 0.22, 1.2],
  ['pop_bubble', T.livre, 0.3],
  ['coin_win', T.paye, 0.2, 1.6],
  ['pop_light', T.abonnement, 0.32],
  ['pop_bubble', T.depotChips, 0.26],
  ['pop_bubble', T.depotChips + 0.3, 0.22],
  ['whoosh_cine', T.save - 0.25, 0.28, 1.0],
  ['click_ui', T.save, 0.4],
  ['select', T.save + 0.05, 0.22, 0.5],
  ['swoosh_quick', T.msgIn - 0.1, 0.2, 0.6],
  ['ding', T.msg, 0.26, 1.6],
  ['logo_impact', T.logo, 0.3, 1.1],
];

export const Sound: React.FC<{music: boolean}> = ({music}) => (
  <>
    <Audio src={staticFile('voice.wav')} volume={1} />
    {music && (
      <Audio
        src={staticFile('music.mp3')}
        volume={(f) => interpolate(f, [0, 15, DURATION * FPS - 20, DURATION * FPS], [0, 0.09, 0.09, 0], {extrapolateRight: 'clamp'})}
      />
    )}
    {CUES.map(([f, at, v, len], i) => (
      <Sequence key={i} from={Math.max(0, Math.round(at * FPS))} durationInFrames={len ? Math.round(len * FPS) : undefined} layout="none">
        <Audio src={staticFile(`sfx/${f}.mp3`)} volume={v} />
      </Sequence>
    ))}
  </>
);
