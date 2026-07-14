// ============================================
// content.ts — MDF 밀도×휨강도 브랜드 영상 콘텐츠
// 출처: https://daesan-inside.blogspot.com/2026/06/mdf_02146588605.html
// ============================================

export const CONTENT = {
  brand: {
    nameEN: 'DAESAN.AI',
    nameKR: '대산',
    tagline: '밀도를 아는 자재 파트너',
    url: 'www.daesan.ai',
    logo: 'logo-new.png',
  },

  coldOpen: {
    lines: ['선반이, 처집니다.', '문짝이, 휩니다.', '원인은 하나, 밀도입니다.'],
    duration: 4.5,
  },

  densityChart: {
    eyebrow: 'DENSITY × STRENGTH',
    title: '밀도가 휨강도를 결정합니다',
    rows: [
      { name: '일반 MDF', density: '600~750kg/m³', mpa: '20~25MPa', barPct: 0.62 },
      { name: '고밀도 MDF', density: '800~850kg/m³', mpa: '30MPa 이상', barPct: 0.82 },
      { name: 'HDF', density: '900kg/m³ 이상', mpa: '35MPa 초과', barPct: 1.0 },
    ],
    callout: '150kg/m³ 차이 = 휨강도 10MPa+ 차이',
    duration: 8.0,
  },

  caseStudies: {
    eyebrow: 'FIELD EVIDENCE',
    title: '현장이 증명한 밀도 차이',
    cases: [
      {
        place: '거실 선반 1.2m',
        before: '일반 MDF · 6개월 후',
        beforeStat: '5mm+ 처짐',
        after: '고밀도 교체 후',
        afterStat: '2년째 무변형',
      },
      {
        place: '현관 문짝 2m',
        before: '일반 MDF · 1년 후',
        beforeStat: '바닥 쓸림 발생',
        after: '고밀도 교체 후',
        afterStat: '3년째 이상무',
      },
      {
        place: '주방 상판',
        before: '일반 MDF · 습기 노출',
        beforeStat: '팽창 및 처짐',
        after: '고밀도 교체 후',
        afterStat: '안정적 유지',
      },
    ],
    duration: 8.5,
  },

  checklist: {
    eyebrow: 'HOW TO CHECK',
    title: '목수들의 밀도 확인법',
    steps: [
      { no: '01', icon: '⚖️', title: '무게 비교', desc: '900×600×18mm 기준 · 일반 6kg vs 고밀도 7~8kg' },
      { no: '02', icon: '🔍', title: '단면 확인', desc: '촘촘하고 매끄러운 단면일수록 고밀도' },
      { no: '03', icon: '🔨', title: '못 박기 테스트', desc: '저항감이 크고 고정력이 강함' },
    ],
    duration: 7.0,
  },

  cta: {
    eyebrow: 'DAESAN.AI',
    headline: 'AI가 밀도까지 확인해드립니다',
    sub: '고밀도 자재, 데이터로 골라드립니다',
    ctaText: '고밀도 MDF 견적 받기',
    duration: 4.5,
  },

  ending: {
    duration: 5.0,
  },
};
