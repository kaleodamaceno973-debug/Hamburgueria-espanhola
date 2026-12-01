import { COMPANY_INFO, getWhatsAppUrl } from '../data/solarez';
import { SolarezLogoStacked } from './SolarezLogo';

export function Footer() {
  return (
    <footer className="bg-forest text-ink-light border-t border-line-dark py-14">
      <div className="mx-auto max-w-3xl px-5 pb-14 mb-12 text-center border-b border-line-dark/70">
        <SolarezLogoStacked />
        <p className="mt-8 font-display text-xl sm:text-2xl font-bold leading-snug">
          Deja de pagar más. Con energía solar, tus facturas bajan y el planeta gana.{' '}
          <span className="text-gradient-solar">¡Haz el cambio con Solarez Energy!</span>
        </p>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-lg font-extrabold tracking-tight text-ink-light">
            {COMPANY_INFO.name}
          </p>
          <p className="text-xs sm:text-sm text-ink-light-muted mt-2">
            {COMPANY_INFO.address} · {COMPANY_INFO.phoneDisplay} ·{' '}
            {COMPANY_INFO.email}
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-6 text-sm text-ink-light-muted"
        >
          <a href="#inicio" className="hover:text-lime transition-colors">
            Inicio
          </a>
          <a href="#quienes-somos" className="hover:text-lime transition-colors">
            Quiénes somos
          </a>
          <a href="#servicios" className="hover:text-lime transition-colors">
            Servicios
          </a>
          <a href="#calculadora" className="hover:text-lime transition-colors">
            Calculadora
          </a>
          <a href="#contacto" className="hover:text-lime transition-colors">
            Contacto
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lime font-semibold hover:underline"
          >
            WhatsApp
          </a>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-8 pt-6 border-t border-line-dark/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-light-muted">
        <p>
          © {new Date().getFullYear()} {COMPANY_INFO.name}. Todos los derechos
          reservados.
        </p>
        <p>Placas solares y autoconsumo en {COMPANY_INFO.region}</p>
      </div>
    </footer>
  );
}
