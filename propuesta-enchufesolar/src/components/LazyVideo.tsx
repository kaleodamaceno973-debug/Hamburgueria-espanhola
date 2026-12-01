import { useEffect, useRef, type VideoHTMLAttributes } from 'react';

interface LazyVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  poster: string;
  /** Reproducir solo mientras está en pantalla (ahorra batería y datos). */
  playInView?: boolean;
}

/**
 * Vídeo en bucle, silenciado y compatible con iPhone (playsInline).
 * Carga el vídeo solo cuando se acerca a la pantalla y lo pausa al salir.
 */
export function LazyVideo({ src, poster, playInView = true, className, ...rest }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let loaded = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!loaded) {
            v.src = src;
            loaded = true;
          }
          if (playInView && !reduced) v.play().catch(() => {});
        } else if (playInView) {
          v.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, playInView]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      className={className}
      {...rest}
    />
  );
}
