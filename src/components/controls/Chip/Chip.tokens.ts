import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Chip',
  tokens: {
    '--chip-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
  },
} satisfies ComponentTokens;
