// Vídeos de los trabajos de SOLAREZ ENERGY (sin audio, optimizados para web).
export type WorkCategory = 'residencial' | 'baterias' | 'agricola' | 'instalacion';

export interface WorkVideo {
  id: string;
  title: string;
  description: string;
  category: WorkCategory;
  src: string;
  poster: string;
}

export const WORK_CATEGORIES: { id: 'todos' | WorkCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'residencial', label: 'Residencial' },
  { id: 'baterias', label: 'Baterías y recarga' },
  { id: 'agricola', label: 'Agrícola' },
  { id: 'instalacion', label: 'Montaje' },
];

export const CATEGORY_LABEL: Record<WorkCategory, string> = {
  residencial: 'Residencial',
  baterias: 'Baterías y recarga',
  agricola: 'Agrícola',
  instalacion: 'Montaje',
};

export const WORK_VIDEOS: WorkVideo[] = [
  {
    id: 'villa',
    title: 'Villa con piscina y autoconsumo',
    description: 'Cubierta de teja con paneles integrados y vistas a la sierra.',
    category: 'residencial',
    src: '/videos/villa-piscina.mp4',
    poster: '/videos/villa-piscina.jpg',
  },
  {
    id: 'montaje',
    title: 'Montaje en tejado con equipo propio',
    description: 'Instaladores certificados fijando paneles sobre teja árabe.',
    category: 'instalacion',
    src: '/videos/instaladores-tejado.mp4',
    poster: '/videos/instaladores-tejado.jpg',
  },
  {
    id: 'olivar',
    title: 'Bombeo solar en olivar',
    description: 'Riego con energía del sol entre olivos, sin factura de red.',
    category: 'agricola',
    src: '/videos/olivar-bombeo.mp4',
    poster: '/videos/olivar-bombeo.jpg',
  },
  {
    id: 'bateria',
    title: 'Batería e inversor híbrido',
    description: 'Almacenamiento doméstico para usar el sol también por la noche.',
    category: 'baterias',
    src: '/videos/bateria-inversor.mp4',
    poster: '/videos/bateria-inversor.jpg',
  },
  {
    id: 'cargador',
    title: 'Recarga solar del coche eléctrico',
    description: 'Punto de recarga conectado a los excedentes del tejado.',
    category: 'baterias',
    src: '/videos/cargador-ve.mp4',
    poster: '/videos/cargador-ve.jpg',
  },
  {
    id: 'finca',
    title: 'Finca agrícola con balsa de riego',
    description: 'Campo solar para naves y bombeo en explotaciones agrarias.',
    category: 'agricola',
    src: '/videos/finca-agricola.mp4',
    poster: '/videos/finca-agricola.jpg',
  },
  {
    id: 'paneles',
    title: 'Paneles monocristalinos de alta eficiencia',
    description: 'Módulos de última generación que aprovechan cada rayo de sol.',
    category: 'instalacion',
    src: '/videos/paneles-detalle.mp4',
    poster: '/videos/paneles-detalle.jpg',
  },
];

export const TRABAJOS_URL = '/trabajos.html';
