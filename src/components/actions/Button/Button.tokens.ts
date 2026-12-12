import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Button',
  tokens: {
    '--button-radius': { use: 'Redondeo del botón', unit: 'rem', step: 0.25 },
    '--button-padding-x': {
      use: 'Relleno a los lados (md y lg)',
      unit: 'rem',
      step: 0.125,
    },
    '--button-padding-y': {
      use: 'Relleno arriba y abajo (md y lg)',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
