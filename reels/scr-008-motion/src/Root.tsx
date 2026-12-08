import {Composition} from 'remotion';
import {Main} from './Main';
import {FPS, DURATION} from './theme';

export const RemotionRoot = () => (
  <>
    <Composition id="SCR008A" component={Main} defaultProps={{music: 'A' as const}} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} />
    <Composition id="SCR008B" component={Main} defaultProps={{music: 'B' as const}} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} />
  </>
);
