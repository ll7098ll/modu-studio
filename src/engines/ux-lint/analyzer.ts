import { wcagContrast } from 'culori';
import type { StudioProject, UxLintIssue } from '@/types/studio';

/**
 * Offline rule-based UX & Accessibility quality analyzer (Zero API key required).
 */
export function runOfflineUxLint(project: StudioProject): UxLintIssue[] {
  const issues: UxLintIssue[] = [];
  const ab = project.artboards[project.activeArtboardId];
  if (!ab) return issues;

  const { palette, fidelity } = project.designSystem;

  // 1. WCAG 2.1 AA Text Contrast Check (4.5:1)
  if (fidelity === 'hifi') {
    const primaryContrast = wcagContrast(palette.textPrimary, palette.surface);
    if (primaryContrast < 4.5) {
      issues.push({
        id: 'wcag-primary-text',
        severity: 'error',
        ruleId: 'WCAG-1.4.3',
        title: '본문 텍스트 명도 대비 부족',
        message: `Primary 텍스트와 Surface 대비율이 ${primaryContrast.toFixed(2)}:1 입니다 (최소 4.5:1 권장).`,
        suggestion:
          '테마 패널에서 텍스트 색상을 더 짙게/밝게 조정하거나 큐레이션 프리셋을 선택하세요.',
      });
    }

    const accentContrast = wcagContrast(palette.accentForeground, palette.accent);
    if (accentContrast < 4.2) {
      issues.push({
        id: 'wcag-accent-btn',
        severity: 'warning',
        ruleId: 'WCAG-1.4.3-CTA',
        title: 'CTA 버튼 텍스트 대비 낮음',
        message: `Accent 버튼 전경색 대비율이 ${accentContrast.toFixed(2)}:1 입니다.`,
        suggestion: 'Accent Foreground 색상을 흰색(#ffffff) 또는 짙은 잉크(#0f172a)로 맞춰주세요.',
      });
    }
  }

  const allNodes = Object.values(ab.nodes).filter((n) => n.visible);
  const rootNodes = ab.rootNodeIds.map((id) => ab.nodes[id]).filter(Boolean);

  // 2. Primary CTA Overcrowding Check
  const primaryButtons = allNodes.filter((n) => n.componentType === 'btn-primary');
  if (primaryButtons.length >= 3) {
    issues.push({
      id: 'cta-overcrowded',
      severity: 'warning',
      ruleId: 'UX-HIERARCHY-CTA',
      title: `Primary CTA 버튼 과다 (${primaryButtons.length}개)`,
      message: '한 화면에 Primary 버튼이 3개 이상이면 사용자의 시선과 핵심 행동이 분산됩니다.',
      suggestion:
        '가장 중요한 1개만 Primary로 유지하고 나머지는 Secondary/Outline 버튼으로 변경하세요.',
    });
  }

  // 3. Mobile Touch Target Check (44px min height for interactive controls on mobile artboard)
  if (ab.preset === 'mobile' || ab.width <= 480) {
    for (const node of allNodes) {
      if (node.category === 'inputs' && node.bounds.height < 40) {
        issues.push({
          id: `touch-target-${node.id}`,
          severity: 'warning',
          ruleId: 'UX-TOUCH-44',
          nodeId: node.id,
          markId: node.markId,
          title: `[${node.markId}] 모바일 터치 영역 작음 (${node.bounds.height}px)`,
          message: `"${node.name}" 높이가 모바일 최소 권장 터치 영역(44px)보다 작습니다.`,
          suggestion: '높이를 44px 이상으로 키워 오터치를 방지하세요.',
        });
      }
    }
  }

  // 4. Data-heavy widgets missing Loading / Empty states
  const dataHeavyTypes = new Set([
    'data-table',
    'chart-line',
    'chart-area',
    'chart-bar',
    'saas-kanban',
    'commerce-product-grid',
  ]);
  for (const node of rootNodes) {
    if (dataHeavyTypes.has(node.componentType)) {
      const hasAnyState =
        node.ux.states.length > 0 ||
        Boolean(node.stateLayerIds.loading || node.stateLayerIds.empty || node.stateLayerIds.error);
      if (!hasAnyState) {
        issues.push({
          id: `missing-states-${node.id}`,
          severity: 'info',
          ruleId: 'UX-STATE-COVERAGE',
          nodeId: node.id,
          markId: node.markId,
          title: `[${node.markId}] 예외 상태 명세 누락`,
          message: `"${node.name}"에 Loading/Empty/Error 상태가 지정되지 않았습니다.`,
          suggestion:
            'Empty State 또는 Skeleton 블록을 위로 드래그해 적층하거나 인스펙터에서 UX 상태 칩을 체크하세요.',
        });
      }
    }
  }

  // 5. Out-of-bounds clipping check
  for (const node of rootNodes) {
    if (node.category === 'ux') continue;
    if (node.bounds.x < -8 || node.bounds.x + node.bounds.width > ab.width + 12) {
      issues.push({
        id: `clip-${node.id}`,
        severity: 'warning',
        ruleId: 'LAYOUT-OVERFLOW',
        nodeId: node.id,
        markId: node.markId,
        title: `[${node.markId}] 아트보드 가로 경계 초과`,
        message: `"${node.name}"가 아트보드 폭(${ab.width}px) 밖으로 벗어나 캡처 시 잘릴 수 있습니다.`,
        suggestion: '블록 위치를 안쪽으로 옮기거나 가로 크기를 줄이세요.',
      });
    }
  }

  return issues;
}
