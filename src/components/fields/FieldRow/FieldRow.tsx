// Fila base: etiqueta a la izquierda, control a la derecha. El error (o, si no
// hay error, la nota `hint`) va dentro de la raíz, debajo de la línea de la fila:
// la raíz sigue siendo el hijo directo de Group y lleva el fondo, así que el
// redondeo no cambia.
import AlertIcon from 'lucide-solid/icons/circle-exclamation-point';
import { createUniqueId, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import HelperText from '../HelperText/HelperText';
import { FieldContext } from './FieldRow.context';
import { useRetainedText } from './FieldRow.hooks';
import styles from './FieldRow.module.css';
import type { FieldRowProps } from './FieldRow.types';
import FieldRowSlot from './FieldRowSlot';

export default function FieldRow(props: FieldRowProps) {
  const message = useRetainedText(() => props.error);
  const valueText = useRetainedText(() => props.valueText);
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
  const id = createUniqueId();
  const labelId = `${id}-label`;
  const messageId = `${id}-message`;
  const valueId = `${id}-value`;
  const describedBy = () =>
    [open() && messageId, props.valueText && valueId]
      .filter(Boolean)
      .join(' ') || undefined;
  // con 'label' la fila envuelve al control: sin esto, su nombre sería todo el
  // texto de la fila, error incluido
  const a11y = {
    labelId,
    labelledBy: () => ((props.as ?? 'label') === 'label' ? labelId : undefined),
    // en grupo o botón la descripción va en la fila
    describedBy: () => (isGroup() || isButton() ? undefined : describedBy()),
  };
  const cls = () =>
    [
      styles.row,
      isButton() && styles['row--button'],
      (message() || props.hint || valueText()) && styles['row--lines'],
      props.stacked && styles['row--stacked'],
      props.bleed && styles['row--bleed'],
      props.icon && styles['row--icon'],
      props.class,
    ]
      .filter(Boolean)
      .join(' ');
  const labelCls = () =>
    [styles.label, props.labelClass].filter(Boolean).join(' ');

  // va dentro de la etiqueta: se alinea con ella en todas las variantes
  const icon = () => (
    <Show when={props.icon}>
      {(component) => (
        <span class={styles.icon} data-part="field-row-icon" aria-hidden="true">
          <Dynamic component={component()} />
        </span>
      )}
    </Show>
  );

  const errorIcon = () => (
    <Show when={props.error}>
      <span
        class={styles.alert}
        data-part="field-row-error-icon"
        aria-hidden="true"
      >
        <AlertIcon />
      </span>
    </Show>
  );

  return (
    <Dynamic
      component={props.as ?? 'label'}
      data-part="field-row"
      aria-describedby={isGroup() || isButton() ? describedBy() : undefined}
      data-invalid={props.error ? '' : undefined}
      class={cls()}
      type={isButton() ? 'button' : undefined}
      onClick={props.as === 'button' ? props.onClick : undefined}
      aria-haspopup={props.as === 'button' ? props.popup : undefined}
    >
      {/* Un legend no se puede acomodar en la fila: se ve su copia (span). */}
      <Show when={isGroup()}>
        <legend class={styles.legend}>{props.label}</legend>
      </Show>
      <Show
        when={htmlFor()}
        fallback={
          <span
            id={labelId}
            data-part="field-row-label"
            class={labelCls()}
            aria-hidden={hidden()}
          >
            {icon()}
            {props.label}
            {errorIcon()}
          </span>
        }
      >
        <label
          id={labelId}
          data-part="field-row-label"
          for={htmlFor()}
          class={labelCls()}
          aria-hidden={hidden()}
        >
          {icon()}
          {props.label}
          {errorIcon()}
        </label>
      </Show>
      <FieldContext.Provider value={a11y}>
        {props.children}
      </FieldContext.Provider>
      {/* Una sola línea: nota o error a la izquierda, texto del valor a la
          derecha. Una vez hubo texto, su hueco se queda montado para plegarse. */}
      <Show when={message() || props.hint || valueText()}>
        <span class={styles.footer}>
          <Show when={message() || props.hint}>
            <FieldRowSlot open={open()}>
              <HelperText
                id={messageId}
                tone={isHint() ? 'muted' : 'danger'}
                icon={false}
                role={props.error ? 'alert' : undefined}
                data-part={isHint() ? 'field-row-hint' : 'field-row-error'}
                class={isHint() ? styles.hint__text : styles.error__text}
              >
                {text()}
              </HelperText>
            </FieldRowSlot>
          </Show>
          <Show when={valueText()}>
            <FieldRowSlot open={!!props.valueText} class={styles.value}>
              <span
                id={valueId}
                data-part="field-row-value-text"
                class={styles.value__text}
              >
                {valueText()}
              </span>
            </FieldRowSlot>
          </Show>
        </span>
      </Show>
    </Dynamic>
  );
}
