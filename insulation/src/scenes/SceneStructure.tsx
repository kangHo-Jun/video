// ============================================
// scenes/SceneStructure.tsx — 구조 대비 씬 (씬2)
// ============================================
// 역할: 비드법(알갱이 뭉침) vs 압출법(압축 성형) 구조 차이 시각화
// 길이: 약 7초 (BRIEF.structure.duration)
// 모션: 컨테이너 3D 무드(perspective+rotate 고정값) + 내부 알갱이/기포 Staggered Reveal
//       (design_walletvy.md 2.3 / 3.2-B, 후보 C 절충안)
// ============================================

import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { C, FS, FONT, RADIUS, SHADOW } from '../design';
import { useFadeUp, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { BRIEF } from '../brief';

function RevealUnit({
  startFrame,
  offsetY = 20,
  children,
}: {
  startFrame: number;
  offsetY?: number;
  children: React.ReactNode;
}) {
  return <div style={useFadeUp(startFrame, offsetY)}>{children}</div>;
}

function Bead() {
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: '50%',
        background: C.grayBg,
        border: `2px solid ${C.metaGray}55`,
      }}
    />
  );
}

function FoamBar() {
  return (
    <div
      style={{
        width: '100%',
        height: 22,
        background: 'rgba(255,255,255,0.28)',
        borderTop: '1px solid rgba(255,255,255,0.4)',
      }}
    />
  );
}

function StructureCard({
  title,
  sub,
  titleStart,
  subStart,
  background,
  tilt,
  textColor,
  children,
}: {
  title: string;
  sub: string;
  titleStart: number;
  subStart: number;
  background: string;
  tilt: string;
  textColor: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        flex: 1,
        maxWidth: 420,
        height: 560,
        borderRadius: RADIUS.card,
        background,
        boxShadow: SHADOW.float,
        transform: `perspective(1000px) ${tilt}`,
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <RevealUnit startFrame={titleStart}>
        <span style={{ fontFamily: FONT, fontSize: FS.BODY, fontWeight: 900, color: textColor }}>
          {title}
        </span>
      </RevealUnit>
      <RevealUnit startFrame={subStart} offsetY={14}>
        <span style={{ fontFamily: FONT, fontSize: FS.LABEL, fontWeight: 600, color: textColor, opacity: 0.8 }}>
          {sub}
        </span>
      </RevealUnit>
      <div style={{ flex: 1, marginTop: 8 }}>{children}</div>
    </div>
  );
}

export function SceneStructure() {
  // 좌우 모두 초반에 빠르게 완성 — 카드가 오래 비어 보이지 않도록,
  // 라벨(titleStart/subStart)만 내레이션 타이밍(0s / 3.0s)을 따라간다
  const BEAD_START = f(0.5);
  const BEAD_INTERVAL = f(0.08);
  const BAR_START = f(0.7);
  const BAR_INTERVAL = f(0.07);

  const TOTAL = f(BRIEF.structure.duration);
  const audioFadeIn = useSceneFadeIn(15);
  const audioFadeOut = useSceneFadeOut(TOTAL, 15);
  const audioVolume = audioFadeIn * audioFadeOut;

  return (
    <AbsoluteFill style={{ background: C.grayBg }}>
      <Audio src={staticFile(BRIEF.structure.narrationAudio)} volume={audioVolume} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 90px',
          gap: 24,
        }}
      >
        <StructureCard
          title="비드법"
          sub="구슬 뭉침"
          titleStart={f(0)}
          subStart={f(0.6)}
          background={C.white}
          tilt="rotateY(8deg) rotateZ(3deg)"
          textColor={C.charcoal}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 14,
            }}
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <RevealUnit key={i} startFrame={BEAD_START + i * BEAD_INTERVAL} offsetY={12}>
                <Bead />
              </RevealUnit>
            ))}
          </div>
        </StructureCard>

        <StructureCard
          title="압출법"
          sub="압축 성형"
          titleStart={f(3.0)}
          subStart={f(3.6)}
          background={C.coralGradient}
          tilt="rotateY(-8deg) rotateZ(-3deg)"
          textColor={C.white}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {Array.from({ length: 9 }).map((_, i) => (
              <RevealUnit key={i} startFrame={BAR_START + i * BAR_INTERVAL} offsetY={10}>
                <FoamBar />
              </RevealUnit>
            ))}
          </div>
        </StructureCard>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 120,
          pointerEvents: 'none',
        }}
      >
        <RevealUnit startFrame={f(5.2)} offsetY={26}>
          <span
            style={{
              fontFamily: FONT,
              fontSize: FS.MEDIUM,
              fontWeight: 900,
              color: C.charcoal,
              textShadow: '0 2px 12px rgba(255,255,255,0.6)',
            }}
          >
            같은 재료, 다른 구조
          </span>
        </RevealUnit>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
