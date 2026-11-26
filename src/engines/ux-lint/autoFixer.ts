import { formatHex, oklch, wcagContrast } from 'culori';
import { nanoid } from 'nanoid';
import { runOfflineUxLint } from '@/engines/ux-lint/analyzer';
import { createNodeFromCatalog } from '@/registry/templates/starterTemplates';
import type { SandboxNode, StudioProject, UxLintIssue } from '@/types/studio';

export interface AutoFixableIssue extends UxLintIssue {
  autoFixId?: string;
  autoFixLabel?: string;
}

export interface AuditCategoryScore {
  id: 'accessibility' | 'grid' | 'states' | 'flows' | 'hierarchy';
  label: string;
  score: number;
  max: number;
}

export interface DesignAuditReport {
  score: number;
  grade: 'S' | 'A' | 'B' | 'C';
  categories: AuditCategoryScore[];
  issues: AutoFixableIssue[];
  fixableCount: number;
}

function isOff8pxGrid(n: SandboxNode): boolean {
  return (
    Math.abs(n.bounds.x % 8) !== 0 ||
    Math.abs(n.bounds.y % 8) !== 0 ||
    Math.abs(n.bounds.width % 8) !== 0 ||
    Math.abs(n.bounds.height % 8) !== 0
  );
}

export function computeDesignAuditReport(project: StudioProject): DesignAuditReport {
  const baseIssues = runOfflineUxLint(project);
  const ab = project.artboards[project.activeArtboardId];
  const issues: AutoFixableIssue[] = baseIssues.map((iss) => {
    if (iss.ruleId === 'WCAG-1.4.3') {
      return { ...iss, autoFixId: 'fix-wcag-primary', autoFixLabel: '대비율 자동 보정' };
    }
    if (iss.ruleId === 'WCAG-1.4.3-CTA') {
      return { ...iss, autoFixId: 'fix-wcag-accent', autoFixLabel: 'CTA 전경색 보정' };
    }
    if (iss.ruleId === 'UX-HIERARCHY-CTA') {
      return { ...iss, autoFixId: 'fix-cta-hierarchy', autoFixLabel: '보조 버튼으로 정리' };
    }
    if (iss.ruleId === 'UX-TOUCH-44' && iss.nodeId) {
      return { ...iss, autoFixId: `fix-touch:${iss.nodeId}`, autoFixLabel: '44px로 자동 확대' };
    }
    if (iss.ruleId === 'UX-STATE-COVERAGE' && iss.nodeId) {
      return {
        ...iss,
        autoFixId: `fix-states:${iss.nodeId}`,
        autoFixLabel: '로딩·빈 상태 자동 추가',
      };
    }
    if (iss.ruleId === 'LAYOUT-OVERFLOW' && iss.nodeId) {
      return { ...iss, autoFixId: `fix-bounds:${iss.nodeId}`, autoFixLabel: '경계 안으로 맞춤' };
    }
    return iss;
  });

  // Extra check 1: 8px Grid Alignment
  let offGridCount = 0;
  if (ab) {
    const roots = ab.rootNodeIds
      .map((id) => ab.nodes[id])
      .filter((n): n is SandboxNode => Boolean(n && n.visible && n.category !== 'ux'));
    offGridCount = roots.filter(isOff8pxGrid).length;
    if (offGridCount >= 2) {
      issues.push({
        id: 'grid-8px-tidy',
        severity: 'info',
        ruleId: 'LAYOUT-8PX-GRID',
        title: `8px 그리드 미세 어긋남 (${offGridCount}개 블록)`,
        message: `${offGridCount}개 루트 블록의 좌표/크기가 8px 간격 체계에서 벗어나 있습니다.`,
        suggestion: '원클릭 정렬을 실행하면 모든 블록이 깔끔한 8px 그리드로 스냅됩니다.',
        autoFixId: 'fix-grid-8px',
        autoFixLabel: '8px 그리드 자동 정렬',
      });
    }
  }

  // Extra check 2: Multi-Screen Flow Connectivity (Orphan screen detection)
  const artboards = Object.values(project.artboards);
  const flows = project.screenFlows ?? [];
  let orphanScreens: string[] = [];
  if (artboards.length >= 2) {
    orphanScreens = artboards
      .filter((screen) => {
        const connected = flows.some(
          (f) => f.fromArtboardId === screen.id || f.toArtboardId === screen.id,
        );
        return !connected;
      })
      .map((s) => s.id);

    if (orphanScreens.length > 0) {
      const names = orphanScreens.map((id) => project.artboards[id]?.name ?? id).join(', ');
      issues.push({
        id: 'flow-orphan-screens',
        severity: 'warning',
        ruleId: 'FLOW-ORPHAN',
        title: `미연결 고립 화면 ${orphanScreens.length}개`,
        message: `"${names}" 화면이 다른 화면과 플로우로 연결되어 있지 않습니다.`,
        suggestion: '자동 연결을 누르면 화면 순서대로 네비게이션 플로우를 이어줍니다.',
        autoFixId: 'fix-orphan-flows',
        autoFixLabel: '고립 화면 자동 연결',
      });
    }
  }

  // Compute category scores (total 100 pts)
  const wcagFails = issues.filter(
    (i) => i.ruleId.startsWith('WCAG') || i.ruleId === 'UX-TOUCH-44',
  ).length;
  const gridFails =
    issues.filter((i) => i.ruleId === 'LAYOUT-OVERFLOW').length + (offGridCount >= 2 ? 1 : 0);
  const stateFails = issues.filter((i) => i.ruleId === 'UX-STATE-COVERAGE').length;
  const flowFails = orphanScreens.length;
  const hierarchyFails = issues.filter((i) => i.ruleId === 'UX-HIERARCHY-CTA').length;

  const categories: AuditCategoryScore[] = [
    {
      id: 'accessibility',
      label: '접근성·대비',
      score: Math.max(0, 25 - wcagFails * 9),
      max: 25,
    },
    {
      id: 'grid',
      label: '정렬·그리드',
      score: Math.max(0, 20 - gridFails * 6),
      max: 20,
    },
    {
      id: 'states',
      label: '예외 상태',
      score: Math.max(0, 20 - stateFails * 6),
      max: 20,
    },
    {
      id: 'flows',
      label: '화면 플로우',
      score: Math.max(0, 20 - flowFails * 8),
      max: 20,
    },
    {
      id: 'hierarchy',
      label: 'CTA 위계',
      score: Math.max(0, 15 - hierarchyFails * 8),
      max: 15,
    },
  ];

  const score = Math.max(
    0,
    Math.min(
      100,
      categories.reduce((sum, c) => sum + c.score, 0),
    ),
  );
  const grade = score >= 92 ? 'S' : score >= 80 ? 'A' : score >= 65 ? 'B' : 'C';
  const fixableCount = issues.filter((i) => Boolean(i.autoFixId)).length;

  return { score, grade, categories, issues, fixableCount };
}

function adjustColorForContrast(fgHex: string, bgHex: string, targetRatio = 4.8): string {
  const current = wcagContrast(fgHex, bgHex);
  if (current >= targetRatio) return fgHex;

  const bgOklch = oklch(bgHex);
  const fgOklch = oklch(fgHex);
  const bgL = bgOklch?.l ?? 0.5;
  const shouldBeLight = bgL < 0.52;

  if (fgOklch) {
    for (let step = 1; step <= 18; step++) {
      const candidateL = shouldBeLight
        ? Math.min(0.98, (fgOklch.l ?? 0.5) + step * 0.04)
        : Math.max(0.08, (fgOklch.l ?? 0.5) - step * 0.04);
      const candidateHex = formatHex({
        mode: 'oklch',
        l: candidateL,
        c: fgOklch.c * 0.7,
        h: fgOklch.h,
      });
      if (candidateHex && wcagContrast(candidateHex, bgHex) >= targetRatio) {
        return candidateHex;
      }
    }
  }
  return shouldBeLight ? '#f8fafc' : '#0f172a';
}

export function applySingleAutoFix(draft: StudioProject, fixId: string): boolean {
  const ab = draft.artboards[draft.activeArtboardId];
  if (!ab) return false;

  if (fixId === 'fix-wcag-primary') {
    draft.designSystem.palette.textPrimary = adjustColorForContrast(
      draft.designSystem.palette.textPrimary,
      draft.designSystem.palette.surface,
      5.0,
    );
    return true;
  }

  if (fixId === 'fix-wcag-accent') {
    const whiteC = wcagContrast('#ffffff', draft.designSystem.palette.accent);
    const darkC = wcagContrast('#0f172a', draft.designSystem.palette.accent);
    draft.designSystem.palette.accentForeground = whiteC >= darkC ? '#ffffff' : '#0f172a';
    return true;
  }

  if (fixId === 'fix-cta-hierarchy') {
    const primaries = Object.values(ab.nodes).filter(
      (n) => n.visible && n.componentType === 'btn-primary',
    );
    let changed = false;
    primaries.slice(2).forEach((btn) => {
      btn.componentType = 'btn-secondary';
      btn.variant = 'outline';
      changed = true;
    });
    return changed;
  }

  if (fixId.startsWith('fix-touch:')) {
    const nodeId = fixId.slice('fix-touch:'.length);
    const node = ab.nodes[nodeId];
    if (!node) return false;
    node.bounds.height = Math.max(44, node.bounds.height);
    return true;
  }

  if (fixId.startsWith('fix-states:')) {
    const nodeId = fixId.slice('fix-states:'.length);
    const node = ab.nodes[nodeId];
    if (!node) return false;
    const needed = ['loading-skeleton', 'empty-state', 'error-retry'] as const;
    needed.forEach((chip) => {
      if (!node.ux.states.includes(chip)) node.ux.states.push(chip);
    });
    if (!node.stateLayerIds.empty) {
      const emptyId = nanoid(10);
      ab.nodes[emptyId] = createNodeFromCatalog('overlay-empty-state', {
        id: emptyId,
        parentId: node.id,
        compositionRole: 'state-layer',
        stateSlot: 'empty',
        bounds: { x: 0, y: 0, width: node.bounds.width, height: node.bounds.height },
      });
      node.stateLayerIds.empty = emptyId;
    }
    return true;
  }

  if (fixId.startsWith('fix-bounds:')) {
    const nodeId = fixId.slice('fix-bounds:'.length);
    const node = ab.nodes[nodeId];
    if (!node) return false;
    node.bounds.width = Math.min(node.bounds.width, ab.width);
    node.bounds.x = Math.max(0, Math.min(ab.width - node.bounds.width, node.bounds.x));
    return true;
  }

  if (fixId === 'fix-grid-8px') {
    const snap = (v: number) => Math.round(v / 8) * 8;
    for (const id of ab.rootNodeIds) {
      const node = ab.nodes[id];
      if (!node || !node.visible || node.locked || node.category === 'ux') continue;
      node.bounds.x = Math.max(0, snap(node.bounds.x));
      node.bounds.y = Math.max(0, snap(node.bounds.y));
      node.bounds.width = Math.max(32, Math.min(ab.width, snap(node.bounds.width)));
      node.bounds.height = Math.max(24, snap(node.bounds.height));
      if (node.bounds.x + node.bounds.width > ab.width) {
        node.bounds.x = Math.max(0, snap(ab.width - node.bounds.width));
      }
    }
    return true;
  }

  if (fixId === 'fix-orphan-flows') {
    const boards = Object.values(draft.artboards);
    if (boards.length < 2) return false;
    if (!draft.screenFlows) draft.screenFlows = [];
    let added = false;
    for (let i = 0; i < boards.length; i++) {
      const screen = boards[i];
      const connected = draft.screenFlows.some(
        (f) => f.fromArtboardId === screen.id || f.toArtboardId === screen.id,
      );
      if (!connected) {
        const prev = boards[i === 0 ? 1 : i - 1];
        draft.screenFlows.push({
          id: `sf-${nanoid(7)}`,
          fromArtboardId: prev.id,
          fromNodeId: '*',
          toArtboardId: screen.id,
          trigger: 'click',
          transition: 'slide-left',
          label: `${prev.name} → ${screen.name}`,
        });
        added = true;
      }
    }
    return added;
  }

  return false;
}

export function applyAllAutoFixes(draft: StudioProject): number {
  const report = computeDesignAuditReport(draft);
  let count = 0;
  for (const iss of report.issues) {
    if (iss.autoFixId && applySingleAutoFix(draft, iss.autoFixId)) {
      count += 1;
    }
  }
  return count;
}
