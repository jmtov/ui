import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'IconButton',
  tokens: {
    '--icon-button-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
  },
} satisfies ComponentTokens;
