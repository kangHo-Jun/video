// ============================================
// scenes/SceneEnding.tsx — 엔딩 씬 (마지막)
// ============================================
// 역할: 브랜드 각인 + URL 표시
// 기본 길이: 4~5초
// 권장 효과: sweepLight, goldGlow, fadeUp
// ============================================
// ✏️ 수정 포인트:
//   - BRAND_NAME: 브랜드명 (큰 글자)
//   - TAGLINE: 슬로건
//   - SUB_LINE: 보조 문구
//   - WEBSITE_URL: 웹사이트 주소
//   - LOGO_FILE: 로고 파일명 (public 폴더)
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Easing,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from 'remotion';
import { C, FS } from '../design';
import { useFadeUp, useFadeIn, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { SweepLight } from '../effects';
import { BRIEF } from '../brief';


export function SceneEnding() {
  const frame = useCurrentFrame();
  const { brand, ending } = BRIEF;
  const TOTAL = f(ending.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  // 배경 글로우 스케일
  const glowScale = interpolate(frame, [0, f(2)], [0.4, 1.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* 다크 배경 */}
      <AbsoluteFill style={{ background: C.darkBg }} />

      {/* 골드 글로우 원 */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${C.gold}14 0%, transparent 65%)`,
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${glowScale})`,
        }}
      />

      {/* 배경 사선 장식 */}
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: `${i * 14}%`,
            left: 0,
            right: 0,
            height: 1,
            background: C.white,
            opacity: 0.025,
            transform: `rotate(-12deg) translateY(${i * 24}px)`,
          }}
        />
      ))}

      {/* 메인 콘텐츠 */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0,
        }}
      >
        {/* 로고 */}
        <div style={{ ...useFadeUp(5, 20), marginBottom: 20 }}>
          <Img
            src={staticFile(ending.logo || brand.logo)}
            style={{
              width: 140,
              height: 140,
              objectFit: 'contain',
              borderRadius: '50%',
              filter: `drop-shadow(0 0 24px ${C.gold}66)`,
            }}
          />
        </div>

        {/* 구분선 */}
        <div
          style={{
            ...useFadeIn(18, 20),
            width: 80,
            height: 1,
            background: C.gold,
            opacity: 0.5,
            marginBottom: 28,
          }}
        />

        {/* 슬로건 */}
        <div
          style={{
            ...useFadeUp(22, 18),
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.SMALL,
            color: C.white,
            textAlign: 'center',
            letterSpacing: '0.05em',
            marginBottom: 8,
          }}
        >
          {ending.tagline}
        </div>

        {/* 브랜드명 */}
        <div
          style={{
            ...useFadeUp(30, 18),
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.HERO,
            fontWeight: 900,
            color: C.gold,
            textAlign: 'center',
            textShadow: `0 0 40px ${C.gold}55`,
            position: 'relative',
            marginBottom: 24,
          }}
        >
          {ending.brandName}
          <div
            style={{
              ...useFadeIn(38, 12),
              position: 'absolute',
              bottom: -4,
              left: '8%',
              right: '8%',
              height: 3,
              borderRadius: 2,
              background: C.gold,
            }}
          />
        </div>

        {/* 보조 문구 */}
        <div
          style={{
            ...useFadeUp(40, 18),
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.BODY,
            color: C.white,
            textAlign: 'center',
            opacity: 0.85,
            marginBottom: 32,
          }}
        >
          {ending.subline}
        </div>

        {/* 이유 3가지 카드 */}
        {ending.reasons && ending.reasons.map((r, i) => (
          <div key={i} style={{
            ...useFadeUp(20 + i * 8),
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: `${C.deepGreen}AA`,
            border: `1px solid ${C.gold}44`,
            borderRadius: 10,
            padding: '14px 24px',
            marginBottom: 8,
          }}>
            <span style={{ fontSize: 24 }}>{r.icon}</span>
            <span style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.BODY, color: C.white }}>
              {r.text}
            </span>
          </div>
        ))}

        {/* 전화번호 CTA */}
        {ending.cta && (
          <div style={{
            ...useFadeUp(44),
            background: C.gold,
            borderRadius: 12,
            padding: '16px 40px',
            marginTop: 16,
            marginBottom: 24,
          }}>
            <span style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.BODY, fontWeight: 900, color: C.white }}>
              {ending.cta}
            </span>
          </div>
        )}

        {/* URL */}
        <div
          style={{
            ...useFadeIn(55, 20),
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.LABEL,
            color: C.stoneGray,
            letterSpacing: '0.2em',
          }}
        >
          {ending.websiteUrl}
        </div>
      </AbsoluteFill>

      {/* 빛 스윕 효과 */}
      <SweepLight startSec={3.0} endSec={4.8} />
    </AbsoluteFill>
  );
}
