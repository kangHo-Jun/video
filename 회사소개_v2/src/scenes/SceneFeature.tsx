// ============================================
// scenes/SceneFeature.tsx — 기능 소개 씬 (씬2~3)
// ============================================
// 역할: 핵심 기능/서비스를 카드로 소개
// 기본 길이: 6~8초
// 권장 효과: cardStack, fadeUp
// ============================================
// ✏️ 수정 포인트:
//   - LABEL: 상단 작은 레이블
//   - TITLE: 메인 타이틀 (2줄)
//   - CARDS: 카드 목록 (icon, title, sub)
//   - videoBg: Veo 클립 파일명 변경
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  OffthreadVideo,
  staticFile,
} from 'remotion';
import { C, FS3, FONT2 } from '../design';
import { useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { SceneOverlay } from '../effects';
import { BRIEF } from '../brief';
import { PhoneFrame } from '../components/PhoneFrame';


export function SceneFeature() {
  const frame = useCurrentFrame();
  const { feature } = BRIEF;
  const TOTAL = f(feature.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* 배경 영상 */}
      <OffthreadVideo
        src={staticFile(feature.videoBg)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />
      <SceneOverlay opacity={0.5} />

      <PhoneFrame>
        <AbsoluteFill style={{padding: 12}}>
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              overflow: 'hidden',
              position: 'relative',
              background: 'rgba(255,255,255,0.88)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              padding: '90px 28px 28px',
              gap: 24,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 18,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 120,
                height: 12,
                borderRadius: 999,
                background: 'rgba(18,54,40,0.16)',
              }}
            />

            <div
              style={{
                opacity: interpolate(frame, [8, 22], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                transform: `translateY(${interpolate(frame, [8, 22], [18, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div
                style={{
                  fontFamily: FONT2.english,
                  fontSize: FS3.LABEL,
                  fontWeight: 700,
                  color: C.gold,
                  letterSpacing: '0.24em',
                }}
              >
                {feature.label}
              </div>
              <div
                style={{
                  width: 64,
                  height: 2,
                  borderRadius: 2,
                  background: C.gold,
                }}
              />
              <div
                style={{
                  fontFamily: FONT2.korean,
                  fontSize: FS3.HERO,
                  fontWeight: 900,
                  color: C.deepGreen,
                  lineHeight: 1.15,
                }}
              >
                {feature.titleLine1}
              </div>
              <div
                style={{
                  fontFamily: FONT2.korean,
                  fontSize: FS3.HERO,
                  fontWeight: 900,
                  color: C.gold,
                  lineHeight: 1.15,
                }}
              >
                {feature.titleLine2}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginTop: 4,
              }}
            >
              {feature.cards.map((card, i) => {
                const startF = 20 + i * 10;
                const opacity = interpolate(frame, [startF, startF + 12], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const translateX = interpolate(frame, [startF, startF + 12], [-40, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={i}
                    style={{
                      opacity,
                      transform: `translateX(${translateX}px)`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      background: '#FFFFFF',
                      border: `1px solid ${C.gold}33`,
                      borderRadius: 20,
                      padding: '18px 18px',
                      boxShadow: '0 14px 32px rgba(0,0,0,0.08)',
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        background: `${C.gold}18`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 26,
                        flexShrink: 0,
                      }}
                    >
                      {card.icon}
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                      <div
                        style={{
                          fontFamily: FONT2.korean,
                          fontSize: FS3.HEADER,
                          fontWeight: 700,
                          color: C.charcoal,
                          lineHeight: 1.25,
                        }}
                      >
                        {card.title}
                      </div>
                      <div
                        style={{
                          fontFamily: FONT2.korean,
                          fontSize: FS3.LABEL,
                          color: C.stoneGray,
                          lineHeight: 1.4,
                        }}
                      >
                        {card.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AbsoluteFill>
      </PhoneFrame>
    </AbsoluteFill>
  );
}
