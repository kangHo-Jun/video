import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DrawLine, ImpactText } from '../components';
import { f, useSceneFadeIn, useSceneFadeOut } from '../animations/hooks';
import { FS2 } from '../themes/design';
import { useTheme } from '../themes/ThemeContext';

export function SceneProgram2() {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const { fps } = useVideoConfig();
  const TOTAL = f(10.0);
  const fadeIn = useSceneFadeIn(10);
  const fadeOut = useSceneFadeOut(TOTAL, 10);

  const val1 = '1820'.slice(
    0,
    Math.floor(interpolate(frame, [f(0.2), f(0.5)], [0, 4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const val2 = '910'.slice(
    0,
    Math.floor(interpolate(frame, [f(0.6), f(0.9)], [0, 3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const val3 = '600'.slice(
    0,
    Math.floor(interpolate(frame, [f(1.0), f(1.3)], [0, 3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const val4 = '400'.slice(
    0,
    Math.floor(interpolate(frame, [f(1.4), f(1.7)], [0, 3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const val5 = '8'.slice(
    0,
    Math.floor(interpolate(frame, [f(1.8), f(2.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );

  const inputOpacity = interpolate(frame, [f(2.3), f(2.6)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const btnGold = interpolate(frame, [f(2.0), f(2.3)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const boardOpacity = interpolate(frame, [f(2.6), f(3.0)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const boardFadeOut = interpolate(frame, [f(5.0), f(5.3)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pieceStartPositions = [
    { x: -500, y: -300 },
    { x: 500, y: -300 },
    { x: -500, y: 300 },
    { x: 500, y: 300 },
    { x: -600, y: 0 },
    { x: 600, y: 0 },
    { x: 0, y: -400 },
    { x: 0, y: 400 },
  ];

  const pieceFinalPositions = [
    { x: 0, y: 0 },
    { x: 175, y: 0 },
    { x: 350, y: 0 },
    { x: 0, y: 130 },
    { x: 175, y: 130 },
    { x: 350, y: 130 },
    { x: 0, y: 260 },
    { x: 175, y: 260 },
  ];

  const explodeDirections = [
    { x: -600, y: -400 },
    { x: 0, y: -500 },
    { x: 600, y: -400 },
    { x: -700, y: 0 },
    { x: 700, y: 0 },
    { x: -600, y: 400 },
    { x: 0, y: 500 },
    { x: 600, y: 400 },
  ];

  const fieldStyle: React.CSSProperties = {
    background: '#1A2340',
    border: `1px solid ${theme.colors.subText}44`,
    borderRadius: 8,
    padding: '12px 20px',
    fontFamily: theme.fonts.code,
    fontSize: FS2.MEDIUM,
    color: theme.colors.point,
    width: 220,
    textAlign: 'right',
    minHeight: 60,
  };
  const completeOpacity = interpolate(frame, [f(7.0), f(7.5)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stackPieces = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const popSpring = spring({
      frame: frame - f(5.2) - i * 6,
      fps,
      config: { damping: 16, stiffness: 150 },
    });
    return {
      scale: popSpring,
      opacity: popSpring,
    };
  });

  return (
    <AbsoluteFill
      style={{
        opacity: fadeIn * fadeOut,
        background: theme.colors.cardBg,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <ImpactText text="AI CUTTING SYSTEM" startFrame={0} fontSize={FS2.LABEL} color={theme.colors.subText} />
        <DrawLine startFrame={5} width={120} color={theme.colors.point} />
      </div>

      {frame < f(2.6) ? (
        <div
          style={{
            opacity: inputOpacity,
            width: 900,
            minHeight: 520,
            background: '#0F1628',
            border: `2px solid ${theme.colors.point}33`,
            borderRadius: 20,
            padding: '48px 64px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            boxShadow: '0 20px 80px rgba(0,0,0,0.35)',
          }}
        >
          <div style={{ fontFamily: theme.fonts.korean, fontSize: FS2.SMALL, color: theme.colors.subText }}>판재 정보</div>
          {[
            { label: '폭', value: val1 },
            { label: '길이', value: val2 },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div style={{ width: 100, fontFamily: theme.fonts.korean, fontSize: FS2.BODY, color: theme.colors.text }}>{row.label}</div>
              <div style={fieldStyle}>
                {row.value}
                <span style={{ opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0 }}>▌</span>
              </div>
            </div>
          ))}

          <div style={{ fontFamily: theme.fonts.korean, fontSize: FS2.SMALL, color: theme.colors.subText, marginTop: 12 }}>부품 규격</div>
          {[
            { label: '폭', value: val3 },
            { label: '길이', value: val4 },
            { label: '수량', value: val5 },
          ].map((row) => (
            <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div style={{ width: 100, fontFamily: theme.fonts.korean, fontSize: FS2.BODY, color: theme.colors.text }}>{row.label}</div>
              <div style={fieldStyle}>
                {row.value}
                <span style={{ opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0 }}>▌</span>
              </div>
            </div>
          ))}

          <div
            style={{
              marginTop: 12,
              borderRadius: 12,
              padding: '20px 0',
              textAlign: 'center',
              fontFamily: theme.fonts.korean,
              fontSize: FS2.BODY,
              background: btnGold > 0.5 ? theme.colors.point : '#1A2340',
              color: theme.colors.text,
              border: `2px solid ${theme.colors.point}`,
            }}
          >
            재단 계산하기
          </div>
        </div>
      ) : (
        <>
          <div
            style={{
              opacity: boardOpacity * boardFadeOut,
              width: 580,
              height: 400,
              border: `2px solid ${theme.colors.point}`,
              borderRadius: 8,
              background: '#0A1628',
              position: 'relative',
              boxShadow: '0 20px 80px rgba(0,0,0,0.35)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'linear-gradient(rgba(0,212,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.08) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            {pieceFinalPositions.map((pos, i) => {
              const enterProgress = interpolate(frame, [f(2.7) + i * 4, f(3.2) + i * 4], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });

              const explodeProgress = interpolate(frame, [f(5.0) + i * 2, f(5.8) + i * 2], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.in(Easing.cubic),
              });

              const beforeExplode = frame < f(5.0);
              const enterX = interpolate(enterProgress, [0, 1], [pieceStartPositions[i].x, pos.x]);
              const enterY = interpolate(enterProgress, [0, 1], [pieceStartPositions[i].y, pos.y]);
              const enterScale = interpolate(enterProgress, [0, 1], [2, 1]);
              const enterOpacity = interpolate(enterProgress, [0, 0.1], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });

              const ex = {
                x: interpolate(explodeProgress, [0, 1], [0, explodeDirections[i].x]),
                y: interpolate(explodeProgress, [0, 1], [0, explodeDirections[i].y]),
                opacity: interpolate(explodeProgress, [0.3, 1], [1, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                scale: interpolate(explodeProgress, [0, 1], [1, 0.5]),
              };

              const col = i % 3;
              const row = Math.floor(i / 3);
              const pieceLeft = beforeExplode ? enterX : col * 175 + ex.x;
              const pieceTop = beforeExplode ? enterY : row * 130 + ex.y;
              const pieceScale = beforeExplode ? enterScale : ex.scale;
              const pieceOpacity = beforeExplode ? enterOpacity : ex.opacity;

              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: pieceLeft,
                    top: pieceTop,
                    width: 160,
                    height: 115,
                    transform: `scale(${pieceScale})`,
                    transformOrigin: 'top left',
                    opacity: pieceOpacity,
                    borderRadius: 8,
                    background: 'rgba(232,168,76,0.15)',
                    border: '2px solid rgba(232,168,76,0.6)',
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '60%',
              transform: 'translate(-50%, -50%)',
              perspective: 800,
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: 580,
                height: 380,
                transformStyle: 'preserve-3d',
                transform: 'rotateX(55deg) rotateZ(-15deg)',
              }}
            >
              {stackPieces.map((p, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: `${i * 8}px`,
                    top: `${(7 - i) * 20}px`,
                    width: 300,
                    height: 180,
                    transform: `translateZ(${i * 20}px) scale(${p.scale})`,
                    opacity: p.opacity,
                    borderRadius: 6,
                    background: 'rgba(232,168,76,0.25)',
                    border: '2px solid rgba(232,168,76,0.9)',
                    boxShadow: '0 -8px 0 rgba(180,120,30,0.8)',
                  }}
                />
              ))}
            </div>
          </div>

          <div
            style={{
              opacity: completeOpacity,
              position: 'absolute',
              bottom: '5%',
              fontFamily: theme.fonts.korean,
              fontSize: FS2.MEDIUM,
              color: theme.colors.point,
              letterSpacing: '0.1em',
            }}
          >
            재단 완성 ✓
          </div>
        </>
      )}
    </AbsoluteFill>
  );
}
