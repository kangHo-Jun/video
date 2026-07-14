import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import React from 'react';

// ============================================
// hooks.ts — 공통 애니메이션 훅 모음
// ============================================
// 사용법:
//   import { useFadeUp, useFadeIn } from '../hooks';
//   const style = useFadeUp(10);  // 10프레임 뒤에 등장
// ============================================

// 헬퍼: 초 → 프레임 변환 (30fps 기준)
export const f = (sec: number) => Math.round(sec * 30);

// ─── 1. 아래에서 위로 페이드인 ─────────────────────────────
export function useFadeUp(startFrame: number, offsetY = 36): React.CSSProperties {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });
  return {
    opacity: interpolate(p, [0, 1], [0, 1]),
    transform: `translateY(${interpolate(p, [0, 1], [offsetY, 0])}px)`,
  };
}

// ─── 2. 단순 투명→불투명 ──────────────────────────────────
export function useFadeIn(startFrame: number, duration = 20): React.CSSProperties {
  const frame = useCurrentFrame();
  return {
    opacity: interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  };
}

// ─── 3. 씬 시작 페이드인 (0번 프레임 기준) ──────────────
export function useSceneFadeIn(duration = 15): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

// ─── 4. 씬 끝 페이드아웃 ─────────────────────────────────
export function useSceneFadeOut(totalFrames: number, length = 12): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [totalFrames - length, totalFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

// ─── 5. 스프링 팝업 (카드, 아이콘 등장) ──────────────────
export function useSpringPop(startFrame: number): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.6 },
  });
}

// ─── 6. 카운트업 숫자 ────────────────────────────────────
export function useCountUp(
  startFrame: number,
  endFrame: number,
  from: number,
  to: number
): number {
  const frame = useCurrentFrame();
  return Math.floor(
    interpolate(frame, [startFrame, endFrame], [from, to], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
}
