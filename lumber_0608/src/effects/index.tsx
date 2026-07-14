// ============================================
// effects/index.tsx — 재사용 효과 컴포넌트 라이브러리
// ============================================
// 사용법:
//   import { GoldLine, GoldLabel, SweepLight, SceneOverlay } from '../effects';
// ============================================

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing, Img, staticFile } from 'remotion';
import { C, FS, FSV } from '../design';

// ─── 공통 UI 컴포넌트 ───────────────────────────────────────

/** 골드 라벨 텍스트 */
export function GoldLabel({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        fontSize: FS.LABEL,
        fontWeight: 700,
        color: C.gold,
        letterSpacing: '0.3em',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** 골드 수평선 */
export function GoldLine({ style }: { style?: React.CSSProperties }) {
  return (
    <div
      style={{
        width: 60,
        height: 2,
        borderRadius: 2,
        background: C.gold,
        ...style,
      }}
    />
  );
}

/** 씬 전체 어두운 오버레이 (영상 위에 올릴 때) */
export function SceneOverlay({ opacity = 0.35 }: { opacity?: number }) {
  return <AbsoluteFill style={{ background: `rgba(0,0,0,${opacity})` }} />;
}

/** 왼쪽 세로 골드 장식선 */
export function LeftAccentLine() {
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        top: '10%',
        width: 2,
        height: '80%',
        background: `linear-gradient(180deg, transparent, ${C.gold}, transparent)`,
      }}
    />
  );
}

// ─── sweepLight — 대각선 빛 스윕 효과 ────────────────────
// 사용 씬: 엔딩, 프리미엄 강조
export function SweepLight({
  startSec = 0,
  endSec = 1.2,
}: {
  startSec?: number;
  endSec?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(
    frame,
    [Math.round(startSec * fps), Math.round(endSec * fps)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) }
  );
  const sweepX = interpolate(progress, [0, 1], [-800, 1400]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          transform: `translateX(${sweepX}px) rotate(-35deg)`,
          transformOrigin: 'center center',
        }}
      >
        {/* 넓은 빛 */}
        <div
          style={{
            position: 'absolute',
            left: '30%',
            top: '-50%',
            width: 300,
            height: '200%',
            background: `linear-gradient(90deg, transparent, rgba(201,168,76,0.06), rgba(201,168,76,0.12), rgba(255,255,255,0.08), rgba(201,168,76,0.06), transparent)`,
          }}
        />
        {/* 날카로운 핵심 선 */}
        <div
          style={{
            position: 'absolute',
            left: '45%',
            top: '-50%',
            width: 3,
            height: '200%',
            background: `linear-gradient(180deg, transparent, rgba(201,168,76,0.6), rgba(255,255,255,0.4), rgba(201,168,76,0.6), transparent)`,
          }}
        />
        {/* 보조 선 */}
        <div
          style={{
            position: 'absolute',
            left: '52%',
            top: '-50%',
            width: 1,
            height: '200%',
            background: `linear-gradient(180deg, transparent, rgba(255,255,255,0.2), transparent)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
}

// ─── bubblePop — 이모지/텍스트 말풍선 팝업 ──────────────
// 사용 씬: 후킹, 공감 유발
export function BubblePop({
  items,
  startFrames,
}: {
  items: string[];           // 말풍선 안 텍스트
  startFrames: number[];     // 각 말풍선 등장 프레임
}) {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {items.map((text, i) => {
        const opacity = interpolate(frame, [startFrames[i], startFrames[i] + 12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateY = interpolate(frame, [startFrames[i], startFrames[i] + 12], [14, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
              background: `${C.gold}22`,
              border: `1.5px solid ${C.gold}66`,
              borderRadius: 12,
              padding: '12px 24px',
              fontFamily: 'Arial, sans-serif',
              fontSize: FS.BODY,
              color: C.white,
              display: 'inline-block',
            }}
          >
            {text}
          </div>
        );
      })}
    </div>
  );
}

// ─── CardStack — 카드 순차 적재 ──────────────────────────
// 사용 씬: 자재/상품 목록 나열
export function CardStack({
  cards,
  baseStartFrame = 0,
  intervalFrames = 8,
}: {
  cards: { icon: string; title: string; sub: string }[];
  baseStartFrame?: number;
  intervalFrames?: number;
}) {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {cards.map((card, i) => {
        const startF = baseStartFrame + i * intervalFrames;
        const opacity = interpolate(frame, [startF, startF + 12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateX = interpolate(frame, [startF, startF + 12], [-40, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `translateX(${translateX}px)`,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              background: `${C.deepGreen}CC`,
              border: `1px solid ${C.gold}44`,
              borderRadius: 12,
              padding: '16px 24px',
            }}
          >
            <div style={{ fontSize: 32 }}>{card.icon}</div>
            <div>
              <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.BODY, fontWeight: 700, color: C.white }}>
                {card.title}
              </div>
              <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.SUB, color: C.stoneGray }}>
                {card.sub}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── GridReveal — 그리드 순차 등장 ───────────────────────
// 사용 씬: 브랜드/파트너 목록
export function GridReveal({
  items,
  columns = 3,
  baseStartFrame = 0,
  intervalFrames = 6,
}: {
  items: { label: string; icon?: string; image?: string }[];
  columns?: number;
  baseStartFrame?: number;
  intervalFrames?: number;
}) {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: 16,
      }}
    >
      {items.map((item, i) => {
        const startF = baseStartFrame + i * intervalFrames;
        const opacity = interpolate(frame, [startF, startF + 15], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const scale = interpolate(frame, [startF, startF + 15], [0.85, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `scale(${scale})`,
              background: C.cream,
              border: `1px solid ${C.gold}44`,
              borderRadius: 10,
              padding: '20px 16px',
              textAlign: 'center',
            }}
          >
            {item.image && (
              <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
                <Img
                  src={staticFile(item.image)}
                  style={{
                    height: 50,
                    width: 'auto',
                    objectFit: 'contain',
                    filter: `grayscale(20%)`,
                  }}
                />
              </div>
            )}
            {item.icon && !item.image && (
              <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
            )}
            <div style={{ fontFamily: 'Arial, sans-serif', fontSize: FS.LABEL, fontWeight: 700, color: C.deepGreen }}>
              {item.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── TypewriterText — 터미널 타이핑 효과 ─────────────────
// 사용 씬: AI, 기술 씬
export function TypewriterText({
  lines,
  startFrame = 0,
  framesPerChar = 2,
}: {
  lines: string[];
  startFrame?: number;
  framesPerChar?: number;
}) {
  const frame = useCurrentFrame();
  const totalCharsBeforeLine = lines.reduce((acc, line, i) => {
    acc[i] = i === 0 ? 0 : acc[i - 1] + lines[i - 1].length + 1;
    return acc;
  }, [] as number[]);

  return (
    <div style={{ fontFamily: 'monospace', fontSize: FS.BODY, color: '#4ADE80' }}>
      {lines.map((line, li) => {
        const charsAvailable = Math.floor((frame - startFrame) / framesPerChar) - totalCharsBeforeLine[li];
        const visible = Math.max(0, Math.min(line.length, charsAvailable));
        return (
          <div key={li} style={{ marginBottom: 8 }}>
            <span style={{ color: C.gold }}>{'> '}</span>
            {line.slice(0, visible)}
            {visible < line.length && charsAvailable >= 0 && (
              <span style={{ opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0 }}>▌</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── BackgroundDrift — 배경 미세 모션 (그라디언트 드리프트 + 느린 확대) ──
// 사용 씬: 전 씬 공통 배경 (정적인 단색 배경 대체)
export function BackgroundDrift({
  totalFrames,
  base = C.deepGreen,
}: {
  totalFrames: number;
  base?: string;
}) {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, totalFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blobX = interpolate(progress, [0, 1], [28, 62]);
  const blobY = interpolate(progress, [0, 1], [22, 48]);
  const blob2X = interpolate(progress, [0, 1], [78, 45]);
  const blob2Y = interpolate(progress, [0, 1], [70, 40]);
  const scale = interpolate(progress, [0, 1], [1, 1.08]);

  return (
    <AbsoluteFill style={{ background: base, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: '-10%',
          transform: `scale(${scale})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: `${blobX}%`,
            top: `${blobY}%`,
            width: 900,
            height: 900,
            marginLeft: -450,
            marginTop: -450,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.gold}12 0%, transparent 65%)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: `${blob2X}%`,
            top: `${blob2Y}%`,
            width: 700,
            height: 700,
            marginLeft: -350,
            marginTop: -350,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.mossGreen}18 0%, transparent 70%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
}

// ─── ProgressBar — 값 비교 막대 그래프 ───────────────────────
// 사용 씬: 등급/수치 비교
export function ProgressBar({
  label,
  value,
  maxValue,
  unit = '',
  highlight = false,
  startFrame = 0,
}: {
  label: string;
  value: number;
  maxValue: number;
  unit?: string;
  highlight?: boolean;
  startFrame?: number;
}) {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (value / maxValue) * 100);
  const width = interpolate(frame, [startFrame, startFrame + 20], [0, pct], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ opacity, width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 8,
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <span style={{ fontSize: FSV.SUB, fontWeight: 700, color: C.white }}>{label}</span>
        <span style={{ fontSize: FSV.SUB, fontWeight: 900, color: highlight ? C.gold : C.stoneGray }}>
          {value}
          {unit}
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: 16,
          borderRadius: 8,
          background: `${C.forestGreen}66`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${width}%`,
            height: '100%',
            borderRadius: 8,
            background: highlight
              ? `linear-gradient(90deg, ${C.gold}, ${C.goldLight})`
              : `linear-gradient(90deg, ${C.sageGreen}, ${C.mossGreen})`,
          }}
        />
      </div>
    </div>
  );
}

// ─── SvgTimeline — 시간 경과 타임라인 (선 드로잉 + 점 등장) ──
// 사용 씬: 함수율/경과 시간 시각화
export function SvgTimeline({
  points,
  startFrame = 0,
}: {
  points: { pct: number; time: string; desc: string }[];
  startFrame?: number;
}) {
  const frame = useCurrentFrame();
  const lineWidth = 900;

  const drawProgress = interpolate(frame, [startFrame, startFrame + 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div style={{ width: '100%' }}>
      <svg viewBox={`0 0 ${lineWidth} 60`} style={{ width: '100%', height: 60, overflow: 'visible' }}>
        <line x1={0} y1={30} x2={lineWidth} y2={30} stroke={`${C.gold}33`} strokeWidth={4} />
        <line
          x1={0}
          y1={30}
          x2={lineWidth}
          y2={30}
          stroke={C.gold}
          strokeWidth={4}
          strokeDasharray={lineWidth}
          strokeDashoffset={lineWidth * (1 - drawProgress)}
        />
        {points.map((p, i) => {
          const cx = (p.pct / 100) * lineWidth;
          const dotVisible = drawProgress >= p.pct / 100 - 0.02;
          return (
            <circle key={i} cx={cx} cy={30} r={dotVisible ? 11 : 0} fill={i === points.length - 1 ? C.gold : C.white} />
          );
        })}
      </svg>
      <div style={{ display: 'flex', width: '100%', marginTop: 10 }}>
        {points.map((p, i) => {
          const dotFrame = startFrame + (p.pct / 100) * 40;
          const opacity = interpolate(frame, [dotFrame, dotFrame + 10], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={i}
              style={{
                opacity,
                flex: 1,
                textAlign: i === 0 ? 'left' : i === points.length - 1 ? 'right' : 'center',
                fontFamily: 'Arial, sans-serif',
              }}
            >
              <div style={{ fontSize: FSV.SUB, fontWeight: 900, color: C.gold }}>{p.time}</div>
              <div style={{ fontSize: FSV.LABEL, color: C.stoneGray, marginTop: 2 }}>{p.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── CheckmarkItem — 체크마크 드로잉 애니메이션 리스트 항목 ──
// 사용 씬: 체크리스트
export function CheckmarkItem({
  icon,
  text,
  startFrame,
}: {
  icon: string;
  text: string;
  startFrame: number;
}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startFrame, startFrame + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tx = interpolate(frame, [startFrame, startFrame + 12], [-30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const checkDraw = interpolate(frame, [startFrame + 6, startFrame + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${tx}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        background: `${C.forestGreen}55`,
        border: `1px solid ${C.gold}33`,
        borderRadius: 14,
        padding: '18px 24px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 40,
          height: 40,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
        }}
      >
        <span style={{ opacity: 1 - checkDraw }}>{icon}</span>
        <svg viewBox="0 0 40 40" style={{ position: 'absolute', inset: 0, opacity: checkDraw }}>
          <circle cx={20} cy={20} r={18} fill={C.gold} opacity={checkDraw} />
          <path
            d="M11 21 L17 27 L29 13"
            fill="none"
            stroke={C.deepGreen}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={30}
            strokeDashoffset={30 * (1 - checkDraw)}
          />
        </svg>
      </div>
      <span style={{ fontFamily: 'Arial, sans-serif', fontSize: FSV.SUB, color: C.white, fontWeight: 700 }}>
        {text}
      </span>
    </div>
  );
}
