<div align="center">

![Modu Studio Banner](./docs/assets/banner.svg)

# Modu Studio

**누구나 블록처럼 조립하는 모듈형 UI/UX 디자인 · 멀티모달 AI 스펙 스튜디오**
*Effortless modular UI/UX design and multimodal AI spec studio*

[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=18191C)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Biome](https://img.shields.io/badge/Biome-Lint_%26_Format-60A5FA?style=flat-square&logo=biome&logoColor=18191C)](https://biomejs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-Tested-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-FF5436?style=flat-square)](./LICENSE)
[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-FF5436?style=flat-square&logo=githubpages&logoColor=white)](https://ll7098ll.github.io/modu-studio/)

[🌐 라이브 데모](https://ll7098ll.github.io/modu-studio/) · [빠른 시작](#-빠른-시작) · [핵심 기능](#-핵심-기능) · [아키텍처](#-시스템-아키텍처) · [개발 문서](#-개발-문서-허브) · [기여 가이드](./CONTRIBUTING.md)

</div>

---

## ✨ 왜 Modu Studio인가요?

**Modu Studio**는 비디자이너와 개발자 모두가 복잡한 툴 학습 없이 **레고 블록을 조립하듯 UI/UX 화면을 설계**하고, 완성된 화면을 **코딩 에이전트(Claude Code, Cursor, Antigravity, v0 등)가 즉시 구현할 수 있는 멀티모달 스펙(프롬프트 · DESIGN.md · React 코드 · Set-of-Mark PNG · Agent Skill ZIP)**으로 변환해 주는 **Local-First 웹 스튜디오**입니다.

- **백엔드 불필요 (Local-First)**: 모든 프로젝트, 커스텀 프리팹, 레퍼런스 이미지는 브라우저 내 **Dexie(IndexedDB)**에 자동 저장됩니다.
- **시각적 조립 + 구조적 추론**: 자유 캔버스에 배치한 블록을 **XY-Cut 알고리즘**으로 계층형 레이아웃 트리(`Row / Col / Grid`)로 자동 추론합니다.
- **실시간 품질 보증**: 내장 오프라인 **UX 린트 & Auto-Fixer**가 대비, 간격, 계층, 빈 상태 등 UX 결함을 감지하고 원클릭으로 교정합니다.

---

## 🧩 핵심 기능

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/canvas.svg" width="32" align="left" hspace="10" />
      <strong>무한 샌드박스 캔버스 &amp; 스마트 조립</strong><br/><br/>
      픽셀 눈금자, 1px/8px 정밀 이동(Nudge), 스마트 정렬·간격 가이드, 소켓 기반 자동 합성(Composability Matrix), 인라인 텍스트 직접 편집, 100단계 Immer Delta 실행 취소/다시 실행을 지원합니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/catalog.svg" width="32" align="left" hspace="10" />
      <strong>508개 모듈 카탈로그 &amp; 한글 초성 검색</strong><br/><br/>
      4대 슈퍼그룹 · 13개 카테고리 · shadcn/ui 프리미티브와 산업군별 도메인 블록을 제공합니다. <code>es-hangul</code> 초성 검색(예: <code>ㅊㅌ</code> → 차트)과 <code>Fuse.js</code> 퍼지 검색, <code>⌘K</code> 커맨드 팔레트를 지원합니다.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/themes.svg" width="32" align="left" hspace="10" />
      <strong>12종 디자인 시스템 테마 &amp; 3단계 피델리티</strong><br/><br/>
      Clean SaaS, Linear Precision Dark, Fintech Crisp, Neo-Brutalist 등 12종 프리셋과 Accent 컬러 기반 자동 팔레트 생성(<code>culori</code>), <code>LoFi / MidFi / HiFi</code> 즉시 전환을 지원합니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/ux-lint.svg" width="32" align="left" hspace="10" />
      <strong>오프라인 UX 린트 &amp; Auto-Fixer</strong><br/><br/>
      접근성, 레이아웃 정렬, 상태 누락(Loading/Empty/Error), 정보 밀도를 자동 감사하고 카테고리별 점수와 원클릭 자동 수정(Single / Batch Auto-Fix)을 제공합니다.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/prototype.svg" width="32" align="left" hspace="10" />
      <strong>멀티스크린 플로우 맵 &amp; 프로토타입 플레이어</strong><br/><br/>
      단일 화면(Focus)과 전체 플로우 맵(<code>⇧F</code>)을 오가며 화면 간 이동 경로(<code>ScreenFlowEdge</code>)를 연결하고, 내장 프로토타입 플레이어에서 실제 인터랙션을 검증할 수 있습니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/ai-spec.svg" width="32" align="left" hspace="10" />
      <strong>멀티모달 AI 스펙 &amp; 코드 원클릭 출력</strong><br/><br/>
      코딩 에이전트 프롬프트, <code>DESIGN.md</code>, v0/Lovable 스펙, JSON IR, React+Tailwind 스타터 앱, Set-of-Mark(<code>M1..Mn</code>) 캡처 PNG, Agent Skill 번들(<code>.zip</code>)을 즉시 내보냅니다.
    </td>
  </tr>
</table>

---

## 🔄 4단계 워크플로우 파이프라인

![Modu Studio 4-Stage Workflow Pipeline](./docs/assets/workflow-pipeline.svg)

```mermaid
flowchart LR
  A["1. 60초 킥오프 / 템플릿"] --> B["2. 무한 캔버스 조립"]
  B --> C["3. UX 린트 · 플로우 검증"]
  C --> D["4. XY-Cut 구조 추론"]
  D --> E1["AI 프롬프트 / DESIGN.md"]
  D --> E2["React + Tailwind 코드"]
  D --> E3["Set-of-Mark PNG 캡처"]
  D --> E4["Agent Skill ZIP 번들"]
```

---

## 🏗️ 시스템 아키텍처

![Modu Studio System Architecture](./docs/assets/architecture-overview.svg)

전체 계층 구조, 상태 스토어(`useStudioStore`, `useCanvasSessionStore`), IndexedDB 스키마, 라우팅에 대한 상세 내용은 [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)를 참고하세요.

---

## 🚀 빠른 시작

### 요구 사항
- **Node.js** 20.x 이상 (권장: 22 LTS)
- **npm** 10.x 이상

### 설치 및 실행

```bash
# 1. 레포지토리 클론
git clone https://github.com/ll7098ll/modu-studio.git
cd modu-studio

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행 (기본 포트: 5173)
npm run dev
```

### 주요 스크립트

| 명령어 | 설명 |
| :--- | :--- |
| `npm run dev` | Vite 개발 서버 실행 (`http://localhost:5173`) |
| `npm run build` | TypeScript 타입 체크(`tsc --noEmit`) + 프로덕션 번들 빌드 |
| `npm run preview` | 프로덕션 빌드 로컬 프리뷰 |
| `npm test` | Vitest 단위 테스트 1회 실행 |
| `npm run test:watch` | Vitest 워치 모드 |
| `npm run lint` | Biome 린트 및 포맷 검사 (`src/`) |
| `npm run format` | Biome 자동 포맷 및 안전 수정 적용 |

---

## 📁 프로젝트 디렉토리 구조

```text
modu-studio/
├── public/                     # 정적 자산 (favicon.svg, manifest.webmanifest, Pretendard/JetBrains Mono woff2)
├── docs/                       # 개발 문서 및 SVG 아이콘·배너·아키텍처 도식
├── src/
│   ├── pages/                  # 라우트 페이지 (Intro, ProjectsHub, Templates, Components, ThemesLab, Guide, Studio)
│   ├── components/
│   │   ├── brand/              # ModuLogo 브랜드 컴포넌트
│   │   ├── canvas/             # 무한 캔버스, 플로우 맵, 눈금자, 레드라인, 프로토타입 플레이어
│   │   ├── workbench/          # 좌측 메가 팔레트, 우측 인스펙터, ⌘K 팔레트, 60초 킥오프 위저드
│   │   ├── output/             # AiOutputStudioModal (멀티모달 AI 출력 스튜디오)
│   │   ├── preview/            # 정적 아트보드 및 템플릿 프리뷰
│   │   └── layout/             # SiteShell, Header, Footer, Dialog
│   ├── engines/                # 10개 핵심 순수 TypeScript 엔진 (XY-Cut, Prompt Compiler, UX Lint, Codegen 등)
│   ├── registry/               # 508개 블록 카탈로그, Family 렌더러, 12종 테마 프리셋, 스타터/멀티스크린 템플릿
│   ├── store/                  # Zustand 스토어 (useStudioStore + Immer Patches, useCanvasSessionStore)
│   ├── constants/              # 단축키 단일 소스(SHORTCUT_GROUPS)
│   ├── types/                  # 핵심 도메인 타입 (studio.ts) 및 Zod 검증 스키마 (schema.ts)
│   └── __tests__/              # Vitest 엔진 단위 테스트
├── biome.json                  # Biome 포매터/린터 설정
├── vite.config.ts              # Vite 8 + React + Tailwind v4 설정
└── vitest.config.ts            # Vitest + jsdom 테스트 환경 설정
```

---

## ⌨️ 핵심 단축키 요약

| 단축키 | 동작 | 단축키 | 동작 |
| :--- | :--- | :--- | :--- |
| `V` / `F` / `R` / `T` | 선택 / 프레임 / 박스 / 텍스트 그리기 | `/`, `⌘K` | 빠른 모듈 검색 및 삽입 |
| `A` / `P` | 프로토타입 플로우 연결 / UX 주석 핀 | `⇧F` | 단일 화면 ↔ 플로우 맵 전환 |
| `⌘Z` / `⇧⌘Z` | 실행 취소 / 다시 실행 (Immer Patch) | `⇧M` | Set-of-Mark(`M1..Mn`) 토글 |
| `⌘G` / `⇧A` | 그룹 묶기 / 오토 레이아웃 묶기 | `⇧R` / `⌘\` | 눈금자 토글 / 집중 모드 |
| `Alt + 호버` | 주변 요소 픽셀 간격 측정 | `B` | 전체화면 컴포넌트 시각 도감 |

전체 단축키 및 워크플로우 가이드는 [docs/SHORTCUTS_AND_UX.md](./docs/SHORTCUTS_AND_UX.md)에서 확인할 수 있습니다.

---

## 📚 개발 문서 허브

| 문서 | 설명 |
| :--- | :--- |
| [ARCHITECTURE.md](./docs/ARCHITECTURE.md) | 페이지 라우팅, 상태 스토어, Immer Undo/Redo, Dexie IndexedDB 영속화 구조 |
| [ENGINES.md](./docs/ENGINES.md) | `src/engines/` 하위 10개 핵심 엔진(XY-Cut, UX Lint, Prompt Compiler, Codegen 등) 상세 명세 |
| [CATALOG_AND_THEMES.md](./docs/CATALOG_AND_THEMES.md) | 508개 블록 카탈로그, 한글 초성 검색, 12종 테마 프리셋, 템플릿 확장 가이드 |
| [SHORTCUTS_AND_UX.md](./docs/SHORTCUTS_AND_UX.md) | 전체 키보드 단축키, 스마트 가이드, 프로토타입 플레이어 사용법 |
| [DEPLOYMENT.md](./docs/DEPLOYMENT.md) | 정적 빌드 및 Vercel / Netlify / GitHub Pages 배포 가이드 |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | 개발 환경 세팅, 코딩 컨벤션(Biome), PR 가이드 |
| [CHANGELOG.md](./CHANGELOG.md) | 버전별 변경 이력 |

---

## 📄 라이선스

이 프로젝트는 [MIT License](./LICENSE) 하에 배포됩니다.
