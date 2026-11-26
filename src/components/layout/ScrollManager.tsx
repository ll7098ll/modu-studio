import { useEffect } from 'react';
import { useLocation } from 'react-router';

/** Restores scroll to top on page change and honours in-page #hash targets. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!pathname) return undefined;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Wait a frame so lazily-loaded pages have rendered their anchors
      const raf = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
      return () => cancelAnimationFrame(raf);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    return undefined;
  }, [pathname, hash]);

  return null;
}
