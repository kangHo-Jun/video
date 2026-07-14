#!/bin/bash
# 새 프로젝트 생성 스크립트
PROJECT_NAME=$1
TEMPLATE='/Users/zart/Library/Mobile Documents/com~apple~CloudDocs/프로젝트/remotion_video/woodmall-ver1'
TARGET="/Users/zart/Library/Mobile Documents/com~apple~CloudDocs/프로젝트/remotion_video/$PROJECT_NAME"

# src, public, 설정파일만 복사 (node_modules 제외)
mkdir -p "$TARGET"
cp -r "$TEMPLATE/src" "$TARGET/"
cp -r "$TEMPLATE/public" "$TARGET/"
cp "$TEMPLATE/package.json" "$TARGET/"
cp "$TEMPLATE/tsconfig.json" "$TARGET/"
cp "$TEMPLATE/remotion.config.js" "$TARGET/" 2>/dev/null
cp "$TEMPLATE/remotion.config.ts" "$TARGET/" 2>/dev/null

# node_modules 설치
cd "$TARGET" && npm install

echo "✅ $PROJECT_NAME 생성 완료"
