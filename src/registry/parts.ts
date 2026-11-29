import type { SandboxNode } from '@/types/studio';

/**
 * "들어 있는 것" — optional pieces inside a section that Easy mode can switch on and off.
 *
 * A section stays one block (so stacking and reordering stay simple), but the pieces a
 * beginner most often wants to drop — a second button, a small label above the title, the
 * picture — are listed here. Hidden piece ids are stored on the node as `props.hiddenParts`,
 * and the matching renderer skips them with isPartHidden().
 *
 * Coverage is deliberately explicit: a component only appears here once its renderer
 * actually honours every listed id.
 */
export interface PartDef {
  id: string;
  label: string;
}

export const PART_DEFS: Record<string, PartDef[]> = {
  'nav-top-bar': [
    { id: 'links', label: '메뉴 글자들' },
    { id: 'cta', label: '오른쪽 버튼' },
  ],
  'mkt-hero-split': [
    { id: 'eyebrow', label: '작은 머리말' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'ctaSecondary', label: '보조 버튼' },
    { id: 'visual', label: '오른쪽 그림' },
  ],
  'mkt-hero-centered': [
    { id: 'eyebrow', label: '작은 머리말' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'ctaSecondary', label: '보조 버튼' },
  ],
  'mkt-pricing': [{ id: 'billingToggle', label: '월간 · 연간 바꾸기 버튼' }],
  'mkt-testimonials': [{ id: 'heading', label: '제목' }],
  'mkt-footer': [
    { id: 'tagline', label: '한 줄 소개' },
    { id: 'links', label: '링크 묶음' },
    { id: 'copyright', label: '저작권 표시' },
  ],

  // Introduction-page sections (bundle B)
  'mkt-faq': [
    { id: 'heading', label: '제목' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'contact', label: '문의 안내 줄' },
  ],
  'mkt-contact-form': [
    { id: 'heading', label: '제목' },
    { id: 'info', label: '연락처 정보' },
    { id: 'consent', label: '동의 체크' },
  ],
  'mkt-how-it-works': [
    { id: 'heading', label: '제목' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'cta', label: '아래 버튼' },
  ],
  'mkt-feature-zigzag': [
    { id: 'heading', label: '제목' },
    { id: 'eyebrow', label: '작은 머리말' },
    { id: 'link', label: '더 보기 글자' },
  ],
  'mkt-feature-icons': [
    { id: 'heading', label: '제목' },
    { id: 'icons', label: '아이콘' },
    { id: 'descriptions', label: '설명 글' },
  ],
  'mkt-quote-single': [
    { id: 'stars', label: '별점' },
    { id: 'avatar', label: '프로필 사진' },
    { id: 'role', label: '소개 한 줄' },
  ],
  'mkt-hero-video': [
    { id: 'eyebrow', label: '작은 머리말' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'ctaSecondary', label: '보조 버튼' },
    { id: 'duration', label: '영상 길이' },
  ],
  'mkt-event-agenda': [
    { id: 'heading', label: '제목' },
    { id: 'meta', label: '날짜 · 장소' },
    { id: 'speaker', label: '진행자' },
    { id: 'cta', label: '신청 버튼' },
  ],
  'mkt-case-study': [
    { id: 'heading', label: '제목' },
    { id: 'tags', label: '분류 꼬리표' },
    { id: 'results', label: '성과 숫자' },
    { id: 'link', label: '더 보기 글자' },
  ],
  'mkt-job-list': [
    { id: 'heading', label: '제목' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'meta', label: '부서 · 근무지' },
    { id: 'cta', label: '지원 버튼' },
  ],
  'media-sns-grid': [
    { id: 'header', label: '계정 이름 줄' },
    { id: 'follow', label: '팔로우 버튼' },
    { id: 'likes', label: '좋아요 수' },
  ],
  'overlay-lightbox': [
    { id: 'arrows', label: '좌우 화살표' },
    { id: 'counter', label: '몇 번째인지' },
    { id: 'close', label: '닫기 버튼' },
  ],

  // Phone-app parts (bundle C)
  'mobile-grouped-list': [
    { id: 'title', label: '묶음 이름' },
    { id: 'footer', label: '아래 작은 글' },
  ],
  'mobile-chat-bubble': [
    { id: 'time', label: '시간' },
    { id: 'read', label: '읽음 표시' },
  ],
  'mobile-home-widget': [
    { id: 'appName', label: '앱 이름' },
    { id: 'caption', label: '설명 한 줄' },
  ],
  'mobile-push-notification': [
    { id: 'time', label: '시간' },
    { id: 'body', label: '알림 내용' },
  ],
  'mobile-filter-sheet': [{ id: 'reset', label: '초기화' }],
  'mobile-splash': [
    { id: 'tagline', label: '한 줄 소개' },
    { id: 'version', label: '버전 글자' },
  ],
  'mobile-profile-header': [
    { id: 'bio', label: '한 줄 소개' },
    { id: 'stats', label: '숫자 요약' },
    { id: 'action', label: '수정 버튼' },
  ],
  'mobile-icon-grid': [{ id: 'labels', label: '메뉴 이름' }],
  'mobile-search-suggest': [{ id: 'clear', label: '모두 지우기' }],
};

export function getPartDefs(node: SandboxNode): PartDef[] {
  return PART_DEFS[node.componentType] ?? [];
}

export function getHiddenParts(node: SandboxNode): string[] {
  const raw = node.props.hiddenParts;
  return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : [];
}

export function isPartHidden(node: SandboxNode, partId: string): boolean {
  return getHiddenParts(node).includes(partId);
}

/** Next `hiddenParts` value after switching one piece on or off. */
export function withPartVisibility(node: SandboxNode, partId: string, visible: boolean): string[] {
  const hidden = new Set(getHiddenParts(node));
  if (visible) hidden.delete(partId);
  else hidden.add(partId);
  return [...hidden];
}
