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
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';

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

const CROSSFADE = 0.5;

const SCENE_CONFIG = {
  hook: { 
    start: 0, 
    duration: BRIEF.hook.duration 
  },
  feature: { 
    start: BRIEF.hook.duration - CROSSFADE, 
    duration: BRIEF.feature.duration 
  },
  social: { 
    start: (BRIEF.hook.duration - CROSSFADE) + BRIEF.feature.duration - CROSSFADE, 
    duration: BRIEF.social.duration 
  },
  cta: { 
    start: ((BRIEF.hook.duration - CROSSFADE) + BRIEF.feature.duration - CROSSFADE) + BRIEF.social.duration - CROSSFADE, 
    duration: BRIEF.cta.duration 
  },
  ending: { 
    start: (((BRIEF.hook.duration - CROSSFADE) + BRIEF.feature.duration - CROSSFADE) + BRIEF.social.duration - CROSSFADE) + BRIEF.cta.duration - CROSSFADE, 
    duration: BRIEF.ending.duration 
  },
};

// 총 영상 길이 계산 (마지막 씬 start + duration)
const TOTAL_DURATION = SCENE_CONFIG.ending.start + SCENE_CONFIG.ending.duration;

// ══════════════════════════════════════════════════════════════════════

export const config = {
  durationInFrames: f(TOTAL_DURATION),
  fps: 30,
  width: 1920,
  height: 1080,
};

export const MasterTemplate: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.darkBg }}>

      {/* ─── 씬 1: 후킹 오프닝 ─────────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.hook.start)}
        durationInFrames={f(SCENE_CONFIG.hook.duration)}
        style={{ zIndex: 1 }}
      >
        <SceneHook />
        <Audio src={staticFile('narration_1_hook.mp3')} />
      </Sequence>

      {/* ─── 씬 2: 기능/상품 소개 ──────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.feature.start)}
        durationInFrames={f(SCENE_CONFIG.feature.duration)}
        style={{ zIndex: 2 }}
      >
        <SceneFeature />
        <Audio src={staticFile('narration_2_grade.mp3')} />
      </Sequence>

      {/* ─── 씬 3: 신뢰/수치 ────────────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.social.start)}
        durationInFrames={f(SCENE_CONFIG.social.duration)}
        style={{ zIndex: 3 }}
      >
        <SceneSocial />
        <Audio src={staticFile('narration_3_moisture.mp3')} />
      </Sequence>

      {/* ─── 씬 4: 혜택/행동유도 ────────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.cta.start)}
        durationInFrames={f(SCENE_CONFIG.cta.duration)}
        style={{ zIndex: 4 }}
      >
        <SceneCTA />
        <Audio src={staticFile('narration_4_span.mp3')} />
      </Sequence>

      {/* ─── 씬 5: 엔딩 ─────────────────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.ending.start)}
        durationInFrames={f(SCENE_CONFIG.ending.duration)}
        style={{ zIndex: 5 }}
      >
        <SceneEnding />
        <Audio src={staticFile('narration_5_treatment_cta.mp3')} />
      </Sequence>

    </AbsoluteFill>
  );
};
