import heroAlcoyImg from '../assets/images/inaa_hero_alcoy_1796153017302.jpg';
import panelHibridoImg from '../assets/images/inaa_panel_hibrido_1796153019333.jpg';
import captadorTubosImg from '../assets/images/inaa_captador_tubos_1796153018118.jpg';
import termosifonBnImg from '../assets/images/inaa_termosifon_bn_1796153033419.jpg';
import concentracionIndImg from '../assets/images/inaa_concentracion_ind_1796153033312.jpg';
import bosqueCarbonoImg from '../assets/images/inaa_sumidero_bosque_1796153018591.jpg';

export type StoreCategory =
  | 'Todos'
  | 'Energía Solar Híbrida'
  | 'Energía Solar Térmica'
  | 'Captadores Solares';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
}

export interface StoreProduct {
  id: string;
  category: Exclude<StoreCategory, 'Todos'>;
  badge: string;
  name: string;
  shortDesc: string;
  certified: string;
  priceRangeDisplay: string;
  image: string;
  gallery: string[];
  imageAlt: string;
  variants: ProductVariant[];
  features: string[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;
  image: string;
  quantity: number;
}

export type StoreModalType =
  | null
  | { type: 'product'; product: StoreProduct }
  | { type: 'b2b'; mode: 'instalador' | 'distribuidor' }
  | { type: 'policy'; kind: 'legal' | 'privacidad' | 'envio' };

export const STORE_CONTACT = {
  brand: 'INAA',
  legalName: 'Instalaciones Naturales Altea S.L.',
  address:
    'Polígono Industrial Cotes Baixes, Calle G, nº 17, 03804 Alcoy (Alicante)',
  phoneDisplay: '+34 646 420 507',
  phoneTel: '+34646420507',
  whatsappNumber: '34646420507',
  email: 'info@inaa.es',
  corpUrl: 'https://propuesta-inaa-eco-kaleu.vercel.app/',
};

export const STORE_IMAGES = {
  hero: heroAlcoyImg,
  bosque: bosqueCarbonoImg,
};

export function buildStoreWhatsApp(text: string): string {
  return `https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function formatEuro(amount: number): string {
  return `${amount.toLocaleString('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} €`;
}

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'hb600',
    category: 'Energía Solar Híbrida',
    badge: 'Novedad en España',
    name: 'Panel Solar Híbrido HB600 | 600W eléctricos + energía térmica',
    shortDesc:
      'Electricidad fotovoltaica y agua caliente simultáneas desde un solo captador PVT.',
    certified: 'Certificado Solar Keymark · Apto CTE',
    priceRangeDisplay: '699,33 € IVA incluido',
    image: panelHibridoImg,
    gallery: [panelHibridoImg, heroAlcoyImg],
    imageAlt:
      'Panel Solar Híbrido HB600 de 600W eléctricos con captador térmico integrado',
    variants: [
      { id: 'hb600-1', label: '1 panel (600 W)', price: 699.33 },
      { id: 'hb600-4', label: 'Pack 4 paneles (2,4 kWp)', price: 2797.32 },
      { id: 'hb600-6', label: 'Pack 6 paneles (3,6 kWp)', price: 4195.98 },
    ],
    features: [
      '600 W eléctricos nominales por módulo',
      'Intercambiador térmico integrado en cara posterior',
      'Mayor rendimiento fotovoltaico al refrigerar las células',
    ],
  },
  {
    id: 'captador-bn',
    category: 'Energía Solar Térmica',
    badge: 'Compacto ACS',
    name: 'Captador Compacto con Tanque Integrado BN',
    shortDesc:
      'Sistema térmico todo en uno con acumulador integrado para terrazas y cubiertas.',
    certified: 'Certificado Solar Keymark · Documentación CTE',
    priceRangeDisplay: '1.976,05 € – 2.595,30 € IVA incluido',
    image: termosifonBnImg,
    gallery: [termosifonBnImg, heroAlcoyImg],
    imageAlt:
      'Captador Compacto con Tanque Integrado BN instalado en terraza mediterránea',
    variants: [
      { id: 'bn-150', label: '150 Litros', price: 1976.05 },
      { id: 'bn-200', label: '200 Litros', price: 2285.4 },
      { id: 'bn-300', label: '300 Litros', price: 2595.3 },
    ],
    features: [
      'Acumulador con aislamiento térmico de alta densidad',
      'Apto para cubierta plana o tejado inclinado',
      'Documentación oficial de cumplimiento CTE incluida',
    ],
  },
  {
    id: 'colector-ct',
    category: 'Captadores Solares',
    badge: 'Espejo pulido',
    name: 'Captador de Tubos con Colector de Espejo Pulido CT',
    shortDesc:
      'Alta captación térmica incluso en días nublados o climas fríos de invierno.',
    certified: 'Certificado Solar Keymark · Alto rendimiento',
    priceRangeDisplay: '920,81 € – 2.097,90 € IVA incluido',
    image: captadorTubosImg,
    gallery: [captadorTubosImg, concentracionIndImg],
    imageAlt:
      'Captador de Tubos con Colector de Espejo Pulido CT sobre estructura metálica',
    variants: [
      { id: 'ct-12', label: '12 tubos', price: 920.81 },
      { id: 'ct-18', label: '18 tubos', price: 1495.5 },
      { id: 'ct-24', label: '24 tubos', price: 2097.9 },
    ],
    features: [
      'Tubos de vidrio borosilicato resistente al granizo',
      'Reflector parabólico de aluminio pulido de alta reflexión',
      'Acoplable a acumuladores, calderas o piscinas',
    ],
  },
  {
    id: 'termosifon-tr',
    category: 'Energía Solar Térmica',
    badge: 'Tanque presurizado',
    name: 'Termosifón de Tubos con Tanque Presurizado TR',
    shortDesc:
      'Agua caliente a presión de red con mínimo mantenimiento y máxima durabilidad.',
    certified: 'Certificado Solar Keymark · Uso costero e interior',
    priceRangeDisplay: '1.618,53 € – 3.331,17 € IVA incluido',
    image: heroAlcoyImg,
    gallery: [heroAlcoyImg, captadorTubosImg],
    imageAlt:
      'Termosifón de Tubos con Tanque Presurizado TR instalado en cubierta soleada',
    variants: [
      { id: 'tr-150', label: '150 Litros', price: 1618.53 },
      { id: 'tr-200', label: '200 Litros', price: 2410.0 },
      { id: 'tr-300', label: '300 Litros', price: 3331.17 },
    ],
    features: [
      'Circuito presurizado con agua caliente a presión de red',
      'Estructura anticorrosión apta para zonas de costa',
      'Ahorro directo en gas, gasóleo o termo eléctrico',
    ],
  },
];

export const STORE_VENTAJAS = [
  {
    title: 'Calidad / precio directa',
    desc: 'Equipos certificados Solar Keymark sin intermediarios innecesarios.',
  },
  {
    title: 'Ahorro garantizado',
    desc: 'Equipos solares híbridos y térmicos pensados para amortización rápida.',
  },
  {
    title: 'Certificado CTE incluido',
    desc: 'Documentación oficial de cumplimiento con el Código Técnico de Edificación.',
  },
  {
    title: '5 € a Sumideros de Carbono',
    desc: 'Cada pedido financia directamente plantaciones forestales con INAA.',
  },
];
