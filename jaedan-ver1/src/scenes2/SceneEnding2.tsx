// scenes2/SceneEnding2.tsx
import React from 'react';
import {
  AbsoluteFill, useCurrentFrame, useVideoConfig,
  interpolate, spring, Img, staticFile,
} from 'remotion';
import { C2, FS2 } from '../design2';
import { useSceneFadeIn, useSceneFadeOut, f } from '../hooks';

export function SceneEnding2() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const TOTAL = f(8.0);
  const fadeIn = useSceneFadeIn(10);
  const fadeOut = useSceneFadeOut(TOTAL, 10);

  // 로고 등장
  const logoSpring = spring({ frame: frame - f(0.3), fps, config: { damping: 14, stiffness: 80 } });

  // 텍스트 순차 등장
  const line1Opacity = interpolate(frame, [f(0.8), f(1.3)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line1Y = interpolate(frame, [f(0.8), f(1.3)], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const line2Opacity = interpolate(frame, [f(1.5), f(2.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line2Y = interpolate(frame, [f(1.5), f(2.0)], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cardOpacity = interpolate(frame, [f(2.5), f(3.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cardY = interpolate(frame, [f(2.5), f(3.0)], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const btnSpring = spring({ frame: frame - f(3.5), fps, config: { damping: 14, stiffness: 200 } });

  const urlOpacity = interpolate(frame, [f(4.5), f(5.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      opacity: fadeIn * fadeOut,
      background: C2.cream,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 32,
    }}>

      {/* 로고 */}
      <div style={{
        opacity: logoSpring,
        transform: `scale(${interpolate(logoSpring, [0, 1], [0.7, 1])})`,
      }}>
        <Img
          src={staticFile('logo-new.png')}
          style={{ width: 120, height: 120, objectFit: 'contain' }}
        />
      </div>

      {/* 구분선 */}
      <div style={{
        opacity: line1Opacity,
        width: 60, height: 2,
        background: C2.gold,
      }} />

      {/* 대량구매는 */}
      <div style={{
        opacity: line1Opacity,
        transform: `translateY(${line1Y}px)`,
        fontFamily: 'Arial Black, sans-serif',
        fontSize: FS2.MEDIUM,
        color: C2.black,
        textAlign: 'center',
      }}>
        대량구매는
      </div>

      {/* 대산 — 크게 강조 */}
      <div style={{
        opacity: line2Opacity,
        transform: `translateY(${line2Y}px)`,
        fontFamily: 'Arial Black, sans-serif',
        fontSize: FS2.HERO,
        color: C2.gold,
        textAlign: 'center',
        lineHeight: 1,
      }}>
        대산
      </div>

      {/* GS건설 카드 */}
      <div style={{
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
        background: C2.white,
        border: `2px solid ${C2.gold}`,
        borderRadius: 12,
        padding: '16px 40px',
        fontFamily: 'Arial, sans-serif',
        fontSize: FS2.BODY,
        color: C2.black,
        textAlign: 'center',
      }}>
        GS건설 3년 연속 납품업체
      </div>

      {/* 전화번호 버튼 */}
      <div style={{
        opacity: btnSpring,
        transform: `scale(${interpolate(btnSpring, [0, 1], [0.85, 1])})`,
        background: C2.black,
        borderRadius: 14,
        padding: '18px 48px',
      }}>
        <span style={{
          fontFamily: 'Arial Black, sans-serif',
          fontSize: FS2.BODY,
          color: C2.white,
          fontWeight: 900,
        }}>
          견적 받기 031-388-3833
        </span>
      </div>

      {/* URL */}
      <div style={{
        opacity: urlOpacity,
        fontFamily: 'Arial, sans-serif',
        fontSize: FS2.LABEL,
        color: C2.gray,
        letterSpacing: '0.2em',
      }}>
        www.daesan.ai
      </div>

    </AbsoluteFill>
  );
}
