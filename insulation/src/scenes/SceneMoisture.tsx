// ============================================
// scenes/SceneMoisture.tsx — 습기 테스트 씬 (씬3)
// ============================================
// 역할: 구조 차이가 만드는 성능 차이 — 스며듦(비드법) vs 차단(압출법)
// 길이: 약 6초 (BRIEF.moisture.duration)
// 모션: 광원 스캔 + 물방울 흡수/Toss 탈출 + 카운트업 숫자 (후보 C, design_walletvy.md 3.2)
// ============================================

import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, FS, FONT, RADIUS, SHADOW } from '../design';
import { useCountUp, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { Reveal } from '../effects';
import { BRIEF } from '../brief';

function Beam({ startFrame, endFrame }: { startFrame: number; endFrame: number }) {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [startFrame, endFrame], [-100, 1400], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 8, endFrame - 8, endFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: y,
        height: 140,
        opacity,
        background:
          'linear-gradient(180deg, transparent, rgba(255,255,255,0.55), rgba(255,255,255,0.15), transparent)',
        pointerEvents: 'none',
      }}
    />
  );
}

function Droplet({
  side,
  appearFrame,
  reactFrame,
  reactEndFrame,
}: {
  side: 'absorb' | 'reject';
  appearFrame: number;
  reactFrame: number;
  reactEndFrame: number;
}) {
  const frame = useCurrentFrame();

  const appearOpacity = interpolate(frame, [appearFrame, appearFrame + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isAbsorb = side === 'absorb';
  const reactP = interpolate(frame, [reactFrame, reactEndFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = frame < reactFrame ? appearOpacity : interpolate(reactP, [0, 1], [1, 0]);
  const scale = frame < reactFrame ? 1 : interpolate(reactP, [0, 1], [1, isAbsorb ? 0 : 0.7]);
  const translateY = frame < reactFrame ? 0 : interpolate(reactP, [0, 1], [0, isAbsorb ? 46 : -160]);
  const translateX = frame < reactFrame ? 0 : interpolate(reactP, [0, 1], [0, isAbsorb ? 0 : 90]);
  const rotate = frame < reactFrame ? 0 : interpolate(reactP, [0, 1], [0, isAbsorb ? 0 : 50]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 28,
        left: '50%',
        width: 72,
        height: 72,
        marginLeft: -36,
        borderRadius: '50% 50% 50% 0',
        background: 'rgba(110,170,255,0.85)',
        opacity,
        transform: `translate(${translateX}px, ${translateY}px) rotate(${45 + rotate}deg) scale(${scale})`,
      }}
    />
  );
}

export function SceneMoisture() {
  const absorbPct = useCountUp(f(1.6), f(2.2), 0, 68);

  const TOTAL = f(BRIEF.moisture.duration);
  const audioFadeIn = useSceneFadeIn(15);
  const audioFadeOut = useSceneFadeOut(TOTAL, 15);
  const audioVolume = audioFadeIn * audioFadeOut;

  return (
    <AbsoluteFill style={{ background: C.grayBg }}>
      <Audio src={staticFile(BRIEF.moisture.narrationAudio)} volume={audioVolume} />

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
            물을 만나면?
          </span>
        </Reveal>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 60px',
          gap: 24,
        }}
      >
        {/* 좌: 비드법 카드 — 스며듦 */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            maxWidth: 420,
            height: 480,
            borderRadius: RADIUS.card,
            background: C.white,
            boxShadow: SHADOW.float,
            overflow: 'hidden',
          }}
        >
          <Beam startFrame={f(0.2)} endFrame={f(0.9)} />
          <Droplet side="absorb" appearFrame={f(0.5)} reactFrame={f(0.9)} reactEndFrame={f(1.6)} />
          <div style={{ position: 'absolute', top: 20, left: 24 }}>
            <span style={{ fontFamily: FONT, fontSize: FS.BODY, fontWeight: 900, color: C.charcoal }}>
              비드법
            </span>
          </div>
          <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Reveal startFrame={f(1.6)}>
              <span style={{ fontFamily: FONT, fontSize: FS.LARGE, fontWeight: 900, color: C.charcoal }}>
                스며듦
              </span>
            </Reveal>
          </AbsoluteFill>
          <div style={{ position: 'absolute', bottom: 24, left: 0, right: 0, textAlign: 'center' }}>
            <Reveal startFrame={f(1.6)} offsetY={12}>
              <span style={{ fontFamily: FONT, fontSize: FS.SUB, fontWeight: 700, color: C.metaGray }}>
                {absorbPct}% 흡수
              </span>
            </Reveal>
          </div>
        </div>

        {/* 우: 압출법 카드 — 차단 */}
        <div
          style={{
            position: 'relative',
            flex: 1,
            maxWidth: 420,
            height: 480,
            borderRadius: RADIUS.card,
            background: C.coralGradient,
            boxShadow: SHADOW.float,
            overflow: 'hidden',
          }}
        >
          <Beam startFrame={f(0.2)} endFrame={f(0.9)} />
          <Droplet side="reject" appearFrame={f(0.5)} reactFrame={f(1.8)} reactEndFrame={f(2.6)} />
          <div style={{ position: 'absolute', top: 20, left: 24 }}>
            <span style={{ fontFamily: FONT, fontSize: FS.BODY, fontWeight: 900, color: C.white }}>
              압출법
            </span>
          </div>
          <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Reveal startFrame={f(3.0)}>
              <span style={{ fontFamily: FONT, fontSize: FS.LARGE, fontWeight: 900, color: C.white }}>
                차단
              </span>
            </Reveal>
          </AbsoluteFill>
          <div style={{ position: 'absolute', bottom: 24, left: 0, right: 0, textAlign: 'center' }}>
            <Reveal startFrame={f(3.0)} offsetY={12}>
              <span style={{ fontFamily: FONT, fontSize: FS.SUB, fontWeight: 700, color: `${C.white}CC` }}>
                0% 흡수
              </span>
            </Reveal>
          </div>
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 100,
          pointerEvents: 'none',
        }}
      >
        <Reveal startFrame={f(4.2)} offsetY={26}>
          <span
            style={{
              fontFamily: FONT,
              fontSize: FS.MEDIUM,
              fontWeight: 900,
              color: C.charcoal,
              textShadow: '0 2px 12px rgba(255,255,255,0.6)',
            }}
          >
            틈 있음 vs 경로 없음
          </span>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
