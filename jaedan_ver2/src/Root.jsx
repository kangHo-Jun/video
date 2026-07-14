import { Composition } from 'remotion';
// import { DaesanIntro, config as daesanConfig } from './DaesanIntro';
import { MasterTemplate2, config2 } from './MasterTemplate2';

export const RemotionRoot = () => {
  return (
    <>
      {/* <Composition
        id="DaesanIntro"
        component={DaesanIntro}
        durationInFrames={daesanConfig.durationInFrames}
        fps={daesanConfig.fps}
        width={daesanConfig.width}
        height={daesanConfig.height}
      /> */}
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
