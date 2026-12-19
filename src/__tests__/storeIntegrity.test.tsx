import { fireEvent, render, screen } from '@testing-library/react';
import { produce } from 'immer';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn(), warning: vi.fn() } }));

import { ScrubInput } from '@/components/ui/ScrubInput';
import { safeFileName } from '@/engines/handoff/exportHandoff';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { pruneDanglingFlows, useStudioStore } from '@/store/useStudioStore';
import type { SandboxNode, StudioProject } from '@/types/studio';

const initialState = useStudioStore.getState();

function store() {
  return useStudioStore.getState();
}

function activeArtboard() {
  const p = store().project;
  return p.artboards[p.activeArtboardId];
}

/** A root block with no children, so it can be deleted, nudged and resized freely. */
function plainRootNode(): SandboxNode {
  const ab = activeArtboard();
  const node = ab.rootNodeIds.map((id) => ab.nodes[id]).find((n) => n && n.childIds.length === 0);
  if (!node) throw new Error('template has no plain root block');
  return node;
}

beforeEach(() => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  useStudioStore.setState({
    project: STARTER_TEMPLATES[0].build(),
    undoStack: [],
    redoStack: [],
  });
});

afterEach(() => {
  store().endHistoryGroup();
  useStudioStore.setState(initialState, true);
  vi.restoreAllMocks();
});

describe('undo history', () => {
  it('ignores actions that change nothing (no new step, redo kept)', () => {
    const node = plainRootNode();
    store().nudgeNodes([node.id], 5, 0);
    store().undo();
    expect(store().redoStack).toHaveLength(1);
    const undoDepth = store().undoStack.length;

    store().updateNode(node.id, () => {}, '아무것도 안 함');

    expect(store().undoStack).toHaveLength(undoDepth);
    expect(store().redoStack).toHaveLength(1);
  });

  it('merges a drag or scrub into one undo step', () => {
    const node = plainRootNode();
    const start = { ...node.bounds };

    store().beginHistoryGroup('값 조정');
    for (let i = 1; i <= 5; i++) {
      store().resizeNode(node.id, { ...start, x: start.x + i * 10 }, true);
    }
    store().endHistoryGroup();

    expect(store().undoStack).toHaveLength(1);
    expect(activeArtboard().nodes[node.id].bounds.x).toBe(start.x + 50);
    store().undo();
    expect(activeArtboard().nodes[node.id].bounds).toEqual(start);
    store().redo();
    expect(activeArtboard().nodes[node.id].bounds.x).toBe(start.x + 50);
  });

  it('adds no step for a group in which nothing changed', () => {
    store().beginHistoryGroup('값 조정');
    store().endHistoryGroup();
    expect(store().undoStack).toHaveLength(0);
  });
});

describe('deleting blocks', () => {
  it('keeps locked blocks', () => {
    const node = plainRootNode();
    store().updateNode(node.id, (n) => {
      n.locked = true;
    });
    store().deleteNodes([node.id]);
    expect(activeArtboard().nodes[node.id]).toBeDefined();
  });

  it('removes screen links that started at the deleted block', () => {
    const node = plainRootNode();
    const abId = store().project.activeArtboardId;
    store().addScreenFlow({
      fromArtboardId: abId,
      fromNodeId: node.id,
      toArtboardId: abId,
      trigger: 'click',
      transition: 'instant',
      label: '테스트',
    });
    expect(store().project.screenFlows?.some((f) => f.fromNodeId === node.id)).toBe(true);

    store().deleteNodes([node.id]);

    expect(store().project.screenFlows?.some((f) => f.fromNodeId === node.id)).toBe(false);
    store().undo();
    expect(store().project.screenFlows?.some((f) => f.fromNodeId === node.id)).toBe(true);
  });
});

describe('ungrouping', () => {
  it('refuses to ungroup a block that is not a group or auto layout', () => {
    // A frame (free container) that holds another block, as after dropping a
    // block into a frame on the canvas.
    const ab = activeArtboard();
    const [hostId, childId] = ab.rootNodeIds.filter((id) => ab.nodes[id]?.childIds.length === 0);
    useStudioStore.setState({
      project: produce(store().project, (d: StudioProject) => {
        const a = d.artboards[d.activeArtboardId];
        a.nodes[hostId].containerMode = 'free-container';
        a.nodes[hostId].childIds.push(childId);
        a.nodes[childId].parentId = hostId;
        a.nodes[childId].compositionRole = 'group-member';
        a.rootNodeIds = a.rootNodeIds.filter((id) => id !== childId);
      }),
    });

    const released = store().ungroupNode(hostId);

    expect(released).toEqual([]);
    expect(activeArtboard().nodes[hostId]).toBeDefined();
    expect(activeArtboard().nodes[childId].parentId).toBe(hostId);
    expect(store().undoStack).toHaveLength(0);
  });
});

describe('pruneDanglingFlows', () => {
  it('leaves every built-in template untouched', () => {
    for (const tpl of STARTER_TEMPLATES) {
      const project = tpl.build();
      const before = project.screenFlows?.length ?? 0;
      const after = produce(project, (d: StudioProject) => pruneDanglingFlows(d));
      expect(after.screenFlows?.length ?? 0, tpl.id).toBe(before);
    }
  });
});

describe('safeFileName', () => {
  it('keeps Korean and Latin, trims separators, falls back when empty', () => {
    expect(safeFileName('우리 카페!', 'x')).toBe('우리-카페');
    expect(safeFileName('My App 2.0', 'x')).toBe('my-app-2-0');
    expect(safeFileName('!!!', 'modu-project')).toBe('modu-project');
  });
});

describe('ScrubInput typing', () => {
  function setup(min = 24) {
    const onChange = vi.fn();
    render(<ScrubInput label="W" value={100} min={min} onChange={onChange} />);
    return { onChange, input: screen.getByRole('textbox', { name: 'W' }) as HTMLInputElement };
  }

  it('waits for Enter instead of clamping each keystroke', () => {
    const { onChange, input } = setup();
    fireEvent.change(input, { target: { value: '1' } });
    fireEvent.change(input, { target: { value: '12' } });
    fireEvent.change(input, { target: { value: '120' } });
    expect(onChange).not.toHaveBeenCalled();
    expect(input.value).toBe('120');
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledExactlyOnceWith(120);
  });

  it('accepts negative numbers when the minimum allows them', () => {
    const { onChange, input } = setup(-9999);
    fireEvent.change(input, { target: { value: '-' } });
    expect(input.value).toBe('-');
    fireEvent.change(input, { target: { value: '-40' } });
    fireEvent.blur(input);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(-40);
  });

  it('clamps on commit, restores on Escape and steps with arrows', () => {
    const { onChange, input } = setup();
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onChange).toHaveBeenLastCalledWith(24);

    fireEvent.change(input, { target: { value: '999' } });
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input.value).toBe('100');

    fireEvent.keyDown(input, { key: 'ArrowUp', shiftKey: true });
    expect(onChange).toHaveBeenLastCalledWith(110);
  });
});
