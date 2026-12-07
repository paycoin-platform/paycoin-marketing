import {Composition} from 'remotion';
import {Main} from './Main';
import {Main2} from './v2/Main2';
import {FPS, DURATION} from './theme';

export const RemotionRoot = () => (
  <>
  <Composition
    id="Reel"
    component={Main}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={Math.ceil(DURATION * FPS)}
    defaultProps={{music: true}}
  />

  <Composition id="ReelV2" component={Main2} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} defaultProps={{music: true}} />
  </>
);
