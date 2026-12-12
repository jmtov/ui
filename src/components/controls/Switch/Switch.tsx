// Interruptor: un checkbox con role="switch", así el lector de pantalla lo dice
// encendido o apagado. Atributos nativos al input; `class` al envoltorio.
import { splitProps } from 'solid-js';
import { useFieldA11y } from '../../fields/FieldRow/FieldRow.context';
import styles from './Switch.module.css';
import type { SwitchProps } from './Switch.types';

export default function Switch(props: SwitchProps) {
  const [local, native] = splitProps(props, [
    'checked',
    'onChange',
    'tone',
    'class',
  ]);
  const a11y = useFieldA11y(native);

  return (
    <span
      data-part="switch"
      data-tone={local.tone ?? 'default'}
      class={[styles.switch, local.class].filter(Boolean).join(' ')}
    >
      <input
        {...native}
        {...a11y}
        type="checkbox"
        role="switch"
        class={styles.input}
        checked={local.checked}
        aria-checked={local.checked}
        onChange={(event) => local.onChange(event.currentTarget.checked)}
      />
      <span class={styles.knob} aria-hidden="true" />
    </span>
  );
}
