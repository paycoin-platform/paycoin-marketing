import {Composition} from 'remotion';
import {Video} from './Video';
import {Video2} from './Video2';
import {FPS, DURATION} from './theme';

export const RemotionRoot = () => (
  <>
  <Composition id="SCR009" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} />
  <Composition id="SCR009V2" component={Video2} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} />
  </>
);
