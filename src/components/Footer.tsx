import { PORTFOLIO_IMAGES, SOCIAL_LINKS } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { FloatingReveal, PrintText } from './MotionPrimitives';

interface FooterProps {
  footerId?: string;
}

export function Footer({ footerId }: FooterProps) {
  return (
    <footer id={footerId} className="bg-surface-container-low">
      <FloatingReveal
        yOffset={24}
        className="mx-auto max-w-6xl px-page-margin py-section grid grid-cols-1 md:grid-cols-12 items-center gap-gutter-xl"
      >
        <div className="md:col-span-4 flex flex-col gap-2">
          <PrintText
            as="h2"
            text="Let's Build Something"
            durationMs={420}
            className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface leading-tight"
          />
          <PrintText
            as="span"
            text="Meaningful"
            delayMs={220}
            durationMs={340}
            className="font-display italic text-headline-lg-mobile md:text-headline-lg text-primary-bright"
          />
        </div>

        <div className="md:col-span-4 flex flex-col items-start gap-gutter-md">
          <PrintText
            as="span"
            text="Open to Frontend & AI Internships"
            delayMs={120}
            durationMs={400}
            showCursor={false}
            className="font-mono text-label-sm uppercase text-secondary"
          />
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Let&apos;s build something clear, accessible, and reliable together.
          </p>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary transition-all duration-state-change ease-state-change hover:bg-primary-bright hover:text-on-primary-bright hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg uppercase">
              Send Me a Message
            </span>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              spark
            </span>
          </a>
        </div>

        <div className="md:col-span-4 flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="flex items-center gap-2 font-mono text-label-sm text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md text-primary-bright"
                aria-hidden="true"
              >
                mail
              </span>
              <span>{SOCIAL_LINKS.email}</span>
            </a>
            <a
              href={SOCIAL_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-label-sm text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md text-primary-bright"
                aria-hidden="true"
              >
                code
              </span>
              <span>{SOCIAL_LINKS.githubLabel}</span>
            </a>
            <div className="flex items-center gap-2 font-mono text-label-sm text-on-surface-variant">
              <span
                className="material-symbols-outlined text-title-md text-primary-bright"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{SOCIAL_LINKS.location}</span>
            </div>
          </div>

          <EditorialImage
            src={PORTFOLIO_IMAGES.footerPortrait}
            alt="Shaik Khareef portrait"
            fallbackLabel="SK"
            variant="portrait"
            className="h-24 w-24 shrink-0 rounded-sm object-cover border border-outline-variant"
          />
        </div>
      </FloatingReveal>

      <div className="border-t border-outline-variant bg-primary-container/50 py-gutter-md text-center">
        <span className="font-mono text-label-sm uppercase text-on-primary-container tracking-widest">
          Thank You for Visiting + Shaik Khareef · Class of 2028
        </span>
      </div>
    </footer>
  );
}
