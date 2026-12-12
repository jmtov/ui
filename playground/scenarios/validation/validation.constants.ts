import type { FilePickerFile } from '../../../src';
import type { FormValues } from './validation.types';

export const DESCRIPTION_MAX = 200;

export const EMPTY: FormValues = {
  name: '',
  amount: '',
  description: '',
  quantity: '',
  url: '',
  date: '',
  time: '',
  period: '',
  person: [],
  tags: [],
  topic: [],
  color: '',
  icon: '',
  level: undefined,
  file: null,
  interests: [],
  notify: false,
  accepted: false,
};

export const SAMPLE_FILE: FilePickerFile = { name: 'notas.md', size: 2048 };

export const SAMPLE: FormValues = {
  name: 'Ana Ejemplo',
  amount: '1500',
  description:
    'Una descripción de varias líneas para ver cómo crece la fila al escribir.',
  quantity: '3',
  url: 'https://ejemplo.org/casa',
  date: '2026-03-04',
  time: '09:30',
  period: 'week',
  person: ['ana'],
  tags: ['urgente', 'casa', 'salud'],
  topic: ['agua'],
  color: 'verde',
  icon: 'hoja',
  level: 7,
  file: SAMPLE_FILE,
  interests: ['musica'],
  notify: true,
  accepted: true,
};

export const REQUIRED: Record<keyof FormValues, string> = {
  name: 'Escribe un nombre',
  amount: 'Escribe un monto',
  description: 'Escribe una descripción',
  quantity: 'Escribe una cantidad',
  url: 'Escribe una URL',
  date: 'Elige una fecha',
  time: 'Elige una hora',
  period: 'Elige un periodo',
  person: 'Elige una persona',
  tags: 'Elige al menos una etiqueta',
  topic: 'Elige un tema',
  color: 'Elige un color',
  icon: 'Elige un ícono',
  level: 'Elige un nivel',
  file: 'Sube un archivo',
  interests: 'Elige al menos un interés',
  notify: 'Deja encendido el aviso para seguir',
  accepted: 'Hay que aceptar para seguir',
};

export const TOO_LONG = `Máximo ${DESCRIPTION_MAX} caracteres`;
export const QUANTITY_RANGE = 'Entre 1 y 99, sin decimales';
export const URL_INVALID = 'Escribe una URL con http:// o https://';
