import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'IconPicker',
  tokens: {
    '--icon-picker-size': {
      use: 'Lado de cada opción',
      unit: 'rem',
      step: 0.125,
    },
    '--icon-picker-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
    '--icon-picker-min': { use: 'Ancho mínimo', unit: 'rem', step: 0.125 },
    '--icon-picker-color': { use: 'Borde de lo elegido' },
  },
} satisfies ComponentTokens;
