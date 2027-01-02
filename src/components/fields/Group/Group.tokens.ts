import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Group',
  tokens: {
    '--group-radius': {
      use: 'Redondeo de la tarjeta',
      unit: 'rem',
      step: 0.125,
    },
    '--group-line': { use: 'Borde y divisores (transparente por defecto)' },
  },
} satisfies ComponentTokens;
