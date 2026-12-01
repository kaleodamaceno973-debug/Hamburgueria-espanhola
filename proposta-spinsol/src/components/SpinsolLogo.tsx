interface SpinsolLogoProps {
  variant?: 'color' | 'white';
  className?: string;
}

export function SpinsolLogo({
  variant = 'color',
  className = '',
}: SpinsolLogoProps) {
  const isWhite = variant === 'white';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      {/* Rising yellow sun over blue solar panel mark */}
      <svg
        viewBox="0 0 48 44"
        className="h-9 w-10 shrink-0"
        aria-hidden="true"
        fill="none"
      >
        {/* Rising Sun */}
        <circle cx="24" cy="14" r="9.5" fill="#F8D500" />
        {/* Sun subtle rays */}
        <path
          d="M24 1V3.5M12.5 5.5L14.5 7.5M35.5 5.5L33.5 7.5"
          stroke="#F8D500"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Blue Solar Panel Horizon */}
        <path
          d="M6 39L14 21H34L42 39H6Z"
          fill={isWhite ? '#FFFFFF' : '#0242C0'}
          stroke={isWhite ? '#F8D500' : '#0242C0'}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Panel Cell Grid Lines */}
        <path
          d="M10.5 30H37.5M24 21V39M17.5 21L13.5 39M30.5 21L34.5 39"
          stroke={isWhite ? '#0242C0' : '#FFF6CC'}
          strokeWidth="1.4"
          strokeOpacity={isWhite ? '0.8' : '0.85'}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold text-xl tracking-tight ${
            isWhite ? 'text-white' : 'text-[#0242C0]'
          }`}
        >
          Spinsol
        </span>
        <span
          className={`font-sans font-bold text-[11px] uppercase tracking-[0.22em] mt-0.5 ${
            isWhite ? 'text-[#F8D500]' : 'text-[#0242C0]'
          }`}
        >
          Project
        </span>
      </span>
    </span>
  );
}
