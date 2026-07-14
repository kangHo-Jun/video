# Remotion 프로젝트 규칙

## 절대 규칙

### CSS 애니메이션 금지
- transition, animation, @keyframes, Tailwind 애니메이션 클래스 전부 사용 금지
- 모든 애니메이션은 useCurrentFrame() 기반으로 spring() 또는 interpolate() 사용

### 폰트
- 외부 CDN 폰트 URL 절대 사용 금지 (Google Fonts, jsDelivr 등)
- 반드시 public/fonts/ 로컬 파일로 로드
- 폰트 로드는 delayRender/continueRender 패턴 사용 (AI가 알아서 처리하니 직접 신경 쓸 필요 없습니다)

### Remotion 특수 규칙
- layout="none" Sequence에 premountFor 사용 금지 (타입 에러 발생)

## 3D 규칙
- perspective는 회전하는 요소의 부모에 CSS 속성으로 적용 (transform 함수 아님)
- transform 순서: translate 먼저, rotate 나중
- 3D 요소의 부모에 transformStyle: "preserve-3d" 적용
- 3D 요소 근처에 overflow: hidden 사용 금지 (요소가 잘림)

## spring() 주의사항
- spring()은 정확히 1.0에 도달하지 않음
- spring값 >= 1 조건 대신 프레임 번호로 조건을 걸 것

## 파일 구조
- src/episodes/ — 실제 영상 코드
- src/components/ — 재사용 컴포넌트
- src/themes/ — 테마 설정
- src/animations/ — 애니메이션 프리셋
- public/fonts/ — 로컬 폰트 파일
- public/ — 이미지, 오디오 등 정적 에셋

## 수정 범위
- 요청한 항목만 정확히 수정하고, 관련 없는 값을 임의로 변경하지 말 것
- 특정 구간만 수정 요청 시, 이미 완성된 다른 구간에 영향을 주지 말 것

## 테마 시스템

### 색상
- 배경: #0A0A0A
- 포인트: #E8A84C
- 텍스트: #F0EBE3
- 보조 텍스트: #6B5B4E
- 카드 배경: #1E1A14

### 폰트
- 한글: Pretendard
- 영문: Inter
- 코드: JetBrains Mono
- 로드 방식: public/fonts/ 로컬 파일 필수

### 간격 시스템
- 8px 배수 스케일
- 8, 16, 24, 32, 40, 48, 64, 80

### 테마 접근 방식
- React Context 기반 useTheme() 훅
- 영상 전체에서 useTheme()으로 색상/폰트/간격 접근
- 파일 위치: src/themes/ThemeContext.tsx
