import { Composition } from 'remotion';
// import { DaesanIntro, config as daesanConfig } from './DaesanIntro';
import { MasterTemplate, config } from './MasterTemplate';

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
        id="MasterTemplate"
        component={MasterTemplate}
        durationInFrames={config.durationInFrames}
        fps={config.fps}
        width={config.width}
        height={config.height}
      />
    </>
  );
};
