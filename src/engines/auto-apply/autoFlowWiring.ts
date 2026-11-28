import { nanoid } from 'nanoid';
import type { ArtboardDocument, SandboxNode, ScreenFlowEdge, StudioProject } from '@/types/studio';

interface ScreenIntentRule {
  keywords: string[];
  routeHints: string[];
}

const SCREEN_INTENT_RULES: Record<string, ScreenIntentRule> = {
  login: {
    keywords: ['로그인', '가입', '시작', 'login', 'sign in', 'sign up', '계정'],
    routeHints: ['/login', '/auth', '/signup'],
  },
  dashboard: {
    keywords: ['대시보드', '입장', '홈', '개요', 'dashboard', 'home', '워크스페이스'],
    routeHints: ['/dashboard', '/home', '/app'],
  },
  detail: {
    keywords: ['상세', '보기', '예약', '상품', 'detail', 'view', '자세히'],
    routeHints: ['/detail', '/product', '/booking'],
  },
  checkout: {
    keywords: ['결제', '장바구니', '구매', '주문', 'checkout', 'cart', 'pay'],
    routeHints: ['/checkout', '/cart', '/pay'],
  },
  settings: {
    keywords: ['설정', '마이', '프로필', 'settings', 'profile', '계정 설정'],
    routeHints: ['/settings', '/profile', '/my'],
  },
};

function classifyScreenIntent(ab: ArtboardDocument): string | null {
  const hay = `${ab.name} ${ab.route}`.toLowerCase();
  for (const [intent, rule] of Object.entries(SCREEN_INTENT_RULES)) {
    if (
      rule.routeHints.some((r) => hay.includes(r)) ||
      rule.keywords.some((k) => hay.includes(k))
    ) {
      return intent;
    }
  }
  return null;
}

function getNodeTextSummary(node: SandboxNode): string {
  const vals = [
    node.name,
    node.props.label,
    node.props.cta,
    node.props.ctaPrimary,
    node.props.title,
    node.props.links,
    node.props.tabs,
  ]
    .filter((v): v is string => typeof v === 'string')
    .join(' ');
  return vals.toLowerCase();
}

function isInteractiveTriggerNode(node: SandboxNode): boolean {
  const t = node.componentType;
  return (
    t.startsWith('btn-') ||
    t.startsWith('mkt-hero-') ||
    t === 'mkt-auth-card' ||
    t === 'mkt-cta-banner' ||
    t === 'nav-top-bar' ||
    t === 'nav-bottom-tabs' ||
    t === 'commerce-product-card' ||
    t === 'commerce-product-grid' ||
    t === 'food-menu-card' ||
    t === 'health-doctor-card' ||
    t === 'travel-hotel-card'
  );
}

/**
 * Automatically wires semantic `ScreenFlowEdge` transitions between screens in a project
 * based on CTA/button labels, screen routes, and sequential fallback so zero screens remain orphaned.
 */
export function autoWireProjectFlows(project: StudioProject): ScreenFlowEdge[] {
  const artboards = Object.values(project.artboards);
  if (artboards.length < 2) return [];

  const existing = project.screenFlows ?? [];
  const existingKeys = new Set(existing.map((f) => `${f.fromArtboardId}->${f.toArtboardId}`));
  const added: ScreenFlowEdge[] = [];

  const intentToBoard = new Map<string, ArtboardDocument>();
  for (const ab of artboards) {
    const intent = classifyScreenIntent(ab);
    if (intent && !intentToBoard.has(intent)) {
      intentToBoard.set(intent, ab);
    }
  }

  // Pass 1: Match interactive CTA nodes to semantically matching target screens
  for (const fromAb of artboards) {
    const triggers = Object.values(fromAb.nodes).filter(
      (n) => n.visible && isInteractiveTriggerNode(n),
    );

    for (const node of triggers) {
      const text = getNodeTextSummary(node);
      for (const [intent, rule] of Object.entries(SCREEN_INTENT_RULES)) {
        const targetAb = intentToBoard.get(intent);
        if (!targetAb || targetAb.id === fromAb.id) continue;
        const key = `${fromAb.id}->${targetAb.id}`;
        if (existingKeys.has(key)) continue;

        const matched =
          (node.componentType === 'mkt-auth-card' && intent === 'dashboard') ||
          rule.keywords.some((kw) => text.includes(kw));

        if (matched) {
          existingKeys.add(key);
          added.push({
            id: `sf-${nanoid(7)}`,
            fromArtboardId: fromAb.id,
            fromNodeId: node.id,
            toArtboardId: targetAb.id,
            trigger: node.componentType === 'mkt-auth-card' ? 'submit' : 'click',
            transition: intent === 'checkout' ? 'slide-up' : 'slide-left',
            label: `${fromAb.name} → ${targetAb.name}`,
          });
          break;
        }
      }
    }
  }

  // Pass 2: Connect any remaining unreached screens sequentially from the previous screen
  const allEdges = [...existing, ...added];
  const reachable = new Set<string>([
    artboards.find((a) => a.isEntryScreen)?.id ?? artboards[0].id,
  ]);
  for (const edge of allEdges) reachable.add(edge.toArtboardId);

  for (let i = 1; i < artboards.length; i++) {
    const target = artboards[i];
    if (reachable.has(target.id)) continue;
    const prev = artboards[i - 1];
    const key = `${prev.id}->${target.id}`;
    if (existingKeys.has(key)) continue;

    const bestNode = Object.values(prev.nodes).find(
      (n) => n.visible && isInteractiveTriggerNode(n),
    );
    existingKeys.add(key);
    reachable.add(target.id);
    added.push({
      id: `sf-${nanoid(7)}`,
      fromArtboardId: prev.id,
      fromNodeId: bestNode?.id ?? '*',
      toArtboardId: target.id,
      trigger: 'click',
      transition: 'slide-left',
      label: `${prev.name} → ${target.name}`,
    });
  }

  return added;
}
