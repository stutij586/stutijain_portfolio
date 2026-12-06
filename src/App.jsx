import { useEffect, useState } from 'react';
import { About } from './components/About';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneyEducation } from './components/JourneyEducation';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsRoadmap } from './components/SkillsRoadmap';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('stuti-editorial-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('stuti-editorial-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handlePrintResume = () => {
    const resumeSection = document.getElementById('resume-print-area');
    resumeSection?.scrollIntoView({ behavior: 'instant' });
    setTimeout(() => {
      window.print();
    }, 60);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#1E1B18] transition-colors duration-300 dark:bg-[#161513] dark:text-[#F2ECE1]">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <div className="no-print">
          <Hero />
          <About />
          <SkillsRoadmap />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <JourneyEducation />
          <CredentialsSection />
        </div>

        <ResumeSection onPrintResume={handlePrintResume} />

        <div className="no-print">
          <ContactSection />
        </div>
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenProject={(proj) => setSelectedProject(proj)}
        onPrintResume={handlePrintResume}
      />
    </div>
  );
}
