// Fila con una casilla a la derecha. Los atributos nativos van a la casilla.
import { splitProps } from 'solid-js';
import Checkbox from '../Checkbox/Checkbox';
import FieldRow from '../FieldRow/FieldRow';
import styles from './CheckRow.module.css';
import type { CheckRowProps } from './CheckRow.types';

export default function CheckRow(props: CheckRowProps) {
  const [local, native] = splitProps(props, [
    'label',
    'checked',
    'onChange',
    'error',
    'hint',
    'class',
  ]);

  return (
    <FieldRow
      label={local.label}
      error={local.error}
      hint={local.hint}
      class={local.class}
      labelClass={styles.label}
    >
      <Checkbox
        {...native}
        checked={local.checked}
        onChange={local.onChange}
        aria-invalid={local.error ? 'true' : undefined}
      />
    </FieldRow>
  );
}
