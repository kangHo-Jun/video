// ============================================
// scenes/Scene04Checklist.tsx — 목수들의 밀도 확인법 (3-Step)
// ============================================

import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FS } from '../design';
import { GoldLabel, GoldLine } from '../effects';
import { CONTENT } from '../content';
import { f } from '../hooks';

const STEP_START = f(1.3);
const STEP_STAGGER = f(1.0);

function StepRow({
  step,
  startF,
}: {
  step: (typeof CONTENT.checklist.steps)[number];
  startF: number;
}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startF, startF + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tx = interpolate(frame, [startF, startF + 14], [-60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${tx}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 32,
      }}
    >
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: '50%',
          border: `2px solid ${C.gold}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          fontFamily: 'Arial, sans-serif',
          fontSize: FS.SMALL,
          fontWeight: 900,
          color: C.gold,
        }}
      >
        {step.no}
      </div>
      <div style={{ fontSize: 44, flexShrink: 0 }}>{step.icon}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.MEDIUM,
            fontWeight: 900,
            color: C.white,
          }}
        >
          {step.title}
        </div>
        <div
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.SUB,
            color: C.stoneGray,
          }}
        >
          {step.desc}
        </div>
      </div>
    </div>
  );
}

export function Scene04Checklist() {
  const frame = useCurrentFrame();
  const { eyebrow, title, steps } = CONTENT.checklist;

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], {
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
          gap: 60,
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

        <div style={{ display: 'flex', flexDirection: 'column', gap: 46 }}>
          {steps.map((step, i) => (
            <StepRow key={step.no} step={step} startF={STEP_START + i * STEP_STAGGER} />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
