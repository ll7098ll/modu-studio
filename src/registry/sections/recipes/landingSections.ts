import { LANDING_SECTION_HEIGHTS } from '../landingHeights';
import type { SectionCategoryId, SectionRecipe } from '../sectionRecipes';
import { contentSpan, makeSectionNode } from './recipeHelpers';

/**
 * One full-width block per recipe. The block lays itself out from its own width, so the
 * recipe only has to pick the height from LANDING_SECTION_HEIGHTS for the page width.
 */
function oneBlock(componentType: string, role: SectionCategoryId): SectionRecipe['buildNodes'] {
  const heights = LANDING_SECTION_HEIGHTS[componentType];
  return (w) => {
    const s = contentSpan(w);
    return [
      makeSectionNode(
        componentType,
        { x: s.x, y: 0, width: s.w, height: s.isMobile ? heights.mobile : heights.desktop },
        { sectionRole: role },
      ),
    ];
  };
}

/**
 * 11 section recipes for the introduction-page blocks (bundle B).
 * Ids are referenced from the path guide (`GuideStep.recipeIds`) — keep them stable.
 */
export const LANDING_SECTION_RECIPES: SectionRecipe[] = [
  {
    id: 'sec-video-hero',
    category: 'hero',
    koName: '영상 첫인상 소개',
    description: '큰 제목과 버튼 아래에 소개 영상을 재생 버튼과 함께 보여줘요',
    tags: ['영상', '동영상', '히어로', '첫인상', '소개'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-hero-video', 'hero'),
  },
  {
    id: 'sec-feature-icons',
    category: 'features',
    koName: '아이콘 장점 줄',
    description: '아이콘과 짧은 글로 장점 서너 가지를 나란히 보여줘요',
    tags: ['장점', '아이콘', '특징', '혜택'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-feature-icons', 'features'),
  },
  {
    id: 'sec-feature-zigzag',
    category: 'features',
    koName: '좌우 번갈아 소개',
    description: '그림과 글을 한 줄씩 번갈아 놓아 이야기를 차근차근 들려줘요',
    tags: ['번갈아', '소개', '이야기', '그림', '장점'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-feature-zigzag', 'features'),
  },
  {
    id: 'sec-how-it-works',
    category: 'features',
    koName: '이용 방법 단계',
    description: '어떻게 이용하는지 번호가 붙은 세 단계로 보여줘요',
    tags: ['이용방법', '단계', '순서', '절차'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-how-it-works', 'features'),
  },
  {
    id: 'sec-case-study',
    category: 'features',
    koName: '작업 사례 카드',
    description: '해 온 작업을 그림, 분류, 성과 숫자가 든 카드로 보여줘요',
    tags: ['사례', '포트폴리오', '작업', '성과'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-case-study', 'features'),
  },
  {
    id: 'sec-event-agenda',
    category: 'features',
    koName: '행사 일정표',
    description: '날짜와 장소, 시간별 순서와 진행자를 표처럼 정리해요',
    tags: ['일정', '시간표', '행사', '순서', '세미나'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-event-agenda', 'features'),
  },
  {
    id: 'sec-job-list',
    category: 'features',
    koName: '채용 공고 목록',
    description: '지금 뽑는 자리를 줄지어 보여주고 지원으로 이끌어요',
    tags: ['채용', '공고', '구인', '지원'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-job-list', 'features'),
  },
  {
    id: 'sec-quote-single',
    category: 'social',
    koName: '한 줄 큰 후기',
    description: '가장 힘 있는 후기 하나를 별점과 함께 크게 보여줘요',
    tags: ['후기', '추천사', '리뷰', '별점'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-quote-single', 'social'),
  },
  {
    id: 'sec-sns-grid',
    category: 'social',
    koName: 'SNS 사진 모음',
    description: '최근 올린 사진을 격자로 모아 요즘 소식을 전해요',
    tags: ['사진', '피드', '소식', 'sns'],
    preferredDevice: 'both',
    buildNodes: oneBlock('media-sns-grid', 'social'),
  },
  {
    id: 'sec-faq-section',
    category: 'social',
    koName: '자주 묻는 질문 한 덩어리',
    description: '제목, 질문과 답, 문의 안내 줄이 한 블록에 들어 있어요',
    tags: ['faq', '질문', '답변', '문의', '안내'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-faq', 'social'),
  },
  {
    id: 'sec-contact-section',
    category: 'cta-auth',
    koName: '연락처와 문의 양식',
    description: '전화 · 이메일 · 운영 시간 옆에 문의 입력칸과 보내기 버튼을 둬요',
    tags: ['문의', '상담', '연락처', '양식', '폼'],
    preferredDevice: 'both',
    buildNodes: oneBlock('mkt-contact-form', 'cta-auth'),
  },
];
