// ============================================
// scenes/SceneCTA.tsx — 혜택/행동유도 씬 (씬4~5)
// ============================================
// 역할: 혜택 강조 + 클릭 유도
// 기본 길이: 5~7초
// 권장 효과: typewriter, cardStack, fadeUp
// ============================================
// ✏️ 수정 포인트:
//   - LABEL: 상단 레이블
//   - HEADLINE: 메인 문구
//   - BENEFITS: 혜택 목록
//   - CTA_TEXT: 버튼 텍스트
//   - videoBg: Veo 클립 파일명 변경
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  OffthreadVideo,
  staticFile,
} from 'remotion';
import { BRIEF } from '../brief';
import { C, FS3, FONT2 } from '../design';
import { useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { SceneOverlay } from '../effects';
import { PhoneFrame } from '../components/PhoneFrame';


export function SceneCTA() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { cta } = BRIEF;
  const TOTAL = f(cta.duration);
  const OLD_TOTAL = f(6.0);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;
  const phoneFadeOut = useSceneFadeOut(OLD_TOTAL, fps);

  // CTA 버튼 팝인
  const btnSpring = spring({
    frame: frame - f(3.5),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      {/* 배경 영상 */}
      <OffthreadVideo
        src={staticFile(cta.videoBg)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />
      <SceneOverlay opacity={0.6} />

      <div style={{ opacity: phoneFadeOut }}>
        <PhoneFrame>
          <AbsoluteFill style={{ padding: 12 }}>
            <div
              style={{
                flex: 1,
                borderRadius: 32,
                overflow: 'hidden',
                position: 'relative',
                background: C.cream,
                display: 'flex',
                flexDirection: 'column',
                padding: '88px 28px 28px',
                gap: 18,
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
                background: 'rgba(255,255,255,0.14)',
              }}
            />

            <div
              style={{
                opacity: interpolate(frame, [6, 24], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                transform: `translateY(${interpolate(frame, [6, 24], [18, 0], {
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
                {cta.label}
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
                {cta.headlineLine1}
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
                {cta.headlineLine2}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
              {cta.benefits.map((b, i) => {
                const opacity = interpolate(frame, [f(0.6) + i * 8, f(0.6) + i * 8 + 12], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const tx = interpolate(frame, [f(0.6) + i * 8, f(0.6) + i * 8 + 12], [30, 0], {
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
                      gap: 14,
                      background: '#FFFFFF',
                      border: `1px solid ${C.gold}33`,
                      borderRadius: 18,
                      padding: '16px 18px',
                      boxShadow: '0 12px 24px rgba(0,0,0,0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        background: `${C.gold}1A`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    >
                      {b.icon}
                    </div>
                    <span
                      style={{
                        fontFamily: FONT2.korean,
                        fontSize: FS3.BODY,
                        fontWeight: 700,
                        color: C.charcoal,
                        lineHeight: 1.35,
                      }}
                    >
                      {b.text}
                    </span>
                  </div>
                );
              })}

              <div
                style={{
                  marginTop: 10,
                  opacity: btnSpring,
                  transform: `scale(${interpolate(btnSpring, [0, 1], [0.85, 1])})`,
                  background: `linear-gradient(135deg, ${C.goldLight} 0%, ${C.gold} 100%)`,
                  borderRadius: 18,
                  padding: '18px 0',
                  textAlign: 'center',
                  boxShadow: '0 18px 40px rgba(201,168,76,0.28)',
                }}
              >
                <span
                  style={{
                    fontFamily: FONT2.korean,
                    fontSize: FS3.BODY,
                    fontWeight: 900,
                    color: C.white,
                    letterSpacing: '0.02em',
                  }}
                >
                  {cta.ctaText}
                </span>
              </div>
            </div>
            </div>
          </AbsoluteFill>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
}
