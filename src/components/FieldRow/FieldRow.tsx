// Fila base: etiqueta a la izquierda, control a la derecha. El error va dentro
// de la raíz, debajo de la línea de la fila: la raíz sigue siendo el hijo
// directo de Group y lleva el fondo, así que el redondeo no cambia.
import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import HelperText from '../HelperText/HelperText';
import styles from './FieldRow.module.css';
import type { FieldRowProps } from './FieldRow.types';

export default function FieldRow(props: FieldRowProps) {
  const isGroup = () => props.as === 'fieldset';
  const isButton = () => props.as === 'button';
  // <label for> solo en la variante div; en las demás no hay label que anidar
  const htmlFor = () => (props.as === 'div' ? props.labelFor : undefined);
  const hidden = () => (isGroup() || props.labelHidden ? 'true' : undefined);
  const cls = () =>
    [
      styles.row,
      isButton() && styles['row--button'],
      props.error && styles['row--error'],
      props.class,
    ]
      .filter(Boolean)
      .join(' ');
  const labelCls = () =>
    [styles.label, props.labelClass].filter(Boolean).join(' ');

  return (
    <Dynamic
      component={props.as ?? 'label'}
      data-part="field-row"
      data-invalid={props.error ? '' : undefined}
      class={cls()}
      type={isButton() ? 'button' : undefined}
      onClick={props.as === 'button' ? props.onClick : undefined}
    >
      {/* Un legend no se puede acomodar en la fila: se ve su copia (span). */}
      <Show when={isGroup()}>
        <legend class={styles.legend}>{props.label}</legend>
      </Show>
      <Show
        when={htmlFor()}
        fallback={
          <span
            data-part="field-row-label"
            class={labelCls()}
            aria-hidden={hidden()}
          >
            {props.label}
          </span>
        }
      >
        <label
          data-part="field-row-label"
          for={htmlFor()}
          class={labelCls()}
          aria-hidden={hidden()}
        >
          {props.label}
        </label>
      </Show>
      {props.children}
      <Show when={props.error}>
        <HelperText
          tone="danger"
          role="alert"
          data-part="field-row-error"
          class={styles.error}
        >
          {props.error}
        </HelperText>
      </Show>
    </Dynamic>
  );
}
