// ============================================
// effects/index.tsx — 재사용 효과 컴포넌트 라이브러리
// ============================================
// 사용법:
//   import { GoldLine, GoldLabel, SweepLight, SceneOverlay } from '../effects';
// ============================================

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing, Img, staticFile } from 'remotion';
import { C, FS } from '../design';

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
