# Changelog

All notable changes to **Modu Studio** are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-11-26

### Added
- **Infinite Sandbox Canvas & Multi-Screen Flow**:
  - 단일 화면 집중 모드(`focus`)와 멀티스크린 플로우 맵(`flow-map`) 전환 (`⇧F`)
  - 픽셀 눈금자(`CanvasRulers`), 간격 측정 레드라인(`CanvasRedlines`), 스마트 가이드(`smartGuides.ts`)
  - 내장 인터랙티브 프로토타입 플레이어(`PrototypePlayerModal`)
- **508-Block Modular Catalog & Korean Chosung Search**:
  - 4대 슈퍼그룹 · 13개 카테고리 · shadcn/ui 프리미티브 + 도메인/산업군 블록 레지스트리
  - `es-hangul` 초성 검색 + `Fuse.js` 퍼지 검색 + `cmdk` 빠른 커맨드 팔레트
  - 소켓 기반 자동 합성 매트릭스(`composability/matrix.ts`) 및 역할 기반 컴포넌트 스왑(`swap/alternatives.ts`)
- **12 Design System Theme Presets & 3 Fidelity Levels**:
  - Clean SaaS, Linear Precision Dark, Fintech Crisp 등 12종 프리셋 및 `culori` 기반 Accent 팔레트 생성
  - `LoFi` / `MidFi` / `HiFi` 실시간 피델리티 전환
- **Offline UX Lint & Auto-Fixer**:
  - 레이아웃·접근성·상태 완성도 오프라인 분석(`ux-lint/analyzer.ts`) 및 원클릭 자동 수정(`ux-lint/autoFixer.ts`)
- **Multimodal AI Spec & Code Export**:
  - XY-Cut 공간 레이아웃 추론(`layout-inference/xyCut.ts`) 및 Set-of-Mark(`M1..Mn`) 계층 번호 부여
  - 코딩 에이전트 프롬프트, `DESIGN.md`, v0/Lovable, JSON IR 컴파일러(`prompt-compiler/compiler.ts`)
  - React + Tailwind 스타터 앱 생성기(`codegen/reactExporter.ts`) 및 Agent Skill 번들(`codegen/agentSkillBundle.ts`)
  - SnapDOM 기반 스마트 슬라이스 PNG 캡처(`capture-engine/capture.ts`) 및 `fflate` ZIP 핸드오프(`handoff/exportHandoff.ts`)
- **Local-First Persistence**:
  - `Dexie` IndexedDB 기반 멀티 프로젝트 허브, 커스텀 프리팹, 이미지 Blob 캐시
  - `Immer` Delta Patch 기반 100단계 Undo/Redo 히스토리
- **Open-Source Documentation & CI**:
  - 공식 `README.md`, `docs/` 기술 문서 5종, SVG 배너·아이콘·아키텍처 도식, GitHub Actions CI 워크플로우
