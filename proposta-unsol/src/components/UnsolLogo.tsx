interface UnsolLogoProps {
  tone?: 'dark' | 'light';
  compact?: boolean;
}

export function UnsolLogo({ tone = 'dark', compact = false }: UnsolLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 44 44"
        className={compact ? 'w-8 h-8 shrink-0' : 'w-9 h-9 sm:w-10 sm:h-10 shrink-0'}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="40"
          height="40"
          rx="10"
          fill={isLightText ? '#131C2B' : '#0F172A'}
        />
        <circle cx="29" cy="14" r="6" fill="#E58E26" />
        <path
          d="M29 5.5V7.5M37.5 14H35.5M35 8L33.5 9.5"
          stroke="#F5B041"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M8 33L16.5 21.5H31.5L23 33H8Z"
          fill="#1E293B"
          stroke="#E58E26"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 27.2H27M21.5 21.5L14.5 33M26.5 21.5L19.5 33"
          stroke="#F5B041"
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-lg sm:text-xl ${
            isLightText ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          UNSOL<span className="text-[#E58E26]">.</span>
        </span>
        <span
          className={`text-[10px] font-sans font-bold uppercase tracking-[0.22em] mt-0.5 ${
            isLightText ? 'text-slate-300' : 'text-[#475569]'
          }`}
        >
          Gestión Solar
        </span>
      </span>
    </span>
  );
}
