import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background} from './Parts';
import {Captions} from './Captions';
import {CTA, Hook, Logo, Stage, T, useDim} from './Scenes';
import {Sound} from './Sound';
import {useT} from './theme';

export const Main: React.FC<{music: boolean}> = ({music}) => {
  const t = useT();
  const dim = useDim();
  return (
    <AbsoluteFill style={{backgroundColor: '#0C0D10'}}>
      <Background dim={dim} />
      {t < T.cut2 && <Hook />}
      {t >= T.cut2 && t < T.cut5 && <Stage />}
      {t >= T.cut5 && <CTA />}
      <Captions />
      <Logo />
      <Sound music={music} />
    </AbsoluteFill>
  );
};
