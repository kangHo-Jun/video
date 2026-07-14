import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  OffthreadVideo,
  staticFile,
} from "remotion";
import { C, FS } from "../design";

const TIMELINE = [
  { year: "1990", text: "Founded — Lumber Distribution" },
  { year: "2005", text: "Full Interior Materials Line" },
  { year: "2019", text: "Official GS E&C Supplier" },
  { year: "2024", text: "3rd Consecutive Year — GS E&C" },
];

const Bubble = ({
  year,
  text,
  delay,
}: {
  year: string;
  text: string;
  delay: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const opacity = interpolate(frame - delay, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
        backgroundColor: C.white,
        border: `2px solid ${C.gold}`,
        borderRadius: 12,
        padding: "14px 24px",
        marginBottom: 12,
        display: "flex",
        gap: 20,
        alignItems: "center",
        width: 520,
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
      }}
    >
      <span style={{ color: C.gold, fontSize: FS.timeline, fontWeight: 700, minWidth: 60 }}>
        {year}
      </span>
      <span style={{ color: C.midGreen, fontSize: FS.timelineText }}>
        {text}
      </span>
    </div>
  );
};

export const Scene1_Trust = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const heroScale = interpolate(heroProgress, [0, 1], [0.5, 1]);
  const heroOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.cream }}>

      {/* Veo 영상 */}
      <AbsoluteFill>
        <OffthreadVideo
          src={staticFile("scene1_noaudio.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.25)" }} />
      </AbsoluteFill>

      {/* 왼쪽 — 히어로 숫자 */}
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
            opacity: heroOpacity,
            transform: `scale(${heroScale})`,
            transformOrigin: "left center",
          }}
        >
          <span style={{ fontSize: FS.hero, fontWeight: 900, color: C.white, lineHeight: 1 }}>
            35
          </span>
          <span style={{ fontSize: FS.title2, color: C.gold, marginLeft: 16 }}>
            YRS
          </span>
        </div>
        <div
          style={{
            fontSize: FS.title2,
            color: C.white,
            marginTop: 16,
            opacity: interpolate(frame, [20, 40], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          Standard of Trust
        </div>
      </AbsoluteFill>

      {/* 오른쪽 — 연혁 말풍선 */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "flex-end",
          paddingRight: 140,
          flexDirection: "column",
        }}
      >
        {TIMELINE.map((item, i) => (
          <Bubble
            key={i}
            year={item.year}
            text={item.text}
            delay={20 + i * 18}
          />
        ))}
      </AbsoluteFill>

    </AbsoluteFill>
  );
};
