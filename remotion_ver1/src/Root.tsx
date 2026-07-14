import { Composition } from "remotion";
import { DaesanIntro } from "./DaesanIntro";
import { DaesanVeo } from "./DaesanVeo";

export const Root = () => {
  return (
    <>
      <Composition
        id="DaesanIntro"
        component={DaesanIntro}
        durationInFrames={1005}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DaesanVeo"
        component={DaesanVeo}
        durationInFrames={915}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
