# Core Engines Specification

`src/engines/` 디렉토리는 React UI와 분리된 **10개의 순수 TypeScript 엔진**으로 구성됩니다. 모든 핵심 로직은 `src/__tests__/engines.test.ts`를 통해 Vitest로 단위 테스트됩니다.

---

## 엔진 전체 맵

```mermaid
flowchart TB
  subgraph Edit["1. 편집 & 조립 엔진"]
    S["sandbox/*"]
    C["composability/matrix"]
    SW["swap/alternatives"]
  end

  subgraph Verify["2. 분석 & 구조 추론 엔진"]
    L["ux-lint/*"]
    XY["layout-inference/xyCut"]
  end

  subgraph Output["3. 멀티모달 출력 & 영속화 엔진"]
    PC["prompt-compiler"]
    CG["codegen/*"]
    CAP["capture-engine"]
    HO["handoff/exportHandoff"]
    DB["persistence/db"]
  end

  Edit --> Verify
  Verify --> Output
  Edit <--> DB
```

---

## 1. `sandbox/` — 캔버스 인터랙션 & 기하 계산
- **`smartGuides.ts`**: 8px 그리드 스냅(`snapToGrid`), 주변 노드 중심/가장자리 정렬 가이드(`computeSmartSnap`), 8방향 리사이즈 바운딩 계산(`computeResizedBounds`), 마키 교차 판정(`rectsIntersect`).
- **`markId.ts`**: 화면 내 모든 노드에 시각 순서 기반 계층형 Set-of-Mark ID(`M1`, `M1.1`, `M2`...)를 자동 부여(`assignHierarchicalMarkIds`).
- **`directTextEdit.ts`**: 노드 내부 텍스트 슬롯 탐색(`collectEditableTextSlots`, `findClickedTextSlot`) 및 인라인 편집 패치 생성.
- **`itemCount.ts`**: 리스트·카드 그리드·테이블 행 개수 동적 증감 제어(`getItemCountControls`, `buildItemCountPropPatch`).
- **`styleOverride.ts`**: `NodeStyleOverride`를 실제 인라인 CSS 스타일로 변환(`buildNodeOverrideStyle`) 및 빠른 컬러 스와치 제공.

## 2. `composability/matrix.ts` — 소켓 기반 블록 합성
- 12개 `SocketTag`(`INLINE_ACTION`, `FORM_FIELD`, `DATA_WIDGET`, `OVERLAY_PANEL` 등)와 `FUSION_RECIPES`를 기반으로, 드래그 중인 블록이 어떤 호스트 컨테이너의 어느 슬롯/앵커에 결합 가능한지 실시간 판정(`evaluateBlockComposition`, `findCompatibleHostsOnArtboard`, `hitTestCompositionCandidate`).
- 순환 참조 방지(`isDescendantOf`) 및 중첩 좌표계의 절대 바운딩 계산(`getAbsoluteBounds`).

## 3. `swap/alternatives.ts` — 역할 기반 컴포넌트 교체
- 선택된 블록의 역할을 유지하면서 대안 컴포넌트로 즉시 스왑할 후보를 추천(`getSwapAlternatives`, `SWAP_ROLE_GROUPS`).
- 산업군별 프리셋 팩(`INDUSTRY_PACKS`, `getIndustryPackItems`) 조회.

## 4. `ux-lint/` — 오프라인 UX 감사 & 자동 수정
- **`analyzer.ts`**: `runOfflineUxLint` — 캔버스 노드의 겹침, 화면 이탈, 과도한 밀도, 필수 상태(Loading/Empty/Error) 누락, 타이포 위계 등을 오프라인으로 진단.
- **`autoFixer.ts`**: `computeDesignAuditReport`로 카테고리별 점수 리포트를 생성하고, `applySingleAutoFix` / `applyAllAutoFixes`로 캔버스 문서에 자동 교정 패치를 적용.

## 5. `layout-inference/xyCut.ts` — XY-Cut 공간 레이아웃 추론
- 절대 좌표(`x, y, width, height`)로 배치된 자유 캔버스 노드를 재귀적 XY-Cut 분할로 분석하여 시맨틱 레이아웃 트리(`row`, `col`, `grid`, `stack`)를 추론(`inferArtboardLayout`).
- AI 모델이 공간 배치를 정확히 이해하도록 **ASCII Spatial Map**(`generateAsciiSpatialMap`)과 들여쓰기 트리 요약(`formatInferredTreeLines`)을 생성.

## 6. `prompt-compiler/compiler.ts` — 멀티타깃 AI 프롬프트 컴파일러
- 5가지 출력 타깃(`coding-agent`, `stitch-design-md`, `v0-lovable`, `compact-chat`, `json-ir`), 한국어/영어(`ko`/`en`), 상세도(`concise`/`standard`/`detailed`) 조합으로 구조화된 스펙을 생성(`compileStudioPrompt`).
- 독립적인 디자인 시스템 명세서(`compileDesignMd`) 및 대략적 토큰 수 추정(`estimateTokenCount`) 제공.

## 7. `codegen/` — 코드 및 에이전트 스킬 번들 생성
- **`reactExporter.ts`**: 현재 프로젝트의 테마 토큰, 라우트, 추론된 레이아웃 트리를 바탕으로 실행 가능한 React + Tailwind 스타터 파일 세트(`generateStarterAppFiles`)를 생성.
- **`agentSkillBundle.ts`**: AI 코딩 에이전트가 바로 읽고 작업할 수 있는 `SKILL.md`(`buildAgentSkillMd`), `ROUTES_AND_FLOWS.md`(`buildRoutesAndFlowsMd`), `AUDIT_REPORT.md`(`buildAuditReportMd`), `README.md`(`buildPackageReadmeMd`)를 생성.

## 8. `capture-engine/capture.ts` — 고해상도 캡처 & 스마트 슬라이스
- `@zumer/snapdom` + `modern-screenshot` 폴백을 이용해 아트보드 PNG 캡처(`captureArtboardPng`) 및 SoM 번호가 결합된 컴포짓 스펙 시트(`buildCompositeSpecSheetPng`)를 생성.
- 세로로 긴 페이지의 경우 컴포넌트 경계를 침범하지 않도록 절단선을 계산(`computeSmartSliceBoundaries`).

## 9. `handoff/exportHandoff.ts` — 패키징 & 파일 시스템 핸드오프
- 프롬프트, `DESIGN.md`, 생성된 React 코드, 캡처 PNG, Agent Skill 문서를 `fflate`로 무압축/압축 ZIP 아카이브(`buildAiPackageZipBlob`)로 묶어 다운로드하거나, File System Access API(`saveAiPackageToLocalFolder`)로 로컬 폴더에 직접 기록.
- 프로젝트 JSON 내보내기(`exportProjectJsonFile`) 및 Zod 스키마 기반 임포트(`parseImportedProjectJson`).

## 10. `persistence/db.ts` — IndexedDB 로컬 스토리지
- `Dexie` 기반 `projects`, `prefabs`, `blobs` 테이블 CRUD 및 메모리 누수를 방지하는 ObjectURL 캐시 관리.
