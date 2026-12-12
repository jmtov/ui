// Muestras de color: un grupo de radios. El radio nativo va oculto pero enfocable,
// así que el teclado (flechas) y el lector de pantalla funcionan como en cualquier grupo.
// Sin etiqueta propia: el nombre del grupo llega con aria-label o aria-labelledby.
import { createUniqueId, For, splitProps } from 'solid-js';
import fade from '../../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../../scrollFade/useScrollFade';
import styles from './ColorPicker.module.css';
import type { ColorPickerProps } from './ColorPicker.types';

export default function ColorPicker(props: ColorPickerProps) {
  const group = createUniqueId();
  const fadeRef = useScrollFade();
  const [local, root] = splitProps(props, [
    'options',
    'value',
    'onChange',
    'class',
  ]);

  return (
    <div
      {...root}
      ref={fadeRef}
      role="radiogroup"
      class={[styles.options, fade.fade, local.class].filter(Boolean).join(' ')}
      data-part="color-picker-options"
    >
      <For each={local.options}>
        {(option) => (
          <label class={styles.swatch} data-part="color-picker-swatch">
            <input
              class={styles.input}
              type="radio"
              name={group}
              value={option.id}
              checked={local.value === option.id}
              onChange={() => local.onChange(option.id)}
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
  );
}
