import { useState } from 'react';
import { cn } from '@/src/lib/cn';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  loading?: 'eager' | 'lazy';
}

export function ClinicImage({
  src,
  alt,
  className,
  imgClassName,
  fallbackTitle,
  fetchPriority = 'auto',
  loading = 'lazy',
}: ClinicImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-turquoise-soft via-canvas to-rose-soft/60 p-6 text-center text-ink',
          className,
        )}
      >
        <svg viewBox="0 0 64 64" className="h-10 w-10 text-turquoise" fill="none" aria-hidden="true">
          <path d="M31 29C22 26 11 19 9 9C19 9 28 16 31 29Z" fill="currentColor" opacity="0.7" />
          <path d="M33 29C36 14 46 6 57 8C53 20 44 27 33 29Z" fill="#C96883" opacity="0.6" />
          <path d="M31 33C22 34 14 40 12 49C21 48 28 42 31 33Z" fill="#C96883" opacity="0.5" />
          <path d="M33 33C40 34 47 39 48 48C40 48 34 42 33 33Z" fill="currentColor" opacity="0.5" />
        </svg>
        <p className="font-display text-lg font-medium">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-surface', className)}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        fetchPriority={fetchPriority}
        loading={loading}
        onError={() => setFailed(true)}
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </div>
  );
}
