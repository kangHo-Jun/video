// ╔══════════════════════════════════════════════════════════════════════╗
// ║        🎬 MasterTemplate.tsx — 세로형(9:16) 숏폼 조립 메인            ║
// ╚══════════════════════════════════════════════════════════════════════╝
// 다루끼 선택 가이드 — 1080x1920
// 씬 순서: 문제 제기 → KS 등급·스팬 규격 → 장기 처짐 3D 시뮬레이션(핵심 임팩트) → 함수율·체크리스트·브랜드 엔딩
// 콘텐츠: src/lumberContent.ts / 나레이션: public/narration_*.mp3
// ──────────────────────────────────────────────────────────────────────

import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';

import { SceneHook } from './scenes/SceneHook';
import { SceneStandards } from './scenes/SceneStandards';
import { SceneSag } from './scenes/SceneSag';
import { SceneCheckBrand } from './scenes/SceneCheckBrand';

import { C } from './design';
import { f } from './hooks';
import { CONTENT } from './lumberContent';

const CROSSFADE = 0.3;

const SCENE_CONFIG = {
  hook: {
    start: 0,
    duration: CONTENT.hook.duration,
  },
  standards: {
    start: CONTENT.hook.duration - CROSSFADE,
    duration: CONTENT.standards.duration,
  },
  sag: {
    start: (CONTENT.hook.duration - CROSSFADE) + CONTENT.standards.duration - CROSSFADE,
    duration: CONTENT.sag.duration,
  },
  checkBrand: {
    start: ((CONTENT.hook.duration - CROSSFADE) + CONTENT.standards.duration - CROSSFADE) + CONTENT.sag.duration - CROSSFADE,
    duration: CONTENT.checkBrand.duration,
  },
};

const TOTAL_DURATION = SCENE_CONFIG.checkBrand.start + SCENE_CONFIG.checkBrand.duration;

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

      {/* ─── 씬 2: KS 등급 · 스팬 규격 ──────────────── */}
      <Sequence
        from={f(SCENE_CONFIG.standards.start)}
        durationInFrames={f(SCENE_CONFIG.standards.duration)}
        style={{ zIndex: 2 }}
      >
        <SceneStandards />
        <Audio src={staticFile('narration_2_standards.mp3')} />
      </Sequence>

      {/* ─── 씬 2b: 장기 처짐 3D 시뮬레이션 (핵심 임팩트) ─── */}
      <Sequence
        from={f(SCENE_CONFIG.sag.start)}
        durationInFrames={f(SCENE_CONFIG.sag.duration)}
        style={{ zIndex: 3 }}
      >
        <SceneSag />
        <Audio src={staticFile('narration_2b_sag.mp3')} />
      </Sequence>

      {/* ─── 씬 3: 함수율 · 체크리스트 · 브랜드 엔딩 ── */}
      <Sequence
        from={f(SCENE_CONFIG.checkBrand.start)}
        durationInFrames={f(SCENE_CONFIG.checkBrand.duration)}
        style={{ zIndex: 4 }}
      >
        <SceneCheckBrand />
        <Audio src={staticFile('narration_3_check_brand.mp3')} />
      </Sequence>
    </AbsoluteFill>
  );
};
