// ╔══════════════════════════════════════════════════════════════════════╗
// ║           🎬 MasterTemplate.tsx — 단열재 비교 영상 조립               ║
// ╚══════════════════════════════════════════════════════════════════════╝
//
// 씬 구성 (docs/video-brief.md 기준):
//   - SceneOpening   → 씬1: 오프닝 후킹 (완료)
//   - SceneStructure → 씬2: 구조 대비 (완료)
//   - SceneMoisture  → 씬3: 습기 테스트 (완료)
//   - SceneCTA       → 씬4: 적재적소 CTA (완료)
//   - SceneBrandEnding → 씬5: 대산 브랜드 클로징 — 로고 팝 피날레 (완료)
//
// 씬 전환: TransitionSeries + fade (18프레임/0.6초, 씬 간 크로스페이드).
// 각 씬 내부의 자체 fadeOut은 제거됨 — 트랜지션과 이중으로 겹치면
// hold 구간이 다시 흐려지므로, 크로스페이드는 여기서만 처리한다.
// ──────────────────────────────────────────────────────────────────────

import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';

import { SceneOpening } from './scenes/SceneOpening';
import { SceneStructure } from './scenes/SceneStructure';
import { SceneMoisture } from './scenes/SceneMoisture';
import { SceneCTA } from './scenes/SceneCTA';
import { SceneBrandEnding } from './scenes/SceneBrandEnding';

import { C } from './design';
import { f } from './hooks';
import { BRIEF } from './brief';

const TRANSITION_FRAMES = 18; // 0.6초

const SCENE_DURATIONS = {
  opening: f(BRIEF.opening.duration),
  structure: f(BRIEF.structure.duration),
  moisture: f(BRIEF.moisture.duration),
  cta: f(BRIEF.cta.duration),
  ending: f(BRIEF.ending.duration),
};

const TRANSITION_COUNT = 4;
const TOTAL_FRAMES =
  SCENE_DURATIONS.opening +
  SCENE_DURATIONS.structure +
  SCENE_DURATIONS.moisture +
  SCENE_DURATIONS.cta +
  SCENE_DURATIONS.ending -
  TRANSITION_COUNT * TRANSITION_FRAMES;

export const config = {
  durationInFrames: TOTAL_FRAMES,
  fps: 30,
  width: 1080,
  height: 1920,
};

export const MasterTemplate: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.pinkBg }}>
      <TransitionSeries name="MasterTemplate">
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.opening}>
          <SceneOpening />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.structure}>
          <SceneStructure />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.moisture}>
          <SceneMoisture />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <SceneCTA />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.ending}>
          <SceneBrandEnding />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
