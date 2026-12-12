// Cuadrícula de botones con ícono; una queda activa (aria-pressed).
// Sin etiqueta propia: el nombre del grupo llega con aria-label o aria-labelledby.

import { For, Show, splitProps } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import fade from '../../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../../scrollFade/useScrollFade';
import styles from './IconPicker.module.css';
import type { IconPickerProps } from './IconPicker.types';

export default function IconPicker(props: IconPickerProps) {
  const fadeRef = useScrollFade();
  const [local, root] = splitProps(props, [
    'options',
    'value',
    'onChange',
    'showNames',
    'class',
  ]);

  return (
    <fieldset
      {...root}
      ref={fadeRef}
      class={[styles.options, fade.fade, local.class].filter(Boolean).join(' ')}
      data-part="icon-picker-options"
    >
      <For each={local.options}>
        {(option) => (
          <button
            type="button"
            class={styles.option}
            classList={{ [styles['option--names']]: !!local.showNames }}
            data-part="icon-picker-option"
            aria-label={option.name}
            aria-pressed={local.value === option.id}
            onClick={() => local.onChange(option.id)}
          >
            <span class={styles.icon} aria-hidden="true">
              <Dynamic component={option.icon} />
            </span>
            <Show when={local.showNames}>
              <span class={styles.name}>{option.name}</span>
            </Show>
          </button>
        )}
      </For>
    </fieldset>
  );
}
