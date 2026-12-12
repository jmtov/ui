import type { ComponentTokens } from '../../../theme/theme.types';
import { ms, times } from '../../../theme/values.utils';

export default {
  component: 'Snackbar',
  tokens: {
    '--snackbar-in-duration': {
      use: 'Entrada',
      value: times('--duration-slow', 2.24),
      reduced: ms(0),
      step: 0.1,
    },
    '--snackbar-out-duration': {
      use: 'Salida',
      value: times('--duration-slow', 1.2),
      reduced: ms(0),
      step: 0.1,
    },
    '--snackbar-width': { use: 'Ancho', unit: 'rem' },
    '--snackbar-radius': { use: 'Redondeo', unit: 'rem', step: 0.25 },
  },
} satisfies ComponentTokens;
