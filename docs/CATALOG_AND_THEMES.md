# Block Catalog, Themes & Templates Guide

`src/registry/`는 Modu Studio의 모든 UI 블록 정의, 패밀리 렌더러, 테마 프리셋, 섹션 레시피, 13종 앱 레이아웃 쉘, 스타터 템플릿을 관리합니다.

---

## 1. 블록 카탈로그 구조 (`src/registry/catalog/`)

총 **416종의 고유 UI/UX 모듈 블록**이 15개 레지스트리 파일에 정의되어 있으며, UI에서는 **4대 슈퍼그룹 · 13개 카테고리**와 **큐레이션된 shadcn/ui 프리미티브 뷰**로 제공됩니다.

### 소스 모듈별 블록 분포

| 파일 | 블록 수 | 주요 내용 |
| :--- | :---: | :--- |
| `shadcnPrimitives.ts` | 21 | 아이콘, 체크박스, 라디오, 폼 필드, 인풋 그룹, 프로그레스, 스피너, 토글 등 프리미티브 |
| `typographyBlocks.ts` | 14 | H1~H3, 본문, Eyebrow, 인용구, 콜아웃, 체크리스트, Key-Value, Kbd, 브랜드 로고 |
| `coreBlocks.ts` | 54 | 프레임, 네비게이션, 버튼/입력 폼, 데이터 테이블·리스트·트리·캘린더 기본 블록 |
| `domainBlocks.ts` | 49 | 차트/KPI, AI 에이전트, 마케팅 히어로/요금제, SaaS 칸반/간트, 커머스·핀테크 |
| `experienceBlocks.ts` | 32 | 미디어/플레이어/지도, 모달/드로어/바텀시트, 빈 상태/스켈레톤, UX 주석/제스처 스티커 |
| `expandedBlocks.ts` | 56 | 고급 입력(OTP·서명·태그·전화번호), 메가메뉴, 위저드, 2FA, 404/영수증 상태 화면 |
| `industryBlocks.ts` | 36 | 헬스케어, 여행/항공, 푸드/배달, 부동산, 에듀테크, DevOps, 스마트홈 특화 블록 |
| `conversionAndDataBlocks.ts` | 24 | 마키 띠, 요금 계산기, 코호트·워터폴·트리맵·레이더·산점도·90일 SLA·호가창 차트 |
| `workplaceAndCommerceBlocks.ts` | 24 | 전자결재, 연차, OKR, 회의록, 파일 드라이브, 인보이스, 옵션 선택기, 라방, 키오스크 트레이 |
| `lifestyleAndAgentBlocks.ts` | 22 | AI 워크플로우 노드, HITL 승인, RAG 소스, 토큰 비용, .env, ERD, 펫·법률·청첩장·EV·물류·e스포츠 |
| `webAppBlocks.ts` | 24 | 슬랙 채팅, AI 메일 뷰어, 타임블록 캘린더, 화이트보드, 폼 빌더, 영상 타임라인, 슬라이드, 바이브코딩 프리뷰, SQL 그리드, Postman API, 로그 APM, 포모도로, 북마크 리더 |
| `essentialBlocks.ts` | 18 | 기본기: 글머리 목록, 작은 설명 글, 가격 · 강조 글자, 글자 · 삭제 · 좋아요 · 공유 · 하단 고정 버튼, 고르는 칩, 여러 개 고르기, 금액 · 사진 · 만족도 · 카드 번호 입력, 칸 나누기 격자, 빈 공간, 꼬리표 묶음 |
| `landingSectionBlocks.ts` | 12 | 소개 페이지 섹션: 자주 묻는 질문, 문의 양식, 이용 방법 단계, 좌우 번갈아 소개, 아이콘 장점 줄, 한 줄 큰 후기, 영상 첫인상, 행사 일정표, 작업 사례, 채용 공고, SNS 사진 모음, 사진 크게 보기 |
| `mobileAppBlocks.ts` | 14 | 휴대폰 앱 부품: 설정 줄, 묶음 목록, 말풍선, 메시지 입력 줄, 밀어서 지우는 줄, 당겨서 새로고침, 쪽 표시 점, 홈 화면 위젯, 잠금 화면 알림, 아래 필터 창, 시작 화면, 프로필 머리, 빠른 메뉴 격자, 검색 추천어 |
| `workPatternBlocks.ts` | 16 | 상태 · 업무 패턴: 일괄 작업 바, 빈 표, 입력 오류, 불러오는 중, 인터넷 끊김, 검색 결과 없음, 권한 없음, 업로드 창, 알림 모음, 내 계정 메뉴, 언어 바꾸기, 기간 빠르게 고르기, 조건 만들기, 저장 안 됨 줄, 변경 기록, 활동 기록 |
| **합계** | **416** | `ALL_CATALOG_ITEMS` (`src/registry/catalog/index.ts`) |

### 블록 완성 기준 (`src/__tests__/catalogContract.test.tsx`)

위 마지막 네 파일의 60종은 카탈로그에 넣는 것만으로 끝나지 않고 아래를 모두 갖춰야 테스트를 통과합니다. 새 묶음을 추가할 때도 같은 기준을 따르고, 테스트의 `CONTRACT_TYPES`에 종류를 더합니다.

| 영역 | 기준 |
| :--- | :--- |
| 공통 | 변형 3개 이상이 모두 다르게 그려짐 · 테마 토큰만 사용(흰색 외 고정 색 금지) · 전용 미니 아이콘 · 문법이 맞는 React 코드 내보내기 · 교체 추천 그룹 |
| 간편 모드 | 손으로 쓴 쉬운 이름과 "언제 쓰는지"(전문 용어 없이) · 쓰임새 묶음에 속함 · 쉬운 이름과 초성으로 검색됨 · 섹션은 켜고 끄는 부품 2개 이상 |
| 프로 모드 | 인스펙터 입력 항목(기본값 포함) · 목록형은 개수 조절 · 화면에서 고친 글자가 속성으로 돌아감 |
| 상태 블록 | `role="alert"`/`status`/`aria-busy` 등으로 화면 읽기 프로그램에 알림 |

새 블록은 묶음마다 카탈로그(`catalog/*Blocks.ts`), 렌더러(`renderers/*Renderers.tsx`), 미니 아이콘(`components/workbench/*Glyphs.tsx`), 코드 내보내기(`engines/codegen/*Export.ts`) 파일을 하나씩 두고 `BlockRenderer.tsx` · `MiniComponentGlyph.tsx` · `reactExporter.ts`에 한 줄로 연결합니다.

### 4대 슈퍼그룹 & 13개 카테고리

| 슈퍼그룹 | 포함 카테고리 |
| :--- | :--- |
| **① 텍스트 · 폼 · 프레임 (`basics`)** | `typography`, `inputs`, `frames` |
| **② 탐색 · 데이터 · 차트 (`navigation-data`)** | `navigation`, `data`, `charts` |
| **③ AI · 랜딩 · 서비스 모듈 (`domain-ai`)** | `ai`, `marketing`, `saas`, `commerce`, `media` |
| **④ 모달 · 상태 · UX 스티커 (`overlays-ux`)** | `overlays`, `ux` |

### 검색 엔진 (`searchCatalog`)
- **한글 초성 검색**: `es-hangul`의 `getChoseong`으로 초성 인덱스를 사전 생성하여 `ㅊㅌ`(차트), `ㅂㅇㅂㅋㄷ`(바이브코딩), `ㅍㅁㄷㄹ`(포모도로) 입력 시 즉시 매칭합니다.
- **다국어 직접 + 퍼지 검색**: 영문명, 한글명, shadcn 표준명, 태그, 설명에 대해 부분 일치(Direct)와 `Fuse.js` 퍼지 결과를 병합하여 중복 없이 반환합니다.

---

## 2. 패밀리 렌더러 (`src/registry/renderers/`)

모든 블록은 `BlockRenderer.tsx`를 진입점으로 9개 패밀리 렌더러(`CoreFamilyRenderers`, `ShadcnPrimitiveRenderers`, `DomainFamilyRenderers`, `ExperienceFamilyRenderers`, `IndustryFamilyRenderers`, `TypographyAndExpandedRenderers`, `ConversionAndDataRenderers`, `WorkplaceAndCommerceRenderers`, `LifestyleAndAgentRenderers`, `WebAppFamilyRenderers`)와 SVG 아트워크(`VisualArtwork.tsx`)에 위임되며, `DesignSystemConfig`와 `FidelityLevel(lofi | midfi | hifi)`을 실시간 반영합니다.

---

## 3. 디자인 시스템 테마 프리셋 & 4축 리믹스 (`src/registry/themes/presets.ts`)

**36종의 WCAG AA(4.5:1+) 검증 디자인 시스템 프리셋**과 `culori` 기반 커스텀 OKLCH 조화 팔레트 생성기(`generatePaletteFromAccent`, `generateHarmonyPalette`), **5종 표면 질감(`SurfaceArchetype`)**을 제공합니다.

- **기본 12종**: Clean SaaS, Linear Precision Dark, Fintech Crisp, Editorial Paper, Neo-Brutalist Studio, Soft Bento Apple, DevOps Console, Warm Commerce, Clinical Mint, Hospitality Coral, Obsidian Wealth, EdTech Fresh
- **도메인·브랜드 20종**: Notion Minimal, Seongsu Roastery Warm, Rose Petal Beauty, Olive Botanical, Cobalt Enterprise, Midnight Slate Pro, Emerald Banking, Terracotta Craft, Nordic Ice, Noir Magazine Dark, Sunset Creator Pop, Forest Night Studio, Wedding Ivory Silk, Pet Butter Cream, Legal Oxford Navy, Cyber Arena, Civic Clean Blue, Electric Mobility, Matcha Zen Minimal, Swiss International Grid
- **현대 웹앱 특화 4종 (v0.5.0)**: `raycast-obsidian` (레이캐스트 옵시디언 다크), `figma-neutral` (피그마 뉴트럴 툴), `supabase-emerald` (수파베이스 에메랄드 스튜디오), `paper-studio` (페이퍼 포커스 스튜디오)

---

## 4. 13종 앱 레이아웃 쉘 · 179종 섹션 · 216종 템플릿 (`src/registry/sections/`, `src/registry/templates/`)

### 13종 앱 레이아웃 쉘 (`ScreenLayoutShell` in `composeTemplate.ts`)
- **웹 · 커머스 · 모바일 기본 8종**: `stack`, `sidebar-left`, `icon-rail`, `facet-sidebar`, `docs-toc`, `split-screen`, `tablet-pos`, `mobile-app`
- **현대 웹앱 전용 5종 (v0.5.0)**:
  - `app-3pane`: 좌측 네비 + 중앙 목록/피드 + 우측 상세/인스펙터 (Slack, Gmail/Superhuman, Linear Inbox, Calendar, Readwise)
  - `studio-workbench`: 좌측 툴/레이어 + 중앙 캔버스/스테이지 + 우측 속성 인스펙터 + 선택적 하단 타임라인 (Miro, Tally, CapCut Web, Gamma, Design Tokens)
  - `ai-canvas`: 좌측 히스토리/소스 + 중앙 AI 스트리밍 채팅 + 우측 라이브 프리뷰/문서 캔버스 (Bolt.new, v0, NotebookLM, Notion AI)
  - `ide-workbench`: 좌측 파일/스키마/컬렉션 트리 + 중앙 에디터/SQL/HTTP + 우측 실행 결과/환경변수 (Supabase Studio, Postman, Coding Lab, APM)
  - `player-app`: 좌측 라이브러리 + 중앙 카탈로그/타이머 + 하단 고정 오디오/컨트롤 독 (Spotify Web, 포모도로 집중 앱)

### 섹션 레시피 · 텍스트 조합 · 템플릿 현황
- **179종 모듈형 레고 섹션 레시피 (`src/registry/sections/`)**: 16개 기능군(`header`, `hero`, `features`, `commerce`, `dashboard`, `data`, `pricing`, `social`, `cta-auth`, `ai-dev`, `webapp-collab`, `webapp-studio`, `mobile-app`, `tablet-kiosk`, `auth-system`, `footer`). 모든 레시피는 `1280px`, `980px`, `390px` 3개 폭에서 0 겹침·0 오버플로우로 검증됩니다. 소개 섹션 11종(`recipes/landingSections.ts`)은 휴대폰 높이를 `landingHeights.ts`에서 따로 정해 웹 → 휴대폰 변환에서도 잘리지 않으며, 휴대폰 화면 6종(`recipes/mobileAppSections.ts`)과 관리자 화면 2종(`recipes/workPatternSections.ts`)은 길 안내 단계에서 먼저 추천됩니다.
- **12종 텍스트 조합 (`src/registry/sections/textPairings.ts`)**: 미리 조판된 대제목+CTA, 숫자 3열 통계, 인용구, 체크리스트, 3단계 가이드, 할인 배지+가격 세트.
- **216종 풀 페이지 & 멀티스크린 템플릿 (`starterTemplates.ts` + `composeTemplate.ts` + `blueprints/*`)**:
  - 수작업 스타터 14종 + 선언적 블루프린트 **202종** (랜딩·대시보드·쇼핑몰·모바일 390px·태블릿/키오스크·로컬 예약·포트폴리오·인증/시스템·멀티플로우 + **현대 웹앱 48종**)
  - 모든 템플릿은 **스마트 브랜드 키트(28종 업종 콘텐츠 팩)**와 결합해 내 브랜드명·업종 카피·색상으로 자동 치환되며, `src/__tests__/templateQuality.test.ts`에서 전수 **S등급(90점+)** 자동 검증을 통과합니다.

---

## 5. 새 블록 · 템플릿 추가 방법

1. 적합한 카탈로그 파일(`src/registry/catalog/*.ts`)에 `CatalogItem` 엔트리 추가 (`type`, `category`, `name`, `koName`, `defaultSize`, `tags`, `defaultProps`, `rendererFamily`).
2. 해당 패밀리 렌더러(`src/registry/renderers/*.tsx`)와 `BlockRenderer.tsx`, `reactExporter.ts`에 렌더링/코드 출력 분기 추가.
3. 필요 시 `src/registry/sections/recipes/*.ts`에 반응형 레시피를 추가하고 `src/registry/templates/blueprints/*.ts`에 블루프린트 등록.
4. `npm test && npm run lint && npm run build`로 0 겹침·0 오버플로우·WCAG AA·S등급 품질 게이트 확인.
