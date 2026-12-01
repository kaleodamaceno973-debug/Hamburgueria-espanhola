/**
 * Logo de EnchufeSolar redibujado en vector: "enchufe" en gris y "solar" en naranja,
 * con la "o" convertida en un enchufe (como en su web). Nítido a cualquier tamaño.
 * (Se mantienen los nombres de exportación para no tocar el resto del código.)
 */
const GREY = '#8f8a8e';
const ORANGE_A = '#ff7a1a';
const ORANGE_B = '#ff5a1f';
const GOLD = '#f0a512';

/** La "o" con enchufe: aro + clavija con cable hacia abajo. */
export function PlugO({ className = '', color = ORANGE_B }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 52" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="13" fill="none" stroke={color} strokeWidth="7" />
      <path d="M11 30h18v7a9 9 0 0 1-18 0z" fill={GOLD} />
      <rect x="14" y="44" width="4" height="7" rx="1.5" fill={GOLD} />
      <rect x="22" y="44" width="4" height="7" rx="1.5" fill={GOLD} />
    </svg>
  );
}

/** Marca grande (pantalla de entrada). */
export function CompassMark({ className = '' }: { className?: string; letters?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="es-o" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={ORANGE_A} />
          <stop offset="100%" stopColor={ORANGE_B} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="50" r="30" fill="none" stroke="url(#es-o)" strokeWidth="15" />
      <path d="M39 76h42v14a21 21 0 0 1-42 0z" fill={GOLD} />
      <rect x="47" y="104" width="8" height="14" rx="3" fill={GOLD} />
      <rect x="65" y="104" width="8" height="14" rx="3" fill={GOLD} />
    </svg>
  );
}

function Wordmark({ size }: { size: string }) {
  const orange = { backgroundImage: `linear-gradient(180deg, ${ORANGE_A}, ${ORANGE_B})`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } as const;
  return (
    <span className={`inline-flex items-baseline font-display font-extrabold lowercase tracking-[-0.045em] leading-none ${size}`}>
      <span style={{ color: GREY }}>enchufe</span>
      <span style={orange}>s</span>
      <PlugO className="mx-[0.01em] h-[0.78em] w-[0.6em] self-center translate-y-[0.14em]" />
      <span style={orange}>lar</span>
    </span>
  );
}

/** Logo horizontal (menú). */
export function SolarezLogo({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Wordmark size={compact ? 'text-[22px]' : 'text-[24px] sm:text-[28px]'} />
    </span>
  );
}

/** Logo grande (pantalla de entrada y pie). */
export function SolarezLogoStacked({ className = '' }: { className?: string }) {
  return (
    <span className={`flex flex-col items-center ${className}`}>
      <Wordmark size="text-[clamp(2.6rem,11vw,5rem)]" />
    </span>
  );
}

/** Submarcas de servicio: "solar" + home, "club" + solar, "in" + mo + VE… */
export function SubBrand({ name }: { name: string }) {
  const orange = { color: ORANGE_B };
  const light = 'font-light text-[#9a9599]';
  const map: Record<string, [string, string, boolean]> = {
    // [parte naranja, parte gris, naranja delante]
    solarhome: ['solar', 'home', true],
    solarbusiness: ['solar', 'business', true],
    solarPPA: ['solar', 'PPA', true],
    solarstorage: ['solar', 'storage', true],
    solarsafe: ['solar', 'safe', true],
    clubsolar: ['solar', 'club', false],
    energymanager: ['energy', 'manager', true],
    ecoheat: ['eco', 'heat', true],
    inmoVE: ['moVE', 'in', false],
  };
  const [o, g, first] = map[name] ?? [name, '', true];
  const O = <span className="font-extrabold" style={orange}>{o}</span>;
  const G = <span className={light}>{g}</span>;
  return (
    <p className="mb-1.5 font-display text-[22px] leading-none tracking-[-0.03em]" aria-label={name}>
      {first ? <>{O}{G}</> : <>{G}{O}</>}
    </p>
  );
}
