// ============================================
// scenes/SceneStandards.tsx — KS 등급 + 스팬 규격 통합 씬 (세로형 씬2)
// ============================================
import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FSV, FONT } from '../design';
import { useFadeUp, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { GoldLabel, GoldLine, ProgressBar, BackgroundDrift } from '../effects';
import { CONTENT } from '../lumberContent';

// ─── TapeMeasure — 줄자가 펼쳐지다 목표 지점에서 깔끔하게 스냅 정지 ──
function TapeMeasure({
  startFrame,
  targetMm,
  scaleMaxMm = 400,
}: {
  startFrame: number;
  targetMm: number;
  scaleMaxMm?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const VB_W = 900;
  const VB_H = 160;
  const SCALE = VB_W / scaleMaxMm;
  const targetX = targetMm * SCALE;
  const tapeY = 74;
  const tapeH = 40;

  // 오버슈트 없는 깔끔한 스냅 정지 (댐핑을 높게)
  const reveal = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 30, stiffness: 120, mass: 1 },
  });
  const revealWidth = Math.min(targetX, reveal * targetX);

  const STOP_FRAME = startFrame + 34;
  const isSettled = frame >= STOP_FRAME;

  const flashOpacity = interpolate(frame, [STOP_FRAME, STOP_FRAME + 3, STOP_FRAME + 16], [0, 0.9, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flashR = interpolate(frame, [STOP_FRAME, STOP_FRAME + 16], [8, 46], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ringScale = interpolate(frame, [STOP_FRAME, STOP_FRAME + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.4)),
  });

  const popScale = interpolate(frame, [STOP_FRAME + 2, STOP_FRAME + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.8)),
  });
  const popOpacity = interpolate(frame, [STOP_FRAME + 2, STOP_FRAME + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ticks = [];
  for (let mm = 0; mm <= scaleMaxMm; mm += 10) {
    if (mm * SCALE > revealWidth + 1) break;
    const isMajor = mm % 100 === 0;
    const isMid = mm % 50 === 0;
    ticks.push(
      <line
        key={mm}
        x1={mm * SCALE}
        x2={mm * SCALE}
        y1={tapeY}
        y2={tapeY - (isMajor ? 22 : isMid ? 14 : 8)}
        stroke={C.charcoal}
        strokeWidth={isMajor ? 2.5 : 1.5}
      />
    );
    if (isMajor) {
      ticks.push(
        <text
          key={`t${mm}`}
          x={mm * SCALE}
          y={tapeY - 28}
          fontSize={14}
          fill={C.charcoal}
          fontFamily={FONT}
          fontWeight={700}
          textAnchor="middle"
        >
          {mm}
        </text>
      );
    }
  }

  return (
    <div style={{ width: '100%' }}>
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
        {/* 테이프 몸체 */}
        <rect x={0} y={tapeY} width={revealWidth} height={tapeH} fill={C.goldLight} opacity={0.95} />
        <rect x={0} y={tapeY} width={revealWidth} height={tapeH} fill="none" stroke={C.copper} strokeWidth={2} />
        {revealWidth > 2 && (
          <circle cx={Math.max(6, revealWidth - 6)} cy={tapeY + tapeH / 2} r={5} fill={C.charcoal} opacity={0.5} />
        )}

        {/* 눈금 */}
        <g>{ticks}</g>

        {/* 스냅 플래시 */}
        {isSettled && (
          <circle cx={targetX} cy={tapeY + tapeH / 2} r={flashR} fill={C.white} opacity={flashOpacity} />
        )}

        {/* 목표 지점 강조 링 */}
        {isSettled && (
          <circle
            cx={targetX}
            cy={tapeY + tapeH / 2}
            r={30 * ringScale}
            fill="none"
            stroke={C.gold}
            strokeWidth={4}
          />
        )}

        {/* 300mm 팝업 숫자 */}
        {isSettled && (
          <g transform={`translate(${targetX} 28) scale(${popScale})`} opacity={popOpacity}>
            <text
              x={0}
              y={0}
              fontSize={38}
              fontWeight={900}
              fill={C.gold}
              fontFamily={FONT}
              textAnchor="middle"
              style={{ filter: `drop-shadow(0 0 10px ${C.gold})` }}
            >
              {targetMm}mm
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export function SceneStandards() {
  const frame = useCurrentFrame();
  const { standards } = CONTENT;
  const TOTAL = f(standards.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  const gradeHeadingStyle = useFadeUp(f(0.8));
  const noteOpacity = interpolate(frame, [f(3.6), f(3.6) + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const SPAN_START = f(5.0);
  const TAPE_START = SPAN_START + f(0.4);
  const TAPE_STOP = TAPE_START + 34;
  const spanHeadingStyle = useFadeUp(SPAN_START);
  const messageOpacity = interpolate(frame, [TAPE_STOP + 22, TAPE_STOP + 34], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const messageScale = interpolate(frame, [TAPE_STOP + 22, TAPE_STOP + 34], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.5)),
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <BackgroundDrift totalFrames={TOTAL} />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 64px',
          gap: 52,
        }}
      >
        {/* 헤더 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel style={{ textAlign: 'center' }}>{standards.label}</GoldLabel>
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
              {standards.title}
            </div>
          </div>
        </div>

        {/* ── 등급: 옹이 크기 막대 그래프 ── */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ ...gradeHeadingStyle, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 30 }}>{standards.grade.icon}</span>
            <span style={{ fontFamily: FONT, fontSize: FSV.SUB, fontWeight: 700, color: C.white }}>
              {standards.grade.heading}
            </span>
          </div>

          {standards.grade.bars.map((bar, i) => (
            <ProgressBar
              key={i}
              label={bar.label}
              value={bar.value}
              maxValue={standards.grade.maxMm}
              unit={bar.unit}
              highlight={bar.highlight}
              startFrame={f(1.3) + i * f(1.0)}
            />
          ))}

          <div
            style={{
              opacity: noteOpacity,
              alignSelf: 'center',
              background: `${C.gold}18`,
              border: `1px solid ${C.gold}55`,
              borderRadius: 12,
              padding: '10px 20px',
            }}
          >
            <span style={{ fontFamily: FONT, fontSize: FSV.LABEL, color: C.white, fontWeight: 700 }}>
              {standards.grade.note}
            </span>
          </div>
        </div>

        {/* ── 각재 설치 간격: 줄자 스냅 ── */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ ...spanHeadingStyle, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 30 }}>{standards.span.icon}</span>
            <span style={{ fontFamily: FONT, fontSize: FSV.SUB, fontWeight: 700, color: C.white }}>
              {standards.span.heading}
            </span>
          </div>

          <TapeMeasure startFrame={TAPE_START} targetMm={standards.span.valueMm} scaleMaxMm={400} />

          <div
            style={{
              opacity: messageOpacity,
              transform: `scale(${messageScale})`,
              alignSelf: 'center',
              background: `${C.gold}18`,
              border: `1px solid ${C.gold}55`,
              borderRadius: 12,
              padding: '12px 22px',
            }}
          >
            <span style={{ fontFamily: FONT, fontSize: FSV.SUB, color: C.gold, fontWeight: 900 }}>
              {standards.span.message}
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
