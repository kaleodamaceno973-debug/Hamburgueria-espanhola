/**
 * Logo de SOLAREZ ENERGY redibujado en vector (rosa de los vientos naranja,
 * "SOLAREZ" dorado con tejado sobre la O y "ENERGY" bajo una línea).
 * Así se ve nítido en cualquier tamaño.
 */
const ORANGE = '#e0631c';
const GOLD_A = '#f0b445';
const GOLD_B = '#d88a2b';

function starPath(cx: number, cy: number, tips: number, R: number, r: number, rot = -Math.PI / 2) {
  const pts: string[] = [];
  for (let i = 0; i < tips * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = rot + (i * Math.PI) / tips;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(2)},${(cy + Math.sin(a) * rad).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
}

/** Rosa de los vientos: estrella exterior de 16 puntas + brújula interior de 8. */
export function CompassMark({ className = '', letters = true }: { className?: string; letters?: boolean }) {
  // Brújula interior: 4 puntas largas y 4 cortas
  const inner: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 8;
    const rad = i % 4 === 0 ? 30 : i % 2 === 0 ? 19 : 5.5;
    inner.push(`${(60 + Math.cos(a) * rad).toFixed(2)},${(60 + Math.sin(a) * rad).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d={starPath(60, 60, 16, 44, 33)} fill="none" stroke={ORANGE} strokeWidth="3" strokeLinejoin="miter" />
      <path d={`M${inner.join('L')}Z`} fill={ORANGE} stroke={ORANGE} strokeWidth="1" strokeLinejoin="round" />
      <circle cx="60" cy="60" r="2.2" fill="#0b0b0c" />
      {letters && (
        <g fill={GOLD_A} fontFamily="Sora, sans-serif" fontWeight="700" fontSize="11" textAnchor="middle">
          <text x="60" y="9">N</text>
          <text x="60" y="119">S</text>
          <text x="114" y="64">E</text>
          <text x="6" y="64">O</text>
        </g>
      )}
    </svg>
  );
}

/** Logo horizontal para el menú: rosa de los vientos + SOLAREZ / ENERGY. */
export function SolarezLogo({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <CompassMark letters={false} className={compact ? 'h-8 w-8' : 'h-9 w-9 sm:h-10 sm:w-10'} />
      <span className="flex flex-col leading-none">
        <span
          className="font-display font-extrabold tracking-[0.06em] text-[17px] sm:text-[19px]"
          style={{ backgroundImage: `linear-gradient(180deg, ${GOLD_A}, ${GOLD_B})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
        >
          SOLAREZ
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className="h-[2px] flex-1 rounded-full" style={{ background: ORANGE }} />
          <span className="font-display text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.32em]" style={{ color: GOLD_A }}>
            ENERGY
          </span>
        </span>
      </span>
    </span>
  );
}

/** Logo grande apilado (pantalla de entrada): brújula + nombre. */
export function SolarezLogoStacked({ className = '' }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center ${className}`}>
      <span className="relative inline-flex items-center">
        {/* Rayos de sol a la izquierda */}
        <svg viewBox="0 0 40 40" className="mr-2 h-9 w-9 sm:h-11 sm:w-11" aria-hidden="true">
          <g stroke={ORANGE} strokeWidth="3" strokeLinecap="round">
            <path d="M28 4v8M28 28v8M4 20h12M10 9l5 5M10 31l5-5" />
          </g>
        </svg>
        <span
          className="relative font-display font-extrabold tracking-[0.06em] text-[clamp(2.2rem,8vw,4.2rem)] leading-none"
          style={{ backgroundImage: `linear-gradient(180deg, ${GOLD_A}, ${GOLD_B})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
        >
          SOLAREZ
          {/* Tejado sobre la O */}
          <svg viewBox="0 0 40 16" className="absolute left-[15%] -top-[22%] w-[17%]" aria-hidden="true">
            <path d="M3 14 20 3l17 11" fill="none" stroke={ORANGE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      <span className="mt-2 h-[3px] w-[38%] rounded-full" style={{ background: ORANGE }} />
      <span className="mt-2 font-display text-[clamp(0.8rem,2.2vw,1.1rem)] font-bold tracking-[0.35em]" style={{ color: GOLD_A }}>
        ENERGY
      </span>
    </span>
  );
}
