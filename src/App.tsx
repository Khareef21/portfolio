import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingPageRail } from './components/FloatingPageRail';
import { Footer } from './components/Footer';
import { AppView, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LabSection } from './components/LabSection';
import { PrinciplesAndSkillsSection } from './components/PrinciplesAndSkillsSection';
import { ProjectsArchivePage } from './components/ProjectsArchivePage';
import { SelectedProjectsSection } from './components/SelectedProjectsSection';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(() => {
    if (
      typeof window !== 'undefined' &&
      window.location.hash === '#projects-archive'
    ) {
      return 'projects';
    }
    return 'home';
  });

  const [pendingScrollTarget, setPendingScrollTarget] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (activeView === 'home' && pendingScrollTarget) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(pendingScrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingScrollTarget(null);
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [activeView, pendingScrollTarget]);

  useEffect(() => {
    if (activeView === 'projects') {
      document.title = 'Projects — Shaik Khareef';
    } else {
      document.title =
        'Shaik Khareef — Frontend Developer & AI Product Builder';
    }
  }, [activeView]);

  const handleNavigateHome = (sectionId?: string) => {
    if (activeView === 'home') {
      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (typeof window !== 'undefined') {
      window.history.replaceState(
        null,
        '',
        sectionId && sectionId !== 'top' ? `#${sectionId}` : '#top'
      );
    }
    setActiveView('home');
    if (sectionId && sectionId !== 'top') {
      setPendingScrollTarget(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateProjects = () => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '#projects-archive');
    }
    setActiveView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Header
          activeView={activeView}
          onNavigateHome={handleNavigateHome}
          onNavigateProjects={handleNavigateProjects}
        />

        {activeView === 'home' && <FloatingPageRail />}

        <AnimatePresence mode="wait">
          {activeView === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col"
            >
              <main id="top" className="flex-1">
                <HeroSection
                  onExploreProjects={() => handleNavigateHome('projects')}
                />
                <SelectedProjectsSection
                  onOpenProjectsArchive={handleNavigateProjects}
                />
                <LabSection />
                <PrinciplesAndSkillsSection />
                <AboutSection />
                <ContactSection />
              </main>
              <Footer />
            </motion.div>
          ) : (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col"
            >
              <ProjectsArchivePage
                onBackHome={() => handleNavigateHome('top')}
              />
              <Footer footerId="contact" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
