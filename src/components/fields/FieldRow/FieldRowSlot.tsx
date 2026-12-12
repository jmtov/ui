// Hueco plegable bajo la línea de la fila: nota, error o texto del valor.
import type { JSX } from 'solid-js';
import styles from './FieldRow.module.css';

export default function FieldRowSlot(props: {
  open: boolean;
  class?: string;
  children: JSX.Element;
}) {
  return (
    <span
      class={[styles.slot, props.class].filter(Boolean).join(' ')}
      data-open={props.open ? '' : undefined}
      aria-hidden={props.open ? undefined : 'true'}
    >
      <span class={styles.slot__clip}>{props.children}</span>
    </span>
  );
}
