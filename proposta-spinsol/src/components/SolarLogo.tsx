interface SolarLogoProps {
  variant?: 'dark-text' | 'light-text';
  className?: string;
}

export function SolarLogo({
  variant = 'dark-text',
  className = '',
}: SolarLogoProps) {
  return (
    <span
      className={`inline-flex items-baseline font-display uppercase tracking-[-0.04em] select-none whitespace-nowrap ${className}`}
    >
      <span className="solar-logo-gradient font-medium">SOLAR</span>
      <span
        className={`font-medium ${
          variant === 'light-text' ? 'text-white' : 'text-[#131313]'
        }`}
      >
        ENERGY
      </span>
    </span>
  );
}
