import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Toaster } from 'sonner';
import { ScrollManager } from '@/components/layout/ScrollManager';
import { SiteShell } from '@/components/layout/SiteShell';
import { InstantDesignModal } from '@/components/workbench/InstantDesignModal';
import { ProjectKickoffWizardModal } from '@/components/workbench/ProjectKickoffWizardModal';
import { IntroPage } from '@/pages/IntroPage';
import { installSaveGuards } from '@/engines/persistence/saveGuard';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { flushDbSave, useStudioStore } from '@/store/useStudioStore';

const StudioPage = lazy(() =>
  import('@/pages/StudioPage').then((m) => ({ default: m.StudioPage })),
);
const StudioLoadingScreen = lazy(() =>
  import('@/pages/StudioPage').then((m) => ({ default: m.StudioLoadingScreen })),
);
const ProjectsHubPage = lazy(() =>
  import('@/pages/ProjectsHubPage').then((m) => ({ default: m.ProjectsHubPage })),
);
const TemplatesPage = lazy(() =>
  import('@/pages/TemplatesPage').then((m) => ({ default: m.TemplatesPage })),
);
const ComponentsShowcasePage = lazy(() =>
  import('@/pages/ComponentsShowcasePage').then((m) => ({ default: m.ComponentsShowcasePage })),
);
const ThemesLabPage = lazy(() =>
  import('@/pages/ThemesLabPage').then((m) => ({ default: m.ThemesLabPage })),
);
const GuidePage = lazy(() => import('@/pages/GuidePage').then((m) => ({ default: m.GuidePage })));
const LabReferencePage = lazy(() =>
  import('@/pages/LabReferencePage').then((m) => ({ default: m.LabReferencePage })),
);
const StartPage = lazy(() => import('@/pages/StartPage').then((m) => ({ default: m.StartPage })));
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function StudioFallback() {
  return (
    <Suspense fallback={<div className="h-screen w-screen bg-[var(--studio-canvas)]" />}>
      <StudioLoadingScreen />
    </Suspense>
  );
}

export function App() {
  const hydrateFromDb = useStudioStore((s) => s.hydrateFromDb);
  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);

  useEffect(() => {
    void hydrateFromDb();
  }, [hydrateFromDb]);

  // Write pending edits when the tab is hidden or closed.
  useEffect(() => installSaveGuards(flushDbSave), []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <Routes>
        <Route element={<SiteShell />}>
          <Route index element={<IntroPage />} />
          <Route path="projects" element={<ProjectsHubPage />} />
          <Route path="templates" element={<TemplatesPage />} />
          <Route path="components" element={<ComponentsShowcasePage />} />
          <Route path="themes" element={<ThemesLabPage />} />
          <Route path="guide" element={<GuidePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        {/* Single starting point: "무엇을 만들까요?" */}
        <Route
          path="start"
          element={
            <Suspense fallback={<div className="h-screen w-screen bg-[var(--studio-canvas)]" />}>
              <StartPage />
            </Suspense>
          }
        />
        {/* Phase 0 reference draft: new guided easy-mode screen + reference template */}
        <Route
          path="lab"
          element={
            <Suspense fallback={<div className="h-screen w-screen bg-[#f3f1ec]" />}>
              <LabReferencePage />
            </Suspense>
          }
        />
        <Route
          path="studio/:projectId?"
          element={
            <Suspense fallback={<StudioFallback />}>
              <StudioPage />
            </Suspense>
          }
        />
      </Routes>

      {/* Global: the 60-second wizard and 1-line instant 4-variant modal can be launched from any page */}
      <ProjectKickoffWizardModal />
      <InstantDesignModal />
      <Toaster
        position="bottom-right"
        theme={studioTheme}
        toastOptions={{
          style: {
            background: 'var(--studio-surface)',
            border: '1px solid var(--studio-border)',
            color: 'var(--studio-text)',
            fontFamily: 'Pretendard, sans-serif',
            fontSize: '13.5px',
          },
        }}
      />
    </BrowserRouter>
  );
}
