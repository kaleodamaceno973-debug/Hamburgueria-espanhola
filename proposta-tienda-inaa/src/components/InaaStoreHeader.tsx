import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Search,
  ShoppingCart,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { InaaLogo } from './InaaLogo';
import { STORE_CONTACT } from '../data/inaaStoreData';
import { solarSound } from '../lib/sound';

interface InaaStoreHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  cartBounceKey: number;
  onOpenCart: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

export function InaaStoreHeader({
  searchQuery,
  onSearchChange,
  cartCount,
  cartBounceKey,
  onOpenCart,
  muted,
  onToggleMute,
}: InaaStoreHeaderProps) {
  const [bouncing, setBouncing] = useState(false);

  useEffect(() => {
    if (cartBounceKey === 0) return;
    setBouncing(true);
    const t = window.setTimeout(() => setBouncing(false), 500);
    return () => window.clearTimeout(t);
  }, [cartBounceKey]);

  const handleSearchInput = (val: string) => {
    onSearchChange(val);
    if (val.trim().length === 1) {
      const cat = document.querySelector('#catalogo');
      if (cat) cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0A3D2E]/95 backdrop-blur-md text-white border-b border-white/10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-3 sm:gap-5">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Tienda INAA - Inicio"
          className="shrink-0"
        >
          <InaaLogo tone="light" />
        </a>

        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search
              className="w-4 h-4 text-emerald-200/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder="Buscar HB600, captador BN, termosifón TR..."
              aria-label="Buscar productos solares"
              className="w-full rounded-2xl bg-[#06281E] border border-white/15 pl-10 pr-4 py-2 text-sm text-white placeholder:text-emerald-200/60 focus:outline-none focus:border-[#EAB308]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={STORE_CONTACT.corpUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => solarSound.playTap()}
            className="hidden md:inline-flex items-center gap-1 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-emerald-50 hover:border-[#EAB308] hover:text-[#EAB308] transition-colors whitespace-nowrap"
          >
            <span>inaa.eco</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            id="store-cart-icon"
            type="button"
            onClick={() => {
              solarSound.playTap();
              onOpenCart();
            }}
            aria-label={`Abrir carrito (${cartCount} productos)`}
            className={`inline-flex items-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-3.5 sm:px-4 py-2.5 whitespace-nowrap transition-transform cursor-pointer ${
              bouncing ? 'scale-110' : 'scale-100'
            }`}
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Carrito</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#06281E] text-[#EAB308] text-xs font-extrabold tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      <div className="sm:hidden px-4 pb-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-emerald-200/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder="Buscar equipos solares..."
            aria-label="Buscar productos solares en móvil"
            className="w-full rounded-xl bg-[#06281E] border border-white/15 pl-9 pr-3 py-2 text-xs text-white placeholder:text-emerald-200/60 focus:outline-none focus:border-[#EAB308]"
          />
        </div>
      </div>
    </header>
  );
}
