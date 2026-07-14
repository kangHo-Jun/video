// ============================================
// scenes/Scene05CTA.tsx — CTA (AI 밀도 확인 + 견적)
// ============================================

import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FS } from '../design';
import { GoldLabel, GoldLine, SweepLight } from '../effects';
import { CONTENT } from '../content';
import { f } from '../hooks';

export function Scene05CTA() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { eyebrow, headline, sub, ctaText } = CONTENT.cta;

  const headerOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const headlineUp = interpolate(frame, [f(0.3), f(1.0)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subUp = interpolate(frame, [f(0.8), f(1.5)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const btnSpring = spring({
    frame: frame - f(1.6),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ background: C.deepGreen }}>
      <SweepLight startSec={0.2} endSec={1.6} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <div style={{ opacity: headerOpacity }}>
          <GoldLabel>{eyebrow}</GoldLabel>
        </div>
        <GoldLine style={{ opacity: headerOpacity }} />

        <div
          style={{
            opacity: headlineUp,
            transform: `translateY(${interpolate(headlineUp, [0, 1], [20, 0])}px)`,
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.LARGE,
            fontWeight: 900,
            color: C.white,
            textAlign: 'center',
            maxWidth: 1100,
          }}
        >
          {headline}
        </div>

        <div
          style={{
            opacity: subUp,
            transform: `translateY(${interpolate(subUp, [0, 1], [16, 0])}px)`,
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.MEDIUM,
            color: C.gold,
            textAlign: 'center',
            marginBottom: 20,
          }}
        >
          {sub}
        </div>

        <div
          style={{
            opacity: interpolate(btnSpring, [0, 1], [0, 1]),
            transform: `scale(${interpolate(btnSpring, [0, 1], [0.85, 1])})`,
            background: `linear-gradient(135deg, ${C.goldLight}, ${C.gold})`,
            borderRadius: 999,
            padding: '22px 56px',
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.MEDIUM,
            fontWeight: 900,
            color: C.deepGreen,
          }}
        >
          {ctaText}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
