import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, DURATION} from './theme';

export const RemotionRoot = () => (
  <Composition id="SCR010" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} />
);
