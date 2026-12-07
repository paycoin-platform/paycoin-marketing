import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F, pop, useT} from './theme';
import {PAGES} from './transcript';

const COL = {k: C.orange, r: '#FF6B6F', g: '#3DDC8A'} as const;
const isLatin = (s: string) => /[A-Za-zéèàç]/.test(s);

export const Captions: React.FC = () => {
  const t = useT();
  let idx = -1;
  for (let i = 0; i < PAGES.length; i++) if (t >= PAGES[i][0][1] - 0.02) idx = i;
  if (idx < 0) return null;
  const page = PAGES[idx];
  const next = PAGES[idx + 1];
  const last = page[page.length - 1][1];
  const end = next ? next[0][1] : 99;
  if (t > Math.min(end, last + 1.4)) return null;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 70,
          right: 70,
          top: 1500,
          height: 200,
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          direction: 'rtl',
          justifyContent: 'center',
          alignItems: 'center',
          alignContent: 'center',
          columnGap: 18,
          rowGap: 0,
        }}
      >
        {page.map(([w, s, k], i) => {
          const p = pop(t, s - 0.03);
          if (t < s - 0.03) return null;
          const nextS = page[i + 1]?.[1] ?? end;
          const active = t >= s && t < nextS;
          const latin = isLatin(w);
          return (
            <span
              key={i}
              style={{
                fontFamily: latin ? F.ui : F.ar,
                fontWeight: 800,
                fontSize: latin ? 62 : 70,
                lineHeight: 1.25,
                letterSpacing: latin ? -1 : 0,
                color: k ? COL[k] : C.white,
                opacity: Math.min(1, p * 1.4),
                transform: `translateY(${(1 - p) * 26}px) scale(${(0.75 + 0.25 * p) * (active ? 1.06 : 1)})`,
                textShadow: '0 4px 18px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)',
                display: 'inline-block',
                direction: latin ? 'ltr' : 'rtl',
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
