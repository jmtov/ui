// Fila base: etiqueta a la izquierda, control a la derecha. El error va dentro
// de la raíz, debajo de la línea de la fila: la raíz sigue siendo el hijo
// directo de Group y lleva el fondo, así que el redondeo no cambia.
import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import styles from './FieldRow.module.css';
import type { FieldRowProps } from './FieldRow.types';

export default function FieldRow(props: FieldRowProps) {
  const isGroup = () => props.as === 'fieldset';
  const cls = () =>
    [styles.row, props.error && styles['row--error'], props.class]
      .filter(Boolean)
      .join(' ');

  return (
    <Dynamic
      component={props.as ?? 'label'}
      data-part="field-row"
      class={cls()}
    >
      {/* Un legend no se puede acomodar en la fila: se ve su copia (span). */}
      <Show when={isGroup()}>
        <legend class={styles.legend}>{props.label}</legend>
      </Show>
      <span class={styles.label} aria-hidden={isGroup() ? 'true' : undefined}>
        {props.label}
      </span>
      {props.children}
      <Show when={props.error}>
        <span role="alert" data-part="field-row-error" class={styles.error}>
          {props.error}
        </span>
      </Show>
    </Dynamic>
  );
}
