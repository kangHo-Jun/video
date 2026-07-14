// scenes2/SceneSteps2.tsx — 4단계 프로세스 씬
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { C2, FS2 } from '../design2';
import { ImpactText, DrawLine } from '../effects2';
import { useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { BRIEF } from '../brief';

export function SceneSteps2() {
  const frame = useCurrentFrame();
  const { social } = BRIEF;
  const TOTAL = f(social.duration);
  const fadeIn = useSceneFadeIn(10);
  const fadeOut = useSceneFadeOut(TOTAL, 10);

  const steps = social.partners;

  return (
    <AbsoluteFill style={{
      opacity: fadeIn * fadeOut,
      background: C2.white,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingLeft: 160,
      paddingRight: 160,
      gap: 32,
    }}>

      <ImpactText text="PROCESS" startFrame={0} fontSize={FS2.LABEL} color={C2.gray} />
      <DrawLine startFrame={5} width={100} />
      <ImpactText text="4단계로 완성" startFrame={8} fontSize={FS2.LARGE} color={C2.black} />

      {/* 스텝 카드 4개 */}
      <div style={{ display: 'flex', gap: 24, marginTop: 16 }}>
        {steps.map((step, i) => {
          const startF = f(0.8) + i * 12;
          const opacity = interpolate(frame, [startF, startF + 12], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          const ty = interpolate(frame, [startF, startF + 12], [30, 0], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          return (
            <div key={i} style={{
              opacity,
              transform: `translateY(${ty}px)`,
              flex: 1,
              background: C2.cream,
              border: `2px solid ${C2.gold}`,
              borderRadius: 16,
              padding: '28px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}>
              <div style={{ fontSize: 40 }}>{step.icon}</div>
              <div style={{
                fontFamily: 'Arial Black, sans-serif',
                fontSize: FS2.LABEL,
                fontWeight: 900,
                color: C2.gold,
              }}>
                {step.label}
              </div>
              <div style={{
                fontFamily: 'Arial, sans-serif',
                fontSize: FS2.BODY,
                color: C2.black,
                textAlign: 'center',
              }}>
                {step.sub}
              </div>
            </div>
          );
        })}
      </div>

    </AbsoluteFill>
  );
}
