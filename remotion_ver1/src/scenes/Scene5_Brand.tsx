import {
  AbsoluteFill,
  interpolate,
  staticFile,
  spring,
  useCurrentFrame,
  useVideoConfig,
  OffthreadVideo,
} from "remotion";
import {C, FS} from "../design";

export const Scene5_Brand = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoProgress = spring({
    frame: frame - 10,
    fps,
    config: {damping: 14, stiffness: 80},
  });
  const logoOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: "clamp",
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.7, 1]);

  const sloganOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateRight: "clamp",
  });
  const sloganY = interpolate(frame, [40, 60], [20, 0], {
    extrapolateRight: "clamp",
  });

  const subOpacity = interpolate(frame, [65, 80], [0, 1], {
    extrapolateRight: "clamp",
  });

  const sweepX = interpolate(frame, [60, 130], [-400, 2400], {
    extrapolateRight: "clamp",
  });

  const urlOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: C.darkGreen}}>
      <OffthreadVideo
        src={staticFile("scene5.mp4")}
        style={{width: "100%", height: "100%", objectFit: "cover"}}
      />

      <AbsoluteFill
        style={{
          backgroundColor: "rgba(0,0,0,0.55)",
        }}
      />

      <AbsoluteFill style={{overflow: "hidden"}}>
        <div
          style={{
            position: "absolute",
            top: -200,
            left: sweepX,
            width: 180,
            height: 1600,
            background:
              "linear-gradient(to right, transparent, rgba(201,168,76,0.18), transparent)",
            transform: "rotate(25deg)",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 0,
        }}
      >
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <div
            style={{
              fontSize: FS.ending,
              fontWeight: 900,
              color: C.gold,
              letterSpacing: 12,
            }}
          >
            DAESAN
          </div>
          <div
            style={{
              fontSize: FS.label,
              color: C.goldLight,
              letterSpacing: 8,
              marginTop: 4,
            }}
          >
            WOODLAND
          </div>

          <div
            style={{
              width: 200,
              height: 2,
              backgroundColor: C.gold,
              marginTop: 20,
              opacity: 0.6,
            }}
          />
        </div>

        <div
          style={{
            opacity: sloganOpacity,
            transform: `translateY(${sloganY}px)`,
            fontSize: FS.title2,
            color: C.white,
            letterSpacing: 3,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          ALL-IN-ONE Interior Materials
        </div>

        <div
          style={{
            opacity: subOpacity,
            fontSize: FS.body,
            color: C.goldLight,
            letterSpacing: 2,
            marginTop: 16,
            textAlign: "center",
          }}
        >
          Nothing gets left behind.
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 60,
          opacity: urlOpacity,
        }}
      >
        <div
          style={{
            fontSize: FS.url,
            color: C.gray,
            letterSpacing: 3,
          }}
        >
          www.daesanwoodland.com
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
