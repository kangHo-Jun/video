# jaedan_ver2 개발 문서

## 1. 프로젝트 구조

### 현재 기준 엔트리
- `jaedan_ver2/src/Root.jsx`
- `jaedan_ver2/src/MasterTemplate2.tsx`

### MasterTemplate2 기준 실제 사용 파일
- `jaedan_ver2/src/MasterTemplate2.tsx`
- `jaedan_ver2/src/episodes/SceneHook2.tsx`
- `jaedan_ver2/src/episodes/SceneCompare2.tsx`
- `jaedan_ver2/src/episodes/SceneProgram2.tsx`
- `jaedan_ver2/src/episodes/SceneEnding2.tsx`
- `jaedan_ver2/src/components/index.tsx`
- `jaedan_ver2/src/animations/hooks.ts`
- `jaedan_ver2/src/themes/ThemeContext.tsx`
- `jaedan_ver2/src/themes/design.ts`
- `jaedan_ver2/public/background.mp3`
- `jaedan_ver2/public/logo-new.png`

### 폴더 역할
- `src/episodes/`: 템플릿2 실제 씬 코드
- `src/components/`: 템플릿2 공용 컴포넌트
- `src/animations/`: `f()`, fade, spring 계열 공용 훅
- `src/themes/`: 색상, 폰트, 간격, 토큰
- `public/`: 로고, 오디오, 이미지 같은 정적 파일

### 현재 남아 있는 템플릿1/잔존 파일 후보
- `jaedan_ver2/src/MasterTemplate.tsx`
- `jaedan_ver2/src/scenes/*`
- `jaedan_ver2/src/effects/index.tsx`
- `jaedan_ver2/src/design.ts`
- `jaedan_ver2/src/hooks.ts`
- `jaedan_ver2/src/DaesanIntro.tsx`
- `jaedan_ver2/src/HelloWorld/*`
- `jaedan_ver2/src/design 2.ts`
- `jaedan_ver2/src/episodes/SceneSteps2.tsx`

### 정리 기준
- 지금 영상이 `MasterTemplate2`만 쓴다면 위 잔존 파일은 정리 후보다.
- 다만 `Root.jsx`에는 아직 `MasterTemplate`도 등록되어 있으므로, 템플릿1을 완전히 버릴지 먼저 결정한 뒤 삭제해야 한다.

## 2. 씬 구성

### 타임라인
- Hook: `0.0s ~ 6.0s`
- Compare: `5.5s ~ 12.5s`
- Program: `12.0s ~ 22.0s`
- Ending: `21.5s ~ 29.5s`

### SceneHook2
- 한 줄씩 큰 문장이 순차 등장한다.
- `ImpactText`로 텍스트를 아래에서 위로 밀어 올린다.
- 마지막에 `DrawLine`으로 골드 라인이 그려진다.

### SceneCompare2
- 3장의 카드가 부채꼴로 펼쳐진다.
- 3번째 카드가 Tinder 스와이프처럼 왼쪽으로 밀리며 사라진다.
- 남은 2장이 다시 정렬되며 “3장 → 2장” 메시지를 보여준다.

### SceneProgram2
- 1단계: 입력 폼 타이핑
  - 판재 폭/길이, 부품 폭/길이/수량이 순차 타이핑된다.
- 2단계: 합판 위 배치
  - 빈 합판이 등장하고 부품 8개가 사방에서 날아와 배치된다.
- 3단계: Explode + 적층
  - 부품이 합판 밖으로 흩어진다.
  - 합판은 페이드아웃된다.
  - 이후 골드 패널이 3D 스택으로 순차 적층된다.
  - 마지막에 `재단 완성 ✓`가 뜬다.

### SceneEnding2
- 로고 등장
- 카피 2줄 순차 등장
- 납품 레퍼런스 카드 등장
- 전화번호 CTA
- 사이트 URL 표시

## 3. 효과 라이브러리

### 3D 카드 스택
- 사용 위치: `SceneCompare2`, `SceneProgram2`
- 핵심 속성:
  - 부모에 `perspective`
  - 자식에 `transformStyle: 'preserve-3d'`
  - 카드마다 `translateZ(...)`
- 주의:
  - `overflow: hidden`이 가까운 부모에 있으면 3D 느낌이 죽거나 잘릴 수 있다.

### Tinder 스와이프
- 사용 위치: `SceneCompare2`
- 방식:
  - `spring()`으로 스와이프 진행도 생성
  - `translateX`와 `rotateZ`를 같이 적용
  - `opacity`를 함께 줄여서 자연스럽게 퇴장

### 부품 Explode
- 사용 위치: `SceneProgram2`
- 방식:
  - 8개 부품 각각 다른 방향 벡터를 가짐
  - `interpolate()`로 `x`, `y`, `scale`, `opacity`를 동시에 제어
  - `Easing.in(Easing.cubic)`으로 바깥으로 튀는 느낌 강화

### 계단식 쌓임
- 사용 위치: `SceneProgram2`
- 방식:
  - `stackPieces.map()`으로 여러 장을 순차 생성
  - `spring()`으로 각 장의 등장 타이밍을 지연
  - `translateZ`, `top`, `left`를 다르게 줘 입체적으로 적층

### 타이핑 효과
- 사용 위치: `SceneProgram2`
- 방식:
  - 문자열 `slice()`
  - `interpolate()` 결과를 `Math.floor()` 해서 글자 수 증가
  - 커서는 `frame` 기준 깜빡임 처리

### 진행형 선/텍스트 등장
- 사용 위치: `SceneHook2`, `SceneCompare2`, `SceneProgram2`
- `ImpactText`: 큰 텍스트 슬라이드 인
- `DrawLine`: 골드 라인 드로잉

### 페이드 인/아웃
- 사용 위치: 모든 씬
- 공용 훅:
  - `useSceneFadeIn()`
  - `useSceneFadeOut()`

## 4. 디자인 시스템

### 기준 문서
- `docs/design.md`

### 실제 코드 반영 파일
- `jaedan_ver2/src/themes/design.ts`
- `jaedan_ver2/src/themes/ThemeContext.tsx`

### 색상
- 배경: `#0A0A0A`
- 포인트: `#E8A84C`
- 텍스트: `#F0EBE3`
- 보조 텍스트: `#6B5B4E`
- 카드 배경: `#1E1A14`

### 폰트
- 한글: `Pretendard, sans-serif`
- 영문: `Inter, sans-serif`
- 코드: `JetBrains Mono, monospace`

### 글자 크기 토큰
- `FS2.HERO = 200`
- `FS2.XLARGE = 140`
- `FS2.LARGE = 90`
- `FS2.MEDIUM = 60`
- `FS2.SMALL = 36`
- `FS2.BODY = 26`
- `FS2.SUB = 20`
- `FS2.LABEL = 16`

### 간격 시스템
- `8, 16, 24, 32, 40, 48, 64, 80`

## 5. 주의사항

### 문서 규칙
- 기준 문서는 `docs/design.md`다.
- 요청 시 문서 기준과 코드 기준이 다르면 먼저 문서를 우선 확인한다.

### 애니메이션 규칙
- CSS `transition`, `animation`, `@keyframes` 사용 금지
- 모든 움직임은 `useCurrentFrame()`, `spring()`, `interpolate()` 기반

### Remotion 규칙
- `f(초)` 헬퍼로 초를 프레임으로 바꿔 사용
- 씬 길이 바꾸면 `SceneProgram2` 같은 내부 `TOTAL`과 `MasterTemplate2`의 duration을 같이 맞춘다
- 배경음은 `MasterTemplate2.tsx`에서 `Audio`로 연결한다

### 3D 규칙
- `perspective`는 부모에 둔다
- 회전 요소 부모에는 `transformStyle: 'preserve-3d'`
- transform 순서는 보통 `translate` 후 `rotate`

### 파일 정리 규칙
- 템플릿1 파일과 템플릿2 파일이 섞여 있으므로 무작정 삭제하지 말 것
- `Root.jsx`에서 어떤 Composition을 실제로 쓰는지 먼저 확인할 것

## 6. 새 프로젝트 시작 방법

### 기본 원칙
- `woodmall-ver1`은 마스터 템플릿이다.
- 항상 그 폴더를 기준으로 복사 시작한다.
- `node_modules`는 복사하지 않는다.

### 새 프로젝트 생성
```bash
cd '/Users/zart/Library/Mobile Documents/com~apple~CloudDocs/프로젝트/remotion_video'
bash new-project.sh 새프로젝트명
```

### 예시
```bash
cd '/Users/zart/Library/Mobile Documents/com~apple~CloudDocs/프로젝트/remotion_video'
bash new-project.sh jaedan-ver1
```

### 실행
```bash
cd '/Users/zart/Library/Mobile Documents/com~apple~CloudDocs/프로젝트/remotion_video/프로젝트폴더명'
npm run dev
```

### 로컬 주소
- 보통 `http://localhost:3000`

### 작업 순서 추천
1. `docs/design.md`로 규칙 확인
2. `MasterTemplate2.tsx`에서 씬 타임라인 확인
3. `src/episodes/`에서 씬별 수정
4. `src/themes/`에서 색상/폰트/사이즈 조정
5. `npm run build`로 최종 검증
