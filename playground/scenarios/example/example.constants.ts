import FileText from 'lucide-solid/icons/file-text';
import ListChecks from 'lucide-solid/icons/list-checks';
import Presentation from 'lucide-solid/icons/presentation';
import Tag from 'lucide-solid/icons/tag';
export interface DocumentSample {
  id: string;
  meta: string;
  title: string;
  description?: string;
  labels?: string;
  people: string;
  threads: number;
  approvals: number;
  time: string;
}

// Datos inventados, con textos cortos y largos para ver los recortes.
export const DOCUMENTS: DocumentSample[] = [
  {
    id: 'acta',
    meta: 'Acta · 2026-11-24',
    title: 'Acta 01 de la asamblea de vecinos',
    description:
      'Acuerdos sobre el huerto, el arreglo de la puerta y el calendario de turnos del próximo trimestre.',
    labels: 'Ejes: Cuidado, Territorio – Ciclos: 2026',
    people: 'Ana, Luz, Tomás y 4 más',
    threads: 2,
    approvals: 5,
    time: 'hace 3 h',
  },
  {
    id: 'guia',
    meta: 'Documento · 2026-10-02',
    title: 'Guía de bienvenida',
    description: 'Cómo sumarse y por dónde empezar.',
    people: 'Ana',
    threads: 0,
    approvals: 1,
    time: 'ayer',
  },
  {
    id: 'propuesta',
    meta: 'Propuesta · 2026-09-15',
    title: 'Propuesta de presupuesto compartido para el año que viene',
    labels: 'Ejes: Economía',
    people: 'Luz, Tomás',
    threads: 1,
    approvals: 0,
    time: 'Sin actividad',
  },
];

export const PINNED = DOCUMENTS.slice(0, 1);

export const ARCHIVED = [
  { id: 'minuta-vieja', title: 'Minuta de marzo', meta: '2026-03-10' },
  { id: 'borrador-logo', title: 'Ideas para el logo', meta: '2026-02-01' },
];

export const SECTIONS = [
  { key: 'documents', name: 'Documentos', icon: FileText },
  { key: 'decks', name: 'Presentaciones', icon: Presentation },
  { key: 'tasks', name: 'Tareas', icon: ListChecks, count: 4 },
  { key: 'labels', name: 'Etiquetas', icon: Tag },
] as const;

export type SectionKey = (typeof SECTIONS)[number]['key'];

export const DECKS = [
  { id: 'plan', title: 'Plan del huerto', subtitle: '12 láminas' },
  { id: 'cuentas', title: 'Cuentas del año', subtitle: '8 láminas' },
  { id: 'bienvenida', title: 'Bienvenida', subtitle: '5 láminas' },
];

export const TASKS = [
  { id: 'puerta', title: 'Arreglar la puerta', due: 'Vence mañana' },
  { id: 'turnos', title: 'Armar los turnos', due: 'Antes del viernes' },
];

export const TASK_FILTERS = [
  { key: 'all', name: 'Todas' },
  { key: 'mine', name: 'Mías' },
  { key: 'done', name: 'Hechas' },
];

export const TOPICS = [
  { id: 'huerto', name: 'Huerto' },
  { id: 'cuentas', name: 'Cuentas' },
  { id: 'fiesta', name: 'Fiesta' },
];

export const COLORS = [
  { id: 'rojo', color: '#e5484d', name: 'Rojo' },
  { id: 'azul', color: '#3e63dd', name: 'Azul' },
  { id: 'verde', color: '#30a46c', name: 'Verde' },
];

export const PEOPLE = [
  { id: 'ana', title: 'Ana' },
  { id: 'luz', title: 'Luz' },
  { id: 'tomas', title: 'Tomás' },
];
