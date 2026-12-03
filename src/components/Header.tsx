import { useState } from 'react';

export type AppView = 'home' | 'projects';

interface HeaderProps {
  activeView: AppView;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProjects: () => void;
}

export function Header({
  activeView,
  onNavigateHome,
  onNavigateProjects,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHomeSection = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleProjects = () => {
    setMobileMenuOpen(false);
    onNavigateProjects();
  };

  const handleContact = () => {
    setMobileMenuOpen(false);
    if (activeView === 'projects') {
      const footerContact = document.getElementById('contact');
      if (footerContact) {
        footerContact.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigateHome('contact');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-gutter-md px-page-margin py-gutter-md">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleHomeSection('top');
          }}
          className="flex flex-col shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
        >
          <span className="font-mono text-label-sm text-primary-bright uppercase tracking-widest whitespace-nowrap">
            Frontend Developer
          </span>
          <span className="font-label text-label-lg text-on-surface uppercase whitespace-nowrap">
            AI &amp; Product Builder
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-lg"
        >
          <button
            type="button"
            onClick={handleProjects}
            aria-current={activeView === 'projects' ? 'page' : undefined}
            className={`font-mono text-label-sm uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1 py-0.5 cursor-pointer ${
              activeView === 'projects'
                ? 'text-secondary'
                : 'text-on-surface-variant hover:text-secondary'
            }`}
          >
            Projects
          </button>
          <a
            href="#lab"
            onClick={(e) => {
              e.preventDefault();
              handleHomeSection('lab');
            }}
            className="font-mono text-label-sm text-on-surface-variant uppercase whitespace-nowrap shrink-0 hover:text-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1 py-0.5"
          >
            UI Lab
          </a>
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              handleHomeSection('skills');
            }}
            className="font-mono text-label-sm text-on-surface-variant uppercase whitespace-nowrap shrink-0 hover:text-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1 py-0.5"
          >
            Principles &amp; Stack
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleHomeSection('about');
            }}
            className="font-mono text-label-sm text-on-surface-variant uppercase whitespace-nowrap shrink-0 hover:text-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1 py-0.5"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleContact();
            }}
            className="font-mono text-label-sm text-on-surface-variant uppercase whitespace-nowrap shrink-0 hover:text-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1 py-0.5"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleContact();
            }}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container-low px-4 py-2 text-on-surface transition-colors duration-state-change ease-state-change hover:border-primary-bright hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
          >
            <span className="font-mono text-label-sm uppercase">
              Available for Internships
            </span>
            <span
              className="material-symbols-outlined text-title-md text-primary-bright"
              aria-hidden="true"
            >
              add
            </span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-outline bg-surface-container-low text-on-surface hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-gutter-md flex flex-col gap-3"
        >
          <button
            type="button"
            onClick={() => handleHomeSection('top')}
            className={`text-left font-mono text-label-sm uppercase py-2 ${
              activeView === 'home' ? 'text-secondary' : 'text-on-surface-variant'
            }`}
          >
            Home Overview
          </button>
          <button
            type="button"
            onClick={handleProjects}
            aria-current={activeView === 'projects' ? 'page' : undefined}
            className={`text-left font-mono text-label-sm uppercase py-2 ${
              activeView === 'projects' ? 'text-secondary' : 'text-on-surface-variant'
            }`}
          >
            Projects Archive
          </button>
          <button
            type="button"
            onClick={() => handleHomeSection('lab')}
            className="text-left font-mono text-label-sm text-on-surface-variant uppercase py-2"
          >
            UI Lab
          </button>
          <button
            type="button"
            onClick={() => handleHomeSection('skills')}
            className="text-left font-mono text-label-sm text-on-surface-variant uppercase py-2"
          >
            Principles &amp; Stack
          </button>
          <button
            type="button"
            onClick={() => handleHomeSection('about')}
            className="text-left font-mono text-label-sm text-on-surface-variant uppercase py-2"
          >
            About
          </button>
          <button
            type="button"
            onClick={handleContact}
            className="text-left font-mono text-label-sm text-primary-bright uppercase py-2"
          >
            Contact · Available for Internships
          </button>
        </nav>
      )}
    </header>
  );
}
