# Architecture Overview

이 문서는 **Modu Studio**의 전체 소프트웨어 아키텍처, 라우팅 구조, 상태 관리 전략 및 영속화 레이어를 설명합니다.

![System Architecture](./assets/architecture-overview.svg)

---

## 1. 기술 스택 요약

| 영역 | 기술 | 용도 |
| :--- | :--- | :--- |
| **Core UI** | React 19, TypeScript 7, Vite 8 | SPA 워크벤치 및 코드 스플리팅 |
| **Styling** | Tailwind CSS v4, `@base-ui/react`, `lucide-react` | 디자인 토큰, 접근성 기반 UI 프리미티브 |
| **State & History** | Zustand 5, Immer 11 (Delta Patches) | 영속 문서 상태와 100단계 Undo/Redo |
| **Persistence** | Dexie 4 (IndexedDB) | 프로젝트, 커스텀 프리팹, 이미지 Blob 로컬 저장 |
| **Search & Color** | `es-hangul`, `fuse.js`, `culori` | 한글 초성/퍼지 검색, OKLCH 기반 팔레트 생성 |
| **Export & Capture** | `@zumer/snapdom`, `modern-screenshot`, `fflate`, `zod` | PNG 캡처, ZIP 패키징, 스키마 검증 |
| **Quality** | Biome 2, Vitest 5, Testing Library | 린트/포맷 및 순수 엔진 단위 테스트 |

---

## 2. 라우팅 및 코드 스플리팅 (`src/App.tsx`)

앱은 마케팅/탐색 셸(`SiteShell`)과 전체화면 작업 공간(`StudioPage`)으로 이원화되어 있으며, `IntroPage`를 제외한 모든 페이지는 `React.lazy`로 지연 로딩됩니다.

```mermaid
flowchart TD
  Root["BrowserRouter (src/App.tsx)"] --> Shell["SiteShell Layout"]
  Root --> Studio["/studio/:projectId? (Lazy StudioPage)"]
  Shell --> Intro["/ (IntroPage)"]
  Shell --> Hub["/projects (ProjectsHubPage)"]
  Shell --> Tpl["/templates (TemplatesPage)"]
  Shell --> Comp["/components (ComponentsShowcasePage)"]
  Shell --> Theme["/themes (ThemesLabPage)"]
  Shell --> Guide["/guide (GuidePage)"]
  Root --> Global["Global Modals: ProjectKickoffWizardModal + InstantDesignModal + Sonner Toaster"]
```

---

## 3. 이원화 상태 관리 및 듀얼 워크벤치 (`src/store/`)

캔버스 드래그·호버처럼 초당 60회 발생하는 일시적 상태가 문서 히스토리(Undo/Redo)나 IndexedDB 저장을 오염시키지 않도록 스토어를 명확히 분리했습니다.

### 3.1 `useStudioStore` (영속 문서 상태)
- **대상**: `project: StudioProject` (`brandKit`, `designSystem.surfaceArchetype`, `userEditedProps` 포함), `savedProjects`, `customPrefabs`, `undoStack`, `redoStack`
- **자동 적용 액션**: 템플릿 현재 페이지 적용/새 페이지 추가, 섹션 레시피/텍스트 조합 무충돌 삽입, 섹션 이동·삭제 Reflow, 브랜드 키트 적용, 4축 스타일 리믹스, 웹↔모바일 자동 변환, 화면 간 플로우 자동 연결을 모두 `produceWithPatches`로 기록하여 **100단계 `⌘Z` 실행 취소**를 보장합니다.
- **자동 영속화**: 프로젝트 변경 시 디바운스된 `saveProjectToDb` 호출로 IndexedDB에 비동기 기록합니다.

### 3.2 `useCanvasSessionStore` (일시적 UI/세션 상태)
- **듀얼 편집 모드 (`editorMode`)**: `localStorage('modu-editor-mode')`에 저장되며 기본값은 **`easy` (캔바·미리캔버스형 간편 모드)**입니다.
  - `easy` 모드: `CanvaLeftRail` (6대 시각 메뉴) + `CanvaAssetDrawer` + `TopContextActionBar` + `BottomPageStrip` 활성화, 우측 인스펙터·눈금자·그리드 기본 숨김.
  - `pro` 모드: 기존 `LeftToolRail` + `LeftMegaPalette` + `StudioStageBar` + `RightInspectorPanel` + `FloatingQuickBar` 활성화.
- **대상**: `camera(x, y, zoom)`, `selectedIds`, `hoveredNodeId`, `activeTool`, `canvasViewMode('focus' | 'flow-map')`, `pendingSectionInsertIndex`, `instantDesignModalOpen`, `smartGuides`, `spacingGuides`, `compatibleHostMap`, `copiedStyle`, 모달 열림 상태 등
- **특징**: Undo 스택에 기록되지 않으며, 스튜디오 다크/라이트 테마(`studioTheme`)와 `editorMode`만 `localStorage`에 경량 저장합니다.

---

## 4. 데이터 모델 (ER Diagram)

```mermaid
erDiagram
  StudioProject ||--|{ ArtboardDocument : "contains"
  StudioProject ||--o{ ScreenFlowEdge : "connects"
  StudioProject ||--|| DesignSystemConfig : "uses"
  ArtboardDocument ||--o{ SandboxNode : "has nodes"
  ArtboardDocument ||--o{ InteractionConnector : "has triggers"
  ArtboardDocument ||--o{ ReferenceImageLayer : "has refs"
  SandboxNode ||--o| NodeStyleOverride : "overrides"
  SandboxNode ||--o{ SandboxNode : "parent-child / slot"
```

핵심 타입 정의는 [`src/types/studio.ts`](../src/types/studio.ts)에, 외부 JSON 임포트 검증은 [`src/types/schema.ts`](../src/types/schema.ts) (Zod v4)에 정의되어 있습니다.

---

## 5. 로컬 영속화 (`src/engines/persistence/db.ts`)

`BlockSpecStudioDB` (Dexie v1)는 3개의 Object Store를 운영합니다:

| 테이블 | 인덱스 | 저장 내용 |
| :--- | :--- | :--- |
| `projects` | `id, name, updatedAt` | `StudioProject` 전체 문서 JSON |
| `prefabs` | `id, name, createdAt` | 사용자가 저장한 재사용 `CustomPrefab` |
| `blobs` | `id, createdAt` | 레퍼런스 이미지 및 캡처 PNG `Blob` (메모리 ObjectURL 캐시 연동) |
