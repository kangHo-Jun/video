// ============================================
// scenes/SceneHook.tsx — 후킹 씬 (씬1)
// ============================================
// 역할: 시청자를 즉시 사로잡는 오프닝
// 기본 길이: 4~6초
// 권장 효과: bubblePop, 임팩트 텍스트
// ============================================
// ✏️ 수정 포인트:
//   - HOOK_LINES: 말풍선 텍스트 변경
//   - MAIN_HEADLINE: 메인 강조 문구 변경
//   - SUB_HEADLINE: 보조 문구 변경
//   - videoBg: Veo 클립 파일명 변경
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { C, FS3, FONT2 } from '../design';
import { useSceneFadeOut, f } from '../hooks';
import { SceneOverlay } from '../effects';
import { BRIEF } from '../brief';
import { PhoneFrame } from '../components/PhoneFrame';


export function SceneHook() {
  const frame = useCurrentFrame();
  const { hook } = BRIEF;
  const TOTAL = f(hook.duration);

  const fadeOut = useSceneFadeOut(TOTAL, 15);

  // 말풍선 3개 등장 타이밍
  const bubbleFrames = [0, f(0.8), f(1.8)];

  // 메인 헤드라인 등장 (말풍선 사라진 후)
  const hookFadeOut = interpolate(frame, [f(3.2), f(3.8)], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const mainFadeIn = interpolate(frame, [f(3.5), f(4.2)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <AbsoluteFill style={{ background: C.deepGreen }} />
      <SceneOverlay opacity={0.45} />

      <PhoneFrame>
        <AbsoluteFill
          style={{
            padding: 12,
            background: 'transparent',
          }}
        >
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              background: `linear-gradient(180deg, ${C.cream} 0%, #F4F0E8 100%)`,
              border: `1px solid ${C.gold}22`,
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -80,
                right: -40,
                width: 220,
                height: 220,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 72%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -120,
                left: -60,
                width: 260,
                height: 260,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${C.gold}18 0%, rgba(201,168,76,0) 75%)`,
                pointerEvents: 'none',
              }}
            />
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

            <AbsoluteFill
              style={{
                opacity: hookFadeOut,
                pointerEvents: 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '110px 36px 80px',
                gap: 18,
              }}
            >
              {hook.lines.map((line, i) => {
                const opacity = interpolate(frame, [bubbleFrames[i], bubbleFrames[i] + 12], [0, 1], {
                  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                });
                const ty = interpolate(frame, [bubbleFrames[i], bubbleFrames[i] + 12], [14, 0], {
                  extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={i}
                    style={{
                      opacity,
                      transform: `translateY(${ty}px)`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: `${C.gold}22`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 20,
                        flexShrink: 0,
                      }}
                    >
                      😩
                    </div>
                    <div
                      style={{
                        fontFamily: FONT2.korean,
                        fontSize: FS3.HEADER,
                        lineHeight: 1.35,
                        color: C.charcoal,
                        background: 'rgba(255,255,255,0.68)',
                        border: `1px solid rgba(201,168,76,0.26)`,
                        borderRadius: 18,
                        padding: '14px 18px',
                        backdropFilter: 'blur(18px)',
                        boxShadow: '0 16px 32px rgba(0,0,0,0.08)',
                      }}
                    >
                      {line}
                    </div>
                  </div>
                );
              })}
            </AbsoluteFill>

            <AbsoluteFill
              style={{
                opacity: mainFadeIn,
                pointerEvents: 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '120px 36px 100px',
                gap: 18,
              }}
            >
              <div
                style={{
                  width: '100%',
                  maxWidth: 340,
                  background: 'rgba(255,255,255,0.54)',
                  border: `1px solid rgba(201,168,76,0.24)`,
                  borderRadius: 28,
                  padding: '30px 28px',
                  backdropFilter: 'blur(22px)',
                  boxShadow: '0 24px 48px rgba(0,0,0,0.09)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 18,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT2.english,
                    fontSize: FS3.LABEL,
                    fontWeight: 700,
                    color: C.gold,
                    letterSpacing: '0.28em',
                  }}
                >
                  SOLUTION
                </div>
                <div
                  style={{
                    width: 72,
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
                    textAlign: 'center',
                    lineHeight: 1.25,
                  }}
                >
                  {hook.mainHeadline}
                </div>
                <div
                  style={{
                    fontFamily: FONT2.english,
                    fontSize: FS3.BODY,
                    color: C.gold,
                    textAlign: 'center',
                    letterSpacing: '0.05em',
                    lineHeight: 1.4,
                  }}
                >
                  {hook.subHeadline}
                </div>
              </div>
            </AbsoluteFill>
          </div>
        </AbsoluteFill>
      </PhoneFrame>
    </AbsoluteFill>
  );
}
