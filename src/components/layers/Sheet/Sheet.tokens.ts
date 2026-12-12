import type { ComponentTokens } from '../../../theme/theme.types';
import { ms, num, raw, times } from '../../../theme/values.utils';

export default {
  component: 'Sheet',
  tokens: {
    '--sheet-duration': {
      use: 'Entrada de la hoja y del velo',
      value: times('--duration-slow', 1.6),
      reduced: ms(0),
      step: 0.1,
    },
    '--sheet-exit-ratio': {
      use: 'La salida dura esta fracción de la entrada',
      value: num(0.5),
      step: 0.05,
    },
    '--sheet-ease': {
      use: 'Curva de entrada',
      value: raw('cubic-bezier(0.32, 0.72, 0, 1)'),
    },
    '--sheet-ease-exit': {
      use: 'Curva de salida',
      value: raw('cubic-bezier(0.4, 0, 0.2, 1)'),
    },
    '--sheet-radius': { use: 'Redondeo de arriba', unit: 'rem', step: 0.25 },
    '--sheet-max-width': {
      use: 'Ancho máximo al salir por abajo',
      unit: 'rem',
    },
    '--sheet-width': { use: 'Ancho al salir por la derecha', unit: 'rem' },
    '--sheet-icon-radius': { use: 'Redondeo del ícono', unit: 'rem' },
  },
} satisfies ComponentTokens;
