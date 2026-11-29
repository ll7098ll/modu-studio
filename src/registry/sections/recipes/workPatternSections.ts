import type { SectionRecipe } from '../sectionRecipes';
import { contentSpan, makeSectionNode, twoCol } from './recipeHelpers';

/**
 * 2 admin-screen section recipes built from the work patterns (bundle D).
 * Ids are referenced from the path guide (`GuideStep.recipeIds`) — keep them stable.
 */
export const WORK_PATTERN_SECTION_RECIPES: SectionRecipe[] = [
  {
    id: 'sec-data-workbench',
    category: 'data',
    koName: '조건 거르기 + 일괄 작업 표',
    description: '조건 칩으로 거른 표에서 여러 줄을 골라 한꺼번에 처리해요',
    tags: ['표', '필터', '일괄', '선택', '관리자'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const filterH = s.isMobile ? 104 : 44;
      return [
        makeSectionNode(
          'data-filter-builder',
          { x: s.x, y: 0, width: s.w, height: filterH },
          { sectionRole: 'data', variant: 'chips' },
        ),
        makeSectionNode(
          'data-bulk-actions',
          { x: s.x, y: filterH + 12, width: s.w, height: 52 },
          { sectionRole: 'data', variant: s.isMobile ? 'compact' : 'bar' },
        ),
        makeSectionNode(
          'data-table',
          { x: s.x, y: filterH + 72, width: s.w, height: 280 },
          { sectionRole: 'data' },
        ),
      ];
    },
  },
  {
    id: 'sec-data-history',
    category: 'data',
    koName: '활동 기록 + 변경 기록',
    description: '누가 무엇을 했는지와 예전 버전을 나란히 보고 되돌려요',
    tags: ['활동', '기록', '버전', '감사', '관리자'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode(
            'data-activity-log',
            { x: c.x1, y: 0, width: c.cw, height: 280 },
            { sectionRole: 'data', variant: 'compact' },
          ),
          makeSectionNode(
            'data-version-history',
            { x: c.x1, y: 296, width: c.cw, height: 300 },
            { sectionRole: 'data' },
          ),
        ];
      }
      return [
        makeSectionNode(
          'data-activity-log',
          { x: c.x1, y: 0, width: c.cw, height: 300 },
          { sectionRole: 'data' },
        ),
        makeSectionNode(
          'data-version-history',
          { x: c.x2, y: 0, width: c.cw, height: 300 },
          { sectionRole: 'data' },
        ),
      ];
    },
  },
];
