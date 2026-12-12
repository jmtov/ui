// Fecha o hora: se ve como texto (iOS alinea el texto, no el control nativo);
// el control va encima, invisible, y recibe el toque.
import { splitProps } from 'solid-js';
import FieldInput from '../FieldInput/FieldInput';
import FieldRow from '../FieldRow/FieldRow';
import styles from './PickerRow.module.css';
import type { PickerRowProps } from './PickerRow.types';
import { openPicker } from './PickerRow.utils';

export default function PickerRow(props: PickerRowProps) {
  const [local, rest] = splitProps(props, [
    'label',
    'text',
    'type',
    'value',
    'onInput',
    'class',
    'error',
    'hint',
  ]);

  return (
    <FieldRow
      label={local.label}
      class={local.class}
      error={local.error}
      hint={local.hint}
    >
      <span data-part="picker-row-value" class={styles.value}>
        <span aria-hidden="true">{local.text}</span>
        <FieldInput
          {...rest}
          type={local.type}
          class={styles.input}
          value={local.value}
          onInput={(event) => local.onInput(event.currentTarget.value)}
          onClick={(event) => openPicker(event.currentTarget)}
        />
      </span>
    </FieldRow>
  );
}
