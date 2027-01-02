import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'QrCode',
  tokens: {
    '--qr-size': { use: 'Lado máximo del código', unit: 'rem', step: 1 },
  },
} satisfies ComponentTokens;
