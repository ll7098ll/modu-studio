import type { SectionRecipe } from '../sectionRecipes';
import { contentSpan, makeSectionNode, twoCol } from './recipeHelpers';

/**
 * 20 Expansion Section Recipes: Commerce & Special Domains (+9), Workplace/HR/Docs (+6), Pricing (+2), Social/Gaming (+3).
 */
export const EXPANSION_DOMAIN_APP_RECIPES: SectionRecipe[] = [
  // ==================== COMMERCE & SPECIAL DOMAINS (+9) ====================
  {
    id: 'sec-commerce-pdp-variants',
    category: 'commerce',
    koName: '상품 옵션 선택 + 무료배송 게이지 + 장바구니',
    description: '컬러/사이즈 선택기, 무료배송 달성 바, 주문 요약이 결합된 고전환 상세 블록',
    tags: ['옵션선택', '무료배송', '상세페이지', '장바구니'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('commerce-variant-picker', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'commerce' }),
          makeSectionNode('commerce-free-shipping-bar', { x: c.x1, y: 238, width: c.cw, height: 84 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('commerce-variant-picker', { x: c.x1, y: 0, width: c.cw, height: 236 }, { sectionRole: 'commerce' }),
        makeSectionNode('commerce-free-shipping-bar', { x: c.x2, y: 0, width: c.cw, height: 88 }, { sectionRole: 'commerce' }),
        makeSectionNode('commerce-cart-summary', { x: c.x2, y: 102, width: c.cw, height: 190 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-commerce-spec-compare',
    category: 'commerce',
    koName: '상품 스펙 비교 + 최근 본 상품 레일',
    description: '3모델 핵심 스펙 비교표와 가격 인하 찜 레일을 함께 구성',
    tags: ['스펙비교', '최근본상품', '찜', '쇼핑'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('commerce-spec-compare', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 320 : 264 }, { sectionRole: 'commerce' }),
        makeSectionNode('commerce-wishlist-bar', { x: s.x, y: s.isMobile ? 336 : 280, width: s.w, height: 172 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-commerce-seat-ticket',
    category: 'commerce',
    koName: '공연 · 영화 좌석 선택 맵 + 예매 요약',
    description: '실시간 잔여석 좌석 맵과 선택 좌석 결제 요약을 나란히 배치',
    tags: ['좌석선택', '티켓', '공연', '영화', '예매'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('commerce-seat-map', { x: c.x1, y: 0, width: c.cw, height: 260 }, { sectionRole: 'commerce' }),
          makeSectionNode('commerce-cart-summary', { x: c.x1, y: 276, width: c.cw, height: 200 }, { sectionRole: 'commerce' }),
        ];
      }
      const leftW = Math.round(c.cw * 1.25);
      const rightW = c.cw * 2 - leftW;
      return [
        makeSectionNode('commerce-seat-map', { x: c.x1, y: 0, width: leftW, height: 300 }, { sectionRole: 'commerce' }),
        makeSectionNode('commerce-cart-summary', { x: c.x1 + leftW + 20, y: 0, width: rightW, height: 300 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-local-waiting-hours',
    category: 'commerce',
    koName: '매장 웨이팅 번호표 + 영업시간 · 오시는 길',
    description: '실시간 대기번호 티켓과 매장 위치·영업시간·주차 정보를 묶은 로컬 섹션',
    tags: ['웨이팅', '줄서기', '영업시간', '오시는길', '맛집'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('commerce-waiting-ticket', { x: c.x1, y: 0, width: c.cw, height: 236 }, { sectionRole: 'commerce' }),
          makeSectionNode('commerce-store-hours-map', { x: c.x1, y: 252, width: c.cw, height: 220 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('commerce-waiting-ticket', { x: c.x1, y: 0, width: c.cw, height: 236 }, { sectionRole: 'commerce' }),
        makeSectionNode('commerce-store-hours-map', { x: c.x2, y: 0, width: c.cw, height: 236 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-pet-care-hub',
    category: 'commerce',
    koName: '반려동물 프로필 수첩 + 펫 미용·호텔 예약',
    description: '예방접종 D-Day 수첩과 펫 미용/호텔 패키지를 나란히 배치',
    tags: ['반려동물', '강아지', '펫미용', '펫호텔', '동물병원'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('pet-profile-card', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'commerce' }),
          makeSectionNode('pet-care-booking', { x: c.x1, y: 240, width: c.cw, height: 224 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('pet-profile-card', { x: c.x1, y: 0, width: c.cw, height: 232 }, { sectionRole: 'commerce' }),
        makeSectionNode('pet-care-booking', { x: c.x2, y: 0, width: c.cw, height: 232 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-legal-consult-hub',
    category: 'commerce',
    koName: '변호사 · 세무사 상담 + 사건 진행 트래커',
    description: '전문가 프로필 상담 예약과 의뢰 사건 4단계 진행 현황 조합',
    tags: ['법률', '변호사', '세무사', '사건조회', '상담'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('legal-lawyer-card', { x: c.x1, y: 0, width: c.cw, height: 214 }, { sectionRole: 'commerce' }),
          makeSectionNode('legal-case-progress', { x: c.x1, y: 230, width: c.cw, height: 214 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('legal-lawyer-card', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'commerce' }),
        makeSectionNode('legal-case-progress', { x: c.x2, y: 0, width: c.cw, height: 224 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-wedding-rsvp-map',
    category: 'commerce',
    koName: '참석 RSVP · 축의금 계좌 + 예식장 지도',
    description: '청첩장 하객 참석 회신·계좌 복사 카드와 예식장 위치 지도 조합',
    tags: ['청첩장', 'RSVP', '축의금', '예식장', '지도'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('wedding-rsvp-account', { x: c.x1, y: 0, width: c.cw, height: 256 }, { sectionRole: 'commerce' }),
          makeSectionNode('media-map-explorer', { x: c.x1, y: 272, width: c.cw, height: 220 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('wedding-rsvp-account', { x: c.x1, y: 0, width: c.cw, height: 264 }, { sectionRole: 'commerce' }),
        makeSectionNode('media-map-explorer', { x: c.x2, y: 0, width: c.cw, height: 264 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-ngo-donation-grid',
    category: 'commerce',
    koName: '기부 · 펀딩 달성률 + 후원자 리더보드',
    description: '모금 캠페인 달성률 게이지와 참여 후원자 랭킹 조합',
    tags: ['기부', '후원', 'NGO', '펀딩', '리더보드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('ngo-donation-campaign', { x: c.x1, y: 0, width: c.cw, height: 244 }, { sectionRole: 'commerce' }),
          makeSectionNode('data-leaderboard', { x: c.x1, y: 260, width: c.cw, height: 220 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('ngo-donation-campaign', { x: c.x1, y: 0, width: c.cw, height: 256 }, { sectionRole: 'commerce' }),
        makeSectionNode('data-leaderboard', { x: c.x2, y: 0, width: c.cw, height: 256 }, { sectionRole: 'commerce' }),
      ];
    },
  },
  {
    id: 'sec-travel-flight-itinerary',
    category: 'commerce',
    koName: '항공권 티켓 + 여행 일정 타임라인',
    description: '항공편 탑승권 카드와 일자별 여행 플래너 타임라인을 나란히 구성',
    tags: ['항공권', '여행일정', '타임라인', '예약'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('travel-flight-card', { x: c.x1, y: 0, width: c.cw, height: 170 }, { sectionRole: 'commerce' }),
          makeSectionNode('travel-itinerary-timeline', { x: c.x1, y: 186, width: c.cw, height: 280 }, { sectionRole: 'commerce' }),
        ];
      }
      return [
        makeSectionNode('travel-flight-card', { x: c.x1, y: 0, width: c.cw, height: 260 }, { sectionRole: 'commerce' }),
        makeSectionNode('travel-itinerary-timeline', { x: c.x2, y: 0, width: c.cw, height: 260 }, { sectionRole: 'commerce' }),
      ];
    },
  },

  // ==================== WORKPLACE, HR & DOCS (+6) ====================
  {
    id: 'sec-hr-attendance-leave',
    category: 'data',
    koName: '출퇴근 · 휴가 신청 · 전자결재 3종 세트',
    description: '사내 HR 인트라넷 핵심 3대 위젯(근태 + 연차 신청 + 결재 라인)',
    tags: ['HR', '출퇴근', '연차', '전자결재', '인트라넷'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('hr-attendance-widget', { x: c.x1, y: 0, width: c.cw, height: 196 }, { sectionRole: 'data' }),
          makeSectionNode('saas-leave-request', { x: c.x1, y: 212, width: c.cw, height: 244 }, { sectionRole: 'data' }),
          makeSectionNode('saas-approval-flow', { x: c.x1, y: 472, width: c.cw, height: 214 }, { sectionRole: 'data' }),
        ];
      }
      return [
        makeSectionNode('hr-attendance-widget', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'data' }),
        makeSectionNode('saas-leave-request', { x: c.x2, y: 0, width: c.cw, height: 224 }, { sectionRole: 'data' }),
        makeSectionNode('saas-approval-flow', { x: c.x1, y: 242, width: c.cw * 2 + 20, height: 204 }, { sectionRole: 'data' }),
      ];
    },
  },
  {
    id: 'sec-hr-org-candidates',
    category: 'data',
    koName: '조직도 트리 + 채용 후보자 카드',
    description: '팀 조직 구조도와 채용 진행 지원자 평가 카드를 함께 배치',
    tags: ['조직도', '채용', 'ATS', 'HR'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('data-org-tree', { x: c.x1, y: 0, width: c.cw, height: 230 }, { sectionRole: 'data' }),
          makeSectionNode('hr-candidate-card', { x: c.x1, y: 246, width: c.cw, height: 220 }, { sectionRole: 'data' }),
        ];
      }
      return [
        makeSectionNode('data-org-tree', { x: c.x1, y: 0, width: c.cw, height: 248 }, { sectionRole: 'data' }),
        makeSectionNode('hr-candidate-card', { x: c.x2, y: 0, width: c.cw, height: 248 }, { sectionRole: 'data' }),
      ];
    },
  },
  {
    id: 'sec-work-okr-meetings',
    category: 'data',
    koName: 'OKR 목표 트래커 + 회의록 액션 아이템',
    description: '분기 핵심목표(OKR) 진행률과 주간 싱크 회의록 체크리스트 조합',
    tags: ['OKR', '회의록', '협업', '목표'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('saas-okr-tracker', { x: c.x1, y: 0, width: c.cw, height: 260 }, { sectionRole: 'data' }),
          makeSectionNode('saas-meeting-notes', { x: c.x1, y: 276, width: c.cw, height: 256 }, { sectionRole: 'data' }),
        ];
      }
      return [
        makeSectionNode('saas-okr-tracker', { x: c.x1, y: 0, width: c.cw, height: 268 }, { sectionRole: 'data' }),
        makeSectionNode('saas-meeting-notes', { x: c.x2, y: 0, width: c.cw, height: 268 }, { sectionRole: 'data' }),
      ];
    },
  },
  {
    id: 'sec-docs-editor-wiki',
    category: 'data',
    koName: '노션형 리치 에디터 + 위키 콜아웃',
    description: '문서 편집기와 접이식 위키 안내 콜아웃이 이어지는 지식 베이스 본문',
    tags: ['위키', '노션', '문서', '에디터'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('saas-doc-callout-wiki', { x: s.x, y: 0, width: s.w, height: 196 }, { sectionRole: 'data' }),
        makeSectionNode('saas-rich-editor', { x: s.x, y: 212, width: s.w, height: 280 }, { sectionRole: 'data' }),
      ];
    },
  },
  {
    id: 'sec-cloud-files-activity',
    category: 'data',
    koName: '클라우드 파일 드라이브 + 실시간 활동 피드',
    description: '팀 공유 파일 그리드와 우측 실시간 변경 이력 스트림 조합',
    tags: ['파일', '드라이브', '활동피드', '클라우드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('saas-file-manager', { x: c.x1, y: 0, width: c.cw, height: 280 }, { sectionRole: 'data' }),
          makeSectionNode('saas-live-activity', { x: c.x1, y: 296, width: c.cw, height: 240 }, { sectionRole: 'data' }),
        ];
      }
      const leftW = Math.round(c.cw * 1.28);
      const rightW = c.cw * 2 - leftW;
      return [
        makeSectionNode('saas-file-manager', { x: c.x1, y: 0, width: leftW, height: 284 }, { sectionRole: 'data' }),
        makeSectionNode('saas-live-activity', { x: c.x1 + leftW + 20, y: 0, width: rightW, height: 284 }, { sectionRole: 'data' }),
      ];
    },
  },
  {
    id: 'sec-billing-invoice-quota',
    category: 'data',
    koName: '세금계산서 인보이스 + 리소스 쿼터',
    description: 'B2B 청구서 프리뷰와 월간 API/스토리지 사용량 한도 카드 조합',
    tags: ['인보이스', '세금계산서', '사용량', '결제'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('saas-invoice-preview', { x: c.x1, y: 0, width: c.cw, height: 290 }, { sectionRole: 'data' }),
          makeSectionNode('saas-usage-quota', { x: c.x1, y: 306, width: c.cw, height: 210 }, { sectionRole: 'data' }),
        ];
      }
      return [
        makeSectionNode('saas-invoice-preview', { x: c.x1, y: 0, width: c.cw, height: 296 }, { sectionRole: 'data' }),
        makeSectionNode('saas-usage-quota', { x: c.x2, y: 0, width: c.cw, height: 296 }, { sectionRole: 'data' }),
      ];
    },
  },

  // ==================== PRICING (+2) ====================
  {
    id: 'sec-pricing-calc-combo',
    category: 'pricing',
    koName: '실시간 요금 계산기 + 신뢰 보장 바',
    description: '슬라이더 기반 맞춤 견적 계산기와 환불·보안 보장 4대 배지 세트',
    tags: ['요금계산기', '견적', '신뢰', '가격'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mkt-pricing-calculator', { x: s.x, y: 0, width: s.w, height: 284 }, { sectionRole: 'pricing' }),
        makeSectionNode('mkt-trust-guarantees', { x: s.x, y: 300, width: s.w, height: s.isMobile ? 148 : 108 }, { sectionRole: 'pricing' }),
      ];
    },
  },
  {
    id: 'sec-referral-promo',
    category: 'pricing',
    koName: '친구 초대 리워드 + 프로모션 특가 카드',
    description: '바이럴 초대 코드와 한정 시즌 할인 카드를 나란히 구성',
    tags: ['친구초대', '프로모션', '리워드', '쿠폰'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('mkt-referral-card', { x: c.x1, y: 0, width: c.cw, height: 214 }, { sectionRole: 'pricing' }),
          makeSectionNode('mkt-announcement-modal', { x: c.x1, y: 230, width: c.cw, height: 224 }, { sectionRole: 'pricing' }),
        ];
      }
      return [
        makeSectionNode('mkt-referral-card', { x: c.x1, y: 0, width: c.cw, height: 224 }, { sectionRole: 'pricing' }),
        makeSectionNode('mkt-announcement-modal', { x: c.x2, y: 0, width: c.cw, height: 224 }, { sectionRole: 'pricing' }),
      ];
    },
  },

  // ==================== SOCIAL, UPDATES & GAMING (+3) ====================
  {
    id: 'sec-changelog-updates',
    category: 'social',
    koName: '제품 Changelog 피드 + 유저 피드백 댓글',
    description: '릴리즈 업데이트 타임라인과 커뮤니티 댓글 스레드 조합',
    tags: ['changelog', '업데이트', '릴리즈', '피드백'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('saas-changelog-feed', { x: c.x1, y: 0, width: c.cw, height: 274 }, { sectionRole: 'social' }),
          makeSectionNode('media-comment-thread', { x: c.x1, y: 290, width: c.cw, height: 220 }, { sectionRole: 'social' }),
        ];
      }
      return [
        makeSectionNode('saas-changelog-feed', { x: c.x1, y: 0, width: c.cw, height: 280 }, { sectionRole: 'social' }),
        makeSectionNode('media-comment-thread', { x: c.x2, y: 0, width: c.cw, height: 280 }, { sectionRole: 'social' }),
      ];
    },
  },
  {
    id: 'sec-gaming-bracket-stream',
    category: 'social',
    koName: 'e스포츠 토너먼트 대진표 + LIVE 스트리밍',
    description: '플레이오프 대진 브래킷과 실시간 후원 채팅 라이브 방송 뷰',
    tags: ['이스포츠', '토너먼트', '대진표', '스트리밍', '게임'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('gaming-stream-overlay', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 250 : 296 }, { sectionRole: 'social' }),
        makeSectionNode('gaming-tournament-bracket', { x: s.x, y: s.isMobile ? 266 : 312, width: s.w, height: 260 }, { sectionRole: 'social' }),
      ];
    },
  },
  {
    id: 'sec-cs-ticket-support',
    category: 'social',
    koName: 'CS 티켓 SLA 처리 카드 + 실시간 알림 센터',
    description: '긴급 고객 티켓 상세 응답과 팀 알림 패널 조합',
    tags: ['CS', '티켓', '헬프데스크', '알림'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('saas-support-ticket', { x: c.x1, y: 0, width: c.cw, height: 256 }, { sectionRole: 'social' }),
          makeSectionNode('saas-notification-center', { x: c.x1, y: 272, width: c.cw, height: 230 }, { sectionRole: 'social' }),
        ];
      }
      return [
        makeSectionNode('saas-support-ticket', { x: c.x1, y: 0, width: c.cw, height: 264 }, { sectionRole: 'social' }),
        makeSectionNode('saas-notification-center', { x: c.x2, y: 0, width: c.cw, height: 264 }, { sectionRole: 'social' }),
      ];
    },
  },
];
