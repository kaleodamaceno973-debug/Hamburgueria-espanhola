import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Building2, ShieldCheck, Trees, Users } from 'lucide-react';
import {
  STORE_IMAGES,
  STORE_PRODUCTS,
  type StoreCategory,
  type StoreModalType,
} from '../data/inaaStoreData';
import { ResilientImage } from './ResilientImage';
import { solarSound } from '../lib/sound';

gsap.registerPlugin(ScrollTrigger);

interface InaaStoreCatalogProps {
  selectedCategory: StoreCategory;
  onSelectCategory: (cat: StoreCategory) => void;
  searchQuery: string;
  onOpenModal: (modal: StoreModalType) => void;
}

const CATEGORIES: StoreCategory[] = [
  'Todos',
  'Energía Solar Híbrida',
  'Energía Solar Térmica',
  'Captadores Solares',
];

export function InaaStoreCatalog({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onOpenModal,
}: InaaStoreCatalogProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const forestRef = useRef<HTMLElement>(null);
  const forestBgRef = useRef<HTMLDivElement>(null);

  const query = searchQuery.trim().toLowerCase();
  const filteredProducts = STORE_PRODUCTS.filter((p) => {
    const matchCategory =
      selectedCategory === 'Todos' || p.category === selectedCategory;
    const matchQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.shortDesc.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.store-product-card');
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 16, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !forestRef.current || !forestBgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(forestBgRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: forestRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, forestRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="catalogo" className="py-16 sm:py-24 bg-[#F7F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803D]">
                Catálogo oficial INAA
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#0A3D2E]">
                Equipos solares híbridos, térmicos y captadores
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrar productos por categoría"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      solarSound.playSwipe();
                      onSelectCategory(cat);
                    }}
                    className={`rounded-2xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0A3D2E] text-[#EAB308] shadow-sm scale-[1.02]'
                        : 'bg-white border border-slate-200 text-[#0F172A] hover:border-[#15803D]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={gridRef}
            className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7"
          >
            {filteredProducts.length === 0 ? (
              <div className="md:col-span-2 rounded-2xl bg-white border border-slate-200 p-10 text-center">
                <p className="font-display font-bold text-lg text-[#0A3D2E]">
                  No hemos encontrado equipos que coincidan con «{searchQuery}»
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Prueba a seleccionar «Todos» o limpia el término de búsqueda.
                </p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="store-product-card group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:border-[#15803D]/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-64 overflow-hidden bg-slate-100">
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded-xl bg-[#EAB308] text-[#06281E] text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 shadow-sm">
                        {product.badge}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold uppercase tracking-wider text-[#15803D]">
                          {product.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                          <ShieldCheck
                            className="w-3.5 h-3.5 text-[#15803D]"
                            aria-hidden="true"
                          />
                          {product.certified}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display font-extrabold text-xl text-[#0A3D2E]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {product.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-5 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Desde
                      </p>
                      <p className="font-display font-extrabold text-xl text-[#15803D] tabular-nums">
                        {product.priceRangeDisplay}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        solarSound.playTap();
                        onOpenModal({ type: 'product', product });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-5 py-3 transition-colors cursor-pointer"
                    >
                      <span>Ver producto</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <section id="b2b" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0A3D2E] text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#EAB308]">
                <Users className="w-4 h-4" aria-hidden="true" />
                Profesionales y empresas instaladoras
              </span>
              <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-white">
                ¿Eres instalador?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-emerald-50/85 leading-relaxed">
                Accede a condiciones netas profesionales, soporte técnico para justificación CTE y despacho rápido directo desde Alcoy.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                onOpenModal({ type: 'b2b', mode: 'instalador' });
              }}
              className="mt-6 self-start inline-flex items-center gap-2 rounded-2xl bg-[#EAB308] hover:bg-[#CA8A04] text-[#06281E] font-bold text-sm px-5 py-3.5 cursor-pointer"
            >
              <span>Abrir formulario instaladores</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-2xl bg-[#06281E] text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#EAB308]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                Distribuidores y almacenes
              </span>
              <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-3xl text-white">
                ¿Quieres distribuir INAA?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-emerald-50/85 leading-relaxed">
                Vende captadores térmicos, termosifones presurizados y paneles híbridos PVT HB600 con suministro regular o marca blanca.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                solarSound.playTap();
                onOpenModal({ type: 'b2b', mode: 'distribuidor' });
              }}
              className="mt-6 self-start inline-flex items-center gap-2 rounded-2xl border-2 border-white/25 hover:border-[#EAB308] text-white font-bold text-sm px-5 py-3.5 cursor-pointer"
            >
              <span>Solicitar distribución B2B</span>
              <ArrowUpRight className="w-4 h-4 text-[#EAB308]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section
        ref={forestRef}
        className="relative py-20 sm:py-28 bg-[#06281E] text-white overflow-hidden"
      >
        <div
          ref={forestBgRef}
          className="absolute inset-0 -top-16 -bottom-16 z-0 opacity-45"
        >
          <ResilientImage
            src={STORE_IMAGES.bosque}
            alt="Bosque reforestado financiado por pedidos de Tienda INAA"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,40,30,0.75) 0%, rgba(10,61,46,0.85) 100%)',
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EAB308]">
            <Trees className="w-4 h-4" aria-hidden="true" />
            Compromiso medioambiental en cada compra
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl text-white">
            5 € de cada pedido plantan nuevos Sumideros de Carbono
          </h2>
          <p className="mt-4 text-base sm:text-lg text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            Además de reducir emisiones de CO₂ instalando equipos certificados INAA, destinamos 5 € por cada pedido tramitado a plantación y mantenimiento forestal activo.
          </p>
        </div>
      </section>
    </>
  );
}
