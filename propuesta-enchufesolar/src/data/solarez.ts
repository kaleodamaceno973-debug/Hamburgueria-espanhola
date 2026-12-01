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
  name: 'EnchufeSolar',
  city: 'Lucena',
  region: 'Córdoba, Andalucía y toda España',
  address: 'Sede central en Lucena (Córdoba) · Delegaciones en España',
  hours: 'Lunes a viernes: 9:00h - 14:00h / 17:00h - 20:00h',
  // Pendiente de los datos reales de la empresa
  email: '',
  phoneDisplay: '',
  phoneHref: '',
  whatsappNumber: '',
  yearsExperience: '10',
  installationsCount: '1.450',
  warrantyYears: '25',
} as const;

/** Sin número de WhatsApp todavía: los botones llevan al formulario de contacto. */
export const HAS_WHATSAPP = COMPANY_INFO.whatsappNumber.length > 0;

export function getWhatsAppUrl(message?: string): string {
  if (!HAS_WHATSAPP) return '#contacto';
  const defaultMessage =
    'Hola, me gustaría solicitar un estudio gratuito de placas solares con EnchufeSolar.';
  const encoded = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
}

export const HERO_FALLBACK_IMAGE = {
  src: '/src/assets/images/hero_solar_architecture_1796121537428.jpg',
  alt: 'Placas solares monocristalinas integradas en cubierta contemporánea al atardecer en Córdoba',
};

export const MARQUEE_SERVICES = [
  'Autoconsumo Residencial',
  'Autoconsumo Compartido y PPA',
  'Naves Industriales y Pymes',
  'Baterías Inteligentes',
  'Aerotermia y Eficiencia',
  'Cargadores Coche Eléctrico',
  'Subvenciones IBI e IRPF',
  'Compensación de Excedentes',
  'Programa SolarSafe 24/7',
];

export const ABOUT_IMAGES = [
  {
    src: '/src/assets/images/service_projeto_fotovoltaico_1796121536331.jpg',
    alt: 'Ingeniería solar diseñando proyecto de autoconsumo sobre cubierta en Lucena',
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
    id: 'equipo',
    metric: '100% Propio',
    title: 'Equipo técnico en plantilla',
    description:
      'Sin subcontratas ni intermediarios: nuestros ingenieros y montadores responden de principio a fin.',
  },
  {
    id: 'rapidez',
    metric: '1 Día',
    title: 'Instalación residencial rápida',
    description:
      'Montaje limpio en viviendas unifamiliares en una sola jornada con acabado arquitectónico impecable.',
  },
  {
    id: 'subvenciones',
    metric: 'IBI + IRPF',
    title: 'Gestionamos vuestras ayudas',
    description:
      'Tramitamos bonificaciones de IBI, deducciones de IRPF, legalización y compensación de excedentes.',
  },
  {
    id: 'financiacion',
    metric: 'A medida',
    title: 'Financiación flexible',
    description:
      'Cuotas adaptadas para que el ahorro mensual en la factura de la luz pague vuestra instalación.',
  },
];

export const SERVICES_CAROUSEL: SolarServiceCard[] = [
  {
    id: 'residencial',
    rating: '',
    title: 'Autoconsumo Residencial',
    description:
      'Placas solares de alta eficiencia para chalets y viviendas. Bajad vuestra factura de la luz desde el primer día.',
    priceFrom: '',
    image: '/src/assets/images/hero_solar_architecture_1796121537428.jpg',
    imageAlt: 'Instalación de placas solares en vivienda unifamiliar al atardecer',
    whatsappMessage:
      'Hola, quiero un estudio gratuito para Autoconsumo Residencial con EnchufeSolar.',
  },
  {
    id: 'empresas',
    rating: '',
    title: 'Empresas y Naves Industriales',
    description:
      'Sistemas fotovoltaicos de media y alta potencia o modelos PPA para rentabilizar cubiertas industriales.',
    priceFrom: '',
    image: '/src/assets/images/gallery_sobre_solarez_1796121538851.jpg',
    imageAlt: 'Planta solar fotovoltaica de alta capacidad en Andalucía',
    whatsappMessage:
      'Hola, nos interesa un estudio gratuito de placas solares para Empresa o Nave Industrial.',
  },
  {
    id: 'baterias',
    rating: '',
    title: 'Baterías Inteligentes',
    description:
      'Almacenad vuestros excedentes solares del día para consumir energía gratuita durante la noche.',
    priceFrom: '',
    image: '/src/assets/images/service_homologacao_tecnica_1796121537883.jpg',
    imageAlt: 'Inversor híbrido y sistema de gestión energética residencial',
    whatsappMessage:
      'Hola, me gustaría pedir estudio gratuito para instalar Baterías solares.',
  },
  {
    id: 'cargador',
    rating: '',
    title: 'Cargador Coche Eléctrico',
    description:
      'Puntos de recarga integrados con vuestras placas solares para cargar el vehículo usando excedentes del sol.',
    priceFrom: '',
    image: '/src/assets/images/service_projeto_fotovoltaico_1796121536331.jpg',
    imageAlt: 'Planificación técnica de punto de recarga y autoconsumo solar',
    whatsappMessage:
      'Hola, quiero un estudio gratuito para instalar un Cargador de coche eléctrico.',
  },
  {
    id: 'instalacion-rapida',
    rating: '',
    title: 'Instalación Certificada',
    description:
      'Estructuras coplanares o inclinadas en aluminio anodizado, cableado solar UV y puesta en marcha en 1 día.',
    priceFrom: '',
    image: '/src/assets/images/service_instalacao_solar_1796121538716.jpg',
    imageAlt: 'Montadores especializados instalando paneles monocristalinos en cubierta',
    whatsappMessage:
      'Hola, quiero solicitar un estudio gratuito para instalar placas solares en casa.',
  },
  {
    id: 'compartido',
    rating: '',
    title: 'Autoconsumo Compartido y PPA',
    description:
      'Energía solar colectiva para comunidades de vecinos o contratos PPA sin inversión inicial para grandes cubiertas.',
    priceFrom: '',
    image: '/src/assets/images/gallery_sobre_solarez_1796121538851.jpg',
    imageAlt: 'Instalación fotovoltaica compartida para comunidades y naves industriales',
    whatsappMessage:
      'Hola, queremos información sobre Autoconsumo Compartido o contrato PPA con EnchufeSolar.',
  },
  {
    id: 'aerotermia',
    rating: '',
    title: 'Aerotermia y Climatización Solar',
    description:
      'Combinad vuestras placas solares con aerotermia para calefacción, refrigeración y agua caliente sanitaria todo el año.',
    priceFrom: '',
    image: '',
    imageAlt: 'Sistema de climatización eficiente integrado con energía fotovoltaica',
    whatsappMessage:
      'Hola, me gustaría pedir estudio gratuito para combinar Aerotermia y placas solares.',
  },
  {
    id: 'mantenimiento',
    rating: '',
    title: 'Mantenimiento SolarSafe',
    description:
      'Revisión preventiva, monitorización en tiempo real, limpieza técnica con agua osmotizada y bombeo solar agrícola.',
    priceFrom: '',
    image: '/src/assets/images/service_manutencao_limpeza_1796121539115.jpg',
    imageAlt: 'Técnico realizando mantenimiento y limpieza de paneles solares al amanecer',
    whatsappMessage:
      'Hola, necesito presupuesto para Mantenimiento Integral de placas solares o Bombeo solar.',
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
    location: 'Lucena',
    power: '6,6 kWp',
    image: '/src/assets/images/hero_solar_architecture_1796121537428.jpg',
    imageAlt: 'Instalación solar residencial en cubierta inclinada en Lucena',
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'proj-2',
    title: 'Planta de autoconsumo industrial',
    location: 'Pol. Ind. Los Santos, Lucena',
    power: '85 kWp',
    image: '/src/assets/images/gallery_sobre_solarez_1796121538851.jpg',
    imageAlt: 'Campo solar industrial de alta capacidad en Andalucía',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'proj-3',
    title: 'Montaje estructural certificado',
    location: 'Cabra, Córdoba',
    power: '5,4 kWp',
    image: '/src/assets/images/service_instalacao_solar_1796121538716.jpg',
    imageAlt: 'Equipo instalando paneles monocristalinos sobre perfilería de aluminio',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'proj-4',
    title: 'Sala técnica e inversor híbrido',
    location: 'Puente Genil, Córdoba',
    power: '10 kWp + Batería',
    image: '/src/assets/images/service_homologacao_tecnica_1796121537883.jpg',
    imageAlt: 'Cuadro eléctrico de protecciones e inversor solar conectado a red',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'proj-5',
    title: 'Ingeniería y simulación 3D',
    location: 'Montilla, Córdoba',
    power: '15 kWp',
    image: '/src/assets/images/service_projeto_fotovoltaico_1796121536331.jpg',
    imageAlt: 'Estudio de irradiación solar y planos técnicos fotovoltaicos',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'proj-6',
    title: 'Mantenimiento preventivo agrícola',
    location: 'Aguilar de la Frontera, Córdoba',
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
    location: 'Lucena',
    quote:
      'Muy buenos profesionales y una gran instalación. Todo limpio y funcionando desde el primer día.',
  },
  {
    id: 't2',
    name: 'Rubén Vilchez',
    location: 'Lucena',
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
    location: 'Lucena',
    quote:
      'Jóvenes muy atentos que se encargaron de todos los trámites, legalización e IBI. Los volvería a elegir.',
  },
  {
    id: 't5',
    name: 'Juan A. Fernández',
    location: 'Lucena',
    quote:
      'Llevo toda la vida en la construcción y nunca había visto un montaje tan cuidado y profesional en cubierta.',
  },
  {
    id: 't6',
    name: 'Ana Moreno',
    location: 'Lucena',
    quote:
      'Asesoramiento honesto desde la primera llamada hasta la activación de excedentes con la comercializadora.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'subvenciones',
    question: '¿Qué subvenciones, bonificaciones de IBI e IRPF podemos aprovechar?',
    answer:
      'Según vuestro municipio en Córdoba o Andalucía, podéis acceder a bonificaciones del IBI de hasta el 50% durante varios años y a deducciones estatales en el IRPF de entre el 20% y el 60% por mejora de eficiencia energética. Nuestro equipo prepara y presenta todo el expediente por vosotros.',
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
    id: 'compartido-aerotermia',
    question: '¿Ofrecéis autoconsumo compartido para pisos o integración con aerotermia?',
    answer:
      'Sí. Diseñamos instalaciones colectivas para comunidades de propietarios con reparto horario de energía, contratos PPA para naves industriales y sistemas combinados de fotovoltaica con aerotermia para multiplicar el ahorro anual.',
  },
  {
    id: 'financiacion',
    question: '¿Ofrecéis financiación para no pagar todo al contado?',
    answer:
      'Sí. Disponemos de planes de financiación flexibles sin entrada o con cuotas mensuales cómodas, pensadas para que el ahorro en vuestra factura de la luz cubra gran parte de la cuota.',
  },
];
