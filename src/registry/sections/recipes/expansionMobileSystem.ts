import type { SectionRecipe } from '../sectionRecipes';
import { contentSpan, makeSectionNode, twoCol } from './recipeHelpers';

/**
 * 16 Expansion Section Recipes: AI/Dev (+4), Mobile App (+5), Tablet/Kiosk/IoT (+4), Auth & System (+3).
 */
export const EXPANSION_MOBILE_SYSTEM_RECIPES: SectionRecipe[] = [
  // ==================== AI & DEV (+4) ====================
  {
    id: 'sec-ai-workflow-hitl',
    category: 'ai-dev',
    koName: 'AI 워크플로우 노드 + 실행 승인(HITL)',
    description: '멀티 노드 에이전트 파이프라인과 안전 승인 가드레일 카드 조합',
    tags: ['AI', '워크플로우', '에이전트', '승인', 'HITL'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('ai-workflow-canvas', { x: s.x, y: 0, width: s.w, height: 260 }, { sectionRole: 'ai-dev' }),
          makeSectionNode('ai-hitl-approval', { x: s.x, y: 276, width: s.w, height: 216 }, { sectionRole: 'ai-dev' }),
        ];
      }
      const leftW = Math.round(c.cw * 1.25);
      const rightW = c.cw * 2 - leftW;
      return [
        makeSectionNode('ai-workflow-canvas', { x: c.x1, y: 0, width: leftW, height: 272 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('ai-hitl-approval', { x: c.x1 + leftW + 20, y: 0, width: rightW, height: 272 }, { sectionRole: 'ai-dev' }),
      ];
    },
  },
  {
    id: 'sec-ai-eval-compare',
    category: 'ai-dev',
    koName: 'LLM 모델 A/B 비교 + 프롬프트 Diff + 신뢰도',
    description: '두 모델 응답 나란히 비교, 프롬프트 버전 평가, 가드레일 신뢰도 미터 조합',
    tags: ['AI', '모델비교', '프롬프트', '평가', 'LLM'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('ai-model-compare', { x: s.x, y: 0, width: s.w, height: 240 }, { sectionRole: 'ai-dev' }),
          makeSectionNode('ai-prompt-diff', { x: s.x, y: 256, width: s.w, height: 240 }, { sectionRole: 'ai-dev' }),
        ];
      }
      return [
        makeSectionNode('ai-model-compare', { x: s.x, y: 0, width: s.w, height: 240 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('ai-prompt-diff', { x: c.x1, y: 256, width: Math.round(c.cw * 1.25), height: 224 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('ai-confidence-meter', { x: c.x1 + Math.round(c.cw * 1.25) + 20, y: 256, width: c.cw * 2 - Math.round(c.cw * 1.25), height: 224 }, { sectionRole: 'ai-dev' }),
      ];
    },
  },
  {
    id: 'sec-ai-rag-cost',
    category: 'ai-dev',
    koName: 'AI 지식베이스(RAG) + 토큰 비용 + 출처',
    description: '사내 문서 벡터 인덱싱, 월간 토큰 비용 미터, AI 근거 출처 카드 세트',
    tags: ['RAG', '지식베이스', '토큰비용', '출처', 'AI'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('ai-rag-sources', { x: c.x1, y: 0, width: c.cw, height: 244 }, { sectionRole: 'ai-dev' }),
          makeSectionNode('ai-token-cost-meter', { x: c.x1, y: 260, width: c.cw, height: 196 }, { sectionRole: 'ai-dev' }),
        ];
      }
      return [
        makeSectionNode('ai-rag-sources', { x: c.x1, y: 0, width: c.cw, height: 252 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('ai-token-cost-meter', { x: c.x2, y: 0, width: c.cw, height: 122 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('ai-citations', { x: c.x2, y: 134, width: c.cw, height: 118 }, { sectionRole: 'ai-dev' }),
      ];
    },
  },
  {
    id: 'sec-dev-schema-env',
    category: 'ai-dev',
    koName: 'DB ERD 스키마 + .env 시크릿 + 웹훅 로그',
    description: '데이터베이스 테이블 관계도, 환경변수 관리, 웹훅 이벤트 로그 개발자 콘솔',
    tags: ['DB', 'ERD', '환경변수', '웹훅', '개발자'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('dev-schema-erd', { x: s.x, y: 0, width: s.w, height: 244 }, { sectionRole: 'ai-dev' }),
          makeSectionNode('dev-env-vars-panel', { x: s.x, y: 260, width: s.w, height: 224 }, { sectionRole: 'ai-dev' }),
        ];
      }
      return [
        makeSectionNode('dev-schema-erd', { x: s.x, y: 0, width: s.w, height: 250 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('dev-env-vars-panel', { x: c.x1, y: 266, width: c.cw, height: 230 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('saas-webhook-log', { x: c.x2, y: 266, width: c.cw, height: 230 }, { sectionRole: 'ai-dev' }),
      ];
    },
  },

  // ==================== MOBILE APP (+5) ====================
  {
    id: 'sec-mob-onboarding-swipe',
    category: 'mobile-app',
    koName: '모바일 온보딩 스와이프 카드',
    description: '앱 첫 실행 시 서비스 가치를 안내하는 풀스크린 모바일 온보딩',
    tags: ['모바일', '온보딩', '스와이프', '앱시작'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : Math.min(400, s.w);
      return [
        makeSectionNode('mobile-onboarding-card', { x: Math.round((w - cw) / 2), y: 0, width: cw, height: 430 }, { sectionRole: 'mobile-app' }),
      ];
    },
  },
  {
    id: 'sec-mob-fintech-budget',
    category: 'mobile-app',
    koName: '모바일 가계부 예산 + 파킹통장 + 더치페이',
    description: '카테고리 소비 예산, 저축 목표, 1/N 정산까지 담은 모바일 금융 세트',
    tags: ['가계부', '예산', '저축', '더치페이', '핀테크'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('fintech-budget-ring', { x: s.x, y: 0, width: s.w, height: 230 }, { sectionRole: 'mobile-app' }),
        makeSectionNode('fintech-savings-goal', { x: s.x, y: 246, width: s.w, height: 182 }, { sectionRole: 'mobile-app' }),
        makeSectionNode('fintech-split-bill', { x: s.x, y: 444, width: s.w, height: 224 }, { sectionRole: 'mobile-app' }),
      ];
    },
  },
  {
    id: 'sec-mob-habit-wellness',
    category: 'mobile-app',
    koName: '데일리 습관 그리드 + 목표 달성 링',
    description: '요일별 루틴 체크와 원형 진행률 링을 결합한 모바일 웰니스/습관 섹션',
    tags: ['습관', '루틴', '챌린지', '웰니스', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mobile-habit-grid', { x: s.x, y: 0, width: s.w, height: 236 }, { sectionRole: 'mobile-app' }),
        makeSectionNode('chart-progress-rings', { x: s.x, y: 252, width: s.w, height: 190 }, { sectionRole: 'mobile-app' }),
      ];
    },
  },
  {
    id: 'sec-mob-ev-mobility',
    category: 'mobile-app',
    koName: '전기차 충전소 + 실시간 배차 · 지도',
    description: 'EV 배터리/충전기 상태 카드와 주변 충전소 지도를 결합한 모빌리티 섹션',
    tags: ['전기차', 'EV', '충전소', '지도', '모빌리티'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mobility-ev-charger', { x: s.x, y: 0, width: s.w, height: 232 }, { sectionRole: 'mobile-app' }),
        makeSectionNode('media-map-explorer', { x: s.x, y: 248, width: s.w, height: 230 }, { sectionRole: 'mobile-app' }),
      ];
    },
  },
  {
    id: 'sec-mob-ai-voice-gen',
    category: 'mobile-app',
    koName: 'AI 실시간 음성 튜터 + 이미지 생성 그리드',
    description: '음성 통화 오브 UI와 멀티모달 생성 이미지 4분할 쇼케이스 조합',
    tags: ['AI음성', '영어회화', '이미지생성', '모바일AI'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('ai-realtime-call', { x: c.x1, y: 0, width: c.cw, height: 310 }, { sectionRole: 'mobile-app' }),
          makeSectionNode('ai-media-gen-grid', { x: c.x1, y: 326, width: c.cw, height: 240 }, { sectionRole: 'mobile-app' }),
        ];
      }
      return [
        makeSectionNode('ai-realtime-call', { x: c.x1, y: 0, width: c.cw, height: 316 }, { sectionRole: 'mobile-app' }),
        makeSectionNode('ai-media-gen-grid', { x: c.x2, y: 0, width: c.cw, height: 316 }, { sectionRole: 'mobile-app' }),
      ];
    },
  },

  // ==================== TABLET, KIOSK & IOT (+4) ====================
  {
    id: 'sec-smarthome-control',
    category: 'tablet-kiosk',
    koName: '스마트홈 온도 다이얼 + IoT 기기 제어',
    description: '월패드·태블릿용 실내 온도 조절 다이얼과 방별 IoT 기기 스위치 그리드',
    tags: ['스마트홈', 'IoT', '온도계', '월패드', '태블릿'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('iot-thermostat-dial', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'tablet-kiosk' }),
          makeSectionNode('iot-device-grid', { x: c.x1, y: 240, width: c.cw, height: 230 }, { sectionRole: 'tablet-kiosk' }),
        ];
      }
      return [
        makeSectionNode('iot-thermostat-dial', { x: c.x1, y: 0, width: Math.round(c.cw * 0.8), height: 268 }, { sectionRole: 'tablet-kiosk' }),
        makeSectionNode('iot-device-grid', { x: c.x1 + Math.round(c.cw * 0.8) + 20, y: 0, width: c.cw * 2 - Math.round(c.cw * 0.8), height: 268 }, { sectionRole: 'tablet-kiosk' }),
      ];
    },
  },
  {
    id: 'sec-kiosk-menu-tray',
    category: 'tablet-kiosk',
    koName: '키오스크 메뉴 그리드 + 하단 결제 트레이',
    description: '무인 주문 키오스크·테이블 오더용 메뉴 카드와 하단 대형 결제 바',
    tags: ['키오스크', 'POS', '태블릿', '주문', '무인'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const c = twoCol(w, 16);
      if (c.isMobile) {
        return [
          makeSectionNode('food-menu-card', { x: s.x, y: 0, width: s.w, height: 132 }, { sectionRole: 'tablet-kiosk' }),
          makeSectionNode('commerce-kiosk-order-tray', { x: s.x, y: 148, width: s.w, height: 140 }, { sectionRole: 'tablet-kiosk' }),
        ];
      }
      return [
        makeSectionNode('food-menu-card', { x: c.x1, y: 0, width: c.cw, height: 136 }, { sectionRole: 'tablet-kiosk' }),
        makeSectionNode('food-menu-card', { x: c.x2, y: 0, width: c.cw, height: 136 }, { sectionRole: 'tablet-kiosk', props: { name: '시그니처 바닐라 빈 라떼', desc: '직접 끓인 마다가스카르 바닐라 시럽', price: '₩6,200' } }),
        makeSectionNode('food-menu-card', { x: c.x1, y: 150, width: c.cw, height: 136 }, { sectionRole: 'tablet-kiosk', props: { name: '소금 버터 크루아상', desc: '프랑스산 이즈니 버터로 구운 시그니처', price: '₩4,800' } }),
        makeSectionNode('food-menu-card', { x: c.x2, y: 150, width: c.cw, height: 136 }, { sectionRole: 'tablet-kiosk', props: { name: '제주 말차 크림 라떼', desc: '유기농 말차와 부드러운 생크림', price: '₩6,500' } }),
        makeSectionNode('commerce-kiosk-order-tray', { x: s.x, y: 306, width: s.w, height: 132 }, { sectionRole: 'tablet-kiosk' }),
      ];
    },
  },
  {
    id: 'sec-logistics-fleet-map',
    category: 'tablet-kiosk',
    koName: '물류 차량 관제 보드 + 실시간 경로 지도',
    description: '배송 차량 적재율·ETA 보드와 수도권 관제 지도를 나란히 배치',
    tags: ['물류', '배차', '관제', '지도', '차량'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('logistics-fleet-monitor', { x: c.x1, y: 0, width: c.cw, height: 244 }, { sectionRole: 'tablet-kiosk' }),
          makeSectionNode('media-map-explorer', { x: c.x1, y: 260, width: c.cw, height: 230 }, { sectionRole: 'tablet-kiosk' }),
        ];
      }
      return [
        makeSectionNode('logistics-fleet-monitor', { x: c.x1, y: 0, width: c.cw, height: 276 }, { sectionRole: 'tablet-kiosk' }),
        makeSectionNode('media-map-explorer', { x: c.x2, y: 0, width: c.cw, height: 276 }, { sectionRole: 'tablet-kiosk' }),
      ];
    },
  },
  {
    id: 'sec-public-portal-cards',
    category: 'tablet-kiosk',
    koName: '공공 민원 · 학사 신청 현황 + 상세 속성',
    description: '온라인 민원/증명서 발급 현황과 신청 상세 메타데이터 패널 조합',
    tags: ['공공', '민원', '학사', '증명서', '포털'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('public-service-status', { x: c.x1, y: 0, width: c.cw, height: 230 }, { sectionRole: 'tablet-kiosk' }),
          makeSectionNode('data-property-grid', { x: c.x1, y: 246, width: c.cw, height: 210 }, { sectionRole: 'tablet-kiosk' }),
        ];
      }
      return [
        makeSectionNode('public-service-status', { x: c.x1, y: 0, width: Math.round(c.cw * 1.2), height: 244 }, { sectionRole: 'tablet-kiosk' }),
        makeSectionNode('data-property-grid', { x: c.x1 + Math.round(c.cw * 1.2) + 20, y: 0, width: c.cw * 2 - Math.round(c.cw * 1.2), height: 244 }, { sectionRole: 'tablet-kiosk' }),
      ];
    },
  },

  // ==================== AUTH, ONBOARDING & SYSTEM (+3) ====================
  {
    id: 'sec-auth-social-consent',
    category: 'auth-system',
    koName: '소셜 간편 로그인 + 약관 전체동의',
    description: '카카오·네이버·구글 간편인증과 필수/선택 약관 체크리스트 세트',
    tags: ['소셜로그인', '카카오', '약관동의', '인증'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('input-social-auth-stack', { x: c.x1, y: 0, width: c.cw, height: 214 }, { sectionRole: 'auth-system' }),
          makeSectionNode('input-consent-checklist', { x: c.x1, y: 230, width: c.cw, height: 204 }, { sectionRole: 'auth-system' }),
        ];
      }
      return [
        makeSectionNode('input-social-auth-stack', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'auth-system' }),
        makeSectionNode('input-consent-checklist', { x: c.x2, y: 0, width: c.cw, height: 224 }, { sectionRole: 'auth-system' }),
      ];
    },
  },
  {
    id: 'sec-auth-wizard-2fa',
    category: 'auth-system',
    koName: '멀티스텝 가입 위저드 + 2단계 보안 인증',
    description: '3단계 회원가입 위저드 폼과 Authenticator 2FA QR 설정 세트',
    tags: ['회원가입', '위저드', '2FA', '보안', 'OTP'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('input-wizard-form', { x: c.x1, y: 0, width: c.cw, height: 340 }, { sectionRole: 'auth-system' }),
          makeSectionNode('input-2fa-setup', { x: c.x1, y: 356, width: c.cw, height: 248 }, { sectionRole: 'auth-system' }),
        ];
      }
      return [
        makeSectionNode('input-wizard-form', { x: c.x1, y: 0, width: c.cw, height: 340 }, { sectionRole: 'auth-system' }),
        makeSectionNode('input-2fa-setup', { x: c.x2, y: 0, width: c.cw, height: 340 }, { sectionRole: 'auth-system' }),
      ];
    },
  },
  {
    id: 'sec-sys-onboarding-receipt',
    category: 'auth-system',
    koName: '신규 유저 온보딩 + 완료 영수증 · 상태 화면',
    description: '온보딩 체크리스트, 결제 완료 영수증, 404/점검 상태 시스템 블록 세트',
    tags: ['온보딩', '영수증', '완료', '404', '시스템'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('saas-onboarding-checklist', { x: c.x1, y: 0, width: c.cw, height: 250 }, { sectionRole: 'auth-system' }),
          makeSectionNode('overlay-success-receipt', { x: c.x1, y: 266, width: c.cw, height: 310 }, { sectionRole: 'auth-system' }),
        ];
      }
      return [
        makeSectionNode('saas-onboarding-checklist', { x: c.x1, y: 0, width: c.cw, height: 310 }, { sectionRole: 'auth-system' }),
        makeSectionNode('overlay-success-receipt', { x: c.x2, y: 0, width: c.cw, height: 310 }, { sectionRole: 'auth-system' }),
      ];
    },
  },
  {
    id: 'sec-sys-error-maintenance',
    category: 'auth-system',
    koName: '404 에러 · 점검 중 안내 화면',
    description: '서비스 점검 안내, 404 에러 복구, 실시간 상태 확인 시스템 블록',
    tags: ['404', '에러', '점검', '시스템', '상태'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('overlay-error-page', { x: c.x1, y: 0, width: c.cw, height: 240 }, { sectionRole: 'auth-system' }),
          makeSectionNode('overlay-maintenance', { x: c.x1, y: 256, width: c.cw, height: 220 }, { sectionRole: 'auth-system' }),
        ];
      }
      return [
        makeSectionNode('overlay-error-page', { x: c.x1, y: 0, width: c.cw, height: 260 }, { sectionRole: 'auth-system' }),
        makeSectionNode('overlay-maintenance', { x: c.x2, y: 0, width: c.cw, height: 260 }, { sectionRole: 'auth-system' }),
      ];
    },
  },
  {
    id: 'sec-mob-dating-swipe',
    category: 'mobile-app',
    koName: '모바일 스와이프 카드 덱 + 프로필',
    description: '소셜 매칭·큐레이션 탐색용 스와이프 카드 스택과 프로필 요약',
    tags: ['스와이프', '매칭', '카드덱', '소셜', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('media-swipe-deck', { x: s.x, y: 0, width: s.w, height: 360 }, { sectionRole: 'mobile-app' }),
        makeSectionNode('data-profile-card', { x: s.x, y: 376, width: s.w, height: 112 }, { sectionRole: 'mobile-app' }),
      ];
    },
  },
  {
    id: 'sec-commerce-loyalty-stamp',
    category: 'commerce',
    koName: '멤버십 스탬프 적립 + 쿠폰 · QR 지갑',
    description: '단골 스탬프 10칸 적립판과 즉시 사용 쿠폰·QR 적립 바코드 조합',
    tags: ['멤버십', '스탬프', '쿠폰', 'QR', '단골'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('commerce-loyalty-card', { x: c.x1, y: 0, width: c.cw, height: 196 }, { sectionRole: 'commerce' }),
          makeSectionNode('commerce-coupon-card', { x: c.x1, y: 212, width: c.cw, height: 108 }, { sectionRole: 'commerce' }),
          makeSectionNode('media-qr-share', { x: c.x1, y: 336, width: c.cw, height: 164 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('commerce-loyalty-card', { x: c.x1, y: 0, width: c.cw, height: 210 }, { sectionRole: 'commerce' }),
        makeSectionNode('commerce-coupon-card', { x: c.x2, y: 0, width: c.cw, height: 98 }, { sectionRole: 'commerce' }),
        makeSectionNode('media-qr-share', { x: c.x2, y: 112, width: c.cw, height: 98 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-commerce-b2b-address-invoice',
    category: 'commerce',
    koName: '배송지 입력 + 세금계산서 인보이스 + 약관',
    description: 'B2B 대량 주문 및 정식 결제용 주소·인보이스·약관 동의 조합',
    tags: ['B2B결제', '배송지', '인보이스', '세금계산서'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('input-address-finder', { x: c.x1, y: 0, width: c.cw, height: 220 }, { sectionRole: 'commerce' }),
          makeSectionNode('saas-invoice-preview', { x: c.x1, y: 236, width: c.cw, height: 296 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('input-address-finder', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'commerce' }),
        makeSectionNode('input-consent-checklist', { x: c.x1, y: 240, width: c.cw, height: 196 }, { sectionRole: 'commerce' }),
        makeSectionNode('saas-invoice-preview', { x: c.x2, y: 0, width: c.cw, height: 436 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-media-gallery-showcase',
    category: 'features',
    koName: '포토 갤러리 + 브랜드 스토리 연혁',
    description: '비대칭 미디어 갤러리 그리드와 프로젝트 하이라이트 쇼케이스',
    tags: ['갤러리', '포트폴리오', '사진', '쇼릴'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('media-gallery', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 250 : 290 }, { sectionRole: 'features' }),
      ];
    },
  },
  {
    id: 'sec-ai-image-gen-studio',
    category: 'ai-dev',
    koName: '생성형 AI 이미지 4분할 + 파라미터 툴',
    description: '프롬프트 입력, AI 생성 4분할 갤러리, 모델 파라미터 조절 스튜디오',
    tags: ['AI이미지', '생성형', '파라미터', '미디어'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('ai-prompt-composer', { x: s.x, y: 0, width: s.w, height: 120 }, { sectionRole: 'ai-dev' }),
          makeSectionNode('ai-media-gen-grid', { x: s.x, y: 136, width: s.w, height: 250 }, { sectionRole: 'ai-dev' }),
        ];
      }
      const leftW = Math.round(c.cw * 1.32);
      const rightW = c.cw * 2 - leftW;
      return [
        makeSectionNode('ai-media-gen-grid', { x: c.x1, y: 0, width: leftW, height: 310 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('ai-model-params', { x: c.x1 + leftW + 20, y: 0, width: rightW, height: 310 }, { sectionRole: 'ai-dev' }),
        makeSectionNode('ai-prompt-composer', { x: s.x, y: 326, width: s.w, height: 120 }, { sectionRole: 'ai-dev' }),
      ];
    },
  },
];
