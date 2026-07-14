// ╔══════════════════════════════════════════════════════════════════════╗
// ║        🎬 MasterTemplate.tsx — 세로형(9:16) 숏폼 조립 메인            ║
// ╚══════════════════════════════════════════════════════════════════════╝
// 다루끼 선택 가이드 — 1080x1920, 약 55초
// 씬 순서: 문제 제기 → KS 등급 → 함수율 → 스팬-단면 → 체크리스트/브랜드 엔딩
// 콘텐츠: src/lumberContent.ts / 나레이션: public/narration_*.mp3
// ──────────────────────────────────────────────────────────────────────

import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';

import { SceneHook } from './scenes/SceneHook';
import { SceneGrade } from './scenes/SceneGrade';
import { SceneMoisture } from './scenes/SceneMoisture';
import { SceneSpan } from './scenes/SceneSpan';
import { SceneEnding } from './scenes/SceneEnding';

import { C } from './design';
import { f } from './hooks';
import { CONTENT } from './lumberContent';

const CROSSFADE = 0.3;

const SCENE_CONFIG = {
  hook: {
    start: 0,
    duration: CONTENT.hook.duration,
  },
  grade: {
    start: CONTENT.hook.duration - CROSSFADE,
    duration: CONTENT.grade.duration,
  },
  moisture: {
    start: (CONTENT.hook.duration - CROSSFADE) + CONTENT.grade.duration - CROSSFADE,
    duration: CONTENT.moisture.duration,
  },
  span: {
    start: ((CONTENT.hook.duration - CROSSFADE) + CONTENT.grade.duration - CROSSFADE) + CONTENT.moisture.duration - CROSSFADE,
    duration: CONTENT.span.duration,
  },
  ending: {
    start: (((CONTENT.hook.duration - CROSSFADE) + CONTENT.grade.duration - CROSSFADE) + CONTENT.moisture.duration - CROSSFADE) + CONTENT.span.duration - CROSSFADE,
    duration: CONTENT.ending.duration,
  },
};

const TOTAL_DURATION = SCENE_CONFIG.ending.start + SCENE_CONFIG.ending.duration;

export const config = {
  durationInFrames: f(TOTAL_DURATION),
  fps: 30,
  width: 1080,
  height: 1920,
};

export const MasterTemplate: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.darkBg }}>
      {/* ─── 씬 1: 문제 제기 ─────────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.hook.start)}
        durationInFrames={f(SCENE_CONFIG.hook.duration)}
        style={{ zIndex: 1 }}
      >
        <SceneHook />
        <Audio src={staticFile('narration_1_hook.mp3')} />
      </Sequence>

      {/* ─── 씬 2: KS 등급 기준 ─────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.grade.start)}
        durationInFrames={f(SCENE_CONFIG.grade.duration)}
        style={{ zIndex: 2 }}
      >
        <SceneGrade />
        <Audio src={staticFile('narration_2_grade.mp3')} />
      </Sequence>

      {/* ─── 씬 3: 함수율 관리 ──────────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.moisture.start)}
        durationInFrames={f(SCENE_CONFIG.moisture.duration)}
        style={{ zIndex: 3 }}
      >
        <SceneMoisture />
        <Audio src={staticFile('narration_3_moisture.mp3')} />
      </Sequence>

      {/* ─── 씬 4: 스팬-단면 규격 ───────────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.span.start)}
        durationInFrames={f(SCENE_CONFIG.span.duration)}
        style={{ zIndex: 4 }}
      >
        <SceneSpan />
        <Audio src={staticFile('narration_4_span.mp3')} />
      </Sequence>

      {/* ─── 씬 5: 체크리스트 + 브랜드 엔딩 ─────────── */}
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
