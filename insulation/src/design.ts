// ============================================
// INSULATION Design Tokens — design_walletvy.md 기반
// ============================================

export const C = {
  // Primary — Pink/White
  pinkBg: '#FFD1CB',    // 메인 배경 (인트로/아웃트로)
  grayBg: '#EAEAEA',    // 시스템 전환 배경 (중반부)
  white: '#FFFFFF',     // UI 베이스 (카드, 블록)

  // Text
  charcoal: '#333333',  // 메인 텍스트/금액
  metaGray: '#888888',  // 서브 텍스트/메타

  // Accent — Coral gradient (압출법 강조)
  coral: '#FF8A8A',
  coralMid: '#FFA366',
  coralEnd: '#FF7396',
  coralGradient: 'linear-gradient(135deg, #FF8A8A 0%, #FFA366 50%, #FF7396 100%)',
};

export const FS = {
  HERO:   160,
  XLARGE: 120,
  LARGE:   80,
  MEDIUM:  56,
  SMALL:   32,
  BODY:    24,
  SUB:     20,
  LABEL:   18,
};

// Corner Radius / Shadow 토큰 (design_walletvy.md 1.3)
export const RADIUS = {
  frame: 40,
  card: 20,
};

export const SHADOW = {
  float: '0px 10px 30px rgba(0, 0, 0, 0.06)',
};

export const FONT = "'Pretendard', 'Inter', sans-serif";

// 공용 이징 (design_walletvy.md 3.1)
export const EASE_OUT = [0.25, 1, 0.5, 1] as const;

// 회사소개_v2 엔딩 전용 토큰 — 기존 walletvy 토큰과 분리
export const ENDING_C = {
  darkBg: '#0D2218',
  gold: '#C9A84C',
  cream: '#F8F5EE',
  deepGreen: '#123628',
  charcoal: '#1A1A1A',
};

export const FONT2 = {
  korean: '"Pretendard", "Apple SD Gothic Neo", sans-serif',
  english: '"Inter", Arial, sans-serif',
};

export const FS3 = {
  HERO: 36,
  HEADER: 24,
  BODY: 20,
  LABEL: 16,
};
