import type { SandboxNode } from '@/types/studio';
import type { SectionRecipe } from '../sectionRecipes';
import { contentSpan, makeSectionNode } from './recipeHelpers';

/**
 * Builds a stack of phone parts, centred in a 400px column on wide pages so a phone section
 * never stretches across a desktop artboard.
 */
function phoneStack(parts: Array<{ type: string; height: number; gap?: number }>) {
  return (w: number): SandboxNode[] => {
    const s = contentSpan(w);
    const cw = s.isMobile ? s.w : Math.min(400, s.w);
    const x = Math.round((w - cw) / 2);
    let y = 0;
    return parts.map(({ type, height, gap = 12 }) => {
      const node = makeSectionNode(
        type,
        { x, y, width: cw, height },
        { sectionRole: 'mobile-app' },
      );
      y += height + gap;
      return node;
    });
  };
}

/**
 * 6 phone-screen section recipes built from the phone-app parts (bundle C).
 * Ids are referenced from the path guide (`GuideStep.recipeIds`) — keep them stable.
 */
export const MOBILE_APP_SECTION_RECIPES: SectionRecipe[] = [
  {
    id: 'sec-mob-quick-menu',
    category: 'mobile-app',
    koName: '앱 첫 화면 바로가기',
    description: '자주 쓰는 기능 여덟 개를 아이콘으로 모아 한 번에 들어가게 해요',
    tags: ['바로가기', '빠른메뉴', '아이콘', '첫화면', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: phoneStack([
      { type: 'mobile-icon-grid', height: 176, gap: 8 },
      { type: 'mobile-page-dots', height: 24 },
    ]),
  },
  {
    id: 'sec-mob-settings',
    category: 'mobile-app',
    koName: '내 정보 · 설정 화면',
    description: '프로필 머리 아래에 설정 줄을 묶어 보여주는 마이페이지',
    tags: ['마이페이지', '설정', '프로필', '내정보', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: phoneStack([
      { type: 'mobile-profile-header', height: 232, gap: 16 },
      { type: 'mobile-grouped-list', height: 244, gap: 16 },
      { type: 'mobile-list-row', height: 56 },
    ]),
  },
  {
    id: 'sec-mob-chat',
    category: 'mobile-app',
    koName: '1:1 대화 화면',
    description: '말풍선 대화 아래에 메시지 입력 줄을 붙인 상담 · 채팅 화면',
    tags: ['채팅', '대화', '상담', '메시지', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: phoneStack([
      { type: 'mobile-chat-bubble', height: 300, gap: 8 },
      { type: 'mobile-chat-input', height: 56 },
    ]),
  },
  {
    id: 'sec-mob-inbox',
    category: 'mobile-app',
    koName: '알림함 · 새로고침',
    description: '당겨서 새로고침과 밀어서 지우는 알림 목록을 함께 보여줘요',
    tags: ['알림함', '새로고침', '목록', '스와이프', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: phoneStack([
      { type: 'mobile-pull-refresh', height: 72, gap: 4 },
      { type: 'mobile-swipe-row', height: 196 },
    ]),
  },
  {
    id: 'sec-mob-search',
    category: 'mobile-app',
    koName: '검색 화면',
    description: '검색창 아래에 최근 검색어와 인기 검색어를 보여줘요',
    tags: ['검색', '추천어', '인기', '최근', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: phoneStack([
      { type: 'input-search', height: 44, gap: 16 },
      { type: 'mobile-search-suggest', height: 250 },
    ]),
  },
  {
    id: 'sec-mob-splash',
    category: 'mobile-app',
    koName: '앱 시작 화면',
    description: '앱을 켜자마자 로고와 한 줄 소개를 보여주는 첫 화면',
    tags: ['시작화면', '스플래시', '로고', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: phoneStack([{ type: 'mobile-splash', height: 640 }]),
  },
];
