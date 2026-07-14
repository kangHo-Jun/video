// ============================================
// scenes/SceneOpening.tsx — 오프닝 씬 (씬1)
// ============================================
// 역할: "흰색 vs 분홍색, 같은 단열재?" 호기심 후킹
// 길이: 약 3초 (BRIEF.opening.duration)
// 모션: 블록 Scale & Fade-in + 텍스트 Staggered Reveal (design_walletvy.md 3.1 / 3.2-B)
// ============================================

import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FS, FONT, RADIUS, SHADOW } from '../design';
import { useFadeUp, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { BRIEF } from '../brief';

function MaterialBlock({
  background,
  label,
  align,
}: {
  background: string;
  label: string;
  align: 'left' | 'right';
}) {
  const frame = useCurrentFrame();

  const p = interpolate(frame, [0, f(0.5)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(p, [0, 1], [0.8, 1]);

  return (
    <div
      style={{
        opacity: p,
        transform: `scale(${scale})`,
        width: 240,
        height: 320,
        borderRadius: RADIUS.card,
        background,
        boxShadow: SHADOW.float,
      }}
    >
      <div
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: 24,
        }}
      >
        <span
          style={{
            fontFamily: FONT,
            fontSize: FS.SUB,
            fontWeight: 600,
            color: align === 'left' ? C.charcoal : C.white,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function RevealWord({
  word,
  startFrame,
  fontSize,
}: {
  word: string;
  startFrame: number;
  fontSize: number;
}) {
  return (
    <div style={useFadeUp(startFrame, 30)}>
      <span
        style={{
          fontFamily: FONT,
          fontSize,
          fontWeight: 900,
          color: C.charcoal,
          letterSpacing: '-0.01em',
          textShadow: '0 2px 12px rgba(255,255,255,0.6)',
        }}
      >
        {word}
      </span>
    </div>
  );
}

export function SceneOpening() {
  const { opening } = BRIEF;

  // 4-1에서 확정한 타이밍: 0.0s / 0.8s / 1.8s
  const wordStarts = [f(0), f(0.8), f(1.8)];

  const TOTAL = f(opening.duration);
  const audioFadeIn = useSceneFadeIn(15);
  const audioFadeOut = useSceneFadeOut(TOTAL, 15);
  const audioVolume = audioFadeIn * audioFadeOut;

  return (
    <AbsoluteFill style={{ background: C.pinkBg }}>
      <Audio src={staticFile(opening.narrationAudio)} volume={audioVolume} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          padding: '300px 140px 0',
        }}
      >
        <MaterialBlock background={C.white} label="비드법" align="left" />
        <MaterialBlock background={C.coralGradient} label="압출법" align="right" />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingBottom: 300,
          gap: 20,
          pointerEvents: 'none',
        }}
      >
        {opening.words.map((word, i) => (
          <RevealWord
            key={word}
            word={word}
            startFrame={wordStarts[i]}
            fontSize={i === opening.words.length - 1 ? FS.LARGE : FS.MEDIUM}
          />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
