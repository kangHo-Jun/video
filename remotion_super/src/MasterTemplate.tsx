// ╔══════════════════════════════════════════════════════════════════════╗
// ║                                                                      ║
// ║           🎬 MasterTemplate.tsx — 브랜드 영상 조립 메인              ║
// ║                                                                      ║
// ╚══════════════════════════════════════════════════════════════════════╝
//
// 역할: 씬 블록을 조립해서 하나의 영상으로 만드는 파일
//
// 수정 방법:
//   1. 아래 "씬 설정 구역"에서 각 씬의 길이를 조정
//   2. 필요 없는 씬은 주석 처리
//   3. 씬 순서 바꾸고 싶으면 Sequence 순서 변경
//
// 씬 파일별 수정 포인트:
//   - SceneHook.tsx   → 말풍선 텍스트, 헤드라인
//   - SceneFeature.tsx → 카드 목록, 타이틀
//   - SceneSocial.tsx  → 수치, 파트너 목록
//   - SceneCTA.tsx     → 혜택 목록, CTA 버튼
//   - SceneEnding.tsx  → 브랜드명, 슬로건, URL
// ──────────────────────────────────────────────────────────────────────

import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';

// 씬 컴포넌트 임포트
import { SceneHook } from './scenes/SceneHook';
import { SceneFeature } from './scenes/SceneFeature';
import { SceneSocial } from './scenes/SceneSocial';
import { SceneCTA } from './scenes/SceneCTA';
import { SceneEnding } from './scenes/SceneEnding';

import { C } from './design';
import { f } from './hooks';
import { BRIEF } from './brief';

// ══════════════════════════════════════════════════════════════════════
// ✏️ 씬 설정 구역 — BRIEF 기반 자동 타이밍 계산
// ══════════════════════════════════════════════════════════════════════
//
// 트랜지션 종류 바꾸는 법:
//   presentation={fade()}                         → 크로스페이드
//   presentation={slide({ direction: 'from-right' })} → 슬라이드 (from-left/right/top/bottom)
//   presentation={wipe({ direction: 'from-bottom' })} → 와이프
// ──────────────────────────────────────────────────────────────────────

const TRANSITION_FRAMES = 15; // 0.5초 (기존 CROSSFADE와 동일한 길이감)

const SCENE_DURATIONS = {
  hook: f(BRIEF.hook.duration),
  feature: f(BRIEF.feature.duration),
  social: f(BRIEF.social.duration),
  cta: f(BRIEF.cta.duration),
  ending: f(BRIEF.ending.duration),
};

const TRANSITION_COUNT = 4;

// 총 영상 길이 = 각 씬 길이 합 - 트랜지션이 겹치는 만큼
const TOTAL_DURATION =
  Object.values(SCENE_DURATIONS).reduce((sum, d) => sum + d, 0) -
  TRANSITION_COUNT * TRANSITION_FRAMES;

// ══════════════════════════════════════════════════════════════════════

export const config = {
  durationInFrames: TOTAL_DURATION,
  fps: 30,
  width: 1920,
  height: 1080,
};

export const MasterTemplate: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.darkBg }}>
      <Audio src={staticFile('background.mp3')} volume={0.7} />

      <TransitionSeries style={{ width: '100%', height: '100%' }}>
        {/* ─── 씬 1: 후킹 오프닝 ─────────────────────────── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.hook}>
          <SceneHook />
        </TransitionSeries.Sequence>

        {/* 슬라이드: 후킹 → 기능 소개로 에너지 있게 전환 */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ─── 씬 2: 기능/상품 소개 ──────────────────────── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.feature}>
          <SceneFeature />
        </TransitionSeries.Sequence>

        {/* 와이프: 신뢰/수치 섹션을 드라마틱하게 리빌 */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-bottom' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ─── 씬 3: 신뢰/수치 ────────────────────────────── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.social}>
          <SceneSocial />
        </TransitionSeries.Sequence>

        {/* 슬라이드: 혜택/CTA로 모멘텀 유지 */}
        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-left' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ─── 씬 4: 혜택/행동유도 ────────────────────────── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <SceneCTA />
        </TransitionSeries.Sequence>

        {/* 페이드: 엔딩으로 차분하게 마무리 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ─── 씬 5: 엔딩 ─────────────────────────────────── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.ending}>
          <SceneEnding />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
