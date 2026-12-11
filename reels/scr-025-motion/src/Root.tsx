import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, DURATION_NEW} from './theme';

export const RemotionRoot = () => (
  <Composition id="SCR025" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION_NEW * FPS)} />
);
