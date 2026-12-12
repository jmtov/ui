import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'SegmentedControl',
  tokens: {
    '--segmented-height': { use: 'Alto', unit: 'rem', step: 0.125 },
    '--segmented-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
  },
} satisfies ComponentTokens;
