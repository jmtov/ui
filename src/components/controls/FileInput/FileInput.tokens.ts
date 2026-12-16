import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'FileInput',
  tokens: {
    '--file-picker-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
    '--file-zone-radius': {
      use: 'Redondeo de la zona para soltar',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
