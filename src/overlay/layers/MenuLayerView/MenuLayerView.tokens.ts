import type { ComponentTokens } from '../../../theme/theme.types';
import { ms, times } from '../../../theme/values.utils';

export default {
  component: 'MenuLayerView',
  tokens: {
    '--menu-duration': {
      use: 'Entrada y salida del panel',
      value: times('--duration-slow', 1.4),
      reduced: ms(0),
      step: 0.1,
    },
    '--menu-max-height': { use: 'Alto máximo', unit: 'rem' },
    '--menu-padding': { use: 'Relleno del panel', unit: 'rem', step: 0.125 },
    '--menu-radius': { use: 'Redondeo del panel', unit: 'rem', step: 0.25 },
    '--menu-item-radius': { use: 'Redondeo de cada opción', unit: 'rem' },
  },
} satisfies ComponentTokens;
