// Fila de pastillas: la etiqueta va en la fila (FieldRow, como grupo) y el control
// (ChipGroup) ocupa el resto. El marcado y el CSS del control están en ChipGroup.
import { splitProps } from 'solid-js';
import ChipGroup from '../../controls/ChipGroup/ChipGroup';
import FieldRow from '../FieldRow/FieldRow';
import type { ChipsRowProps } from './ChipsRow.types';

export default function ChipsRow(props: ChipsRowProps) {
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
      <ChipGroup {...control} />
    </FieldRow>
  );
}
