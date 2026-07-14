// ============================================
// scenes/SceneEnding.tsx — 엔딩 씬 (마지막)
// ============================================
// 역할: 브랜드 각인 + URL 표시
// 기본 길이: 5초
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
import { ENDING_C, FS3, FONT2 } from '../design';
import { useSceneFadeIn, useSceneFadeOut } from '../hooks';
import { BRIEF } from '../brief';
import { PhoneFrame } from '../components/PhoneFrame';

export function SceneEnding() {
  const frame = useCurrentFrame();
  const { brand, ending } = BRIEF;
  const TOTAL = ending.duration;

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  const glowScale = interpolate(frame, [0, 60], [0.4, 1.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <AbsoluteFill style={{ background: ENDING_C.darkBg }} />

      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${ENDING_C.gold}14 0%, transparent 65%)`,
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
              background: ENDING_C.cream,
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
                src={staticFile('logo-new.png')}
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
                background: ENDING_C.gold,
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
                color: ENDING_C.charcoal,
                textAlign: 'center',
                lineHeight: 1.45,
                marginBottom: 10,
              }}
            >
              {brand.tagline}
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
                color: ENDING_C.deepGreen,
                textAlign: 'center',
                position: 'relative',
                marginBottom: 18,
              }}
            >
              {brand.name}
            </div>

            <div
              style={{
                opacity: interpolate(frame, [40, 58], [0, 0.9], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                fontFamily: FONT2.korean,
                fontSize: FS3.BODY,
                color: ENDING_C.charcoal,
                textAlign: 'center',
                lineHeight: 1.45,
                marginBottom: 28,
              }}
            >
              {brand.subtext}
            </div>

            <div
              style={{
                opacity: 0.65,
                fontFamily: FONT2.english,
                fontSize: FS3.LABEL,
                color: ENDING_C.charcoal,
                letterSpacing: '0.18em',
              }}
            >
              {brand.url}
            </div>
          </div>
        </AbsoluteFill>
      </PhoneFrame>
    </AbsoluteFill>
  );
}
