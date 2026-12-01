import heroAlgecirasImg from '../assets/images/unsol_hero_algeciras_1796152273173.jpg';
import bombeoCampoImg from '../assets/images/unsol_bombeo_campo_1796152273083.jpg';
import aisladaBateriasImg from '../assets/images/unsol_aislada_baterias_1796152273694.jpg';
import empresaNavesImg from '../assets/images/unsol_empresa_naves_1796152274198.jpg';

export type UnsolModalType =
  | null
  | { type: 'service'; item: UnsolService }
  | { type: 'legal' }
  | { type: 'privacidad' }
  | { type: 'cookies' };

export const UNSOL_HERO_IMAGE = heroAlgecirasImg;

export const UNSOL_CONTACT = {
  brand: 'Unsol Gestión',
  tagline: 'Empresa de energías renovables en Algeciras',
  location: 'Algeciras (Cádiz) · Campo de Gibraltar y toda España',
  phones: [
    { label: 'Móvil / WhatsApp', display: '678 638 111', tel: '+34678638111' },
    { label: 'Atención técnica', display: '678 584 489', tel: '+34678584489' },
    { label: 'Oficina Algeciras', display: '956 775 105', tel: '+34956775105' },
  ],
  emails: [
    { label: 'Administración', address: 'administracion@unsolgestion.com' },
    { label: 'Ingeniería y dirección', address: 'jgarcia@unsolgestion.com' },
  ],
  whatsappNumber: '34678638111',
  officialUrl: 'https://www.unsolgestion.com/',
};

export function buildUnsolWhatsApp(text: string): string {
  return `https://wa.me/${UNSOL_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export interface UnsolService {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  applications: string[];
}

export const UNSOL_SERVICES: UnsolService[] = [
  {
    id: 'autoconsumo',
    tag: 'Viviendas y Comunidades',
    title: 'Autoconsumo conectado a red',
    subtitle: 'Reduce tu factura eléctrica aprovechando el sol de la Bahía de Algeciras',
    summary:
      'Dimensionamiento preciso según tu curva real de consumo, con compensación simplificada de excedentes o integración con baterías híbridas para maximizar cada kilovatio generado.',
    image: heroAlgecirasImg,
    imageAlt:
      'Chalet con instalación solar fotovoltaica orientada hacia la Bahía de Algeciras al atardecer',
    highlights: [
      'Ahorro directo desde el primer mes en tu factura eléctrica',
      'Legalización completa y compensación de excedentes en comercializadora',
      'Monitorización de producción y consumo en tiempo real desde el móvil',
    ],
    applications: ['Chalets y unifamiliares', 'Adosados', 'Comunidades de vecinos'],
  },
  {
    id: 'bombeo',
    tag: 'Agricultura e Industria',
    title: 'Bombeo de agua solar',
    subtitle: 'Sistemas autónomos para riego, pozos y trasvase sin coste de red ni diésel',
    summary:
      'Solución fiable y rentable para explotaciones agrícolas, fincas ganaderas y comunidades de regantes. Variadores solares dedicados que arrancan con los primeros rayos de sol.',
    image: bombeoCampoImg,
    imageAlt:
      'Campo solar sobre estructura metálica alimentando un sistema de bombeo de agua agrícola en Cádiz',
    highlights: [
      'Eliminación total de grupos electrógenos de gasóleo y mantenimientos mecánicos',
      'Caudal adaptado a bomba sumergible o de superficie existente',
      'Estructuras hincadas o con zapata calculadas frente a viento de Levante y Poniente',
    ],
    applications: ['Fincas agrícolas', 'Pozos profundos', 'Riego por goteo y balsas'],
  },
  {
    id: 'aislada',
    tag: 'Independencia Total',
    title: 'Instalaciones aisladas con baterías',
    subtitle: 'Electricidad limpia y estable en zonas sin acceso a red eléctrica convencional',
    summary:
      'Ingeniería energética para cortijos, viviendas rurales y casas de campo en el entorno de Tarifa, Los Barrios o Jimena. Bancos de baterías de litio dimensionados para autonomía garantizada.',
    image: aisladaBateriasImg,
    imageAlt:
      'Vivienda rural autosuficiente con paneles fotovoltaicos y acumulación energética en el Campo de Gibraltar',
    highlights: [
      'Autonomía real dimensionada para invierno, electrodomésticos y climatización',
      'Inversores cargadores híbridos preparados para apoyo auxiliar si fuera necesario',
      'Adiós a acometidas eléctricas costosas o cortes de suministro rural',
    ],
    applications: ['Viviendas rurales', 'Cortijos y casetas', 'Instalaciones turísticas rurales'],
  },
  {
    id: 'empresas',
    tag: 'Industria y Cubiertas',
    title: 'Empresas y huertos solares',
    subtitle: 'Competitividad energética para naves industriales, comercios y proyectos de suelo',
    summary:
      'Análisis de maxímetros, optimización fiscal y ejecución de cubiertas industriales o plantas en suelo en el polígono industrial y puertos del sur peninsular.',
    image: empresaNavesImg,
    imageAlt:
      'Nave industrial equipada con planta fotovoltaica de autoconsumo en el área logística de Algeciras',
    highlights: [
      'Producción solar coincidente al 100 % con las horas de mayor actividad laboral',
      'Estudio técnico-económico con TIR, VAN y amortización real antes de invertir',
      'Tramitación íntegra de licencias municipales, Industria y punto de acceso',
    ],
    applications: ['Naves industriales', 'Comercios y hostelería', 'Huertos solares'],
  },
];

export type CalculatorMode = 'autoconsumo' | 'aislada' | 'bombeo' | 'empresa';

export interface CalculatorPreset {
  id: CalculatorMode;
  label: string;
  inputLabel: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  helper: string;
}

export const CALCULATOR_MODES: CalculatorPreset[] = [
  {
    id: 'autoconsumo',
    label: 'Autoconsumo hogar',
    inputLabel: 'Gasto mensual medio en factura de luz',
    unit: '€/mes',
    min: 50,
    max: 350,
    step: 10,
    defaultValue: 130,
    helper: 'Orientado a chalets, adosados y unifamiliares en la provincia de Cádiz.',
  },
  {
    id: 'aislada',
    label: 'Vivienda aislada',
    inputLabel: 'Consumo diario estimado de la vivienda',
    unit: 'kWh/día',
    min: 5,
    max: 35,
    step: 1,
    defaultValue: 14,
    helper: 'Incluye banco de baterías de litio para autonomía nocturna y días nublados.',
  },
  {
    id: 'bombeo',
    label: 'Bombeo solar',
    inputLabel: 'Potencia nominal de la bomba de agua',
    unit: 'CV',
    min: 2,
    max: 40,
    step: 1,
    defaultValue: 10,
    helper: 'Cálculo preliminar para bombas sumergibles o horizontales con variador solar.',
  },
  {
    id: 'empresa',
    label: 'Empresa y nave',
    inputLabel: 'Factura eléctrica mensual del negocio',
    unit: '€/mes',
    min: 300,
    max: 4500,
    step: 100,
    defaultValue: 1100,
    helper: 'Consumo diurno industrial o comercial con elevada tasa de autoconsumo directo.',
  },
];

export interface UnsolStep {
  number: string;
  title: string;
  desc: string;
}

export const UNSOL_PROCESS_STEPS: UnsolStep[] = [
  {
    number: '01',
    title: 'Estudio técnico personalizado',
    desc: 'Analizamos tu factura eléctrica, bomba de riego o necesidades de autonomía aislada junto con la orientación real del emplazamiento en Algeciras o cualquier punto de España.',
  },
  {
    number: '02',
    title: 'Presupuesto claro sin sorpresas',
    desc: 'Te presentamos una propuesta cerrada con equipos de primeras marcas, producción anual esperada bajo irradiación local y plazos realistas de amortización.',
  },
  {
    number: '03',
    title: 'Instalación segura y certificada',
    desc: 'Montaje mecánico preparado frente a vientos costeros (Levante y Poniente), cableado protegido y puesta en marcha verificada por técnicos especializados.',
  },
  {
    number: '04',
    title: 'Trámites, legalización y ayudas',
    desc: 'Gestionamos el boletín eléctrico, registro ante Industria, licencia municipal, compensación de excedentes y tramitación de subvenciones o bonificaciones fiscales disponibles.',
  },
];

export interface RegionalProject {
  zone: string;
  municipality: string;
  type: string;
  power: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export const REGIONAL_PROJECTS: RegionalProject[] = [
  {
    zone: 'Campo de Gibraltar',
    municipality: 'Algeciras · Pelayo / El Rinconcillo',
    type: 'Autoconsumo residencial con acumulación',
    power: '6,0 kWp + 10 kWh',
    detail: 'Estructura reforzada de aluminio anodizado apta para brisa marina del Estrecho.',
    image: heroAlgecirasImg,
    imageAlt: 'Instalación residencial de autoconsumo solar en Algeciras',
  },
  {
    zone: 'Sector Agropecuario',
    municipality: 'Los Barrios · Jimena de la Frontera',
    type: 'Bombeo solar directo de pozo',
    power: '12,6 kWp · Bomba 10 CV',
    detail: 'Riego autónomo durante todo el año sin consumo de gasóleo agrícola.',
    image: bombeoCampoImg,
    imageAlt: 'Planta de bombeo de agua solar para finca agrícola en Los Barrios',
  },
  {
    zone: 'Entorno Industrial',
    municipality: 'San Roque · Polígono Guadarranque',
    type: 'Cubierta industrial sin excedentes',
    power: '45 kWp trifásica',
    detail: 'Reducción drástica de coste energético en horario productivo diurno.',
    image: empresaNavesImg,
    imageAlt: 'Cubierta solar fotovoltaica en nave industrial del Campo de Gibraltar',
  },
];

export interface UnsolFaq {
  question: string;
  answer: string;
}

export const UNSOL_FAQS: UnsolFaq[] = [
  {
    question: '¿Trabajáis únicamente en Algeciras o también en el resto de España?',
    answer:
      'Nuestra base está en Algeciras (Cádiz), donde cubrimos todo el Campo de Gibraltar —Los Barrios, San Roque, La Línea, Tarifa y Jimena—, aunque ejecutamos proyectos de autoconsumo, bombeo solar y huertos solares en toda Andalucía y el territorio nacional.',
  },
  {
    question: '¿Qué diferencia hay entre una instalación conectada a red y una aislada?',
    answer:
      'El autoconsumo conectado a red sigue respaldado por tu compañía eléctrica y permite descontar en tu factura la energía sobrante (compensación de excedentes). La instalación aislada es 100 % independiente de la red y utiliza baterías dimensionadas específicamente para cubrir tu consumo día y noche.',
  },
  {
    question: '¿El bombeo solar funciona todo el año y sin baterías?',
    answer:
      'Sí. Un sistema de bombeo solar directo utiliza variadores de frecuencia que adaptan el caudal de agua a la radiación solar disponible, evitando bancos de baterías costosos en riego directo hacia balsa o depósito elevado.',
  },
  {
    question: '¿Os encargáis de los permisos, legalización en Industria y ayudas?',
    answer:
      'Totalmente. En Unsol Gestión tramitamos permisos municipales, memoria técnica o proyecto visado, certificado de instalación eléctrica (CIE), registro de autoconsumo y asesoramiento para bonificaciones de IBI, IRPF y subvenciones vigentes.',
  },
  {
    question: '¿Las estructuras soportan bien los vientos fuertes del Estrecho?',
    answer:
      'En el Campo de Gibraltar dimensionamos las estructuras y anclajes teniendo en cuenta las rachas de Levante y Poniente, empleando perfilería de alta resistencia y tornillería de acero inoxidable A2/A4 para evitar corrosión salina.',
  },
];
