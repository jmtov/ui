import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'SnackbarOutlet',
  tokens: {
    '--snackbar-bottom': {
      use: 'Distancia al borde de abajo',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
