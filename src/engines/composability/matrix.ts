import type {
  ArtboardDocument,
  CatalogItem,
  CompositionCandidate,
  FusionRecipe,
  SandboxNode,
  SocketDefinition,
  SocketTag,
  StateSlotKey,
} from '@/types/studio';

export const FUSION_RECIPES: FusionRecipe[] = [
  {
    id: 'searchable-data-table',
    hostTypes: ['data-table'],
    incomingTypes: ['input-search', 'nav-filter-bar'],
    label: '⚡ 합체: 검색/필터 연동 데이터 테이블',
    resultName: 'Searchable Data Table',
    resultContainerMode: 'auto-col',
    gap: 12,
    padding: 0,
    interactionNote: 'Search/Filter bar live-filters rows in the connected Data Table.',
  },
  {
    id: 'ai-chat-workspace-fusion',
    hostTypes: ['ai-chat-stream'],
    incomingTypes: ['ai-prompt-composer'],
    label: '⚡ 합체: AI 채팅 워크스페이스',
    resultName: 'AI Chat Workspace',
    resultContainerMode: 'auto-col',
    gap: 12,
    padding: 12,
    interactionNote: 'Submitting the Prompt Composer streams responses into the Chat Stream above.',
  },
  {
    id: 'ai-dual-pane-studio',
    hostTypes: ['ai-chat-stream', 'ai-chat-workspace'],
    incomingTypes: ['ai-artifact-viewer', 'data-code-block'],
    label: '⚡ 합체: 듀얼 페인 AI 아티팩트 스튜디오',
    resultName: 'Dual-Pane AI Artifact Studio',
    resultContainerMode: 'auto-row',
    gap: 16,
    padding: 12,
    interactionNote:
      'Generated outputs from the left AI stream render live in the right Artifact pane.',
  },
  {
    id: 'inline-action-input',
    hostTypes: ['input-text', 'input-search'],
    incomingTypes: ['btn-primary', 'btn-secondary'],
    label: '⚡ 합체: 인라인 액션 입력 그룹',
    resultName: 'Inline Action Input',
    resultContainerMode: 'auto-row',
    gap: 8,
    padding: 0,
    interactionNote: 'Primary button submits the adjacent inline input value.',
  },
  {
    id: 'multi-step-wizard',
    hostTypes: ['nav-stepper'],
    incomingTypes: ['saas-settings-panel', 'frame-card', 'input-text'],
    label: '⚡ 합체: 멀티스텝 위저드 플로우',
    resultName: 'Multi-Step Wizard',
    resultContainerMode: 'auto-col',
    gap: 16,
    padding: 16,
    interactionNote: 'Stepper tracks active step and validates fields before advancing.',
  },
  {
    id: 'split-map-explorer',
    hostTypes: ['media-map-explorer'],
    incomingTypes: ['commerce-product-grid', 'data-list', 'data-media-card'],
    label: '⚡ 합체: 지도 + 리스트 탐색 뷰 (Airbnb 패턴)',
    resultName: 'Split Map-List Explorer',
    resultContainerMode: 'auto-row',
    gap: 16,
    padding: 0,
    interactionNote: 'Hovering list items highlights corresponding pins on the Map Explorer.',
  },
  {
    id: 'faceted-catalog-explorer',
    hostTypes: ['commerce-product-grid'],
    incomingTypes: ['commerce-facet-sidebar', 'nav-sidebar'],
    label: '⚡ 합체: 필터 사이드바 상품 탐색기',
    resultName: 'Faceted Product Explorer',
    resultContainerMode: 'auto-row',
    gap: 20,
    padding: 0,
    interactionNote: 'Facet sidebar selections live-filter the Product Grid.',
  },
  {
    id: 'tabbed-analytics-card',
    hostTypes: ['nav-tabs', 'nav-segmented'],
    incomingTypes: ['chart-line', 'chart-bar', 'chart-area', 'chart-donut', 'data-table'],
    label: '⚡ 합체: 탭 전환 애널리틱스 위젯',
    resultName: 'Tabbed Analytics Widget',
    resultContainerMode: 'auto-col',
    gap: 12,
    padding: 16,
    interactionNote: 'Switching tabs swaps datasets/views inside the analytics body.',
  },
];

export function isDescendantOf(
  nodes: Record<string, SandboxNode>,
  candidateChildId: string,
  potentialAncestorId: string,
): boolean {
  let cursor = nodes[candidateChildId];
  let guard = 0;
  while (cursor?.parentId && guard < 32) {
    if (cursor.parentId === potentialAncestorId) return true;
    cursor = nodes[cursor.parentId];
    guard += 1;
  }
  return false;
}

export function getAbsoluteBounds(
  nodes: Record<string, SandboxNode>,
  nodeId: string,
): { x: number; y: number; width: number; height: number } {
  const node = nodes[nodeId];
  if (!node) return { x: 0, y: 0, width: 0, height: 0 };
  let x = node.bounds.x;
  let y = node.bounds.y;
  let parentId = node.parentId;
  let guard = 0;
  while (parentId && guard < 24) {
    const parent = nodes[parentId];
    if (!parent) break;
    x += parent.bounds.x;
    y += parent.bounds.y;
    parentId = parent.parentId;
    guard += 1;
  }
  return { x, y, width: node.bounds.width, height: node.bounds.height };
}

function matchesSocket(
  socket: SocketDefinition,
  incomingTags: SocketTag[],
  currentCount: number,
): boolean {
  if (socket.maxItems !== undefined && currentCount >= socket.maxItems) {
    return false;
  }
  if (socket.excludedTags?.some((t) => incomingTags.includes(t))) {
    return false;
  }
  if (socket.acceptsTags.includes('ANY_CONTENT')) {
    return true;
  }
  return socket.acceptsTags.some((t) => incomingTags.includes(t));
}

function inferStateSlotKey(incomingType: string): StateSlotKey {
  if (
    incomingType.includes('skeleton') ||
    incomingType.includes('loading') ||
    incomingType.includes('streaming')
  ) {
    return 'loading';
  }
  if (incomingType.includes('error') || incomingType.includes('alert')) {
    return 'error';
  }
  return 'empty';
}

/**
 * Evaluates whether `incomingItem` can semantically combine onto `hostNode`.
 * Returns the highest-priority CompositionCandidate (or null if incompatible).
 */
export function evaluateBlockComposition(
  hostNode: SandboxNode,
  hostItem: CatalogItem,
  incomingItem: CatalogItem,
  incomingNodeId?: string,
  allNodes?: Record<string, SandboxNode>,
): CompositionCandidate | null {
  if (incomingNodeId) {
    if (incomingNodeId === hostNode.id) return null;
    if (allNodes && isDescendantOf(allNodes, hostNode.id, incomingNodeId)) return null;
  }

  const incomingTags = incomingItem.composability.providesTags;

  // 1. Alternate State Layer Stacking (Loading / Empty / Error dropped onto data/card/chart)
  if (hostItem.composability.acceptsStateLayers && incomingTags.includes('STATE_LAYER')) {
    const stateSlot = inferStateSlotKey(incomingItem.type);
    const labelMap: Record<StateSlotKey, string> = {
      loading: '로딩(Loading)',
      empty: '빈 화면(Empty)',
      error: '에러(Error)',
    };
    return {
      kind: 'state-layer',
      hostNodeId: hostNode.id,
      hostMarkId: hostNode.markId,
      hostName: hostNode.name,
      stateSlot,
      previewLabel: `🎭 상태 레이어 적층: [${hostNode.markId} ${hostNode.name}]의 ${labelMap[stateSlot]} 상태`,
    };
  }

  // 2. Trigger-Overlay Bonding (Tooltip / Popover / Modal / Drawer / BottomSheet onto triggerable block)
  if (hostItem.composability.acceptsOverlays && incomingTags.includes('OVERLAY_PANEL')) {
    const triggerEvent = incomingItem.type === 'overlay-tooltip' ? 'hover' : 'click';
    return {
      kind: 'overlay',
      hostNodeId: hostNode.id,
      hostMarkId: hostNode.markId,
      hostName: hostNode.name,
      triggerEvent,
      previewLabel: `🔗 트리거 결합: [${hostNode.markId} ${hostNode.name}] ${triggerEvent === 'hover' ? '호버' : '클릭'} → ${incomingItem.koName} 열기`,
    };
  }

  // 3. Surface Attachment (Badge / Notification Dot / UX Stickers onto host corner)
  if (
    hostItem.composability.acceptsAttachments &&
    (incomingTags.includes('DECORATOR_BADGE') || incomingTags.includes('UX_STICKER'))
  ) {
    return {
      kind: 'attachment',
      hostNodeId: hostNode.id,
      hostMarkId: hostNode.markId,
      hostName: hostNode.name,
      anchor: 'top-right',
      previewLabel: `🏷 겉면 부착: [${hostNode.markId} ${hostNode.name}] 우상단에 ${incomingItem.koName} 결합`,
    };
  }

  // 4. Named Socket Docking (Typed Slot Compatibility Matrix)
  if (hostItem.composability.sockets && hostItem.composability.sockets.length > 0) {
    // Prefer specific sockets before wildcard ANY_CONTENT sockets
    const sortedSockets = [...hostItem.composability.sockets].sort((a, b) => {
      const aWild = a.acceptsTags.includes('ANY_CONTENT') ? 1 : 0;
      const bWild = b.acceptsTags.includes('ANY_CONTENT') ? 1 : 0;
      return aWild - bWild;
    });

    for (const socket of sortedSockets) {
      const currentCount = hostNode.slots[socket.key]?.length ?? 0;
      if (matchesSocket(socket, incomingTags, currentCount)) {
        return {
          kind: 'socket',
          hostNodeId: hostNode.id,
          hostMarkId: hostNode.markId,
          hostName: hostNode.name,
          slotKey: socket.key,
          slotLabel: socket.label,
          previewLabel: `🧲 슬롯 삽입: [${hostNode.markId} ${hostNode.name}] · ${socket.label}`,
        };
      }
    }
  }

  // 5. Compound Fusion Recipes (Two sibling blocks crafting a higher-order pattern)
  if (hostNode.parentId === null) {
    const recipe = FUSION_RECIPES.find(
      (r) =>
        (r.hostTypes.includes(hostNode.componentType) &&
          r.incomingTypes.includes(incomingItem.type)) ||
        (r.incomingTypes.includes(hostNode.componentType) &&
          r.hostTypes.includes(incomingItem.type)),
    );
    if (recipe) {
      return {
        kind: 'fusion',
        hostNodeId: hostNode.id,
        hostMarkId: hostNode.markId,
        hostName: hostNode.name,
        fusionRecipe: recipe,
        previewLabel: recipe.label,
      };
    }
  }

  // 6. Generic Free Container / Auto-Layout Drop-to-Nest
  if (
    hostNode.containerMode === 'free-container' ||
    hostNode.containerMode === 'auto-row' ||
    hostNode.containerMode === 'auto-col' ||
    hostNode.containerMode === 'auto-grid'
  ) {
    return {
      kind: 'free-nest',
      hostNodeId: hostNode.id,
      hostMarkId: hostNode.markId,
      hostName: hostNode.name,
      previewLabel: `📦 컨테이너 내부 포함: [${hostNode.markId} ${hostNode.name}]`,
    };
  }

  return null;
}

/**
 * Returns ALL compatible host nodes on the current artboard for live drag-time glowing sockets!
 */
export function findCompatibleHostsOnArtboard(
  artboard: ArtboardDocument,
  incomingItem: CatalogItem,
  getCatalogItem: (type: string) => CatalogItem | undefined,
  incomingNodeId?: string,
): Map<string, CompositionCandidate> {
  const result = new Map<string, CompositionCandidate>();

  for (const node of Object.values(artboard.nodes)) {
    if (!node.visible || node.locked) continue;
    if (node.compositionRole === 'state-layer' || node.compositionRole === 'surface-attachment') {
      continue;
    }
    const hostItem = getCatalogItem(node.componentType);
    if (!hostItem) continue;
    const candidate = evaluateBlockComposition(
      node,
      hostItem,
      incomingItem,
      incomingNodeId,
      artboard.nodes,
    );
    if (candidate) {
      result.set(node.id, candidate);
    }
  }

  return result;
}

/**
 * Finds the topmost compatible host directly under a canvas world point (px).
 */
export function hitTestCompositionCandidate(
  artboard: ArtboardDocument,
  worldPoint: { x: number; y: number },
  compatibleMap: Map<string, CompositionCandidate>,
): CompositionCandidate | null {
  const hits: Array<{ node: SandboxNode; area: number; candidate: CompositionCandidate }> = [];

  for (const [nodeId, candidate] of compatibleMap.entries()) {
    const node = artboard.nodes[nodeId];
    if (!node) continue;
    const abs = getAbsoluteBounds(artboard.nodes, nodeId);
    if (
      worldPoint.x >= abs.x &&
      worldPoint.x <= abs.x + abs.width &&
      worldPoint.y >= abs.y &&
      worldPoint.y <= abs.y + abs.height
    ) {
      hits.push({ node, area: abs.width * abs.height, candidate });
    }
  }

  if (hits.length === 0) return null;

  // Prefer higher zIndex, then smaller nested area (innermost target wins)
  hits.sort((a, b) => {
    const aDepth = a.node.parentId ? 1 : 0;
    const bDepth = b.node.parentId ? 1 : 0;
    if (aDepth !== bDepth) return bDepth - aDepth;
    if (a.node.zIndex !== b.node.zIndex) return b.node.zIndex - a.node.zIndex;
    return a.area - b.area;
  });

  return hits[0].candidate;
}
