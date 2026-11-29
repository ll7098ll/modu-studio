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

**Modu Studio**는 비디자이너와 개발자 모두가 피그마/XD 같은 복잡한 툴 학습 없이 **캔바 · 미리캔버스처럼 템플릿과 레고 섹션을 조합하고 원클릭으로 자동 스타일링**한 뒤, 완성된 화면을 **코딩 에이전트(Claude Code, Cursor, Antigravity, v0 등)가 즉시 구현할 수 있는 멀티모달 스펙(프롬프트 · DESIGN.md · React 코드 · Set-of-Mark PNG · Agent Skill ZIP)**으로 변환해 주는 **Local-First 웹 스튜디오**입니다.

- **간편 조합 모드(기본) ↔ 정밀 프로 모드**: 기본은 캔바형 6대 시각 메뉴·상단 1줄 속성 바·하단 페이지 스트립으로 초간편 편집하고, 필요 시 클릭 한 번으로 피그마형 프로 워크벤치로 전환합니다.
- **백엔드 불필요 (Local-First)**: 7대 자동 적용 엔진(브랜드 키트 · 이미지 색상 추출 · 4안 자동 조합 · 웹↔모바일 변환 등)과 프로젝트 저장(Dexie IndexedDB)이 100% 브라우저 로컬에서 0ms로 동작합니다.
- **시각적 조립 + 구조적 추론 + 품질 보증**: XY-Cut 레이아웃 추론과 오프라인 UX Lint 자동 정돈으로 초보자가 조립해도 깨지지 않는 완성도를 유지합니다.

---

## 🧩 핵심 기능

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/canvas.svg" width="32" align="left" hspace="10" />
      <strong>캔바형 간편 조합 · 13종 앱 레이아웃 쉘</strong><br/><br/>
      <strong>216종 풀 템플릿</strong> · <strong>160종 레고 섹션</strong> · <strong>12종 텍스트 조합</strong>을 클릭 한 번에 겹침 없이 쌓고, <strong>3단 앱 · 스튜디오 워크벤치 · AI 캔버스 · IDE 분할 · 플레이어 앱</strong> 등 13종 앱 쉘과 <code>↑/↓</code> 순서 이동 · <strong>다른 디자인 6종 즉시 교체</strong>를 지원합니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/catalog.svg" width="32" align="left" hspace="10" />
      <strong>현대 웹앱 스튜디오 &amp; 356종 모듈 카탈로그</strong><br/><br/>
      바이브코딩 IDE · AI 리서치 노트북 · 슬랙/노션/캘린더 · 화이트보드/폼/영상 편집기 · SQL/API 툴까지 <strong>48종 현대 웹앱 템플릿</strong>을 포함합니다. 한 줄 입력 <strong>4안 자동 조합</strong>, <code>es-hangul</code> 한글 초성 검색, <strong>356종 UI 블록</strong> · <strong>28종 업종 콘텐츠 팩</strong>을 제공합니다.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/themes.svg" width="32" align="left" hspace="10" />
      <strong>36종 WCAG AA 테마 · 4축 리믹스 · 이미지 색상 추출</strong><br/><br/>
      <strong>36종 디자인 시스템 프리셋</strong>(전수 WCAG AA 4.5:1 검증), 5종 표면 질감(헤어라인·소프트카드·브루탈·에디토리얼·글래스), 원클릭 <code>분위기 셔플</code>, <strong>로고/스크린샷 1장 업로드 시 OKLCH 자동 배색 추출</strong>을 지원합니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/ux-lint.svg" width="32" align="left" hspace="10" />
      <strong>웹 ↔ 모바일 1클릭 변환 &amp; S등급 자동 품질 게이트</strong><br/><br/>
      완성한 데스크톱(1280px) 화면을 <code>XY-Cut</code> 기반으로 <strong>모바일(390px) 화면으로 자동 변환</strong>하고, <code>✨ 자동 정돈</code>과 자동 품질 테스트(<code>templateQuality.test.ts</code>)로 전 템플릿 0 겹침 · 0 오버플로우 · S등급(90+)을 유지합니다.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/prototype.svg" width="32" align="left" hspace="10" />
      <strong>하단 페이지 스트립 · 자동 플로우 연결</strong><br/><br/>
      하단 필름스트립에서 여러 페이지를 캔바 슬라이드처럼 추가·복제하고, <code>화면 자동 연결</code>로 CTA 버튼과 라우트를 자동 배선해 내장 프로토타입 플레이어에서 즉시 눌러볼 수 있습니다.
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
  A["1. 한 줄 4안 조합 / 216종 템플릿 · 13종 앱 쉘"] --> B["2. 브랜드 키트(28업종) · 160종 섹션 조합"]
  B --> C["3. 36종 테마 셔플 · 모바일 자동변환"]
  C --> D["4. S등급 자동 정돈 · XY-Cut 추론"]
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
│   │   ├── workbench/          # 캔바형 간편 레일·드로어·상단 컨텍스트 바·하단 페이지 스트립·4안 자동 조합 모달 + 프로 인스펙터
│   │   ├── output/             # AiOutputStudioModal (멀티모달 AI 출력 스튜디오)
│   │   ├── preview/            # 정적 아트보드 및 LRU 캐시 템플릿 프리뷰
│   │   └── layout/             # SiteShell, Header, Footer, Dialog
│   ├── engines/                # 11개 핵심 순수 TypeScript 엔진 (7대 Auto-Apply, XY-Cut, Prompt Compiler, UX Lint, Codegen 등)
│   ├── registry/               # 356종 블록 카탈로그, 160종 섹션 레시피, 12종 텍스트 조합, 36종 테마, 13종 쉘 · 216종 템플릿
│   ├── store/                  # Zustand 스토어 (useStudioStore + Immer Patches, useCanvasSessionStore)
│   ├── constants/              # 단축키 단일 소스(SHORTCUT_GROUPS)
│   ├── types/                  # 핵심 도메인 타입 (studio.ts) 및 Zod 검증 스키마 (schema.ts)
│   └── __tests__/              # Vitest 엔진 · 216종 템플릿 S등급 품질 게이트 단위 테스트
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
| [ENGINES.md](./docs/ENGINES.md) | `src/engines/` 하위 11개 핵심 엔진(7대 Auto-Apply, XY-Cut, UX Lint, Prompt Compiler, Codegen 등) 상세 명세 |
| [CATALOG_AND_THEMES.md](./docs/CATALOG_AND_THEMES.md) | 356종 블록 카탈로그, 13종 앱 쉘, 36종 WCAG AA 테마, 160종 섹션, 216종 템플릿 확장 가이드 |
| [SHORTCUTS_AND_UX.md](./docs/SHORTCUTS_AND_UX.md) | 전체 키보드 단축키, 스마트 가이드, 프로토타입 플레이어 사용법 |
| [DEPLOYMENT.md](./docs/DEPLOYMENT.md) | 정적 빌드 및 Vercel / Netlify / GitHub Pages 배포 가이드 |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | 개발 환경 세팅, 코딩 컨벤션(Biome), PR 가이드 |
| [CHANGELOG.md](./CHANGELOG.md) | 버전별 변경 이력 |

---

## 📄 라이선스

이 프로젝트는 [MIT License](./LICENSE) 하에 배포됩니다.
