import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {C, FS} from "../design";

export const Scene3_Room = () => {
  const frame = useCurrentFrame();

  const line1Opacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
  });
  const line2Opacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateRight: "clamp",
  });
  const line1Y = interpolate(frame, [20, 40], [30, 0], {
    extrapolateRight: "clamp",
  });
  const line2Y = interpolate(frame, [45, 65], [30, 0], {
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [30, 70], [0, 320], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#1a1a1a"}}>
      <OffthreadVideo
        src={staticFile("scene3.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%)",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "flex-start",
          paddingLeft: 140,
          paddingBottom: 160,
        }}
      >
        <div
          style={{
            width: lineWidth,
            height: 3,
            backgroundColor: C.gold,
            marginBottom: 28,
            borderRadius: 2,
          }}
        />

        <div
          style={{
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
            fontSize: FS.title1,
            fontWeight: 900,
            color: C.white,
            lineHeight: 1.2,
            marginBottom: 12,
          }}
        >
          From Start to Finish
        </div>

        <div
          style={{
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
            fontSize: FS.title2,
            fontWeight: 400,
            color: C.goldLight,
            letterSpacing: 2,
          }}
        >
          DAESAN Completes It All
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
