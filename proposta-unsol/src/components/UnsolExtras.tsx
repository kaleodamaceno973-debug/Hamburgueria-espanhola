import { useEffect, useRef, useState } from 'react';

/** Intro cinematográfica: un sol se enciende y hace zoom hasta revelar la web. */
export function UnsolIntro() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPhase(3); return; }
    const t = [setTimeout(() => setPhase(1), 100), setTimeout(() => setPhase(2), 1500), setTimeout(() => setPhase(3), 2300)];
    return () => t.forEach(clearTimeout);
  }, []);
  if (phase === 3) return null;
  return (
    <div aria-hidden="true" className="fixed inset-0 z-[10000] grid place-items-center bg-[#0F172A] transition-opacity duration-700" style={{ opacity: phase === 2 ? 0 : 1 }}>
      <div className="relative grid place-items-center">
        <span className="absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(245,176,65,.55),transparent_65%)] transition-transform duration-[1400ms] ease-out" style={{ transform: `scale(${phase ? 3 : 0.2})` }} />
        <span className="h-20 w-20 rounded-full bg-gradient-to-br from-[#F5B041] to-[#E58E26] shadow-[0_0_80px_20px_rgba(229,142,38,.6)] transition-transform ease-in" style={{ transform: `scale(${phase === 2 ? 40 : phase ? 1 : 0})`, transitionDuration: phase === 2 ? '800ms' : '900ms' }} />
        <p className="absolute top-28 whitespace-nowrap font-bold tracking-[0.35em] text-white/90 transition-all duration-700" style={{ opacity: phase === 1 ? 1 : 0, transform: `translateY(${phase === 1 ? 0 : 10}px)` }}>UNSOL GESTIÓN</p>
      </div>
    </div>
  );
}

/** Barra de progreso de scroll con el naranja de la marca. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => { const h = document.documentElement.scrollHeight - innerHeight; if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  return <div ref={ref} aria-hidden="true" className="fixed left-0 right-0 top-0 z-[9999] h-[3px] origin-left bg-gradient-to-r from-[#E58E26] to-[#F5B041] shadow-[0_0_10px_rgba(229,142,38,.7)]" style={{ transform: 'scaleX(0)' }} />;
}

/** Cinta infinita inclinada con los servicios. */
export function UnsolMarquee() {
  const items = ['Autoconsumo residencial', 'Empresas', 'Baterías', 'Cargadores VE', 'Gestión de subvenciones', 'Legalización', 'Mantenimiento'];
  const row = [...items, ...items];
  return (
    <div aria-hidden="true" className="relative z-10 -my-6 overflow-hidden py-6">
      <div className="-rotate-2 bg-[#E58E26] py-3 shadow-xl">
        <div className="unsol-marquee flex w-max gap-10 whitespace-nowrap text-sm font-bold uppercase tracking-[0.2em] text-[#0F172A]">
          {row.map((t, i) => <span key={i} className="flex items-center gap-10">{t}<span className="text-white">☀</span></span>)}
        </div>
      </div>
    </div>
  );
}

/** Revela cada sección al entrar en pantalla. */
export function useSectionReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = [...document.querySelectorAll('main section')].slice(1) as HTMLElement[];
    els.forEach((e) => e.classList.add('reveal-init'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('reveal-in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
