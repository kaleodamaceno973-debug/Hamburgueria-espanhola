export interface SolarServiceCard {
  id: string;
  rating: string;
  title: string;
  description: string;
  priceFrom: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
  metric: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectGalleryItem {
  id: string;
  title: string;
  location: string;
  power: string;
  image: string;
  imageAlt: string;
  spanClass: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  name: 'SOLAREZ ENERGY S.L',
  city: 'Jaén',
  region: 'Andalucía, España',
  address: 'C. Huelma, 45, 23009 Jaén',
  hours: 'Lunes a viernes: 9:00h - 14:00h / 17:00h - 20:00h',
  email: 'contacto@solarezenergy.com',
  phoneDisplay: '+34 622 32 96 58',
  phoneHref: 'tel:+34622329658',
  whatsappNumber: '34622329658',
  yearsExperience: '10',
  installationsCount: '1.450',
  warrantyYears: '25',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    'Hola, me gustaría solicitar un estudio gratuito de placas solares con SOLAREZ ENERGY S.L.';
  const encoded = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
}

export const HERO_FALLBACK_IMAGE = {
  src: '/src/assets/images/hero_solar_architecture_1796121537428.jpg',
  alt: 'Placas solares monocristalinas integradas en cubierta contemporánea al atardecer en Jaén',
};

export const MARQUEE_SERVICES = [
  'Autoconsumo residencial y PYMES',
  'PPA',
  'Alquiler de cubierta',
  'Electricidad',
  'Recarga VE',
  'Bombeo solar',
  'Aerotermia',
];

export const ABOUT_IMAGES = [
  {
    src: '/src/assets/images/service_projeto_fotovoltaico_1796121536331.jpg',
    alt: 'Ingeniería solar diseñando proyecto de autoconsumo sobre cubierta en Jaén',
  },
  {
    src: '/src/assets/images/service_instalacao_solar_1796121538716.jpg',
    alt: 'Equipo propio de montadores instalando placas solares con seguridad certificada',
  },
  {
    src: '/src/assets/images/service_homologacao_tecnica_1796121537883.jpg',
    alt: 'Cuadro de protecciones e inversor fotovoltaico legalizado',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'andalucia',
    metric: 'Andalucía',
    title: 'Trabajamos en toda Andalucía',
    description: 'Desde Jaén llegamos a hogares, pymes y explotaciones agrícolas de toda la comunidad.',
  },
  {
    id: 'principio-fin',
    metric: 'De principio a fin',
    title: 'Te acompañamos en todo',
    description: 'Estudio previo, instalación, mantenimiento y asesoramiento personalizado en cada proyecto.',
  },
  {
    id: 'cubierta',
    metric: '0 € de inversión',
    title: 'PPA y alquiler de cubierta',
    description: 'Convertimos tu tejado desaprovechado en ingresos o energía sin que tengas que invertir.',
  },
  {
    id: 'innovacion',
    metric: 'Innovación',
    title: 'Eficiencia y sostenibilidad',
    description: 'Apostamos por la innovación, la eficiencia y la sostenibilidad como motor de cada instalación.',
  },
];

export const SERVICES_CAROUSEL: SolarServiceCard[] = [
  {
    id: 'autoconsumo',
    rating: '',
    title: 'Autoconsumo para hogares y empresas',
    description:
      'Diseñamos sistemas fotovoltaicos a medida, tanto para particulares como para pymes. Ahorra en tu factura desde el primer día y gana independencia energética sin complicaciones.',
    priceFrom: '',
    image: '/videos/villa-piscina.jpg',
    imageAlt: 'Vivienda con placas solares de autoconsumo',
    whatsappMessage: 'Hola, quiero un estudio gratuito de autoconsumo solar.',
  },
  {
    id: 'ppa',
    rating: '',
    title: 'PPA y alquiler de cubierta',
    description:
      '¿Tienes un tejado desaprovechado? Nosotros lo convertimos en una fuente de ingresos o energía, sin que tengas que invertir nada. Una opción perfecta para comunidades y empresas.',
    priceFrom: '',
    image: '/videos/finca-agricola.jpg',
    imageAlt: 'Cubierta y campo solar aprovechados para producir energía',
    whatsappMessage: 'Hola, me interesa el PPA / alquiler de cubierta. ¿Me dais información?',
  },
  {
    id: 'electricas',
    rating: '',
    title: 'Instalaciones eléctricas integrales',
    description:
      'Ofrecemos instalaciones eléctricas completas para obra nueva, reformas o ampliaciones. Cumplimos con toda la normativa vigente y garantizamos la máxima seguridad y eficiencia.',
    priceFrom: '',
    image: '/src/assets/images/service_homologacao_tecnica_1796121537883.jpg',
    imageAlt: 'Cuadro eléctrico e inversor instalados según normativa',
    whatsappMessage: 'Hola, necesito presupuesto para una instalación eléctrica.',
  },
  {
    id: 'recarga',
    rating: '',
    title: 'Puntos de recarga para vehículos eléctricos',
    description:
      'Te ayudamos a dar el salto a la movilidad eléctrica. Instalamos puntos de recarga en viviendas, parkings, oficinas y naves industriales, totalmente integrados con tu sistema eléctrico.',
    priceFrom: '',
    image: '/videos/cargador-ve.jpg',
    imageAlt: 'Punto de recarga de coche eléctrico en una vivienda',
    whatsappMessage: 'Hola, quiero instalar un punto de recarga para coche eléctrico.',
  },
  {
    id: 'bombeo',
    rating: '',
    title: 'Bombeo solar agrícola',
    description:
      'Ideal para explotaciones agrícolas. Sustituimos el consumo eléctrico tradicional por energía solar, haciendo tu sistema de riego más rentable, autónomo y sostenible.',
    priceFrom: '',
    image: '/videos/olivar-bombeo.jpg',
    imageAlt: 'Bombeo solar para riego en un olivar',
    whatsappMessage: 'Hola, me interesa el bombeo solar para mi explotación agrícola.',
  },
  {
    id: 'aerotermia',
    rating: '',
    title: 'Aerotermia y climatización eficiente',
    description:
      'Instalamos sistemas de aerotermia y climatización que aprovechan la energía del aire para ofrecerte calefacción, refrigeración y agua caliente con el mínimo consumo.',
    priceFrom: '',
    image: '',
    imageAlt: 'Aerotermia y climatización eficiente',
    whatsappMessage: 'Hola, quiero información sobre aerotermia y climatización.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Estudio gratuito',
    description:
      'Analizamos vuestra factura de la luz y la orientación real del tejado por satélite sin compromiso.',
  },
  {
    number: '02',
    title: 'Ingeniería y ayudas',
    description:
      'Diseñamos la instalación y preparamos toda la documentación para IBI, IRPF y subvenciones.',
  },
  {
    number: '03',
    title: 'Montaje en 1 día',
    description:
      'Nuestro equipo propio instala y configura los paneles e inversor con total limpieza y seguridad.',
  },
  {
    number: '04',
    title: 'Legalización y ahorro',
    description:
      'Registramos la planta, activamos la compensación de excedentes y empezáis a ahorrar.',
  },
];

export const PROJECTS_GALLERY: ProjectGalleryItem[] = [
  {
    id: 'proj-1',
    title: 'Vivienda unifamiliar coplanar',
    location: 'Jaén Capital',
    power: '6,6 kWp',
    image: '/src/assets/images/hero_solar_architecture_1796121537428.jpg',
    imageAlt: 'Instalación solar residencial en cubierta inclinada en Jaén',
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'proj-2',
    title: 'Planta de autoconsumo industrial',
    location: 'Pol. Los Olivares, Jaén',
    power: '85 kWp',
    image: '/src/assets/images/gallery_sobre_solarez_1796121538851.jpg',
    imageAlt: 'Campo solar industrial de alta capacidad en Andalucía',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'proj-3',
    title: 'Montaje estructural certificado',
    location: 'Pegalajar, Jaén',
    power: '5,4 kWp',
    image: '/src/assets/images/service_instalacao_solar_1796121538716.jpg',
    imageAlt: 'Equipo instalando paneles monocristalinos sobre perfilería de aluminio',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'proj-4',
    title: 'Sala técnica e inversor híbrido',
    location: 'Linares, Jaén',
    power: '10 kWp + Batería',
    image: '/src/assets/images/service_homologacao_tecnica_1796121537883.jpg',
    imageAlt: 'Cuadro eléctrico de protecciones e inversor solar conectado a red',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'proj-5',
    title: 'Ingeniería y simulación 3D',
    location: 'Úbeda, Jaén',
    power: '15 kWp',
    image: '/src/assets/images/service_projeto_fotovoltaico_1796121536331.jpg',
    imageAlt: 'Estudio de irradiación solar y planos técnicos fotovoltaicos',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'proj-6',
    title: 'Mantenimiento preventivo agrícola',
    location: 'Martos, Jaén',
    power: '42 kWp',
    image: '/src/assets/images/service_manutencao_limpeza_1796121539115.jpg',
    imageAlt: 'Limpieza técnica y mantenimiento de placas solares al amanecer',
    spanClass: 'md:col-span-4',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Ana Pérez',
    location: 'Jaén',
    quote:
      'Muy buenos profesionales y una gran instalación. Todo limpio y funcionando desde el primer día.',
  },
  {
    id: 't2',
    name: 'Rubén Vilchez',
    location: 'Jaén',
    quote:
      'Los recomiendo al 100%. El trato técnico y el trabajo de los montadores fue excepcional de principio a fin.',
  },
  {
    id: 't3',
    name: 'David Montaño',
    location: 'Andalucía',
    quote:
      'Equipo profesional, cercano y sin complicaciones. Nos explicaron cada paso y el ahorro en la factura es real.',
  },
  {
    id: 't4',
    name: 'María Galán',
    location: 'Jaén',
    quote:
      'Jóvenes muy atentos que se encargaron de todos los trámites, legalización e IBI. Los volvería a elegir.',
  },
  {
    id: 't5',
    name: 'Juan A. Fernández',
    location: 'Jaén',
    quote:
      'Llevo toda la vida en la construcción y nunca había visto un montaje tan cuidado y profesional en cubierta.',
  },
  {
    id: 't6',
    name: 'Ana Moreno',
    location: 'Jaén',
    quote:
      'Asesoramiento honesto desde la primera llamada hasta la activación de excedentes con la comercializadora.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'subvenciones',
    question: '¿Qué subvenciones, bonificaciones de IBI e IRPF podemos aprovechar?',
    answer:
      'Según vuestro municipio en Jaén o Andalucía, podéis acceder a bonificaciones del IBI de hasta el 50% durante varios años y a deducciones estatales en el IRPF de entre el 20% y el 60% por mejora de eficiencia energética. Nuestro equipo prepara y presenta todo el expediente por vosotros.',
  },
  {
    id: 'plazo',
    question: '¿Cuánto tardáis en instalar las placas solares?',
    answer:
      'El montaje físico en una vivienda unifamiliar suele completarse en 1 solo día gracias a nuestro equipo propio. Antes coordinamos la visita técnica y, tras el montaje, gestionamos la legalización para activar los excedentes.',
  },
  {
    id: 'excedentes',
    question: '¿Cómo funciona la compensación de excedentes en la factura de la luz?',
    answer:
      'La energía que generan vuestras placas solares y no consumís al instante se vierte a la red eléctrica. Vuestra comercializadora descuenta ese valor directamente de la parte de consumo de la factura mensual.',
  },
  {
    id: 'mantenimiento',
    question: '¿Qué mantenimiento necesita una instalación de autoconsumo?',
    answer:
      'Es mínimo. Los paneles tienen 25 años de garantía de rendimiento. Recomendamos una limpieza anual suave para retirar polvo o polen y una revisión preventiva de protecciones e inversor, servicio que también cubrimos.',
  },
  {
    id: 'financiacion',
    question: '¿Ofrecéis financiación para no pagar todo al contado?',
    answer:
      'Sí. Disponemos de planes de financiación flexibles sin entrada o con cuotas mensuales cómodas, pensadas para que el ahorro en vuestra factura de la luz cubra gran parte de la cuota.',
  },
];
