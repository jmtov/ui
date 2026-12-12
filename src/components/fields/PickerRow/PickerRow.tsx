// Fila de fecha u hora: la etiqueta envuelve al control (FieldRow por defecto es
// <label>). El marcado y el CSS del control están en PickerInput.
import { splitProps } from 'solid-js';
import PickerInput from '../../controls/PickerInput/PickerInput';
import FieldRow from '../FieldRow/FieldRow';
import styles from './PickerRow.module.css';
import type { PickerRowProps } from './PickerRow.types';

export default function PickerRow(props: PickerRowProps) {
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
      class={local.class}
      error={local.error}
      hint={local.hint}
      valueText={local.valueText}
    >
      <PickerInput
        {...control}
        class={styles.control}
        aria-invalid={local.error ? 'true' : undefined}
      />
    </FieldRow>
  );
}
