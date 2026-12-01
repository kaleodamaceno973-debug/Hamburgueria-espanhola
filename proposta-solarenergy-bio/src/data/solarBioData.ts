export type LanguageCode = 'ES' | 'EN' | 'SV' | 'DE' | 'FI';

export type ModalContentKey =
  | { type: 'project'; title: string; subtitle: string; description: string; specs: string[]; image: string }
  | { type: 'guide' }
  | { type: 'municipal' }
  | { type: 'pvgis-notes' }
  | { type: 'glossary' }
  | { type: 'methodology' }
  | { type: 'adios' }
  | { type: 'legal'; doc: 'aviso' | 'privacidad' | 'cookies' | 'terminos' };

export const COMPANY = {
  brand: 'SolarEnergy.bio',
  legalName: 'Solarenergy Sur S.L.',
  cif: 'B01955145',
  vat: 'ESB01955145',
  address: 'Calle Isla Gomera, locales 2–3, 29640 Fuengirola, Málaga, España',
  phoneDisplay: '+34 687 177 127',
  phoneHref: 'tel:+34687177127',
  whatsappNumber: '34687177127',
  email: 'info@solarenergy.bio',
  hours: 'Lunes a viernes: 09:00 – 19:00',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+Isla+Gomera,+2,+29640+Fuengirola,+M%C3%A1laga,+Espa%C3%B1a',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Calle+Isla+Gomera+2+29640+Fuengirola+Malaga&t=k&z=18&ie=UTF8&iwloc=&output=embed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=SolarEnergy.bio+Fuengirola+Malaga',
  instagramUrl: 'https://www.instagram.com/solarenergy.bio/',
} as const;

export function buildWhatsAppLink(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_costa_sol_villa_1796150022010.jpg';
export const ARMILLA_IMAGE = '/src/assets/images/pergola_armilla_bipv_1796150023204.jpg';

export interface TrustFigure {
  id: string;
  value: string;
  targetNumber?: number;
  suffix?: string;
  label: string;
}

export const TRUST_FIGURES: TrustFigure[] = [
  {
    id: 'idae',
    value: '2025-03854-E-001',
    label: 'Inscripción PSE en IDAE',
  },
  {
    id: 'rc-limit',
    value: '900.000 €',
    targetNumber: 900000,
    suffix: ' €',
    label: 'Límite RC documentado por siniestro y anualidad',
  },
  {
    id: 'rc-date',
    value: '26/03/2027',
    label: 'Fin de vigencia de la copia de RC aportada',
  },
  {
    id: 'warranty',
    value: '4 años',
    targetNumber: 4,
    suffix: ' años',
    label: 'Garantía contractual de instalación',
  },
];

export const RIBBON_ITEMS = [
  { icon: 'shield', text: 'Garantía contractual de instalación: 4 años' },
  { icon: 'file', text: 'Trámites incluidos' },
  { icon: 'check', text: 'Inscripción PSE en IDAE' },
  { icon: 'sun', text: 'Ingeniería propia en Málaga' },
  { icon: 'award', text: 'Componentes Tier-1 certificados' },
  { icon: 'clock', text: 'Objetivo: respuesta en un día laborable' },
];

export const WORTH_IT_PILLS = [
  { emoji: '💰', text: 'Si pagas > 80€/mes de luz' },
  { emoji: '🏠', text: 'Si tienes tejado propio' },
  { emoji: '☀️', text: 'Si vives en Málaga' },
];

export const PROCESS_STEPS = [
  {
    number: '1',
    emoji: '📡',
    title: 'Revisión Satélite',
    description:
      'Miramos tu tejado por Google Earth para ver espacio y sombras.',
  },
  {
    number: '2',
    emoji: '⚡',
    title: 'Estimación Producción',
    description: 'Calculamos cuánto generarás con datos reales de tu zona.',
  },
  {
    number: '3',
    emoji: '💶',
    title: 'Cálculo Ahorro',
    description: 'Te decimos cuánto te vas a ahorrar al mes en tu factura.',
  },
  {
    number: '4',
    emoji: '🤝',
    title: 'Honestidad',
    description: 'Si no te compensa o es complicado, te lo decimos claro.',
  },
];

export interface BatteryOption {
  id: string;
  label: string;
  sublabel: string;
  kwh: number;
  monthlyExtra: number;
  cashExtra: number;
}

export const BATTERY_OPTIONS: BatteryOption[] = [
  {
    id: 'none',
    label: 'Sin batería',
    sublabel: '0€/mes',
    kwh: 0,
    monthlyExtra: 0,
    cashExtra: 0,
  },
  {
    id: '5kwh',
    label: '5 kWh',
    sublabel: '+30€/mes',
    kwh: 5,
    monthlyExtra: 30,
    cashExtra: 2650,
  },
  {
    id: '10kwh',
    label: '10 kWh',
    sublabel: '+40€/mes',
    kwh: 10,
    monthlyExtra: 40,
    cashExtra: 3950,
  },
  {
    id: '16kwh',
    label: '16 kWh',
    sublabel: '+50€/mes',
    kwh: 16,
    monthlyExtra: 50,
    cashExtra: 5250,
  },
];

export const DWELLING_PRESETS = [
  { id: 'piso', label: 'Piso / Ático', kw: 3.45 },
  { id: 'adosado', label: 'Adosado', kw: 4.6 },
  { id: 'chalet', label: 'Chalet estándar', kw: 5.75 },
  { id: 'villa', label: 'Gran Villa', kw: 9.2 },
  { id: 'empresa', label: 'Nave / Empresa', kw: 15.0 },
];

export interface GoogleReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'r1',
    author: 'Francisco Andrey periago',
    date: 'hace una semana',
    rating: 5,
    text: 'Extraordinarios en los servicios, siempre atentos a cualquier duda sobre la instalación, recomendable 100%',
  },
  {
    id: 'r2',
    author: 'Javier Rodríguez Fernández',
    date: 'hace 8 meses',
    rating: 5,
    text: 'Espectacular el tiempo de respuesta en una semana, cerramos presupuesto y la ejecución. Todo perfecto. Muy buenos profesionales muy atentos serios. los recomiendo 100%. Materiales de primera calidad…',
  },
  {
    id: 'r3',
    author: 'Victor Romo',
    date: 'hace 6 meses',
    rating: 5,
    text: 'Me hicieron una instalación de placas solares y no puedo estar más satisfecho. Ha sido todo de 10, tanto la atención comercial de José Ramón como todas las explicaciones y detalles técnicos con Domingo…',
  },
  {
    id: 'r4',
    author: 'Jose Miguel',
    date: 'hace 2 meses',
    rating: 5,
    text: 'Me hicieron una instalación fantástica, sigue funcionando perfecto tras años de uso, no es una empresa que se desentienda tras haberlo montado. Están ahí durante todo el proceso, me atendió Fran',
  },
];

export interface ProjectCaseSlide {
  id: string;
  title: string;
  meta: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  summary: string;
  specs: string[];
}

export const PROJECT_SLIDES: ProjectCaseSlide[] = [
  {
    id: 'detalle-construccion',
    title: 'Detalle Construcción',
    meta: 'Calidad en cada detalle • Acabado premium',
    ctaLabel: 'Ver Más →',
    image: '/src/assets/images/atico_mijas_bipv_1796150023085.jpg',
    imageAlt: 'Detalle constructivo de estructura fotovoltaica integrada en terraza',
    summary:
      'Estructuras de aluminio lacado a medida, cableado oculto en canalización estanca UV y fijaciones certificadas para clima marítimo.',
    specs: [
      'Perfilería estructural lacada a juego con la arquitectura',
      'Tornillería inoxidable A4 apta para primera línea de costa',
      'Sellado pasamuros estanco y protecciones DC/AC homologadas',
    ],
  },
  {
    id: 'villa-marbella',
    title: 'Villa Unifamiliar - Marbella',
    meta: '20 kWp • 83% ahorro anual estimado • Trina Full Black',
    ctaLabel: 'Ver Caso Completo →',
    image: '/src/assets/images/villa_marbella_solar_1796150022532.jpg',
    imageAlt: 'Instalación solar de 20 kWp con paneles Trina Full Black en villa de Marbella',
    summary:
      'Cobertura eléctrica de vivienda de gran demanda (climatización, piscina climatizada y vehículo eléctrico) en Marbella.',
    specs: [
      'Potencia pico instalada: 20 kWp en módulos Trina Full Black',
      'Ahorro anual estimado: 83% según perfil de consumo diurno',
      'Monitorización por app móvil y compensación de excedentes',
    ],
  },
  {
    id: 'casa-atrio-elviria',
    title: 'Casa Atrio - Elviria',
    meta: '20 kW Híbrido • Pérgola BIPV • Solitek Frameless',
    ctaLabel: 'Ver Caso Completo →',
    image: '/src/assets/images/pergola_armilla_bipv_1796150023204.jpg',
    imageAlt: 'Pérgola solar híbrida Solitek Frameless de 20 kW en Casa Atrio Elviria',
    summary:
      'Proyecto arquitectónico híbrido con doble vidrio sin marco SoliTek integrado sobre pérgola y cubierta principal.',
    specs: [
      '20 kW de inversión híbrida preparada para almacenamiento',
      'Pérgola BIPV con paso de luz natural entre células',
      'Vidrio-vidrio SoliTek Frameless de alta durabilidad',
    ],
  },
  {
    id: 'pergola-atico-mijas',
    title: 'Pérgola Ático - Mijas',
    meta: '6,63 kWp • Diseño BIPV • Solitek Vidrio-Vidrio',
    ctaLabel: 'Ver Caso Completo →',
    image: '/src/assets/images/atico_mijas_bipv_1796150023085.jpg',
    imageAlt: 'Pérgola fotovoltaica vidrio-vidrio de 6,63 kWp en ático de Mijas',
    summary:
      'Sombra arquitectónica y generación eléctrica limpia en una terraza de ático con vistas al Mediterráneo.',
    specs: [
      '6,63 kWp integrados en estructura ligera de terraza',
      'Paneles vidrio-vidrio semitransparentes resistentes al granizo',
      'Legalización en comunidad y puesta en marcha completa',
    ],
  },
  {
    id: 'gran-villa-sotogrande',
    title: 'Gran Villa - Sotogrande',
    meta: '23.4 kWp • Integración Total',
    ctaLabel: 'Ver Caso Completo →',
    image: '/src/assets/images/hero_costa_sol_villa_1796150022010.jpg',
    imageAlt: 'Gran villa en Sotogrande con instalación solar de 23,4 kWp integrada en cubierta',
    summary:
      'Sistema trifásico de alto rendimiento diseñado a medida para equilibrar carga térmica, bombeo y recarga eléctrica.',
    specs: [
      '23,4 kWp distribuidos en dos orientaciones solares',
      'Minimización de impacto visual desde jardín y piscina',
      'Ingeniería, dirección técnica y legalización llave en mano',
    ],
  },
  {
    id: 'proceso-instalacion',
    title: 'Proceso de Instalación',
    meta: 'Estructura a medida • Ingeniería propia',
    ctaLabel: 'Ver Proceso →',
    image: '/src/assets/images/service_instalacao_solar_1796121538716.jpg',
    imageAlt: 'Instaladores propios de SolarEnergy.bio montando estructura a medida',
    summary:
      'Montaje ejecutado por técnicos propios bajo protocolo de seguridad en altura y verificación de pares de apriete.',
    specs: [
      'Replanteo milimétrico sobre cubierta antes de fijar anclajes',
      'Pruebas de aislamiento y puesta en marcha el mismo día',
      'Entrega de boletín CIE y guía de monitorización',
    ],
  },
  {
    id: 'resultado-final-mijas',
    title: 'Resultado Final - Ático Mijas',
    meta: 'Estética + Energía • Valor añadido',
    ctaLabel: 'Ver Proyecto →',
    image: '/src/assets/images/villa_marbella_solar_1796150022532.jpg',
    imageAlt: 'Resultado estético finalizado de instalación solar residencial en Mijas',
    summary:
      'Acabado limpio, revalorización del inmueble y confort térmico en terraza aprovechando cada rayo de sol.',
    specs: [
      'Integración cromática sin cableado visible',
      'Protección frente a sobrecargas y monitorización en tiempo real',
      'Garantía contractual de 4 años en instalación',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'rodolfo',
    name: 'Rodolfo Mansilla',
    role: 'Asesor energético',
    phoneDisplay: '+34 681 88 96 46',
    whatsapp: '34681889646',
    image: '/src/assets/images/advisor_rodolfo_1796150022834.jpg',
    message:
      'Hola Rodolfo, vengo de la web y me gustaría hablar sobre el estudio solar de mi proyecto.',
  },
  {
    id: 'julien',
    name: 'Julien',
    role: 'Asesor energético',
    phoneDisplay: '+34 633 37 47 39',
    whatsapp: '34633374739',
    image: '/src/assets/images/advisor_julien_1796150024180.jpg',
    message:
      'Hola Julien, vengo de la web y me gustaría comentar dudas sobre una instalación de placas solares.',
  },
];

export const OBJECTIONS = [
  {
    myth: 'No tengo factura a mano',
    answer:
      'No pasa nada. No hace falta para decirte si encaja o no en una primera valoración.',
  },
  {
    myth: 'No sé cuánto consumo',
    answer:
      'Lo estimamos por el tamaño de tu vivienda y personas. Es suficiente para empezar.',
  },
  {
    myth: 'No quiero perder tiempo',
    answer: 'Objetivo: respuesta en un día laborable. Sin compromiso.',
  },
];

export const TRUST_CARDS = [
  {
    title: 'Ingeniería vs Comercial',
    description:
      'No enviamos comerciales agresivos. Te atiende un técnico que dimensiona según tu curva de carga real.',
  },
  {
    title: 'Garantía y SAT Local',
    description:
      '4 años de garantía en instalación (doble legal). Si surge un problema, estamos aquí, no en un call center.',
  },
  {
    title: 'Componentes Tier-1',
    description:
      'Solo trabajamos con Huawei, Fronius, Victron, Aiko y marcas de primera línea. Nada de "marca blanca".',
  },
  {
    title: 'Transparencia Total',
    description:
      'Legalización incluida. Sin sorpresas. El precio del presupuesto es el precio final.',
  },
];

export const PVGIS_SCENARIOS = [
  {
    panels: '6 placas',
    production: '5,94 MWh',
    investment: '~4.500 €',
  },
  {
    panels: '10 placas',
    production: '9,90 MWh',
    investment: '~6.500 €',
  },
  {
    panels: '14 placas',
    production: '13,86 MWh',
    investment: '~8.900 €',
  },
];

export type FaqCategory =
  | 'Residencial'
  | 'Industrial / Empresa'
  | 'Comunidades'
  | 'Baterías';

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  categories: FaqCategory[];
}

export interface FaqGroup {
  letter: string;
  title: string;
  items: FaqEntry[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    letter: 'A',
    title: 'Coste y Rentabilidad',
    items: [
      {
        id: 'a1',
        question: '¿Cuánto cuesta una instalación de placas solares?',
        answer:
          'Depende de la potencia, accesibilidad del tejado, tipo de estructura y si incluyes batería. Como referencia orientativa en viviendas de Málaga, los sistemas parten de unos pocos miles de euros con legalización incluida tras revisión técnica.',
        categories: ['Residencial', 'Comunidades'],
      },
      {
        id: 'a2',
        question: '¿Cuánto puedo ahorrar con fotovoltaica?',
        answer:
          'El ahorro real depende de cuánta energía consumas durante las horas de sol y de tu tarifa eléctrica. Revisamos primero tu tejado y hábitos para darte una estimación prudente antes de decidir.',
        categories: ['Residencial', 'Industrial / Empresa'],
      },
      {
        id: 'a3',
        question: '¿En cuánto tiempo se amortiza la inversión?',
        answer:
          'Varía según consumo, potencia instalada y posibles deducciones fiscales o bonificaciones municipales vigentes. La mayoría de proyectos domésticos y comerciales muestran retornos graduales a medio plazo que calculamos caso a caso.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'a4',
        question: "¿Puedo llegar a 'factura 0€'?",
        answer:
          'Con placas solares y compensación de excedentes se reduce significativamente el término de energía, pero suelen mantenerse costes fijos regulados e impuestos salvo casos con batería optimizada y tarifa adecuada. Preferimos explicártelo con total claridad.',
        categories: ['Residencial', 'Baterías'],
      },
    ],
  },
  {
    letter: 'B',
    title: 'Subvenciones e Incentivos',
    items: [
      {
        id: 'b1',
        question: '¿Están disponibles las ayudas INEA e INCEA?',
        answer:
          'Las convocatorias públicas autonómicas y estatales abren y cierran por cupo y vigencia oficial. Comprobamos el estado real de cada línea en el momento de tu estudio para no basar tu rentabilidad en ayudas cerradas.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'b2',
        question: '¿Gestionáis vosotros las subvenciones?',
        answer:
          'Sí, siempre que haya una convocatoria abierta aplicable a tu caso, preparamos la memoria técnica y la documentación justificativa necesaria para tramitarla.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'b3',
        question: '¿Qué deducción IRPF puede tener una instalación solar?',
        answer:
          'En 2026 existen deducciones estatales por mejora de eficiencia energética condicionadas a certificados de eficiencia antes y después de la obra y a los límites legales. Entregamos la documentación técnica para que tu asesor fiscal valide tu tramo exacto.',
        categories: ['Residencial'],
      },
      {
        id: 'b4',
        question: '¿Hay bonificación de IBI en mi pueblo?',
        answer:
          'Varios ayuntamientos de Málaga y la Costa del Sol contemplan bonificaciones de IBI o ICIO, aunque sus ordenanzas cambian con frecuencia. Verificamos la ordenanza vigente en tu municipio antes de contemplarla.',
        categories: ['Residencial', 'Comunidades'],
      },
    ],
  },
  {
    letter: 'C',
    title: 'Permisos y Trámites',
    items: [
      {
        id: 'c1',
        question: '¿Es legal el autoconsumo en España?',
        answer:
          'Totalmente legal y regulado por el Real Decreto 244/2019, sin impuestos al sol y con mecanismo simplificado de compensación de excedentes.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'c2',
        question: '¿Qué permisos necesito?',
        answer:
          'Habitualmente una declaración responsable o comunicación de obra menor ante el ayuntamiento, además del Certificado de Instalación Eléctrica (CIE) y registro autonómico en Industria. Nos encargamos de la tramitación.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'c3',
        question: '¿Cuánto tardan los trámites?',
        answer:
          'La preparación de la comunicación municipal suele ser rápida, mientras que la activación definitiva de excedentes tras registrar el CIE depende de los plazos administrativos de distribuidora y comercializadora.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
    ],
  },
  {
    letter: 'D',
    title: 'Diseño e Instalación',
    items: [
      {
        id: 'd1',
        question: '¿Mi tejado es apto para solar?',
        answer:
          'Analizamos superficie útil, orientación, inclinación y posibles sombras por satélite antes de visitar la vivienda. Casi todas las cubiertas inclinadas o planas permiten soluciones adaptadas o pérgolas BIPV.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'd2',
        question: '¿Qué pasa si tengo sombras?',
        answer:
          'Estudiamos el sombreado horario real. Cuando hay chimeneas, árboles o petos cercanos, diseñamos el campo con inversores adecuados u optimizadores por módulo para minimizar pérdidas.',
        categories: ['Residencial', 'Industrial / Empresa'],
      },
      {
        id: 'd3',
        question: '¿Cuántas placas necesito?',
        answer:
          'Depende de tu demanda anual y perfil horario (climatización, piscina, aerotermia o vehículo eléctrico). Lo dimensionamos tras revisar tu consumo o tipo de vivienda sin sobredimensionar sin motivo.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
    ],
  },
  {
    letter: 'E',
    title: 'Baterías y Excedentes',
    items: [
      {
        id: 'e1',
        question: '¿Qué son los excedentes?',
        answer:
          'Es la electricidad que producen tus placas durante el día y no consumes en ese momento en la vivienda o nave, vertiéndose automáticamente a la red si la instalación está acogida a compensación.',
        categories: ['Residencial', 'Baterías', 'Industrial / Empresa'],
      },
      {
        id: 'e2',
        question: '¿Cómo funciona la compensación?',
        answer:
          'Tu comercializadora valora los kWh vertidos según tu contrato y los descuenta del importe de energía consumida en tu factura mensual, hasta el límite regulado de ese término.',
        categories: ['Residencial', 'Baterías', 'Comunidades'],
      },
    ],
  },
  {
    letter: 'F',
    title: 'Ejecución y Obra',
    items: [
      {
        id: 'f1',
        question: '¿Cuánto tarda la obra?',
        answer:
          'En viviendas unifamiliares estándar, el montaje físico suele completarse en 1 jornada de trabajo. En naves industriales, comunidades o pérgolas BIPV a medida puede requerir algún día adicional.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'f2',
        question: '¿Se corta la luz al instalar?',
        answer:
          'Solo se realiza una breve desconexión programada y puntual en el cuadro eléctrico para conectar protecciones e inversor con seguridad; el resto de la jornada mantienes suministro normal.',
        categories: ['Residencial', 'Industrial / Empresa'],
      },
    ],
  },
  {
    letter: 'G',
    title: 'Mantenimiento y Garantías',
    items: [
      {
        id: 'g1',
        question: '¿Qué mantenimiento requiere?',
        answer:
          'Es reducido al no existir piezas móviles en los módulos. Conviene comprobar periódicamente la producción en la aplicación y revisar protecciones eléctricas según recomendación del fabricante.',
        categories: ['Residencial', 'Industrial / Empresa', 'Baterías'],
      },
      {
        id: 'g2',
        question: '¿Hay que limpiar las placas?',
        answer:
          'En zonas costeras o tras episodios de calima en Málaga, una limpieza suave periódica con agua ayuda a recuperar captación si se acumula polvo mineral sobre el vidrio.',
        categories: ['Residencial', 'Industrial / Empresa', 'Comunidades'],
      },
      {
        id: 'g3',
        question: '¿Puedo ver la producción en el móvil?',
        answer:
          'Sí. Dejamos configurada la aplicación del fabricante (Huawei, Fronius o Victron) en tu teléfono para ver en tiempo real lo que generas, consumes, almacenas o viertes a red.',
        categories: ['Residencial', 'Industrial / Empresa', 'Baterías'],
      },
      {
        id: 'g4',
        question: '¿Qué garantías tienen?',
        answer:
          'Ofrecemos 4 años de garantía contractual de instalación (el doble del mínimo legal), además de las garantías propias del fabricante en inversores, baterías LFP y paneles Tier-1.',
        categories: ['Residencial', 'Industrial / Empresa', 'Baterías', 'Comunidades'],
      },
    ],
  },
];

export const UI_TRANSLATIONS: Record<
  LanguageCode,
  {
    proposalTag: string;
    heroTitle: string;
    heroSubtitle: string;
    heroLead: string;
    heroQuickPrompt: string;
    heroCta: string;
    menuTitle: string;
    contactCta: string;
    calcCta: string;
    footerCopyright: string;
  }
> = {
  ES: {
    proposalTag: 'Propuesta de diseño · Web no oficial',
    heroTitle: 'Ingeniería e instalación de placas solares',
    heroSubtitle: 'en Málaga y la Costa del Sol',
    heroLead:
      'Diseño, instalación, legalización y monitorización para viviendas, comunidades y empresas.',
    heroQuickPrompt:
      'Descubre en 1 minuto si la energía solar encaja en tu proyecto.',
    heroCta: 'QUE ME DIGÁIS SI COMPENSA',
    menuTitle: 'Navegación',
    contactCta: 'Solicitar Estudio Gratuito',
    calcCta: '🔒 DESBLOQUEAR PRECIO Y OFERTA',
    footerCopyright:
      'Copyright © 2026 SolarEnergy.bio. Todos los derechos reservados. SolarEnergy.bio es una marca comercial operada por Solarenergy Sur, S.L.',
  },
  EN: {
    proposalTag: 'Design Proposal · Unofficial Site',
    heroTitle: 'Solar panel engineering and installation',
    heroSubtitle: 'in Málaga & Costa del Sol',
    heroLead:
      'Design, installation, legalization, and monitoring for homes, communities, and businesses.',
    heroQuickPrompt:
      'Find out in 1 minute if solar energy fits your property.',
    heroCta: 'TELL ME IF IT IS WORTH IT',
    menuTitle: 'Navigation',
    contactCta: 'Request Free Study',
    calcCta: '🔒 UNLOCK PRICE & QUOTE',
    footerCopyright:
      'Copyright © 2026 SolarEnergy.bio. All rights reserved. SolarEnergy.bio is a brand operated by Solarenergy Sur, S.L.',
  },
  SV: {
    proposalTag: 'Designförslag · Inofficiell webbplats',
    heroTitle: 'Solcellsinstallation och ingenjörskonst',
    heroSubtitle: 'i Málaga och Costa del Sol',
    heroLead:
      'Projektering, installation, godkännande och övervakning för bostäder, föreningar och företag.',
    heroQuickPrompt:
      'Ta reda på på 1 minut om solenergi passar ditt projekt.',
    heroCta: 'KOLLA OM DET LÖNAR SIG',
    menuTitle: 'Navigering',
    contactCta: 'Begär kostnadsfri analys',
    calcCta: '🔒 LÅS UPP PRIS & OFFERT',
    footerCopyright:
      'Copyright © 2026 SolarEnergy.bio. Alla rättigheter förbehållna. SolarEnergy.bio drivs av Solarenergy Sur, S.L.',
  },
  DE: {
    proposalTag: 'Designvorschlag · Inoffizielle Website',
    heroTitle: 'Planung und Installation von Solaranlagen',
    heroSubtitle: 'in Málaga & Costa del Sol',
    heroLead:
      'Planung, Montage, Anmeldung und Monitoring für Wohnhäuser, Gemeinschaften und Unternehmen.',
    heroQuickPrompt:
      'Finden Sie in 1 Minute heraus, ob sich Solarenergie für Sie lohnt.',
    heroCta: 'PRÜFEN, OB ES SICH LOHNT',
    menuTitle: 'Navigation',
    contactCta: 'Kostenlose Studie anfordern',
    calcCta: '🔒 PREIS & ANGEBOT FREISCHALTEN',
    footerCopyright:
      'Copyright © 2026 SolarEnergy.bio. Alle Rechte vorbehalten. SolarEnergy.bio wird betrieben von Solarenergy Sur, S.L.',
  },
  FI: {
    proposalTag: 'Suunnitteluehdotus · Epävirallinen sivusto',
    heroTitle: 'Aurinkopaneelien suunnittelu ja asennus',
    heroSubtitle: 'Málagassa ja Costa del Solilla',
    heroLead:
      'Suunnittelu, asennus, luvitus ja seuranta koteihin, taloyhtiöihin ja yrityksille.',
    heroQuickPrompt:
      'Selvitä minuutissa, sopiiko aurinkoenergia kohteeseesi.',
    heroCta: 'KERRO KANNATTAAKO SE',
    menuTitle: 'Valikko',
    contactCta: 'Pyydä ilmainen arvio',
    calcCta: '🔒 AVAA HINTA JA TARJOUS',
    footerCopyright:
      'Copyright © 2026 SolarEnergy.bio. Kaikki oikeudet pidätetään. SolarEnergy.bio toimii yhtiön Solarenergy Sur, S.L. alla.',
  },
};
