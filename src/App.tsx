import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { personalData } from './data/personal';
import type { Project } from './data/projects';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Achievements } from './components/Achievements';
import { Approach } from './components/Approach';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [heroSelectedProject, setHeroSelectedProject] = useState<Project | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleResumeClick = () => {
    if (personalData.resume.isConfigured) {
      const link = document.createElement('a');
      link.href = personalData.resume.url;
      link.download = personalData.resume.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeModalOpen(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[var(--accent-pill)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-pill-text)]"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <Navbar
          onResumeClick={handleResumeClick}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content">
          <Hero
            onResumeClick={handleResumeClick}
            onSelectProject={(project) => setHeroSelectedProject(project)}
          />
          <About />
          <Skills />
          <Projects
            externalSelected={heroSelectedProject}
            onClearExternal={() => setHeroSelectedProject(null)}
          />
          <Journey />
          <Achievements />
          <Approach />
          <Contact />
        </main>

        <Footer />

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
