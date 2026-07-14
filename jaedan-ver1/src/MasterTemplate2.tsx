import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SceneHook2 } from './scenes2/SceneHook2';
import { SceneProgram2 } from './scenes2/SceneProgram2';
import { SceneCompare2 } from './scenes2/SceneCompare2';
import { SceneEnding2 } from './scenes2/SceneEnding2';
import { C2 } from './design2';
import { f } from './hooks';

const SCENE_CONFIG = {
  hook:    { start: 0.0,  duration: 6.0 },
  compare: { start: 5.5,  duration: 7.0 },
  program: { start: 12.0, duration: 8.0 },
  ending:  { start: 20.0, duration: 8.0 },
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
    <AbsoluteFill style={{ backgroundColor: C2.cream }}>
      <Sequence from={f(SCENE_CONFIG.hook.start)}    durationInFrames={f(SCENE_CONFIG.hook.duration)}    style={{ zIndex: 1 }}><SceneHook2 /></Sequence>
      <Sequence from={f(SCENE_CONFIG.compare.start)} durationInFrames={f(SCENE_CONFIG.compare.duration)} style={{ zIndex: 2 }}><SceneCompare2 /></Sequence>
      <Sequence from={f(SCENE_CONFIG.program.start)} durationInFrames={f(SCENE_CONFIG.program.duration)} style={{ zIndex: 3 }}><SceneProgram2 /></Sequence>
      <Sequence from={f(SCENE_CONFIG.ending.start)}  durationInFrames={f(SCENE_CONFIG.ending.duration)}  style={{ zIndex: 4 }}><SceneEnding2 /></Sequence>
    </AbsoluteFill>
  );
};
