import { useEffect, useRef, useState } from 'react';

interface SierraCursorCurtainAndProgressProps {
  curtainActive: boolean;
}

export function SierraCursorCurtainAndProgress({
  curtainActive,
}: SierraCursorCurtainAndProgressProps) {
  const [scrollPct, setScrollPct] = useState(0);
  const [cursorMode, setCursorMode] = useState<'default' | 'hover' | 'view'>(
    'default'
  );
  const [finePointer, setFinePointer] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine || prefersReduced) return;

    setFinePointer(true);

    let mx = -120;
    let my = -120;
    let cx = -120;
    let cy = -120;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const el = e.target as HTMLElement | null;
      if (el?.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (el?.closest('a, button, input, select, textarea')) {
        setCursorMode('hover');
      } else {
        setCursorMode('default');
      }
    };

    const tick = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-[135] h-[3.5px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full sunset-bar-gradient origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollPct})` }}
        />
      </div>

      {finePointer && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`fixed top-0 left-0 z-[130] pointer-events-none hidden md:flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-150 ${
            cursorMode === 'view'
              ? 'w-14 h-14 bg-[#F59E0B] text-[#0E1712] font-bold text-xs shadow-xl'
              : cursorMode === 'hover'
                ? 'w-9 h-9 border-2 border-[#F59E0B] bg-[#F59E0B]/20'
                : 'w-5 h-5 border-2 border-[#F59E0B] bg-transparent'
          }`}
        >
          {cursorMode === 'view' ? 'Ver' : null}
        </div>
      )}

      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[128] pointer-events-none sunset-gradient transition-transform duration-500 ease-in-out ${
          curtainActive ? 'translate-y-0 opacity-90' : '-translate-y-full opacity-0'
        }`}
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 92%, 0 100%)' }}
      />
    </>
  );
}
