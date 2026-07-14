// ============================================
// scenes/SceneFeature.tsx — 기능 소개 씬 (씬2~3)
// ============================================
// 역할: 핵심 기능/서비스를 카드로 소개
// 기본 길이: 6~8초
// 권장 효과: cardStack, fadeUp
// ============================================
// ✏️ 수정 포인트:
//   - LABEL: 상단 작은 레이블
//   - TITLE: 메인 타이틀 (2줄)
//   - CARDS: 카드 목록 (icon, title, sub)
//   - videoBg: Veo 클립 파일명 변경
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  OffthreadVideo,
  staticFile,
} from 'remotion';
import { C, FS } from '../design';
import { useFadeUp, useFadeIn, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { SceneOverlay, LeftAccentLine, GoldLabel, GoldLine, CardStack } from '../effects';
import { BRIEF } from '../brief';


export function SceneFeature() {
  const frame = useCurrentFrame();
  const { feature } = BRIEF;
  const TOTAL = f(feature.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* 배경 영상 */}
      <OffthreadVideo
        src={staticFile(feature.videoBg)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />
      <SceneOverlay opacity={0.5} />
      <LeftAccentLine />

      {/* 좌측 텍스트 + 우측 카드 레이아웃 */}
      <AbsoluteFill style={{ display: 'flex', alignItems: 'center' }}>
        {/* 좌측 텍스트 */}
        <div
          style={{
            flex: '0 0 38%',
            paddingLeft: 120,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={useFadeUp(8)}>
            <GoldLabel>{feature.label}</GoldLabel>
          </div>
          <div style={useFadeUp(14)}>
            <GoldLine />
          </div>
          <div style={useFadeUp(18)}>
            <div
              style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: FS.LARGE,
                fontWeight: 900,
                color: C.white,
                lineHeight: 1.1,
              }}
            >
              {feature.titleLine1}
            </div>
            <div
              style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: FS.LARGE,
                fontWeight: 900,
                color: C.gold,
                lineHeight: 1.1,
              }}
            >
              {feature.titleLine2}
            </div>
          </div>
        </div>

        {/* 우측 카드 */}
        <div
          style={{
            flex: 1,
            paddingRight: 120,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <CardStack cards={feature.cards} baseStartFrame={20} intervalFrames={10} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
