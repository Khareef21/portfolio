import { useState } from 'react';
import { LAB_OPPORTUNITIES, LabStatus } from '../data/portfolioData';
import { FloatingCard, FloatingReveal, PrintText } from './MotionPrimitives';

type LabFilter = 'All' | LabStatus;

const FILTER_OPTIONS: { value: LabFilter; label: string }[] = [
  { value: 'All', label: `All (${LAB_OPPORTUNITIES.length})` },
  {
    value: 'Open',
    label: `Open (${LAB_OPPORTUNITIES.filter((o) => o.status === 'Open').length})`,
  },
  {
    value: 'Closed',
    label: `Closed (${LAB_OPPORTUNITIES.filter((o) => o.status === 'Closed').length})`,
  },
  {
    value: 'Draft',
    label: `Draft (${LAB_OPPORTUNITIES.filter((o) => o.status === 'Draft').length})`,
  },
];

export function LabSection() {
  const [activeFilter, setActiveFilter] = useState<LabFilter>('All');

  const visibleOpportunities =
    activeFilter === 'All'
      ? LAB_OPPORTUNITIES
      : LAB_OPPORTUNITIES.filter((item) => item.status === activeFilter);

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="border-b border-outline-variant py-section"
    >
      <div className="mx-auto max-w-6xl px-page-margin flex flex-col gap-gutter-lg">
        <FloatingReveal
          yOffset={20}
          className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md"
        >
          <div className="flex items-center gap-2">
            <PrintText
              as="h2"
              id="lab-heading"
              text="UI Engineering Lab"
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
          <PrintText
            as="span"
            text="Sample Data · Interactive Filter Demo"
            delayMs={180}
            durationMs={460}
            showCursor={false}
            className="font-mono text-label-sm uppercase text-on-surface-variant"
          />
        </FloatingReveal>

        <FloatingReveal
          delay={0.08}
          yOffset={20}
          className="flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <PrintText
            as="p"
            text="A live demonstration of accessible keyboard filtering, clear state transitions, and tabular alignment using OpportunityHub sample listings."
            delayMs={140}
            durationMs={620}
            showCursor={false}
            className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty"
          />

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter opportunities by status"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.value)}
                  className={`rounded-sm border px-3 py-1.5 font-mono text-label-sm uppercase transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0 cursor-pointer ${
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

        <div className="sr-only" aria-live="polite">
          Showing {visibleOpportunities.length} opportunities for filter{' '}
          {activeFilter}.
        </div>

        <FloatingCard delay={0.14} className="rounded-md">
          <div className="overflow-x-auto rounded-md border border-outline-variant bg-surface-container-low">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container">
                  <th className="px-gutter-lg py-gutter-md font-mono text-label-sm uppercase text-secondary">
                    Opportunity
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-mono text-label-sm uppercase text-secondary">
                    Category
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-mono text-label-sm uppercase text-secondary">
                    Status
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-mono text-label-sm uppercase text-secondary text-right">
                    Deadline
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleOpportunities.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-surface-container transition-colors duration-state-change ease-state-change"
                  >
                    <td className="px-gutter-lg py-gutter-md font-title text-title-md text-on-surface">
                      {item.opportunity}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md text-on-surface-variant">
                      {item.category}
                    </td>
                    <td className="px-gutter-lg py-gutter-md">
                      {item.status === 'Open' && (
                        <span className="inline-flex rounded-full bg-primary-container px-2.5 py-0.5 font-mono text-label-sm text-on-primary-container uppercase">
                          Open
                        </span>
                      )}
                      {item.status === 'Closed' && (
                        <span className="inline-flex rounded-full border border-outline bg-surface-container px-2.5 py-0.5 font-mono text-label-sm text-on-surface-variant uppercase">
                          Closed
                        </span>
                      )}
                      {item.status === 'Draft' && (
                        <span className="inline-flex rounded-full bg-secondary-container px-2.5 py-0.5 font-mono text-label-sm text-on-secondary-container uppercase">
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-md text-on-surface-variant text-right tabular-nums">
                      {item.deadline}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FloatingCard>
      </div>
    </section>
  );
}
