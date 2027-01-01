import React, { lazy, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { usePortfolioData } from './data/usePortfolioData';
import { ValmonteStage } from './components/ValmonteStage';
import type { StudioDrawerMode } from './components/StudioDrawer';
import { DeferredOverlay } from './components/DeferredOverlay';

const StudioDrawer = lazy(() =>
  import('./components/StudioDrawer').then((module) => ({ default: module.StudioDrawer }))
);
const ProjectCaseStudyModal = lazy(() =>
  import('./components/ProjectCaseStudyModal').then((module) => ({
    default: module.ProjectCaseStudyModal,
  }))
);

const AppContent: React.FC = () => {
  const { projects } = usePortfolioData();
  const [drawerMode, setDrawerMode] = useState<StudioDrawerMode>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const [drawerRequested, setDrawerRequested] = useState(false);
  const [caseStudyRequested, setCaseStudyRequested] = useState(false);

  const openDrawer = (mode: StudioDrawerMode) => {
    setDrawerRequested(true);
    setDrawerMode(mode);
  };

  const openProjectById = (projectId: string) => {
    setDrawerMode(null);
    setCaseStudyRequested(true);
    setSelectedProjectId(projectId);
  };

  const selectedProject = selectedProjectId
    ? projects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  const isOverlayOpen = drawerMode !== null || selectedProject !== null;

  return (
    <>
      <ValmonteStage
        isOverlayOpen={isOverlayOpen}
        onOpenProfileDrawer={() => openDrawer('profile')}
        onOpenContactDrawer={() => openDrawer('contact')}
        onOpenCaseStudy={(project) => {
          setCaseStudyRequested(true);
          setSelectedProjectId(project.id);
        }}
      />

      {drawerRequested && (
        <DeferredOverlay active={drawerMode !== null} onClose={() => setDrawerMode(null)}>
          <StudioDrawer
            mode={drawerMode}
            onClose={() => setDrawerMode(null)}
            onOpenProjectById={openProjectById}
          />
        </DeferredOverlay>
      )}
      {caseStudyRequested && (
        <DeferredOverlay
          active={selectedProject !== null}
          onClose={() => setSelectedProjectId(null)}
        >
          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProjectId(null)}
          />
        </DeferredOverlay>
      )}
    </>
  );
};

export const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;
