export interface SolarServiceCard {
  id: string;
  subbrand?: string;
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
  city: 'toda España',
  region: 'Andalucía, Castilla y León, A Coruña, Norte y Valencia',
  address: 'Delegaciones en Andalucía, Castilla y León, A Coruña, Norte y Valencia',
  hours: 'Lunes a viernes: 9:00h - 14:00h / 17:00h - 20:00h',
  // Pendiente de los datos reales de la empresa
  email: '',
  phoneDisplay: '',
  phoneHref: '',
  whatsappNumber: '',
  yearsExperience: '15',
  installationsCount: '1.450',
  warrantyYears: '25',
} as const;

/** Sin número de WhatsApp todavía: los botones llevan al formulario de contacto. */
export const HAS_WHATSAPP = COMPANY_INFO.whatsappNumber.length > 0;

export function getWhatsAppUrl(message?: string): string {
  if (!HAS_WHATSAPP) return '#contacto';
  const defaultMessage =
    'Hola, quiero más información y un estudio gratuito con EnchufeSolar.';
  const encoded = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
}

export const HERO_FALLBACK_IMAGE = {
  src: '/src/assets/images/hero_solar_architecture_1796121537428.jpg',
  alt: 'Placas solares monocristalinas integradas en cubierta contemporánea al atardecer en Córdoba',
};

export const MARQUEE_SERVICES = [
  'solarhome',
  'solarbusiness',
  'solarPPA',
  'clubsolar',
  'solarstorage',
  'solarsafe',
  'inmoVE',
  'energymanager',
  'ecoheat',
];

export const DELEGACIONES = ['Andalucía', 'Castilla y León', 'A Coruña', 'Norte', 'Valencia'];

export const ABOUT_IMAGES = [
  { src: '/img/industrial.jpg', alt: 'Cubierta industrial con autoconsumo fotovoltaico de EnchufeSolar' },
  { src: '/img/almacenamiento.jpg', alt: 'Baterías solarstorage BUSINESS instaladas por EnchufeSolar' },
  { src: '/img/mantenimiento.jpg', alt: 'Técnico de EnchufeSolar realizando mantenimiento de placas solares' },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  { id: 'viabilidad', metric: 'Estudio', title: 'Estudio de viabilidad', description: 'Elaboramos la mejor propuesta posible para adaptarnos a tus necesidades.' },
  { id: 'financiacion', metric: 'Ayudas', title: 'Financiación y subvenciones', description: 'Gestionamos tu solicitud de ayuda para poner placas solares y conseguimos la mejor financiación.' },
  { id: 'tramites', metric: '100% legal', title: 'Instalación y trámites legales', description: 'Completamos el proceso para que tu instalación esté totalmente legalizada.' },
  { id: 'garantia', metric: '+15 años', title: 'Garantía profesional', description: 'Combinamos la experiencia de más de 15 años en el sector con materiales de primera calidad.' },
];

export const SERVICES_CAROUSEL: SolarServiceCard[] = [
  {
    id: 'industrial',
    subbrand: 'solarbusiness',
    rating: '',
    title: 'Autoconsumo industrial',
    description: 'Reduce los gastos de tu empresa. Los paneles solares son la herramienta perfecta para mantener la competitividad de tu negocio.',
    priceFrom: '',
    image: '/img/industrial.jpg',
    imageAlt: 'Cubierta industrial con paneles solares',
    whatsappMessage: 'Hola, quiero información sobre autoconsumo industrial (solarbusiness).',
  },
  {
    id: 'residencial',
    subbrand: 'solarhome',
    rating: '',
    title: 'Autoconsumo residencial',
    description: 'Genera tu propia energía gracias al autoconsumo solar fotovoltaico. Instala placas solares y comienza a ahorrar en tu factura de la luz.',
    priceFrom: '',
    image: '/img/residencial.jpg',
    imageAlt: 'Tejado de vivienda con placas solares',
    whatsappMessage: 'Hola, quiero información sobre autoconsumo residencial (solarhome).',
  },
  {
    id: 'ppa',
    subbrand: 'solarPPA',
    rating: '',
    title: 'Autoconsumo por PPA',
    description: 'Instala una planta solar en tu tejado y benefíciate de su energía sin realizar ninguna inversión.',
    priceFrom: '',
    image: '/img/ppa.jpg',
    imageAlt: 'Gran cubierta con planta solar en modalidad PPA',
    whatsappMessage: 'Hola, me interesa el autoconsumo por PPA (solarPPA).',
  },
  {
    id: 'compartido',
    subbrand: 'clubsolar',
    rating: '',
    title: 'Autoconsumo compartido',
    description: 'La solución perfecta para beneficiarte del autoconsumo sin necesidad de disponer de superficie para acometer tu instalación.',
    priceFrom: '',
    image: '/img/compartido.jpg',
    imageAlt: 'Instalación solar compartida junto a un barrio residencial',
    whatsappMessage: 'Hola, me interesa el autoconsumo compartido (clubsolar).',
  },
  {
    id: 'almacenamiento',
    subbrand: 'solarstorage',
    rating: '',
    title: 'Almacenamiento',
    description: 'Aprovecha los excedentes de tu instalación de placas solares añadiendo baterías y utiliza la energía que no consumas en cualquier momento.',
    priceFrom: '',
    image: '/img/almacenamiento.jpg',
    imageAlt: 'Armarios de baterías solarstorage BUSINESS',
    whatsappMessage: 'Hola, quiero información sobre baterías (solarstorage).',
  },
  {
    id: 'mantenimiento',
    subbrand: 'solarsafe',
    rating: '',
    title: 'Mantenimiento',
    description: 'Nos encargamos de la monitorización y mantenimiento de tu instalación solar, garantizando la máxima producción en todo momento.',
    priceFrom: '',
    image: '/img/mantenimiento.jpg',
    imageAlt: 'Técnico fijando un panel solar',
    whatsappMessage: 'Hola, quiero información sobre mantenimiento (solarsafe).',
  },
  {
    id: 'recarga',
    subbrand: 'inmoVE',
    rating: '',
    title: 'Puntos de recarga',
    description: 'Recarga fácilmente tu coche eléctrico con total tranquilidad gracias a las mejores soluciones de recarga del mercado. No tendrás que preocuparte de nada.',
    priceFrom: '',
    image: '/img/recarga.jpg',
    imageAlt: 'Cargador inmoVE conectado a un coche eléctrico',
    whatsappMessage: 'Hola, quiero instalar un punto de recarga (inmoVE).',
  },
  {
    id: 'facturas',
    subbrand: 'energymanager',
    rating: '',
    title: 'Optimización de facturas',
    description: 'Olvídate de pagar más en tu factura de la luz. Te ayudamos a encontrar la comercializadora que mejor se adapta a tu consumo energético.',
    priceFrom: '',
    image: '/img/facturas.jpg',
    imageAlt: 'Asesor energético revisando facturas',
    whatsappMessage: 'Hola, quiero optimizar mi factura de la luz (energymanager).',
  },
  {
    id: 'aerotermia',
    subbrand: 'ecoheat',
    rating: '',
    title: 'ACS por aerotermia',
    description: 'Instala un aerotermo y disfruta de agua caliente sanitaria en tu vivienda o negocio pagando hasta un 70% menos en tu factura de energía.',
    priceFrom: '',
    image: '/img/aerotermia.jpg',
    imageAlt: 'Agua caliente sanitaria con aerotermia',
    whatsappMessage: 'Hola, quiero información sobre ACS por aerotermia (ecoheat).',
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
    location: 'Andalucía',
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
    location: 'Valencia',
    quote:
      'Muy buenos profesionales y una gran instalación. Todo limpio y funcionando desde el primer día.',
  },
  {
    id: 't2',
    name: 'Rubén Vilchez',
    location: 'A Coruña',
    quote:
      'Los recomiendo al 100%. El trato técnico y el trabajo de los montadores fue excepcional de principio a fin.',
  },
  {
    id: 't3',
    name: 'David Montaño',
    location: 'Castilla y León',
    quote:
      'Equipo profesional, cercano y sin complicaciones. Nos explicaron cada paso y el ahorro en la factura es real.',
  },
  {
    id: 't4',
    name: 'María Galán',
    location: 'Norte',
    quote:
      'Jóvenes muy atentos que se encargaron de todos los trámites, legalización e IBI. Los volvería a elegir.',
  },
  {
    id: 't5',
    name: 'Juan A. Fernández',
    location: 'Andalucía',
    quote:
      'Llevo toda la vida en la construcción y nunca había visto un montaje tan cuidado y profesional en cubierta.',
  },
  {
    id: 't6',
    name: 'Ana Moreno',
    location: 'Andalucía',
    quote:
      'Asesoramiento honesto desde la primera llamada hasta la activación de excedentes con la comercializadora.',
  },
];

export const FAQS: FaqItem[] = [
  { id: 'bateria-sin-placas', question: '¿Puedo instalar una batería en casa o en mi empresa sin tener placas solares?', answer: 'Sí. La disposición adicional tercera del RD 1063/2026 crea las modalidades de autoconsumo con almacenamiento distribuido. Esto permite instalar baterías detrás del contador sin paneles fotovoltaicos bajo las reglas del Real Decreto 244/2019. Sus trámites de alta y condiciones económicas siguen pendientes de desarrollo reglamentario.' },
  { id: 'v2g', question: '¿Qué es un punto de recarga bidireccional (V2G) y qué necesito para usarlo?', answer: 'Es un cargador capaz de enviar electricidad en dos direcciones. Carga la batería del coche eléctrico y devuelve parte de esa energía a la vivienda (V2H), al edificio (V2B) o a la red (V2G). Tanto el vehículo como el cargador deben ser bidireccionales.' },
  { id: 'kwp-kwh', question: '¿Qué diferencia hay entre kWp y kWh al dimensionar una instalación industrial?', answer: 'El kilovatio pico (kWp) indica la potencia máxima del campo fotovoltaico en condiciones estándar. El kilovatio hora (kWh) mide la energía real generada o consumida a lo largo del tiempo. Una planta de 100 kWp producirá más o menos kWh según la provincia, la orientación de la cubierta y las sombras.' },
  { id: 'normativa', question: '¿Qué normativa regula el autoconsumo solar en empresas en España?', answer: 'Principalmente el Real Decreto 244/2019, que establece las condiciones administrativas, técnicas y económicas tanto para modalidades sin excedentes como con excedentes acogidos a compensación o venta a red.' },
  { id: 'amortizacion', question: '¿En cuánto tiempo se amortiza una planta fotovoltaica en una pyme o industria?', answer: 'El periodo de retorno estimado suele situarse entre 3 y 6 años en instalaciones industriales bien dimensionadas, aunque nunca es un plazo fijo: depende del autoconsumo directo, el precio del kWh, la radiación de la zona y las ayudas vigentes.' },
  { id: 'contador', question: '¿Qué ocurre si la distribuidora retrasa la instalación del contador de generación neta?', answer: 'Si alquilas el contador a la distribuidora, la compañía tiene un plazo máximo de un mes para instalarlo. Si existe alguna incidencia técnica, se fija una única revisión adicional en un plazo máximo de otro mes.' },
];

export const NEWS = [
  { id: 'rd1063', date: '1 diciembre, 2026', title: 'Nuevas reglas para baterías, contadores y factura de la luz – RD 1063/2026', image: '/img/blog-rd1063.jpg' },
  { id: 'compartido', date: '26 noviembre, 2026', title: 'Autoconsumo compartido y comunidades energéticas: qué cambia con la nueva ley', image: '/img/blog-compartido.jpg' },
  { id: 'electrointensivos', date: '25 noviembre, 2026', title: 'Consumidores electrointensivos 2027: cambios del RD 978/2026', image: '/img/blog-electrointensivos.jpg' },
  { id: 'costes', date: '20 noviembre, 2026', title: 'Costes energéticos en empresas e impagos B2B: cómo proteger tu margen en 2027', image: '/img/blog-costes.jpg' },
];
