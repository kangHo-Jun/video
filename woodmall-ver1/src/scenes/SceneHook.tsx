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
  useVideoConfig,
  Sequence,
} from 'remotion';
import { C, FS } from '../design';
import { useFadeUp, useFadeIn, useSceneFadeOut, f } from '../hooks';
import { SceneOverlay, LeftAccentLine, GoldLabel, GoldLine } from '../effects';
import { BRIEF } from '../brief';


export function SceneHook() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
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
      {/* 배경 영상 제거 후 단색 배경 추가 */}
      <AbsoluteFill style={{ background: C.deepGreen }} />
      <SceneOverlay />
      <LeftAccentLine />

      {/* 말풍선 블록 */}
      <AbsoluteFill
        style={{
          opacity: hookFadeOut,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingLeft: 160,
          gap: 20,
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
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: `${C.gold}22`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                😩
              </div>
              <div
                style={{
                  fontFamily: 'Arial, sans-serif',
                  fontSize: FS.BODY,
                  color: C.white,
                  background: `${C.deepGreen}BB`,
                  border: `1px solid ${C.gold}55`,
                  borderRadius: 10,
                  padding: '10px 20px',
                }}
              >
                {line}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* 메인 헤드라인 */}
      <AbsoluteFill
        style={{
          opacity: mainFadeIn,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <GoldLabel>SOLUTION</GoldLabel>
        <GoldLine style={{ width: 80 }} />
        <div
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.LARGE,
            fontWeight: 900,
            color: C.white,
            textAlign: 'center',
            textShadow: `0 4px 24px rgba(0,0,0,0.4)`,
          }}
        >
          {hook.mainHeadline}
        </div>
        <div
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: FS.MEDIUM,
            color: C.gold,
            textAlign: 'center',
            letterSpacing: '0.05em',
          }}
        >
          {hook.subHeadline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
