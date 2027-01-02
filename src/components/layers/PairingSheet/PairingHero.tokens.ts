import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'PairingHero',
  tokens: {
    '--pairing-icon-size': {
      use: 'Lado del ícono grande de cada paso',
      unit: 'rem',
      step: 0.25,
    },
  },
} satisfies ComponentTokens;
