import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface PrintTextProps {
  text: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  delayMs?: number;
  durationMs?: number;
  immediate?: boolean;
  showCursor?: boolean;
}

export function PrintText({
  text,
  as = 'span',
  id,
  className = '',
  delayMs = 0,
  durationMs,
  immediate = false,
  showCursor = true,
}: PrintTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const effectiveDuration =
    durationMs ?? Math.min(850, Math.max(260, text.length * 14));

  const [charCount, setCharCount] = useState<number>(() =>
    prefersReducedMotion ? text.length : 0
  );
  const [isDone, setIsDone] = useState<boolean>(() => Boolean(prefersReducedMotion));

  const shouldStart = immediate || isInView;

  useEffect(() => {
    if (prefersReducedMotion) {
      setCharCount(text.length);
      setIsDone(true);
      return;
    }

    if (!shouldStart) {
      return;
    }

    let rafId = 0;
    let timeoutId = 0;

    timeoutId = window.setTimeout(() => {
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / effectiveDuration);
        const nextCount = Math.floor(progress * text.length);
        setCharCount(nextCount);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setCharCount(text.length);
          setIsDone(true);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(rafId);
    };
  }, [shouldStart, text, delayMs, effectiveDuration, prefersReducedMotion]);

  const Tag = as;
  const isInline = as === 'span';
  const isPrinting = shouldStart && !isDone && !prefersReducedMotion;
  const printedText = text.slice(0, charCount);

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`relative ${isInline ? 'inline-block' : 'block'} ${className}`}
    >
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {printedText}
        {showCursor && isPrinting && (
          <span className="inline-block w-[2px] h-[0.88em] align-middle ml-0.5 bg-primary-bright" />
        )}
      </span>
    </Tag>
  );
}

interface FloatingRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

export function FloatingReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 32,
  immediate = false,
}: FloatingRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.6,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function FloatingCard({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: FloatingCardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.98 }}
      animate={immediate ? { opacity: 1, y: 0, scale: 1 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={immediate ? undefined : { once: true, amount: 0.15 }}
      whileHover={{ y: -6 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`transition-shadow duration-300 hover:shadow-[0_22px_48px_-18px_rgba(158,27,36,0.34)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface FloatingPortraitProps {
  children: ReactNode;
  className?: string;
}

export function FloatingPortrait({
  children,
  className = '',
}: FloatingPortraitProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-full flex justify-center"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
