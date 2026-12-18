import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'AttentionDot',
  tokens: {
    '--attention-dot-size': {
      use: 'Lado del cuadrito',
      unit: 'rem',
      step: 0.125,
    },
    '--attention-dot-ping': {
      use: 'Cuánto se expande la silueta',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
