interface SierraSurLogoProps {
  tone?: 'dark' | 'light';
  large?: boolean;
}

export function SierraSurLogo({ tone = 'dark', large = false }: SierraSurLogoProps) {
  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 48 48"
        className={large ? 'w-12 h-12 shrink-0' : 'w-9 h-9 sm:w-10 sm:h-10 shrink-0'}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={isLight ? '#16261C' : '#0E1712'}
          stroke="rgba(245,158,11,0.3)"
          strokeWidth="1.2"
        />
        <circle cx="31" cy="15" r="6.5" fill="#F59E0B" />
        <path
          d="M7 33L16 20L24 27L31 21L41 33H7Z"
          fill="#253D2E"
          stroke="#F59E0B"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M11 37H37M14 40.5H34"
          stroke="#D97706"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${
            large ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'
          } ${isLight ? 'text-white' : 'text-[#16261C]'}`}
        >
          SOLAR <span className="text-[#F59E0B]">SIERRA SUR</span>
        </span>
        <span
          className={`font-sans font-bold uppercase tracking-[0.18em] mt-1 ${
            large ? 'text-[10.5px]' : 'text-[9px]'
          } ${isLight ? 'text-stone-300/90' : 'text-[#4A554E]'}`}
        >
          Alcalá la Real · +18 Años
        </span>
      </span>
    </span>
  );
}
