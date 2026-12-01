import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  children: ReactNode;
  type?: 'button' | 'submit';
  showArrow?: boolean;
}

export function MagneticButton({
  href,
  onClick,
  target,
  rel,
  variant = 'primary',
  className = '',
  children,
  type = 'button',
  showArrow = true,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const baseStyles =
    'group relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[22px] font-display text-sm sm:text-base font-semibold tracking-tight transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime';

  const variantStyles =
    variant === 'primary'
      ? 'bg-lime hover:bg-lime-hover text-ink-dark shadow-deep'
      : variant === 'secondary'
      ? 'glass-dark text-ink-light hover:border-lime/60'
      : 'border border-line-light bg-cream-card text-ink-dark hover:border-forest-mid';

  const content = (
    <>
      <span
        aria-hidden="true"
        style={{
          opacity: glow.active ? 1 : 0,
          background:
            variant === 'primary'
              ? `radial-gradient(120px circle at ${glow.x}% ${glow.y}%, hsla(36, 100%, 72%, 0.45), transparent 70%)`
              : `radial-gradient(120px circle at ${glow.x}% ${glow.y}%, hsla(101, 69%, 62%, 0.28), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        {showArrow && (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setGlow((g) => ({ ...g, active: false }))}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setGlow((g) => ({ ...g, active: false }))}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </button>
  );
}
