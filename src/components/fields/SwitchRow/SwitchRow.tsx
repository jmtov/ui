// Fila con un interruptor a la derecha. Une etiqueta, nota y error con el
// interruptor; el marcado y el CSS del control están en Switch.
import { splitProps } from 'solid-js';
import Switch from '../../controls/Switch/Switch';
import FieldRow from '../FieldRow/FieldRow';
import styles from './SwitchRow.module.css';
import type { SwitchRowProps } from './SwitchRow.types';

export default function SwitchRow(props: SwitchRowProps) {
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
      error={local.error}
      hint={local.hint}
      valueText={local.valueText}
      class={local.class}
      labelClass={styles.label}
    >
      <Switch {...control} aria-invalid={local.error ? 'true' : undefined} />
    </FieldRow>
  );
}
