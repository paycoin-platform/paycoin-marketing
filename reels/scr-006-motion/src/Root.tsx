import {Composition} from 'remotion';
import {Main} from './Main';
import {Main2} from './v2/Main2';
import {Main3} from './v3/Main3';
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
  <Composition id="ReelV3" component={Main3} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} defaultProps={{music: true, pal: 'paycoin' as 'paycoin' | 'green'}} />
  <Composition id="ReelV3Green" component={Main3} width={1080} height={1920} fps={FPS} durationInFrames={Math.ceil(DURATION * FPS)} defaultProps={{music: true, pal: 'green' as 'paycoin' | 'green'}} />
  </>
);
