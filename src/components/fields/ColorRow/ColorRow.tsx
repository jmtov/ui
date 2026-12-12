// Fila de muestras de color: la etiqueta va en la fila (FieldRow, como grupo) y
// el control (ColorPicker) ocupa el resto. El marcado y el CSS del control están
// en ColorPicker.
import { splitProps } from 'solid-js';
import ColorPicker from '../../controls/ColorPicker/ColorPicker';
import FieldRow from '../FieldRow/FieldRow';
import type { ColorRowProps } from './ColorRow.types';

export default function ColorRow(props: ColorRowProps) {
  const [local, control] = splitProps(props, [
    'label',
    'icon',
    'error',
    'hint',
    'valueText',
    'class',
  ]);

  return (
    <FieldRow
      label={local.label}
      icon={local.icon}
      as="fieldset"
      class={local.class}
      bleed
      error={local.error}
      hint={local.hint}
      valueText={local.valueText}
    >
      <ColorPicker
        {...control}
        aria-invalid={local.error ? 'true' : undefined}
      />
    </FieldRow>
  );
}
