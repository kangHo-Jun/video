# WOODMALL Remotion 프로젝트 설정 가이드
> 유튜브 영상 → JSON 분석 → Remotion 프로젝트 실행까지 전체 과정

---

## 전체 흐름 요약

```
유튜브 영상
    ↓
YouTube 다운로드 (.mp4)
    ↓
Google AI Studio 영상 분석
    ↓
씬별 JSON 데이터 추출
    ↓
Remotion 프로젝트 생성
    ↓
에이전시 코딩 지시서 전달
    ↓
씬별 코딩 & 완성
```

---

## STEP 1. 유튜브 영상 다운로드

분석할 유튜브 영상을 MP4로 다운로드한다.

- 추천 사이트: `ytdown.com` 또는 유사 다운로드 사이트
- 해상도: **1080p** 권장
- 파일명 예시: `YTDown.com_YouTube_Media_biDzC8jeUtU_001_1080p.mp4`

---

## STEP 2. Google AI Studio 영상 분석

### 접속
- 주소: **aistudio.google.com**
- Google 계정으로 로그인
- **New prompt** 클릭 (일반 채팅 프롬프트)
- 모델 선택: **Gemini 2.5 Pro** 또는 **Gemini 2.0 Flash**

> ⚠️ "Generate video to text" 메뉴가 아닌 일반 프롬프트 입력창에서 진행

### 영상 업로드
- 입력창 옆 📎 첨부 버튼 클릭
- 다운로드한 MP4 파일 업로드

### 분석 프롬프트 (복사해서 사용)

```
이 영상을 씬별로 아주 상세하게 분석해줘.
아래 JSON 형식으로 출력해줘.

{
  "scene": 1,
  "timecode": { "start": "00:00", "end": "00:06" },
  "background": "배경 영상/이미지 상세 설명",
  "text": ["화면에 나오는 텍스트 전부 순서대로"],
  "text_animation": {
    "type": "글자단위/단어단위/문장단위",
    "direction": "위/아래/좌/우/fade",
    "speed": "빠름/보통/느림",
    "duration": "텍스트 완성까지 걸리는 시간(초)"
  },
  "other_animation": "텍스트 외 요소 애니메이션 설명",
  "color": "주요 색상 (hex 코드 포함)",
  "mood": "분위기",
  "camera": "카메라 무브먼트 (줌인/아웃/패닝/고정 등)",
  "audio": "음악/효과음 분위기",
  "transition": "다음 씬으로 넘어가는 방식"
}

텍스트 애니메이션이 있는 씬은 더 자세히:
- 글자/단어 단위로 순서대로 등장하는지
- 등장 방향 (위/아래/좌/우/fade)
- 속도 (빠름/보통/느림)
- 전체 텍스트 완성까지 걸리는 시간(초)

모든 씬을 빠짐없이 분석해줘.
```

### 결과 저장
- AI Studio가 출력한 JSON을 복사
- 텍스트 파일로 저장 (예: `scene_analysis.json`)

> 💡 글자별 애니메이션의 정밀 타이밍은 AI가 100% 정확하게 분석하지 못할 수 있다.
> JSON은 80% 가이드로 활용하고, 세부 타이밍은 에이전시가 영상 보며 구현한다.

---

## STEP 3. Remotion 프로젝트 생성

### 터미널 열기
Mac 기준: `Command + Space` → "터미널" 검색

### 프로젝트 폴더로 이동

```bash
cd '/Users/zart/Library/Mobile Documents/com~apple~CloudDocs/프로젝트/remotion_영상'
```

### Remotion 프로젝트 생성

```bash
npx create-video@latest woodmall-ver1
```

> ⚠️ 폴더명에 한글 사용 불가 — 영문+하이픈만 사용

### 설치 옵션 선택

| 질문 | 선택 |
|---|---|
| Choose a template | **Hello World** (TypeScript 버전) |
| Add TailwindCSS? | **No** |
| Add agent skills? | **No** |
| 라이선스 안내 | **Enter** (그냥 넘어가기) |

### 설치 완료 후 실행

```bash
cd woodmall-ver1
npm i
npm run dev
```

브라우저에서 `http://localhost:3000` 열리면 성공 ✅

---

## STEP 4. 프로젝트 구조 설계

### AI Studio가 만든 웹앱 파일 처리
- AI Studio가 영상 분석 후 React 웹앱을 자동 생성한 경우
- 해당 파일은 **Remotion 프로젝트에 넣지 않는다**
- 웹앱은 디자인/텍스트 레퍼런스로만 활용
- Remotion은 처음부터 새로 구성

### Remotion vs 웹앱 컴포넌트 대체

| 웹앱 (shadcn/framer-motion) | Remotion 대체 |
|---|---|
| `motion` 애니메이션 | `useCurrentFrame()` + `interpolate()` |
| `Button`, `Card` 컴포넌트 | 스타일 입힌 `<div>` |
| 아이콘 (lucide) | SVG 직접 또는 이모지 |
| 스크롤 인터랙션 | 프레임 기반 타이밍으로 변환 |

### 파일 구조

```
src/
├── WoodmallVideo.tsx     ← 메인 컴포지션 (씬 조립)
├── design.ts             ← 색상/폰트 상수
├── Scene01.tsx ~ Scene15.tsx  ← 씬별 독립 파일
```

### design.ts 기본 구조

```ts
export const C = {
  GREEN:       '#2ECC71',
  WHITE:       '#FFFFFF',
  BLACK:       '#1A1A1A',
  LIGHT_GREEN: '#A8E6CF',
  GRAY:        '#333333',
};

export const FS = {
  SMALL:  32,
  MEDIUM: 56,
  LARGE:  80,
  XLARGE: 120,
};
```

---

## STEP 5. 에이전시 코딩 지시서 전달

### 지시서 구성 항목
- 프로젝트 개요 (해상도/fps/총 길이/씬 수)
- 파일 구조 설계
- design.ts 상수 정의
- Remotion 핵심 규칙
- 씬별 타이밍 차트
- 씬별 상세 스펙 (배경/텍스트/애니/색상/카메라/오디오/전환)

### 에이전시 작업 순서
1. `design.ts` 먼저 생성
2. `Scene01.tsx` ~ `Scene15.tsx` 순서대로 생성
3. 씬 완성마다 `WoodmallVideo.tsx`에 `<Sequence>` 추가
4. 로컬 미리보기(`npm run dev`)로 확인 후 다음 씬 진행

---

## 핵심 주의사항

| 항목 | 내용 |
|---|---|
| 한글 폰트 | Remotion에서 한글 렌더링 불가 — 인비디오 텍스트는 영어만 |
| 폴더명 | 한글 폴더명으로 프로젝트 생성 불가 — 영문 사용 |
| 웹앱 파일 | AI Studio 생성 웹앱은 Remotion 폴더에 넣지 않음 |
| 프레임 계산 | 1초 = 30프레임 기준 |
| 씬 전환 | 15프레임 crossfade 적용 |
| 글자 애니 | AI 분석은 가이드용, 정밀 타이밍은 에이전시가 직접 구현 |

---

> WOODMALL 설정 가이드 v1.0 | 작성: Zart + Claude
