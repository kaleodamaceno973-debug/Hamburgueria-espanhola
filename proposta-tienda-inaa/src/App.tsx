import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { CustomCursorAndProgress } from './components/CustomCursorAndProgress';
import { InaaStoreHeader } from './components/InaaStoreHeader';
import { InaaStoreHero } from './components/InaaStoreHero';
import { InaaStoreCatalog } from './components/InaaStoreCatalog';
import { InaaStoreContactFooter } from './components/InaaStoreContactFooter';
import { InaaStoreCartDrawer } from './components/InaaStoreCartDrawer';
import { InaaStoreModal } from './components/InaaStoreModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import {
  type CartItem,
  type StoreCategory,
  type StoreModalType,
  type StoreProduct,
} from './data/inaaStoreData';
import { solarSound } from './lib/sound';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'inaa_store_cart_v1';

interface FlyingDot {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  image: string;
}

export default function App() {
  const [muted, setMuted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<StoreCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [cartBounceKey, setCartBounceKey] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [flyingDot, setFlyingDot] = useState<FlyingDot | null>(null);
  const [modal, setModal] = useState<StoreModalType>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onFirstPointer = () => {
      solarSound.unlock();
      window.removeEventListener('pointerdown', onFirstPointer);
    };
    window.addEventListener('pointerdown', onFirstPointer, { passive: true });
    return () => window.removeEventListener('pointerdown', onFirstPointer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.3,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    solarSound.setMuted(next);
    if (!next) solarSound.playTap();
  };

  const triggerFlyToCart = (sourceRect: DOMRect | undefined, image: string) => {
    const targetEl = document.getElementById('store-cart-icon');
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!sourceRect || !targetEl || prefersReduced) {
      setCartBounceKey((k) => k + 1);
      return;
    }

    const targetRect = targetEl.getBoundingClientRect();
    const id = Date.now();
    setFlyingDot({
      id,
      startX: sourceRect.left + sourceRect.width / 2,
      startY: sourceRect.top + sourceRect.height / 2,
      endX: targetRect.left + targetRect.width / 2,
      endY: targetRect.top + targetRect.height / 2,
      image,
    });

    window.setTimeout(() => {
      setFlyingDot(null);
      setCartBounceKey((k) => k + 1);
    }, 520);
  };

  const handleAddToCart = (
    product: StoreProduct,
    variantId: string,
    qty = 1,
    sourceRect?: DOMRect
  ) => {
    const variant =
      product.variants.find((v) => v.id === variantId) || product.variants[0];

    solarSound.playPop();
    triggerFlyToCart(sourceRect, product.image);

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.variantId === variant.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          name: product.name,
          variantLabel: variant.label,
          price: variant.price,
          image: product.image,
          quantity: qty,
        },
      ];
    });

    setToastMsg(`Añadido: ${product.name} (${variant.label})`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2800);
  };

  const handleUpdateQty = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F8F5] text-[#0F172A]">
        <a
          href="#inicio"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[140] focus:bg-[#EAB308] focus:text-[#06281E] focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-bold"
        >
          Ir al contenido principal
        </a>

        <CustomCursorAndProgress />

        <InaaStoreHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          cartCount={cartCount}
          cartBounceKey={cartBounceKey}
          onOpenCart={() => setCartOpen(true)}
          muted={muted}
          onToggleMute={toggleMute}
        />

        <main>
          <InaaStoreHero />
          <InaaStoreCatalog
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onOpenModal={setModal}
          />
          <InaaStoreContactFooter onOpenModal={setModal} />
        </main>

        <FloatingWhatsApp />

        <InaaStoreCartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
        />

        <InaaStoreModal
          modal={modal}
          onClose={() => setModal(null)}
          onAddToCart={handleAddToCart}
        />

        {flyingDot && <FlyingProductParticle dot={flyingDot} />}

        {toastMsg && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:left-6 sm:right-auto z-[125] inline-flex items-center gap-2.5 rounded-2xl bg-[#15803D] text-white px-4 py-3 text-xs sm:text-sm font-semibold shadow-xl"
          >
            <Check className="w-4 h-4 text-[#EAB308] shrink-0" aria-hidden="true" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

function FlyingProductParticle({ dot }: { dot: FlyingDot }) {
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setLaunched(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const dx = dot.endX - dot.startX;
  const dy = dot.endY - dot.startY;

  return (
    <div
      aria-hidden="true"
      className="fixed z-[150] w-11 h-11 rounded-full overflow-hidden border-2 border-[#EAB308] shadow-xl pointer-events-none transition-all duration-500 ease-in-out"
      style={{
        left: dot.startX,
        top: dot.startY,
        transform: launched
          ? `translate3d(${dx}px, ${dy}px, 0) scale(0.35)`
          : 'translate3d(-50%, -50%, 0) scale(1)',
        opacity: launched ? 0.25 : 1,
      }}
    >
      <img src={dot.image} alt="" className="w-full h-full object-cover" />
    </div>
  );
}
