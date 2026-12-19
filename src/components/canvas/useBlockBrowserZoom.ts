import { type RefObject, useEffect } from 'react';

/**
 * Stops Ctrl/⌘ + wheel and trackpad pinch from zooming the whole page while
 * the canvas handles them as its own zoom. React attaches `onWheel` as a
 * passive listener, so `preventDefault` there is ignored; this adds a native
 * non-passive one.
 */
export function useBlockBrowserZoom(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const block = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) e.preventDefault();
    };
    el.addEventListener('wheel', block, { passive: false });
    return () => el.removeEventListener('wheel', block);
  }, [ref]);
}
