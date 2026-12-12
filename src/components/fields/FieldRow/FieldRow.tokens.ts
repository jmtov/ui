import type { ComponentTokens } from '../../../theme/theme.types';

export default {
  component: 'FieldRow',
  tokens: {
    '--field-row-height': { use: 'Alto de la fila', unit: 'rem', step: 0.125 },
    '--field-padding-block': {
      use: 'Aire arriba y abajo',
      unit: 'rem',
      step: 0.125,
    },
    '--field-font-size': { use: 'Letra', unit: 'rem', step: 0.125 },
    '--field-label-width': {
      use: 'Ancho mínimo de la etiqueta',
      unit: 'rem',
      step: 0.125,
    },
    '--field-label-color': { use: 'Color de la etiqueta' },
    '--field-icon-size': { use: 'Lado del ícono', unit: 'rem', step: 0.125 },
    '--field-icon-color': { use: 'Color del ícono' },
    '--field-helper-offset': {
      use: 'Separación de la nota',
      unit: 'px',
      step: 1,
    },
    '--field-helper-padding': { use: 'Aire bajo la nota', unit: 'px', step: 1 },
    '--field-error-font-size': {
      use: 'Letra del error',
      unit: 'rem',
      step: 0.125,
    },
  },
} satisfies ComponentTokens;
