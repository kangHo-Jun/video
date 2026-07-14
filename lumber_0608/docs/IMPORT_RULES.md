# Remotion 씬 파일 Import 필수 규칙

## 1. 원인 분석
- 씬 파일 생성 시 import 블록 누락
- hooks.ts 자체 import 누락
- effects/index.tsx C, FS 미참조

## 2. 씬 파일 필수 import 템플릿
```tsx
import React from 'react';
import {
  AbsoluteFill, useCurrentFrame, useVideoConfig,
  interpolate, spring, Easing,
  Sequence, OffthreadVideo, staticFile, Img,
} from 'remotion';
import { C, FS } from '../design';
import { useFadeUp, useFadeIn, useSceneFadeIn, useSceneFadeOut, f } from '../hooks';
import { SceneOverlay, LeftAccentLine, GoldLabel, GoldLine } from '../effects';
import { BRIEF } from '../brief';
```

## 3. hooks.ts 필수 import
```ts
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import React from 'react';
```

## 4. 체크리스트
- [ ] 모든 씬 파일 import 블록 최상단 존재 여부
- [ ] spring, Easing, Img 사용 시 import 포함 여부
- [ ] brief.ts videoBg 파일명 public/ 폴더와 일치 여부
- [ ] Veo 클립 전처리 완료 여부 (오디오 제거 + 30fps)
