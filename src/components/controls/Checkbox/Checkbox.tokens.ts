import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'Checkbox',
  tokens: {
    '--checkbox-size': { use: 'Lado de la casilla', unit: 'rem', step: 0.125 },
    '--checkbox-radius': { use: 'Redondeo', unit: 'rem', step: 0.125 },
    '--checkbox-color': { use: 'Borde y relleno al marcarla' },
    '--checkbox-mark': { use: 'El chulito' },
  },
} satisfies ComponentTokens;
