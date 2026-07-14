// ============================================
// 다루끼 선택 가이드 — 세로형 숏폼 콘텐츠 데이터 (3씬 압축판, ~30초)
// 출처: https://daesan-inside.blogspot.com (다루끼 등급/함수율/스팬-단면/방부처리)
// 나레이션 원본은 src/narration.ts 참고
// ============================================

export const CONTENT = {
  hook: {
    kicker: '다루끼 하나 고를 때',
    words: ['등급도', '함수율도', '방부처리도'],
    punch: '제각각이면, 몇 년 안에 하자로 돌아옵니다',
    duration: 5.7,
  },
  standards: {
    label: 'GRADE & SPEC',
    title: 'KS 등급 · 스팬 규격',
    grade: {
      heading: '옹이 크기 기준',
      icon: '🔵',
      maxMm: 40,
      bars: [
        { label: '1등급', value: 15, unit: 'mm', highlight: true },
        { label: '3등급', value: 40, unit: 'mm', highlight: false },
      ],
      note: '결 방향도 1등급은 90%↑ 평행',
    },
    span: {
      heading: '각재 설치 간격',
      icon: '📏',
      valueMm: 300,
      message: '이 숫자 하나만 기억하세요',
    },
    duration: 9.5,
  },
  sag: {
    duration: 7.3,
  },
  checkBrand: {
    moisture: {
      label: 'MOISTURE',
      icon: '💧',
      bigNumber: 15,
      unit: '%',
      desc: '권장 함수율 기준',
      timeline: [
        { pct: 0, time: '시공', desc: '문제 없음' },
        { pct: 55, time: '6개월', desc: '뒤틀림 시작' },
        { pct: 100, time: '1년', desc: '하자 발생' },
      ],
    },
    usageGuide: {
      label: 'USAGE GUIDE',
      title: '함수율별 용도',
      items: [
        { range: '10% 미만', use: '붙박이장용', highlight: false },
        { range: '10~15%', use: '내부 인테리어용', highlight: true },
        { range: '15~20%', use: '야외 건물 뼈대', highlight: false },
      ],
      warning: '반드시 확인하세요',
    },
    brand: {
      logo: 'logo-new.png',
      name: 'DAESAN.AI',
      tagline: '다루끼 하나도 제대로',
      websiteUrl: 'www.daesan.ai',
    },
    duration: 22.6,
  },
};
