// ============================================
// scenes/SceneSpan.tsx — 스팬-단면 규격 씬 (세로형 씬4)
// ============================================
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FSV, FONT } from '../design';
import { useFadeUp, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { GoldLabel, GoldLine } from '../effects';
import { CONTENT } from '../lumberContent';

export function SceneSpan() {
  const frame = useCurrentFrame();
  const { span } = CONTENT;
  const TOTAL = f(span.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, background: C.deepGreen }}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 56px',
          gap: 44,
        }}
      >
        {/* 헤더 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel style={{ textAlign: 'center' }}>{span.label}</GoldLabel>
          </div>
          <div style={useFadeUp(12)}>
            <GoldLine />
          </div>
          <div style={useFadeUp(16)}>
            <div
              style={{
                fontFamily: FONT,
                fontSize: FSV.LARGE,
                fontWeight: 900,
                color: C.white,
                textAlign: 'center',
              }}
            >
              {span.title}
            </div>
          </div>
        </div>

        {/* 규격 행 4개 (세로 스택) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: '100%' }}>
          {span.rows.map((row, i) => {
            const startF = f(0.9) + i * 12;
            const opacity = interpolate(frame, [startF, startF + 14], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const scale = interpolate(frame, [startF, startF + 14], [0.9, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const isLast = i === span.rows.length - 1;
            return (
              <div
                key={i}
                style={{
                  opacity,
                  transform: `scale(${scale})`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  background: isLast ? `${C.gold}18` : `${C.forestGreen}55`,
                  border: `1px solid ${isLast ? C.gold + '77' : C.gold + '33'}`,
                  borderRadius: 16,
                  padding: '22px 20px',
                }}
              >
                <div style={{ fontFamily: FONT, fontSize: FSV.SUB, color: C.stoneGray, fontWeight: 700 }}>
                  {row.span}
                </div>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: FSV.MEDIUM,
                    fontWeight: 900,
                    color: isLast ? C.gold : C.white,
                  }}
                >
                  {row.size}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
