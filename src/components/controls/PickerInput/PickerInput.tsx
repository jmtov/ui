// Fecha u hora: se ve como texto (iOS alinea el texto, no el control nativo);
// el control va encima, invisible, y recibe el toque.
import { splitProps } from 'solid-js';
import FieldInput from '../FieldInput/FieldInput';
import styles from './PickerInput.module.css';
import type { PickerInputProps } from './PickerInput.types';
import { openPicker } from './PickerInput.utils';

export default function PickerInput(props: PickerInputProps) {
  const [local, native] = splitProps(props, [
    'text',
    'type',
    'value',
    'onInput',
    'class',
  ]);

  return (
    <span
      data-part="picker-row-value"
      data-empty={local.value ? undefined : ''}
      class={[styles.value, local.class].filter(Boolean).join(' ')}
    >
      <span aria-hidden="true">{local.text}</span>
      <FieldInput
        {...native}
        type={local.type}
        class={styles.input}
        value={local.value}
        onInput={(event) => local.onInput(event.currentTarget.value)}
        onClick={(event) => openPicker(event.currentTarget)}
      />
    </span>
  );
}
