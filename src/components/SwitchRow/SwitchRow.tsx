// Fila con un interruptor a la derecha. Un checkbox con role="switch": el estado
// lo lee el lector de pantalla como encendido/apagado. Atributos nativos al input.
import { splitProps } from 'solid-js';
import FieldRow from '../FieldRow/FieldRow';
import styles from './SwitchRow.module.css';
import type { SwitchRowProps } from './SwitchRow.types';

export default function SwitchRow(props: SwitchRowProps) {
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
      <span class={styles.switch} data-part="switch">
        <input
          {...native}
          type="checkbox"
          role="switch"
          class={styles.input}
          checked={local.checked}
          aria-checked={local.checked}
          aria-invalid={local.error ? 'true' : undefined}
          onChange={(event) => local.onChange(event.currentTarget.checked)}
        />
        <span class={styles.knob} aria-hidden="true" />
      </span>
    </FieldRow>
  );
}
