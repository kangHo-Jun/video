// scenes2/SceneProgram2.tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { C2, FS2 } from '../design2';
import { ImpactText, DrawLine } from '../effects2';
import { useSceneFadeIn, useSceneFadeOut, f } from '../hooks';

export function SceneProgram2() {
  const frame = useCurrentFrame();
  const TOTAL = f(8.0);
  const fadeIn = useSceneFadeIn(10);
  const fadeOut = useSceneFadeOut(TOTAL, 10);

  // 1단계: 입력 타이핑
  const input1 = '원판: 1820×910'.slice(0, Math.floor(
    interpolate(frame, [f(0.2), f(0.8)], [0, 14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  ));
  const input2 = '부품: 600×400'.slice(0, Math.floor(
    interpolate(frame, [f(0.9), f(1.5)], [0, 13], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  ));
  const input3 = '수량: 5개'.slice(0, Math.floor(
    interpolate(frame, [f(1.6), f(2.0)], [0, 8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  ));

  // 입력창 페이드아웃 (2~2.5초)
  const inputOpacity = interpolate(frame, [f(2.0), f(2.5)], [1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // 2단계: 진행바 (2.5~4초)
  const progressOpacity = interpolate(frame, [f(2.5), f(2.8), f(3.8), f(4.2)], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const progressWidth = interpolate(frame, [f(2.8), f(3.8)], [0, 100], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  // 3단계: 도면 (4.5~8초)
  const diagramOpacity = interpolate(frame, [f(4.2), f(4.8)], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const pieces = [
    { x: 10, y: 10, w: 175, h: 120, label: '600×400' },
    { x: 195, y: 10, w: 175, h: 120, label: '600×400' },
    { x: 380, y: 10, w: 175, h: 120, label: '600×400' },
    { x: 10, y: 140, w: 175, h: 120, label: '600×400' },
    { x: 195, y: 140, w: 175, h: 120, label: '600×400' },
  ];

  return (
    <AbsoluteFill style={{
      opacity: fadeIn * fadeOut,
      background: C2.white,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 32,
    }}>

      <ImpactText text="AI CUTTING SYSTEM" startFrame={0} fontSize={FS2.LABEL} color={C2.gray} />
      <DrawLine startFrame={5} width={120} />

      {/* 1단계: 입력창 */}
      <div style={{
        opacity: inputOpacity,
        width: 600,
        display: frame < f(2.5) ? 'flex' : 'none',
      }}>
        <div style={{
          background: C2.cream,
          border: `2px solid ${C2.lineGray}`,
          borderRadius: 12,
          padding: '24px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}>
          <div style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: FS2.BODY,
            color: C2.gray,
            marginBottom: 8,
          }}>재단 정보 입력</div>
          {[input1, input2, input3].map((text, i) => (
            <div key={i} style={{
              fontFamily: 'Courier New, monospace',
              fontSize: FS2.SMALL,
              color: C2.black,
              borderBottom: `1px solid ${C2.lineGray}`,
              paddingBottom: 8,
              minHeight: 44,
            }}>
              {text}
              <span style={{ opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0 }}>▌</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2단계: 진행바만 */}
      <div style={{
        opacity: progressOpacity,
        width: 600,
        display: frame >= f(2.5) && frame < f(4.2) ? 'block' : 'none',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          fontFamily: 'Arial, sans-serif',
          fontSize: FS2.BODY,
          color: C2.gray,
          marginBottom: 8,
        }}>
          {Math.floor(progressWidth)}%
        </div>
        <div style={{
          width: '100%', height: 16,
          background: C2.lineGray,
          borderRadius: 8, overflow: 'hidden',
        }}>
          <div style={{
            width: `${progressWidth}%`,
            height: '100%',
            background: C2.gold,
            borderRadius: 8,
          }} />
        </div>
      </div>

      {/* 3단계: 도면 */}
      <div style={{
        opacity: diagramOpacity,
        display: frame >= f(4.2) ? 'flex' : 'none',
      }}>
        <svg width="580" height="280" style={{
          border: `2px solid ${C2.gold}`,
          borderRadius: 8,
          background: C2.cream,
        }}>
          {pieces.map((p, i) => {
            const op = interpolate(
              frame,
              [f(4.8) + i * 8, f(4.8) + i * 8 + 12],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return (
              <g key={i} opacity={op}>
                <rect
                  x={p.x} y={p.y} width={p.w} height={p.h}
                  fill={C2.green} fillOpacity={0.2}
                  stroke={C2.green} strokeWidth={2} rx={4}
                />
                <text
                  x={p.x + p.w / 2} y={p.y + p.h / 2}
                  textAnchor="middle" dominantBaseline="middle"
                  fontSize={13} fill={C2.black}
                  fontFamily="Arial, sans-serif"
                >{p.label}</text>
              </g>
            );
          })}
        </svg>
      </div>

    </AbsoluteFill>
  );
}
