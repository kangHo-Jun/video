import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {C, FS} from "../design";

const TERMINAL_LINES = [
  {text: "> Analyzing project: APT 84m2 full remodel", delay: 0},
  {text: "> Loading material database...", delay: 18},
  {text: "> Calculating optimal cutting layout...", delay: 36},
  {text: "> Plywood 11T × 47 sheets", delay: 54},
  {text: "> Gypsum 9.5T × 120 sheets", delay: 72},
  {text: "> Insulation 50T × 38 units", delay: 90},
  {text: "> Estimation complete. ✓", delay: 108},
];

const TerminalLine = ({
  text,
  delay,
  isLast,
}: {
  text: string;
  delay: number;
  isLast: boolean;
}) => {
  const frame = useCurrentFrame();

  const charCount = Math.floor(
    interpolate(frame - delay, [0, 30], [0, text.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const opacity = interpolate(frame - delay, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const color = isLast ? C.termGreen : C.white;

  return (
    <div
      style={{
        opacity,
        fontSize: FS.terminal,
        color,
        fontFamily: "monospace",
        lineHeight: 1.8,
        letterSpacing: 1,
      }}
    >
      {text.slice(0, charCount)}
      {charCount < text.length && (
        <span
          style={{
            opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0,
            color: C.gold,
          }}
        >
          |
        </span>
      )}
    </div>
  );
};

const CountUp = ({
  from,
  to,
  startFrame,
  duration,
  suffix = "",
}: {
  from: number;
  to: number;
  startFrame: number;
  duration: number;
  suffix?: string;
}) => {
  const frame = useCurrentFrame();
  const value = Math.floor(
    interpolate(frame, [startFrame, startFrame + duration], [from, to], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
};

const CuttingDiagram = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [80, 160], [0, 1], {
    extrapolateRight: "clamp",
  });

  const rects = [
    {x: 10, y: 10, w: 80, h: 60},
    {x: 100, y: 10, w: 60, h: 60},
    {x: 170, y: 10, w: 70, h: 60},
    {x: 10, y: 80, w: 110, h: 50},
    {x: 130, y: 80, w: 110, h: 50},
  ];

  return (
    <svg width="260" height="160" viewBox="0 0 260 160">
      <rect
        width="260"
        height="160"
        fill="none"
        stroke={C.gold}
        strokeWidth="2"
        opacity="0.3"
      />
      {rects.map((r, i) => {
        const rectProgress = interpolate(
          progress,
          [i * 0.15, i * 0.15 + 0.25],
          [0, 1],
          {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
        );

        return (
          <rect
            key={i}
            x={r.x}
            y={r.y}
            width={r.w * rectProgress}
            height={r.h}
            fill={C.lightGreen}
            stroke={C.gold}
            strokeWidth="1"
            opacity="0.7"
          />
        );
      })}
    </svg>
  );
};

export const Scene4_AI = () => {
  const frame = useCurrentFrame();

  const statsOpacity = interpolate(frame, [120, 140], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: C.deepGreen}}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-start",
          paddingLeft: 140,
          flexDirection: "column",
        }}
      >
        <div
          style={{
            fontSize: FS.label,
            color: C.gold,
            letterSpacing: 4,
            marginBottom: 24,
            opacity: interpolate(frame, [0, 15], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          AI ESTIMATION ENGINE
        </div>

        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
            border: `1px solid ${C.gold}`,
            borderRadius: 8,
            padding: "28px 32px",
            width: 720,
          }}
        >
          {TERMINAL_LINES.map((line, i) => (
            <TerminalLine
              key={line.text}
              text={line.text}
              delay={line.delay}
              isLast={i === TERMINAL_LINES.length - 1}
            />
          ))}
        </div>

        <div
          style={{
            marginTop: 32,
            opacity: interpolate(frame, [75, 90], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontSize: FS.label,
              color: C.gold,
              marginBottom: 12,
              letterSpacing: 2,
            }}
          >
            CUTTING LAYOUT
          </div>
          <CuttingDiagram />
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-end",
          paddingRight: 140,
          flexDirection: "column",
          opacity: statsOpacity,
          gap: 32,
        }}
      >
        <div
          style={{
            textAlign: "center",
            backgroundColor: "rgba(0,0,0,0.4)",
            border: `1px solid ${C.gold}`,
            borderRadius: 12,
            padding: "32px 48px",
          }}
        >
          <div
            style={{
              fontSize: FS.label,
              color: C.gray,
              marginBottom: 8,
              letterSpacing: 2,
            }}
          >
            ESTIMATE TIME
          </div>
          <div style={{display: "flex", alignItems: "center", gap: 20}}>
            <span
              style={{
                fontSize: FS.stat,
                color: C.gray,
                textDecoration: "line-through",
              }}
            >
              3h
            </span>
            <span style={{fontSize: FS.stat, color: C.gold}}>→</span>
            <span
              style={{
                fontSize: FS.stat * 1.4,
                fontWeight: 900,
                color: C.termGreen,
              }}
            >
              3s
            </span>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            backgroundColor: "rgba(0,0,0,0.4)",
            border: `1px solid ${C.gold}`,
            borderRadius: 12,
            padding: "24px 48px",
          }}
        >
          <div
            style={{
              fontSize: FS.label,
              color: C.gray,
              marginBottom: 8,
              letterSpacing: 2,
            }}
          >
            MATERIAL ITEMS
          </div>
          <div style={{fontSize: FS.stat, fontWeight: 900, color: C.white}}>
            <CountUp from={0} to={47} startFrame={120} duration={40} suffix=" types" />
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            backgroundColor: "rgba(0,0,0,0.4)",
            border: `1px solid ${C.gold}`,
            borderRadius: 12,
            padding: "24px 48px",
          }}
        >
          <div
            style={{
              fontSize: FS.label,
              color: C.gray,
              marginBottom: 8,
              letterSpacing: 2,
            }}
          >
            ACCURACY
          </div>
          <div style={{fontSize: FS.stat, fontWeight: 900, color: C.termGreen}}>
            <CountUp from={90} to={99} startFrame={130} duration={40} suffix="%" />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
