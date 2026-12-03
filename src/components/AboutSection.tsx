import { ABOUT_PARAGRAPHS } from '../data/portfolioData';
import { FloatingReveal, PrintText } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-outline-variant py-section"
    >
      <div className="mx-auto max-w-6xl px-page-margin flex flex-col gap-gutter-lg">
        <FloatingReveal
          yOffset={20}
          className="flex items-center gap-2 border-b border-outline-variant pb-gutter-md"
        >
          <PrintText
            as="h2"
            id="about-heading"
            text="About Me"
            durationMs={380}
            className="font-mono text-label-sm uppercase text-secondary tracking-widest"
          />
          <span
            className="material-symbols-outlined text-title-md text-primary-bright"
            aria-hidden="true"
          >
            add
          </span>
        </FloatingReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <FloatingReveal key={index} delay={index * 0.12} yOffset={24}>
              <PrintText
                as="p"
                text={paragraph}
                delayMs={index * 150 + 120}
                durationMs={750}
                showCursor={false}
                className="font-body text-body-md text-on-surface-variant text-pretty"
              />
            </FloatingReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
