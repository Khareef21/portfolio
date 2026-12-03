import { PROJECTS } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { FloatingCard, FloatingReveal, PrintText } from './MotionPrimitives';

interface SelectedProjectsSectionProps {
  onOpenProjectsArchive: () => void;
}

export function SelectedProjectsSection({
  onOpenProjectsArchive,
}: SelectedProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-outline-variant py-section"
    >
      <div className="mx-auto max-w-6xl px-page-margin flex flex-col gap-gutter-xl">
        <FloatingReveal
          yOffset={20}
          className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md"
        >
          <div className="flex items-center gap-2">
            <PrintText
              as="h2"
              id="projects-heading"
              text="Selected Projects"
              durationMs={420}
              className="font-mono text-label-sm uppercase text-secondary tracking-widest"
            />
            <span
              className="material-symbols-outlined text-title-md text-primary-bright"
              aria-hidden="true"
            >
              add
            </span>
          </div>

          <div className="flex items-center gap-4">
            <PrintText
              as="span"
              text="03 Featured Works"
              delayMs={180}
              durationMs={360}
              showCursor={false}
              className="font-mono text-label-sm uppercase text-on-surface-variant tabular-nums"
            />
            <button
              type="button"
              onClick={onOpenProjectsArchive}
              className="inline-flex items-center gap-1.5 font-mono text-label-sm uppercase text-primary-bright hover:text-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm px-1.5 py-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>Full Archive</span>
              <span
                className="material-symbols-outlined text-body-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>
        </FloatingReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PROJECTS.map((project, idx) => (
            <FloatingCard key={project.id} delay={idx * 0.12} className="h-full rounded-md">
              <article className="h-full flex flex-col justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg transition-colors duration-state-change ease-state-change hover:border-outline">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-title-md text-primary-bright tabular-nums">
                        {project.index}
                      </span>
                      <PrintText
                        as="h3"
                        text={project.title}
                        delayMs={idx * 110 + 120}
                        durationMs={350}
                        className="font-title text-title-lg text-on-surface uppercase"
                      />
                    </div>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-label-sm text-secondary uppercase hover:text-on-surface transition-colors duration-state-change ease-state-change"
                      >
                        <span>Live</span>
                        <span
                          className="material-symbols-outlined text-body-md"
                          aria-hidden="true"
                        >
                          north_east
                        </span>
                      </a>
                    ) : (
                      <span
                        className={`font-mono text-label-sm uppercase ${
                          project.kind === 'Product'
                            ? 'text-secondary'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {project.kind}
                      </span>
                    )}
                  </header>

                  <PrintText
                    as="p"
                    text={project.homeSubtitle}
                    delayMs={idx * 110 + 220}
                    durationMs={420}
                    showCursor={false}
                    className="font-mono text-label-sm text-on-surface-variant"
                  />

                  <EditorialImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackLabel={project.title}
                    className="aspect-video w-full rounded-sm object-cover border border-outline-variant"
                  />

                  <PrintText
                    as="p"
                    text={project.homeSummary}
                    delayMs={idx * 110 + 280}
                    durationMs={620}
                    showCursor={false}
                    className="font-body text-body-md text-on-surface-variant text-pretty"
                  />
                </div>

                <footer className="flex flex-wrap gap-2 border-t border-outline-variant pt-gutter-md">
                  {project.homeStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-outline-variant bg-surface-container px-2.5 py-1 font-mono text-label-sm text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </footer>
              </article>
            </FloatingCard>
          ))}
        </div>
      </div>
    </section>
  );
}
