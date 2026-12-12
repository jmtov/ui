// Fila con una casilla a la derecha. Los atributos nativos van a la casilla.
import { splitProps } from 'solid-js';
import Checkbox from '../../controls/Checkbox/Checkbox';
import FieldRow from '../FieldRow/FieldRow';
import styles from './CheckRow.module.css';
import type { CheckRowProps } from './CheckRow.types';

export default function CheckRow(props: CheckRowProps) {
  const [local, native] = splitProps(props, [
    'label',
    'icon',
    'checked',
    'onChange',
    'error',
    'hint',
    'valueText',
    'class',
  ]);

  return (
    <FieldRow
      label={local.label}
      icon={local.icon}
      error={local.error}
      hint={local.hint}
      valueText={local.valueText}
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
