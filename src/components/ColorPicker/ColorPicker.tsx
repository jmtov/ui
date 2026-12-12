// Muestras de color: un grupo de radios. El radio nativo va oculto pero enfocable,
// así que el teclado (flechas) y el lector de pantalla funcionan como en cualquier grupo.
import { createUniqueId, For } from 'solid-js';
import fade from '../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../scrollFade/useScrollFade';
import FieldRow from '../FieldRow/FieldRow';
import styles from './ColorPicker.module.css';
import type { ColorPickerProps } from './ColorPicker.types';

export default function ColorPicker(props: ColorPickerProps) {
  const group = createUniqueId();

  const fadeRef = useScrollFade();

  return (
    <FieldRow
      label={props.label}
      as="fieldset"
      class={props.class}
      error={props.error}
      hint={props.hint}
    >
      <div
        ref={fadeRef}
        class={`${styles.options} ${fade.fade}`}
        data-part="color-picker-options"
      >
        <For each={props.options}>
          {(option) => (
            <label class={styles.swatch} data-part="color-picker-swatch">
              <input
                class={styles.input}
                type="radio"
                name={group}
                value={option.id}
                checked={props.value === option.id}
                onChange={() => props.onChange(option.id)}
              />
              <span
                class={styles.dot}
                style={{ background: option.color }}
                aria-hidden="true"
              />
              <span class={styles.name}>{option.name}</span>
            </label>
          )}
        </For>
      </div>
    </FieldRow>
  );
}
