// scenes2/SceneCompare2.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { ImpactText, DrawLine } from '../components';
import { useSceneFadeIn, useSceneFadeOut, f } from '../animations/hooks';
import { useTheme } from '../themes/ThemeContext';

export function SceneCompare2() {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const { fps } = useVideoConfig();
  const TOTAL = f(7.0);
  const fadeIn = useSceneFadeIn(10);
  const fadeOut = useSceneFadeOut(TOTAL, 10);
  const successColor = '#2D9E5F';
  const dangerColor = '#E63946';

  // ─── 1단계: 3장 팬아웃 (0~2초) ─────────────
  const fanSpring = spring({
    frame: frame - f(0.5),
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const card1Rotate = interpolate(fanSpring, [0, 1], [0, -15]);
  const card2Rotate = interpolate(fanSpring, [0, 1], [0, 0]);
  const card3Rotate = interpolate(fanSpring, [0, 1], [0, 15]);
  const card1X = interpolate(fanSpring, [0, 1], [0, -350]);
  const card2X = interpolate(fanSpring, [0, 1], [0, 0]);
  const card3X = interpolate(fanSpring, [0, 1], [0, 350]);

  // 시작: 3장 엇갈려 겹침
  const stackY1 = interpolate(fanSpring, [0, 1], [-20, 0]);
  const stackY2 = interpolate(fanSpring, [0, 1], [0, 0]);
  const stackY3 = interpolate(fanSpring, [0, 1], [20, 0]);

  // ─── 2단계: 3번째 X표+사라짐 (2~3초) ────────
  const xOpacity = interpolate(frame, [f(2.0), f(2.5)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const swipeSpring = spring({
    frame: frame - f(2.5),
    fps,
    config: { damping: 20, stiffness: 120 },
  });
  const card3SwipeX = interpolate(swipeSpring, [0, 1], [0, -900]);
  const card3Opacity = interpolate(swipeSpring, [0, 1], [1, 0]);
  const rotZ = card3SwipeX * 0.04;

  // ─── 3단계: 2장 합쳐짐 (3~4초) ──────────────
  const mergeSpring = spring({
    frame: frame - f(3.0),
    fps,
    config: { damping: 20, stiffness: 120 },
  });
  const mergedX = interpolate(mergeSpring, [0, 1], [0, 1]);
  const sheet1MergeX = interpolate(mergedX, [0, 1], [card1X, -20]);
  const sheet2MergeX = interpolate(mergedX, [0, 1], [card2X, 20]);

  // ─── 4단계: 다시 펼쳐짐 (4~5초) ─────────────
  const convergeSpring = spring({
    frame: frame - f(4.0),
    fps,
    config: { damping: 20, stiffness: 120 },
  });
  const card1FinalX = interpolate(convergeSpring, [0, 1], [sheet1MergeX, -220]);
  const card2FinalX = interpolate(convergeSpring, [0, 1], [sheet2MergeX, 220]);

  // ─── 5단계: 결과 텍스트 (5~7초) ─────────────
  const resultOpacity = interpolate(frame, [f(5.0), f(5.5)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const checkOpacity = interpolate(frame, [f(4.8), f(5.3)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{
      opacity: fadeIn * fadeOut,
      background: theme.colors.bg,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 40,
    }}>

      <ImpactText text="AI 재단 최적화" startFrame={0} fontSize={60} color={theme.colors.text} />
      <DrawLine startFrame={8} width={160} />

      {/* 합판 시각화 */}
      <div style={{
        position: 'relative',
        width: 900,
        height: 400,
        perspective: 800,
        transformStyle: 'preserve-3d',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transform: 'rotateY(-20deg) rotateX(10deg)',
        }}>
          <div style={{
            position: 'absolute',
            left: '10%',
            top: '15%',
            width: 280,
            height: 340,
            transform: `translateX(${card1FinalX}px) translateY(${stackY1}px) translateZ(-80px)`,
            borderRadius: 20,
            background: '#2A2A2A',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
            opacity: 0.7,
            overflow: 'hidden',
          }}>
            <div style={{
              width: '100%',
              height: '45%',
              background: theme.colors.point,
              borderRadius: '20px 20px 0 0',
            }} />
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: theme.colors.text }}>합판 1장</div>
              <div style={{ fontSize: 14, color: theme.colors.subText, marginTop: 8 }}>일반 재단</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: theme.colors.text, marginTop: 16 }}>3장 필요</div>
            </div>
          </div>

          <div style={{
            position: 'absolute',
            left: '28%',
            top: '8%',
            width: 280,
            height: 340,
            transform: `translateX(${card2FinalX}px) translateY(${stackY2}px) translateZ(0px)`,
            borderRadius: 20,
            background: theme.colors.cardBg,
            border: '1px solid rgba(255,255,255,0.15)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
            opacity: 0.85,
            overflow: 'hidden',
          }}>
            <div style={{
              width: '100%',
              height: '45%',
              background: '#4A7C59',
              borderRadius: '20px 20px 0 0',
            }} />
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: theme.colors.text }}>합판 2장</div>
              <div style={{ fontSize: 14, color: theme.colors.subText, marginTop: 8 }}>대산 AI</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: theme.colors.point, marginTop: 16 }}>2장으로 완성</div>
              <div style={{ opacity: checkOpacity, marginTop: 12, color: successColor, fontSize: 34, fontWeight: 800 }}>✓</div>
            </div>
          </div>

          <div style={{
            position: 'absolute',
            left: '46%',
            top: '0%',
            width: 280,
            height: 340,
            transform: `translateX(${card3X + card3SwipeX}px) translateY(${stackY3}px) translateZ(80px) rotateZ(${rotZ}deg)`,
            borderRadius: 20,
            background: theme.colors.text,
            border: '1px solid rgba(255,255,255,0.4)',
            boxShadow: '0 32px 100px rgba(0,0,0,0.4)',
            opacity: card3Opacity,
            overflow: 'hidden',
          }}>
            <div style={{
              width: '100%',
              height: '45%',
              background: dangerColor,
              borderRadius: '20px 20px 0 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ fontSize: 48, opacity: xOpacity }}>❌</span>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#0D0D0D' }}>낭비 발생</div>
              <div style={{ fontSize: 14, color: '#888888', marginTop: 8 }}>일반 재단 방식</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: dangerColor, marginTop: 16 }}>+1장 낭비</div>
            </div>
          </div>
        </div>
      </div>

      {/* 결과 텍스트 */}
      <div style={{
        opacity: resultOpacity,
        display: 'flex',
        alignItems: 'center',
        gap: 40,
      }}>
        <span style={{
          fontFamily: 'Arial Black, sans-serif',
          fontSize: 60,
          color: dangerColor,
          textDecoration: 'line-through',
        }}>3장</span>
        <span style={{
          fontFamily: 'Arial Black, sans-serif',
          fontSize: 90,
          color: theme.colors.text,
        }}>→</span>
        <span style={{
          fontFamily: 'Arial Black, sans-serif',
          fontSize: 60,
          color: successColor,
        }}>2장 ✅</span>
      </div>

    </AbsoluteFill>
  );
}
