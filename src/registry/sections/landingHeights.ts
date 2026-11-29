/**
 * How tall each introduction-page section (bundle B) needs to be.
 *
 * These blocks stack their content on a phone, so the phone height is not a scaled-down
 * desktop height. Section recipes and the web → phone conversion both read this table so a
 * section never ends up clipped after "휴대폰용도 만들기".
 */
export const LANDING_SECTION_HEIGHTS: Record<string, { desktop: number; mobile: number }> = {
  'mkt-hero-video': { desktop: 520, mobile: 480 },
  'mkt-feature-icons': { desktop: 260, mobile: 360 },
  'mkt-feature-zigzag': { desktop: 520, mobile: 660 },
  'mkt-how-it-works': { desktop: 300, mobile: 400 },
  'mkt-case-study': { desktop: 360, mobile: 440 },
  'mkt-event-agenda': { desktop: 380, mobile: 440 },
  'mkt-job-list': { desktop: 320, mobile: 380 },
  'mkt-quote-single': { desktop: 260, mobile: 300 },
  'media-sns-grid': { desktop: 440, mobile: 360 },
  'mkt-faq': { desktop: 380, mobile: 460 },
  'mkt-contact-form': { desktop: 420, mobile: 540 },
};

/**
 * Phone height for a section that is currently `currentHeight` tall on a wide page, or null
 * when the block is not one of these sections. A section the user made taller (more
 * questions, more steps) keeps most of that extra room.
 */
export function landingMobileHeight(componentType: string, currentHeight: number): number | null {
  const heights = LANDING_SECTION_HEIGHTS[componentType];
  if (!heights) return null;
  const grown = Math.max(1, currentHeight / heights.desktop);
  return Math.round(heights.mobile * grown);
}
