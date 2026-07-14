// ============================================
// scenes/Scene01ColdOpen.tsx — 콜드 오픈 (임팩트 타이포)
// ============================================
// 3개의 짧은 문장이 큰 타이포로 컷컷컷 등장
// ============================================

import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FS } from '../design';
import { SceneOverlay } from '../effects';
import { CONTENT } from '../content';
import { f } from '../hooks';

function ImpactLine({
  text,
  startF,
  endF,
}: {
  text: string;
  startF: number;
  endF: number;
}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [startF, startF + 8, endF - 8, endF],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const scale = interpolate(frame, [startF, startF + 10], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame < startF - 1 || frame > endF + 1) return null;

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          fontFamily: 'Arial, sans-serif',
          fontSize: FS.XLARGE,
          fontWeight: 900,
          color: C.white,
          textAlign: 'center',
          textShadow: '0 6px 32px rgba(0,0,0,0.5)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
}

export function Scene01ColdOpen() {
  const frame = useCurrentFrame();
  const { lines } = CONTENT.coldOpen;
  const segment = Math.floor(f(CONTENT.coldOpen.duration) / lines.length);

  // 은은한 배경 글로우 펄스
  const glow = interpolate(Math.sin(frame / 18), [-1, 1], [0.55, 1]);

  return (
    <AbsoluteFill style={{ background: C.deepGreen }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, ${C.gold}${Math.round(
            glow * 22
          )
            .toString(16)
            .padStart(2, '0')} 0%, transparent 60%)`,
        }}
      />
      <SceneOverlay opacity={0.2} />

      {lines.map((line, i) => (
        <ImpactLine
          key={i}
          text={line}
          startF={i * segment}
          endF={(i + 1) * segment}
        />
      ))}
    </AbsoluteFill>
  );
}
