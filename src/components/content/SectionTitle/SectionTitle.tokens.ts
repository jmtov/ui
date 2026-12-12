import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'SectionTitle',
  tokens: {
    '--section-title-icon-size': {
      use: 'Lado del ícono',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
