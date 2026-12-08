import {Easing, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import fontList from './fontlist.json';

export const FPS = 30;
// SCR-008 enhanced voice = 29.48 s + end card
export const DURATION = 31.5;

// Fonts served locally from public/fonts (same families as app.paycoin.uno)
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(
    (fontList as [string, string, string, string][]).map(([fam, w, file, range]) => {
      const ff = new FontFace(fam, `url(${staticFile('fonts/' + file)}) format('woff2')`, {weight: w, unicodeRange: range});
      (document.fonts as unknown as {add: (f: FontFace) => void}).add(ff);
      return ff.load();
    }),
  ).then(() =>
    Promise.all(
      [['500', 'Oswald-500.ttf'], ['700', 'Oswald-700.ttf']].map(([w, file]) => {
        const ff = new FontFace('Oswald', `url(${staticFile('fonts/' + file)}) format('truetype')`, {weight: w});
        (document.fonts as unknown as {add: (f: FontFace) => void}).add(ff);
        return ff.load();
      }),
    ),
  ).then(() => continueRender(h));
}

export const F = {
  ui: "'Plus Jakarta Sans', sans-serif",
  ar: "'Cairo', sans-serif",
  cond: "'Oswald', 'Cairo', sans-serif",
};

// PayCoin brand (app favicon: #FF5E00) + brief colours (dark bg, cream cards, red agent, green service)
export const C = {
  bg: '#0C0D10',
  bg2: '#17181D',
  cream: '#F6F0E4',
  cream2: '#EDE4D3',
  ink: '#16171B',
  mute: '#6E6A62',
  line: '#D9CFBC',
  orange: '#FF5E00',
  red: '#E5484D',
  redSoft: '#FBE3E1',
  green: '#16A864',
  greenSoft: '#DDF3E7',
  white: '#FFFFFF',
};

export const useT = () => useCurrentFrame() / FPS;

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);

/** 0→1 eased ramp between a and b (seconds) */
export const ramp = (t: number, a: number, b: number, inout = false) =>
  interpolate(t, [a, b], [0, 1], {...clamp, easing: inout ? INOUT : OUT});

/** spring from absolute second `at` */
export const pop = (t: number, at: number, bouncy = true) =>
  t < at
    ? 0
    : spring({
        frame: (t - at) * FPS,
        fps: FPS,
        config: bouncy ? {damping: 11, stiffness: 170, mass: 0.8} : {damping: 22, stiffness: 160},
      });

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
