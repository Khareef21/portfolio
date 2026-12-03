import { PORTFOLIO_IMAGES, SOCIAL_LINKS } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { FloatingReveal, PrintText } from './MotionPrimitives';

interface HeroSectionProps {
  onExploreProjects: () => void;
}

export function HeroSection({ onExploreProjects }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-name"
      className="relative overflow-hidden border-b border-outline-variant bg-surface pt-gutter-xl pb-section"
    >
      {/* Subtle Crimson Radial Glow behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(158,27,36,0.28),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-6xl px-page-margin">
        {/* Giant Backdrop Wordmark + Cutout Portrait Stage */}
        <div className="relative flex flex-col items-center justify-center pt-gutter-md">
          <FloatingReveal immediate yOffset={16} delay={0.05} className="w-full">
            <p
              aria-hidden="true"
              className="pointer-events-none select-none text-center font-display text-display-backdrop-mobile md:text-display-backdrop font-black uppercase text-primary-bright opacity-90 leading-none tracking-tight"
            >
              PORTFOLIO
            </p>
          </FloatingReveal>

          {/* Portrait layered in front of giant PORTFOLIO text */}
          <div className="relative z-10 -mt-6 md:-mt-28 w-64 sm:w-80 md:w-96 flex justify-center">
            <EditorialImage
              src={PORTFOLIO_IMAGES.heroCutout}
              alt="Monochrome editorial portrait of Shaik Khareef"
              fallbackLabel="Shaik Khareef"
              variant="portrait"
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
            {/* Bottom gradient fade so portrait base integrates into obsidian surface */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface via-surface/80 to-transparent"
            />
          </div>
        </div>

        {/* Editorial 2-Column Foreground Overlay */}
        <div className="relative z-20 -mt-10 md:-mt-16 grid grid-cols-1 lg:grid-cols-12 items-end gap-gutter-xl">
          {/* Left: Script Greeting + Name + Bio + Actions */}
          <FloatingReveal
            immediate
            delay={0.12}
            yOffset={24}
            className="lg:col-span-5 flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-1">
              <PrintText
                as="span"
                text="Hello, I'm"
                immediate
                delayMs={80}
                durationMs={340}
                className="font-display italic text-headline-md text-primary-bright"
              />
              <PrintText
                as="h1"
                id="hero-name"
                text="Shaik Khareef"
                immediate
                delayMs={240}
                durationMs={420}
                className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance"
              />
              <PrintText
                as="p"
                text="Frontend Developer"
                immediate
                delayMs={460}
                durationMs={380}
                className="font-headline text-headline-md text-secondary uppercase"
              />
            </div>

            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Computer Science student focused on AI &amp; ML, working on
              frontend engineering. I care about clear interfaces, accessible
              interactions, and code other engineers can maintain.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreProjects();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary transition-all duration-state-change ease-state-change hover:bg-primary-bright hover:text-on-primary-bright hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg uppercase">
                  Explore Projects
                </span>
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>

              <a
                href={SOCIAL_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container-low px-5 py-3 text-on-surface transition-all duration-state-change ease-state-change hover:border-secondary hover:text-secondary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg uppercase">
                  GitHub
                </span>
              </a>

              <a
                href={SOCIAL_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline bg-surface-container-low px-5 py-3 text-on-surface transition-all duration-state-change ease-state-change hover:border-secondary hover:text-secondary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg uppercase">
                  LinkedIn
                </span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2 text-on-surface-variant">
              <span
                className="material-symbols-outlined text-title-md text-primary-bright"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="font-mono text-label-sm uppercase tabular-nums">
                Based in Hyderabad, India · B.Tech CSE (AI &amp; ML) · 2028
              </span>
            </div>
          </FloatingReveal>

          {/* Right: Statement + 3 Editorial Plus Highlights */}
          <FloatingReveal
            immediate
            delay={0.22}
            yOffset={24}
            className="lg:col-span-4 lg:col-start-9 flex flex-col gap-gutter-lg border-t lg:border-t-0 lg:border-l border-outline-variant pt-gutter-lg lg:pt-0 lg:pl-gutter-xl"
          >
            <div className="flex items-start gap-gutter-md">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-outline text-secondary">
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  spark
                </span>
              </span>
              <PrintText
                as="p"
                text="I build interfaces that turn ideas into useful products."
                immediate
                delayMs={350}
                durationMs={550}
                className="font-body text-body-lg text-on-surface text-pretty"
              />
            </div>

            <ul className="flex flex-col gap-3 border-t border-outline-variant pt-gutter-md">
              <li className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-md text-primary-bright"
                  aria-hidden="true"
                >
                  add
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Clear, Maintainable Components
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-md text-primary-bright"
                  aria-hidden="true"
                >
                  add
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  Accessible Interactions by Default
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-title-md text-primary-bright"
                  aria-hidden="true"
                >
                  add
                </span>
                <span className="font-body text-body-md text-on-surface-variant">
                  AI &amp; Full-Stack Product Delivery
                </span>
              </li>
            </ul>
          </FloatingReveal>
        </div>
      </div>
    </section>
  );
}
