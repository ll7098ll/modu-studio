# Changelog

All notable changes to **Modu Studio** are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.5.0] - 2026-11-29

### Added
- **Modern Interactive Web App Templates & 5 Dedicated App Shells (`168 → 216종` 템플릿)**:
  - **신규 웹앱 전용 레이아웃 쉘 5종** (`composeTemplate.ts`, 총 13종): `app-3pane` (3단 채팅·메일·캘린더), `studio-workbench` (좌 툴바 + 중앙 스테이지 + 우 인스펙터 + 선택적 하단 타임라인), `ai-canvas` (좌 소스/대화 + 중앙 AI 채팅 + 우 라이브 프리뷰), `ide-workbench` (파일/스키마 트리 + 에디터/SQL + 응답), `player-app` (하단 고정 플레이어/타이머 독)
  - **신규 웹앱 시그니처 블록 24종 & 전용 렌더러** (`webAppBlocks.ts`, `WebAppFamilyRenderers.tsx`): 채널 채팅, 인박스 스플릿/AI 메일 뷰어, 주간 타임블록 캘린더, 미팅 예약 링크, 이슈/속성 인스펙터, 무한 화이트보드, 노코드 폼 에디터, 멀티트랙 영상 타임라인, 16:9 슬라이드 스테이지, 디자인 토큰 스튜디오, 바이브코딩 라이브 프리뷰, AI 리서치 소스 노트북, 화자 분리 회의록 전사, AI 공동편집 문서 캔버스, 챗봇 시뮬레이터, 노션형 멀티뷰 DB, 웹 SQL 그리드, HTTP API 클라이언트, 실시간 로그 APM, 포모도로 타이머·사운드 믹서, 북마크 하이라이트 리더
  - **현대 웹앱 블루프린트 48종** (`webAppsCreativeAndAi.ts` 18종 · `webAppsProductivity.ts` 16종 · `webAppsDevAndUtility.ts` 14종): AI 네이티브 웹앱(바이브코딩 IDE · NotebookLM · 클로바노트형 회의록 · AI 영상/보이스/챗봇), 브라우저 크리에이티브·노코드 툴(화이트보드 · 폼 빌더 · 숏폼 편집기 · 슬라이드 메이커 · 디자인 토큰 · 뮤직 플레이어), 생산성·협업 앱(노션 DB · 타임블록 · 포모도로 · 북마크 리더 · 슬랙 · 슈퍼휴먼 메일 · 리니어 트리아지 · Cal.com 스케줄러), 개발/마이크로 SaaS(Supabase SQL · Postman · Datadog APM · n8n 자동화 · 인보이스/SEO/단축 URL) 및 **멀티스크린 웹앱 풀 플로우 6종** (데스크톱 3단 웹앱 + 모바일 PWA 페어 포함)
  - **신규 웹앱 섹션 레시피 30종** (`expansionWebApps.ts`, 총 160종 · 16개 카테고리)
- **Domain, Kiosk, Multi-Shell & Visual Artwork Expansion (`76 → 168종` 기반 확장)**:
  - **추가 카탈로그 블록 70종 & 렌더러 3종**: `conversionAndDataBlocks.ts`(24종), `workplaceAndCommerceBlocks.ts`(24종), `lifestyleAndAgentBlocks.ts`(22종) 및 `VisualArtwork.tsx` SVG 아트워크
  - **도메인 · 태블릿 · 멀티플로우 블루프린트 92종**: `landingAndMarketing.ts`, `dashboardsAndDocs.ts`, `commerceAndLocal.ts`, `mobileAndTablet.ts`, `multiScreenFlows.ts` + 3단 문서 TOC · 필터 2단 · 좌우 분할 · 태블릿 POS 쉘
  - **검증된 테마 프리셋 12종 추가 (`24 → 36종`)**: 웨딩·펫·법률·e스포츠·공공·EV·말차·스위스 그리드 + 현대 웹앱 특화 4종(`raycast-obsidian`, `figma-neutral`, `supabase-emerald`, `paper-studio`) — 전수 WCAG AA(4.5:1+) 통과
  - **업종 콘텐츠 팩 13종 추가 (`15 → 28종`)**: 반려동물·법률·웨딩·모빌리티·게임·스마트홈·공공·HR·OTT·공연 + 현대 웹앱 3종(`productivity`, `creative-tool`, `collab-chat`)
- **Gallery Discovery UX, Instant Synthesizer & React Exporter**:
  - 템플릿 갤러리(`TemplatesPage.tsx`) 및 에셋 서랍(`CanvaAssetDrawer.tsx`)에 **협업 · 생산성 웹앱**, **에디터 · 빌더 툴** 탭과 **앱 레이아웃 쉘 필터** 추가
  - 한 줄 4안 자동 조합기(`instantSynthesizer.ts`)에 현대 웹앱 의도 감지(`webapp-ai`, `webapp-studio`, `webapp-collab`) 및 5종 앱 쉘 합성 추가
  - React + Tailwind 스타터 생성기(`reactExporter.ts`)에 신규 24종 `webapp-*` 블록 JSX 출력 지원
- **Automated Quality Gate (`src/__tests__/templateQuality.test.ts`)**:
  - 전체 **216종 템플릿 · 160종 섹션 레시피 · 36종 테마 · 28종 업종 팩**에 대해 0 겹침, 0 오버플로우, 0 고립 플로우, WCAG AA 대비, S등급(90점+) 자동 검증 테스트(총 27개 Vitest 테스트 통과)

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
