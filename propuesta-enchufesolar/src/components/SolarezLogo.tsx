/**
 * Logo provisional de EnchufeSolar (vector): un sol con un enchufe dentro.
 * Se sustituye fácilmente por el logo oficial cuando la empresa lo facilite.
 * (Se mantienen los nombres de exportación para no tocar el resto del código.)
 */
const GREEN = '#86e05b';
const AMBER = '#ffb547';
const DARK = '#08231a';

/** Marca: sol con rayos + enchufe. */
export function CompassMark({ className = '' }: { className?: string; letters?: boolean }) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const r1 = 41, r2 = i % 2 === 0 ? 55 : 50;
    return (
      <line
        key={i}
        x1={60 + Math.cos(a) * r1}
        y1={60 + Math.sin(a) * r1}
        x2={60 + Math.cos(a) * r2}
        y2={60 + Math.sin(a) * r2}
        stroke={AMBER}
        strokeWidth={i % 2 === 0 ? 5 : 3.5}
        strokeLinecap="round"
      />
    );
  });
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {rays}
      <circle cx="60" cy="60" r="34" fill={GREEN} />
      <circle cx="60" cy="60" r="34" fill="url(#es-shine)" />
      <defs>
        <radialGradient id="es-shine" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Enchufe */}
      <rect x="49" y="35" width="6" height="13" rx="2.5" fill={DARK} />
      <rect x="65" y="35" width="6" height="13" rx="2.5" fill={DARK} />
      <path d="M42 47h36v9c0 10-8 17-18 17s-18-7-18-17z" fill={DARK} />
      <path d="M60 73v8c0 6 4 8 9 8" fill="none" stroke={DARK} strokeWidth="5" strokeLinecap="round" />
      {/* Rayo */}
      <path d="M62 51l-8 11h6l-3 8 9-12h-6z" fill={AMBER} />
    </svg>
  );
}

function Wordmark({ size }: { size: string }) {
  return (
    <span className={`font-display font-extrabold tracking-[-0.02em] leading-none ${size}`}>
      <span className="text-ink-light">Enchufe</span>
      <span style={{ backgroundImage: `linear-gradient(100deg, ${GREEN}, ${AMBER})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
        Solar
      </span>
    </span>
  );
}

/** Logo horizontal (menú). */
export function SolarezLogo({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <CompassMark className={compact ? 'h-8 w-8' : 'h-9 w-9 sm:h-10 sm:w-10'} />
      <Wordmark size="text-[19px] sm:text-[22px]" />
    </span>
  );
}

/** Logo grande (pantalla de entrada y pie). */
export function SolarezLogoStacked({ className = '' }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center ${className}`}>
      <Wordmark size="text-[clamp(2.4rem,9vw,4.4rem)]" />
      <span className="mt-3 font-display text-[clamp(0.7rem,2vw,0.95rem)] font-semibold uppercase tracking-[0.35em] text-ink-light/60">
        Autoconsumo fotovoltaico
      </span>
    </span>
  );
}
