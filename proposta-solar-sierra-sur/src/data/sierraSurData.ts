import heroAlcalaImg from '../assets/images/sierrasur_hero_alcala_1796154308927.jpg';
import bombeoOlivarImg from '../assets/images/sierrasur_bombeo_olivar_1796154310834.jpg';
import autoconsumoTejadoImg from '../assets/images/sierrasur_autoconsumo_tejado_1796154311138.jpg';
import aisladaCortijoImg from '../assets/images/sierrasur_aislada_cortijo_1796154312687.jpg';
import cortijoAtardecerImg from '../assets/images/cortijo-atardecer.jpg';
import cortijoNocheRealImg from '../assets/images/cortijo-noche.jpg';
import cortijoNocheImg from '../assets/images/sierrasur_cortijo_noche_1796154823248.jpg';

export type SierraModalType =
  | null
  | { type: 'service'; item: SierraService }
  | { type: 'gallery'; index: number }
  | { type: 'legal' }
  | { type: 'privacidad' }
  | { type: 'cookies' };

export const SIERRA_CONTACT = {
  brand: 'Solar Sierra Sur',
  tagline: 'Energías Renovables · Más de 18 años innovando',
  address: 'Av. Iberoamérica, 46 (Local 2), 23680 Alcalá la Real, Jaén',
  phoneDisplay: '622 24 16 80',
  phoneTel: '+34622241680',
  whatsappNumber: '34622241680',
  email: 'contacto@solarsierrasur.com',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-3.938%2C37.450%2C-3.908%2C37.472&layer=mapnik&marker=37.4614%2C-3.9228',
  mapLinkUrl:
    'https://www.openstreetmap.org/?mlat=37.4614&mlon=-3.9228#map=16/37.4614/-3.9228',
};

export function buildSierraWhatsApp(text: string): string {
  return `https://wa.me/${SIERRA_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const HERO_SCENES = [
  {
    id: 'olivar-amanecer',
    label: '01 · Olivar al amanecer · Sierra Sur de Jaén',
    image: heroAlcalaImg,
    alt: 'Finca andaluza con placas solares overlooking olivares de Alcalá la Real al amanecer',
  },
  {
    id: 'bombeo-agua',
    label: '02 · Bombeo solar directo · Hasta 250 m de profundidad',
    image: bombeoOlivarImg,
    alt: 'Campo fotovoltaico bombeando agua solar en olivar de Jaén',
  },
  {
    id: 'tejado-teja',
    label: '03 · Tejado de teja andaluza · Módulos Clase A',
    image: autoconsumoTejadoImg,
    alt: 'Módulos monocristalinos Clase A sobre teja tradicional andaluza',
  },
  {
    id: 'cortijo-noche',
    label: '04 · Cortijo iluminado de noche · Autonomía 100 % solar',
    image: cortijoNocheImg,
    alt: 'Cortijo andaluz iluminado bajo cielo estrellado con energía acumulada',
  },
];

export const MARQUEE_ITEMS = [
  'Bombeo solar',
  'Riego de olivar',
  'Pozos hasta 250 m',
  'Autoconsumo Clase A',
  'Compensación de excedentes',
  'Instalaciones aisladas',
  'Financiación sin intereses',
  'Sierra Sur',
  'Jaén',
  'Córdoba',
  'Granada',
];

export interface SierraService {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  checks: string[];
  chips: string[];
}

export const SIERRA_SERVICES: SierraService[] = [
  {
    id: 'bombeo',
    tag: 'Especialidad Olivar · Hasta 250 m',
    title: 'Bombeo solar agrícola y para olivar',
    subtitle:
      'Sistema para riego de olivar y consumo propio hasta 250 metros de profundidad.',
    summary:
      'Soluciones fotovoltaicas directas para pozos profundos de olivar, fincas agrícolas y comunidades de regantes en la comarca de Alcalá la Real, Priego y la Sierra Sur sin costes de gasóleo.',
    image: bombeoOlivarImg,
    imageAlt:
      'Placas solares fotovoltaicas para riego de olivar en finca de Jaén',
    checks: [
      'Pozos de hasta 250 m',
      'Variador solar adaptado a la bomba existente',
      'Amortización rápida frente a diésel o contadores agrarios',
    ],
    chips: ['Riego de olivar', 'Pozos profundos', 'Balsas y depósitos elevados'],
  },
  {
    id: 'autoconsumo',
    tag: 'Placas Fotovoltaicas Clase A',
    title: 'Autoconsumo con compensación de excedentes',
    subtitle:
      'Produce tu propia electricidad en tejado y compensa tus excedentes en factura.',
    summary:
      'Instalamos módulos fotovoltaicos de Clase A sobre cubiertas residenciales, naves y comercios garantizando el máximo rendimiento anual y con posibilidad de financiación sin intereses.',
    image: autoconsumoTejadoImg,
    imageAlt:
      'Módulos solares Clase A instalados en cubierta de teja andaluza',
    checks: [
      'Alto rendimiento incluso en verano extremo',
      'Legalización íntegra de excedentes',
      'Financiación sin intereses',
    ],
    chips: ['Viviendas en Alcalá la Real', 'Comercios y pymes', 'Naves rurales'],
  },
  {
    id: 'aislada',
    tag: '100 % Independiente de Red',
    title: 'Instalaciones aisladas con acumuladores',
    subtitle:
      'Electricidad autónoma para iluminación, electrodomésticos y bombas de agua.',
    summary:
      'Paneles solares de alta captación y bancos de acumuladores dimensionados a medida para cortijos, casas de campo y explotaciones sin red eléctrica.',
    image: aisladaCortijoImg,
    imageAlt:
      'Cortijo rural aislado en las colinas de la Sierra Sur de Jaén con placas solares',
    checks: [
      'Autonomía estable 24 h',
      'Inversores cargadores con apoyo por generador',
      'Sin costes de enganche a red',
    ],
    chips: [
      'Cortijos y casas rurales',
      'Casetas agrícolas',
      'Explotaciones ganaderas',
    ],
  },
];

export type CalcMode = 'autoconsumo' | 'bombeo' | 'aislada';

export const CALC_MODES: {
  id: CalcMode;
  label: string;
  sliderLabel: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
  helper: string;
}[] = [
  {
    id: 'autoconsumo',
    label: 'Autoconsumo vivienda',
    sliderLabel: 'Factura mensual media',
    unit: '€/mes',
    min: 45,
    max: 320,
    step: 5,
    defaultVal: 120,
    helper:
      'Dimensionado con módulos Clase A bajo irradiación solar de Alcalá la Real.',
  },
  {
    id: 'bombeo',
    label: 'Bombeo olivar',
    sliderLabel: 'Potencia de la bomba',
    unit: 'CV',
    min: 3,
    max: 35,
    step: 1,
    defaultVal: 10,
    helper: 'Válido para pozos de riego de olivar hasta 250 m de profundidad.',
  },
  {
    id: 'aislada',
    label: 'Cortijo aislado',
    sliderLabel: 'Consumo diario estimado',
    unit: 'kWh/día',
    min: 4,
    max: 28,
    step: 1,
    defaultVal: 12,
    helper: 'Incluye banco de acumuladores solares.',
  },
];

export const GALLERY_PROJECTS = [
  {
    title: 'Finca en Alcalá la Real · Autoconsumo vivienda',
    subtitle: 'Instalación Clase A integrada en tejado de teja andaluza',
    image: autoconsumoTejadoImg,
    alt: 'Ejemplo de placas solares Clase A en tejado de teja andaluza',
    span: 'md:col-span-7',
  },
  {
    title: 'Olivar de regadío · Bombeo solar directo',
    subtitle: 'Pozo profundo sin consumo eléctrico ni grupos de gasóleo',
    image: bombeoOlivarImg,
    alt: 'Ejemplo de campo fotovoltaico bombeando agua en olivar',
    span: 'md:col-span-5',
  },
  {
    title: 'Cortijo aislado · Sierra Sur de Jaén',
    subtitle: 'Generación autónoma con acumuladores solares 24 horas',
    image: aisladaCortijoImg,
    alt: 'Ejemplo de cortijo aislado con instalación solar autónoma',
    span: 'md:col-span-5',
  },
  {
    title: 'Estudio nocturno · Luz propia sin red eléctrica',
    subtitle: 'Vivienda iluminada gracias a la energía captada durante el día',
    image: cortijoNocheImg,
    alt: 'Ejemplo de cortijo rural iluminado por la noche con baterías solares',
    span: 'md:col-span-7',
  },
];

export const SIERRA_TIMELINE_STEPS = [
  {
    num: '01',
    title: 'Asesoramiento cercano en Alcalá la Real',
    desc: 'Revisamos tu factura, el pozo de riego o las necesidades del cortijo contigo, avalados por más de 18 años en la comarca.',
  },
  {
    num: '02',
    title: 'Diseño con paneles Clase A y financiación sin intereses',
    desc: 'Propuesta técnica transparente con paneles de máximo rendimiento.',
  },
  {
    num: '03',
    title: 'Montaje propio certificado y garantía posventa',
    desc: 'Instalación segura sobre teja o estructura hincada en olivar, tramitación de excedentes y seguimiento técnico real.',
  },
];

export const SIERRA_FAQS = [
  {
    question:
      '¿Realmente alcanzáis hasta 250 metros en bombeo solar para olivar?',
    answer:
      'Sí. Dimensionamos campos fotovoltaicos dedicados y variadores solares preparados para bombas sumergibles en pozos de hasta 250 m, reduciendo a cero el gasto diario en gasóleo.',
  },
  {
    question: '¿Cómo funciona la financiación sin intereses?',
    answer:
      'Fórmulas adaptadas al ahorro mensual de tu instalación; consúltanos con tu última factura.',
  },
  {
    question: '¿Qué garantía tienen los paneles?',
    answer:
      'Trabajamos con paneles fotovoltaicos de Clase A certificados para un rendimiento óptimo durante décadas.',
  },
  {
    question: '¿Trabajáis solo en Alcalá la Real?',
    answer: 'Atendemos toda la Sierra Sur, Jaén capital, Córdoba y Granada.',
  },
];

export const CTA_NIGHT_IMAGE = cortijoNocheImg;
export const DAY_NIGHT_IMAGES = {
  day: aisladaCortijoImg,
  sunset: cortijoAtardecerImg,
  night: cortijoNocheRealImg,
};
