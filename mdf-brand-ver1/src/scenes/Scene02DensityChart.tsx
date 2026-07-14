// ============================================
// scenes/Scene02DensityChart.tsx — 밀도 × 휨강도 비교 차트
// ============================================

import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FS } from '../design';
import { GoldLabel, GoldLine } from '../effects';
import { CONTENT } from '../content';
import { f } from '../hooks';

const ROW_START = f(1.0);
const ROW_STAGGER = f(0.85);
const ROW_GROW = f(1.0);

function ChartRow({
  name,
  density,
  mpa,
  barPct,
  startF,
}: {
  name: string;
  density: string;
  mpa: string;
  barPct: number;
  startF: number;
}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startF, startF + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const widthPct = interpolate(
    frame,
    [startF, startF + ROW_GROW],
    [0, barPct * 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div style={{ opacity, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ fontSize: FS.MEDIUM, fontWeight: 900, color: C.white }}>
          {name}
        </div>
        <div style={{ display: 'flex', gap: 20, alignItems: 'baseline' }}>
          <div style={{ fontSize: FS.SUB, color: C.stoneGray }}>{density}</div>
          <div style={{ fontSize: FS.SMALL, fontWeight: 900, color: C.gold, minWidth: 180, textAlign: 'right' }}>
            {mpa}
          </div>
        </div>
      </div>
      <div
        style={{
          width: '100%',
          height: 22,
          borderRadius: 11,
          background: 'rgba(255,255,255,0.08)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${widthPct}%`,
            height: '100%',
            borderRadius: 11,
            background: `linear-gradient(90deg, ${C.copper}, ${C.gold})`,
          }}
        />
      </div>
    </div>
  );
}

export function Scene02DensityChart() {
  const frame = useCurrentFrame();
  const { eyebrow, title, rows, callout } = CONTENT.densityChart;
  const TOTAL = f(CONTENT.densityChart.duration);

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const calloutStart = TOTAL - f(2.2);
  const calloutOpacity = interpolate(
    frame,
    [calloutStart, calloutStart + 18],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const calloutY = interpolate(frame, [calloutStart, calloutStart + 18], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: C.deepGreen }}>
      <AbsoluteFill
        style={{
          padding: '110px 160px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 56,
        }}
      >
        <div style={{ opacity: headerOpacity, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <GoldLabel>{eyebrow}</GoldLabel>
          <GoldLine />
          <div
            style={{
              fontFamily: 'Arial, sans-serif',
              fontSize: FS.LARGE,
              fontWeight: 900,
              color: C.white,
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
          {rows.map((row, i) => (
            <ChartRow key={row.name} {...row} startF={ROW_START + i * ROW_STAGGER} />
          ))}
        </div>

        <div
          style={{
            opacity: calloutOpacity,
            transform: `translateY(${calloutY}px)`,
            alignSelf: 'flex-start',
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.MEDIUM,
            fontWeight: 900,
            color: C.goldLight,
            background: 'rgba(0,0,0,0.28)',
            border: `1px solid ${C.gold}55`,
            borderRadius: 16,
            padding: '18px 40px',
          }}
        >
          {callout}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
