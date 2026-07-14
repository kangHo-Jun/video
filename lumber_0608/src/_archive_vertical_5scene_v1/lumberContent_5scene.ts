// ============================================
// 다루끼 선택 가이드 — 세로형 숏폼 콘텐츠 데이터
// 출처: https://daesan-inside.blogspot.com (다루끼 등급/함수율/스팬-단면/방부처리)
// 나레이션 원본은 src/narration.ts 참고 (60초 압축 버전)
// ============================================

export const CONTENT = {
  hook: {
    kicker: '다루끼 하나 고를 때',
    words: ['등급도', '함수율도', '방부처리도'],
    punch: '제각각이면, 몇 년 안에 하자로 돌아옵니다',
    duration: 5.8,
  },
  grade: {
    label: 'GRADE STANDARD',
    title: 'KS 1등급 vs 3등급',
    rows: [
      { crit: '결 방향', g1: '평행 90%↑', g3: '혼합 허용' },
      { crit: '옹이 크기', g1: '15mm ↓', g3: '40mm ↓' },
      { crit: '함수율 편차', g1: '±2%', g3: '±5% ↑' },
      { crit: '장기 처짐', g1: '최소화', g3: '발생 가능' },
    ],
    note: '지붕엔 1등급, 칸막이엔 2·3등급이면 충분',
    duration: 13.9,
  },
  moisture: {
    label: 'MOISTURE CONTROL',
    bigNumber: 15,
    unit: '%',
    desc: '권장 함수율 기준',
    timeline: [
      { time: '6개월', desc: '뒤틀림·갈라짐 시작' },
      { time: '1년', desc: '접합부 이완, 삐걱거림' },
    ],
    note: '현장에선 반드시 측정기로 확인하세요',
    duration: 10.1,
  },
  span: {
    label: 'SPEC GUIDE',
    title: '스팬별 단면 규격',
    rows: [
      { span: '1.5m 이하', size: '45×90mm' },
      { span: '~2.5m', size: '45×120mm' },
      { span: '~3.5m', size: '60×150mm' },
      { span: '3.5m 이상', size: '구조 계산 필요' },
    ],
    duration: 13.0,
  },
  ending: {
    checklistLabel: 'CHECK 5',
    checklistTitle: '이 다섯 가지만 체크하세요',
    checklist: ['육안 검사', '함수율 측정', '등급 표시', '단면 실측', '결 방향'],
    brand: {
      logo: 'logo-new.png',
      name: 'DAESAN.AI',
      tagline: '다루끼 하나도 제대로',
      websiteUrl: 'www.daesan.ai',
    },
    duration: 14.3,
  },
};
