import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'The Black House',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-dark-surface-container-lowest ${className}`}
      >
        <div className="flex flex-col items-center gap-2 text-dark-on-surface-variant/70 px-4 text-center">
          <span className="material-symbols-outlined text-3xl text-crimson" aria-hidden="true">
            fitness_center
          </span>
          <span className="font-headline text-label-sm uppercase tracking-wider">
            {fallbackTitle}
          </span>
        </div>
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
