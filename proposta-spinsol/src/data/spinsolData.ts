export type SpinsolModalType =
  | 'aviso'
  | 'privacidad'
  | 'cookies'
  | { type: 'project'; region: string; location: string; panels: string; inverter: string; image: string; summary: string }
  | null;

export const SPINSOL_COMPANY = {
  brand: 'SpinSol Project',
  phone1Display: '666 60 51 01',
  phone1Href: 'tel:+34666605101',
  whatsappNumber: '34666605101',
  phone2Display: '919 29 06 82',
  phone2Href: 'tel:+34919290682',
  regions: 'Madrid, Castilla-La Mancha y Castilla y León',
  instagramUrl: 'https://www.instagram.com/spinsolproject/',
  proposalLabel: 'Propuesta de diseño · Web no oficial',
} as const;

export function buildSpinsolWhatsApp(text: string): string {
  return `https://wa.me/${SPINSOL_COMPANY.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

export const HERO_SUNRISE_IMAGE =
  '/src/assets/images/spinsol_hero_sunrise_1796151248207.jpg';

export const HERO_STATS = [
  { id: 'inst', prefix: '+', target: 400, suffix: '', label: 'INSTALACIONES', icon: 'sun' },
  { id: 'pob', prefix: '+', target: 200, suffix: '', label: 'POBLACIONES', icon: 'map' },
  { id: 'years', prefix: '', target: 2, suffix: ' AÑOS', label: 'A TU LADO', icon: 'clock' },
] as const;

export const BLUE_BENEFITS = [
  {
    id: 'equipo',
    icon: 'users',
    title: 'EQUIPO PROPIO',
    subtitle: 'Sin subcontratas',
  },
  {
    id: 'ingenieria',
    icon: 'file',
    title: 'INGENIERÍA Y LEGALIZACIÓN',
    subtitle: 'Nos encargamos de todo',
  },
  {
    id: 'calidad',
    icon: 'award',
    title: 'INSTALACIONES DE CALIDAD',
    subtitle: 'Materiales y marcas líderes',
  },
  {
    id: 'posventa',
    icon: 'headphones',
    title: 'POSVENTA REAL',
    subtitle: 'Siempre a tu lado',
  },
] as const;

export const THREE_PILLARS = [
  {
    num: '01',
    title: 'Mostramos',
    text: 'Antes de hablar de tu instalación, queremos que conozcas la nuestra. Te mostramos quiénes somos, cómo trabajamos y, sobre todo, lo que ya hemos hecho: instalaciones reales con imágenes y datos técnicos que puedes comprobar por ti mismo.',
  },
  {
    num: '02',
    title: 'Hacemos',
    text: 'Lo que te mostramos, lo hacemos realidad. Equipo propio de instaladores, sin subcontratas, y departamento de ingeniería que tramita la legalización ante Industria, los permisos del Ayuntamiento y los certificados de eficiencia energética. Diseñamos, tramitamos e instalamos.',
  },
  {
    num: '03',
    title: 'Avanzamos',
    text: 'Cuando se enciende el inversor, nuestro trabajo no termina. Monitorizamos de lunes a viernes las plantas de nuestros clientes: si aparece una incidencia que no has detectado, te llamamos nosotros. Una instalación fotovoltaica no es poner paneles y marcharse.',
  },
] as const;

export const CREDENTIALS_LIST = [
  'Empresa instaladora certificada',
  'Departamento de ingeniería propio',
  'Equipo propio de instaladores, sin subcontratas',
  'Servicio posventa permanente',
];

export const REGIONAL_INSTALLATIONS = [
  {
    id: 'madrid',
    region: 'Madrid',
    panels: '8 × Longi Solar 475W full black',
    inverter: 'Huawei 5KTL-B0',
    location: 'Collado Mediano',
    image: '/src/assets/images/spinsol_collado_madrid_1796151248416.jpg',
    imageAlt: 'Instalación fotovoltaica real en Collado Mediano, Madrid',
    summary:
      'Vivienda unifamiliar en la sierra de Madrid con montaje coplanar de 8 paneles full black y gestión completa de excedentes.',
  },
  {
    id: 'clm',
    region: 'Castilla-La Mancha',
    panels: '12 × Longi Solar 535W',
    inverter: 'Huawei 6KTL-B0',
    location: 'Villarrobledo, Albacete',
    image: '/src/assets/images/spinsol_albacete_clm_1796151248332.jpg',
    imageAlt: 'Instalación solar de 12 módulos en Villarrobledo, Albacete',
    summary:
      'Sistema de alto rendimiento en vivienda unifamiliar manchega con monitorización continua de lunes a viernes.',
  },
  {
    id: 'cyl',
    region: 'Castilla y León',
    panels: '8 × JA Solar 535W',
    inverter: 'Huawei 5KTL-LB0',
    location: 'Arenas de San Pedro, Ávila',
    image: '/src/assets/images/spinsol_avila_cyl_1796151248767.jpg',
    imageAlt: 'Instalación solar en Arenas de San Pedro, Ávila',
    summary:
      'Montaje sobre cubierta de teja e integración estética limpia en el Valle del Tiétar, legalizado en Industria y Ayuntamiento.',
  },
] as const;

export const DIFFICULTY_SOLUTIONS = [
  {
    id: 'tejados',
    title: 'Tejados complicados',
    description: 'Cubiertas de teja, inclinadas o de difícil acceso.',
    image: '/src/assets/images/spinsol_difficult_roof_1796151250103.jpg',
    imageAlt: 'Instalación segura sobre cubierta inclinada y compleja',
  },
  {
    id: 'suelo-fachada',
    title: 'Suelo y fachada',
    description:
      'Cuando el tejado no es la mejor opción, buscamos la superficie que sí lo es.',
    image: '/src/assets/images/gallery_sobre_solarez_1796121538851.jpg',
    imageAlt: 'Instalación fotovoltaica sobre estructura en suelo o fachada',
  },
  {
    id: 'baterias',
    title: 'Baterías y backup',
    description:
      'Para que no te quedes nunca a oscuras y aproveches tu equipo al 100% de ahorro.',
    image: '/src/assets/images/spinsol_battery_backup_1796151249947.jpg',
    imageAlt: 'Inversor híbrido y batería solar con respaldo backup en vivienda',
  },
] as const;

export const SPINSOL_TESTIMONIALS = [
  {
    id: 'javier',
    name: 'Javier Martín',
    city: 'Toledo',
    quote:
      'Desde el primer momento nos explicaron todo de forma muy clara y sin complicaciones. La instalación fue rápida y el equipo estuvo pendiente de todo el proceso, incluso de la parte de la gestión de los excedentes. Estamos muy contentos con el resultado y, sobre todo, con el ahorro que estamos consiguiendo en la factura.',
  },
  {
    id: 'laura',
    name: 'Laura Sánchez',
    city: 'Madrid',
    quote:
      'Llevábamos tiempo pensando en poner placas solares pero no teníamos claro por dónde empezar. En SpinSol Project nos asesoraron según nuestro consumo y nos explicaron las diferentes opciones. Todo el proceso fue mucho más sencillo de lo que esperábamos y estamos muy satisfechos con la instalación.',
  },
  {
    id: 'david',
    name: 'David Rodríguez',
    city: 'Guadalajara',
    quote:
      'Muy buena experiencia de principio a fin. Fueron transparentes con las condiciones, resolvieron todas nuestras dudas y se encargaron de la gestión necesaria para poner la instalación en marcha. Ahora aprovechamos mucho mejor la energía que producimos y hemos notado el ahorro desde los primeros meses.',
  },
] as const;

export const SPINSOL_STEPS = [
  {
    number: '1',
    icon: 'compass',
    title: 'Estudio a medida',
    description:
      'Nuestros técnicos, con más de 10 años de experiencia, estudian tu consumo y te proponen la instalación que necesitas.',
  },
  {
    number: '2',
    icon: 'wrench',
    title: 'Instalación en un día',
    description:
      'Fecha fija e inamovible. Nuestros instaladores plantean previamente cómo será tu instalación y la ejecutan el mismo día, dejando todo limpio.',
  },
  {
    number: '3',
    icon: 'file',
    title: 'Legalización y trámites',
    description:
      'Nuestro departamento de ingeniería tramita Industria, Ayuntamiento y compensación de excedentes.',
  },
  {
    number: '4',
    icon: 'activity',
    title: 'Puesta en marcha y seguimiento',
    description: 'Te damos acceso a la app y monitorizamos tu planta.',
  },
] as const;
