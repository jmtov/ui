import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'TabContent',
  tokens: {
    '--tab-content-shift': {
      use: 'Cuánto se desliza al cambiar',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
