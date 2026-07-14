import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { Scene1_Trust } from "./scenes/Scene1_Trust";
import { Scene2_AllInOne } from "./scenes/Scene2_AllInOne";
import { Scene3_Room } from "./scenes/Scene3_Room";
import { Scene4_AI } from "./scenes/Scene4_AI";
import { Scene5_Brand } from "./scenes/Scene5_Brand";

const FadeScene = ({
  children,
  durationInFrames,
}: {
  children: React.ReactNode;
  durationInFrames: number;
}) => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>{children}</AbsoluteFill>
  );
};

export const DaesanVeo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>

      {/* Scene 1 — 신뢰 */}
      <Sequence from={0} durationInFrames={165}>
        <FadeScene durationInFrames={165}>
          <Scene1_Trust />
        </FadeScene>
      </Sequence>

      {/* Scene 2 — ALL IN ONE */}
      <Sequence from={150} durationInFrames={285}>
        <FadeScene durationInFrames={285}>
          <Scene2_AllInOne />
        </FadeScene>
      </Sequence>

      {/* Scene 3 — 완성 공간 */}
      <Sequence from={420} durationInFrames={165}>
        <FadeScene durationInFrames={165}>
          <Scene3_Room />
        </FadeScene>
      </Sequence>

      {/* Scene 4 — AI 견적 */}
      <Sequence from={570} durationInFrames={195}>
        <FadeScene durationInFrames={195}>
          <Scene4_AI />
        </FadeScene>
      </Sequence>

      {/* Scene 5 — 브랜딩 */}
      <Sequence from={750} durationInFrames={165}>
        <FadeScene durationInFrames={165}>
          <Scene5_Brand />
        </FadeScene>
      </Sequence>

    </AbsoluteFill>
  );
};
