# Contributing to Modu Studio

**Modu Studio**에 기여해 주셔서 감사합니다! 버그 제보, 새로운 UI 블록/테마 프리셋 추가, 엔진 개선, 문서 보완 등 모든 형태의 기여를 환영합니다.

## 개발 환경 설정

```bash
git clone https://github.com/ll7098ll/modu-studio.git
cd modu-studio
npm install
npm run dev
```

## 코드 스타일 & 검증 규칙

Modu Studio는 **Biome**과 **TypeScript strict 체크**, **Vitest**를 사용합니다. PR을 올리기 전에 아래 명령어가 모두 통과하는지 확인해 주세요.

```bash
# 포맷 및 린트 검사 (자동 수정은 npm run format)
npm run lint

# 단위 테스트 실행
npm test

# 타입 체크 및 프로덕션 빌드 검증
npm run build
```

## 기여 가이드라인

1. **브랜치 전략**: `main`에서 기능/수정 단위 브랜치를 분기하세요 (예: `feat/add-chart-blocks`, `fix/xy-cut-overlap`).
2. **커밋 메시지**: Conventional Commits 스타일을 권장합니다 (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
3. **엔진 변경 시 테스트 추가**: `src/engines/` 하위 로직을 수정하거나 추가할 경우 `src/__tests__/engines.test.ts`에 대응 테스트를 함께 작성해 주세요.
4. **새 블록 / 테마 추가**: [docs/CATALOG_AND_THEMES.md](./docs/CATALOG_AND_THEMES.md)의 확장 가이드를 참고하세요.

## 행동 강령

모든 참여자는 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)를 준수해야 합니다.
