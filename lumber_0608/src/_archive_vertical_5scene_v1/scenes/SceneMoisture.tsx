// ============================================
// scenes/SceneMoisture.tsx — 함수율 관리 씬 (세로형 씬3)
// ============================================
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FSV, FONT } from '../design';
import { useFadeUp, useSceneFadeIn, useSceneFadeOut, useCountUp, f } from '../hooks';
import { GoldLabel, GoldLine } from '../effects';
import { CONTENT } from '../lumberContent';

export function SceneMoisture() {
  const frame = useCurrentFrame();
  const { moisture } = CONTENT;
  const TOTAL = f(moisture.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  const bigNumber = useCountUp(f(0.5), f(1.8), 0, moisture.bigNumber);

  const noteStart = f(0.9) + moisture.timeline.length * 14 + 16;
  const noteOpacity = interpolate(frame, [noteStart, noteStart + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, background: C.deepGreen }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 64px',
          gap: 48,
        }}
      >
        {/* 헤더 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel style={{ textAlign: 'center' }}>{moisture.label}</GoldLabel>
          </div>
          <div style={useFadeUp(12)}>
            <GoldLine />
          </div>
        </div>

        {/* 큰 숫자 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: FSV.HERO,
              fontWeight: 900,
              color: C.gold,
              lineHeight: 1,
              textShadow: `0 0 40px ${C.gold}55`,
            }}
          >
            {bigNumber}
            <span style={{ fontSize: FSV.LARGE }}>{moisture.unit}</span>
          </div>
          <div style={{ fontFamily: FONT, fontSize: FSV.BODY, color: C.white }}>{moisture.desc}</div>
        </div>

        {/* 타임라인 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            width: '100%',
            position: 'relative',
          }}
        >
          {moisture.timeline.map((item, i) => {
            const startF = f(0.9) + i * 14;
            const opacity = interpolate(frame, [startF, startF + 14], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const ty = interpolate(frame, [startF, startF + 14], [20, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{
                  opacity,
                  transform: `translateY(${ty}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  background: `${C.forestGreen}55`,
                  border: `1px solid ${C.gold}33`,
                  borderRadius: 14,
                  padding: '20px 24px',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: FSV.MEDIUM,
                    fontWeight: 900,
                    color: C.gold,
                    minWidth: 100,
                  }}
                >
                  {item.time}
                </div>
                <div style={{ width: 1, height: 32, background: `${C.gold}55` }} />
                <div style={{ fontFamily: FONT, fontSize: FSV.SUB, color: C.white, fontWeight: 700 }}>
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>

        {/* 하단 노트 */}
        <div
          style={{
            opacity: noteOpacity,
            background: `${C.gold}18`,
            border: `1px solid ${C.gold}55`,
            borderRadius: 12,
            padding: '18px 24px',
            textAlign: 'center',
          }}
        >
          <span style={{ fontFamily: FONT, fontSize: FSV.SUB, color: C.white, fontWeight: 700 }}>
            {moisture.note}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
