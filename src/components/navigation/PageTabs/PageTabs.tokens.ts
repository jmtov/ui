import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'PageTabs',
  tokens: {
    '--page-tab-inset': {
      use: 'Aire a los lados de cada pestaña',
      unit: 'rem',
      step: 0.125,
    },
    '--page-tab-min-width': {
      use: 'Ancho mínimo de pestaña',
      unit: 'rem',
      step: 0.125,
    },
    '--page-tabs-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
  },
} satisfies ComponentTokens;
