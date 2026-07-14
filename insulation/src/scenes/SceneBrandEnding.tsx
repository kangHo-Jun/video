// ============================================
// scenes/SceneBrandEnding.tsx — 브랜드 엔딩 씬 (씬5)
// ============================================
// 역할: 신뢰 근거(GS건설 납품 실적)를 먼저 강하게 각인시킨 뒤,
//       "대량구매는 대산" 슬로건 한 세트로 마무리하고 로고로 피날레
// 길이: 약 5초 (BRIEF.ending.duration)
// 모션 흐름:
//   1. GS건설 문구가 useSpringPop으로 크게(FS.MEDIUM) 팝인 → 홀드
//   2. fontSize를 FS.MEDIUM→FS.LABEL로 축소하며 작은 캡션 자리로 이동
//   3. 축소 시작과 동일한 startFrame으로 "대량구매는"+"대산"이 한 세트로 동시 fade-up
//      (useFadeUp은 순수 startFrame 함수이므로 같은 값을 주면 자동 동기화됨)
//   4. 로고가 Scene4 Anchor와 동일한 문법(useSpringPop + scale interpolate)으로
//      텍스트 위쪽에 마지막 피날레로 팝인
// 배경: 기존 4개 씬과 동일한 코랄/핑크 그라데이션(C.coralGradient, walletvy 톤)
// ============================================

import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FS, FONT, SHADOW } from '../design';
import { useSpringPop, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { Reveal } from '../effects';
import { BRIEF } from '../brief';

function LogoFinale({ startFrame, src }: { startFrame: number; src: string }) {
  const pop = useSpringPop(startFrame);
  const scale = interpolate(pop, [0, 1], [0.55, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(pop, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        width: 176,
        height: 176,
        borderRadius: '50%',
        overflow: 'hidden',
        boxShadow: SHADOW.float,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

const GS_POP_START = f(0);
const GS_SHRINK_START = f(0.9);
const GS_SHRINK_END = f(1.5);
const SLOGAN_START = GS_SHRINK_START;
const LOGO_START = f(2.0);

function GSHighlight({ text }: { text: string }) {
  const frame = useCurrentFrame();

  // 1. 큰 크기로 스프링 팝인 (Scene4 Anchor와 동일한 useSpringPop 문법)
  const pop = useSpringPop(GS_POP_START);
  const popScale = interpolate(pop, [0, 1], [1.15, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const popOpacity = interpolate(pop, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. 홀드 후 fontSize를 축소하며 슬로건에 자리를 내줌
  const fontSize = interpolate(frame, [GS_SHRINK_START, GS_SHRINK_END], [FS.MEDIUM, FS.LABEL], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const settledOpacity = interpolate(frame, [GS_SHRINK_START, GS_SHRINK_END], [1, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity: popOpacity * settledOpacity, transform: `scale(${popScale})` }}>
      <span
        style={{
          fontFamily: FONT,
          fontSize,
          fontWeight: 900,
          color: C.white,
          letterSpacing: '0.01em',
        }}
      >
        {text}
      </span>
    </div>
  );
}

export function SceneBrandEnding() {
  const { brand, ending } = BRIEF;

  const TOTAL = f(ending.duration);
  const audioFadeIn = useSceneFadeIn(15);
  const audioFadeOut = useSceneFadeOut(TOTAL, 15);
  const audioVolume = audioFadeIn * audioFadeOut;

  return (
    <AbsoluteFill style={{ background: C.coralGradient }}>
      <Audio src={staticFile(ending.narrationAudio)} volume={audioVolume} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 48,
        }}
      >
        <LogoFinale startFrame={LOGO_START} src={brand.logo} />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <GSHighlight text={brand.subtext} />

          {/* "대량구매는"+"대산"은 동일한 SLOGAN_START로 한 세트처럼 동시 등장 */}
          <Reveal startFrame={SLOGAN_START} offsetY={20}>
            <span
              style={{
                fontFamily: FONT,
                fontSize: FS.MEDIUM,
                fontWeight: 800,
                color: C.white,
              }}
            >
              {brand.tagline}
            </span>
          </Reveal>

          <Reveal startFrame={SLOGAN_START} offsetY={28}>
            <span
              style={{
                fontFamily: FONT,
                fontSize: FS.HERO,
                fontWeight: 900,
                color: C.white,
                letterSpacing: '-0.02em',
                textShadow: '0 6px 24px rgba(0,0,0,0.12)',
              }}
            >
              {brand.name}
            </span>
          </Reveal>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
