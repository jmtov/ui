import type { ComponentTokens } from '../theme/theme.types';

export default {
  component: 'scrollFade',
  tokens: {
    '--scroll-fade-size': {
      use: 'Cuánto se difumina',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
