import { Composition } from 'remotion';
import { MDFDensityStory, config } from './MDFDensityStory';

export const RemotionRoot = () => {
  return (
    <Composition
      id="MDFDensityStory"
      component={MDFDensityStory}
      durationInFrames={config.durationInFrames}
      fps={config.fps}
      width={config.width}
      height={config.height}
    />
  );
};