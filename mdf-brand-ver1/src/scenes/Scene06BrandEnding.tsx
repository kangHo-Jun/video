// ============================================
// scenes/Scene06BrandEnding.tsx — 대산(DAESAN.AI) 브랜드 엔딩
// ============================================

import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FS } from '../design';
import { GoldLine, SweepLight } from '../effects';
import { CONTENT } from '../content';
import { useSceneFadeOut, f } from '../hooks';

export function Scene06BrandEnding() {
  const frame = useCurrentFrame();
  const { nameKR, tagline, url, logo } = CONTENT.brand;
  const TOTAL = f(CONTENT.ending.duration);

  const fadeOut = useSceneFadeOut(TOTAL, 15);

  const logoOpacity = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoScale = interpolate(frame, [0, 22], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineOpacity = interpolate(frame, [18, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const nameOpacity = interpolate(frame, [28, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const taglineOpacity = interpolate(frame, [40, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const urlOpacity = interpolate(frame, [52, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut, background: C.darkBg }}>
      <SweepLight startSec={0.3} endSec={2.0} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
        }}
      >
        <div style={{ opacity: logoOpacity, transform: `scale(${logoScale})` }}>
          <Img src={staticFile(logo)} style={{ width: 120, height: 120, objectFit: 'contain' }} />
        </div>

        <div style={{ opacity: lineOpacity }}>
          <GoldLine style={{ width: 60 }} />
        </div>

        <div
          style={{
            opacity: nameOpacity,
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.XLARGE,
            fontWeight: 900,
            color: C.white,
          }}
        >
          {nameKR}
        </div>

        <div
          style={{
            opacity: taglineOpacity,
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.MEDIUM,
            color: C.gold,
            letterSpacing: '0.02em',
          }}
        >
          {tagline}
        </div>

        <div
          style={{
            opacity: urlOpacity,
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.SUB,
            color: C.stoneGray,
            letterSpacing: '0.08em',
            marginTop: 10,
          }}
        >
          {url}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
