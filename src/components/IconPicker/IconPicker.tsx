// Cuadrícula de botones con ícono; una queda activa (aria-pressed).

import { For, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import fade from '../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../scrollFade/useScrollFade';
import FieldRow from '../FieldRow/FieldRow';
import styles from './IconPicker.module.css';
import type { IconPickerProps } from './IconPicker.types';

export default function IconPicker(props: IconPickerProps) {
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
        data-part="icon-picker-options"
      >
        <For each={props.options}>
          {(option) => (
            <button
              type="button"
              class={styles.option}
              classList={{ [styles['option--names']]: !!props.showNames }}
              data-part="icon-picker-option"
              aria-label={option.name}
              aria-pressed={props.value === option.id}
              onClick={() => props.onChange(option.id)}
            >
              <span class={styles.icon} aria-hidden="true">
                <Dynamic component={option.icon} />
              </span>
              <Show when={props.showNames}>
                <span class={styles.name}>{option.name}</span>
              </Show>
            </button>
          )}
        </For>
      </div>
    </FieldRow>
  );
}
