// Fila base: etiqueta a la izquierda, control a la derecha. El error (o, si no
// hay error, la nota `hint`) va dentro de la raíz, debajo de la línea de la fila:
// la raíz sigue siendo el hijo directo de Group y lleva el fondo, así que el
// redondeo no cambia.
import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import HelperText from '../HelperText/HelperText';
import { useErrorMessage } from './FieldRow.hooks';
import styles from './FieldRow.module.css';
import type { FieldRowProps } from './FieldRow.types';

export default function FieldRow(props: FieldRowProps) {
  const message = useErrorMessage(() => props.error);
  const isGroup = () => props.as === 'fieldset';
  const isButton = () => props.as === 'button';
  // <label for> solo en la variante div; en las demás no hay label que anidar
  const htmlFor = () => (props.as === 'div' ? props.labelFor : undefined);
  const hidden = () => (isGroup() || props.labelHidden ? 'true' : undefined);
  // la ranura se abre con el error o, sin error, con la nota
  const open = () => !!(props.error || props.hint);
  // durante el plegado sigue el último error; sin error, la nota
  const text = () => (props.error ? message() : (props.hint ?? message()));
  const isHint = () => !props.error && !!props.hint;
  const cls = () =>
    [
      styles.row,
      isButton() && styles['row--button'],
      (message() || props.hint) && styles['row--lines'],
      props.stacked && styles['row--stacked'],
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
      {/* Una vez hubo error, el hueco se queda montado para poder plegarse. */}
      <Show when={message() || props.hint}>
        <span
          class={styles.error}
          data-open={open() ? '' : undefined}
          aria-hidden={open() ? undefined : 'true'}
        >
          <span class={styles.error__clip}>
            <HelperText
              tone={isHint() ? 'muted' : 'danger'}
              role={props.error ? 'alert' : undefined}
              data-part={isHint() ? 'field-row-hint' : 'field-row-error'}
              class={isHint() ? styles.hint__text : styles.error__text}
            >
              {text()}
            </HelperText>
          </span>
        </span>
      </Show>
    </Dynamic>
  );
}
