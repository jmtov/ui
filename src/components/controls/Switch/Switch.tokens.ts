import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Switch',
  tokens: {
    '--switch-width': { use: 'Ancho', unit: 'rem', step: 0.125 },
    '--switch-height': { use: 'Alto', unit: 'rem', step: 0.125 },
    '--switch-color': { use: 'Borde y relleno encendido' },
    '--switch-knob': { use: 'La perilla' },
  },
} satisfies ComponentTokens;
