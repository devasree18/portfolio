import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { personalData } from './data/personal';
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
      <div className="relative min-h-screen bg-[#08090B] text-[#F5F5F5] bg-radial-vignette">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-lg focus:bg-[#C5FF4A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08090B]"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />
        <ScrollProgress />
        <Navbar onResumeClick={handleResumeClick} />

        <main id="main-content">
          <Hero onResumeClick={handleResumeClick} />
          <About />
          <Skills />
          <Projects />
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
