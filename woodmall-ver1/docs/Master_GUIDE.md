# MasterTemplate 사용 가이드
> 브랜드 영상 자동 생성 파이프라인 v1.0

---

## 📁 파일 구조

```
src/
├── MasterTemplate.tsx      ← 🎬 메인 조립 파일 (여기서 타이밍 조정)
├── design.ts               ← 🎨 색상/폰트 크기 토큰
├── hooks.ts                ← ⚙️  공통 애니메이션 훅
├── effects/
│   └── index.tsx           ← ✨ 재사용 효과 컴포넌트
└── scenes/
    ├── SceneHook.tsx        ← 씬1: 후킹 오프닝
    ├── SceneFeature.tsx     ← 씬2: 기능/상품 소개
    ├── SceneSocial.tsx      ← 씬3: 신뢰/수치
    ├── SceneCTA.tsx         ← 씬4: 혜택/행동유도
    └── SceneEnding.tsx      ← 씬5: 브랜드 엔딩
```

---

## 🚀 새 프로젝트 시작 순서

### 1단계: 씬 내용 수정 (각 씬 파일 상단 수정 구역)

각 씬 파일 최상단의 `// ── ✏️ 수정 구역` 블록만 수정하면 됩니다.

**SceneHook.tsx 예시:**
```tsx
const HOOK_LINES = [
  '아직도 발품 파세요?',        // ← 이 3줄만 바꾸면 됨
  '자재마다 업체가 다 달라요?',
  '견적 받는 데만 일주일?',
];
const MAIN_HEADLINE = '이제 한 곳에서 끝냅니다';
```

### 2단계: 타이밍 조정 (MasterTemplate.tsx)

```tsx
const SCENE_CONFIG = {
  hook:    { start: 0.0,  duration: 6.0 },   // 초 단위로 조정
  feature: { start: 5.5,  duration: 8.0 },
  social:  { start: 13.0, duration: 8.0 },
  cta:     { start: 20.5, duration: 6.0 },
  ending:  { start: 26.0, duration: 5.0 },
};
```

> ⚠️ 크로스페이드: 다음 씬 start = 이전 씬 (start + duration) - 0.5초

### 3단계: Veo 클립 교체

각 씬 파일의 `VIDEO_BG` 변수에 파일명 입력:
```tsx
const VIDEO_BG = 'scene1.mp4';  // ← public 폴더에 있는 파일명
```

ffmpeg 전처리 (필수):
```bash
# 오디오 제거 + 30fps 변환
ffmpeg -i original.mp4 -an -r 30 scene1.mp4
```

---

## 🎨 디자인 토큰 (design.ts)

### 색상
| 변수 | 값 | 용도 |
|---|---|---|
| `C.deepGreen` | #123628 | 메인 배경 |
| `C.gold` | #C9A84C | 강조, CTA |
| `C.cream` | #F8F5EE | 밝은 배경 |
| `C.darkBg` | #0D2218 | 엔딩 배경 |
| `C.white` | #FFFFFF | 기본 텍스트 |
| `C.stoneGray` | #8A9E94 | 보조 텍스트 |

### 폰트 크기
| 변수 | 값 | 용도 |
|---|---|---|
| `FS.HERO` | 160 | 숫자 카운트업 |
| `FS.XLARGE` | 120 | 강조 수치 |
| `FS.LARGE` | 80 | 메인 헤드라인 |
| `FS.MEDIUM` | 56 | 보조 헤드라인 |
| `FS.SMALL` | 32 | 혜택 텍스트 |
| `FS.BODY` | 24 | 본문 |
| `FS.SUB` | 20 | 보조 설명 |
| `FS.LABEL` | 18 | 레이블 |

---

## ✨ 효과 컴포넌트 (effects/index.tsx)

| 컴포넌트 | 설명 | 사용 씬 |
|---|---|---|
| `GoldLabel` | 골드 작은 레이블 | 모든 씬 상단 |
| `GoldLine` | 골드 구분선 | 제목 위아래 |
| `SceneOverlay` | 영상 위 어두운 막 | 영상 배경 씬 |
| `LeftAccentLine` | 왼쪽 세로 골드선 | 좌측 레이아웃 |
| `SweepLight` | 대각선 빛 스윕 | 엔딩 |
| `BubblePop` | 말풍선 팝업 | 후킹 씬 |
| `CardStack` | 카드 순차 등장 | 기능 소개 씬 |
| `GridReveal` | 그리드 순차 등장 | 브랜드/파트너 |
| `TypewriterText` | 터미널 타이핑 | AI/기술 씬 |

---

## 🔧 공통 훅 (hooks.ts)

```tsx
import { useFadeUp, useFadeIn, useSceneFadeIn, useSceneFadeOut, useCountUp, f } from '../hooks';

// 아래서 위로 등장
const style = useFadeUp(10);         // 10프레임 후 등장
const style = useFadeUp(10, 50);     // 50px 아래서 시작

// 투명 → 불투명
const style = useFadeIn(20, 15);     // 20프레임 후, 15프레임 동안

// 씬 전체 페이드인 (0번 프레임 기준)
const opacity = useSceneFadeIn(15);  // 15프레임 동안 페이드인

// 씬 끝 페이드아웃
const opacity = useSceneFadeOut(f(6.0), 15);  // 총 6초 씬, 마지막 15프레임

// 숫자 카운트업
const count = useCountUp(f(1), f(3), 0, 35);  // 1초~3초 동안 0→35

// 초 → 프레임 변환 (30fps)
f(2.5)  // → 75
```

---

## ⚠️ 주의사항

1. **한글 폰트**: 영상 내 텍스트는 영어/숫자만 사용 (Korean font 깨짐)
2. **Veo 클립 전처리**: 오디오 제거(`-an`) + 30fps 변환(`-r 30`) 필수
3. **크로스페이드**: 씬 겹침 0.5초 설정으로 부드러운 전환
4. **DaesanVeo.tsx 패턴 참고**: 이미 검증된 대산 코드 기반

---

## 📋 Claude 기획안 브리프 양식

```
# [브랜드명] 영상 기획안

## 기본 설정
- 브랜드: 
- 슬로건: 
- 총 길이: 
- 색상 방향: (deepGreen / cream 계열)
- 분위기: (프리미엄 / 경쾌 / 신뢰 / 임팩트)

## 씬 구성
씬1(Hook):    [말풍선 3줄] / [메인 헤드라인]
씬2(Feature): [카드 4개] / [타이틀]
씬3(Social):  [수치 3개] / [파트너 목록]
씬4(CTA):     [혜택 4개] / [CTA 버튼 텍스트]
씬5(Ending):  [브랜드명] / [슬로건] / [URL]

## Veo 클립 지시
씬1: [장면 설명]
씬2: [장면 설명]
...
```

---

## 🗂️ 템플릿 vs 생성 파일 구분

### 🔒 템플릿 (절대 수정 금지)
MasterTemplate.tsx
scenes/SceneHook.tsx
scenes/SceneFeature.tsx
scenes/SceneSocial.tsx
scenes/SceneCTA.tsx
scenes/SceneEnding.tsx
effects/index.tsx
hooks.ts
design.ts

### ✏️ 프로젝트마다 교체 (딱 1개)
brief.ts  ← 여기만 수정

---

## 📋 새 프로젝트 워크플로우

1. woodmall-ver1 폴더 복사 → 새 폴더명으로
2. brief.ts 내용만 교체
3. Veo 클립 생성 + 전처리 (ffmpeg)
4. public/ 폴더에 scene1~5.mp4 교체
5. npm run dev 확인
6. npx remotion render

---

## ⚠️ Import 필수 체크리스트 (에러 방지)

씬 파일 생성/수정 시 반드시 확인:

- [ ] `React` import 있는가
- [ ] `spring`, `Easing`, `Img` 사용 시 remotion import에 포함됐는가
- [ ] `C`, `FS` → `../design` import 됐는가
- [ ] `BRIEF` → `../brief` import 됐는가
- [ ] `hooks.ts` 자체 remotion import 있는가
- [ ] `brief.ts` videoBg 파일명이 `public/` 폴더와 일치하는가
- [ ] Veo 클립 전처리 완료됐는가 (오디오 제거 + 30fps)
