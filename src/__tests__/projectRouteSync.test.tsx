import { act, render, screen, waitFor } from '@testing-library/react';
import { StrictMode } from 'react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const toastMock = vi.hoisted(() => ({ error: vi.fn(), success: vi.fn(), warning: vi.fn() }));
vi.mock('sonner', () => ({ toast: toastMock }));

import { useProjectRouteSync } from '@/pages/useProjectRouteSync';
import { useStudioStore } from '@/store/useStudioStore';

const initialState = useStudioStore.getState();

/** Every path the URL showed during a test, in order. */
let visitedPaths: string[] = [];

function Probe() {
  const ready = useProjectRouteSync();
  const location = useLocation();
  if (visitedPaths.at(-1) !== location.pathname) visitedPaths.push(location.pathname);
  return (
    <output data-testid="probe">{`${location.pathname}|${ready ? 'ready' : 'waiting'}`}</output>
  );
}

function renderAt(path: string) {
  return render(
    <StrictMode>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/studio/:projectId?" element={<Probe />} />
        </Routes>
      </MemoryRouter>
    </StrictMode>,
  );
}

/** Stands in for IndexedDB: opening resolves on a later tick, like a real read. */
function mockOpen(existingIds: string[]) {
  return vi.fn(async (id: string) => {
    await new Promise((r) => setTimeout(r, 20));
    if (!existingIds.includes(id)) return false;
    useStudioStore.setState({ project: { ...useStudioStore.getState().project, id } });
    return true;
  });
}

describe('useProjectRouteSync', () => {
  beforeEach(() => {
    visitedPaths = [];
    toastMock.error.mockClear();
    useStudioStore.setState({
      isHydrated: true,
      project: { ...initialState.project, id: 'proj-recent' },
    });
  });

  afterEach(() => {
    useStudioStore.setState(initialState, true);
  });

  it('opens the project in the URL under StrictMode instead of bouncing to the recent one', async () => {
    const open = mockOpen(['proj-recent', 'proj-other']);
    useStudioStore.setState({ openSavedProject: open });

    renderAt('/studio/proj-other');

    await waitFor(() =>
      expect(screen.getByTestId('probe').textContent).toBe('/studio/proj-other|ready'),
    );
    // Give any stray navigation a chance to happen.
    await act(() => new Promise((r) => setTimeout(r, 60)));
    expect(screen.getByTestId('probe').textContent).toBe('/studio/proj-other|ready');
    expect(useStudioStore.getState().project.id).toBe('proj-other');
    expect(visitedPaths).toEqual(['/studio/proj-other']);
    expect(open).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledWith('proj-other');
  });

  it('falls back to the recent project when the requested one is missing', async () => {
    useStudioStore.setState({ openSavedProject: mockOpen(['proj-recent']) });

    renderAt('/studio/proj-gone');

    await waitFor(() =>
      expect(screen.getByTestId('probe').textContent).toBe('/studio/proj-recent|ready'),
    );
    expect(toastMock.error).toHaveBeenCalledTimes(1);
  });

  it('puts the current project id into a bare /studio URL', async () => {
    const open = mockOpen(['proj-recent']);
    useStudioStore.setState({ openSavedProject: open });

    renderAt('/studio');

    await waitFor(() =>
      expect(screen.getByTestId('probe').textContent).toBe('/studio/proj-recent|ready'),
    );
    expect(open).not.toHaveBeenCalled();
  });
});
