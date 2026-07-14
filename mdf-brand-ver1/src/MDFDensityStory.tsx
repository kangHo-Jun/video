// ╔══════════════════════════════════════════════════════════════════════╗
// ║      🎬 MDFDensityStory.tsx — MDF 밀도×휨강도 브랜드 영상 조립         ║
// ╚══════════════════════════════════════════════════════════════════════╝
//
// 출처: https://daesan-inside.blogspot.com/2026/06/mdf_02146588605.html
// 구성: 콜드오픈 → 밀도차트 → 현장사례 → 확인법 → CTA → 대산 브랜드 엔딩
// ──────────────────────────────────────────────────────────────────────

import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';

import { Scene01ColdOpen } from './scenes/Scene01ColdOpen';
import { Scene02DensityChart } from './scenes/Scene02DensityChart';
import { Scene03CaseStudies } from './scenes/Scene03CaseStudies';
import { Scene04Checklist } from './scenes/Scene04Checklist';
import { Scene05CTA } from './scenes/Scene05CTA';
import { Scene06BrandEnding } from './scenes/Scene06BrandEnding';

import { C } from './design';
import { f } from './hooks';
import { CONTENT } from './content';

const TRANSITION_FRAMES = 15; // 0.5초

const SCENE_DURATIONS = {
  coldOpen: f(CONTENT.coldOpen.duration),
  densityChart: f(CONTENT.densityChart.duration),
  caseStudies: f(CONTENT.caseStudies.duration),
  checklist: f(CONTENT.checklist.duration),
  cta: f(CONTENT.cta.duration),
  ending: f(CONTENT.ending.duration),
};

const TRANSITION_COUNT = 5;

const TOTAL_DURATION =
  Object.values(SCENE_DURATIONS).reduce((sum, d) => sum + d, 0) -
  TRANSITION_COUNT * TRANSITION_FRAMES;

export const config = {
  durationInFrames: TOTAL_DURATION,
  fps: 30,
  width: 1920,
  height: 1080,
};

export const MDFDensityStory: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.darkBg }}>
      <Audio src={staticFile('background.mp3')} volume={0.7} />

      <TransitionSeries style={{ width: '100%', height: '100%' }}>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.coldOpen}>
          <Scene01ColdOpen />
        </TransitionSeries.Sequence>

        {/* 와이프: 임팩트 문구에서 데이터 차트로 리빌 */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.densityChart}>
          <Scene02DensityChart />
        </TransitionSeries.Sequence>

        {/* 슬라이드: 차트에서 현장 사례로 */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.caseStudies}>
          <Scene03CaseStudies />
        </TransitionSeries.Sequence>

        {/* 페이드: 사례에서 확인법 가이드로 차분하게 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.checklist}>
          <Scene04Checklist />
        </TransitionSeries.Sequence>

        {/* 슬라이드: 확인법에서 CTA로 모멘텀 유지 */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-left' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <Scene05CTA />
        </TransitionSeries.Sequence>

        {/* 페이드: CTA에서 브랜드 엔딩으로 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.ending}>
          <Scene06BrandEnding />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
