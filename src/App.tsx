/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MenuOverlay } from './components/MenuOverlay';
import { PortfolioSections } from './components/PortfolioSections';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ScrollHero } from './components/ScrollHero';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#111111]">
      <ScrollHero
        onOpenMenu={() => setMenuOpen(true)}
        onSelectProject={setSelectedProject}
        onJumpToSection={handleJumpToSection}
      />

      <PortfolioSections onSelectProject={setSelectedProject} />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleJumpToSection}
      />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
