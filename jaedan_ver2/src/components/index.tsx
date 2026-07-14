// ============================================
// effects2/index.tsx — 템플릿2 효과 라이브러리
// ============================================

import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { C2, FS2 } from '../themes/design';

// ─── 1. 임팩트 텍스트 등장 ───────────────────
// 큰 텍스트가 아래서 위로 빠르게 슬라이드
export function ImpactText({
  text,
  startFrame,
  fontSize = FS2.XLARGE,
  color = C2.black,
}: {
  text: string;
  startFrame: number;
  fontSize?: number;
  color?: string;
}) {
  const frame = useCurrentFrame();
  const ty = interpolate(frame, [startFrame, startFrame + 12], [80, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const opacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div style={{
      transform: `translateY(${ty}px)`,
      opacity,
      fontFamily: 'Arial Black, sans-serif',
      fontSize,
      fontWeight: 900,
      color,
      lineHeight: 1.1,
    }}>
      {text}
    </div>
  );
}

// ─── 2. 가로선 드로잉 ────────────────────────
// 골드 라인이 왼쪽에서 오른쪽으로 그려짐
export function DrawLine({
  startFrame,
  width = 120,
  color = C2.gold,
}: {
  startFrame: number;
  width?: number;
  color?: string;
}) {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [startFrame, startFrame + 20], [0, width], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div style={{
      width: w,
      height: 4,
      background: color,
      borderRadius: 2,
    }} />
  );
}

// ─── 3. SVG 재단 도면 드로잉 ─────────────────
// 사각형 부품들이 순차적으로 그려짐
export function CuttingDiagram({
  startFrame,
  pieces,
}: {
  startFrame: number;
  pieces: { x: number; y: number; w: number; h: number; label: string; color?: string }[];
}) {
  const frame = useCurrentFrame();
  return (
    <svg width="600" height="360" style={{ border: `2px solid ${C2.gold}` }}>
      {/* 원판 배경 */}
      <rect x="0" y="0" width="600" height="360" fill={C2.cream} />
      {pieces.map((p, i) => {
        const startF = startFrame + i * 8;
        const opacity = interpolate(frame, [startF, startF + 10], [0, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        const scale = interpolate(frame, [startF, startF + 10], [0.8, 1], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        return (
          <g key={i} style={{ opacity }}>
            <rect
              x={p.x} y={p.y} width={p.w} height={p.h}
              fill={p.color || C2.green}
              fillOpacity={0.3}
              stroke={p.color || C2.green}
              strokeWidth={2}
            />
            <text
              x={p.x + p.w / 2} y={p.y + p.h / 2}
              textAnchor="middle" dominantBaseline="middle"
              fontSize={14} fill={C2.black} fontFamily="Arial, sans-serif"
            >
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── 4. 빠른 카운터 ──────────────────────────
// 숫자가 빠르게 롤링
export function FastCounter({
  from,
  to,
  startFrame,
  endFrame,
  suffix = '',
  color = C2.gold,
}: {
  from: number;
  to: number;
  startFrame: number;
  endFrame: number;
  suffix?: string;
  color?: string;
}) {
  const frame = useCurrentFrame();
  const value = Math.floor(
    interpolate(frame, [startFrame, endFrame], [from, to], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    })
  );
  return (
    <span style={{
      fontFamily: 'Arial Black, sans-serif',
      fontSize: FS2.HERO,
      fontWeight: 900,
      color,
    }}>
      {value}{suffix}
    </span>
  );
}
