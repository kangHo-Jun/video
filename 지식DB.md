# REMOTION VIDEO 프로젝트 분석 지식 문서 (`지식.md`)

이 문서는 `woodmall-ver1` 및 `DaesanIntro.tsx` 소스 코드를 종합 분석하여 구현된 씬 구조, 레이아웃 패턴, 애니메이션 및 특수 기법을 기록한 개발 가이드라인입니다.

---

## 1. 구현된 씬 목록 및 역할

각 씬은 비디오의 논리적인 흐름을 구성하며, 기본 재생 길이(초)와 영상 배경을 가지고 동작합니다.

| 씬 이름 | 파일명 | 기본 재생 시간 | 주요 역할 및 특징 |
| :--- | :--- | :--- | :--- |
| **후킹 (Hook) 씬** | [SceneHook.tsx](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/scenes/SceneHook.tsx) | 6.0초 (180F) | 오프닝 단계에서 시청자의 페인 포인트(Pain Point)를 3개의 말풍선 팝업으로 공감시키고, 해결책(SOLUTION) 브랜드 메시지를 강하게 노출함. |
| **기능 소개 (Feature) 씬** | [SceneFeature.tsx](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/scenes/SceneFeature.tsx) | 8.0초 (240F) | 2열 구조 레이아웃을 통해 좌측에는 핵심 타이틀을 노출하고, 우측에는 제공하는 핵심 자재 목록을 카드 스택 형태로 순차 적재하여 소개함. |
| **신뢰/브랜드 (Social) 씬** | [SceneSocial.tsx](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/scenes/SceneSocial.tsx) | 8.0초 (240F) | 기업의 신뢰도를 강조하기 위해 업력, 납품 현장 수 등의 핵심 수치를 실시간 카운트업으로 표현하고 하단에 주요 파트너 브랜드 그리드를 펼쳐 보임. |
| **혜택/행동유도 (CTA) 씬** | [SceneCTA.tsx](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/scenes/SceneCTA.tsx) | 6.0초 (180F) | 고객이 얻을 수 있는 4가지 핵심 혜택을 슬라이딩 효과와 함께 보여준 후, 시선을 끄는 대형 골드 버튼(CTA)을 튀어 오르게 하여 즉각적인 행동을 유도함. |
| **엔딩 (Ending) 씬** | [SceneEnding.tsx](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/scenes/SceneEnding.tsx) | 5.0초 (150F) | 브랜드 로고와 슬로건을 배치하고 배경에 방사형 골드 글로우 스케일 효과와 대각선 빛 스윕 효과를 주어 프리미엄 이미지를 남기며 마무리함. |

---

## 2. 구현된 효과 목록 및 코드 위치

재사용 가능하도록 독립 설계된 비주얼 효과들의 정의 및 구현 위치 정보입니다.

*   **배경 반투명 오버레이 (`SceneOverlay`)**
    *   **역할**: 배경 영상 위에 어두운 투명도 레이어를 덮어 텍스트 가독성을 최대로 높임. (기본 투명도: 0.35)
    *   **코드 위치**: [effects/index.tsx (L54-L56)](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/effects/index.tsx#L54-L56)
*   **좌측 세로 골드 장식선 (`LeftAccentLine`)**
    *   **역할**: 화면 좌측(left: 80px)에 세로로 흐르는 형태의 그라데이션 라인을 주어 정형화된 그리드 디자인 레이아웃 구축.
    *   **코드 위치**: [effects/index.tsx (L59-L72)](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/effects/index.tsx#L59-L72)
*   **대각선 빛 스윕 효과 (`SweepLight`)**
    *   **역할**: 대각선 35도 각도로 기울어진 핵심 광원선과 보조선을 지정 시간 동안 왼쪽에서 오른쪽으로 빠른 속도로 관통시키는 고급 반사광 효과.
    *   **코드 위치**: [effects/index.tsx (L76-L143)](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/effects/index.tsx#L76-L143)
*   **말풍선 팝업 (`BubblePop`)**
    *   **역할**: 설정된 각 프레임 타이밍에 맞춰 이모지가 포함된 둥근 말풍선을 위로 살짝 밀어 올리며 나타나게 함.
    *   **코드 위치**: [effects/index.tsx (L147-L189)](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/effects/index.tsx#L147-L189)
*   **카드 순차 적재 (`CardStack`)**
    *   **역할**: 우측 영역의 여러 카드를 시간차(기본 8프레임 간격)를 두고 왼쪽에서 오른쪽으로 슥 밀려 나오면서 쌓이게 함.
    *   **코드 위치**: [effects/index.tsx (L193-L245)](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/effects/index.tsx#L193-L245)
*   **그리드 순차 등장 (`GridReveal`)**
    *   **역할**: 다수의 파트너 로고 및 설명 블록을 바둑판 배열로 배치하고, 각각 크기(Scale) 바운스와 페이드를 적용하여 리드미컬하게 등장시킴.
    *   **코드 위치**: [effects/index.tsx (L249-L317)](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/effects/index.tsx#L249-L317)
*   **터미널 타이핑 효과 (`TypewriterText`)**
    *   **역할**: 모노스페이스 폰트와 블록 커서(`▌`) 깜빡임을 활용하여 AI 시스템 프롬프트 창에 로그가 찍히는 듯한 텍스트 연출.
    *   **코드 위치**: [effects/index.tsx (L321-L353)](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/effects/index.tsx#L321-L353)

---

## 3. 색상/폰트 토큰 (`design.ts`)

프로젝트 전반의 시각적 일관성을 유지하기 위한 핵심 스타일 사양 설정입니다.

### 🎨 색상 토큰 (`C`)
*   **Primary Green (브랜드 메인)**
    *   `deepGreen`: `#123628` (주요 단색 배경 및 브랜드 대표 색상)
    *   `forestGreen`: `#1E5C3A` (보조 단색배경)
    *   `mossGreen`: `#2D7A4F` (포인트 영역)
    *   `sageGreen`: `#4A8C6A` (서브 강조 그린)
*   **Accent Gold (강조 및 하이라이트)**
    *   `gold`: `#C9A84C` (메인 타이틀, 활성화 뱃지, 중요 라인, 버튼 배경)
    *   `goldLight`: `#E8C97A` (보조 골드, 밝은 강조)
    *   `copper`: `#B87333` (자재 특유의 따뜻하고 견고한 황동 느낌 연출용)
*   **Neutral (무채색)**
    *   `cream`: `#F8F5EE` (기본 연베이지 배경색)
    *   `white`: `#FFFFFF` (텍스트 기본 흰색)
    *   `stoneGray`: `#8A9E94` (가독성을 위한 중간 톤 설명 텍스트)
    *   `darkBg`: `#0D2218` (엔딩의 고급스러운 암록색 다크 배경)
    *   `charcoal`: `#1A1A1A` (밝은 카드 배경 위에 쓰이는 짙은 먹색 텍스트)

### 📐 폰트 크기 토큰 (`FS`)
*   `HERO`: `160px` (초대형 메인 통계 수치 등)
*   `XLARGE`: `120px` / `LARGE`: `80px` / `MEDIUM`: `56px` (단계별 중요 타이틀)
*   `SMALL`: `32px` (카테고리명, 강조 키워드)
*   `BODY`: `24px` (기본 본문 크기)
*   `SUB`: `20px` (자재 스펙 등 보조 설명글)
*   `LABEL`: `18px` (골드 꼬리표 텍스트 등)

### ✒️ 폰트 종류
*   `Arial, sans-serif` 일관 적용.

---

## 4. 각 씬별 레이아웃 패턴

화면 구도를 유지하기 위한 그리드 및 플렉스박스 설계 방식입니다.

1.  **말풍선 정렬 레이아웃 (SceneHook)**
    *   화면 중앙 기준으로 좌측 여백(`paddingLeft: 160px`)을 단단히 잡고, 수직(`flexDirection: 'column'`)으로 정렬하여 시선이 좌측에서 자연스럽게 아래로 흐르게 함.
2.  **좌우 2열 분할 레이아웃 (SceneFeature, SceneCTA)**
    *   **SceneFeature**: 좌측 타이틀 영역(`flex: '0 0 38%'`, `paddingLeft: 120px`)과 우측 카드 리스트 영역(`flex: 1`, `paddingRight: 120px`)으로 넓게 배치하여 안정감 부여.
    *   **SceneCTA**: 좌측 강조 헤드라인(`flex: '0 0 45%'`) + 우측 혜택 4개 카드와 와이드형 구매/견적 버튼 영역(`flex: 1`).
3.  **상중하 수직 결합 레이아웃 (SceneSocial)**
    *   좌측 여백 160px를 공유하며, [상단] 타이틀 블록 $\rightarrow$ [중간] 가로 배열 통계 행(stats, `display: 'flex'`, `gap: 60px`) $\rightarrow$ [하단] 3열 파트너 그리드(`columns: 3`)를 수직으로 배치.
4.  **완전 정중앙 레이아웃 (SceneEnding)**
    *   `alignItems: 'center'`, `justifyContent: 'center'`를 통해 로고 마크부터 사이트 URL까지 모든 요소를 화면 한가운데에 일렬로 수직 정렬하여 집중도 극대화.

---

## 5. 애니메이션 기법 목록 (`hooks.ts`)

Remotion의 프레임 기반 동적 렌더링에 사용되는 수학적 보간(Interpolate) 및 스프링 물리 공식 모음입니다.

1.  **아래에서 위로 바운싱 페이드인 (`useFadeUp`)**
    *   스프링 감쇠비(`damping: 18`), 강성(`stiffness: 120`)을 주어 지연된 시작 시점부터 아래에서 위로(기본 36px 간격) 튀어오르듯 부드럽게 감속 정지함.
2.  **단순 투명도 전이 (`useFadeIn`)**
    *   시작 프레임부터 설정된 재생 프레임(`duration`) 동안 불투명도를 `0`에서 `1`로 고정 보간(`clamp`) 처리함.
3.  **씬 전체 화면 전환 효과 (`useSceneFadeIn` & `useSceneFadeOut`)**
    *   각 씬의 첫 15프레임과 마지막 12~15프레임을 추적하여, 씬끼리 자연스럽게 겹치며 밀려나는 오버랩 페이드 아웃 기법 적용.
4.  **숫자 롤링 카운트업 (`useCountUp`)**
    *   지정된 프레임 구간 동안 시작값(`from`)에서 결과값(`to`)으로 정수 단위 롤링이 진행되게 함.

---

## 6. 재사용 가능한 컴포넌트 목록 (`effects/index.tsx`)

| 컴포넌트명 | 주요 스타일 속성 | 적용 예시 및 기능 |
| :--- | :--- | :--- |
| **`GoldLabel`** | `color: C.gold`, `letterSpacing: '0.3em'`, `fontSize: 18px` | `SOLUTION`, `ONE ORDER` 등의 상단 카테고리 꼬리표 텍스트에 적용 |
| **`GoldLine`** | `width: 60px`, `height: 2px`, `background: C.gold` | 소제목과 메인 텍스트 영역을 구분하는 정형화된 골드 바 데코레이션 |
| **`LeftAccentLine`** | `position: 'absolute'`, `left: 80px`, `background: linear-gradient(...)` | 좌측 전체 높이의 80%를 차지하는 얇은 세로 경계선 장식 |
| **`SweepLight`** | `transform: rotate(-35deg)`, `translateX(-800px ~ 1400px)` | 영상 위에 골드 빔이 빠른 속도로 스쳐지나가는 비주얼 씬 장식 |
| **`CardStack`** | `translateX(-40px ~ 0px)`, `opacity: 0 ~ 1` | 자재 목록을 시간 간격을 두어 수직으로 쌓아 나열할 때 사용 |
| **`GridReveal`** | `gridTemplateColumns: 'repeat(columns, 1fr)'`, `scale(0.85 ~ 1)` | 파트너사 로고와 이름을 바둑판 정렬로 순차 표출할 때 사용 |
| **`TypewriterText`** | `fontFamily: 'monospace'`, `visible count slice` | 컴퓨터/AI 연산 처리 느낌을 주는 텍스트 타이핑 효과 구현 |

---

## 7. `DaesanIntro.tsx` 특수 기법

[DaesanIntro.tsx](file:///Users/zart/Library/Mobile%20Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1/src/DaesanIntro.tsx) 파일은 라이브러리 모듈을 활용하지 않고 한 파일 내에 고도화된 연출 기법들을 압축적으로 빌드한 파일입니다. 

### 1) Easing 곡선을 적용한 정밀 카운트업 (Scene 1)
단순한 선형 증가가 아닌, `Easing.out(Easing.cubic)` 곡선을 활용해 시작 시점에 숫자가 폭발적으로 치솟다가 완성 지점(35년) 근처에서 미세하게 멈추는 리얼한 카운팅 모션을 구현했습니다.
```typescript
const count = Math.floor(
  interpolate(frame, [f(4.0), f(5.5)], [0, 35], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  })
);
```

### 2) spring 지연 기반의 연혁 타임라인 구조 (Scene 1)
왼쪽의 그라데이션 수직 라인을 축으로 각 연도와 이벤트 텍스트가 순차 루프 딜레이(`i * f(0.28)`)를 계산하여 `spring`으로 개별 등장합니다. 2026년 AI 플랫폼 강조 항목에는 `boxShadow` 효과를 통해 자체 금색 아우라 효과를 부여하였습니다.

### 3) SVG 인라인 자재 아이콘 직접 드로잉 (`MatIcon`)
각재의 절단선 패턴, 석고보드의 정밀 테두리, 도어의 골드 도어록 핸들, 창호의 유리 섀시 구분을 수십 줄의 인라인 SVG `<rect>`, `<circle>`, `<polyline>` 태그로 세밀하게 묘사하여, 외부 이미지 로드 속도 한계를 극복하고 깨짐 없는 디자인 해상도를 보장합니다.

### 4) 실시간 자재 정보 SVG 지시선 레이아웃 (Scene 3)
자재 상자가 공중에서 날아와 쌓인 후, 각 카드 가장자리 모서리에서 가로/세로로 꺾여서 확장되는 설명 지시선을 SVG 수식 계산으로 드로잉했습니다. `strokeDasharray` 애니메이션 효과와 연동되어 선이 뻗어나간 직후 명칭(각재, 합판 등)과 카테고리가 텍스트 슬라이스 연출로 생성됩니다.

### 5) 10열 매트릭스 디지털 레인 효과 (Scene 4)
우측 다크 스크린 영역에 10개의 독립 열(`matrixCols`)을 루프 생성하고, 프레임 수와 고유의 낙하 속도(`speed = 1.4 + (i % 4) * 0.7`)를 결합하여 디지털 정보가 쏟아져 내리는 연출을 순수 CSS/JS 수학 공식으로 계산 구현했습니다.

### 6) 리눅스 Bash 스타일 터미널 타이핑 시뮬레이터 (Scene 4)
실제 개발용 터미널과 동일하게 상단에 빨강/노랑/초록 신호등 버튼 및 타이틀 바(`daesan-ai-estimate — bash`)를 그리고, `TypingText` 컴포넌트와 프레임 차등 지연(`delay`) 구조를 엮어 한 행씩 견적 연산 결과가 모니터에 출력되는 듯한 과정을 모사했습니다.

### 7) 실시간 재단 도면 레이저 모션 시뮬레이션 (`LiveCuttingDiagram`)
원판 규격(1800×900)에 맞게 7개의 사각형 조각이 실시간 배치되고, 절단용 칼선/레이저가 지나가는 절단선 효과(`CUT_LINES`)를 시간차(기본 `i * f(0.12)`)로 렌더링하여 공장에서 판재가 직접 재단되는 듯한 다이내믹 그래픽을 완성했습니다.

### 8) 체크박스 순차 드로잉 발주서 시뮬레이션 (Scene 5)
체크박스 영역에 체크 마크가 나타나는 순간, 단순 페이드가 아닌 `spring` 애니메이션 조건 판정(`checkP > 0.3`)을 가미해 체크 마크(`✓`) 기호가 통통 튀며 새겨지는 아날로그 검수 연출을 하였습니다.

---

## 8. 템플릿 목록

### 템플릿1 (woodmall-ver1)
- **스타일**: deepGreen + Gold
- **배경**: Veo 영상 클립 + SceneOverlay
- **레이아웃**: 좌우 2열 분할 / 중앙 정렬
- **씬 구성**: Hook → Feature → Social → CTA → Ending
- **주요 효과**: BubblePop, CardStack, GridReveal, SweepLight, CountUp
- **폰트**: Arial, sans-serif
- **적합한 영상**: B2B 건축자재, 신뢰/브랜드 강조, 프리미엄 느낌
- **기준 파일**: woodmall-ver1/

### 템플릿2 (개발 예정)
- 재단 프로그램 특화
- 스타일 미정

