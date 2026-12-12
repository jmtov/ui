import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Avatar',
  tokens: {
    '--avatar-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
  },
} satisfies ComponentTokens;
