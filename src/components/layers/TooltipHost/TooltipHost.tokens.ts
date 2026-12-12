import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'TooltipHost',
  tokens: {
    '--tooltip-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
  },
} satisfies ComponentTokens;
