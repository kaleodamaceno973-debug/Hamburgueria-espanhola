interface InaaLogoProps {
  tone?: 'dark' | 'light';
}

export function InaaLogo({ tone = 'dark' }: InaaLogoProps) {
  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 42 42"
        className="w-9 h-9 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="38"
          height="38"
          rx="10"
          fill={isLight ? '#06281E' : '#0A3D2E'}
        />
        <circle cx="28" cy="14" r="5.5" fill="#EAB308" />
        <path
          d="M9 28C14 21 20 18 28 19.5C22 24.5 18 29 12 31.5C10.5 30.5 9.5 29.2 9 28Z"
          fill="#22C55E"
        />
        <path
          d="M11 32H31"
          stroke="#EAB308"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-xl ${
            isLight ? 'text-white' : 'text-[#0A3D2E]'
          }`}
        >
          INAA<span className="text-[#EAB308]">.</span>
        </span>
        <span
          className={`text-[9.5px] font-sans font-bold uppercase tracking-[0.2em] mt-0.5 ${
            isLight ? 'text-emerald-200/80' : 'text-[#475569]'
          }`}
        >
          Energía Solar
        </span>
      </span>
    </span>
  );
}
