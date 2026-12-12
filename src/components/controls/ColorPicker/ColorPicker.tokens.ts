import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'ColorPicker',
  tokens: {
    '--color-picker-size': {
      use: 'Lado de cada muestra',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
