import React, { lazy, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { ProjectItem } from './data/portfolioData';
import { ValmonteStage } from './components/ValmonteStage';
import type { StudioDrawerMode } from './components/StudioDrawer';
import { DeferredOverlay } from './components/DeferredOverlay';
const StudioDrawer = lazy(() => import('./components/StudioDrawer').then((module) => ({ default: module.StudioDrawer })));
const ProjectCaseStudyModal = lazy(() => import('./components/ProjectCaseStudyModal').then((module) => ({ default: module.ProjectCaseStudyModal })));

export const App: React.FC = () => {
  const [drawerMode, setDrawerMode] = useState<StudioDrawerMode>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [drawerRequested, setDrawerRequested] = useState(false);
  const [caseStudyRequested, setCaseStudyRequested] = useState(false);
  const openDrawer = (mode: StudioDrawerMode) => {
    setDrawerRequested(true);
    setDrawerMode(mode);
  };

  const isOverlayOpen = drawerMode !== null || selectedProject !== null;

  return (
    <LanguageProvider>
      <ValmonteStage
        isOverlayOpen={isOverlayOpen}
        onOpenProfileDrawer={() => openDrawer('profile')}
        onOpenContactDrawer={() => openDrawer('contact')}
        onOpenCaseStudy={(project) => { setCaseStudyRequested(true); setSelectedProject(project); }}
      />

      {drawerRequested && (
        <DeferredOverlay active={drawerMode !== null} onClose={() => setDrawerMode(null)}>
          <StudioDrawer mode={drawerMode} onClose={() => setDrawerMode(null)} />
        </DeferredOverlay>
      )}
      {caseStudyRequested && (
        <DeferredOverlay active={selectedProject !== null} onClose={() => setSelectedProject(null)}>
          <ProjectCaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </DeferredOverlay>
      )}
    </LanguageProvider>
  );
};

export default App;
