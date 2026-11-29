import { nanoid } from 'nanoid';
import { assignHierarchicalMarkIds } from '@/engines/sandbox/markId';
import { createDefaultDesignSystem } from '@/registry/themes/presets';
import type { ArtboardDocument, SandboxNode, ScreenFlowEdge, StudioProject } from '@/types/studio';

export type PresetScreenKind =
  | 'dashboard'
  | 'login'
  | 'detail'
  | 'settings'
  | 'checkout'
  | 'landing'
  | 'onboarding'
  | 'pricing'
  | 'profile'
  | 'inbox'
  | 'docs'
  | 'status-error'
  | 'blank'
  | 'mobile-pair';

export function computeAutoCanvasPosition(
  existingArtboards: ArtboardDocument[],
  width: number,
): { x: number; y: number } {
  if (existingArtboards.length === 0) return { x: 80, y: 80 };
  let maxRight = 80;
  let baseY = 80;
  existingArtboards.forEach((ab, idx) => {
    const pos = ab.canvasPosition ?? { x: 80 + idx * (ab.width + 260), y: 80 };
    if (pos.x + ab.width > maxRight) {
      maxRight = pos.x + ab.width;
      baseY = pos.y;
    }
  });
  return { x: Math.round(maxRight + (width <= 420 ? 180 : 280)), y: baseY };
}

export function getResolvedArtboardPosition(
  ab: ArtboardDocument,
  index: number,
  all: ArtboardDocument[],
): { x: number; y: number } {
  if (ab.canvasPosition) return ab.canvasPosition;
  let x = 80;
  for (let i = 0; i < index; i++) {
    const prev = all[i];
    x += (prev?.width ?? 1280) + ((prev?.width ?? 1280) <= 420 ? 180 : 280);
  }
  return { x, y: 80 };
}

type NodeCreator = (componentType: string, overrides?: Partial<SandboxNode>) => SandboxNode;

function makeBoard(
  id: string,
  name: string,
  route: string,
  preset: 'desktop' | 'tablet' | 'mobile',
  canvasPosition: { x: number; y: number },
  isEntryScreen: boolean,
  builder: (push: (n: SandboxNode) => SandboxNode, nodes: Record<string, SandboxNode>) => void,
): ArtboardDocument {
  const dims =
    preset === 'mobile'
      ? { width: 390, height: 844, foldLineY: undefined }
      : preset === 'tablet'
        ? { width: 768, height: 960, foldLineY: undefined }
        : { width: 1280, height: 860, foldLineY: 780 };
  const nodes: Record<string, SandboxNode> = {};
  const rootNodeIds: string[] = [];
  const push = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootNodeIds.push(n.id);
    return n;
  };
  builder(push, nodes);
  const ab: ArtboardDocument = {
    id,
    name,
    route,
    preset,
    width: dims.width,
    height: dims.height,
    foldLineY: dims.foldLineY,
    canvasPosition,
    isEntryScreen,
    nodes,
    rootNodeIds,
    connectors: [],
    referenceOverlays: [],
  };
  assignHierarchicalMarkIds(ab);
  return ab;
}

export function buildPresetScreenArtboard(
  kind: PresetScreenKind,
  existingArtboards: ArtboardDocument[],
  createNode: NodeCreator,
  options?: { preset?: 'desktop' | 'mobile'; brand?: string },
): ArtboardDocument {
  const id = `ab-${kind}-${nanoid(5)}`;
  const isMobile = options?.preset === 'mobile' || kind === 'mobile-pair';
  const preset: 'desktop' | 'mobile' = isMobile ? 'mobile' : 'desktop';
  const pos = computeAutoCanvasPosition(existingArtboards, isMobile ? 390 : 1280);
  const brand = options?.brand ?? 'Modu App';

  if (kind === 'login') {
    return makeBoard(id, '로그인 / 시작', '/login', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('typo-brand-logo', {
            bounds: { x: 24, y: 56, width: 200, height: 40 },
            props: { text: brand },
          }),
        );
        push(
          createNode('mkt-auth-card', {
            name: '로그인 카드',
            bounds: { x: 20, y: 128, width: 350, height: 390 },
            props: { title: `${brand} 로그인`, cta: '로그인하고 시작하기' },
          }),
        );
        push(
          createNode('btn-secondary', {
            name: '회원가입 전환',
            bounds: { x: 20, y: 544, width: 350, height: 44 },
            props: { label: '계정이 없으신가요? 무료 가입' },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '기능,요금제,문서', cta: '홈으로' },
          }),
        );
        push(
          createNode('mkt-auth-card', {
            name: '워크스페이스 로그인',
            bounds: { x: 430, y: 164, width: 420, height: 420 },
            props: { title: `${brand} 로그인`, cta: '대시보드로 입장' },
          }),
        );
        push(
          createNode('typo-checklist', {
            bounds: { x: 430, y: 616, width: 420, height: 112 },
            props: {
              items:
                'SOC2 Type II 보안 인증,SSO / Google 원클릭 로그인,팀 워크스페이스 자동 동기화',
            },
          }),
        );
      }
    });
  }

  if (kind === 'detail') {
    return makeBoard(id, '상세 보기', '/detail', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            name: '뒤로가기 헤더',
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: '상세 정보', action: '공유' },
          }),
        );
        push(
          createNode('ui-aspect-ratio', {
            bounds: { x: 16, y: 72, width: 358, height: 210 },
            props: { caption: '대표 비주얼 프리뷰' },
          }),
        );
        push(
          createNode('data-property-grid', {
            bounds: { x: 16, y: 298, width: 358, height: 220 },
            props: { title: '상세 스펙 요약' },
          }),
        );
        push(
          createNode('btn-primary', {
            name: '주요 액션 버튼',
            bounds: { x: 16, y: 540, width: 358, height: 48 },
            props: { label: '바로 진행하기' },
          }),
        );
        push(
          createNode('nav-bottom-tabs', {
            bounds: { x: 0, y: 776, width: 390, height: 68 },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '대시보드,목록,상세,설정', cta: '목록으로' },
          }),
        );
        push(
          createNode('nav-page-header', {
            bounds: { x: 40, y: 88, width: 1200, height: 76 },
            props: {
              breadcrumb: '홈 / 목록 / 상세 보기',
              title: '항목 상세 리포트',
              subtitle: '주요 속성, 최근 활동 이력, 연관 지표를 한 화면에서 확인합니다.',
            },
          }),
        );
        push(
          createNode('data-property-grid', {
            bounds: { x: 40, y: 184, width: 420, height: 260 },
            props: { title: '핵심 메타데이터' },
          }),
        );
        push(
          createNode('chart-area', {
            bounds: { x: 484, y: 184, width: 756, height: 260 },
            props: { title: '최근 30일 활동 추이', subtitle: '일별 지표 변화' },
          }),
        );
        push(
          createNode('data-timeline', {
            bounds: { x: 40, y: 468, width: 740, height: 260 },
            props: { title: '변경 및 활동 타임라인' },
          }),
        );
        push(
          createNode('saas-notification-center', {
            bounds: { x: 804, y: 468, width: 436, height: 260 },
            props: { title: '관련 코멘트 및 알림' },
          }),
        );
      }
    });
  }

  if (kind === 'settings') {
    return makeBoard(id, '설정', '/settings', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: '환경 설정', action: '저장' },
          }),
        );
        push(
          createNode('data-profile-card', {
            bounds: { x: 16, y: 72, width: 358, height: 96 },
          }),
        );
        push(
          createNode('input-switch', {
            bounds: { x: 16, y: 184, width: 358, height: 60 },
            props: { label: '실시간 푸시 알림' },
          }),
        );
        push(
          createNode('saas-billing-card', {
            bounds: { x: 16, y: 260, width: 358, height: 152 },
          }),
        );
        push(
          createNode('nav-bottom-tabs', {
            bounds: { x: 0, y: 776, width: 390, height: 68 },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '대시보드,분석,팀,설정', cta: '대시보드' },
          }),
        );
        push(
          createNode('nav-sidebar', {
            bounds: { x: 0, y: 64, width: 240, height: 796 },
            props: {
              workspace: '설정 메뉴',
              items: '일반 정보,팀 멤버,결제·플랜,API 키,알림,보안',
            },
          }),
        );
        push(
          createNode('saas-settings-panel', {
            bounds: { x: 272, y: 92, width: 580, height: 320 },
          }),
        );
        push(
          createNode('saas-billing-card', {
            bounds: { x: 876, y: 92, width: 364, height: 160 },
          }),
        );
        push(
          createNode('saas-api-keys', {
            bounds: { x: 876, y: 272, width: 364, height: 180 },
          }),
        );
        push(
          createNode('saas-team-roles', {
            bounds: { x: 272, y: 436, width: 580, height: 240 },
          }),
        );
      }
    });
  }

  if (kind === 'checkout') {
    return makeBoard(id, '결제 · 주문 완료', '/checkout', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: '주문 / 결제', action: '닫기' },
          }),
        );
        push(
          createNode('commerce-cart-summary', {
            bounds: { x: 16, y: 76, width: 358, height: 224 },
          }),
        );
        push(
          createNode('commerce-checkout-payment', {
            bounds: { x: 16, y: 316, width: 358, height: 244 },
          }),
        );
        push(
          createNode('commerce-coupon-card', {
            bounds: { x: 16, y: 576, width: 358, height: 96 },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '스토어,장바구니,결제', cta: '계속 쇼핑' },
          }),
        );
        push(
          createNode('nav-stepper', {
            bounds: { x: 200, y: 96, width: 880, height: 56 },
            props: { steps: '장바구니 확인,배송지 입력,결제 수단,주문 완료', currentStep: 3 },
          }),
        );
        push(
          createNode('commerce-checkout-payment', {
            bounds: { x: 120, y: 180, width: 620, height: 320 },
          }),
        );
        push(
          createNode('commerce-cart-summary', {
            bounds: { x: 772, y: 180, width: 388, height: 320 },
          }),
        );
        push(
          createNode('commerce-coupon-card', {
            bounds: { x: 120, y: 524, width: 620, height: 110 },
          }),
        );
      }
    });
  }

  if (kind === 'landing') {
    return makeBoard(id, '랜딩 홈', '/', preset, pos, true, (push) => {
      push(
        createNode('nav-top-bar', {
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand, links: '기능,템플릿,요금제,문서', cta: '무료 시작' },
        }),
      );
      push(
        createNode('mkt-hero-centered', {
          bounds: { x: 64, y: 92, width: 1152, height: 300 },
          props: {
            eyebrow: 'NEW · NEXT-GEN PLATFORM',
            headline: `${brand}로 팀의 워크플로우를 10배 빠르게`,
            primaryCta: '지금 시작하기',
            secondaryCta: '데모 체험',
          },
        }),
      );
      push(
        createNode('mkt-feature-bento', {
          bounds: { x: 64, y: 416, width: 1152, height: 280 },
          props: { cardCount: 3 },
        }),
      );
      push(
        createNode('mkt-stats-banner', {
          bounds: { x: 64, y: 720, width: 1152, height: 110 },
        }),
      );
    });
  }

  if (kind === 'dashboard') {
    return makeBoard(id, '메인 대시보드', '/dashboard', preset, pos, true, (push) => {
      push(
        createNode('nav-top-bar', {
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand, links: '대시보드,분석,고객,설정', cta: '새 리포트' },
        }),
      );
      push(
        createNode('nav-sidebar', {
          bounds: { x: 0, y: 64, width: 232, height: 796 },
          props: { workspace: brand, items: '대시보드,분석,고객 관리,자동화,설정' },
        }),
      );
      push(
        createNode('chart-kpi-row', {
          bounds: { x: 256, y: 88, width: 1000, height: 116 },
        }),
      );
      push(
        createNode('chart-area', {
          bounds: { x: 256, y: 224, width: 656, height: 270 },
          props: { title: '월간 핵심 성장 지표', subtitle: '실시간 집계' },
        }),
      );
      push(
        createNode('chart-donut', {
          bounds: { x: 932, y: 224, width: 324, height: 270 },
        }),
      );
      push(
        createNode('data-table', {
          bounds: { x: 256, y: 516, width: 1000, height: 312 },
          props: { title: '최근 활동 목록', rowCount: 4 },
        }),
      );
    });
  }

  if (kind === 'onboarding') {
    return makeBoard(id, '온보딩 · 웰컴', '/onboarding', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: `${brand} 시작하기`, action: '건너뛰기' },
          }),
        );
        push(
          createNode('ux-onboarding-checklist', {
            bounds: { x: 16, y: 76, width: 358, height: 240 },
            props: { title: '3단계로 초기 설정 완료하기' },
          }),
        );
        push(
          createNode('input-consent-checklist', {
            bounds: { x: 16, y: 332, width: 358, height: 230 },
          }),
        );
        push(
          createNode('btn-primary', {
            bounds: { x: 16, y: 584, width: 358, height: 48 },
            props: { label: '설정 마치고 시작하기 →' },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '가이드,연동,도움말', cta: '대시보드 이동' },
          }),
        );
        push(
          createNode('nav-stepper', {
            bounds: { x: 200, y: 92, width: 880, height: 56 },
            props: { steps: '워크스페이스 생성,팀원 초대,앱 연동,준비 완료', currentStep: 2 },
          }),
        );
        push(
          createNode('ux-onboarding-checklist', {
            bounds: { x: 120, y: 176, width: 520, height: 320 },
            props: { title: `${brand} 빠른 시작 체크리스트` },
          }),
        );
        push(
          createNode('mkt-integration-grid', {
            bounds: { x: 668, y: 176, width: 492, height: 320 },
            props: { title: '원클릭 도구 연동' },
          }),
        );
        push(
          createNode('btn-primary', {
            bounds: { x: 960, y: 524, width: 200, height: 46 },
            props: { label: '온보딩 완료 →' },
          }),
        );
      }
    });
  }

  if (kind === 'pricing') {
    return makeBoard(id, '요금제 · 플랜', '/pricing', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: '요금제 안내', action: '문의' },
          }),
        );
        push(
          createNode('mkt-paywall-card', {
            bounds: { x: 16, y: 76, width: 358, height: 380 },
            props: { title: `${brand} Pro 멤버십` },
          }),
        );
        push(
          createNode('data-accordion', {
            bounds: { x: 16, y: 472, width: 358, height: 220 },
            props: { title: '결제 자주 묻는 질문' },
          }),
        );
        push(
          createNode('nav-bottom-tabs', {
            bounds: { x: 0, y: 776, width: 390, height: 68 },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '기능,요금제,엔터프라이즈,FAQ', cta: '무료 체험' },
          }),
        );
        push(
          createNode('mkt-pricing', {
            bounds: { x: 64, y: 92, width: 1152, height: 360 },
          }),
        );
        push(
          createNode('mkt-pricing-calculator', {
            bounds: { x: 64, y: 476, width: 560, height: 300 },
          }),
        );
        push(
          createNode('data-accordion', {
            bounds: { x: 648, y: 476, width: 568, height: 300 },
            props: { title: '요금제 · 결제 FAQ' },
          }),
        );
      }
    });
  }

  if (kind === 'profile') {
    return makeBoard(id, '내 프로필 · 마이페이지', '/profile', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: '마이페이지', action: '편집' },
          }),
        );
        push(
          createNode('data-profile-card', {
            bounds: { x: 16, y: 72, width: 358, height: 112 },
          }),
        );
        push(
          createNode('commerce-loyalty-card', {
            bounds: { x: 16, y: 200, width: 358, height: 190 },
          }),
        );
        push(
          createNode('data-list', {
            bounds: { x: 16, y: 406, width: 358, height: 240 },
            props: { title: '최근 이용 · 주문 내역' },
          }),
        );
        push(
          createNode('nav-bottom-tabs', {
            bounds: { x: 0, y: 776, width: 390, height: 68 },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '홈,활동,마이페이지,설정', cta: '프로필 편집' },
          }),
        );
        push(
          createNode('data-profile-card', {
            bounds: { x: 48, y: 92, width: 380, height: 220 },
          }),
        );
        push(
          createNode('commerce-loyalty-card', {
            bounds: { x: 48, y: 336, width: 380, height: 210 },
          }),
        );
        push(
          createNode('data-timeline', {
            bounds: { x: 456, y: 92, width: 776, height: 320 },
            props: { title: '최근 활동 타임라인' },
          }),
        );
        push(
          createNode('data-table', {
            bounds: { x: 456, y: 436, width: 776, height: 280 },
            props: { title: '저장한 항목 · 이력', rowCount: 4 },
          }),
        );
      }
    });
  }

  if (kind === 'inbox') {
    return makeBoard(id, '메시지 · 인박스', '/inbox', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: '메시지함', action: '새 글' },
          }),
        );
        push(
          createNode('workplace-inbox-split', {
            bounds: { x: 16, y: 72, width: 358, height: 420 },
          }),
        );
        push(
          createNode('saas-notification-center', {
            bounds: { x: 16, y: 508, width: 358, height: 240 },
          }),
        );
        push(
          createNode('nav-bottom-tabs', {
            bounds: { x: 0, y: 776, width: 390, height: 68 },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '인박스,알림,채널,보관함', cta: '새 메시지' },
          }),
        );
        push(
          createNode('nav-sidebar', {
            bounds: { x: 0, y: 64, width: 224, height: 796 },
            props: {
              workspace: '커뮤니케이션',
              items: '전체 받은함,안 읽음,중요 표시,보낸함,알림 센터',
            },
          }),
        );
        push(
          createNode('workplace-inbox-split', {
            bounds: { x: 248, y: 88, width: 680, height: 720 },
          }),
        );
        push(
          createNode('saas-notification-center', {
            bounds: { x: 948, y: 88, width: 304, height: 720 },
          }),
        );
      }
    });
  }

  if (kind === 'docs') {
    return makeBoard(id, '문서 · 가이드 위키', '/docs', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: `${brand} 문서`, action: '목차' },
          }),
        );
        push(
          createNode('input-search', {
            bounds: { x: 16, y: 72, width: 358, height: 42 },
            props: { placeholder: '가이드 · API 검색...' },
          }),
        );
        push(
          createNode('workplace-rich-doc-editor', {
            bounds: { x: 16, y: 128, width: 358, height: 340 },
          }),
        );
        push(
          createNode('workplace-wiki-callout', {
            bounds: { x: 16, y: 484, width: 358, height: 156 },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: {
              brand: `${brand} Docs`,
              links: '빠른 시작,API 레퍼런스,예제,변경로그',
              cta: '검색 ⌘K',
            },
          }),
        );
        push(
          createNode('data-tree-view', {
            bounds: { x: 16, y: 84, width: 240, height: 740 },
            props: { title: '문서 트리' },
          }),
        );
        push(
          createNode('workplace-rich-doc-editor', {
            bounds: { x: 276, y: 84, width: 736, height: 420 },
          }),
        );
        push(
          createNode('workplace-wiki-callout', {
            bounds: { x: 276, y: 524, width: 736, height: 180 },
          }),
        );
        push(
          createNode('workplace-docs-toc', {
            bounds: { x: 1032, y: 84, width: 224, height: 320 },
          }),
        );
      }
    });
  }

  if (kind === 'status-error') {
    return makeBoard(id, '상태 · 점검 / 404', '/status', preset, pos, false, (push) => {
      if (isMobile) {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: '안내', action: '홈으로' },
          }),
        );
        push(
          createNode('overlay-error-404', {
            bounds: { x: 16, y: 100, width: 358, height: 320 },
          }),
        );
        push(
          createNode('btn-primary', {
            bounds: { x: 16, y: 444, width: 358, height: 48 },
            props: { label: '메인 홈으로 돌아가기' },
          }),
        );
      } else {
        push(
          createNode('nav-top-bar', {
            bounds: { x: 0, y: 0, width: 1280, height: 64 },
            props: { brand, links: '홈,고객지원,시스템 상태', cta: '홈으로' },
          }),
        );
        push(
          createNode('overlay-error-404', {
            bounds: { x: 280, y: 156, width: 720, height: 360 },
          }),
        );
        push(
          createNode('chart-sla-calendar', {
            bounds: { x: 280, y: 540, width: 720, height: 220 },
          }),
        );
      }
    });
  }

  // blank or mobile-pair
  return makeBoard(
    id,
    kind === 'mobile-pair' ? '모바일 뷰' : `새 화면 ${existingArtboards.length + 1}`,
    kind === 'mobile-pair' ? '/mobile' : `/screen-${existingArtboards.length + 1}`,
    preset,
    pos,
    false,
    (push) => {
      if (kind === 'mobile-pair') {
        push(
          createNode('nav-mobile-header', {
            bounds: { x: 0, y: 0, width: 390, height: 56 },
            props: { title: brand, action: '메뉴' },
          }),
        );
        push(
          createNode('chart-kpi-card', {
            bounds: { x: 16, y: 76, width: 358, height: 116 },
          }),
        );
        push(
          createNode('data-list', {
            bounds: { x: 16, y: 208, width: 358, height: 280 },
          }),
        );
        push(
          createNode('nav-bottom-tabs', {
            bounds: { x: 0, y: 776, width: 390, height: 68 },
          }),
        );
      }
    },
  );
}

/**
 * 1) SaaS Full App Flow (4 Linked Desktop Screens):
 *    Login -> Main Dashboard -> Customer Detail & Workspace Settings
 */
export function buildSaasMultiPageFlowProject(createNode: NodeCreator): StudioProject {
  const loginAb = makeBoard(
    'ab-login',
    '1. 로그인',
    '/login',
    'desktop',
    { x: 80, y: 80 },
    false,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'ms-login-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand: 'PulseMetrics', links: '기능,보안,고객사', cta: '데모 보기' },
        }),
      );
      push(
        createNode('mkt-auth-card', {
          id: 'ms-login-card',
          name: '워크스페이스 로그인 카드',
          bounds: { x: 430, y: 160, width: 420, height: 410 },
          props: { title: 'PulseMetrics 로그인', cta: '대시보드로 입장' },
          ux: {
            intentNote: '로그인 버튼 클릭 시 메인 대시보드(/dashboard)로 이동합니다.',
            emphasis: 'primary',
            states: ['loading-skeleton', 'error-retry'],
            interactions: [],
            gestures: [],
            motion: 'subtle-fade',
            responsive: { mobileBehavior: 'stack', sticky: 'none' },
          },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'ms-login-go',
          name: '대시보드 바로 입장 버튼',
          bounds: { x: 430, y: 592, width: 420, height: 48 },
          props: { label: '데모 계정으로 대시보드 입장 →', shortcut: '↵' },
        }),
      );
    },
  );

  const dashAb = makeBoard(
    'ab-dashboard',
    '2. 매출 대시보드',
    '/dashboard',
    'desktop',
    { x: 1500, y: 80 },
    true,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'ms-dash-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: {
            brand: 'PulseMetrics',
            links: '대시보드,고객 상세,설정,로그아웃',
            cta: '설정 열기',
          },
        }),
      );
      push(
        createNode('nav-sidebar', {
          id: 'ms-dash-side',
          bounds: { x: 0, y: 64, width: 232, height: 796 },
          props: { workspace: 'Growth Team', items: '대시보드,고객 상세,매출 분석,팀·설정' },
        }),
      );
      push(
        createNode('nav-page-header', {
          id: 'ms-dash-hdr',
          bounds: { x: 256, y: 84, width: 720, height: 74 },
          props: {
            breadcrumb: 'PulseMetrics / 대시보드',
            title: '매출 및 성장 대시보드',
            subtitle: '카드를 클릭하거나 우측 버튼으로 상세/설정 화면을 이동해보세요.',
          },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'ms-dash-to-detail',
          name: '고객 상세 보기 CTA',
          bounds: { x: 992, y: 98, width: 128, height: 40 },
          props: { label: '고객 상세 →' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'ms-dash-to-settings',
          name: '워크스페이스 설정 CTA',
          bounds: { x: 1132, y: 98, width: 116, height: 40 },
          props: { label: '설정' },
        }),
      );
      push(
        createNode('chart-kpi-row', {
          id: 'ms-dash-kpi',
          name: '핵심 KPI 4열 요약',
          bounds: { x: 256, y: 176, width: 992, height: 116 },
        }),
      );
      push(
        createNode('chart-area', {
          id: 'ms-dash-area',
          bounds: { x: 256, y: 312, width: 648, height: 248 },
          props: { title: '월간 반복 매출(MRR) 추이', subtitle: '최근 90일 실시간 집계' },
          ux: {
            emphasis: 'primary',
            states: ['loading-skeleton', 'empty-state'],
            interactions: [],
            gestures: [],
            motion: 'subtle-fade',
            responsive: { mobileBehavior: 'stack', sticky: 'none' },
          },
        }),
      );
      push(
        createNode('chart-donut', {
          id: 'ms-dash-donut',
          bounds: { x: 920, y: 312, width: 328, height: 248 },
          ux: {
            emphasis: 'secondary',
            states: ['loading-skeleton', 'empty-state'],
            interactions: [],
            gestures: [],
            motion: 'none',
            responsive: { mobileBehavior: 'stack', sticky: 'none' },
          },
        }),
      );
      push(
        createNode('data-table', {
          id: 'ms-dash-table',
          name: '주요 고객 테이블 (클릭 시 상세 이동)',
          bounds: { x: 256, y: 576, width: 992, height: 256 },
          props: { title: '최근 구독 고객 (클릭해 상세 화면 이동)', rowCount: 4 },
          ux: {
            emphasis: 'primary',
            states: ['loading-skeleton', 'empty-state', 'error-retry'],
            interactions: [],
            gestures: [],
            motion: 'none',
            responsive: { mobileBehavior: 'horizontal-scroll', sticky: 'none' },
          },
        }),
      );
    },
  );

  const detailAb = makeBoard(
    'ab-detail',
    '3. 고객 상세',
    '/customers/:id',
    'desktop',
    { x: 2920, y: 80 },
    false,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'ms-det-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand: 'PulseMetrics', links: '대시보드,고객 상세,설정', cta: '← 대시보드' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'ms-det-back',
          name: '대시보드 복귀 버튼',
          bounds: { x: 40, y: 88, width: 152, height: 38 },
          props: { label: '← 대시보드로 돌아가기' },
        }),
      );
      push(
        createNode('crm-customer-360', {
          id: 'ms-det-360',
          bounds: { x: 40, y: 144, width: 420, height: 260 },
        }),
      );
      push(
        createNode('chart-bar', {
          id: 'ms-det-bar',
          bounds: { x: 484, y: 144, width: 756, height: 260 },
          props: {
            title: '월별 API 사용량 & 결제액',
            subtitle: '엔터프라이즈 플랜 기준',
            barCount: 7,
          },
        }),
      );
      push(
        createNode('data-timeline', {
          id: 'ms-det-time',
          bounds: { x: 40, y: 428, width: 760, height: 260 },
          props: { title: '고객 지원 및 결제 이력', itemCount: 4 },
        }),
      );
      push(
        createNode('saas-billing-card', {
          id: 'ms-det-bill',
          bounds: { x: 824, y: 428, width: 416, height: 260 },
        }),
      );
    },
  );

  const settingsAb = makeBoard(
    'ab-settings',
    '4. 워크스페이스 설정',
    '/settings',
    'desktop',
    { x: 2920, y: 1080 },
    false,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'ms-set-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand: 'PulseMetrics', links: '대시보드,고객,설정', cta: '← 대시보드' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'ms-set-back',
          name: '대시보드로 돌아가기',
          bounds: { x: 40, y: 88, width: 152, height: 38 },
          props: { label: '← 대시보드로 돌아가기' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'ms-set-logout',
          name: '로그아웃 버튼',
          variant: 'destructive',
          bounds: { x: 1112, y: 88, width: 128, height: 38 },
          props: { label: '로그아웃' },
        }),
      );
      push(
        createNode('saas-settings-panel', {
          id: 'ms-set-panel',
          bounds: { x: 40, y: 148, width: 620, height: 320 },
        }),
      );
      push(
        createNode('saas-team-roles', {
          id: 'ms-set-team',
          bounds: { x: 688, y: 148, width: 552, height: 320 },
          props: { itemCount: 4 },
        }),
      );
      push(
        createNode('saas-api-keys', {
          id: 'ms-set-keys',
          bounds: { x: 40, y: 492, width: 620, height: 210 },
        }),
      );
    },
  );

  const screenFlows: ScreenFlowEdge[] = [
    {
      id: 'sf-login-dash',
      fromArtboardId: 'ab-login',
      fromNodeId: 'ms-login-go',
      toArtboardId: 'ab-dashboard',
      trigger: 'click',
      transition: 'fade',
      condition: '인증 성공 시',
      label: '로그인 완료 → 대시보드',
    },
    {
      id: 'sf-login-card-dash',
      fromArtboardId: 'ab-login',
      fromNodeId: 'ms-login-card',
      toArtboardId: 'ab-dashboard',
      trigger: 'submit',
      transition: 'fade',
      label: '폼 제출 → 대시보드',
    },
    {
      id: 'sf-dash-detail-btn',
      fromArtboardId: 'ab-dashboard',
      fromNodeId: 'ms-dash-to-detail',
      toArtboardId: 'ab-detail',
      trigger: 'click',
      transition: 'slide-left',
      label: '고객 상세 이동',
    },
    {
      id: 'sf-dash-detail-table',
      fromArtboardId: 'ab-dashboard',
      fromNodeId: 'ms-dash-table',
      toArtboardId: 'ab-detail',
      trigger: 'click',
      transition: 'slide-left',
      label: '고객 행 클릭 → 상세',
    },
    {
      id: 'sf-dash-settings',
      fromArtboardId: 'ab-dashboard',
      fromNodeId: 'ms-dash-to-settings',
      toArtboardId: 'ab-settings',
      trigger: 'click',
      transition: 'fade',
      label: '설정 화면 이동',
    },
    {
      id: 'sf-detail-back',
      fromArtboardId: 'ab-detail',
      fromNodeId: 'ms-det-back',
      toArtboardId: 'ab-dashboard',
      trigger: 'click',
      transition: 'slide-right',
      label: '대시보드 복귀',
    },
    {
      id: 'sf-settings-back',
      fromArtboardId: 'ab-settings',
      fromNodeId: 'ms-set-back',
      toArtboardId: 'ab-dashboard',
      trigger: 'click',
      transition: 'slide-right',
      label: '대시보드 복귀',
    },
    {
      id: 'sf-settings-logout',
      fromArtboardId: 'ab-settings',
      fromNodeId: 'ms-set-logout',
      toArtboardId: 'ab-login',
      trigger: 'click',
      transition: 'fade',
      condition: '세션 종료',
      label: '로그아웃 → 로그인',
    },
  ];

  return {
    schemaVersion: '2.0.0',
    id: `proj-${nanoid(8)}`,
    name: 'PulseMetrics SaaS 앱 (4화면 플로우)',
    description:
      '로그인 → 매출 대시보드 → 고객 상세 · 워크스페이스 설정까지 연결된 풀스택 B2B SaaS 앱 플로우',
    targetAudience: 'SaaS 프로덕트 팀, 그로스 매니저',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: 'ab-dashboard',
    artboards: {
      'ab-login': loginAb,
      'ab-dashboard': dashAb,
      'ab-detail': detailAb,
      'ab-settings': settingsAb,
    },
    screenFlows,
    designSystem: createDefaultDesignSystem('clean-saas'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

/**
 * 2) Mobile Commerce App Flow (4 Linked 390px iOS Screens):
 *    Store Home -> Product Detail -> Cart -> Checkout Complete
 */
export function buildMobileCommerceFlowProject(createNode: NodeCreator): StudioProject {
  const homeAb = makeBoard(
    'ab-shop-home',
    '1. 스토어 홈',
    '/',
    'mobile',
    { x: 80, y: 80 },
    true,
    (push) => {
      push(
        createNode('nav-mobile-header', {
          id: 'mc-home-hdr',
          bounds: { x: 0, y: 0, width: 390, height: 56 },
          props: { title: 'LUMIÈRE SELECT', action: '장바구니(2)' },
        }),
      );
      push(
        createNode('input-search', {
          id: 'mc-home-search',
          bounds: { x: 16, y: 68, width: 358, height: 42 },
          props: { placeholder: '데스크테리어 상품 검색...' },
        }),
      );
      push(
        createNode('nav-filter-bar', {
          id: 'mc-home-filter',
          bounds: { x: 16, y: 120, width: 358, height: 42 },
          props: { filters: '인기,조명,키보드,오디오' },
        }),
      );
      push(
        createNode('commerce-product-card', {
          id: 'mc-home-prod1',
          name: '대표 상품 카드 (클릭 시 상세)',
          variant: 'discount',
          bounds: { x: 16, y: 176, width: 173, height: 224 },
          props: { name: '데스크 램프 Pro', price: '₩128,000', discount: '20%' },
        }),
      );
      push(
        createNode('commerce-product-card', {
          id: 'mc-home-prod2',
          name: '키보드 상품 카드',
          bounds: { x: 201, y: 176, width: 173, height: 224 },
          props: { name: '기계식 키보드 75%', price: '₩189,000' },
        }),
      );
      push(
        createNode('commerce-coupon-card', {
          id: 'mc-home-coupon',
          bounds: { x: 16, y: 416, width: 358, height: 92 },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'mc-home-to-cart',
          name: '장바구니 바로가기',
          bounds: { x: 16, y: 524, width: 358, height: 48 },
          props: { label: '장바구니 보기 (2개 담김) →' },
        }),
      );
      push(
        createNode('nav-bottom-tabs', {
          id: 'mc-home-tabs',
          bounds: { x: 0, y: 776, width: 390, height: 68 },
          props: { tabs: '홈,카테고리,찜,장바구니,MY' },
        }),
      );
    },
  );

  const detailAb = makeBoard(
    'ab-shop-detail',
    '2. 상품 상세',
    '/product/lamp-pro',
    'mobile',
    { x: 580, y: 80 },
    false,
    (push) => {
      push(
        createNode('nav-mobile-header', {
          id: 'mc-det-hdr',
          bounds: { x: 0, y: 0, width: 390, height: 56 },
          props: { title: '상품 상세', action: '← 홈' },
        }),
      );
      push(
        createNode('media-carousel', {
          id: 'mc-det-media',
          bounds: { x: 0, y: 56, width: 390, height: 230 },
          props: { title: '데스크 램프 Pro · 매트 블랙', slideCount: 4 },
        }),
      );
      push(
        createNode('typo-h2', {
          id: 'mc-det-title',
          bounds: { x: 16, y: 300, width: 358, height: 38 },
          props: { text: '데스크 램프 Pro — ₩128,000' },
        }),
      );
      push(
        createNode('commerce-review-breakdown', {
          id: 'mc-det-rev',
          bounds: { x: 16, y: 350, width: 358, height: 132 },
        }),
      );
      push(
        createNode('input-number-stepper', {
          id: 'mc-det-qty',
          bounds: { x: 16, y: 500, width: 140, height: 44 },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'mc-det-buy',
          name: '장바구니 담기 & 이동',
          bounds: { x: 16, y: 564, width: 358, height: 50 },
          props: { label: '장바구니 담고 결제하기 →' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'mc-det-back',
          bounds: { x: 16, y: 626, width: 358, height: 44 },
          props: { label: '← 스토어 홈으로' },
        }),
      );
    },
  );

  const cartAb = makeBoard(
    'ab-shop-cart',
    '3. 장바구니 · 결제',
    '/cart',
    'mobile',
    { x: 1080, y: 80 },
    false,
    (push) => {
      push(
        createNode('nav-mobile-header', {
          id: 'mc-cart-hdr',
          bounds: { x: 0, y: 0, width: 390, height: 56 },
          props: { title: '장바구니 & 결제', action: '닫기' },
        }),
      );
      push(
        createNode('commerce-cart-summary', {
          id: 'mc-cart-sum',
          bounds: { x: 16, y: 72, width: 358, height: 220 },
        }),
      );
      push(
        createNode('commerce-checkout-payment', {
          id: 'mc-cart-pay',
          bounds: { x: 16, y: 308, width: 358, height: 232 },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'mc-cart-confirm',
          name: '결제 확정 버튼',
          bounds: { x: 16, y: 560, width: 358, height: 50 },
          props: { label: '₩164,000 간편 결제 완료 →' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'mc-cart-back',
          bounds: { x: 16, y: 622, width: 358, height: 44 },
          props: { label: '← 상품 계속 둘러보기' },
        }),
      );
    },
  );

  const doneAb = makeBoard(
    'ab-shop-done',
    '4. 주문 · 배송 추적',
    '/orders/complete',
    'mobile',
    { x: 1580, y: 80 },
    false,
    (push) => {
      push(
        createNode('nav-mobile-header', {
          id: 'mc-done-hdr',
          bounds: { x: 0, y: 0, width: 390, height: 56 },
          props: { title: '주문 완료', action: '홈' },
        }),
      );
      push(
        createNode('typo-callout', {
          id: 'mc-done-msg',
          variant: 'success',
          bounds: { x: 16, y: 80, width: 358, height: 96 },
          props: {
            title: '주문이 정상 접수되었습니다!',
            text: '오늘 오후 출고되어 내일 새벽 도착 예정입니다.',
          },
        }),
      );
      push(
        createNode('commerce-delivery-tracker', {
          id: 'mc-done-track',
          bounds: { x: 16, y: 196, width: 358, height: 156 },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'mc-done-home',
          name: '스토어 홈으로 복귀',
          bounds: { x: 16, y: 380, width: 358, height: 48 },
          props: { label: '스토어 홈으로 돌아가기' },
        }),
      );
    },
  );

  return {
    schemaVersion: '2.0.0',
    id: `proj-${nanoid(8)}`,
    name: '모바일 커머스 앱 (4화면 플로우)',
    description:
      '스토어 홈 → 상품 상세 → 장바구니/결제 → 주문·배송 추적 4화면 모바일 커머스 플로우',
    targetAudience: '모바일 쇼핑 유저',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: 'ab-shop-home',
    artboards: {
      'ab-shop-home': homeAb,
      'ab-shop-detail': detailAb,
      'ab-shop-cart': cartAb,
      'ab-shop-done': doneAb,
    },
    screenFlows: [
      {
        id: 'sf-mc-1',
        fromArtboardId: 'ab-shop-home',
        fromNodeId: 'mc-home-prod1',
        toArtboardId: 'ab-shop-detail',
        trigger: 'click',
        transition: 'slide-left',
        label: '상품 클릭 → 상세',
      },
      {
        id: 'sf-mc-2',
        fromArtboardId: 'ab-shop-home',
        fromNodeId: 'mc-home-to-cart',
        toArtboardId: 'ab-shop-cart',
        trigger: 'click',
        transition: 'slide-up',
        label: '장바구니 이동',
      },
      {
        id: 'sf-mc-3',
        fromArtboardId: 'ab-shop-detail',
        fromNodeId: 'mc-det-buy',
        toArtboardId: 'ab-shop-cart',
        trigger: 'click',
        transition: 'slide-left',
        label: '담기 → 결제',
      },
      {
        id: 'sf-mc-4',
        fromArtboardId: 'ab-shop-detail',
        fromNodeId: 'mc-det-back',
        toArtboardId: 'ab-shop-home',
        trigger: 'click',
        transition: 'slide-right',
        label: '홈 복귀',
      },
      {
        id: 'sf-mc-5',
        fromArtboardId: 'ab-shop-cart',
        fromNodeId: 'mc-cart-confirm',
        toArtboardId: 'ab-shop-done',
        trigger: 'click',
        transition: 'fade',
        condition: '결제 승인 시',
        label: '결제 완료 → 배송 추적',
      },
      {
        id: 'sf-mc-6',
        fromArtboardId: 'ab-shop-cart',
        fromNodeId: 'mc-cart-back',
        toArtboardId: 'ab-shop-home',
        trigger: 'click',
        transition: 'slide-right',
        label: '홈 복귀',
      },
      {
        id: 'sf-mc-7',
        fromArtboardId: 'ab-shop-done',
        fromNodeId: 'mc-done-home',
        toArtboardId: 'ab-shop-home',
        trigger: 'click',
        transition: 'fade',
        label: '홈으로 돌아가기',
      },
    ],
    designSystem: createDefaultDesignSystem('warm-commerce'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

/**
 * 3) Healthcare Booking Flow (3 Linked Screens)
 */
export function buildHealthcareFlowProject(createNode: NodeCreator): StudioProject {
  const homeAb = makeBoard(
    'ab-hc-home',
    '1. 환자 헬스 홈',
    '/',
    'desktop',
    { x: 80, y: 80 },
    true,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'hc-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand: 'MediCare+', links: '내 건강,진료 예약,복약 관리', cta: '비대면 진료' },
        }),
      );
      push(
        createNode('health-vitals-card', {
          id: 'hc-vitals',
          bounds: { x: 40, y: 88, width: 784, height: 168 },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'hc-book-btn',
          name: '전문의 예약 이동 버튼',
          bounds: { x: 848, y: 88, width: 392, height: 56 },
          props: { label: '전문의 진료 예약하기' },
        }),
      );
      push(
        createNode('health-medication-tracker', {
          id: 'hc-meds',
          bounds: { x: 848, y: 160, width: 392, height: 272 },
        }),
      );
      push(
        createNode('health-symptom-checker', {
          id: 'hc-sym',
          bounds: { x: 40, y: 272, width: 784, height: 240 },
        }),
      );
      push(
        createNode('food-nutrition-panel', {
          id: 'hc-macro',
          bounds: { x: 848, y: 448, width: 392, height: 184 },
        }),
      );
      push(
        createNode('chart-area', {
          id: 'hc-trend',
          bounds: { x: 40, y: 528, width: 784, height: 280 },
          props: { title: '최근 30일 심박수 · 수면 회복 추이', subtitle: '웨어러블 자동 동기화' },
          ux: {
            emphasis: 'secondary',
            states: ['loading-skeleton', 'empty-state'],
            interactions: [],
            gestures: [],
            motion: 'none',
            responsive: { mobileBehavior: 'stack', sticky: 'none' },
          },
        }),
      );
      push(
        createNode('typo-callout', {
          id: 'hc-tip',
          variant: 'success',
          bounds: { x: 848, y: 648, width: 392, height: 160 },
          props: {
            title: '주치의 맞춤 건강 코멘트',
            text: '최근 7일 평균 수면 시간이 7.4시간으로 안정적입니다. 수분 섭취를 하루 1.8L 이상 유지하세요.',
          },
        }),
      );
    },
  );

  const bookAb = makeBoard(
    'ab-hc-book',
    '2. 전문의 선택 · 예약',
    '/booking',
    'desktop',
    { x: 1500, y: 80 },
    false,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'hc-b-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand: 'MediCare+', links: '내 건강,진료 예약', cta: '← 홈' },
        }),
      );
      push(
        createNode('health-doctor-card', {
          id: 'hc-b-doc1',
          variant: 'telehealth',
          bounds: { x: 40, y: 100, width: 380, height: 240 },
          props: { doctorName: '이서연 전문의', specialty: '내과 · 서울메디컬클리닉' },
        }),
      );
      push(
        createNode('health-doctor-card', {
          id: 'hc-b-doc2',
          bounds: { x: 444, y: 100, width: 380, height: 240 },
          props: { doctorName: '박준혁 전문의', specialty: '가정의학과 · 강남연세의원' },
        }),
      );
      push(
        createNode('commerce-time-slots', {
          id: 'hc-b-slots',
          bounds: { x: 848, y: 100, width: 392, height: 240 },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'hc-b-confirm',
          bounds: { x: 848, y: 364, width: 392, height: 48 },
          props: { label: '선택 시간으로 예약 확정 →' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'hc-b-back',
          bounds: { x: 40, y: 364, width: 180, height: 44 },
          props: { label: '← 헬스 홈으로' },
        }),
      );
    },
  );

  const confirmAb = makeBoard(
    'ab-hc-confirm',
    '3. 예약 확정',
    '/booking/confirmed',
    'desktop',
    { x: 2920, y: 80 },
    false,
    (push) => {
      push(
        createNode('typo-callout', {
          id: 'hc-c-call',
          variant: 'success',
          bounds: { x: 340, y: 140, width: 600, height: 112 },
          props: {
            title: '진료 예약이 확정되었습니다',
            text: '이서연 전문의 · 오늘 오후 14:00 · 비대면 영상 진료 링크가 10분 전 발송됩니다.',
          },
        }),
      );
      push(
        createNode('data-property-grid', {
          id: 'hc-c-prop',
          bounds: { x: 340, y: 276, width: 600, height: 230 },
          props: { title: '예약 상세 정보' },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'hc-c-home',
          bounds: { x: 340, y: 530, width: 600, height: 48 },
          props: { label: '내 건강 홈으로 돌아가기' },
        }),
      );
    },
  );

  return {
    schemaVersion: '2.0.0',
    id: `proj-${nanoid(8)}`,
    name: '헬스케어 진료 예약 (3화면 플로우)',
    description: '환자 바이탈 대시보드 → 전문의·시간대 예약 → 예약 확정 3화면 헬스케어 플로우',
    targetAudience: '비대면 진료 환자 및 클리닉',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: 'ab-hc-home',
    artboards: {
      'ab-hc-home': homeAb,
      'ab-hc-book': bookAb,
      'ab-hc-confirm': confirmAb,
    },
    screenFlows: [
      {
        id: 'sf-hc-1',
        fromArtboardId: 'ab-hc-home',
        fromNodeId: 'hc-book-btn',
        toArtboardId: 'ab-hc-book',
        trigger: 'click',
        transition: 'slide-left',
        label: '진료 예약 시작',
      },
      {
        id: 'sf-hc-2',
        fromArtboardId: 'ab-hc-book',
        fromNodeId: 'hc-b-confirm',
        toArtboardId: 'ab-hc-confirm',
        trigger: 'click',
        transition: 'fade',
        label: '예약 확정',
      },
      {
        id: 'sf-hc-3',
        fromArtboardId: 'ab-hc-book',
        fromNodeId: 'hc-b-back',
        toArtboardId: 'ab-hc-home',
        trigger: 'click',
        transition: 'slide-right',
        label: '홈 복귀',
      },
      {
        id: 'sf-hc-4',
        fromArtboardId: 'ab-hc-confirm',
        fromNodeId: 'hc-c-home',
        toArtboardId: 'ab-hc-home',
        trigger: 'click',
        transition: 'fade',
        label: '홈으로',
      },
    ],
    designSystem: createDefaultDesignSystem('clinical-mint'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

/**
 * 4) AI Product Launch Flow (3 Linked Screens):
 *    Landing -> Onboarding / Sign-Up -> AI Workspace
 */
export function buildAiLaunchFlowProject(createNode: NodeCreator): StudioProject {
  const landingAb = makeBoard(
    'ab-ai-landing',
    '1. 프로덕트 랜딩',
    '/',
    'desktop',
    { x: 80, y: 80 },
    true,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'al-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand: 'Aether AI', links: '기능,벤치마크,요금제', cta: '무료 시작' },
        }),
      );
      push(
        createNode('mkt-hero-centered', {
          id: 'al-hero',
          bounds: { x: 64, y: 92, width: 1152, height: 292 },
          props: {
            eyebrow: 'AETHER AGENT ENGINE v3',
            headline: '아이디어를 말하면 멀티 에이전트가 제품을 설계합니다',
            primaryCta: '워크스페이스 무료 시작 →',
          },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'al-start-cta',
          name: '가입 및 체험 시작 CTA',
          bounds: { x: 490, y: 404, width: 300, height: 48 },
          props: { label: '무료 계정 만들고 시작하기 →' },
        }),
      );
      push(
        createNode('mkt-pricing', {
          id: 'al-pricing',
          bounds: { x: 64, y: 476, width: 1152, height: 344 },
          props: { tierCount: 3 },
        }),
      );
    },
  );

  const authAb = makeBoard(
    'ab-ai-signup',
    '2. 빠른 가입',
    '/signup',
    'desktop',
    { x: 1500, y: 80 },
    false,
    (push) => {
      push(
        createNode('mkt-auth-card', {
          id: 'al-auth',
          bounds: { x: 430, y: 140, width: 420, height: 410 },
          props: { title: 'Aether AI 시작하기', cta: '워크스페이스 생성' },
        }),
      );
      push(
        createNode('btn-primary', {
          id: 'al-auth-go',
          bounds: { x: 430, y: 572, width: 420, height: 48 },
          props: { label: 'AI 워크스페이스 입장 →' },
        }),
      );
      push(
        createNode('btn-secondary', {
          id: 'al-auth-back',
          bounds: { x: 430, y: 632, width: 420, height: 40 },
          props: { label: '← 랜딩페이지로 돌아가기' },
        }),
      );
    },
  );

  const wsAb = makeBoard(
    'ab-ai-workspace',
    '3. AI 워크스페이스',
    '/workspace',
    'desktop',
    { x: 2920, y: 80 },
    false,
    (push) => {
      push(
        createNode('nav-top-bar', {
          id: 'al-ws-nav',
          bounds: { x: 0, y: 0, width: 1280, height: 64 },
          props: { brand: 'Aether AI Studio', links: '채팅,아티팩트,에이전트', cta: '홈으로' },
        }),
      );
      push(
        createNode('ai-chat-stream', {
          id: 'al-ws-chat',
          bounds: { x: 32, y: 88, width: 580, height: 590 },
        }),
      );
      push(
        createNode('ai-prompt-composer', {
          id: 'al-ws-comp',
          bounds: { x: 32, y: 696, width: 580, height: 132 },
        }),
      );
      push(
        createNode('ai-artifact-viewer', {
          id: 'al-ws-art',
          bounds: { x: 636, y: 88, width: 612, height: 460 },
        }),
      );
      push(
        createNode('ai-agent-monitor', {
          id: 'al-ws-mon',
          bounds: { x: 636, y: 568, width: 612, height: 260 },
        }),
      );
    },
  );

  return {
    schemaVersion: '2.0.0',
    id: `proj-${nanoid(8)}`,
    name: 'AI 제품 런칭 (3화면 플로우)',
    description: '랜딩페이지 → 빠른 가입 → AI 에이전트 워크스페이스 3화면 제품 플로우',
    targetAudience: 'AI 스타트업 & 빌더',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: 'ab-ai-landing',
    artboards: {
      'ab-ai-landing': landingAb,
      'ab-ai-signup': authAb,
      'ab-ai-workspace': wsAb,
    },
    screenFlows: [
      {
        id: 'sf-ai-1',
        fromArtboardId: 'ab-ai-landing',
        fromNodeId: 'al-start-cta',
        toArtboardId: 'ab-ai-signup',
        trigger: 'click',
        transition: 'slide-left',
        label: '가입 시작',
      },
      {
        id: 'sf-ai-2',
        fromArtboardId: 'ab-ai-landing',
        fromNodeId: 'al-hero',
        toArtboardId: 'ab-ai-signup',
        trigger: 'click',
        transition: 'fade',
        label: '히어로 CTA → 가입',
      },
      {
        id: 'sf-ai-3',
        fromArtboardId: 'ab-ai-signup',
        fromNodeId: 'al-auth-go',
        toArtboardId: 'ab-ai-workspace',
        trigger: 'click',
        transition: 'fade',
        label: '워크스페이스 입장',
      },
      {
        id: 'sf-ai-4',
        fromArtboardId: 'ab-ai-signup',
        fromNodeId: 'al-auth-back',
        toArtboardId: 'ab-ai-landing',
        trigger: 'click',
        transition: 'slide-right',
        label: '랜딩 복귀',
      },
      {
        id: 'sf-ai-5',
        fromArtboardId: 'ab-ai-workspace',
        fromNodeId: 'al-ws-nav',
        toArtboardId: 'ab-ai-landing',
        trigger: 'click',
        transition: 'fade',
        label: '랜딩 홈으로',
      },
    ],
    designSystem: createDefaultDesignSystem('linear-dark'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}
