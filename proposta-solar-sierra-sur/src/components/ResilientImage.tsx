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
        className={`flex flex-col items-center justify-center gap-3 bg-[#16261C] text-white p-6 ${className}`}
      >
        <svg
          viewBox="0 0 120 80"
          className="w-24 h-16"
          aria-hidden="true"
          fill="none"
        >
          <circle cx="88" cy="22" r="10" fill="#F59E0B" />
          <path
            d="M12 66L38 30H84L58 66H12Z"
            fill="#0E1712"
            stroke="#F59E0B"
            strokeWidth="2"
          />
        </svg>
        <span className="text-xs font-medium text-center text-stone-200 max-w-xs">
          {alt}
        </span>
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
