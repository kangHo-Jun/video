// ============================================
// scenes/SceneSocial.tsx — 신뢰/브랜드 씬 (씬3~4)
// ============================================
// 역할: 수치, 연혁, 파트너사로 신뢰감 형성
// 기본 길이: 6~8초
// 권장 효과: countUp, gridReveal, fadeUp
// ============================================
// ✏️ 수정 포인트:
//   - LABEL: 상단 작은 레이블
//   - TITLE: 메인 타이틀
//   - STATS: 수치 데이터 (숫자 + 설명)
//   - PARTNERS: 파트너/브랜드 목록
//   - videoBg: Veo 클립 파일명 변경
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from 'remotion';
import { C, FS } from '../design';
import { useFadeUp, useFadeIn, useSceneFadeIn, useSceneFadeOut, useCountUp, f } from '../hooks';
import { SceneOverlay, LeftAccentLine, GoldLabel, GoldLine, GridReveal } from '../effects';
import { BRIEF } from '../brief';


export function SceneSocial() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { social } = BRIEF;
  const TOTAL = f(social.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  // 각 stat 카운트업
  const countValues = social.stats.map((stat) =>
    useCountUp(f(0.8), f(3.0), 0, stat.value)
  );

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* 배경 단색 교체 */}
      <AbsoluteFill style={{ background: C.deepGreen }} />
      <SceneOverlay opacity={0.6} />
      <LeftAccentLine />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: 160,
          paddingRight: 120,
          gap: 48,
        }}
      >
        {/* 상단 레이블 + 타이틀 */}
        <div>
          <div style={useFadeUp(5)}>
            <GoldLabel style={{ marginBottom: 12 }}>{social.label}</GoldLabel>
          </div>
          <div style={useFadeUp(10)}>
            <GoldLine style={{ marginBottom: 20 }} />
          </div>
          <div style={useFadeUp(14)}>
            <div
              style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: FS.XLARGE,
                fontWeight: 900,
                color: C.white,
              }}
            >
              {social.title}
            </div>
          </div>
        </div>

        {/* 수치 행 */}
        <div style={{ display: 'flex', gap: 60 }}>
          {social.stats.map((stat, i) => (
            <div
              key={i}
              style={{
                ...useFadeUp(18 + i * 8),
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <div
                style={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: FS.HERO,
                  fontWeight: 900,
                  color: C.gold,
                  lineHeight: 1,
                }}
              >
                {countValues[i]}
                <span style={{ fontSize: FS.LARGE }}>{stat.unit}</span>
              </div>
              <div
                style={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: FS.BODY,
                  color: C.stoneGray,
                  marginTop: 4,
                }}
              >
                {stat.desc}
              </div>
            </div>
          ))}
        </div>

        {/* 파트너 그리드 */}
        <div style={useFadeIn(f(3.5), 20)}>
          <GridReveal items={social.partners} columns={3} baseStartFrame={f(3.5)} intervalFrames={6} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
