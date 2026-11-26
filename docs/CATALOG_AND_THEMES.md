# Block Catalog, Themes & Templates Guide

`src/registry/`는 Modu Studio의 모든 UI 블록 정의, 렌더러, 테마 프리셋, 스타터 템플릿을 관리합니다.

---

## 1. 블록 카탈로그 구조 (`src/registry/catalog/`)

총 **508개의 모듈 블록**이 7개 레지스트리 파일에 정의되어 있으며, UI에서는 **4대 슈퍼그룹 · 13개 카테고리**와 **큐레이션된 shadcn/ui 프리미티브 뷰**로 제공됩니다.

### 소스 모듈별 블록 분포

| 파일 | 블록 수 | 주요 내용 |
| :--- | :---: | :--- |
| `shadcnPrimitives.ts` | 57 | Button, Input, Select, Dialog, Sheet, Tabs, Table 등 표준 프리미티브 |
| `typographyBlocks.ts` | 32 | H1~H3, 본문, 인용문, Kbd, 아이콘, 타이포 배지 |
| `coreBlocks.ts` | 115 | 프레임, 네비게이션, 폼, 데이터 테이블, 차트, 오버레이 기본 블록 |
| `domainBlocks.ts` | 82 | AI 에이전트, SaaS, 대시보드, 분석, 협업 도메인 블록 |
| `experienceBlocks.ts` | 55 | 빈 상태, 스켈레톤, 온보딩, UX 주석 스티커, 제스처/모션 가이드 |
| `expandedBlocks.ts` | 57 | 마케팅 랜딩, 요금제, 인증(Auth), 미디어/소셜 확장 블록 |
| `industryBlocks.ts` | 110 | 커머스, 핀테크, 헬스케어, 여행/예약, DevOps, EdTech 특화 블록 |
| **합계** | **508** | `ALL_CATALOG_ITEMS` (`src/registry/catalog/index.ts`) |

### 4대 슈퍼그룹 & 13개 카테고리

| 슈퍼그룹 | 포함 카테고리 |
| :--- | :--- |
| **① 텍스트 · 폼 · 프레임 (`basics`)** | `typography`, `inputs`, `frames` |
| **② 탐색 · 데이터 · 차트 (`navigation-data`)** | `navigation`, `data`, `charts` |
| **③ AI · 랜딩 · 서비스 모듈 (`domain-ai`)** | `ai`, `marketing`, `saas`, `commerce`, `media` |
| **④ 모달 · 상태 · UX 스티커 (`overlays-ux`)** | `overlays`, `ux` |

### 검색 엔진 (`searchCatalog`)
- **한글 초성 검색**: `es-hangul`의 `getChoseong`으로 초성 인덱스를 사전 생성하여 `ㅊㅌ`(차트), `ㅂㅌ`(버튼) 입력 시 즉시 매칭합니다.
- **다국어 직접 + 퍼지 검색**: 영문명, 한글명, shadcn 표준명, 태그, 설명에 대해 부분 일치(Direct)와 `Fuse.js` 퍼지 결과를 병합하여 중복 없이 반환합니다.

---

## 2. 패밀리 렌더러 (`src/registry/renderers/`)

모든 블록은 `BlockRenderer.tsx`를 진입점으로 각 패밀리 렌더러(`CoreFamilyRenderers`, `ShadcnPrimitiveRenderers`, `DomainFamilyRenderers`, `ExperienceFamilyRenderers`, `IndustryFamilyRenderers`, `TypographyAndExpandedRenderers`)에 위임되며, 현재 프로젝트의 `DesignSystemConfig`와 `FidelityLevel(lofi | midfi | hifi)`을 실시간 반영합니다.

---

## 3. 디자인 시스템 테마 프리셋 (`src/registry/themes/presets.ts`)

12종의 검증된 디자인 시스템 프리셋과 `culori` 기반 커스텀 Accent 팔레트 생성기(`generatePaletteFromAccent`)를 제공합니다.

1. **Clean SaaS**
2. **Linear Precision Dark**
3. **Fintech Crisp**
4. **Editorial Paper**
5. **Neo-Brutalist Studio**
6. **Soft Bento Apple**
7. **DevOps Console**
8. **Warm Commerce**
9. **Clinical Mint (Healthcare)**
10. **Hospitality Coral (Travel/Food)**
11. **Obsidian Wealth (Trading/Luxury)**
12. **EdTech Fresh (Learning)**

---

## 4. 스타터 & 멀티스크린 템플릿 (`src/registry/templates/`)

- **단일 화면 스타터 템플릿**: SaaS Dashboard, AI Workspace, Healthcare Portal, Travel Booking App, DevOps Console, Food Commerce App, Landing Page, Mobile Fintech, Linear Kanban, Blank Sandbox
- **멀티스크린 플로우 템플릿**: `saas-multipage-flow`, `mobile-commerce-flow`, `healthcare-booking-flow`, `ai-launch-flow`
- **프리셋 스크린 추가 (`PresetScreenKind`)**: `dashboard`, `login`, `detail`, `settings`, `checkout`, `landing`, `blank`, `mobile-pair`

---

## 5. 새 블록 추가 방법

1. 적합한 카탈로그 파일(`src/registry/catalog/*.ts`)에 `CatalogItem` 엔트리 추가 (`type`, `category`, `name`, `koName`, `defaultSize`, `tags`, `defaultProps`, 소켓 정보).
2. 해당 패밀리 렌더러(`src/registry/renderers/*.tsx`)에 렌더링 분기 구현.
3. `npm run lint && npm test && npm run build`로 타입·렌더링 무결성 확인.
