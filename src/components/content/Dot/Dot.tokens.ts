import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Dot',
  tokens: {
    '--dot-size': {
      use: 'Lado del punto (por defecto, el del tamaño)',
      unit: 'rem',
      step: 0.125,
    },
    '--dot-ping': {
      use: 'Cuánto se expande la silueta del ping',
      unit: 'rem',
      step: 0.125,
    },
    '--dot-ring': {
      use: 'Grosor del aro',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
