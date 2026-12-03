import { useState } from 'react';
import { PROJECTS, ProjectKind } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { FloatingCard, FloatingReveal, PrintText } from './MotionPrimitives';

type ProjectFilter = 'All' | ProjectKind;

const FILTER_OPTIONS: { kind: ProjectFilter; label: string }[] = [
  { kind: 'All', label: `All (${PROJECTS.length})` },
  {
    kind: 'Product',
    label: `Product (${PROJECTS.filter((p) => p.kind === 'Product').length})`,
  },
  {
    kind: 'Concept',
    label: `Concept (${PROJECTS.filter((p) => p.kind === 'Concept').length})`,
  },
];

interface ProjectsArchivePageProps {
  onBackHome: () => void;
}

export function ProjectsArchivePage({ onBackHome }: ProjectsArchivePageProps) {
  const [selectedKind, setSelectedKind] = useState<ProjectFilter>('All');

  const visibleProjects =
    selectedKind === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.kind === selectedKind);

  return (
    <main id="projects-grid" className="flex-1">
      {/* Editorial Page Title & Filter Bar */}
      <section className="relative overflow-hidden border-b border-outline-variant bg-surface py-section">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(158,27,36,0.22),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-6xl px-page-margin flex flex-col gap-gutter-lg">
          <FloatingReveal
            immediate
            yOffset={16}
            className="flex flex-wrap items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 font-mono text-label-sm uppercase text-on-surface-variant hover:text-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1 py-0.5 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-body-md"
                  aria-hidden="true"
                >
                  arrow_back
                </span>
                <span>Overview</span>
              </button>
              <span className="text-outline" aria-hidden="true">
                /
              </span>
              <div className="flex items-center gap-2">
                <PrintText
                  as="span"
                  text="Work Archive"
                  immediate
                  delayMs={80}
                  durationMs={340}
                  className="font-mono text-label-sm uppercase text-primary-bright tracking-widest"
                />
                <span
                  className="material-symbols-outlined text-title-md text-primary-bright"
                  aria-hidden="true"
                >
                  add
                </span>
              </div>
            </div>

            <PrintText
              as="span"
              text="03 Projects · 2025–2026"
              immediate
              delayMs={180}
              durationMs={400}
              showCursor={false}
              className="font-mono text-label-sm uppercase text-on-surface-variant tabular-nums"
            />
          </FloatingReveal>

          <FloatingReveal
            immediate
            delay={0.08}
            yOffset={22}
            className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg"
          >
            <div className="flex flex-col gap-2">
              <PrintText
                as="h1"
                text="Selected Projects"
                immediate
                delayMs={180}
                durationMs={450}
                className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance"
              />
              <PrintText
                as="p"
                text="Full-stack builds, AI-powered assessments, and product concepts designed with clear states, accessible interactions, and maintainable component contracts."
                immediate
                delayMs={320}
                durationMs={620}
                showCursor={false}
                className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty"
              />
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter projects by kind"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = selectedKind === option.kind;
                return (
                  <button
                    key={option.kind}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedKind(option.kind)}
                    className={`rounded-sm border px-3.5 py-1.5 font-mono text-label-sm uppercase transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant bg-surface-container text-secondary hover:border-secondary'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </FloatingReveal>
        </div>
      </section>

      <div className="sr-only" aria-live="polite">
        Showing {visibleProjects.length} projects for filter {selectedKind}.
      </div>

      {/* Projects Grid */}
      <section
        aria-label="Projects grid"
        className="border-b border-outline-variant py-section"
      >
        <div className="mx-auto max-w-6xl px-page-margin">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleProjects.map((project, idx) => (
              <FloatingCard
                key={project.id}
                delay={idx * 0.12}
                className="h-full rounded-md"
              >
                <article className="h-full flex flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg transition-colors duration-state-change ease-state-change hover:border-secondary">
                  <div className="flex flex-col gap-gutter-md">
                    <header className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-title-md text-primary-bright tabular-nums shrink-0">
                          {project.index}
                        </span>
                        <PrintText
                          as="h2"
                          text={project.title}
                          delayMs={idx * 110 + 120}
                          durationMs={340}
                          className="font-title text-title-lg text-on-surface uppercase"
                        />
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-label-sm uppercase ${
                          project.kind === 'Product'
                            ? 'bg-primary-container text-on-primary-container'
                            : 'bg-secondary-container text-on-secondary-container'
                        }`}
                      >
                        {project.kind}
                      </span>
                    </header>

                    <PrintText
                      as="p"
                      text={project.archiveSubtitle}
                      delayMs={idx * 110 + 200}
                      durationMs={400}
                      showCursor={false}
                      className="font-mono text-label-sm text-secondary"
                    />

                    <EditorialImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fallbackLabel={project.title}
                      className="aspect-video w-full rounded-sm object-cover border border-outline-variant"
                    />

                    <PrintText
                      as="p"
                      text={project.archiveSummary}
                      delayMs={idx * 110 + 260}
                      durationMs={580}
                      showCursor={false}
                      className="font-body text-body-md text-on-surface text-pretty"
                    />

                    <div className="rounded-sm border border-outline-variant bg-surface-container p-gutter-md flex flex-col gap-1">
                      <span className="font-mono text-label-sm uppercase text-primary-bright">
                        {project.detailBoxLabel}
                      </span>
                      <PrintText
                        as="p"
                        text={project.detailBoxText}
                        delayMs={idx * 110 + 360}
                        durationMs={580}
                        showCursor={false}
                        className="font-body text-body-md text-on-surface-variant text-pretty"
                      />
                    </div>
                  </div>

                  <footer className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-md">
                    <div className="flex flex-wrap gap-2">
                      {project.archiveStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-outline-variant bg-surface-container px-2.5 py-1 font-mono text-label-sm text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container-low px-4 py-2 text-on-surface transition-all duration-state-change ease-state-change hover:border-secondary hover:text-secondary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
                      >
                        <span className="font-label text-label-lg uppercase">
                          Open Live Frontend
                        </span>
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          north_east
                        </span>
                      </a>
                    )}
                  </footer>
                </article>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
