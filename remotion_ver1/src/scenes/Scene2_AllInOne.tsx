import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {C, FS} from "../design";

const MATS = [
  {name: "Plywood", category: "WOOD", color: "#8B6914"},
  {name: "MDF", category: "WOOD", color: "#A0785A"},
  {name: "Gypsum", category: "BOARD", color: "#D4CFC8"},
  {name: "Insulation", category: "INSUL", color: "#E8A020"},
  {name: "Flooring", category: "FLOOR", color: "#6B4C2A"},
  {name: "Door", category: "DOOR", color: "#3A5A3A"},
];

const CARD_POSITIONS = [
  {x: -420, y: -160, rotate: -8},
  {x: -220, y: -180, rotate: -4},
  {x: -20, y: -170, rotate: 2},
  {x: 180, y: -160, rotate: 6},
  {x: 380, y: -175, rotate: -3},
  {x: 180, y: 60, rotate: 4},
];

const CARD_ORIGINS = [
  {x: -900, y: -500},
  {x: 900, y: -500},
  {x: -900, y: 500},
  {x: 900, y: 500},
  {x: 0, y: -600},
  {x: 0, y: 600},
];

const MatIcon = ({
  category,
  color,
}: {
  category: string;
  color: string;
}) => (
  <svg width="60" height="60" viewBox="0 0 60 60">
    {category === "WOOD" && (
      <>
        <rect x="4" y="10" width="52" height="8" rx="2" fill={color} opacity="0.9" />
        <rect x="4" y="22" width="52" height="8" rx="2" fill={color} opacity="0.7" />
        <rect x="4" y="34" width="52" height="8" rx="2" fill={color} opacity="0.5" />
      </>
    )}
    {category === "BOARD" && (
      <rect
        x="4"
        y="8"
        width="52"
        height="44"
        rx="4"
        fill={color}
        stroke="#999"
        strokeWidth="2"
      />
    )}
    {category === "INSUL" && (
      <>
        <rect x="4" y="8" width="52" height="44" rx="4" fill={color} opacity="0.3" />
        <path d="M4 20 Q30 14 56 20 Q30 26 4 20Z" fill={color} />
        <path d="M4 32 Q30 26 56 32 Q30 38 4 32Z" fill={color} />
        <path d="M4 44 Q30 38 56 44 Q30 50 4 44Z" fill={color} />
      </>
    )}
    {category === "FLOOR" && (
      <>
        <rect x="4" y="20" width="24" height="20" rx="2" fill={color} />
        <rect x="32" y="20" width="24" height="20" rx="2" fill={color} opacity="0.7" />
        <rect x="4" y="44" width="24" height="12" rx="2" fill={color} opacity="0.8" />
        <rect x="32" y="44" width="24" height="12" rx="2" fill={color} opacity="0.6" />
      </>
    )}
    {category === "DOOR" && (
      <>
        <rect x="10" y="4" width="40" height="52" rx="3" fill={color} />
        <circle cx="44" cy="30" r="3" fill={C.gold} />
      </>
    )}
    {category === "WINDOW" && (
      <>
        <rect
          x="4"
          y="4"
          width="52"
          height="52"
          rx="4"
          fill="none"
          stroke={color}
          strokeWidth="4"
        />
        <line x1="30" y1="4" x2="30" y2="56" stroke={color} strokeWidth="2" />
        <line x1="4" y1="30" x2="56" y2="30" stroke={color} strokeWidth="2" />
      </>
    )}
  </svg>
);

const MatCard = ({
  mat,
  pos,
  origin,
  delay,
}: {
  mat: (typeof MATS)[0];
  pos: (typeof CARD_POSITIONS)[0];
  origin: (typeof CARD_ORIGINS)[0];
  delay: number;
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: {damping: 16, stiffness: 100},
  });

  const x = interpolate(progress, [0, 1], [origin.x, pos.x]);
  const y = interpolate(progress, [0, 1], [origin.y, pos.y]);
  const rotate = interpolate(progress, [0, 1], [0, pos.rotate]);
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        transform: `translate(${x}px, ${y}px) rotate(${rotate}deg)`,
        opacity,
        width: 160,
        backgroundColor: C.matCard,
        border: `2px solid ${C.matBorder}`,
        borderRadius: 12,
        padding: "20px 16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
      }}
    >
      <MatIcon category={mat.category} color={mat.color} />
      <div style={{fontSize: FS.label, fontWeight: 700, color: C.deepGreen}}>
        {mat.name}
      </div>
      <div
        style={{
          fontSize: FS.tag,
          color: C.gold,
          backgroundColor: C.deepGreen,
          padding: "2px 10px",
          borderRadius: 20,
        }}
      >
        {mat.category}
      </div>
    </div>
  );
};

export const Scene2_AllInOne = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const allInOneDelay = 160;
  const allInOneOpacity = interpolate(
    frame,
    [allInOneDelay, allInOneDelay + 20],
    [0, 1],
    {extrapolateRight: "clamp"},
  );
  const allInOneScale = spring({
    frame: frame - allInOneDelay,
    fps,
    config: {damping: 14, stiffness: 90},
  });

  return (
    <AbsoluteFill style={{backgroundColor: C.cream}}>
      <AbsoluteFill>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <rect x="0" y="720" width="1920" height="360" fill="#E8E4DA" />
          <line
            x1="960"
            y1="300"
            x2="0"
            y2="1080"
            stroke="#CCC"
            strokeWidth="1"
            opacity="0.4"
          />
          <line
            x1="960"
            y1="300"
            x2="1920"
            y2="1080"
            stroke="#CCC"
            strokeWidth="1"
            opacity="0.4"
          />
          <rect x="20" y="300" width="180" height="400" fill="#C8A870" opacity="0.3" rx="4" />
          <rect
            x="1720"
            y="300"
            width="180"
            height="400"
            fill="#C8A870"
            opacity="0.3"
            rx="4"
          />
        </svg>
      </AbsoluteFill>

      <AbsoluteFill style={{justifyContent: "center", alignItems: "center"}}>
        {MATS.map((mat, i) => (
          <MatCard
            key={mat.name}
            mat={mat}
            pos={CARD_POSITIONS[i]}
            origin={CARD_ORIGINS[i]}
            delay={i * 12}
          />
        ))}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 80,
          opacity: allInOneOpacity,
        }}
      >
        <div
          style={{
            transform: `scale(${allInOneScale})`,
            fontSize: FS.allInOne,
            fontWeight: 900,
            color: C.deepGreen,
            letterSpacing: 8,
            textShadow: "0 4px 24px rgba(0,0,0,0.12)",
          }}
        >
          ALL IN ONE
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
