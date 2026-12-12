import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Toast',
  tokens: {
    '--toast-radius': { use: 'Redondeo del aviso', unit: 'rem', step: 0.25 },
  },
} satisfies ComponentTokens;
