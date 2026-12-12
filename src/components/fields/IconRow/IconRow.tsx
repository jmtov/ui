// Fila de íconos: la etiqueta va en la fila (FieldRow, como grupo) y el control
// (IconPicker) ocupa el resto. El marcado y el CSS del control están en IconPicker.
import { splitProps } from 'solid-js';
import IconPicker from '../../controls/IconPicker/IconPicker';
import FieldRow from '../FieldRow/FieldRow';
import type { IconRowProps } from './IconRow.types';

export default function IconRow(props: IconRowProps) {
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
      <IconPicker {...control} />
    </FieldRow>
  );
}
