import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { TechnicalProof } from './components/TechnicalProof';
import { ExperienceAndAbout } from './components/ExperienceAndAbout';
import { ClosingFooter } from './components/ClosingFooter';
import { AppSheet } from './components/AppSheet';
import {
  PUBLISHED_PROJECTS,
  ADDITIONAL_PROJECTS,
  type ProjectItem,
} from './data/dna';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const allProjects = useMemo(
    () => [...PUBLISHED_PROJECTS, ...ADDITIONAL_PROJECTS],
    [],
  );

  return (
    <div className="min-h-screen bg-[#050506] text-[#f5f0e7]">
      <Header />

      <main>
        <Hero />
        <CaseStudiesSection />
        <TechnicalProof onSelectProject={setSelectedProject} />
        <ExperienceAndAbout />
      </main>

      <ClosingFooter />

      <AppSheet
        project={selectedProject}
        allProjects={allProjects}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
