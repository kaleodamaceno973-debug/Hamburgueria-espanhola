import { useEffect, useRef } from 'react';
/** Barra fina amarilla que muestra el avance de la página. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return <div ref={ref} aria-hidden="true" style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 9999, background: 'linear-gradient(90deg,#F8D500,#FFE866)', transformOrigin: '0 50%', transform: 'scaleX(0)', boxShadow: '0 0 10px rgba(248,213,0,.7)' }} />;
}
