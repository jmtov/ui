import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Slider',
  tokens: {
    '--slider-row-color': { use: 'Lo recorrido' },
    '--slider-row-thumb': { use: 'El tirador' },
  },
} satisfies ComponentTokens;
