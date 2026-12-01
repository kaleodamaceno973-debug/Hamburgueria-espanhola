import heroAlcoyImg from '../assets/images/inaa_hero_alcoy_1796153017302.jpg';
import panelHibridoImg from '../assets/images/inaa_panel_hibrido_1796153019333.jpg';
import captadorTubosImg from '../assets/images/inaa_captador_tubos_1796153018118.jpg';
import termosifonBnImg from '../assets/images/inaa_termosifon_bn_1796153033419.jpg';
import concentracionIndImg from '../assets/images/inaa_concentracion_ind_1796153033312.jpg';
import bosqueCarbonoImg from '../assets/images/inaa_sumidero_bosque_1796153018591.jpg';

export type InaaCorpModalType =
  | null
  | { type: 'tech'; item: InaaTechnology }
  | { type: 'legal' }
  | { type: 'privacidad' };

export const INAA_CORP_IMAGES = {
  hero: heroAlcoyImg,
  bosque: bosqueCarbonoImg,
};

export const INAA_CONTACT = {
  brand: 'INAA',
  legalName: 'Instalaciones Naturales Altea S.L.',
  address:
    'Polígono Industrial Cotes Baixes, Calle G, nº 17, 03804 Alcoy (Alicante)',
  phoneDisplay: '+34 646 420 507',
  phoneTel: '+34646420507',
  whatsappNumber: '34646420507',
  email: 'info@inaa.eco',
  storeUrl: 'https://propuesta-tienda-inaa-kaleu.vercel.app/',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-0.478%2C38.685%2C-0.452%2C38.705&layer=mapnik&marker=38.6956%2C-0.4648',
  mapLinkUrl:
    'https://www.openstreetmap.org/?mlat=38.6956&mlon=-0.4648#map=16/38.6956/-0.4648',
};

export function buildInaaWhatsApp(text: string): string {
  return `https://wa.me/${INAA_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export interface InaaOutputCard {
  id: string;
  title: string;
  metric: string;
  numericPrefix?: string;
  numericTarget?: number;
  numericSuffix?: string;
  description: string;
}

export const INAA_SOLAR_OUTPUTS: InaaOutputCard[] = [
  {
    id: 'electricidad',
    title: 'Electricidad',
    metric: '100 % verde',
    numericTarget: 100,
    numericSuffix: ' % verde',
    description:
      'Energía limpia para viviendas, explotaciones agrícolas, industrias y edificios públicos.',
  },
  {
    id: 'agua-pura',
    title: 'Agua viva pura',
    metric: 'Sin conexión a red',
    description:
      'Generación de agua potable en ubicaciones remotas o con escasez sin necesidad de red eléctrica.',
  },
  {
    id: 'agua-caliente',
    title: 'Agua caliente (ACS)',
    metric: '0 combustibles fósiles',
    numericTarget: 0,
    numericSuffix: ' combustibles fósiles',
    description:
      'Producción térmica eficiente para ACS, calefacción y procesos de lavado.',
  },
  {
    id: 'vapor',
    title: 'Vapor industrial',
    metric: 'Hasta 30 bares',
    numericPrefix: 'Hasta ',
    numericTarget: 30,
    numericSuffix: ' bares',
    description:
      'Generación directa de vapor solar para calderas, esterilización y cadenas productivas.',
  },
  {
    id: 'aceite-termico',
    title: 'Aceite térmico caliente',
    metric: 'Hasta 400 °C',
    numericPrefix: 'Hasta ',
    numericTarget: 400,
    numericSuffix: ' °C',
    description:
      'Calor de media y alta temperatura para procesos industriales exigentes.',
  },
  {
    id: 'hidrogeno',
    title: 'Hidrógeno verde',
    metric: 'Uso industrial',
    description:
      'Vector energético renovable alimentado por captación solar para descarbonización pesada.',
  },
];

export interface InaaTechnology {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  checks: string[];
}

export const INAA_TECHNOLOGIES: InaaTechnology[] = [
  {
    id: 'termica',
    tag: 'Alta eficiencia ACS y calefacción',
    title: 'Energía solar térmica',
    subtitle: 'Captadores compactos, tubos de vacío y termosifones presurizados.',
    description:
      'Soluciones certificadas Solar Keymark pensadas para cubrir la demanda de agua caliente sanitaria, climatización de piscinas y apoyo a calefacción con amortización acelerada.',
    image: captadorTubosImg,
    imageAlt: 'Captador solar térmico de tubos de vacío con colector reflector en cubierta',
    checks: [
      'Certificación europea Solar Keymark y cumplimiento CTE',
      'Colectores de espejo pulido y depósitos presurizados',
      'Aplicable en viviendas unifamiliares, hoteles y centros deportivos',
    ],
  },
  {
    id: 'hibrida',
    tag: 'Innovación 2 en 1',
    title: 'Energía solar fotovoltaica híbrida',
    subtitle: 'Electricidad y calor simultáneos desde la misma superficie de cubierta.',
    description:
      'Paneles solares híbridos PVT que generan potencia eléctrica de alto rendimiento mientras recuperan la energía térmica sobrante para calentar agua y refrigerar la célula fotovoltaica.',
    image: panelHibridoImg,
    imageAlt: 'Paneles solares híbridos PVT instalados en cubierta residencial',
    checks: [
      'Hasta 600 W eléctricos + producción térmica simultánea por panel',
      'Mayor rendimiento eléctrico al disipar el calor mediante circuito hidráulico',
      'Máximo aprovechamiento cuando la superficie de tejado es limitada',
    ],
  },
  {
    id: 'concentracion',
    tag: 'Calor industrial de media-alta Tª',
    title: 'Energía solar de concentración',
    subtitle: 'Vapor de proceso, aceite térmico a 400 °C e hidrógeno renovable.',
    description:
      'Campos solares de concentración diseñados para industrias agroalimentarias, textiles, químicas y papelera que precisan sustituir calderas de gas o fuel por calor solar limpio.',
    image: concentracionIndImg,
    imageAlt: 'Colectores de concentración solar térmica industrial produciendo vapor limpio',
    checks: [
      'Vapor saturado o sobrecalentado hasta 30 bares',
      'Circuitos de aceite térmico hasta 400 °C',
      'Integración directa sobre cubiertas industriales o suelo anexo',
    ],
  },
];

export interface InaaSector {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const INAA_SECTORS: InaaSector[] = [
  {
    name: 'Industria y procesos térmicos',
    description:
      'Sustitución directa de gas natural en vapor, secado, lavado y aceite térmico.',
    image: concentracionIndImg,
    imageAlt: 'Planta industrial con concentración solar para procesos térmicos',
  },
  {
    name: 'Residencial y arquitectura',
    description:
      'Autoconsumo híbrido y cumplimiento normativo CTE para vivienda unifamiliar y edificios.',
    image: panelHibridoImg,
    imageAlt: 'Cubierta residencial equipada con placas solares híbridas PVT',
  },
  {
    name: 'Hostelería, salud y deporte',
    description:
      'Demanda continua de ACS en hoteles, residencias y piscinas climatizadas.',
    image: termosifonBnImg,
    imageAlt: 'Instalación solar térmica para agua caliente sanitaria en complejo mediterráneo',
  },
  {
    name: 'Agricultura y zonas aisladas',
    description:
      'Agua limpia, bombeo solar y energía autónoma sin red eléctrica convencional.',
    image: captadorTubosImg,
    imageAlt: 'Captador solar autónomo instalado en zona rural soleada',
  },
];
