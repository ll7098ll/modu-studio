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

## 3. 디자인 시스템 테마 프리셋 & 4축 리믹스 (`src/registry/themes/presets.ts`)

**24종의 검증된 디자인 시스템 프리셋**과 `culori` 기반 커스텀 OKLCH 조화 팔레트 생성기(`generatePaletteFromAccent`, `generateHarmonyPalette`), **5종 표면 질감(`SurfaceArchetype`)**을 제공합니다.

- **기본 12종**: Clean SaaS, Linear Precision Dark, Fintech Crisp, Editorial Paper, Neo-Brutalist Studio, Soft Bento Apple, DevOps Console, Warm Commerce, Clinical Mint, Hospitality Coral, Obsidian Wealth, EdTech Fresh
- **확장 12종 (v0.4.0)**: Notion Minimal, Seongsu Roastery Warm, Rose Petal Beauty, Olive Botanical, Cobalt Enterprise, Midnight Slate Pro, Emerald Banking, Terracotta Craft, Nordic Ice, Noir Magazine Dark, Sunset Creator Pop, Forest Night Studio

---

## 4. 3계층 섹션 · 텍스트 · 풀 템플릿 (`src/registry/sections/`, `src/registry/templates/`)

- **68종 모듈형 레고 섹션 레시피 (`src/registry/sections/sectionRecipes.ts`)**: 12개 기능군(상단 헤더 · 히어로 · 특장점/벤토 · 상품/예약 · KPI/차트 · 표/보드 · 요금제 · 후기/FAQ · CTA/로그인 · AI/개발자 · 모바일 전용 · 푸터). 모든 섹션은 데스크톱(1280px)과 모바일(390px) 폭에 자동 적응합니다.
- **12종 텍스트 조합 (`src/registry/sections/textPairings.ts`)**: 미리 조판된 대제목+CTA, 숫자 3열 통계, 인용구, 체크리스트, 3단계 가이드, 할인 배지+가격 세트.
- **76종 풀 페이지 & 멀티스크린 템플릿 (`starterTemplates.ts` + `composeTemplate.ts`)**:
  - 기존 수작업 스타터 10종 + 멀티스크린 플로우 4종 + **선언적 조합 템플릿 62종**(랜딩·대시보드·쇼핑몰/상세페이지·모바일 앱 390px·포트폴리오·카페/병원/필라테스/숙소 예약·이벤트/커뮤니티·멀티플로우 5종 추가)
  - 모든 템플릿은 **스마트 브랜드 키트(15종 업종 콘텐츠 팩)**와 결합해 내 브랜드명·업종 카피·색상으로 자동 치환됩니다.
- **프리셋 스크린 추가 (`PresetScreenKind`)**: `dashboard`, `login`, `detail`, `settings`, `checkout`, `landing`, `blank`, `mobile-pair`

---

## 5. 새 블록 추가 방법

1. 적합한 카탈로그 파일(`src/registry/catalog/*.ts`)에 `CatalogItem` 엔트리 추가 (`type`, `category`, `name`, `koName`, `defaultSize`, `tags`, `defaultProps`, 소켓 정보).
2. 해당 패밀리 렌더러(`src/registry/renderers/*.tsx`)에 렌더링 분기 구현.
3. `npm run lint && npm test && npm run build`로 타입·렌더링 무결성 확인.
