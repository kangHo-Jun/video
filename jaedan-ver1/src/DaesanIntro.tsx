import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
  Img,
  staticFile,
  OffthreadVideo,
} from "remotion";

// ╔══════════════════════════════════════════════════════════╗
// ║         🎨 디자인 설정 인덱스 — 여기서 직접 수정        ║
// ╚══════════════════════════════════════════════════════════╝

// ─── 색상 ─────────────────────────────────────────────────
const C = {
  cream: "#F8F5EE",   // 메인 배경
  deepGreen: "#123628",   // 브랜드 딥그린
  midGreen: "#2A3D30",   // 중간 그린
  lightGreen: "#2D7A4F",   // 밝은 그린
  gold: "#C9A84C",   // 골드
  goldLight: "#E8C97A",   // 골드 라이트
  white: "#FFFFFF",
  gray: "#888888",
  termGreen: "#4ADE80",   // 터미널 완료
  matCard: "#F5F2EA",   // 자재 카드 배경 (크림)
  matBorder: "#C9A84C",   // 자재 카드 테두리
};

// ─── 글자 크기 ────────────────────────────────────────────
const FS = {
  hero: 160,   // Scene 1 숫자 "35"
  title1: 64,   // Scene 4,5 메인 타이틀
  title2: 48,   // Scene 1 "현장을 지켜온"
  allInOne: 110,   // Scene 3 ALL IN ONE
  ending: 80,   // Scene 6 "쿠팡"
  label: 18,   // 골드 레이블
  body: 24,   // 일반 본문
  sub: 20,   // 보조 설명
  tag: 18,   // 태그/뱃지
  timeline: 26,   // Scene 1 연혁 연도
  timelineText: 22,   // Scene 1 연혁 내용
  terminal: 22,   // Scene 4 터미널
  leader: 28,   // Scene 3 지시선 레이블
  orderItem: 18,   // Scene 5 발주서 품목
  stat: 34,   // Scene 4 수치
  url: 16,   // URL
};

const f = (sec: number) => Math.round(sec * 30);

// ─── 공통 훅 ──────────────────────────────────────────────
function useFadeUp(start: number, offsetY = 36): React.CSSProperties {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - start, fps, config: { damping: 18, stiffness: 120, mass: 0.8 } });
  return {
    opacity: interpolate(p, [0, 1], [0, 1]),
    transform: `translateY(${interpolate(p, [0, 1], [offsetY, 0])}px)`,
  };
}

function useFadeIn(start: number, dur = 20): React.CSSProperties {
  const frame = useCurrentFrame();
  return {
    opacity: interpolate(frame, [start, start + dur], [0, 1], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    }),
  };
}

function useSceneFadeIn(dur = 15): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, dur], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
}

function useSceneFadeOut(total: number, len = 12): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [total - len, total], [1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
}

function SceneOverlay() {
  return <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />;
}

function GoldLabel({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      fontFamily: "'Pretendard', sans-serif",
      fontSize: FS.label, fontWeight: 700,
      color: C.gold, letterSpacing: "0.3em", ...style,
    }}>
      {children}
    </div>
  );
}

function GoldLine({ style }: { style?: React.CSSProperties }) {
  return <div style={{ width: 60, height: 2, borderRadius: 2, background: C.gold, ...style }} />;
}

// ═══════════════════════════════════════════════════════════
// SCENE 1 — 후킹 + 35년 전통
// ═══════════════════════════════════════════════════════════
const TIMELINE = [
  { year: "1990", text: "목재 유통 시작", gold: false },
  { year: "2005", text: "건자재 종합 유통 확장", gold: false },
  { year: "2024", text: "GS건설 납품업체 선정", gold: false },
  { year: "2025", text: "도어 · 창호 취급 시작", gold: false },
  { year: "2026", text: "AI 플랫폼 론칭", gold: true },
];

function Scene1_Tradition() {
  console.log("Rendering Scene 1: Tradition (0~7s)");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const TOTAL = f(7.0);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeOut;

  const bubble1Opacity = interpolate(
    frame, [0, f(0.4)], [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bubble2Opacity = interpolate(
    frame, [f(0.8), f(1.2)], [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const bubble3Opacity = interpolate(
    frame, [f(1.8), f(2.2)], [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const hookFadeOut = interpolate(
    frame, [f(3.5), f(4.0)], [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const mainOpacity = interpolate(frame, [f(3.8), f(4.4)], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const count = Math.floor(
    interpolate(frame, [f(4.0), f(5.5)], [0, 35], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, background: C.cream }}>
      <OffthreadVideo
        src={staticFile("scene1.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />
      <SceneOverlay />
      <div style={{ position: "absolute", left: 80, top: "10%", width: 2, height: "80%", background: `linear-gradient(180deg, transparent, ${C.gold}, transparent)` }} />
      <div style={{ position: "absolute", right: -60, top: "20%", width: 400, height: 400, borderRadius: "50%", border: `1px solid ${C.deepGreen}`, opacity: 0.06 }} />

      <AbsoluteFill style={{
        opacity: hookFadeOut,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingLeft: 160,
        gap: 20,
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          opacity: bubble1Opacity,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: `${C.gold}22`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Pretendard',sans-serif",
            fontSize: 13, fontWeight: 700, color: C.gold,
          }}>김소장</div>
          <span style={{
            fontFamily: "'Pretendard',sans-serif",
            fontSize: 16, color: C.gray,
          }}>현장 소장 김○○</span>
        </div>

        <div style={{
          opacity: bubble1Opacity,
          background: "#E2E2E2",
          borderRadius: "16px 16px 16px 4px",
          padding: "20px 28px",
          maxWidth: 620,
          fontFamily: "'Pretendard',sans-serif",
          fontSize: 30, fontWeight: 600,
          color: "#222222", lineHeight: 1.5,
        }}>
          자재 때문에 발품 파느라<br />너무 지치네요... 😓
        </div>

        <div style={{
          opacity: bubble2Opacity,
          background: "#E2E2E2",
          borderRadius: "16px 16px 16px 4px",
          padding: "18px 28px",
          maxWidth: 580,
          fontFamily: "'Pretendard',sans-serif",
          fontSize: 28, color: "#333333",
        }}>
          견적도 제각각이고 😤 납기도 들쭉날쭉 😩
        </div>

        <div style={{
          opacity: bubble3Opacity,
          background: C.deepGreen,
          borderRadius: "16px 16px 16px 4px",
          padding: "20px 28px",
          maxWidth: 640,
        }}>
          <div style={{
            fontFamily: "'Black Han Sans',sans-serif",
            fontSize: 36, color: C.white, lineHeight: 1.4,
          }}>
            한 곳에서 다 해결할 수 없을까요? 🙏
          </div>
          <div style={{
            marginTop: 10,
            fontFamily: "'Pretendard',sans-serif",
            fontSize: 14, color: C.gold,
            textAlign: "right",
          }}>
            ✓✓ 읽음
          </div>
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ opacity: mainOpacity, display: "flex", flexDirection: "row", alignItems: "center" }}>
        <div style={{ flex: "0 0 30%", paddingLeft: 120, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <GoldLabel style={{ marginBottom: 16 }}>SINCE 1990</GoldLabel>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.hero, color: C.deepGreen, lineHeight: 1 }}>{count}</span>
            <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 52, color: C.deepGreen }}>년간</span>
          </div>
          <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.title2, color: C.deepGreen, marginTop: -8 }}>현장이 믿어온</div>
          <GoldLine style={{ marginTop: 24, marginBottom: 20 }} />
        </div>

        <div style={{ flex: 1, paddingLeft: 60, display: "flex", flexDirection: "column", justifyContent: "center", position: "relative" }}>
          <div style={{ position: "absolute", left: 72, top: 8, bottom: 8, width: 2, background: `linear-gradient(180deg, ${C.deepGreen}33, ${C.deepGreen}99, ${C.gold})` }} />
          {TIMELINE.map((item, i) => {
            const p = spring({ frame: frame - (f(4.2) + i * f(0.28)), fps, config: { damping: 20, stiffness: 130 } });
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 20,
                opacity: interpolate(p, [0, 1], [0, 1]),
                transform: `translateX(${interpolate(p, [0, 1], [20, 0])}px)`,
                marginBottom: i < TIMELINE.length - 1 ? 36 : 0,
              }}>
                <div style={{
                  width: item.gold ? 20 : 14, height: item.gold ? 20 : 14,
                  borderRadius: "50%", background: item.gold ? C.gold : C.deepGreen,
                  flexShrink: 0, marginLeft: item.gold ? -3 : 0,
                  boxShadow: item.gold ? `0 0 12px ${C.gold}88` : "none",
                }} />
                <div>
                  <span style={{ fontFamily: "'Pretendard', sans-serif", fontSize: item.gold ? FS.timeline + 4 : FS.timeline, fontWeight: 700, color: item.gold ? C.gold : C.deepGreen, marginRight: 14 }}>{item.year}</span>
                  <span style={{ fontFamily: "'Pretendard', sans-serif", fontSize: item.gold ? FS.timelineText + 2 : FS.timelineText, fontWeight: item.gold ? 700 : 400, color: item.gold ? C.gold : C.gray }}>{item.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ═══════════════════════════════════════════════════════════
// SCENE 3 자재 SVG 아이콘
// ═══════════════════════════════════════════════════════════
function MatIcon({ label, size = 140 }: { label: string; size?: number }) {
  const s = size;
  const cx = s / 2, cy = s / 2;

  if (label === "각재") return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      {[0, 14, 28, 42].map((y, i) => (
        <rect key={i} x="10" y={cy - 35 + y} width={s - 20} height="11" rx="2"
          fill={C.deepGreen} opacity={0.15 + i * 0.06} stroke={C.deepGreen} strokeWidth="0.8" />
      ))}
      {[0, 14, 28, 42].map((y, i) => (
        <g key={i}>
          <circle cx="22" cy={cy - 29 + y} r="4" fill="none" stroke={C.deepGreen} strokeWidth="0.8" opacity="0.5" />
          <circle cx="22" cy={cy - 29 + y} r="2" fill="none" stroke={C.deepGreen} strokeWidth="0.5" opacity="0.3" />
        </g>
      ))}
      <rect x="8" y={cy - 37} width="5" height="56" rx="2" fill={C.gold} opacity="0.8" />
      <rect x={s - 13} y={cy - 37} width="5" height="56" rx="2" fill={C.gold} opacity="0.8" />
    </svg>
  );

  if (label === "합판") return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      {[0, 10, 20, 30, 40, 50].map((y, i) => (
        <rect key={i} x="12" y={cy - 32 + y} width={s - 24} height="8" rx="1"
          fill={C.deepGreen} opacity={0.1 + i * 0.03} stroke={C.deepGreen} strokeWidth="0.7" />
      ))}
      <rect x={s - 22} y={cy - 32} width="10" height="58" rx="1"
        fill={C.deepGreen} opacity="0.25" stroke={C.deepGreen} strokeWidth="0.8" />
      {[0, 10, 20, 30, 40, 50].map((y, i) => (
        <line key={i} x1={s - 22} y1={cy - 32 + y} x2={s - 12} y2={cy - 32 + y}
          stroke={C.gold} strokeWidth="0.5" opacity="0.5" />
      ))}
    </svg>
  );

  if (label === "석고보드") return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      {[0, 12, 24, 36].map((y, i) => (
        <rect key={i} x="12" y={cy - 26 + y} width={s - 24} height="10" rx="1"
          fill={C.deepGreen} opacity={0.08 + i * 0.02} stroke={C.deepGreen} strokeWidth="0.7" />
      ))}
      <rect x="10" y={cy - 28} width="6" height="50" rx="1" fill="#4A90D9" opacity="0.7" />
      <rect x="10" y={cy - 28} width={s - 20} height="50" rx="2"
        fill="none" stroke={C.deepGreen} strokeWidth="1" opacity="0.5" />
    </svg>
  );

  if (label === "도어") return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <rect x={cx - 35} y={cy - 55} width="70" height="108" rx="4"
        fill={C.deepGreen} opacity="0.08" stroke={C.deepGreen} strokeWidth="2" />
      <rect x={cx - 29} y={cy - 48} width="58" height="34" rx="2"
        fill="none" stroke={C.deepGreen} strokeWidth="1.2" opacity="0.5" />
      <rect x={cx - 29} y={cy - 10} width="58" height="54" rx="2"
        fill="none" stroke={C.deepGreen} strokeWidth="1.2" opacity="0.5" />
      <circle cx={cx + 20} cy={cy + 16} r="5" fill={C.gold} opacity="0.9" />
      <rect x={cx + 14} y={cy + 15} width="12" height="3" rx="1.5" fill={C.gold} opacity="0.9" />
    </svg>
  );

  if (label === "창호") return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <rect x="10" y={cy - 42} width={s - 20} height="82" rx="3"
        fill="none" stroke={C.deepGreen} strokeWidth="2.5" />
      <line x1={cx} y1={cy - 42} x2={cx} y2={cy + 40} stroke={C.deepGreen} strokeWidth="2.5" />
      <line x1="10" y1={cy - 4} x2={s - 10} y2={cy - 4} stroke={C.deepGreen} strokeWidth="1.8" />
      {([[12, cy - 40, cx - 14, 41], [cx + 2, cy - 40, cx - 14, 41],
      [12, cy - 2, cx - 14, 38], [cx + 2, cy - 2, cx - 14, 38]] as number[][]).map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="1"
          fill={C.deepGreen} opacity="0.06" />
      ))}
      <rect x={cx - 4} y={cy + 8} width="8" height="3" rx="1.5" fill={C.deepGreen} opacity="0.7" />
    </svg>
  );

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <path d={`M${cx - 28},${cy + 38} L${cx - 28},${cy - 8} L${cx - 24},${cy - 8} L${cx - 24},${cy - 32} L${cx - 18},${cy - 32} L${cx - 18},${cy - 8} L${cx - 12},${cy - 8} L${cx - 12},${cy - 35} L${cx - 6},${cy - 35} L${cx - 6},${cy - 8} L${cx},${cy - 8} L${cx},${cy - 30} L${cx + 6},${cy - 30} L${cx + 6},${cy + 4} L${cx + 14},${cy + 4} L${cx + 14},${cy + 30} Q${cx + 14},${cy + 40} ${cx + 4},${cy + 40} Q${cx - 16},${cy + 40} ${cx - 28},${cy + 38} Z`}
        fill={C.deepGreen} opacity="0.12" stroke={C.deepGreen} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════
// SCENE 3 — 자재 입고 + ALL IN ONE
// ═══════════════════════════════════════════════════════════
const MATS = [
  { label: "각재 부터", category: "기초자재", from: { x: -1000, y: -400 }, gold: false, dir: "right" },
  { label: "합판", category: "기초자재", from: { x: 1000, y: -200 }, gold: false, dir: "right" },
  { label: "석고보드", category: "내장자재", from: { x: -1000, y: 200 }, gold: false, dir: "right" },
  { label: "도어", category: "마감자재", from: { x: 1000, y: 400 }, gold: true, dir: "left" },
  { label: "창호", category: "마감자재", from: { x: -800, y: -500 }, gold: true, dir: "left" },
  { label: "장갑 까지", category: "안전자재", from: { x: 800, y: 500 }, gold: false, dir: "left" },
];

const CARD_H = 210;
const CARD_W = 280;
const STACK_OFFSET_X = 18;
const STACK_OFFSET_Y = 12;

function stackPos(i: number, total: number) {
  const centerX = -(total - 1) * STACK_OFFSET_X / 2;
  const centerY = -(total - 1) * STACK_OFFSET_Y / 2;
  return {
    x: centerX + i * STACK_OFFSET_X,
    y: centerY + i * STACK_OFFSET_Y,
  };
}

function Scene3_AllInOne() {
  console.log("Rendering Scene 3: All-In-One (6.5~16.5s)");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const TOTAL = f(10.0);
  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  const MAT_INTERVAL = f(0.35);
  const lastMatLand = f(0.2) + (MATS.length - 1) * MAT_INTERVAL + 12;

  const stackOut = interpolate(
    frame,
    [lastMatLand + f(3.9), lastMatLand + f(6.5)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const bgTransition = interpolate(
    frame, [lastMatLand + f(5.8), lastMatLand + f(6.5)], [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const allInOneOpacity = interpolate(
    frame,
    [lastMatLand + f(5.0), lastMatLand + f(6.0)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const lightFlicker = interpolate(Math.sin(frame * 0.3), [-1, 1], [0.85, 1.0]);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <OffthreadVideo
        src={staticFile("scene3.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />
      <SceneOverlay />

      {/* SVG 창고 배경 */}
      <AbsoluteFill>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
          <rect width="1920" height="1080"
            fill={`rgb(${interpolate(bgTransition, [0, 1], [42, 10])},${interpolate(bgTransition, [0, 1], [61, 20])},${interpolate(bgTransition, [0, 1], [48, 16])})`} />
          {[-6, -4, -2, 0, 2, 4, 6].map((i) => (
            <line key={`bv${i}`} x1={960 + i * 180} y1={520} x2={960 + i * 600} y2={1080}
              stroke="#C9A84C" strokeWidth="0.4" opacity="0.12" />
          ))}
          {[0.1, 0.3, 0.5, 0.7, 0.9].map((t, i) => {
            const y = 520 + t * 560, spread = t * 1200;
            return <line key={`bh${i}`} x1={960 - spread} y1={y} x2={960 + spread} y2={y}
              stroke="#C9A84C" strokeWidth="0.4" opacity="0.1" />;
          })}
          <line x1="0" y1="180" x2="1920" y2="180" stroke="#C9A84C" strokeWidth="0.6" opacity="0.2" />
          {[200, 480, 760, 1040, 1320, 1600, 1880].map((x, i) => (
            <line key={i} x1={x} y1="0" x2={x} y2="220" stroke="#C9A84C" strokeWidth="0.5" opacity="0.12" />
          ))}
          <rect x="0" y="180" width="48" height="900" fill="#0A1E14" opacity="0.8" />
          <rect x="1872" y="180" width="48" height="900" fill="#0A1E14" opacity="0.8" />
          <rect x="44" y="180" width="3" height="900" fill="#C9A84C" opacity="0.25" />
          <rect x="1873" y="180" width="3" height="900" fill="#C9A84C" opacity="0.25" />
          {[320, 640, 960, 1280, 1600].map((x, i) => {
            const flick = i % 2 === 0 ? lightFlicker : 1;
            return (
              <g key={i}>
                <rect x={x - 30} y="175" width="60" height="8" rx="2" fill="#E8C97A" opacity={0.4 * flick} />
                <ellipse cx={x} cy="200" rx="160" ry="80" fill="#E8C97A" opacity={0.04 * flick} />
              </g>
            );
          })}
          <rect width="1920" height="1080" fill={`rgba(18,54,40,${interpolate(bgTransition, [0, 1], [0, 0.65])})`} />
        </svg>
      </AbsoluteFill>

      {/* 자재 날아와서 쌓이기 */}
      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        {MATS.map((mat, i) => {
          const startFrame = f(0.2) + i * MAT_INTERVAL;
          const p = spring({ frame: frame - startFrame, fps, config: { damping: 14, stiffness: 90, mass: 1.2 } });
          const dest = stackPos(i, MATS.length);
          const curX = interpolate(p, [0, 1], [mat.from.x, dest.x]);
          const curY = interpolate(p, [0, 1], [mat.from.y, dest.y]);
          const landed = Math.max(0, frame - startFrame - 12);
          const bounce = spring({ frame: landed, fps, config: { damping: 6, stiffness: 260, mass: 0.4 } });
          const scl = interpolate(bounce, [0, 1], [1.2, 1]);
          const exitX = i % 2 === 0
            ? interpolate(stackOut, [0, 1], [0, -1600],
              {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
                easing: Easing.in(Easing.quad)
              })
            : interpolate(stackOut, [0, 1], [0, 1600],
              {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
                easing: Easing.in(Easing.quad)
              });
          const exitOpacity = interpolate(stackOut, [0, 1], [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const leaderStartMap = [
            lastMatLand + f(0.3),
            lastMatLand + f(0.3),
            lastMatLand + f(0.3),
            lastMatLand + f(0.3),
            lastMatLand + f(0.9),
            lastMatLand + f(1.9),
          ];
          const leaderStart = leaderStartMap[i];
          const leaderDuration = i === 4 ? f(1.2) : f(0.25);
          const leaderProgress = interpolate(
            frame, [leaderStart, leaderStart + leaderDuration], [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          ) * (1 - stackOut);
          const labelStart = i === 4 ? leaderStart + f(0.8) : leaderStart + f(0.1);
          const labelChars = Math.floor(
            interpolate(
              frame,
              [labelStart, labelStart + mat.label.length * 3],
              [0, mat.label.length],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          );
          const isRight = mat.dir === "right";
          const LINE_LEN = i === 4 ? 320 : 110;
          const startX = isRight ? CARD_W : 0;
          const startY = CARD_H / 2;
          const bendX = isRight ? CARD_W + 50 : -50;
          const endX = isRight ? CARD_W + LINE_LEN : -LINE_LEN;
          const groupIndex = i % 3;
          const endY = startY + (groupIndex - 1) * 130;
          const textAnchor = isRight ? "start" : "end";
          const textX = isRight ? endX + 8 : endX - 8;

          return (
            <div key={i} style={{
              position: "absolute",
              transform: `translate(${curX + exitX}px, ${curY}px) scale(${scl})`,
              opacity: interpolate(p, [0, 0.08], [0, 1]) * exitOpacity,
              zIndex: i,
            }}>
              <div style={{
                width: CARD_W, height: CARD_H,
                borderRadius: 12,
                background: C.matCard,
                border: `2px solid ${C.gold}88`,
                boxShadow: mat.gold
                  ? `0 6px 28px rgba(0,0,0,0.5), 0 0 18px ${C.gold}44, 4px 4px 0 ${C.gold}33`
                  : `0 6px 24px rgba(0,0,0,0.45), 4px 4px 0 rgba(0,0,0,0.25)`,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                overflow: "hidden", position: "relative",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `${C.gold}99` }} />
                <MatIcon label={mat.label} size={150} />
              </div>

              <svg style={{ position: "absolute", top: 0, left: 0, overflow: "visible", pointerEvents: "none" }}
                width={CARD_W} height={CARD_H}>
                <circle cx={startX} cy={startY} r="4"
                  fill={C.white} opacity={leaderProgress} />
                <polyline
                  points={`${startX},${startY} ${bendX},${startY} ${endX},${endY}`}
                  fill="none"
                  stroke={C.white}
                  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  strokeDasharray={`${leaderProgress * 200} 200`}
                  opacity={leaderProgress * 0.9} />
                {leaderProgress > (i === 4 ? 0.95 : 0.8) && (
                  <circle cx={endX} cy={endY} r="3"
                    fill={C.white} opacity={leaderProgress} />
                )}
                {leaderProgress > (i === 4 ? 0.85 : 0.6) && (
                  <text
                    x={textX} y={endY - 6}
                    textAnchor={textAnchor}
                    dominantBaseline="auto"
                    fontFamily="'Pretendard', sans-serif"
                    fontSize={FS.leader} fontWeight="700"
                    fill={C.white}
                    opacity={leaderProgress}
                  >
                    {mat.label.slice(0, labelChars)}
                  </text>
                )}
                {leaderProgress > 0.9 && (
                  <text
                    x={textX} y={endY + 14}
                    textAnchor={textAnchor}
                    dominantBaseline="auto"
                    fontFamily="'Pretendard', sans-serif"
                    fontSize="14" fontWeight="600"
                    fill={mat.gold ? C.gold : C.white}
                    opacity={leaderProgress * 0.6}
                  >
                    [{mat.category}]
                  </text>
                )}
              </svg>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* ALL IN ONE 오버레이 */}
      <AbsoluteFill style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        opacity: allInOneOpacity, pointerEvents: "none",
      }}>
        <div style={{
          fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.allInOne, color: C.white,
          letterSpacing: "0.05em", textShadow: `0 4px 60px rgba(0,0,0,0.9), 0 0 40px ${C.gold}33`,
        }}>
          모든 자재를 한번에
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ═══════════════════════════════════════════════════════════
// SCENE 4 — AI 견적 + 재단 최적화
// ═══════════════════════════════════════════════════════════
const TERMINAL_LINES = [
  { text: "> AI 견적 시스템 v2.0 초기화...", color: C.gray, delay: 0 },
  { text: "  각재 38×89        ₩47,500 / 속", color: "#F3F3F3", delay: f(0.5) },
  { text: "  석고보드 9.5T     ₩4,200 / 장", color: "#F3F3F3", delay: f(0.9) },
  { text: "  OSB합판 11T       ₩18,900 / 장", color: "#F3F3F3", delay: f(1.3) },
  { text: "  방화문 (단열)     ₩215,000 / 짝", color: "#F3F3F3", delay: f(1.7) },
  { text: "  창호 (시스템)     ₩380,000 / 짝", color: "#F3F3F3", delay: f(2.1) },
  { text: "> 수량 자동 산출 중...", color: C.gold, delay: f(2.5) },
  { text: "✓ 견적 완료  합계 ₩2,847,500", color: C.termGreen, delay: f(3.0) },
];

const CUT_LINES = [
  { x1: 0, y1: 170, x2: 680, y2: 170 },
  { x1: 0, y1: 348, x2: 680, y2: 348 },
  { x1: 286, y1: 0, x2: 286, y2: 170 },
  { x1: 496, y1: 0, x2: 496, y2: 170 },
  { x1: 358, y1: 170, x2: 358, y2: 348 },
  { x1: 269, y1: 348, x2: 269, y2: 480 },
];

const CUT_RECTS = [
  { x: 3, y: 3, w: 278, h: 160 },
  { x: 290, y: 3, w: 200, h: 160 },
  { x: 500, y: 3, w: 177, h: 160 },
  { x: 3, y: 173, w: 349, h: 170 },
  { x: 362, y: 173, w: 315, h: 170 },
  { x: 3, y: 351, w: 262, h: 126 },
  { x: 272, y: 351, w: 405, h: 126 },
];

function TypingText({ text, color, startFrame }: { text: string; color: string; startFrame: number }) {
  const frame = useCurrentFrame();
  const chars = Math.min(text.length, Math.floor(Math.max(0, frame - startFrame) / 1.5));
  const showCursor = chars < text.length && frame > startFrame;
  return (
    <div style={{ fontFamily: "'Courier New', monospace", fontSize: FS.terminal, color, letterSpacing: "0.04em", whiteSpace: "pre", lineHeight: 1.7 }}>
      {text.slice(0, chars)}
      {showCursor && <span style={{ opacity: frame % 18 < 9 ? 1 : 0, color: C.gold }}>█</span>}
    </div>
  );
}

function LiveCuttingDiagram({ offsetFrame = 0 }: { offsetFrame?: number }) {
  const frame = useCurrentFrame();
  const adjustedFrame = frame - offsetFrame;
  const W = 700, H = 320;
  const rectOpacity = interpolate(adjustedFrame, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      <rect x="0" y="0" width={W} height={H} rx="4" fill="#F5F2EA" stroke={C.deepGreen} strokeWidth="2" strokeOpacity="0.4" />
      {CUT_RECTS.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx="2"
          fill={C.cream} stroke={C.deepGreen} strokeWidth="0.5" strokeOpacity="0.2"
          opacity={rectOpacity} />
      ))}
      {CUT_LINES.map((line, i) => {
        const lineStart = f(0.3) + i * f(0.12);
        const progress = interpolate(adjustedFrame, [lineStart, lineStart + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <line key={i}
            x1={line.x1} y1={line.y1}
            x2={line.x1 + (line.x2 - line.x1) * progress}
            y2={line.y1 + (line.y2 - line.y1) * progress}
            stroke={C.deepGreen} strokeWidth="2" strokeLinecap="round" opacity="0.8"
          />
        );
      })}
    </svg>
  );
}

function Scene4_AI() {
  console.log("Rendering Scene 4: AI (16~25.5s)");
  const frame = useCurrentFrame();
  const TOTAL = f(9.5);
  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;

  const termOpacity = interpolate(frame, [0, 8, f(4.8), f(5.2)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const diagramOpacity = interpolate(frame, [f(5.0), f(5.4), f(9.0), f(9.4)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const statsOpacity = interpolate(frame, [f(6.5), f(7.0)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const cutCount = Math.floor(interpolate(frame, [f(6.5), f(8.0)], [0, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const cost = Math.floor(interpolate(frame, [f(6.5), f(8.0)], [0, 18000], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }));
  const util = Math.floor(interpolate(frame, [f(6.5), f(8.0)], [0, 94], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  const COLS = 10;
  const matrixCols = Array.from({ length: COLS }, (_, i) => {
    const speed = 1.4 + (i % 4) * 0.7;
    const y = ((frame * speed + i * 55) % 1300) - 150;
    return { x: 800 + (i / COLS) * 1120 + 20, y, digits: "9182736450192837465019283746".slice(i % 10, i % 10 + 22) };
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, background: C.cream }}>
      <div style={{ position: "absolute", right: 0, top: 0, width: "70%", height: "100%", background: "#152B1E" }} />
      {matrixCols.map((col, i) => (
        <div key={i} style={{ position: "absolute", left: col.x, top: col.y, fontFamily: "'Courier New', monospace", fontSize: 12, color: `${C.lightGreen}28`, lineHeight: 1.5, whiteSpace: "pre", userSelect: "none" }}>
          {col.digits.split("").join("\n")}
        </div>
      ))}

      <AbsoluteFill style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
        <div style={{ flex: "0 0 30%", paddingLeft: 100, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <GoldLabel style={{ marginBottom: 20 }}>AI POWERED</GoldLabel>
          <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.title1, color: C.deepGreen, lineHeight: 1.2 }}>견적부터</div>
          <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.title1, color: C.deepGreen, lineHeight: 1.2 }}>재단까지</div>
          <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.title1, color: C.gold, lineHeight: 1.2 }}>AI가</div>
        </div>

        <div style={{ flex: 1, paddingLeft: 60, paddingRight: 80, position: "relative", height: "100%", display: "flex", alignItems: "center" }}>
          <div style={{ opacity: termOpacity, position: "absolute", width: "calc(100% - 140px)" }}>
            <div style={{ background: "rgba(2,10,6,0.95)", border: `1px solid ${C.gold}55`, borderRadius: 14, overflow: "hidden", boxShadow: `0 0 60px ${C.gold}22` }}>
              <div style={{ background: `${C.midGreen}dd`, padding: "12px 20px", borderBottom: `1px solid ${C.gold}33`, display: "flex", alignItems: "center", gap: 8 }}>
                {["#FF5F57", "#FFBD2E", "#28CA41"].map((c, i) => (
                  <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
                ))}
                <span style={{ marginLeft: 12, fontFamily: "'Courier New', monospace", fontSize: 12, color: C.gray }}>daesan-ai-estimate — bash</span>
              </div>
              <div style={{ padding: "24px 28px" }}>
                {TERMINAL_LINES.map((line, i) => (
                  <TypingText key={i} text={line.text} color={line.color} startFrame={line.delay} />
                ))}
              </div>
            </div>
          </div>

          <div style={{
            opacity: diagramOpacity,
            position: "absolute",
            width: "calc(100% - 60px)",
            display: "flex",
            flexDirection: "column",
          }}>
            <GoldLabel style={{ marginBottom: 10, color: C.goldLight }}>
              재단 도면 — 실시간 생성 중
            </GoldLabel>

            <div style={{
              width: "100%",
              border: `1.5px solid ${C.gold}55`,
              borderRadius: 10,
              overflow: "hidden",
            }}>
              <LiveCuttingDiagram offsetFrame={f(5.0)} />
            </div>

            <div style={{
              marginTop: 8,
              fontFamily: "'Courier New', monospace",
              fontSize: FS.url,
              color: C.gray,
            }}>
              1800×900 판재 · 7개 부품 자동 배치
            </div>

            <div style={{
              opacity: statsOpacity,
              marginTop: 14,
              display: "flex",
              gap: 12,
              width: "100%",
            }}>
              {[
                { label: "재단 횟수", value: `${cutCount}회`, color: C.white },
                { label: "재단 비용", value: `₩${cost.toLocaleString()}`, color: C.gold },
                { label: "활용률", value: `${util}%`, color: C.termGreen },
              ].map((item) => (
                <div key={item.label} style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${C.gold}33`,
                  borderRadius: 10,
                  padding: "14px 16px",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: FS.label, color: C.gray, marginBottom: 8 }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: FS.stat, color: item.color, fontFamily: "'Black Han Sans', sans-serif" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              fontFamily: "'Courier New', monospace",
              fontSize: FS.url,
              color: C.gold,
              opacity: statsOpacity * 0.65,
              marginTop: 8,
            }}>
              kangho-jun.github.io/woodcutter_v4
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ═══════════════════════════════════════════════════════════
// SCENE 5 — 발주서 체크리스트
// ═══════════════════════════════════════════════════════════
const ORDER_ITEMS = [
  { name: "각재 38×89", qty: "50속", highlight: false },
  { name: "석고보드 9.5T", qty: "200장", highlight: false },
  { name: "방화문 (단열)", qty: "12짝", highlight: false },
  { name: "도어", qty: "5짝", highlight: false },
  { name: "시스템 창호", qty: "8짝", highlight: true },
  { name: "작업용 장갑", qty: "20켤레", highlight: false },
];

function Scene5_Order() {
  console.log("Rendering Scene 5: Order (25~29.5s)");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const TOTAL = f(4.5);
  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;
  const btnOpacity = interpolate(frame, [f(2.5), f(3.0)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, background: C.cream }}>
      <OffthreadVideo
        src={staticFile("scene5.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        muted
      />
      <SceneOverlay />
      <div style={{ position: "absolute", left: 80, top: "10%", width: 2, height: "80%", background: `linear-gradient(180deg, transparent, ${C.gold}, transparent)` }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
        <div style={{ flex: "0 0 30%", paddingLeft: 120, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <GoldLabel style={{ marginBottom: 20 }}>ONE ORDER</GoldLabel>
          <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 60, color: C.deepGreen, lineHeight: 1.2 }}>모든 자재를</div>
          <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 60, color: C.gold, lineHeight: 1.2 }}>한 번에</div>
        </div>

        <div style={{ flex: 1, paddingRight: 80 }}>
          <div style={{ background: C.white, borderRadius: 16, border: `1px solid #E0DDD5`, overflow: "hidden", boxShadow: "0 20px 60px rgba(18,54,40,0.12)" }}>
            <div style={{ background: C.deepGreen, padding: "18px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "'Pretendard', sans-serif", fontSize: FS.label, color: C.gold, letterSpacing: "0.2em", marginBottom: 4 }}>발주서</div>
                <div style={{ fontFamily: "'Pretendard', sans-serif", fontSize: 11, color: "#9BB8A8" }}>주문번호 DS-2026-0312</div>
              </div>
              <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.body, color: C.gold }}>DAESAN</div>
            </div>

            <div style={{ padding: "12px 28px", borderBottom: "1px solid #F0EDE5", display: "flex", gap: 16 }}>
              <span style={{ fontFamily: "'Pretendard', sans-serif", fontSize: FS.label, color: C.gray, minWidth: 48 }}>현장명</span>
              <span style={{ fontFamily: "'Pretendard', sans-serif", fontSize: FS.label, fontWeight: 700, color: C.deepGreen }}>서울 마포구 ○○아파트 리모델링</span>
            </div>

            {ORDER_ITEMS.map((item, i) => {
              const checkStart = f(0.5) + i * f(0.25);
              const checkP = spring({ frame: frame - checkStart, fps, config: { damping: 20, stiffness: 140 } });
              const checked = checkP > 0.3;
              return (
                <div key={i} style={{
                  padding: "14px 28px",
                  borderBottom: i < ORDER_ITEMS.length - 1 ? "1px solid #F0EDE5" : "none",
                  display: "flex", alignItems: "center", gap: 16,
                  background: item.highlight ? `${C.gold}0A` : "transparent",
                  opacity: interpolate(checkP, [0, 0.1], [0.3, 1]),
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 5, flexShrink: 0,
                    background: checked ? C.deepGreen : "transparent",
                    border: `2px solid ${checked ? C.deepGreen : "#D0CEC6"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {checked && <span style={{ color: C.gold, fontSize: 13, fontWeight: 700 }}>✓</span>}
                  </div>
                  <span style={{ fontFamily: "'Pretendard', sans-serif", fontSize: FS.orderItem, fontWeight: item.highlight ? 700 : 400, color: C.deepGreen, flex: 1 }}>
                    {item.name}
                  </span>
                  {item.highlight ? (
                    <div style={{ fontFamily: "'Pretendard', sans-serif", fontSize: FS.orderItem, fontWeight: 700, color: C.gold, background: `${C.gold}18`, border: `1.5px solid ${C.gold}66`, padding: "4px 14px", borderRadius: 6 }}>
                      {item.qty}
                    </div>
                  ) : (
                    <span style={{ fontFamily: "'Pretendard', sans-serif", fontSize: FS.orderItem, color: C.gray }}>{item.qty}</span>
                  )}
                </div>
              );
            })}

            <div style={{ padding: "18px 28px", borderTop: `2px solid ${C.deepGreen}22` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontFamily: "'Pretendard', sans-serif", fontSize: FS.sub, color: C.gray }}>총 6개 품목</span>
                <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.body, color: C.deepGreen }}>₩2,847,500</span>
              </div>
              <div style={{ opacity: btnOpacity, background: C.gold, borderRadius: 10, padding: "15px 0", textAlign: "center" }}>
                <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.body, color: C.white }}>
                  발주 1회 · 전품목 일괄 배송
                </span>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ═══════════════════════════════════════════════════════════
// SCENE 6 — 엔딩
// ═══════════════════════════════════════════════════════════
function Scene6_End() {
  console.log("Rendering Scene 6: Ending (29~33.5s)");
  const frame = useCurrentFrame();
  const TOTAL = f(4.5);
  const fadeIn = useSceneFadeIn(15);
  const fadeOut = useSceneFadeOut(TOTAL, 15);
  const sceneOpacity = fadeIn * fadeOut;
  const sweepProgress = interpolate(
    frame, [f(3.0), f(4.2)], [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }
  );
  const sweepX = interpolate(sweepProgress, [0, 1], [-800, 1200]);
  const glowScale = interpolate(frame, [0, f(2)], [0.4, 1.3], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      <AbsoluteFill style={{ background: "#0D2218" }} />
      <div style={{ position: "absolute", width: 800, height: 800, borderRadius: "50%", background: `radial-gradient(circle, ${C.gold}14 0%, transparent 65%)`, top: "50%", left: "50%", transform: `translate(-50%, -50%) scale(${glowScale})` }} />
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ position: "absolute", top: `${i * 14}%`, left: 0, right: 0, height: 1, background: C.white, opacity: 0.025, transform: `rotate(-12deg) translateY(${i * 24}px)` }} />
      ))}

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...useFadeUp(5, 20), marginBottom: 20 }}>
          <Img src={staticFile("logo-new.png")} style={{ width: 140, height: 140, objectFit: "contain", borderRadius: "50%", filter: `drop-shadow(0 0 24px ${C.gold}66)` }} />
        </div>
        <div style={{ ...useFadeIn(18, 20), width: 80, height: 1, background: C.gold, opacity: 0.5, marginBottom: 28 }} />
        <div style={{ ...useFadeUp(22, 18), fontFamily: "'Black Han Sans', sans-serif", fontSize: 46, color: C.white, textAlign: "center" }}>
          건축 자재 업계의
        </div>
        <div style={{ ...useFadeUp(30, 18), fontFamily: "'Black Han Sans', sans-serif", fontSize: FS.ending, color: C.gold, textAlign: "center", textShadow: `0 0 40px ${C.gold}55`, position: "relative", marginBottom: 8 }}>
          쿠팡
          <div style={{ ...useFadeIn(38, 12), position: "absolute", bottom: -4, left: "8%", right: "8%", height: 3, borderRadius: 2, background: C.gold }} />
        </div>
        <div style={{ ...useFadeUp(40, 18), fontFamily: "'Black Han Sans', sans-serif", fontSize: 38, color: C.white, textAlign: "center", marginBottom: 36, opacity: 0.9 }}>
          건자재 유통의 새 기준
        </div>
        <div style={{ ...useFadeIn(65, 22), marginTop: 24, fontFamily: "'Pretendard', sans-serif", fontSize: FS.url, color: C.gray, letterSpacing: "0.2em" }}>
          www.daesan.co.kr
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          transform: `translateX(${sweepX}px) rotate(-35deg)`,
          transformOrigin: "center center",
        }}>
          {/* 넓은 빛 */}
          <div style={{
            position: "absolute",
            left: "30%", top: "-50%",
            width: 300, height: "200%",
            background: `linear-gradient(90deg, transparent, rgba(201,168,76,0.06), rgba(201,168,76,0.12), rgba(255,255,255,0.08), rgba(201,168,76,0.06), transparent)`,
          }} />
          {/* 날카로운 핵심 선 */}
          <div style={{
            position: "absolute",
            left: "45%", top: "-50%",
            width: 3, height: "200%",
            background: `linear-gradient(180deg, transparent, rgba(201,168,76,0.6), rgba(255,255,255,0.4), rgba(201,168,76,0.6), transparent)`,
          }} />
          {/* 보조 선 */}
          <div style={{
            position: "absolute",
            left: "52%", top: "-50%",
            width: 1, height: "200%",
            background: `linear-gradient(180deg, transparent, rgba(255,255,255,0.2), transparent)`,
          }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// ═══════════════════════════════════════════════════════════
// MAIN COMPOSITION
// ═══════════════════════════════════════════════════════════
export const config = {
  durationInFrames: 1005,
  fps: 30,
  width: 1920,
  height: 1080,
};

export const DaesanIntro: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.cream }}>
      <Sequence from={0} durationInFrames={f(7.0)} style={{ zIndex: 1 }}> <Scene1_Tradition /> </Sequence>
      <Sequence from={f(6.5)} durationInFrames={f(10.0)} style={{ zIndex: 2 }}> <Scene3_AllInOne />   </Sequence>
      <Sequence from={f(16.0)} durationInFrames={f(9.5)} style={{ zIndex: 3 }}> <Scene4_AI />         </Sequence>
      <Sequence from={f(25.0)} durationInFrames={f(4.5)} style={{ zIndex: 4 }}> <Scene5_Order />      </Sequence>
      <Sequence from={f(29.0)} durationInFrames={f(4.5)} style={{ zIndex: 5 }}> <Scene6_End />        </Sequence>
    </AbsoluteFill>
  );
};
