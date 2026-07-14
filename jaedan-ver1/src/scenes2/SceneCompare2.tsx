// scenes2/SceneCompare2.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { C2, FS2 } from '../design2';
import { ImpactText, DrawLine } from '../effects2';
import { useSceneFadeIn, useSceneFadeOut, f } from '../hooks';

export function SceneCompare2() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const TOTAL = f(7.0);
  const fadeIn = useSceneFadeIn(10);
  const fadeOut = useSceneFadeOut(TOTAL, 10);

  // ─── 1단계: 3장 겹침→펼쳐짐 (0~2초) ────────
  const spreadSpring = spring({
    frame: frame - f(0.5),
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const sheet1X = interpolate(spreadSpring, [0, 1], [0, -380]);
  const sheet2X = interpolate(spreadSpring, [0, 1], [0, 0]);
  const sheet3X = interpolate(spreadSpring, [0, 1], [0, 380]);

  const card1Rotate = interpolate(spreadSpring, [0, 1], [0, -15]);
  const card2Rotate = interpolate(spreadSpring, [0, 1], [0, 0]);
  const card3Rotate = interpolate(spreadSpring, [0, 1], [0, 15]);

  // 시작: 3장 엇갈려 겹침
  const stackY1 = interpolate(spreadSpring, [0, 1], [-20, 0]);
  const stackY2 = interpolate(spreadSpring, [0, 1], [0, 0]);
  const stackY3 = interpolate(spreadSpring, [0, 1], [20, 0]);

  // ─── 2단계: 3번째 X표+사라짐 (2~3초) ────────
  const xOpacity = interpolate(frame, [f(2.0), f(2.5)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // 3번째 카드 왼쪽으로 스와이프
  const swipeSpring = spring({
    frame: frame - f(2.5),
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  const card3SwipeX = interpolate(swipeSpring, [0, 1], [0, -900]);
  const card3Opacity = interpolate(swipeSpring, [0, 1], [1, 0]);

  // ─── 3단계: 2장 합쳐짐 (3~4초) ──────────────
  const mergeSpring = spring({
    frame: frame - f(3.0),
    fps,
    config: { damping: 20, stiffness: 120 },
  });
  const mergedX = interpolate(mergeSpring, [0, 1], [0, 1]);
  const sheet1MergeX = interpolate(mergedX, [0, 1], [sheet1X, -20]);
  const sheet2MergeX = interpolate(mergedX, [0, 1], [sheet2X, 20]);

  // ─── 4단계: 다시 펼쳐짐 (4~5초) ─────────────
  const spreadAgainSpring = spring({
    frame: frame - f(4.0),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const sheet1FinalX = interpolate(spreadAgainSpring, [0, 1], [sheet1MergeX, -220]);
  const sheet2FinalX = interpolate(spreadAgainSpring, [0, 1], [sheet2MergeX, 220]);

  // ─── 5단계: 결과 텍스트 (5~7초) ─────────────
  const resultOpacity = interpolate(frame, [f(5.0), f(5.5)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const checkOpacity = interpolate(frame, [f(4.8), f(5.3)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // 합판 SVG
  const Sheet = ({
    offsetX,
    offsetY = 0,
    rotate = 0,
    opacity = 1,
    color = C2.green,
    label,
    showX = false,
    xOp = 0,
    showCheck = false,
    checkOp = 0,
  }: {
    offsetX: number;
    offsetY?: number;
    rotate?: number;
    opacity?: number;
    color?: string;
    label: string;
    showX?: boolean;
    xOp?: number;
    showCheck?: boolean;
    checkOp?: number;
  }) => (
    <div style={{
      position: 'absolute',
      perspective: 800,
      transformStyle: 'preserve-3d',
      opacity,
    }}>
      <div style={{
        transform: `translateX(${offsetX}px) translateY(${offsetY}px) rotateY(${rotate * 2}deg) rotateZ(${rotate}deg)`,
      }}>
        <svg width="280" height="180">
          <rect x="10" y="10" width="260" height="160"
            fill={color} fillOpacity={0.15}
            stroke={color} strokeWidth={3} rx={8}
          />
          <line x1="140" y1="10" x2="140" y2="170" stroke={color} strokeWidth={1} strokeDasharray="6,4" />
          <line x1="10" y1="90" x2="270" y2="90" stroke={color} strokeWidth={1} strokeDasharray="6,4" />
          <text x="140" y="195" textAnchor="middle"
            fontSize={16} fill={C2.black} fontFamily="Arial Black, sans-serif"
          >{label}</text>

          {showX && (
            <g opacity={xOp}>
              <line x1="30" y1="30" x2="250" y2="150" stroke={C2.red} strokeWidth={8} strokeLinecap="round" />
              <line x1="250" y1="30" x2="30" y2="150" stroke={C2.red} strokeWidth={8} strokeLinecap="round" />
              <rect x="10" y="10" width="260" height="160" fill={C2.red} fillOpacity={0.1} rx={8} />
            </g>
          )}

          {showCheck && (
            <g opacity={checkOp}>
              <circle cx="140" cy="90" r="45" fill={C2.green} fillOpacity={0.2} stroke={C2.green} strokeWidth={3} />
              <text x="140" y="107" textAnchor="middle"
                fontSize={44} fill={C2.green} fontFamily="Arial Black, sans-serif"
              >✓</text>
            </g>
          )}
        </svg>
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{
      opacity: fadeIn * fadeOut,
      background: C2.cream,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 40,
    }}>

      <ImpactText text="AI 재단 최적화" startFrame={0} fontSize={FS2.MEDIUM} color={C2.black} />
      <DrawLine startFrame={8} width={160} />

      {/* 합판 시각화 */}
      <div style={{
        position: 'relative',
        width: 900,
        height: 220,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Sheet offsetX={sheet1FinalX} offsetY={stackY1} rotate={card1Rotate} color={C2.green} label="합판 1장" showCheck checkOp={checkOpacity} />
        <Sheet offsetX={sheet2FinalX} offsetY={stackY2} rotate={card2Rotate} color={C2.green} label="합판 2장" showCheck checkOp={checkOpacity} />
        <Sheet offsetX={sheet3X + card3SwipeX} offsetY={stackY3} rotate={card3Rotate} opacity={card3Opacity} color={C2.red} label="합판 3장" showX xOp={xOpacity} />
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
          fontSize: FS2.MEDIUM,
          color: C2.red,
          textDecoration: 'line-through',
        }}>3장</span>
        <span style={{
          fontFamily: 'Arial Black, sans-serif',
          fontSize: FS2.LARGE,
          color: C2.black,
        }}>→</span>
        <span style={{
          fontFamily: 'Arial Black, sans-serif',
          fontSize: FS2.MEDIUM,
          color: C2.green,
        }}>2장 ✅</span>
      </div>

    </AbsoluteFill>
  );
}