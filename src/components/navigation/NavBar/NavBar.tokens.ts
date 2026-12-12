import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'NavBar',
  tokens: {
    '--navbar-pill-grow': {
      use: 'Cuánto crece la píldora',
      unit: 'rem',
      step: 0.125,
    },
    '--navbar-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
    '--navbar-font-size': { use: 'Letra', unit: 'rem', step: 0.0625 },
  },
} satisfies ComponentTokens;
