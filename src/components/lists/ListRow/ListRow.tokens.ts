import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'ListRow',
  tokens: {
    '--row-min-height': { use: 'Alto mínimo', unit: 'rem', step: 0.125 },
    '--row-art-size': { use: 'Lado de la imagen', unit: 'rem', step: 0.125 },
    '--row-padding-y': { use: 'Aire arriba y abajo', unit: 'rem', step: 0.125 },
    '--row-border': { use: 'Divisor' },
    '--row-title-size': { use: 'Letra del título', unit: 'rem', step: 0.125 },
    '--row-subtitle-size': {
      use: 'Letra del subtítulo',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
