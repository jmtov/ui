// Fila con opciones pegadas: la etiqueta va en la fila (FieldRow, como grupo) y el
// control (SegmentedControl) va a la derecha. El marcado y el CSS del control
// están en SegmentedControl.
import { splitProps } from 'solid-js';
import SegmentedControl from '../../controls/SegmentedControl/SegmentedControl';
import FieldRow from '../FieldRow/FieldRow';
import type { SegmentedRowProps } from './SegmentedRow.types';

export default function SegmentedRow<Id extends string>(
  props: SegmentedRowProps<Id>,
) {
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
      <SegmentedControl {...control} />
    </FieldRow>
  );
}
