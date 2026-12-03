import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'landscape' | 'portrait';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Visual Asset',
  variant = 'landscape',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container border border-outline-variant text-center p-4 ${
          variant === 'portrait' ? 'aspect-square' : 'aspect-video'
        } ${className}`}
      >
        <span
          className="material-symbols-outlined text-title-lg text-primary-bright"
          aria-hidden="true"
        >
          {variant === 'portrait' ? 'person' : 'deployed_code'}
        </span>
        <span className="font-mono text-label-sm uppercase text-secondary">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
