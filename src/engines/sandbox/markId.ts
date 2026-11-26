import type { ArtboardDocument, SandboxNode, StateSlotKey } from '@/types/studio';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/**
 * Deterministically assigns readable hierarchical Set-of-Mark IDs:
 * - Root visual blocks (sorted top-to-bottom, left-to-right): B-01, B-02...
 * - Groups / Auto-Layout containers: G-01, G-02...
 * - UX Pins / Sticky Notes: P-01, P-02...
 * - Socket children: B-04.a, B-04.b...
 * - Surface attachments: B-04.badge1
 * - Bound overlays: B-04.overlay1
 * - Alternate state layers: B-04.state:empty
 */
export function assignHierarchicalMarkIds(artboard: ArtboardDocument): void {
  let blockCounter = 0;
  let groupCounter = 0;
  let pinCounter = 0;

  const pad = (n: number) => String(n).padStart(2, '0');

  const rootNodes = artboard.rootNodeIds
    .map((id) => artboard.nodes[id])
    .filter((n): n is SandboxNode => Boolean(n))
    .sort((a, b) => {
      const rowDiff = Math.round(a.bounds.y / 24) - Math.round(b.bounds.y / 24);
      if (rowDiff !== 0) return rowDiff;
      return a.bounds.x - b.bounds.x;
    });

  const assignSubtree = (node: SandboxNode, assignedId: string) => {
    node.markId = assignedId;

    // 1. Named socket children
    let socketIndex = 0;
    const slotKeys = Object.keys(node.slots).sort();
    for (const key of slotKeys) {
      for (const childId of node.slots[key] ?? []) {
        const child = artboard.nodes[childId];
        if (!child) continue;
        const suffix = LETTERS[socketIndex] ?? `s${socketIndex + 1}`;
        socketIndex += 1;
        assignSubtree(child, `${assignedId}.${suffix}`);
      }
    }

    // 2. Direct container/group children (sorted visually)
    const directChildren = node.childIds
      .map((id) => artboard.nodes[id])
      .filter((n): n is SandboxNode => Boolean(n))
      .sort((a, b) => {
        if (node.containerMode === 'auto-row') return a.bounds.x - b.bounds.x;
        const rowDiff = Math.round(a.bounds.y / 20) - Math.round(b.bounds.y / 20);
        if (rowDiff !== 0) return rowDiff;
        return a.bounds.x - b.bounds.x;
      });

    directChildren.forEach((child, idx) => {
      assignSubtree(child, `${assignedId}.${idx + 1}`);
    });

    // 3. Surface attachments
    node.attachmentIds.forEach((attId, idx) => {
      const att = artboard.nodes[attId];
      if (!att) return;
      att.markId =
        node.attachmentIds.length === 1 ? `${assignedId}.att` : `${assignedId}.att${idx + 1}`;
    });

    // 4. Bound overlays
    node.boundOverlayIds.forEach((ovId, idx) => {
      const ov = artboard.nodes[ovId];
      if (!ov) return;
      const ovMark =
        node.boundOverlayIds.length === 1
          ? `${assignedId}.overlay`
          : `${assignedId}.overlay${idx + 1}`;
      assignSubtree(ov, ovMark);
    });

    // 5. Alternate state layers
    const stateKeys: StateSlotKey[] = ['loading', 'empty', 'error'];
    for (const sk of stateKeys) {
      const stId = node.stateLayerIds[sk];
      if (!stId) continue;
      const stNode = artboard.nodes[stId];
      if (!stNode) continue;
      stNode.markId = `${assignedId}.state:${sk}`;
    }
  };

  for (const node of rootNodes) {
    if (node.componentType === 'ux-pin' || node.componentType === 'ux-sticky-note') {
      pinCounter += 1;
      assignSubtree(node, `P-${pad(pinCounter)}`);
    } else if (
      node.containerMode === 'group' ||
      node.containerMode === 'auto-row' ||
      node.containerMode === 'auto-col' ||
      node.containerMode === 'auto-grid'
    ) {
      groupCounter += 1;
      assignSubtree(node, `G-${pad(groupCounter)}`);
    } else {
      blockCounter += 1;
      assignSubtree(node, `B-${pad(blockCounter)}`);
    }
  }
}
