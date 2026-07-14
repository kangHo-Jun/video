// ============================================
// scenes/SceneHook.tsx — 문제 제기 씬 (세로형 씬1)
// ============================================
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FSV, FONT } from '../design';
import { useSceneFadeOut, f } from '../hooks';
import { GoldLabel, BackgroundDrift } from '../effects';
import { CONTENT } from '../lumberContent';

export function SceneHook() {
  const frame = useCurrentFrame();
  const { hook } = CONTENT;
  const TOTAL = f(hook.duration);

  const fadeOut = useSceneFadeOut(TOTAL, 12);

  const kickerOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const wordStart = [f(0.3), f(0.75), f(1.2)];

  const punchOpacity = interpolate(frame, [f(2.0), f(2.6)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const punchY = interpolate(frame, [f(2.0), f(2.6)], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <BackgroundDrift totalFrames={TOTAL} />
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 72px',
          gap: 28,
        }}
      >
        <div style={{ opacity: kickerOpacity }}>
          <GoldLabel style={{ textAlign: 'center' }}>{hook.kicker}</GoldLabel>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {hook.words.map((word, i) => {
            const start = wordStart[i];
            const scale = interpolate(frame, [start, start + 10], [0.7, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const opacity = interpolate(frame, [start, start + 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{
                  opacity,
                  transform: `scale(${scale})`,
                  fontFamily: FONT,
                  fontSize: FSV.HERO,
                  fontWeight: 900,
                  color: i === 1 ? C.gold : C.white,
                  textAlign: 'center',
                  lineHeight: 1.05,
                }}
              >
                {word}
              </div>
            );
          })}
        </div>

        <div
          style={{
            opacity: punchOpacity,
            transform: `translateY(${punchY}px)`,
            fontFamily: FONT,
            fontSize: FSV.MEDIUM,
            fontWeight: 700,
            color: C.stoneGray,
            textAlign: 'center',
            maxWidth: 820,
            lineHeight: 1.4,
          }}
        >
          {hook.punch}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
