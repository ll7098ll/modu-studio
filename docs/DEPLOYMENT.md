# Deployment Guide

**Modu Studio**는 백엔드 서버가 필요 없는 순수 정적 클라이언트 SPA(Single Page Application)입니다. `npm run build`로 생성된 `dist/` 폴더를 정적 호스팅 서비스에 배포하면 바로 동작합니다.

---

## 1. 로컬 프로덕션 빌드 검증

```bash
npm ci
npm run lint
npm test
npm run build
npm run preview
```

빌드가 완료되면 `dist/` 디렉토리에 최적화된 정적 번들이 생성됩니다.

---

## 2. SPA 라우팅 Fallback 설정

Modu Studio는 `react-router`의 `BrowserRouter`를 사용하므로 `/studio/:projectId`, `/templates`, `/themes` 등의 경로에서 새로고침 시 `index.html`로 Fallback 되도록 설정해야 합니다.

### GitHub Pages (`gh-pages` 브랜치 배포)
Modu Studio는 `vite.config.ts`의 `VITE_BASE_PATH` 환경변수와 `BrowserRouter basename={import.meta.env.BASE_URL}`를 통해 서브경로(`/modu-studio/`) 배포를 기본 지원합니다.

```bash
# 1. 서브경로 기준 프로덕션 빌드
VITE_BASE_PATH=/modu-studio/ npm run build

# 2. GitHub Pages SPA 라우팅용 404.html 및 .nojekyll 생성
cp dist/index.html dist/404.html
touch dist/.nojekyll

# 3. gh-pages 브랜치에 dist/ 산출물 배포 후 push
```

### Vercel
프로젝트 루트에 `vercel.json`을 추가하거나 대시보드에서 Vite 프리셋으로 배포합니다:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify
`public/_redirects` 파일에 아래 규칙을 추가합니다:
```text
/* /index.html 200
```

### Cloudflare Pages
Vite 프리셋(`Build command: npm run build`, `Build output directory: dist`)을 선택하면 SPA fallback이 기본 적용됩니다.

---

## 3. 브라우저 저장소 및 권한 참고
- **IndexedDB (`Dexie`)**: 프로젝트·프리팹·레퍼런스 이미지는 사용자 브라우저의 오리진별 IndexedDB에 저장됩니다.
- **File System Access API**: 로컬 폴더 직접 저장(`saveAiPackageToLocalFolder`)은 HTTPS(또는 `localhost`) 환경의 Chromium 기반 브라우저에서 지원되며, 미지원 브라우저에서는 자동으로 ZIP 다운로드로 폴백됩니다.
