import React, { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { ProjectItem } from './data/portfolioData';
import { ValmonteStage } from './components/ValmonteStage';
import { StudioDrawer, StudioDrawerMode } from './components/StudioDrawer';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';

export const App: React.FC = () => {
  const [drawerMode, setDrawerMode] = useState<StudioDrawerMode>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const isOverlayOpen = drawerMode !== null || selectedProject !== null;

  return (
    <LanguageProvider>
      <ValmonteStage
        isOverlayOpen={isOverlayOpen}
        onOpenProfileDrawer={() => setDrawerMode('profile')}
        onOpenContactDrawer={() => setDrawerMode('contact')}
        onOpenCaseStudy={(project) => setSelectedProject(project)}
      />

      <StudioDrawer mode={drawerMode} onClose={() => setDrawerMode(null)} />

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </LanguageProvider>
  );
};

export default App;
