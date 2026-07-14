// ============================================
// scenes/SceneCTA.tsx — 혜택/행동유도 씬 (씬4~5)
// ============================================
// 역할: 혜택 강조 + 클릭 유도
// 기본 길이: 5~7초
// 권장 효과: typewriter, cardStack, fadeUp
// ============================================
// ✏️ 수정 포인트:
//   - LABEL: 상단 레이블
//   - HEADLINE: 메인 문구
//   - BENEFITS: 혜택 목록
//   - CTA_TEXT: 버튼 텍스트
//   - videoBg: Veo 클립 파일명 변경
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  OffthreadVideo,
  staticFile,
} from 'remotion';
import { BRIEF } from '../brief';
import { C, FS } from '../design';
import { useFadeUp, useFadeIn, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { SceneOverlay, LeftAccentLine, GoldLabel, GoldLine } from '../effects';


export function SceneCTA() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { cta } = BRIEF;
  const TOTAL = f(cta.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  // CTA 버튼 팝인
  const btnSpring = spring({
    frame: frame - f(3.5),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* 배경 영상 */}
      <OffthreadVideo
        src={staticFile(cta.videoBg)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />
      <SceneOverlay opacity={0.6} />
      <LeftAccentLine />

      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 120,
          paddingRight: 120,
          gap: 80,
        }}
      >
        {/* 좌측 헤드라인 */}
        <div style={{ flex: '0 0 45%', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel>{cta.label}</GoldLabel>
          </div>
          <div style={useFadeUp(12)}>
            <GoldLine />
          </div>
          <div style={useFadeUp(18)}>
            <div
              style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: FS.XLARGE,
                fontWeight: 900,
                color: C.white,
                lineHeight: 1.1,
              }}
            >
              {cta.headlineLine1}
            </div>
            <div
              style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: FS.XLARGE,
                fontWeight: 900,
                color: C.gold,
                lineHeight: 1.1,
              }}
            >
              {cta.headlineLine2}
            </div>
          </div>
        </div>

        {/* 우측 혜택 리스트 + CTA */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cta.benefits.map((b, i) => {
            const opacity = interpolate(frame, [f(0.6) + i * 8, f(0.6) + i * 8 + 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const tx = interpolate(frame, [f(0.6) + i * 8, f(0.6) + i * 8 + 12], [30, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{
                  opacity,
                  transform: `translateX(${tx}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  background: `${C.deepGreen}AA`,
                  border: `1px solid ${C.gold}33`,
                  borderRadius: 12,
                  padding: '18px 24px',
                }}
              >
                <span style={{ fontSize: 28 }}>{b.icon}</span>
                <span
                  style={{
                    fontFamily: 'Arial, sans-serif',
                    fontSize: FS.SMALL,
                    fontWeight: 700,
                    color: C.white,
                  }}
                >
                  {b.text}
                </span>
              </div>
            );
          })}

          {/* CTA 버튼 */}
          <div
            style={{
              marginTop: 8,
              opacity: btnSpring,
              transform: `scale(${interpolate(btnSpring, [0, 1], [0.85, 1])})`,
              background: C.gold,
              borderRadius: 14,
              padding: '20px 0',
              textAlign: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: FS.BODY,
                fontWeight: 900,
                color: C.white,
                letterSpacing: '0.05em',
              }}
            >
              {cta.ctaText}
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
