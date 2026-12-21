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
[![CI](https://github.com/ll7098ll/modu-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/ll7098ll/modu-studio/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-FF5436?style=flat-square&logo=githubpages&logoColor=white)](https://ll7098ll.github.io/modu-studio/)

[🌐 라이브 데모](https://ll7098ll.github.io/modu-studio/) · [빠른 시작](#-빠른-시작) · [핵심 기능](#-핵심-기능) · [아키텍처](#-시스템-아키텍처) · [개발 문서](#-개발-문서-허브) · [기여 가이드](./CONTRIBUTING.md)

</div>

---

## ✨ 왜 Modu Studio인가요?

**Modu Studio**는 UI/UX 용어를 하나도 몰라도 화면을 만들 수 있게 해 주는 **Local-First 웹 스튜디오**입니다. 무엇을 만들지만 고르면 화면이 준비되고, 다음에 무엇을 넣으면 좋은지 차례로 안내하며, 고른 것은 알맞은 자리에 레고처럼 끼워집니다. 완성한 화면은 **코딩 에이전트(Claude Code, Cursor, Antigravity, v0 등)가 바로 구현할 수 있는 멀티모달 스펙(프롬프트 · DESIGN.md · React 코드 · Set-of-Mark PNG · Agent Skill ZIP)**으로 내보냅니다.

- **안내받으며 조립하는 간편 모드(기본)**: "무엇을 만들까요?" 시작 화면 → 길 안내 → 쉬운 이름으로 고르기 → 쉬운 세부 조정으로 이어집니다. "히어로"는 "첫인상 소개"처럼 일상어로 먼저 보여 주고, 전문 용어는 작게 덧붙여 자연스럽게 익히게 합니다.
- **끊기지 않는 미세 조정**: 한 줄 속성 바 → 쉬운 세부 조정(각지게/보통/둥글게 같은 세 가지 선택) → 숫자로 정밀 조정(프로 인스펙터) 순으로 이어지고, 세 단계는 같은 값을 고칩니다. 클릭 한 번으로 피그마형 프로 워크벤치로 전환할 수도 있습니다.
- **백엔드 불필요 (Local-First)**: 자동 적용 엔진(브랜드 키트 · 이미지 색상 추출 · 4안 자동 조합 · 웹↔모바일 변환 등)과 프로젝트 저장(Dexie IndexedDB)이 모두 브라우저 안에서 동작합니다.
- **시각적 조립 + 구조적 추론 + 품질 보증**: XY-Cut 레이아웃 추론과 오프라인 UX Lint 자동 정돈으로 초보자가 조립해도 깨지지 않는 완성도를 유지합니다.

---

## 🧩 핵심 기능

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/canvas.svg" width="32" align="left" hspace="10" />
      <strong>안내형 조립 · 길 안내 · 끼워 맞추기</strong><br/><br/>
      <strong>길 안내</strong>가 화면에 이미 있는 부분을 읽어 다음에 넣을 것을 추천하고, 고른 모양을 권장 순서에 맞는 자리에 넣습니다. <strong>216종 템플릿</strong> · <strong>179종 레고 섹션</strong> · <strong>24종 글자 묶음</strong>은 겹침 없이 쌓이고, 요소는 표시한 자리나 고른 블록 바로 아래에 정렬되어 들어갑니다. 섹션 안의 보조 버튼 · 머리말 · 그림은 스위치로 켜고 끕니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/catalog.svg" width="32" align="left" hspace="10" />
      <strong>이름을 몰라도 고르는 416종 카탈로그</strong><br/><br/>
      섹션은 <strong>맨 위 · 첫인상 · 내용 · 믿음 · 행동 유도 · 맨 아래</strong>처럼 페이지에서의 위치로, 요소는 <strong>누르는 것 · 입력받는 것 · 상자 · 휴대폰 전용</strong>처럼 쓰임새로 묶었습니다. 자주 쓰는 12개가 먼저 나오고 카드마다 "언제 쓰는지" 한 줄이 붙습니다. 한 줄 입력 <strong>4안 자동 조합</strong>, <code>es-hangul</code> 초성 검색, <strong>13종 앱 레이아웃 쉘</strong> · <strong>28종 업종 콘텐츠 팩</strong> · 템플릿별 고유 문구와 업종별 예시 데이터를 제공합니다.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/themes.svg" width="32" align="left" hspace="10" />
      <strong>36종 WCAG AA 테마 · 4축 리믹스 · 이미지 색상 추출</strong><br/><br/>
      <strong>36종 디자인 시스템 프리셋</strong>(전수 WCAG AA 4.5:1 검증), 5종 표면 질감(헤어라인·소프트카드·브루탈·에디토리얼·글래스), 원클릭 <code>분위기 바꾸기</code>, <strong>로고/스크린샷 1장 업로드 시 OKLCH 자동 배색 추출</strong>을 지원합니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/ux-lint.svg" width="32" align="left" hspace="10" />
      <strong>웹 ↔ 모바일 1클릭 변환 &amp; S등급 자동 품질 게이트</strong><br/><br/>
      완성한 데스크톱(1280px) 화면을 <code>XY-Cut</code> 기반으로 <strong>모바일(390px) 화면으로 자동 변환</strong>하고(<code>휴대폰용도 만들기</code>), <code>깔끔하게 정돈</code>과 자동 품질 테스트(<code>templateQuality.test.ts</code>)로 전 템플릿 0 겹침 · 0 오버플로우 · S등급(90+)을 유지합니다.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/prototype.svg" width="32" align="left" hspace="10" />
      <strong>하단 페이지 스트립 · 자동 플로우 연결</strong><br/><br/>
      하단 필름스트립에서 여러 페이지를 캔바 슬라이드처럼 추가·복제하고, <code>화면끼리 잇기</code>로 버튼과 화면 이동을 자동으로 이어 <code>눌러 보기</code>에서 바로 눌러볼 수 있습니다.
    </td>
    <td width="50%" valign="top">
      <img src="./docs/assets/icons/ai-spec.svg" width="32" align="left" hspace="10" />
      <strong>멀티모달 AI 스펙 &amp; 코드 원클릭 출력</strong><br/><br/>
      코딩 에이전트 프롬프트, <code>DESIGN.md</code>, v0/Lovable 스펙, JSON IR, React+Tailwind 스타터 앱, Set-of-Mark(<code>M1..Mn</code>) 캡처 PNG, Agent Skill 번들(<code>.zip</code>)을 즉시 내보냅니다.
    </td>
  </tr>
</table>

---

## 🔄 4단계 흐름: 고르기 → 조립하기 → 다듬기 → 내보내기

![Modu Studio 4-Step Guided Flow](./docs/assets/workflow-pipeline.svg)

간편 모드의 상단 바에는 이 네 단계가 항상 표시되고, 누르면 해당 단계로 이동합니다.

| 단계 | 하는 일 | 화면 |
| :--- | :--- | :--- |
| **1. 고르기** | 한 줄로 적거나 8가지 종류 중 하나를 고르면 자동 시안 4개와 완성 템플릿이 나옵니다. | `/start` |
| **2. 조립하기** | 길 안내가 다음에 넣을 것을 추천하고, 고른 섹션과 요소가 알맞은 자리에 들어갑니다. | 스튜디오 왼쪽 패널 |
| **3. 다듬기** | 분위기(색 · 글꼴)를 바꾸고, 블록을 눌러 부품 · 색 · 모서리 · 여백을 고릅니다. 필요하면 숫자로 정밀 조정합니다. | 세부 조정 패널 |
| **4. 내보내기** | AI 프롬프트, DESIGN.md, React 코드, Set-of-Mark PNG, Agent Skill ZIP으로 꺼냅니다. | 내보내기 |

```mermaid
flowchart LR
  A["1. 고르기<br/>시작 화면 · 자동 시안 4개 · 템플릿 216종"] --> B["2. 조립하기<br/>길 안내 · 섹션 179종 · 요소 416종"]
  B --> C["3. 다듬기<br/>분위기 36종 · 쉬운 세부 조정 · 정밀 조정"]
  C --> D["4. 내보내기"]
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

서버가 뜨면 소개 페이지의 **만들기 시작** 버튼이나 `http://localhost:5173/start`에서 시작합니다. 처음 방문한 브라우저에서 `/studio`를 바로 열어도 시작 화면으로 안내됩니다.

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
│   ├── pages/                  # 라우트 페이지 (Intro, Start, ProjectsHub, Templates, Components, ThemesLab, Guide, Studio, LabReference)
│   ├── components/
│   │   ├── ui/                 # 공용 UI 부품 (Button, IconButton, Chip, Segmented, Switch, SearchInput, Popover 등)
│   │   ├── brand/              # ModuLogo 브랜드 컴포넌트
│   │   ├── canvas/             # 무한 캔버스, 삽입 자리 표시, 플로우 맵, 눈금자, 레드라인, 프로토타입 플레이어
│   │   ├── workbench/          # 간편 모드: EasyTopBar · 레일 · GuidePanel(길 안내) · 에셋 서랍 · 속성 바 · EasyRefinePanel(쉬운 세부 조정) · 페이지 스트립
│   │   │                       # 프로 모드: TopStudioBar · LeftMegaPalette · RightInspectorPanel
│   │   ├── output/             # AiOutputStudioModal (멀티모달 AI 출력 스튜디오)
│   │   ├── preview/            # 정적 아트보드 및 LRU 캐시 템플릿 프리뷰
│   │   └── layout/             # SiteShell, Header, Footer, Dialog
│   ├── engines/                # 순수 TypeScript 엔진 (Auto-Apply, 업종별 예시 데이터, XY-Cut, Prompt Compiler, UX Lint, Codegen 등)
│   ├── registry/               # 416종 블록 카탈로그, 179종 섹션 레시피, 24종 글자 묶음, 36종 테마, 13종 쉘 · 216종 템플릿
│   │   ├── easyLanguage.ts     # 쉬운 말 사전, 위치별 섹션 묶음, 쓰임새별 요소 묶음, 길 안내 순서, 시작 화면 종류
│   │   ├── parts.ts            # 섹션 부품 켜고 끄기 정의 ("들어 있는 것")
│   │   └── templates/copy/     # 템플릿별 고유 브랜드명 · 문구
│   ├── lab/                    # 기준 시안 (/lab): 안내형 편집 화면 + 카페 소개 템플릿
│   ├── store/                  # Zustand 스토어 (useStudioStore + Immer Patches, useCanvasSessionStore)
│   ├── constants/              # 단축키 단일 소스(SHORTCUT_GROUPS)
│   ├── styles/                 # 디자인 토큰: text-ui-* 글씨 체계, 반경, 밝은/어두운 테마 팔레트
│   ├── types/                  # 핵심 도메인 타입 (studio.ts) 및 Zod 검증 스키마 (schema.ts)
│   └── __tests__/              # Vitest: 엔진, 템플릿 품질 게이트, 쉬운 말 계층, 섹션 부품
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

간편 모드에서는 단축키를 몰라도 화면의 버튼만으로 작업할 수 있습니다. 눈금자 · 격자 같은 제도 보조 표시는 프로 모드로 전환하면 기본으로 켜집니다.

전체 단축키 및 워크플로우 가이드는 [docs/SHORTCUTS_AND_UX.md](./docs/SHORTCUTS_AND_UX.md)에서 확인할 수 있습니다.

---

## 📚 개발 문서 허브

| 문서 | 설명 |
| :--- | :--- |
| [ARCHITECTURE.md](./docs/ARCHITECTURE.md) | 페이지 라우팅, 상태 스토어, Immer Undo/Redo, Dexie IndexedDB 영속화 구조 |
| [ENGINES.md](./docs/ENGINES.md) | `src/engines/` 하위 11개 핵심 엔진(7대 Auto-Apply, XY-Cut, UX Lint, Prompt Compiler, Codegen 등) 상세 명세 |
| [CATALOG_AND_THEMES.md](./docs/CATALOG_AND_THEMES.md) | 416종 블록 카탈로그와 블록 완성 기준, 13종 앱 쉘, 36종 WCAG AA 테마, 179종 섹션, 216종 템플릿 확장 가이드 |
| [SHORTCUTS_AND_UX.md](./docs/SHORTCUTS_AND_UX.md) | 전체 키보드 단축키, 스마트 가이드, 프로토타입 플레이어 사용법 |
| [DEPLOYMENT.md](./docs/DEPLOYMENT.md) | 정적 빌드 및 Vercel / Netlify / GitHub Pages 배포 가이드 |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | 개발 환경 세팅, 코딩 컨벤션(Biome), PR 가이드 |
| [CHANGELOG.md](./CHANGELOG.md) | 버전별 변경 이력 |
| [ROADMAP.md](./docs/ROADMAP.md) | v0.6 → v1.0 개선 계획: 코드 생성 확대, 사진 · 토큰 · 다크 모드, 화면설계서, 협업, 추가 컴포넌트 |
| [QUALITY_PLAN.md](./docs/QUALITY_PLAN.md) | 출시 전 결함 목록(저장 · 실행 취소 · 단축키 · 가져오기)과 처리 현황 |

> 간편 모드 개편(시작 화면 · 길 안내 · 쉬운 세부 조정 · 공용 UI 부품)은 아직 `docs/` 문서에 반영되지 않았습니다. 해당 내용은 위의 [4단계 흐름](#-4단계-흐름-고르기--조립하기--다듬기--내보내기)과 [CHANGELOG.md](./CHANGELOG.md#060---2026-12-19)의 v0.6.0 항목을 참고하세요.

---

## 📄 라이선스

이 프로젝트는 [MIT License](./LICENSE) 하에 배포됩니다.
