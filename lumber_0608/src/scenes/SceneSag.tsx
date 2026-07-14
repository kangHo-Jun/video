// ============================================
// scenes/SceneSag.tsx — 장기 처짐 3D 시뮬레이션 씬 (핵심 임팩트 포인트)
// ============================================
// 하중이 떨어지며 각재가 실제로 휘어지는 모습을 3D(perspective)로 시각화.
// 저밀도(3등급) 각재는 크게 처지고, 고밀도(1등급) 각재는 거의 처지지 않음을 비교.
// ============================================
import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FSV, FONT } from '../design';
import { useFadeUp, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { GoldLabel, GoldLine, BackgroundDrift } from '../effects';
import { CONTENT } from '../lumberContent';

// ─── SagBeam — 3D 지지대 위 각재가 하중에 휘어지는 컴포넌트 ──
function SagBeam({
  title,
  maxSag,
  springConfig,
  resultText,
  good,
  dropStart,
}: {
  title: string;
  maxSag: number;
  springConfig: { damping: number; stiffness: number; mass?: number };
  resultText: string;
  good: boolean;
  dropStart: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const FALL_DUR = 16;
  const xLeft = 20;
  const xRight = 440;
  const xMid = 230;
  const yTop = 190;
  const thickness = 34;
  const yBottom = yTop + thickness;
  const FALL_DISTANCE = 134;

  // 1단계: 낙하 (공중에서 떨어짐)
  const fallProgress = interpolate(frame, [dropStart, dropStart + FALL_DUR], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const fallY = interpolate(fallProgress, [0, 1], [-FALL_DISTANCE, 0]);

  // 2단계: 충돌 후 처짐 (스프링 — 저밀도는 통통 튀며 크게, 고밀도는 뻣뻣하게 조금)
  const impactFrame = dropStart + FALL_DUR;
  const sagSpring = spring({
    frame: frame - impactFrame,
    fps,
    config: springConfig,
  });
  const sag = frame < impactFrame ? 0 : sagSpring * maxSag;

  const weightY = fallY < 0 ? yTop - 46 + fallY : yTop + sag - 46;

  const resultOpacity = interpolate(
    frame,
    [impactFrame + 34, impactFrame + 46],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const beamColor = good ? C.gold : C.sageGreen;
  const glowColor = good ? C.gold : '#E67E5A';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: FSV.SUB,
          fontWeight: 700,
          color: C.white,
        }}
      >
        {title}
      </div>

      <div
        style={{
          width: '100%',
          perspective: 700,
        }}
      >
        <div
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(28deg) rotateY(-8deg)',
          }}
        >
          <svg viewBox="0 0 460 320" style={{ width: '100%', height: 'auto', display: 'block' }}>
            {/* 좌우 지지대 */}
            <rect x={4} y={yBottom} width={30} height={70} rx={4} fill={C.charcoal} />
            <rect x={426} y={yBottom} width={30} height={70} rx={4} fill={C.charcoal} />
            <rect x={0} y={yBottom + 68} width={460} height={10} rx={4} fill={C.charcoal} opacity={0.7} />

            {/* 각재 (처짐 곡선) */}
            <path
              d={`M ${xLeft} ${yTop}
                  Q ${xMid} ${yTop + sag} ${xRight} ${yTop}
                  L ${xRight} ${yBottom}
                  Q ${xMid} ${yBottom + sag} ${xLeft} ${yBottom}
                  Z`}
              fill={beamColor}
              opacity={0.92}
            />
            <path
              d={`M ${xLeft} ${yTop} Q ${xMid} ${yTop + sag} ${xRight} ${yTop}`}
              fill="none"
              stroke={C.white}
              strokeOpacity={0.35}
              strokeWidth={2}
            />

            {/* 하중(무게추) */}
            <g style={{ opacity: frame >= dropStart ? 1 : 0 }}>
              <rect
                x={xMid - 26}
                y={weightY}
                width={52}
                height={46}
                rx={8}
                fill={C.deepGreen}
                stroke={glowColor}
                strokeWidth={3}
              />
              <rect x={xMid - 26} y={weightY + 20} width={52} height={6} fill={glowColor} />
            </g>
          </svg>
        </div>
      </div>

      <div
        style={{
          opacity: resultOpacity,
          background: good ? `${C.gold}18` : `${glowColor}22`,
          border: `1px solid ${good ? C.gold + '77' : glowColor + '99'}`,
          borderRadius: 12,
          padding: '10px 18px',
        }}
      >
        <span
          style={{
            fontFamily: FONT,
            fontSize: FSV.LABEL,
            fontWeight: 900,
            color: good ? C.gold : glowColor,
          }}
        >
          {resultText}
        </span>
      </div>
    </div>
  );
}

export function SceneSag() {
  const frame = useCurrentFrame();
  const TOTAL = f(CONTENT.sag.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <BackgroundDrift totalFrames={TOTAL} />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 40px',
          gap: 44,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel style={{ textAlign: 'center' }}>LOAD TEST</GoldLabel>
          </div>
          <div style={useFadeUp(12)}>
            <GoldLine />
          </div>
          <div style={useFadeUp(16)}>
            <div
              style={{
                fontFamily: FONT,
                fontSize: FSV.LARGE,
                fontWeight: 900,
                color: C.white,
                textAlign: 'center',
              }}
            >
              같은 하중, 다른 처짐
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', width: '100%', gap: 16 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <SagBeam
              title="3등급 (저밀도)"
              maxSag={62}
              springConfig={{ damping: 7, stiffness: 90, mass: 1.1 }}
              resultText="처짐 심함 ⚠️"
              good={false}
              dropStart={f(1.4)}
            />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <SagBeam
              title="1등급 (고밀도)"
              maxSag={7}
              springConfig={{ damping: 18, stiffness: 260, mass: 0.8 }}
              resultText="처짐 최소 ✅"
              good={true}
              dropStart={f(1.4)}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
