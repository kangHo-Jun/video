import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { f } from './animations/hooks';
import { SceneCompare2 } from './episodes/SceneCompare2';
import { SceneEnding2 } from './episodes/SceneEnding2';
import { SceneHook2 } from './episodes/SceneHook2';
import { SceneProgram2 } from './episodes/SceneProgram2';
import { ThemeProvider } from './themes/ThemeContext';

const SCENE_CONFIG = {
  hook: { start: 0.0, duration: 6.0 },
  compare: { start: 5.5, duration: 7.0 },
  program: { start: 12.0, duration: 10.0 },
  ending: { start: 21.5, duration: 8.0 },
};

const TOTAL = SCENE_CONFIG.ending.start + SCENE_CONFIG.ending.duration;

export const config2 = {
  durationInFrames: f(TOTAL),
  fps: 30,
  width: 1920,
  height: 1080,
};

export const MasterTemplate2: React.FC = () => {
  return (
    <ThemeProvider>
      <Audio
        src={staticFile('background.mp3')}
        volume={0.4}
      />
      <AbsoluteFill style={{ backgroundColor: '#0A0A0A' }}>
        <Sequence from={f(SCENE_CONFIG.hook.start)} durationInFrames={f(SCENE_CONFIG.hook.duration)} style={{ zIndex: 1 }}>
          <SceneHook2 />
        </Sequence>
        <Sequence from={f(SCENE_CONFIG.compare.start)} durationInFrames={f(SCENE_CONFIG.compare.duration)} style={{ zIndex: 2 }}>
          <SceneCompare2 />
        </Sequence>
        <Sequence from={f(SCENE_CONFIG.program.start)} durationInFrames={f(SCENE_CONFIG.program.duration)} style={{ zIndex: 3 }}>
          <SceneProgram2 />
        </Sequence>
        <Sequence from={f(SCENE_CONFIG.ending.start)} durationInFrames={f(SCENE_CONFIG.ending.duration)} style={{ zIndex: 4 }}>
          <SceneEnding2 />
        </Sequence>
      </AbsoluteFill>
    </ThemeProvider>
  );
};
