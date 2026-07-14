// ============================================
// effects/index.tsx — 재사용 모션 컴포넌트
// ============================================

import React from 'react';
import { useFadeUp } from '../hooks';

/** 아래→위 스프링 리빌 래퍼 (훅-in-loop 회피용, Scene3+ 공용) */
export function Reveal({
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
