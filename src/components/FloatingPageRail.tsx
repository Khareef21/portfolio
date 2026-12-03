import { useEffect, useState } from 'react';

interface SectionTarget {
  id: string;
  index: string;
  label: string;
}

const HOME_SECTIONS: SectionTarget[] = [
  { id: 'top', index: '01', label: 'Intro' },
  { id: 'projects', index: '02', label: 'Projects' },
  { id: 'lab', index: '03', label: 'UI Lab' },
  { id: 'skills', index: '04', label: 'Stack' },
  { id: 'about', index: '05', label: 'About' },
  { id: 'contact', index: '06', label: 'Contact' },
];

export function FloatingPageRail() {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    HOME_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section page navigation"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1 rounded-full border border-outline-variant bg-surface-container-low/85 backdrop-blur-md px-2 py-3 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)]"
    >
      {HOME_SECTIONS.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => handleJump(section.id)}
            title={section.label}
            aria-label={`Jump to ${section.label}`}
            aria-current={isActive ? 'location' : undefined}
            className={`group flex items-center justify-center h-8 w-8 rounded-full font-mono text-label-sm tabular-nums transition-all duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              isActive
                ? 'bg-primary text-on-primary shadow-[0_0_16px_rgba(246,93,92,0.35)]'
                : 'text-on-surface-variant hover:text-secondary hover:bg-surface-container'
            }`}
          >
            {section.index}
          </button>
        );
      })}
    </aside>
  );
}
