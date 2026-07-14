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
  Img,
  staticFile,
} from 'remotion';
import { C, FS3, FONT2 } from '../design';
import { useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { BRIEF } from '../brief';
import { PhoneFrame } from '../components/PhoneFrame';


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
      <AbsoluteFill style={{ background: C.darkBg }} />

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

      <PhoneFrame>
        <AbsoluteFill style={{ padding: 12 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              overflow: 'hidden',
              position: 'relative',
              background: C.cream,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '80px 28px 48px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 18,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 120,
                height: 12,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.14)',
              }}
            />

            <div
              style={{
                opacity: interpolate(frame, [5, 25], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                transform: `translateY(${interpolate(frame, [5, 25], [24, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}px)`,
                marginBottom: 18,
              }}
            >
              <Img
                src={staticFile(ending.logo || brand.logo)}
                style={{
                  width: 120,
                  height: 120,
                  objectFit: 'contain',
                  borderRadius: '50%',
                }}
              />
            </div>

            <div
              style={{
                opacity: interpolate(frame, [18, 38], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                width: 72,
                height: 2,
                background: C.gold,
                marginBottom: 22,
              }}
            />

            <div
              style={{
                opacity: interpolate(frame, [22, 40], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                fontFamily: FONT2.korean,
                fontSize: FS3.BODY,
                color: C.charcoal,
                textAlign: 'center',
                lineHeight: 1.45,
                marginBottom: 10,
              }}
            >
              {ending.tagline}
            </div>

            <div
              style={{
                opacity: interpolate(frame, [30, 48], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                fontFamily: FONT2.english,
                fontSize: FS3.HERO,
                fontWeight: 900,
                color: C.deepGreen,
                textAlign: 'center',
                position: 'relative',
                marginBottom: 18,
              }}
            >
              {ending.brandName}
            </div>

            <div
              style={{
                opacity: interpolate(frame, [40, 58], [0, 0.9], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                fontFamily: FONT2.korean,
                fontSize: FS3.BODY,
                color: C.charcoal,
                textAlign: 'center',
                lineHeight: 1.45,
                marginBottom: 28,
              }}
            >
              {ending.subline}
            </div>

            <div
              style={{
                opacity: interpolate(frame, [55, 75], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                fontFamily: FONT2.english,
                fontSize: FS3.LABEL,
                color: C.charcoal,
                letterSpacing: '0.18em',
                opacity: 0.65,
              }}
            >
              {ending.websiteUrl}
            </div>
          </div>
        </AbsoluteFill>
      </PhoneFrame>
    </AbsoluteFill>
  );
}
