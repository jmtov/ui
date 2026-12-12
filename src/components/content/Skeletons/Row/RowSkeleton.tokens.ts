import type { ComponentTokens } from '../../../../theme/theme.types';

export default {
  component: 'RowSkeleton',
  tokens: {
    '--row-pad-x': { use: 'Aire a los lados', unit: 'rem', step: 0.125 },
  },
} satisfies ComponentTokens;
