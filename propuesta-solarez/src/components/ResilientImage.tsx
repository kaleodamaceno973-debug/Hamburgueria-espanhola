import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-forest-mid text-ink-light-muted p-6 ${className}`}
      >
        <svg
          viewBox="0 0 120 80"
          className="w-24 h-16"
          aria-hidden="true"
          fill="none"
        >
          <circle cx="92" cy="20" r="10" fill="hsl(36 100% 64%)" />
          <path
            d="M12 66L36 30H86L62 66H12Z"
            fill="hsl(160 63% 8%)"
            stroke="hsl(101 69% 62%)"
            strokeWidth="2"
          />
          <path
            d="M24 48H74M49 30L25 66M66 30L42 66"
            stroke="hsl(101 69% 62% / 0.5)"
            strokeWidth="1.5"
          />
        </svg>
        <span className="text-xs font-medium text-center max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
