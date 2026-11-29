import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

/** Number of `;`-separated entries in a list prop such as "제목|설명;제목|설명". */
const rowsOf = (node: SandboxNode, key: string) =>
  txt(node, key, '')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean).length;

const SECTION_MIN = { width: 280, height: 180 };

/**
 * Introduction-page sections (bundle B): one-piece sections that small shops, services,
 * events and portfolios keep needing but had to be assembled from several loose blocks.
 *
 * Each one is a single block so stacking and reordering stay simple; its optional pieces are
 * switched on and off through `src/registry/parts.ts`. All twelve are held to the full block
 * contract in `src/__tests__/catalogContract.test.tsx`.
 */
export const LANDING_SECTION_ITEMS: CatalogItem[] = [
  {
    type: 'mkt-faq',
    name: 'FAQ Section',
    koName: '질문과 답 섹션 (FAQ)',
    category: 'marketing',
    description: '제목, 질문과 답 목록, 문의 안내 줄을 한 덩어리로 묶은 자주 묻는 질문 영역',
    tags: ['faq', 'question', 'answer', 'help', 'accordion', '질문', '답변', '문의', '도움말'],
    defaultSize: { width: 1120, height: 380 },
    minSize: SECTION_MIN,
    variants: [
      { id: 'accordion', label: '첫 질문만 펼침' },
      { id: 'open', label: '모두 펼침' },
      { id: 'two-col', label: '두 줄로 나란히' },
    ],
    defaultVariant: 'accordion',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '자주 묻는 질문',
      subcopy: '문의하기 전에 먼저 확인해 보세요.',
      items:
        '예약 없이 가도 되나요?|네, 자리가 있으면 바로 이용할 수 있어요. 주말에는 예약을 권해요.;주차할 수 있나요?|가게 앞에 4대를 댈 수 있고, 2시간까지 무료예요.;단체로 이용할 수 있나요?|8명까지 앉는 큰 자리가 있어요. 하루 전까지 알려 주세요.;포장도 되나요?|모든 메뉴를 포장할 수 있고, 전화로 미리 주문하면 기다리지 않아요.',
      contactText: '찾는 답이 없나요?',
      contactCta: '문의하기',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'subcopy', label: '설명 글', type: 'text' },
      { key: 'items', label: '질문|답 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'contactText', label: '문의 안내 글', type: 'text' },
      { key: 'contactCta', label: '문의 버튼 글자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `자주 묻는 질문 섹션 "${txt(n, 'heading', '')}" — 질문 ${rowsOf(n, 'items')}개 (${n.variant}, 아코디언 접근성: button + aria-expanded)`
        : `FAQ section "${txt(n, 'heading', '')}" — ${rowsOf(n, 'items')} questions (${n.variant}, accordion with button + aria-expanded)`,
  },
  {
    type: 'mkt-contact-form',
    name: 'Contact Section',
    koName: '문의 양식 섹션 (Contact)',
    category: 'marketing',
    description: '연락처 정보와 이름 · 연락처 · 내용 입력칸, 보내기 버튼을 묶은 문의 영역',
    tags: ['contact', 'form', 'inquiry', 'message', 'email', '문의', '상담', '연락처', '양식'],
    defaultSize: { width: 1120, height: 420 },
    minSize: { width: 280, height: 240 },
    variants: [
      { id: 'split', label: '연락처와 양식 나란히' },
      { id: 'simple', label: '양식만' },
      { id: 'card', label: '색 바탕 카드' },
    ],
    defaultVariant: 'split',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '문의하기',
      subcopy: '궁금한 점을 남겨 주시면 하루 안에 답해 드려요.',
      fields: '이름,연락처,문의 내용',
      cta: '문의 보내기',
      phone: '02-123-4567',
      email: 'hello@example.com',
      hours: '평일 10:00 – 18:00',
      consent: '개인정보 수집 · 이용에 동의합니다.',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'subcopy', label: '설명 글', type: 'text' },
      { key: 'fields', label: '입력칸 이름 (쉼표로 구분, 마지막은 긴 글)', type: 'text' },
      { key: 'cta', label: '보내기 버튼 글자', type: 'text' },
      { key: 'phone', label: '전화번호', type: 'text' },
      { key: 'email', label: '이메일', type: 'text' },
      { key: 'hours', label: '운영 시간', type: 'text' },
      { key: 'consent', label: '동의 문구', type: 'text' },
    ],
    composability: {
      providesTags: ['ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
      recommendedAddons: ['overlay-toast', 'overlay-success-receipt'],
    },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `문의 양식 섹션 "${txt(n, 'heading', '')}" — 입력칸: ${txt(n, 'fields', '')} (${n.variant}, 전송 후 성공/오류 상태 필요)`
        : `Contact form section "${txt(n, 'heading', '')}" — fields: ${txt(n, 'fields', '')} (${n.variant}, needs success/error states)`,
  },
  {
    type: 'mkt-how-it-works',
    name: 'How It Works Steps',
    koName: '이용 방법 단계 섹션 (How it works)',
    category: 'marketing',
    description: '어떻게 이용하는지를 번호가 붙은 서너 단계로 나눠 보여주는 영역',
    tags: ['steps', 'process', 'how', 'guide', 'onboarding', '이용방법', '단계', '순서', '절차'],
    defaultSize: { width: 1120, height: 300 },
    minSize: SECTION_MIN,
    variants: [
      { id: 'numbered', label: '번호 동그라미' },
      { id: 'cards', label: '카드' },
      { id: 'timeline', label: '세로 순서' },
    ],
    defaultVariant: 'numbered',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '이렇게 이용해요',
      subcopy: '세 단계면 충분해요.',
      items:
        '예약하기|원하는 날짜와 시간을 골라요.;방문하기|예약한 시간에 맞춰 오세요.;즐기기|준비된 자리에서 편하게 즐겨요.',
      cta: '지금 예약하기',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'subcopy', label: '설명 글', type: 'text' },
      { key: 'items', label: '단계 이름|설명 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'cta', label: '아래 버튼 글자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `이용 방법 ${rowsOf(n, 'items')}단계 섹션 "${txt(n, 'heading', '')}" (${n.variant}, 순서 있는 목록 ol)`
        : `How-it-works section with ${rowsOf(n, 'items')} steps "${txt(n, 'heading', '')}" (${n.variant}, ordered list)`,
  },
  {
    type: 'mkt-feature-zigzag',
    name: 'Alternating Feature Rows',
    koName: '좌우 번갈아 소개 섹션 (Zigzag)',
    category: 'marketing',
    description: '그림과 글을 한 줄씩 좌우로 번갈아 놓아 장점을 차근차근 소개하는 영역',
    tags: [
      'zigzag',
      'alternating',
      'feature',
      'image',
      'story',
      '번갈아',
      '소개',
      '장점',
      '이야기',
    ],
    defaultSize: { width: 1120, height: 520 },
    minSize: { width: 280, height: 240 },
    variants: [
      { id: 'zigzag', label: '좌우 번갈아' },
      { id: 'image-left', label: '그림 모두 왼쪽' },
      { id: 'image-right', label: '그림 모두 오른쪽' },
    ],
    defaultVariant: 'zigzag',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '이런 점이 달라요',
      items:
        '재료|매일 아침 들여오는 신선한 재료|가까운 농장에서 그날 수확한 재료만 골라 써요.;공간|오래 머물고 싶은 편안한 자리|넓은 좌석과 따뜻한 조명으로 꾸몄어요.',
      linkLabel: '자세히 보기',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'items', label: '작은 머리말|제목|설명 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'linkLabel', label: '더 보기 글자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `그림+글 ${rowsOf(n, 'items')}줄 소개 섹션 (${n.variant}, 모바일에서는 그림 위 · 글 아래로 쌓임)`
        : `Image + text feature rows x${rowsOf(n, 'items')} (${n.variant}, stacks image-over-text on mobile)`,
  },
  {
    type: 'mkt-feature-icons',
    name: 'Icon Feature Columns',
    koName: '아이콘 장점 줄 섹션 (Icon Features)',
    category: 'marketing',
    description: '아이콘, 짧은 제목, 한 줄 설명으로 장점 서너 가지를 나란히 보여주는 영역',
    tags: ['features', 'icons', 'benefits', 'columns', 'usp', '장점', '아이콘', '특징', '혜택'],
    defaultSize: { width: 1120, height: 260 },
    minSize: SECTION_MIN,
    variants: [
      { id: 'plain', label: '아이콘과 글' },
      { id: 'cards', label: '카드' },
      { id: 'centered', label: '가운데 정렬' },
    ],
    defaultVariant: 'plain',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '이래서 좋아요',
      items:
        '빠른 준비|주문하고 5분 안에 나와요.;정직한 재료|원산지를 모두 알려 드려요.;편한 예약|전화 없이 바로 예약해요.;넓은 주차|가게 앞에 12대를 댈 수 있어요.',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'items', label: '장점 이름|설명 (세미콜론으로 구분)', type: 'textarea' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `아이콘 장점 ${rowsOf(n, 'items')}칸 섹션 "${txt(n, 'heading', '')}" (${n.variant})`
        : `Icon feature columns x${rowsOf(n, 'items')} "${txt(n, 'heading', '')}" (${n.variant})`,
  },
  {
    type: 'mkt-quote-single',
    name: 'Single Testimonial Quote',
    koName: '한 줄 큰 후기 섹션 (Quote)',
    category: 'marketing',
    description: '가장 힘 있는 후기 한 줄을 크게 쓰고 별점과 말한 사람을 함께 보여주는 영역',
    tags: ['quote', 'testimonial', 'review', 'rating', 'voice', '후기', '추천사', '리뷰', '별점'],
    defaultSize: { width: 1120, height: 260 },
    minSize: { width: 280, height: 160 },
    variants: [
      { id: 'centered', label: '가운데 크게' },
      { id: 'side-bar', label: '왼쪽 굵은 선' },
      { id: 'accent', label: '색 바탕' },
    ],
    defaultVariant: 'centered',
    primaryTextProp: 'quote',
    defaultProps: {
      quote: '처음 왔다가 단골이 됐어요. 음식도 분위기도 다시 오고 싶게 만들어요.',
      author: '김하늘',
      role: '동네 주민 · 3년째 단골',
      rating: 5,
    },
    inspectorFields: [
      { key: 'quote', label: '후기 글', type: 'textarea' },
      { key: 'author', label: '말한 사람', type: 'text' },
      { key: 'role', label: '소개 한 줄', type: 'text' },
      { key: 'rating', label: '별점 (1~5)', type: 'number', min: 1, max: 5 },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `대표 후기 한 줄 섹션 — ${txt(n, 'author', '')} (${n.variant}, blockquote + figcaption)`
        : `Single testimonial quote — ${txt(n, 'author', '')} (${n.variant}, blockquote + figcaption)`,
  },
  {
    type: 'mkt-hero-video',
    name: 'Video Hero',
    koName: '영상 첫인상 섹션 (Video Hero)',
    category: 'marketing',
    description: '큰 제목과 버튼 옆이나 아래에 소개 영상을 재생 버튼과 함께 보여주는 첫 화면',
    tags: ['hero', 'video', 'play', 'intro', 'movie', '영상', '동영상', '첫인상', '소개'],
    defaultSize: { width: 1120, height: 520 },
    minSize: { width: 280, height: 260 },
    variants: [
      { id: 'below', label: '글 아래 영상' },
      { id: 'split', label: '글과 영상 나란히' },
      { id: 'overlay', label: '영상 위에 글' },
    ],
    defaultVariant: 'below',
    primaryTextProp: 'headline',
    defaultProps: {
      eyebrow: '1분 소개 영상',
      headline: '영상으로 먼저 만나 보세요',
      subcopy: '어떤 곳인지 1분이면 알 수 있어요.',
      primaryCta: '시작하기',
      secondaryCta: '더 알아보기',
      duration: '1:04',
    },
    inspectorFields: [
      { key: 'eyebrow', label: '작은 머리말', type: 'text' },
      { key: 'headline', label: '큰 제목', type: 'text' },
      { key: 'subcopy', label: '설명 글', type: 'text' },
      { key: 'primaryCta', label: '주요 버튼 글자', type: 'text' },
      { key: 'secondaryCta', label: '보조 버튼 글자', type: 'text' },
      { key: 'duration', label: '영상 길이', type: 'text' },
    ],
    composability: {
      providesTags: ['ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-lightbox', 'overlay-modal'],
    },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `영상 첫인상(히어로) 섹션 "${txt(n, 'headline', '')}" (${n.variant}, 영상은 자동 재생하지 않고 재생 버튼으로 시작)`
        : `Video hero section "${txt(n, 'headline', '')}" (${n.variant}, video starts on play button, no autoplay)`,
  },
  {
    type: 'mkt-event-agenda',
    name: 'Event Agenda',
    koName: '행사 일정표 섹션 (Agenda)',
    category: 'marketing',
    description: '행사 날짜와 장소, 시간별 순서와 진행자를 표처럼 정리해 보여주는 영역',
    tags: ['agenda', 'schedule', 'event', 'timetable', 'program', '일정', '시간표', '행사', '순서'],
    defaultSize: { width: 1120, height: 380 },
    minSize: SECTION_MIN,
    variants: [
      { id: 'list', label: '시간표' },
      { id: 'timeline', label: '시간 순서 선' },
      { id: 'cards', label: '카드' },
    ],
    defaultVariant: 'list',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '행사 일정',
      meta: '5월 24일 토요일 · 성수동 스튜디오',
      items:
        '14:00|문 열기와 인사|박서연;14:30|이야기 하나: 작게 시작하기|이민수;15:30|쉬는 시간|다과 준비;16:00|함께 만들어 보기|정유진',
      cta: '참가 신청하기',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'meta', label: '날짜 · 장소', type: 'text' },
      { key: 'items', label: '시간|순서 이름|진행자 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'cta', label: '신청 버튼 글자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `행사 일정표 섹션 "${txt(n, 'heading', '')}" — ${txt(n, 'meta', '')}, 순서 ${rowsOf(n, 'items')}개 (${n.variant})`
        : `Event agenda "${txt(n, 'heading', '')}" — ${rowsOf(n, 'items')} sessions (${n.variant})`,
  },
  {
    type: 'mkt-case-study',
    name: 'Case Study Cards',
    koName: '작업 사례 카드 섹션 (Case Study)',
    category: 'marketing',
    description: '해 온 작업을 그림, 분류, 제목, 성과 숫자가 든 카드로 보여주는 영역',
    tags: ['case', 'portfolio', 'work', 'project', 'result', '사례', '포트폴리오', '작업', '성과'],
    defaultSize: { width: 1120, height: 360 },
    minSize: SECTION_MIN,
    variants: [
      { id: 'grid', label: '같은 크기 카드' },
      { id: 'featured', label: '큰 것 하나와 작은 것' },
      { id: 'list', label: '가로 줄 목록' },
    ],
    defaultVariant: 'grid',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '작업 사례',
      items:
        '브랜딩|동네 빵집의 새 얼굴 만들기|매출 32% 증가;웹사이트|예약이 쉬운 미용실 홈페이지|예약 2배;패키지|선물하기 좋은 차 상자|재구매 41%',
      linkLabel: '사례 보기',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'items', label: '분류|제목|성과 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'linkLabel', label: '더 보기 글자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `작업 사례 카드 ${rowsOf(n, 'items')}개 섹션 "${txt(n, 'heading', '')}" (${n.variant}, 카드 전체가 상세로 이동)`
        : `Case study cards x${rowsOf(n, 'items')} "${txt(n, 'heading', '')}" (${n.variant}, whole card links to detail)`,
  },
  {
    type: 'mkt-job-list',
    name: 'Job Openings List',
    koName: '채용 공고 목록 섹션 (Careers)',
    category: 'marketing',
    description: '지금 뽑는 자리의 이름, 부서, 근무지를 줄지어 보여주고 지원으로 이끄는 영역',
    tags: ['jobs', 'careers', 'hiring', 'openings', 'recruit', '채용', '공고', '구인', '지원'],
    defaultSize: { width: 1120, height: 320 },
    minSize: SECTION_MIN,
    variants: [
      { id: 'rows', label: '줄 목록' },
      { id: 'cards', label: '카드' },
      { id: 'compact', label: '간단히' },
    ],
    defaultVariant: 'rows',
    primaryTextProp: 'heading',
    defaultProps: {
      heading: '함께할 분을 찾아요',
      subcopy: '지금 열려 있는 자리예요.',
      items:
        '매장 매니저|운영팀|서울 성수 · 정규직;바리스타|매장팀|서울 성수 · 시간제;콘텐츠 마케터|브랜드팀|재택 가능 · 정규직',
      cta: '지원하기',
    },
    inspectorFields: [
      { key: 'heading', label: '제목', type: 'text' },
      { key: 'subcopy', label: '설명 글', type: 'text' },
      { key: 'items', label: '자리 이름|부서|근무지 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'cta', label: '지원 버튼 글자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `채용 공고 ${rowsOf(n, 'items')}건 목록 섹션 "${txt(n, 'heading', '')}" (${n.variant})`
        : `Job openings list x${rowsOf(n, 'items')} "${txt(n, 'heading', '')}" (${n.variant})`,
  },
  {
    type: 'media-sns-grid',
    name: 'Social Photo Grid',
    koName: 'SNS 사진 모음 섹션 (Social Feed)',
    category: 'media',
    description: '계정 이름과 팔로우 버튼 아래에 최근 올린 사진을 격자로 모아 보여주는 영역',
    tags: ['sns', 'social', 'feed', 'photos', 'instagram', 'gallery', '사진', '피드', '소식'],
    defaultSize: { width: 1120, height: 440 },
    minSize: SECTION_MIN,
    variants: [
      { id: 'grid', label: '두 줄 격자' },
      { id: 'row', label: '한 줄' },
      { id: 'mosaic', label: '큰 사진 하나와 작은 것' },
    ],
    defaultVariant: 'grid',
    primaryTextProp: 'handle',
    defaultProps: {
      handle: '@modu.cafe',
      caption: '매일의 소식을 사진으로 전해요.',
      follow: '팔로우',
      photoCount: 8,
      likes: '128',
    },
    inspectorFields: [
      { key: 'handle', label: '계정 이름', type: 'text' },
      { key: 'caption', label: '한 줄 소개', type: 'text' },
      { key: 'follow', label: '팔로우 버튼 글자', type: 'text' },
      { key: 'photoCount', label: '사진 수', type: 'number', min: 3, max: 8 },
      { key: 'likes', label: '좋아요 수', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `SNS 사진 ${String(n.props.photoCount ?? 8)}장 모음 섹션 ${txt(n, 'handle', '')} (${n.variant}, 사진마다 원본 게시물로 연결)`
        : `Social photo grid x${String(n.props.photoCount ?? 8)} ${txt(n, 'handle', '')} (${n.variant}, each photo links to its post)`,
  },
  {
    type: 'overlay-lightbox',
    name: 'Image Lightbox',
    koName: '사진 크게 보기 (Lightbox)',
    category: 'overlays',
    description: '사진을 누르면 어두운 바탕 위에 크게 띄우고 좌우로 넘겨 보는 창',
    tags: ['lightbox', 'image', 'viewer', 'zoom', 'gallery', 'modal', '크게보기', '확대', '사진'],
    defaultSize: { width: 760, height: 460 },
    minSize: { width: 280, height: 200 },
    variants: [
      { id: 'caption', label: '설명 글 포함' },
      { id: 'simple', label: '사진만' },
      { id: 'thumbs', label: '작은 사진 줄 포함' },
    ],
    defaultVariant: 'caption',
    primaryTextProp: 'caption',
    defaultProps: { caption: '봄에만 만나는 딸기 타르트', counter: '2 / 8' },
    inspectorFields: [
      { key: 'caption', label: '사진 설명', type: 'text' },
      { key: 'counter', label: '몇 번째인지', type: 'text' },
    ],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'landing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `사진 크게 보기 창 (${n.variant}) — Esc로 닫기, 좌우 화살표 키로 넘기기, 포커스 가두기`
        : `Image lightbox (${n.variant}) — Esc closes, arrow keys navigate, focus trapped`,
  },
];

export const LANDING_SECTION_TYPES: string[] = LANDING_SECTION_ITEMS.map((item) => item.type);

/** The page sections of bundle B (everything except the lightbox overlay). */
export const LANDING_PAGE_SECTION_TYPES: string[] = LANDING_SECTION_TYPES.filter(
  (type) => type !== 'overlay-lightbox',
);
