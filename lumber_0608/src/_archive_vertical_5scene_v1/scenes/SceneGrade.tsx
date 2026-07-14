// ============================================
// scenes/SceneGrade.tsx — KS 등급 기준 씬 (세로형 씬2)
// ============================================
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, FSV, FONT } from '../design';
import { useFadeUp, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { GoldLabel, GoldLine } from '../effects';
import { CONTENT } from '../lumberContent';

export function SceneGrade() {
  const frame = useCurrentFrame();
  const { grade } = CONTENT;
  const TOTAL = f(grade.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  const noteStart = f(0.9) + grade.rows.length * 10 + 10;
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
          padding: '0 56px',
          gap: 40,
        }}
      >
        {/* 헤더 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel style={{ textAlign: 'center' }}>{grade.label}</GoldLabel>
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
              {grade.title}
            </div>
          </div>
        </div>

        {/* 비교 테이블 헤더 */}
        <div
          style={{
            ...useFadeUp(22),
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            padding: '0 8px',
          }}
        >
          <div style={{ width: 190 }} />
          <div style={{ flex: 1, textAlign: 'center', fontFamily: FONT, fontSize: FSV.SUB, color: C.gold, fontWeight: 700 }}>
            1등급
          </div>
          <div style={{ flex: 1, textAlign: 'center', fontFamily: FONT, fontSize: FSV.SUB, color: C.stoneGray, fontWeight: 700 }}>
            3등급
          </div>
        </div>

        {/* 비교 행 4개 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
          {grade.rows.map((row, i) => {
            const startF = f(0.9) + i * 10;
            const opacity = interpolate(frame, [startF, startF + 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const tx = interpolate(frame, [startF, startF + 12], [-30, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{
                  opacity,
                  transform: `translateX(${tx}px)`,
                  display: 'flex',
                  alignItems: 'center',
                  background: `${C.forestGreen}55`,
                  border: `1px solid ${C.gold}33`,
                  borderRadius: 14,
                  padding: '20px 16px',
                }}
              >
                <div
                  style={{
                    width: 190,
                    fontFamily: FONT,
                    fontSize: FSV.SUB,
                    fontWeight: 700,
                    color: C.white,
                  }}
                >
                  {row.crit}
                </div>
                <div
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    fontFamily: FONT,
                    fontSize: FSV.SUB,
                    fontWeight: 900,
                    color: C.gold,
                  }}
                >
                  {row.g1}
                </div>
                <div
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    fontFamily: FONT,
                    fontSize: FSV.SUB,
                    fontWeight: 700,
                    color: C.stoneGray,
                  }}
                >
                  {row.g3}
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
            {grade.note}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
