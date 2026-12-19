import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import { useStudioStore } from '@/store/useStudioStore';

/**
 * Keeps `/studio/:projectId` and the active in-memory project in sync:
 * opens the requested saved project once, and rewrites the URL whenever the
 * studio switches projects (wizard, import, template load).
 *
 * The effect may run again while a project is still opening (React StrictMode
 * runs effects twice in development, and unrelated re-renders can re-run it).
 * `openingRef` remembers the request in flight so a re-run waits for it
 * instead of sending the URL back to the previous project.
 */
export function useProjectRouteSync(): boolean {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const isHydrated = useStudioStore((s) => s.isHydrated);
  const currentId = useStudioStore((s) => s.project.id);
  const openSavedProject = useStudioStore((s) => s.openSavedProject);
  const lastHandledRef = useRef<string | null>(null);
  const openingRef = useRef<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isHydrated) return;

    if (projectId === currentId) {
      lastHandledRef.current = currentId;
      setReady(true);
      return;
    }

    if (projectId && lastHandledRef.current !== projectId) {
      lastHandledRef.current = projectId;
      openingRef.current = projectId;
      void openSavedProject(projectId).then((ok) => {
        // A newer request replaced this one; let that one finish.
        if (openingRef.current !== projectId) return;
        openingRef.current = null;
        if (!ok) {
          toast.error('요청한 프로젝트를 찾지 못해 최근 프로젝트를 열었습니다.');
          navigate(`/studio/${useStudioStore.getState().project.id}`, { replace: true });
        }
        setReady(true);
      });
      return;
    }

    // Still opening the requested project: wait for it.
    if (projectId && openingRef.current === projectId) return;

    lastHandledRef.current = currentId;
    navigate(`/studio/${currentId}`, { replace: true });
    setReady(true);
  }, [isHydrated, projectId, currentId, openSavedProject, navigate]);

  return ready;
}
