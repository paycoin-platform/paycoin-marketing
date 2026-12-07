import {Composition} from 'remotion';
import {Main} from './Main';
import {FPS, DURATION} from './theme';

export const RemotionRoot = () => (
  <Composition
    id="Reel"
    component={Main}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={Math.ceil(DURATION * FPS)}
    defaultProps={{music: true}}
  />
);
