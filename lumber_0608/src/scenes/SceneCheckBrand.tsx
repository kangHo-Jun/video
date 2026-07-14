// ============================================
// scenes/SceneCheckBrand.tsx — 함수율 + 체크리스트 + 브랜드 엔딩 통합 씬 (세로형 씬3)
// ============================================
// 1) 함수율 15% + SVG 타임라인(시공→6개월→1년)
// 2) 체크리스트 3가지 (체크마크 드로잉 애니메이션)
// 3) DAESAN.AI 브랜드 클로징
// ============================================
import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { C, FSV, FONT } from '../design';
import { useFadeUp, useFadeIn, f } from '../hooks';
import { GoldLabel, GoldLine, SweepLight, BackgroundDrift } from '../effects';
import { CONTENT } from '../lumberContent';

const MOISTURE_END = f(7.6);
const USAGE_START = f(7.8);
const USAGE_END = f(20.1);
const BRAND_START = f(20.3);

// ─── MoistureMeter — 핀타입 함수율계가 내려와 측정하는 시퀀스 ──
function MoistureMeter({
  startFrame,
  finalValue,
}: {
  startFrame: number;
  finalValue: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dropSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 11, stiffness: 140, mass: 0.9 },
  });
  const deviceY = interpolate(dropSpring, [0, 1], [-160, 0]);

  const IMPACT = startFrame + 16;
  const seq = [0, 8, 23, finalValue];
  const flickerRaw = interpolate(frame, [IMPACT, IMPACT + seq.length * 6], [0, seq.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const idx = Math.min(seq.length - 1, Math.floor(flickerRaw));
  const displayValue = seq[idx];

  const entrance = interpolate(frame, [startFrame - 5, startFrame + 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'relative', width: 220, height: 220, opacity: entrance }}>
      {/* 나무 단면 */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: 10,
          width: 200,
          height: 46,
          borderRadius: 8,
          background: `repeating-linear-gradient(100deg, ${C.copper} 0px, ${C.copper} 14px, #A6672B 14px, #A6672B 18px)`,
          boxShadow: '0 10px 20px rgba(0,0,0,0.35)',
        }}
      />

      {/* 측정기 (몸체+핀) */}
      <div
        style={{
          position: 'absolute',
          top: 34 + deviceY,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 96,
            height: 64,
            borderRadius: 10,
            background: '#2C2C2C',
            border: `2px solid ${C.gold}99`,
            boxShadow: '0 8px 18px rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 66,
              height: 30,
              borderRadius: 4,
              background: '#0B1A12',
              border: `1px solid ${C.gold}55`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 20,
                fontWeight: 700,
                color: '#4ADE80',
                letterSpacing: 1,
              }}
            >
              {displayValue}%
            </span>
          </div>
        </div>
        {/* 핀 2개 */}
        <div style={{ display: 'flex', gap: 26, marginTop: -2 }}>
          <div style={{ width: 5, height: 40, background: '#8A8A8A', borderRadius: 2 }} />
          <div style={{ width: 5, height: 40, background: '#8A8A8A', borderRadius: 2 }} />
        </div>
      </div>
    </div>
  );
}

// ─── WoodGauge — 온도계 방식 목재 함수율 게이지 ──
// 유리관 안에 파란 물이 함수율(%)만큼 차오르고, 기준선을 표시
function WoodGauge({
  startFrame,
  value,
  gaugeMax = 30,
}: {
  startFrame: number;
  value: number;
  gaugeMax?: number;
}) {
  const frame = useCurrentFrame();

  const W = 140;
  const H = 400;
  const TUBE_X = 20;
  const TUBE_Y = 10;
  const TUBE_W = 100;
  const TUBE_H = 380;
  const TUBE_BOTTOM = TUBE_Y + TUBE_H;

  const tubeOpacity = interpolate(frame, [startFrame, startFrame + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const riseProgress = interpolate(frame, [startFrame + 10, startFrame + 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const fillPct = Math.min(1, value / gaugeMax);
  const fillHeight = riseProgress * fillPct * TUBE_H;
  const waterY = TUBE_BOTTOM - fillHeight;

  const thresholdY = TUBE_BOTTOM - fillPct * TUBE_H;
  const thresholdOpacity = interpolate(frame, [startFrame + 5, startFrame + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const waveOffset = interpolate(frame, [startFrame + 60, startFrame + 200], [0, 40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const clipId = 'tubeClip';

  return (
    <div style={{ position: 'relative', width: W, height: H, opacity: tubeOpacity }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <clipPath id={clipId}>
            <rect x={TUBE_X} y={TUBE_Y} width={TUBE_W} height={TUBE_H} rx={TUBE_W / 2} />
          </clipPath>
          <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7FD8FF" />
            <stop offset="100%" stopColor="#2196C9" />
          </linearGradient>
        </defs>

        {/* 유리관 배경(투명 틴트) */}
        <rect x={TUBE_X} y={TUBE_Y} width={TUBE_W} height={TUBE_H} rx={TUBE_W / 2} fill="rgba(255,255,255,0.04)" />

        {/* 물 (클리핑) */}
        <g clipPath={`url(#${clipId})`}>
          <rect x={TUBE_X - 5} y={waterY} width={TUBE_W + 10} height={TUBE_H + 20} fill="url(#waterGrad)" />
          {/* 수면 하이라이트 라인 (미세한 흔들림) */}
          <path
            d={`M ${TUBE_X - 5} ${waterY} Q ${TUBE_X + TUBE_W / 2} ${waterY - 4 + Math.sin(waveOffset / 6) * 3} ${TUBE_X + TUBE_W + 5} ${waterY}`}
            fill="none"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth={3}
          />
        </g>

        {/* 유리관 테두리 */}
        <rect
          x={TUBE_X}
          y={TUBE_Y}
          width={TUBE_W}
          height={TUBE_H}
          rx={TUBE_W / 2}
          fill="none"
          stroke={C.copper}
          strokeWidth={6}
        />

        {/* 눈금 (0%, gaugeMax%) */}
        <text x={TUBE_X + TUBE_W + 14} y={TUBE_BOTTOM} fontSize={16} fill={C.stoneGray} fontFamily={FONT}>
          0%
        </text>
        <text x={TUBE_X + TUBE_W + 14} y={TUBE_Y + 14} fontSize={16} fill={C.stoneGray} fontFamily={FONT}>
          {gaugeMax}%
        </text>

        {/* 기준선 */}
        <g opacity={thresholdOpacity}>
          <line
            x1={TUBE_X - 26}
            x2={TUBE_X + TUBE_W + 8}
            y1={thresholdY}
            y2={thresholdY}
            stroke={C.gold}
            strokeWidth={3}
            strokeDasharray="7 6"
          />
        </g>
      </svg>
    </div>
  );
}

// ─── UsageCard — 함수율별 용도 카드 (강조 카드는 SVG 원 드로잉 애니메이션) ──
function UsageCard({
  range,
  use,
  highlight,
  startFrame,
  circleStartFrame,
}: {
  range: string;
  use: string;
  highlight: boolean;
  startFrame: number;
  circleStartFrame: number;
}) {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, [startFrame, startFrame + 14], [0.88, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.6)),
  });

  const CIRCUMFERENCE = 364;
  const circleDraw = interpolate(frame, [circleStartFrame, circleStartFrame + 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'relative',
        opacity,
        transform: `scale(${scale})`,
        flex: 1,
      }}
    >
      {highlight && (
        <svg
          viewBox="0 0 100 140"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: -16, width: 'calc(100% + 32px)', height: 'calc(100% + 32px)' }}
        >
          <ellipse
            cx={50}
            cy={70}
            rx={47}
            ry={65}
            fill="none"
            stroke={C.gold}
            strokeWidth={3.5}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - circleDraw)}
            transform="rotate(-8 50 70)"
          />
        </svg>
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          background: highlight ? `${C.gold}18` : `${C.forestGreen}55`,
          border: `1px solid ${highlight ? C.gold + '55' : C.gold + '22'}`,
          borderRadius: 16,
          padding: '22px 10px',
          textAlign: 'center',
        }}
      >
        <div style={{ fontFamily: FONT, fontSize: FSV.SUB, fontWeight: 900, color: highlight ? C.gold : C.white }}>
          {range}
        </div>
        <div style={{ fontFamily: FONT, fontSize: FSV.LABEL, color: C.stoneGray, lineHeight: 1.3 }}>{use}</div>
      </div>
    </div>
  );
}

export function SceneCheckBrand() {
  const frame = useCurrentFrame();
  const { checkBrand } = CONTENT;
  const TOTAL = f(checkBrand.duration);

  const fadeOut = interpolate(frame, [TOTAL - 15, TOTAL], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const moistureOpacity = interpolate(frame, [MOISTURE_END - 20, MOISTURE_END], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const usageOpacity =
    interpolate(frame, [USAGE_START, USAGE_START + 15], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    interpolate(frame, [USAGE_END - 15, USAGE_END], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  const brandOpacity = interpolate(frame, [BRAND_START, BRAND_START + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const MEASURE_START = 26;
  const CROSSFADE_START = 70;
  const GAUGE_START = CROSSFADE_START;

  const meterOpacity = interpolate(frame, [CROSSFADE_START, CROSSFADE_START + 14], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gaugeGroupOpacity = interpolate(frame, [CROSSFADE_START, CROSSFADE_START + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const numberScale = interpolate(frame, [CROSSFADE_START, CROSSFADE_START + 14], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const descOpacity = interpolate(frame, [CROSSFADE_START + 6, CROSSFADE_START + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gaugeCaptionOpacity = interpolate(frame, [GAUGE_START + 90, GAUGE_START + 102], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glowScale = interpolate(frame, [BRAND_START, BRAND_START + f(1.5)], [0.4, 1.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <BackgroundDrift totalFrames={TOTAL} base={C.darkBg} />

      {/* ── 1) 함수율 + 타임라인 ── */}
      <AbsoluteFill
        style={{
          opacity: moistureOpacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 64px',
          gap: 40,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div style={useFadeUp(6)}>
            <GoldLabel style={{ textAlign: 'center' }}>{checkBrand.moisture.label}</GoldLabel>
          </div>
          <div style={useFadeUp(12)}>
            <GoldLine />
          </div>
        </div>

        {/* 측정기 → 게이지 핸드오프 (같은 자리에서 크로스페이드) */}
        <div style={{ position: 'relative', width: '100%', height: 400 }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: meterOpacity,
            }}
          >
            <MoistureMeter startFrame={MEASURE_START} finalValue={checkBrand.moisture.bigNumber} />
          </div>

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 36,
              opacity: gaugeGroupOpacity,
            }}
          >
            <WoodGauge startFrame={GAUGE_START} value={checkBrand.moisture.bigNumber} gaugeMax={30} />

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 6,
                transform: `scale(${numberScale})`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 32 }}>{checkBrand.moisture.icon}</span>
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: FSV.HERO,
                    fontWeight: 900,
                    color: C.gold,
                    lineHeight: 1,
                    textShadow: `0 0 40px ${C.gold}55`,
                  }}
                >
                  {checkBrand.moisture.bigNumber}
                  <span style={{ fontSize: FSV.LARGE }}>{checkBrand.moisture.unit}</span>
                </div>
              </div>
              <div style={{ opacity: descOpacity, fontFamily: FONT, fontSize: FSV.SUB, color: C.white, maxWidth: 220 }}>
                {checkBrand.moisture.desc}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            opacity: gaugeCaptionOpacity,
            background: `${C.gold}18`,
            border: `1px solid ${C.gold}55`,
            borderRadius: 12,
            padding: '12px 20px',
            textAlign: 'center',
          }}
        >
          <span style={{ fontFamily: FONT, fontSize: FSV.LABEL, color: C.white, fontWeight: 700 }}>
            기준선 넘으면 {checkBrand.moisture.timeline[1].time} 내 {checkBrand.moisture.timeline[1].desc}
          </span>
        </div>
      </AbsoluteFill>

      {/* ── 2) 함수율별 용도 가이드 ── */}
      <AbsoluteFill
        style={{
          opacity: usageOpacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 48px',
          gap: 48,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              opacity: interpolate(frame, [USAGE_START, USAGE_START + 10], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <GoldLabel style={{ textAlign: 'center' }}>{checkBrand.usageGuide.label}</GoldLabel>
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: FSV.LARGE,
              fontWeight: 900,
              color: C.white,
              textAlign: 'center',
              opacity: interpolate(frame, [USAGE_START + 6, USAGE_START + 16], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {checkBrand.usageGuide.title}
          </div>
        </div>

        <div style={{ display: 'flex', width: '100%', gap: 14 }}>
          {checkBrand.usageGuide.items.map((item, i) => (
            <UsageCard
              key={i}
              range={item.range}
              use={item.use}
              highlight={item.highlight}
              startFrame={USAGE_START + f(0.3) + i * f(2.3)}
              circleStartFrame={USAGE_START + f(2.9)}
            />
          ))}
        </div>

        <div
          style={{
            opacity: interpolate(frame, [USAGE_START + f(8.0), USAGE_START + f(8.0) + 16], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            transform: `scale(${interpolate(frame, [USAGE_START + f(8.0), USAGE_START + f(8.0) + 16], [0.85, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.8)) })})`,
          }}
        >
          <span
            style={{
              fontFamily: FONT,
              fontSize: FSV.XLARGE,
              fontWeight: 900,
              color: C.gold,
              textShadow: `0 0 30px ${C.gold}66`,
            }}
          >
            {checkBrand.usageGuide.warning}
          </span>
        </div>
      </AbsoluteFill>

      {/* ── 3) 브랜드 클로징 ── */}
      <AbsoluteFill style={{ opacity: brandOpacity }}>
        <div
          style={{
            position: 'absolute',
            width: 700,
            height: 700,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${C.gold}14 0%, transparent 65%)`,
            top: '42%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${glowScale})`,
          }}
        />

        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ ...useFadeUp(BRAND_START + 5, 20), marginBottom: 20 }}>
            <Img
              src={staticFile(checkBrand.brand.logo)}
              style={{
                width: 128,
                height: 128,
                objectFit: 'contain',
                borderRadius: '50%',
                filter: `drop-shadow(0 0 24px ${C.gold}66)`,
              }}
            />
          </div>

          <div
            style={{
              ...useFadeIn(BRAND_START + 18, 16),
              width: 70,
              height: 1,
              background: C.gold,
              opacity: 0.5,
              marginBottom: 26,
            }}
          />

          <div
            style={{
              ...useFadeUp(BRAND_START + 22, 16),
              fontFamily: FONT,
              fontSize: FSV.SMALL,
              color: C.white,
              textAlign: 'center',
              marginBottom: 10,
            }}
          >
            {checkBrand.brand.tagline}
          </div>

          <div
            style={{
              ...useFadeUp(BRAND_START + 28, 16),
              fontFamily: FONT,
              fontSize: FSV.HERO,
              fontWeight: 900,
              color: C.gold,
              textAlign: 'center',
              textShadow: `0 0 40px ${C.gold}55`,
              marginBottom: 24,
            }}
          >
            {checkBrand.brand.name}
          </div>

          <div
            style={{
              ...useFadeIn(BRAND_START + 40, 16),
              fontFamily: FONT,
              fontSize: FSV.LABEL,
              color: C.stoneGray,
              letterSpacing: '0.2em',
            }}
          >
            {checkBrand.brand.websiteUrl}
          </div>
        </AbsoluteFill>

        <SweepLight startSec={BRAND_START / 30 + 0.5} endSec={BRAND_START / 30 + 2.2} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
