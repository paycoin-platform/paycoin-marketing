import {Easing, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import fontList from './fontlist.json';
import {REMOVED, toOld} from './timemap';

export const FPS = 30;
// SCR-016 voice = 30.58 s + tail on the CTA
export const DURATION = 31.0; // old (voice) time
export const DURATION_NEW = DURATION - REMOVED;

if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(
    (fontList as [string, string, string, string][]).map(([fam, w, file, range]) => {
      const ff = new FontFace(fam, `url(${staticFile('fonts/' + file)}) format('woff2')`, {weight: w, unicodeRange: range});
      (document.fonts as unknown as {add: (f: FontFace) => void}).add(ff);
      return ff.load();
    }),
  ).then(() => continueRender(h));
}

export const F = {it: "'PJ Italic', 'Plus Jakarta Sans', sans-serif", ui: "'Plus Jakarta Sans', sans-serif", serif: "'Serif It', Georgia, serif", mono: "'DM Mono', monospace"};

/* 'envelope board' paper recipe in PayCoin colours */
export const K = {
  bg: '#F7F2EA',
  ink: '#0B1430',
  text: '#2B3248',
  mute: '#8B93A7',
  ghost: '#CBC6BD',
  line: '#5A6275',
  orange: '#FF5E00',
  orange2: '#FF8A3D',
  gold: '#F2B33D',
  red: '#E5484D',
  wa: '#25D366',
  excel: '#1D7044',
  white: '#FFFFFF',
  navy: '#081226',
  navy2: '#0E1B36',
  navyCard: '#13213F',
  navyLine: '#24345A',
  cream: '#F7F2EA',
};
export const SHADOW = '0 26px 60px rgba(11,20,48,0.16), 0 6px 16px rgba(11,20,48,0.08)';

/** old (original voice) time of the current frame */
export const useT = () => toOld(useCurrentFrame() / FPS);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const IN = Easing.bezier(0.55, 0, 1, 0.45);

export const ramp = (t: number, a: number, b: number, e: 'out' | 'inout' | 'in' = 'out') =>
  interpolate(t, [a, b], [0, 1], {...clamp, easing: e === 'out' ? OUT : e === 'in' ? IN : INOUT});

export const spr = (t: number, at: number, damping = 12, stiffness = 170) =>
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 0.8}});

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** mix two hex colours */
export const mix = (a: string, b: string, p: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * p)).join(',')})`;
};
