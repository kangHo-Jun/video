// ============================================
// scenes/SceneCTA.tsx — 적재적소 CTA 씬 (씬4)
// ============================================
// 역할: "위치가 정답을 정한다" — 상황 카드가 알맞은 재료로 매치
// 길이: 약 5초 (BRIEF.cta.duration)
// 모션: 가속 직선 이동(Add 토큰 변형) + 도착 팝(useSpringPop) — 후보 C
// ============================================

import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FS, FONT, RADIUS, SHADOW } from '../design';
import { useSpringPop, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { Reveal } from '../effects';
import { BRIEF } from '../brief';

function Anchor({
  label,
  side,
  popStart,
}: {
  label: string;
  side: 'left' | 'right';
  popStart: number;
}) {
  const pop = useSpringPop(popStart);
  const scale = interpolate(pop, [0, 1], [1, 1.14], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        [side]: 70,
        transform: `translateY(-50%) scale(${scale})`,
        width: 210,
        height: 210,
        borderRadius: RADIUS.card,
        background: side === 'left' ? C.white : C.coralGradient,
        boxShadow: SHADOW.float,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontSize: FS.LABEL,
          fontWeight: 900,
          color: side === 'left' ? C.charcoal : C.white,
        }}
      >
        {label}
      </span>
    </div>
  );
}

function TravelBadge({
  text,
  startFrame,
  arriveFrame,
  direction,
}: {
  text: string;
  startFrame: number;
  arriveFrame: number;
  direction: 'left' | 'right';
}) {
  const frame = useCurrentFrame();

  const p = interpolate(frame, [startFrame, arriveFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dx = direction === 'right' ? 300 : -300;
  const translateX = interpolate(p, [0, 1], [0, dx]);

  const fadeIn = interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [arriveFrame - 10, arriveFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: `translate(calc(-50% + ${translateX}px), -50%)`,
        opacity,
        background: C.white,
        borderRadius: 40,
        padding: '14px 26px',
        boxShadow: SHADOW.float,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontFamily: FONT, fontSize: FS.SUB, fontWeight: 700, color: C.charcoal }}>
        {text}
      </span>
    </div>
  );
}

function Checkmark({ side, startFrame }: { side: 'left' | 'right'; startFrame: number }) {
  return (
    <div style={{ position: 'absolute', top: '50%', [side]: 140, transform: 'translateY(-168px)' }}>
      <Reveal startFrame={startFrame} offsetY={10}>
        <span style={{ fontFamily: FONT, fontSize: FS.LARGE, color: '#3FBF6F' }}>✓</span>
      </Reveal>
    </div>
  );
}

export function SceneCTA() {
  const TOTAL = f(BRIEF.cta.duration);
  const audioFadeIn = useSceneFadeIn(15);
  const audioFadeOut = useSceneFadeOut(TOTAL, 15);
  const audioVolume = audioFadeIn * audioFadeOut;

  return (
    <AbsoluteFill style={{ background: C.pinkBg }}>
      <Audio src={staticFile(BRIEF.cta.narrationAudio)} volume={audioVolume} />

      <AbsoluteFill
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          paddingTop: 140,
          pointerEvents: 'none',
        }}
      >
        <Reveal startFrame={f(0)}>
          <span style={{ fontFamily: FONT, fontSize: FS.MEDIUM, fontWeight: 900, color: C.charcoal }}>
            정답은 하나가 아니다
          </span>
        </Reveal>
      </AbsoluteFill>

      <Anchor label="비드법" side="left" popStart={f(2.2)} />
      <Anchor label="압출법" side="right" popStart={f(1.2)} />

      <TravelBadge text="습한 곳" startFrame={f(0.4)} arriveFrame={f(1.2)} direction="right" />
      <TravelBadge text="건조한 곳" startFrame={f(1.4)} arriveFrame={f(2.2)} direction="left" />

      <Checkmark side="right" startFrame={f(1.2)} />
      <Checkmark side="left" startFrame={f(2.2)} />

      <AbsoluteFill
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 60,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <Reveal startFrame={f(1.2)} offsetY={12}>
            <span style={{ fontFamily: FONT, fontSize: FS.SUB, fontWeight: 700, color: C.metaGray }}>
              습한 곳 → 압출법
            </span>
          </Reveal>
          <Reveal startFrame={f(2.2)} offsetY={12}>
            <span style={{ fontFamily: FONT, fontSize: FS.SUB, fontWeight: 700, color: C.metaGray }}>
              건조한 곳 → 비드법
            </span>
          </Reveal>
          <Reveal startFrame={f(3.2)} offsetY={20}>
            <span style={{ fontFamily: FONT, fontSize: FS.LARGE, fontWeight: 900, color: C.charcoal }}>
              위치가 정답을 정한다
            </span>
          </Reveal>
          <Reveal startFrame={f(2.8)} offsetY={10}>
            <span style={{ fontFamily: FONT, fontSize: FS.LABEL, fontWeight: 600, color: C.metaGray }}>
              daesan.ai
            </span>
          </Reveal>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
