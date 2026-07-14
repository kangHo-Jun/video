import { Composition } from 'remotion';
import { MasterTemplate, config } from './MasterTemplate';
import { MasterTemplate2, config2 } from './MasterTemplate2';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="MasterTemplate"
        component={MasterTemplate}
        durationInFrames={config.durationInFrames}
        fps={config.fps}
        width={config.width}
        height={config.height}
      />
      <Composition
        id="MasterTemplate2"
        component={MasterTemplate2}
        durationInFrames={config2.durationInFrames}
        fps={config2.fps}
        width={config2.width}
        height={config2.height}
      />
    </>
  );
};