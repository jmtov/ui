// Fila base: etiqueta a la izquierda, control a la derecha. Pieza interna.
import { Show } from 'solid-js';
import styles from './FieldRow.module.css';
import type { FieldRowProps } from './FieldRow.types';

export default function FieldRow(props: FieldRowProps) {
  const cls = () => (props.class ? `${styles.row} ${props.class}` : styles.row);

  return (
    <Show
      when={props.as === 'fieldset'}
      fallback={
        // biome-ignore lint/a11y/noLabelWithoutControl: el control va en children
        <label data-part="field-row" class={cls()}>
          <span class={styles.label}>{props.label}</span>
          {props.children}
        </label>
      }
    >
      <fieldset data-part="field-row" class={cls()}>
        {/* Un legend no se puede acomodar en la fila: se ve su copia (span). */}
        <legend class={styles.legend}>{props.label}</legend>
        <span class={styles.label} aria-hidden="true">
          {props.label}
        </span>
        {props.children}
      </fieldset>
    </Show>
  );
}
