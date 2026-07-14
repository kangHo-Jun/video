// ============================================
// scenes/SceneSocial.tsx — 신뢰/브랜드 씬 (씬3~4)
// ============================================
// 역할: 수치, 연혁, 파트너사로 신뢰감 형성
// 기본 길이: 6~8초
// 권장 효과: countUp, gridReveal, fadeUp
// ============================================
// ✏️ 수정 포인트:
//   - LABEL: 상단 작은 레이블
//   - TITLE: 메인 타이틀
//   - STATS: 수치 데이터 (숫자 + 설명)
//   - PARTNERS: 파트너/브랜드 목록
//   - videoBg: Veo 클립 파일명 변경
// ============================================

import React from 'react';
import {
  AbsoluteFill,
  useVideoConfig,
} from 'remotion';
import { C, FS3, FONT2 } from '../design';
import { useSceneFadeIn, useSceneFadeOut, useCountUp, f } from '../hooks';
import { SceneOverlay } from '../effects';
import { BRIEF } from '../brief';
import { PhoneFrame } from '../components/PhoneFrame';


export function SceneSocial() {
  const { fps } = useVideoConfig();
  const { social } = BRIEF;
  const TOTAL = f(social.duration);

  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  // 각 stat 카운트업
  const countValues = social.stats.map((stat) =>
    useCountUp(f(0.8), f(3.0), 0, stat.value)
  );

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <AbsoluteFill style={{ background: C.deepGreen }} />
      <SceneOverlay opacity={0.58} />

      <PhoneFrame>
        <AbsoluteFill style={{ padding: 12 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              overflow: 'hidden',
              position: 'relative',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(244,247,245,0.98) 100%)',
              display: 'flex',
              flexDirection: 'column',
              padding: '88px 28px 28px',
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  fontFamily: FONT2.english,
                  fontSize: FS3.LABEL,
                  fontWeight: 700,
                  color: C.gold,
                  letterSpacing: '0.24em',
                }}
              >
                {social.label}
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
                  lineHeight: 1.2,
                }}
              >
                {social.title}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
              }}
            >
              {social.stats.map((stat, i) => (
                <div
                  key={i}
                  style={{
                    opacity: sceneOpacity,
                    background: '#FFFFFF',
                    border: `1px solid ${C.gold}26`,
                    borderRadius: 20,
                    padding: '18px 12px',
                    boxShadow: '0 14px 32px rgba(0,0,0,0.07)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 124,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT2.english,
                      fontSize: 30,
                      fontWeight: 900,
                      color: C.gold,
                      lineHeight: 1,
                    }}
                  >
                    {countValues[i]}
                    <span style={{ fontSize: FS3.BODY }}>{stat.unit}</span>
                  </div>
                  <div
                    style={{
                      fontFamily: FONT2.korean,
                      fontSize: FS3.LABEL,
                      color: C.stoneGray,
                      marginTop: 8,
                      textAlign: 'center',
                      lineHeight: 1.35,
                    }}
                  >
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 12,
              }}
            >
              {social.partners.map((partner, i) => (
                <div
                  key={i}
                  style={{
                    background: '#FFFFFF',
                    border: `1px solid ${C.gold}20`,
                    borderRadius: 20,
                    padding: '18px 14px',
                    boxShadow: '0 12px 28px rgba(0,0,0,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    minHeight: 88,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT2.korean,
                      fontSize: FS3.BODY,
                      fontWeight: 700,
                      color: C.charcoal,
                      lineHeight: 1.3,
                    }}
                  >
                    {partner.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      </PhoneFrame>
    </AbsoluteFill>
  );
}
