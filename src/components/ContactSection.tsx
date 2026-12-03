import { FormEvent, useState } from 'react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { FloatingCard, FloatingReveal, PrintText } from './MotionPrimitives';

interface FormStatus {
  type: 'idle' | 'error' | 'success';
  message: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>({ type: 'idle', message: '' });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (
      !trimmedName ||
      !trimmedEmail ||
      !trimmedEmail.includes('@') ||
      !trimmedMsg
    ) {
      setStatus({
        type: 'error',
        message: 'Please complete your name, a valid email, and a message.',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: `Message ready — thank you, ${trimmedName}.`,
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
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
              id="contact-heading"
              text="Contact"
              durationMs={360}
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
            text="Open to Frontend & AI Internships"
            delayMs={160}
            durationMs={420}
            showCursor={false}
            className="font-mono text-label-sm uppercase text-on-surface-variant"
          />
        </FloatingReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Editorial Intro & Direct Channels */}
          <FloatingReveal
            delay={0.08}
            yOffset={24}
            className="lg:col-span-5 flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-2">
              <PrintText
                as="span"
                text="Get in touch"
                delayMs={100}
                durationMs={350}
                className="font-display italic text-headline-md text-primary-bright"
              />
              <PrintText
                as="h3"
                text="Start a Conversation"
                delayMs={240}
                durationMs={440}
                className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface text-balance"
              />
            </div>

            <PrintText
              as="p"
              text="I'm looking for a frontend engineering or AI product internship where I can contribute to real products and learn from experienced engineers."
              delayMs={320}
              durationMs={600}
              showCursor={false}
              className="font-body text-body-md text-on-surface-variant text-pretty"
            />

            <div className="flex flex-col gap-3 border-t border-outline-variant pt-gutter-lg">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center gap-3 font-mono text-label-sm text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change"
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
                className="flex items-center gap-3 font-mono text-label-sm text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-md text-primary-bright"
                  aria-hidden="true"
                >
                  code
                </span>
                <span>{SOCIAL_LINKS.githubLabel}</span>
              </a>
              <a
                href={SOCIAL_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-mono text-label-sm text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change"
              >
                <span
                  className="material-symbols-outlined text-title-md text-primary-bright"
                  aria-hidden="true"
                >
                  work
                </span>
                <span>{SOCIAL_LINKS.linkedinLabel}</span>
              </a>
            </div>
          </FloatingReveal>

          {/* Right: Contact Form */}
          <FloatingCard
            delay={0.16}
            className="lg:col-span-7 rounded-md border border-outline-variant bg-surface-container-low p-gutter-xl"
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-gutter-lg"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-label-sm uppercase text-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-sm border border-outline bg-surface-container px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary-bright focus:outline-none focus:ring-1 focus:ring-primary-bright"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-label-sm uppercase text-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="rounded-sm border border-outline bg-surface-container px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary-bright focus:outline-none focus:ring-1 focus:ring-primary-bright"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-label-sm uppercase text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or project..."
                  className="rounded-sm border border-outline bg-surface-container px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary-bright focus:outline-none focus:ring-1 focus:ring-primary-bright"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary transition-all duration-state-change ease-state-change hover:bg-primary-bright hover:text-on-primary-bright hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-lg uppercase">
                    Send Message
                  </span>
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    send
                  </span>
                </button>

                {status.type !== 'idle' && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`font-mono text-label-sm ${
                      status.type === 'error'
                        ? 'text-primary-bright'
                        : 'text-secondary'
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </FloatingCard>
        </div>
      </div>
    </section>
  );
}
