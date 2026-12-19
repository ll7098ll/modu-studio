# Changelog

All notable changes to **Modu Studio** are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.6.0] - 2026-12-19

간편 모드를 "UI/UX 용어를 몰라도 안내받으며 레고처럼 조립한다"는 처음 컨셉에 맞게 다시 만들었습니다. 프로 모드는 기능은 그대로 두고 화면을 간편 모드와 같은 디자인으로 맞췄습니다.

### Added
- **단일 시작 화면 `/start` ("무엇을 만들까요?")** (`StartPage.tsx`):
  - 한 줄 입력 또는 8가지 종류(가게 소개 · 서비스 소개 · 쇼핑몰 · 휴대폰 앱 · 관리자 화면 · 포트폴리오 · 행사 안내 · 업무 도구) 선택 → 자동 시안 4개와 완성 템플릿 제시
  - 빈 화면 · 템플릿 전체 보기 · 여러 화면 한 번에 만들기(60초 마법사) · 파일 불러오기는 "다른 방법으로 시작하기"로 정리
  - 처음 방문한 브라우저에서 `/studio`를 바로 열면 시작 화면으로 안내
- **길 안내 패널** (`GuidePanel.tsx`): 화면에 이미 있는 섹션을 읽어 단계를 체크하고, 다음에 넣을 것을 추천하며, 고른 모양을 권장 순서에 맞는 자리에 삽입. 가게 소개 · 서비스 소개 · 쇼핑몰 · 관리자 화면 · 휴대폰 앱 5종의 권장 순서 제공
- **쉬운 말 계층** (`src/registry/easyLanguage.ts`):
  - 용어 사전(`easyText`): 히어로 → 첫인상 소개, CTA → 행동 유도, 푸터 → 맨 아래 정보 등. 전문 용어는 작게 함께 표시
  - 섹션 16개 분류를 페이지 위치 기준 7묶음(맨 위 · 첫인상 · 내용 · 믿음 · 행동 유도 · 맨 아래 · 앱·관리 화면)으로 재분류
  - 요소를 쓰임새 기준 13묶음(휴대폰 전용 포함)으로 재분류하고 "자주 쓰는 것" 12개를 먼저 노출, 카드마다 "언제 쓰는지" 한 줄 표시
- **끼워 맞추는 조립**:
  - 요소를 누르면 페이지 흐름 안의 한 줄로 삽입(`insertElementInFlow`): 표시한 자리 → 고른 블록 바로 아래 → 맨 아래 순, 내용 왼쪽 선에 정렬하고 아래 블록을 밀어냄
  - 섹션/요소 목록이 열려 있는 동안 넣을 수 있는 자리를 캔버스에 계속 표시
  - **섹션 부품 켜고 끄기** (`src/registry/parts.ts`, `props.hiddenParts`): 맨 위 메뉴 · 첫인상 소개 2종 · 가격표 · 후기 · 맨 아래 정보 6종 지원. 끈 부품은 AI 스펙에 "제외"로 기록
- **미세 조정 사다리** (`EasyRefinePanel.tsx`): 한 줄 속성 바 → 쉬운 세부 조정(모양 · 개수 · 색 · 크기 · 모서리 · 여백 · 굵기 · 정렬을 일상어 선택지로) → "숫자로 정밀 조정"(기존 프로 인스펙터). 세 단계가 같은 값을 편집
- **공용 UI 부품** (`src/components/ui`): Button, IconButton, Chip, ChipRow, Segmented, Switch, SearchInput, Popover, MenuItem, PanelHeader, Field, Badge
- **디자인 토큰**: `text-ui-xs … text-ui-xl` 글씨 체계(최소 12px), `rounded-ui` · `rounded-card` 반경, 의미 토큰(`--studio-accent-text`, `--studio-on-accent`, `--studio-success` 등)
- **템플릿 품질**:
  - 선언형 템플릿마다 고유 브랜드명과 문구 (`src/registry/templates/copy`)
  - 업종별 예시 데이터 (`domainSamples.ts`): 상품 · 표 · 탭 · 필터 · 에디토리얼 카드가 업종에 맞게 채워짐
  - 템플릿 이미지 자리용 일러스트 확장 (`VisualArtwork.tsx`)
- **기준 시안 `/lab`**: 안내형 편집 화면과 카페 소개 템플릿으로 방향을 확인하기 위한 독립 화면
- **컴포넌트 60종 추가 (356 → 416종)**: 흔하지만 빠져 있던 부품을 네 묶음으로 채움
  - **기본기 18종** (`essentialBlocks.ts`): 글머리 목록, 작은 설명 글, 가격 글자, 형광펜 강조, 글자 버튼, 삭제 버튼, 좋아요 · 찜, 공유, 하단 고정 버튼, 고르는 칩, 여러 개 고르기, 금액 입력, 사진 올리기, 만족도 고르기, 카드 번호 입력, 칸 나누기 격자, 빈 공간, 꼬리표 묶음
  - **소개 페이지 섹션 12종** (`landingSectionBlocks.ts`): 자주 묻는 질문, 문의 양식, 이용 방법 단계, 좌우 번갈아 소개, 아이콘 장점 줄, 한 줄 큰 후기, 영상 첫인상, 행사 일정표, 작업 사례 카드, 채용 공고 목록, SNS 사진 모음, 사진 크게 보기. 섹션마다 켜고 끄는 부품 3~4개
  - **휴대폰 앱 부품 14종** (`mobileAppBlocks.ts`): 설정 줄, 묶음 목록, 말풍선 대화, 메시지 입력 줄, 밀어서 지우는 줄, 당겨서 새로고침, 쪽 표시 점, 홈 화면 위젯, 잠금 화면 알림, 아래 필터 창, 시작 화면, 프로필 머리, 빠른 메뉴 격자, 검색 추천어
  - **상태 · 업무 패턴 16종** (`workPatternBlocks.ts`): 일괄 작업 바, 빈 표 안내, 입력 오류 안내, 불러오는 중 화면, 인터넷 끊김, 검색 결과 없음, 권한 없음, 파일 올리기 창, 알림 모음 창, 내 계정 메뉴, 언어 바꾸기, 기간 빠르게 고르기, 조건 만들기, 저장 안 됨 알림 줄, 변경 기록, 활동 기록
  - 60종 모두 변형 3개 이상, 전용 미니 아이콘, 실제 React 코드 내보내기, 쉬운 이름과 "언제 쓰는지", 교체 추천 그룹, 목록형 개수 조절을 갖춤
- **섹션 레시피 19종 추가 (160 → 179종)**: 소개 섹션 11종, 휴대폰 화면 6종(앱 첫 화면 바로가기 · 내 정보 · 대화 · 알림함 · 검색 · 시작 화면), 관리자 화면 2종(조건 거르기 + 일괄 작업 표 · 활동 기록 + 변경 기록)
- **블록 완성 기준 테스트** (`catalogContract.test.tsx`): 새 블록이 간편 · 프로 모드에 필요한 것을 모두 갖췄는지 검사. 렌더 오류 · 고정 색 · 변형 구분 · 미니 아이콘 · 내보낸 코드 문법(`transformWithOxc`) · 쉬운 이름 · 검색 · 교체 추천 · 개수 조절 · 글자 편집 · 길 안내 연결 · 휴대폰 높이 · 상태 알림을 확인 (총 80개 테스트)
- **Tests**: `easyLanguage.test.ts`(용어 사전 · 묶음 · 길 안내 단계), `parts.test.tsx`(목록에 있는 부품이 렌더러에서 실제로 빠지는지, 요소 삽입 시 겹침 없음), 템플릿 품질 게이트 2건 추가 (총 47개 테스트)

- **프로젝트 형식 버전 관리** (`src/engines/persistence/migrations.ts`): 저장된 프로젝트와 가져온 파일이 모두 `migrateProject`를 거쳐 지금 형식으로 바뀜. 형식이 바뀔 때 단계 하나만 더하면 되고, 더 새 버전에서 만든 파일은 덮어쓰지 않고 쉬운 말로 안내
- **저장 안전장치** (`src/engines/persistence/saveGuard.ts`): 저장 실패 시 알림(저장 공간 부족과 저장 차단을 구분), 다시 저장되면 알림, 탭을 숨기거나 닫을 때 대기 중인 변경 즉시 저장, 브라우저에 영구 저장 요청과 용량 85% 경고
- **저장 상태 표시** (`SaveStatusLabel`): 간편 · 프로 상단 바에 저장 중 · 저장됨 · 저장 안 됨을 표시. 저장에 실패하면 눌러서 바로 프로젝트 파일로 저장
- **안 쓰는 그림 정리**: 시작할 때 어느 프로젝트도 쓰지 않는 스냅샷 · 참조 이미지를 IndexedDB에서 지움(다른 탭이 막 만든 그림은 10분 동안 보존)
- **한 번에 되돌리기** (`beginHistoryGroup` / `endHistoryGroup`): 끌기 · 숫자 문지르기처럼 연속으로 바뀌는 동작을 실행 취소 한 단계로 묶음
- **문서**: 기능 확장 계획 [`docs/ROADMAP.md`](./docs/ROADMAP.md), 출시 전 결함 목록과 처리 현황 [`docs/QUALITY_PLAN.md`](./docs/QUALITY_PLAN.md)
- **Tests**: `persistence.test.ts`(마이그레이션 · 가져오기 오류 문구 · 저장 알림 · 닫을 때 저장 · 저장 상태 · 그림 참조), `projectRouteSync.test.tsx`(StrictMode에서 주소의 프로젝트 열기), `storeIntegrity.test.tsx`(실행 취소 · 잠금 · 화면 연결 정리 · 그룹 풀기 · 숫자 입력) — 총 114개

### Changed
- **프로젝트 파일 가져오기**: JSON이 깨진 파일과 더 새 버전 파일에 각각 다른 안내 문구를 보여 줌
- **테마 기본값**: 간편 · 프로 모두 밝은 테마로 시작하고, 모드를 바꿔도 테마는 그대로 유지. 사용자가 직접 고른 테마가 있으면 그 선택이 우선
- **밝은 테마 팔레트**: 따뜻한 중립색으로 교체하고 포인트 색을 흰 글자 대비 WCAG AA 기준에 맞게 조정
- **간편 모드 화면**: 상단 바(`EasyTopBar` — 4단계 흐름 표시, 메뉴, 확대·축소, 눌러 보기, 내보내기), 왼쪽 레일, 에셋 서랍, 속성 바, 하단 페이지 스트립을 공용 부품 기반으로 재작성하고 글씨를 12px 이상으로 확대
- **간편 · 프로 디자인 통일**: 두 모드가 같은 틀(56px 상단 바 → 52px 보조 줄 → 왼쪽 레일 → 좌우 패널)과 같은 부품을 사용
  - 상단 바 공용 부품(`StudioBarParts.tsx`): 로고 메뉴, 프로젝트 이름, 되돌리기, 확대·축소, `간편 | 프로` 전환, 단계 알약(StepPill)을 두 모드가 공유
  - 프로 상단 바(`TopStudioBar`) 재작성: 화면 고르기 · 작업 탭(디자인/프로토타입/프리뷰) · 보기 설정(표현 수준, 블록 번호, 눈금자, 그리드, 단계 안내 줄) · 점검 · 스냅샷
  - 프로 6단계 줄 · 도구 레일 · 모듈/레이어 서랍 · 속성 패널 · 캔버스 하단 도크 · 떠 있는 속성 막대를 `text-ui-*` 글씨(최소 12px), `rounded-ui` 반경, 32px 컨트롤로 통일
  - 두 모드가 함께 쓰는 대화상자도 같은 규격으로: 내보내기 창 · 명령 팔레트 · 단축키 창 · 컴포넌트 도감 · 우클릭 메뉴 · 60초 마법사 · 플로우 맵 상단 줄 · 프리뷰 화면. 공용 부품에 `ModalHeader`, `MenuDivider`, `Kbd`, `MenuItem`의 `dense`/`tone` 추가
- **버튼 문구를 일상어로**: 분위기 셔플 → 분위기 바꾸기, 모바일 자동 변환 → 휴대폰용도 만들기, 자동 정돈 → 깔끔하게 정돈, 화면 자동 연결 → 화면끼리 잇기, 세부 속성 → 세부 조정
- **빈 캔버스 안내**: 간편 모드에서는 "무엇부터 넣을까요?"와 두 개의 시작 버튼으로 교체 (프로 모드는 기존 안내 유지)
- **진입점 통일**: 소개 페이지 · 내 프로젝트 · 템플릿 갤러리 · 스튜디오의 새로 만들기가 모두 `/start`로 연결
- **템플릿 갤러리**: 검색과 일상어 종류 칩이 먼저 보이고, 기기 · 업종 · 레이아웃 쉘 · 브랜드 미리채움 필터는 "자세히 고르기"로 이동
- **브랜드 키트**: 섹션 레시피가 의도적으로 쓴 문구는 브랜드 적용 시 덮어쓰지 않음
- **문서**: README와 워크플로 도식(`docs/assets/workflow-pipeline.svg`)을 새 4단계 흐름 기준으로 갱신
- **길 안내**: 가게 소개 · 서비스 소개에 "자주 묻는 질문" 단계, 휴대폰 앱에 "내 정보 · 설정" 단계를 추가. 단계마다 먼저 추천할 섹션을 지정하고, 특정 블록이 있어야 완료되는 단계(`GuideStep.types`)를 지원
- **웹 → 휴대폰 변환**: 소개 섹션은 줄여 쓴 데스크톱 높이 대신 휴대폰용 높이로 변환
- **브랜드 키트**: 영상 첫인상 · 자주 묻는 질문 · 한 줄 후기 · 문의 양식 · 시작 화면 · 위젯 · 알림에 가게 이름과 업종 문구를 채움
- **자주 쓰는 것**: "검색창" 대신 "글머리 목록"을 노출

### Fixed
- **작업 유실**: 템플릿을 불러오거나 60초 마법사를 마친 직후 직전 편집이 저장되지 않던 문제. 바꾸기 전에 대기 중인 저장을 먼저 씀
- **덮어쓰기**: 내보내기 창의 "불러오기"가 같은 id의 저장된 프로젝트를 덮어쓰던 문제. 다른 가져오기와 같이 충돌하면 새 id로 저장
- **주소와 다른 프로젝트가 열림**: `/studio/<프로젝트>`를 열면 개발 모드에서 최근 프로젝트로 돌아가던 문제와, 없는 프로젝트일 때 안내 없이 멈추던 문제
- **대화상자 뒤 캔버스 편집**: 단축키 안내 · 도감 · 명령 팔레트 · 내보내기 창이 열려 있어도 Backspace · 방향키 · ⌘Z가 캔버스에 적용되던 문제
- **한글 입력 상태 단축키**: V · F · R · T · H · A · P · B 등 도구 단축키가 한글 자판에서 동작하지 않던 문제(글쇠 위치 기준으로 연결). 방향키 · ⌘Z를 누르고 있으면 반복되도록 수정
- **잠근 블록 삭제**: 잠근 블록도 Delete로 지워지던 문제
- **그룹 풀기**: 묶음이 아닌 블록에서 ⇧⌘G를 누르면 블록이 사라지고 안의 부품이 보이지 않게 되던 문제. 묶음 · 자동 정렬만 풀 수 있고 메뉴에도 그때만 표시
- **실행 취소 기록**: 플로우 맵에서 화면을 옮긴 뒤 ⌘Z가 듣지 않던 문제, 인스펙터 숫자를 문지르면 1px마다 기록이 쌓여 이전 기록이 밀려나던 문제, 바뀐 것이 없는 동작이 기록을 만들고 "다시 하기"를 지우던 문제
- **숫자 입력**: W · H 칸에 "120"을 치면 2420이 되던 문제, X · Y에 음수를 칠 수 없던 문제. 입력은 Enter · 포커스 이동 때 확정하고 Esc로 취소, ↑/↓(Shift ×10)로 조정
- **남는 화면 연결**: 블록 · 섹션 · 화면을 지워도 그 블록에서 나가는 화면 연결이 남아 내보내기와 "눌러 보기"에 나타나던 문제
- **남는 선택**: 실행 취소나 프로젝트 전환 뒤 없어진 블록이 계속 선택되어 있던 문제
- **페이지 전체 확대**: 캔버스에서 Ctrl+휠 · 트랙패드 확대 시 브라우저 페이지까지 확대되던 문제
- **조용한 실패**: 프롬프트 · 코드 복사, ZIP 만들기, 프로젝트 이름 바꾸기 · 삭제가 실패해도 안내가 없던 문제
- **파일 이름**: 이름이 기호뿐인 프로젝트의 내보내기 파일 이름이 `-.modu.json`이 되던 문제
- **두 번 누르기**: 내 프로젝트에서 삭제 · 빠른 시작을 연달아 누르면 두 번 실행되던 문제
- **작은 글씨**: 캔버스의 화면 이름 · 주소 · 크기 표시를 스튜디오 최소 글자 크기(12px)로
- 완성된 섹션을 고른 채 요소를 추가하면 섹션의 그림 자리를 요소가 차지하던 문제. 카드 · 프레임 같은 상자에만 안쪽 삽입을 허용

### Known Limitations
- 섹션 부품 켜고 끄기는 27종을 지원. 새로 추가한 섹션은 끈 부품이 React 코드에서도 빠지지만, 기존 6종은 아직 코드에 반영하지 않음
- 기존 섹션 160종의 쉬운 이름은 용어 사전 자동 치환이라 어색한 이름이 남아 있음
- 칸 나누기 격자의 코드 내보내기는 칸 틀만 만들고 안에 넣은 블록은 포함하지 않음
- 행사 일정표 · 작업 사례 · 채용 공고 · 영상 첫인상은 길 안내 종류에 없어 섹션 목록과 검색으로만 찾을 수 있음
- 60초 마법사 · 한 줄 4안 모달 · 내보내기 모달은 이전 화면 구성 그대로이며 색만 새 테마를 따름
- `docs/` 하위 문서는 이번 개편 내용을 아직 반영하지 않음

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
