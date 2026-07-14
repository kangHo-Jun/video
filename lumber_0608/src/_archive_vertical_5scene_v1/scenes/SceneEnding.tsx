// ============================================
// scenes/SceneEnding.tsx — 체크리스트 + 브랜드 엔딩 씬 (세로형 씬5)
// ============================================
// 전반부: 현장 검수 체크리스트 5가지 순차 등장
// 후반부: DAESAN.AI 브랜드 클로징
// ============================================
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { C, FSV, FONT } from '../design';
import { useFadeUp, useFadeIn, useSceneFadeOut, f } from '../hooks';
import { GoldLabel, GoldLine, SweepLight } from '../effects';
import { CONTENT } from '../lumberContent';

const CHECKLIST_END = f(8.2); // 체크리스트 구간 끝
const BRAND_START = f(8.6); // 브랜드 구간 시작

export function SceneEnding() {
  const frame = useCurrentFrame();
  const { ending } = CONTENT;
  const TOTAL = f(ending.duration);

  const fadeOut = useSceneFadeOut(TOTAL, 15);

  const checklistOpacity = interpolate(frame, [CHECKLIST_END - 20, CHECKLIST_END], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brandOpacity = interpolate(frame, [BRAND_START, BRAND_START + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glowScale = interpolate(frame, [BRAND_START, BRAND_START + f(1.5)], [0.4, 1.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut, background: C.darkBg }}>
      {/* ── 전반부: 체크리스트 ── */}
      <AbsoluteFill
        style={{
          opacity: checklistOpacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 64px',
          gap: 40,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel style={{ textAlign: 'center' }}>{ending.checklistLabel}</GoldLabel>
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
              {ending.checklistTitle}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
          {ending.checklist.map((item, i) => {
            const startF = f(0.8) + i * 13;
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
                  gap: 18,
                  background: `${C.forestGreen}55`,
                  border: `1px solid ${C.gold}33`,
                  borderRadius: 14,
                  padding: '18px 24px',
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: C.gold,
                    color: C.deepGreen,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: FSV.SUB,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <span style={{ fontFamily: FONT, fontSize: FSV.SUB, color: C.white, fontWeight: 700 }}>
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* ── 후반부: 브랜드 클로징 ── */}
      <AbsoluteFill style={{ opacity: brandOpacity }}>
        <div
          style={{
            position: 'absolute',
            width: 700,
            height: 700,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.gold}14 0%, transparent 65%)`,
            top: '42%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${glowScale})`,
          }}
        />

        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ ...useFadeUp(BRAND_START + 5, 20), marginBottom: 20 }}>
            <Img
              src={staticFile(ending.brand.logo)}
              style={{
                width: 128,
                height: 128,
                objectFit: 'contain',
                borderRadius: '50%',
                filter: `drop-shadow(0 0 24px ${C.gold}66)`,
              }}
            />
          </div>

          <div
            style={{
              ...useFadeIn(BRAND_START + 18, 16),
              width: 70,
              height: 1,
              background: C.gold,
              opacity: 0.5,
              marginBottom: 26,
            }}
          />

          <div
            style={{
              ...useFadeUp(BRAND_START + 22, 16),
              fontFamily: FONT,
              fontSize: FSV.SMALL,
              color: C.white,
              textAlign: 'center',
              marginBottom: 10,
            }}
          >
            {ending.brand.tagline}
          </div>

          <div
            style={{
              ...useFadeUp(BRAND_START + 28, 16),
              fontFamily: FONT,
              fontSize: FSV.HERO,
              fontWeight: 900,
              color: C.gold,
              textAlign: 'center',
              textShadow: `0 0 40px ${C.gold}55`,
              marginBottom: 24,
            }}
          >
            {ending.brand.name}
          </div>

          <div
            style={{
              ...useFadeIn(BRAND_START + 40, 16),
              fontFamily: FONT,
              fontSize: FSV.LABEL,
              color: C.stoneGray,
              letterSpacing: '0.2em',
            }}
          >
            {ending.brand.websiteUrl}
          </div>
        </AbsoluteFill>

        <SweepLight startSec={BRAND_START / 30 + 0.5} endSec={BRAND_START / 30 + 2.2} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
