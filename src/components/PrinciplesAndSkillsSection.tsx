import { ENGINEERING_PRINCIPLES, SKILL_GROUPS } from '../data/portfolioData';
import { FloatingCard, FloatingReveal, PrintText } from './MotionPrimitives';

export function PrinciplesAndSkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-outline-variant py-section"
    >
      <div className="mx-auto max-w-6xl px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left: How I Build (01-04 Principles) */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <FloatingReveal
            yOffset={20}
            className="flex items-center gap-2 border-b border-outline-variant pb-gutter-md"
          >
            <PrintText
              as="h2"
              id="skills-heading"
              text="Engineering Principles"
              durationMs={420}
              className="font-mono text-label-sm uppercase text-secondary tracking-widest"
            />
            <span
              className="material-symbols-outlined text-title-md text-primary-bright"
              aria-hidden="true"
            >
              add
            </span>
          </FloatingReveal>

          <ol className="flex flex-col gap-gutter-lg">
            {ENGINEERING_PRINCIPLES.map((principle, idx) => {
              const isLast = idx === ENGINEERING_PRINCIPLES.length - 1;
              return (
                <FloatingReveal
                  key={principle.index}
                  delay={idx * 0.08}
                  yOffset={22}
                >
                  <li
                    className={`grid grid-cols-12 gap-gutter-md ${
                      isLast ? '' : 'border-b border-outline-variant pb-gutter-md'
                    }`}
                  >
                    <span className="col-span-2 font-mono text-title-lg text-primary-bright tabular-nums">
                      {principle.index}
                    </span>
                    <div className="col-span-10 flex flex-col gap-1">
                      <PrintText
                        as="h3"
                        text={principle.title}
                        delayMs={idx * 90 + 100}
                        durationMs={360}
                        className="font-title text-title-md text-on-surface uppercase"
                      />
                      <PrintText
                        as="p"
                        text={principle.description}
                        delayMs={idx * 90 + 200}
                        durationMs={520}
                        showCursor={false}
                        className="font-body text-body-md text-on-surface-variant text-pretty"
                      />
                    </div>
                  </li>
                </FloatingReveal>
              );
            })}
          </ol>
        </div>

        {/* Right: Detailed Skills Breakdown */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <FloatingReveal
            yOffset={20}
            className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md"
          >
            <div className="flex items-center gap-2">
              <PrintText
                as="h2"
                text="Skills Breakdown"
                durationMs={400}
                className="font-mono text-label-sm uppercase text-secondary tracking-widest"
              />
              <span
                className="material-symbols-outlined text-title-md text-primary-bright"
                aria-hidden="true"
              >
                add
              </span>
            </div>
            <PrintText
              as="span"
              text="Production Stack & Active Learning"
              delayMs={180}
              durationMs={440}
              showCursor={false}
              className="font-mono text-label-sm uppercase text-on-surface-variant"
            />
          </FloatingReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
            {SKILL_GROUPS.map((group, idx) => (
              <FloatingCard
                key={group.code}
                delay={idx * 0.1}
                className="h-full rounded-md"
              >
                <div className="h-full flex flex-col justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-lg">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <PrintText
                        as="span"
                        text={group.code}
                        delayMs={idx * 90 + 120}
                        durationMs={340}
                        className={`font-mono text-label-sm uppercase ${
                          group.badgeVariant === 'primary'
                            ? 'text-primary-bright'
                            : 'text-secondary'
                        }`}
                      />
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-label-sm uppercase ${
                          group.badgeVariant === 'primary'
                            ? 'bg-primary-container text-on-primary-container'
                            : 'bg-secondary-container text-on-secondary-container'
                        }`}
                      >
                        {group.badge}
                      </span>
                    </div>
                    <PrintText
                      as="p"
                      text={group.description}
                      delayMs={idx * 90 + 220}
                      durationMs={500}
                      showCursor={false}
                      className="font-body text-body-md text-on-surface-variant text-pretty"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-outline-variant pt-gutter-md">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-sm border border-outline-variant px-3 py-1 font-mono text-label-sm ${
                          group.mutedItems
                            ? 'bg-surface text-on-surface-variant'
                            : 'bg-surface-container text-on-surface'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
