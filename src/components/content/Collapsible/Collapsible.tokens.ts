import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Collapsible',
  tokens: {
    '--collapsible-weight': { use: 'Grosor del título', step: 100 },
    '--collapsible-inset': {
      use: 'Sangría del título',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
