// scenes2/SceneHook2.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ImpactText, DrawLine } from '../components';
import { useSceneFadeIn, useSceneFadeOut, f } from '../animations/hooks';
import { useTheme } from '../themes/ThemeContext';

export function SceneHook2() {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const TOTAL = f(6.0);
  const fadeIn = useSceneFadeIn(10);
  const fadeOut = useSceneFadeOut(TOTAL, 10);

  return (
    <AbsoluteFill style={{
      opacity: fadeIn * fadeOut,
      background: theme.colors.bg,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      gap: 16,
    }}>

      {/* 1번째 단어 */}
      <ImpactText
        text="합판 한 장"
        startFrame={f(1.0)}
        fontSize={140}
        color={theme.colors.text}
      />

      {/* 2번째 단어 — 골드 강조 */}
      <ImpactText
        text="차이가"
        startFrame={f(2.0)}
        fontSize={140}
        color={theme.colors.point}
      />

      {/* 3번째 단어 */}
      <ImpactText
        text="공사비를 바꿉니다"
        startFrame={f(3.0)}
        fontSize={140}
        color={theme.colors.text}
      />

      {/* 골드 언더라인 */}
      <div style={{ marginTop: 8 }}>
        <DrawLine startFrame={f(4.0)} width={600} color={theme.colors.point} />
      </div>

    </AbsoluteFill>
  );
}
