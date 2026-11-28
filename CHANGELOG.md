# Changelog

All notable changes to **Modu Studio** are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0] - 2026-11-28

### Added
- **Canva · MiriCanvas-Style Easy Mode (`간편` ↔ `프로` 듀얼 워크벤치)**:
  - 비디자이너도 별도 학습 없이 조합만으로 편집할 수 있는 **간편 모드(`editorMode: 'easy'`)** 기본 적용 및 헤더 1클릭 프로 모드 전환
  - 좌측 6대 목적별 아이콘 레일(`CanvaLeftRail`)과 시각 썸네일 드로어(`CanvaAssetDrawer`: 템플릿 · 섹션 · 요소 · 텍스트 · 스타일 · 브랜드)
  - 우측 인스펙터를 대체하는 상단 1줄 컨텍스트 속성 바(`TopContextActionBar`) 및 하단 페이지 필름스트립(`BottomPageStrip`)
  - 캔버스 섹션 간 호버 `[+ 여기에 섹션 추가]` 삽입 슬롯과 하단 `[+ 아래에 새 섹션 쌓기]` 가드레일 UX
- **3계층 확장형 템플릿 · 섹션 생태계**:
  - 선언적 페이지 빌더(`composeTemplate.ts`)로 풀 페이지 · 멀티스크린 템플릿 **14종 → 76종** 대폭 확장
  - 데스크톱/모바일 자동 대응 **68종 레고 섹션 레시피**(`sectionRecipes.ts`, 12개 카테고리) 및 **12종 미리캔버스식 텍스트 조합**(`textPairings.ts`)
  - `IntersectionObserver` + LRU 캐시 기반 고속 지연 썸네일(`LazyVisibleThumbnail.tsx`) 및 템플릿 갤러리 내 **내 브랜드 실시간 미리채움** 지원
- **7대 로컬-퍼스트 자동 적용 · 다양성 엔진 (`src/engines/auto-apply/`)**:
  - **스마트 브랜드 키트 + 15종 업종 콘텐츠 팩**(`brandKit.ts`): 브랜드명·업종·대표색 1회 설정으로 전 화면 자동 치환 및 사용자 수동 편집 보호(`userEditedProps`)
  - **이미지 1장 → 테마 자동 추출**(`imageToTheme.ts`): 로고·스크린샷 픽셀 OKLCH 클러스터링 + WCAG AA 자동 대비 보정 4종 변주 생성
  - **4축 원클릭 스타일 리믹스 & 24종 테마 프리셋**(`styleRemix.ts`, `presets.ts`): 6종 배색 조화 · 5종 표면 질감(`SurfaceArchetype`) · 4종 타이포 조합 · 3종 여백 리듬 셔플 + 테마 12종 → 24종 확장
  - **가드레일 섹션 스택 & 실시간 6종 레이아웃 변주**(`sectionStack.ts`): 무충돌 삽입/Reflow, `↑/↓` 이동, 텍스트 보존 6종 대안 디자인 즉시 교체
  - **웹(1280px) ↔ 모바일(390px) 1클릭 자동 변환**(`responsiveReflow.ts`): `XY-Cut` 트리 + `mobileBehavior` 기반 반응형 아트보드 자동 생성 및 페어링
  - **화면 간 플로우 자동 배선**(`autoFlowWiring.ts`): CTA/버튼 의미와 라우트를 분석해 `ScreenFlowEdge` 자동 연결
  - **한 줄 입력 → 시안 4안 즉시 자동 조합**(`instantSynthesizer.ts`, `InstantDesignModal.tsx`): 0.1초 만에 서로 다른 구조·배색의 완성 시안 A/B/C/D안 동시 생성
- **Tests**:
  - 7대 자동 적용 엔진 및 76종 템플릿 빌드 무결성 검증 테스트(`src/__tests__/autoApply.test.ts`, 총 22개 테스트 통과)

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
