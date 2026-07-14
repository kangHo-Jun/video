// ============================================
// scenes/Scene03CaseStudies.tsx — 현장 사례 (Before → After)
// ============================================

import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FS } from '../design';
import { GoldLabel, GoldLine } from '../effects';
import { CONTENT } from '../content';
import { f } from '../hooks';

function SagLine({ sagging, frame }: { sagging: boolean; frame: number }) {
  const width = 320;
  const height = 70;
  const sagAmount = sagging
    ? 26 + Math.sin(frame / 10) * 4
    : 0;
  const midY = height / 2 + sagAmount;
  const d = `M 10 ${height / 2} Q ${width / 2} ${midY} ${width - 10} ${height / 2}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <path
        d={d}
        fill="none"
        stroke={sagging ? '#D97A5A' : C.gold}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </svg>
  );
}

function CaseCard({
  data,
  startF,
  endF,
}: {
  data: (typeof CONTENT.caseStudies.cases)[number];
  startF: number;
  endF: number;
}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [startF, startF + 12, endF - 12, endF],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const localFrame = frame - startF;

  if (frame < startF - 1 || frame > endF + 1) return null;

  return (
    <AbsoluteFill
      style={{
        opacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
      }}
    >
      <div
        style={{
          fontFamily: 'Arial, sans-serif',
          fontSize: FS.MEDIUM,
          fontWeight: 900,
          color: C.white,
        }}
      >
        {data.place}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 48 }}>
        {/* BEFORE */}
        <div
          style={{
            width: 420,
            background: 'rgba(217,122,90,0.10)',
            border: '1px solid rgba(217,122,90,0.4)',
            borderRadius: 20,
            padding: '32px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.LABEL, color: '#D97A5A', letterSpacing: '0.15em' }}>
            BEFORE · {data.before}
          </div>
          <SagLine sagging frame={localFrame} />
          <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.SMALL, fontWeight: 900, color: '#E8967A' }}>
            {data.beforeStat}
          </div>
        </div>

        <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.LARGE, color: C.gold }}>→</div>

        {/* AFTER */}
        <div
          style={{
            width: 420,
            background: `${C.gold}14`,
            border: `1px solid ${C.gold}55`,
            borderRadius: 20,
            padding: '32px 28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.LABEL, color: C.gold, letterSpacing: '0.15em' }}>
            AFTER · {data.after}
          </div>
          <SagLine sagging={false} frame={localFrame} />
          <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.SMALL, fontWeight: 900, color: C.goldLight }}>
            {data.afterStat}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

export function Scene03CaseStudies() {
  const frame = useCurrentFrame();
  const { eyebrow, title, cases } = CONTENT.caseStudies;
  const TOTAL = f(CONTENT.caseStudies.duration);
  const segment = Math.floor(TOTAL / cases.length);

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeIndex = Math.min(cases.length - 1, Math.floor(frame / segment));

  return (
    <AbsoluteFill style={{ background: C.deepGreen }}>
      <AbsoluteFill style={{ padding: '90px 120px 0', opacity: headerOpacity }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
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
      </AbsoluteFill>

      {cases.map((c, i) => (
        <CaseCard key={c.place} data={c} startF={i * segment} endF={(i + 1) * segment} />
      ))}

      {/* progress dots */}
      <AbsoluteFill style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 60 }}>
        <div style={{ display: 'flex', gap: 12 }}>
          {cases.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === activeIndex ? 28 : 10,
                height: 10,
                borderRadius: 5,
                background: i === activeIndex ? C.gold : 'rgba(255,255,255,0.25)',
                transition: 'none',
              }}
            />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
