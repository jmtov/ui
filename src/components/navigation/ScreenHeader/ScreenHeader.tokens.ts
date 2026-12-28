import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'ScreenHeader',
  tokens: {
    '--header-fade': { use: 'Con `fade`: el color que se desvanece' },
    '--header-fade-blur-step': {
      use: 'Con `fade`: cuánto desenfoca cada capa',
      unit: 'px',
      step: 1,
    },
    '--header-fade-extend': {
      use: 'Con `fade`: cuánto se prolonga bajo la cabecera',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
