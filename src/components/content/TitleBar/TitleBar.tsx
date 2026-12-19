// Fila de un título con acciones a la derecha. Es el único lugar donde se
// dibuja ese espacio: lo usan SectionTitle y Group. Sin acciones, es el título.

import { children, Show } from 'solid-js';
import styles from './TitleBar.module.css';
import type { TitleBarProps } from './TitleBar.types';

export default function TitleBar(props: TitleBarProps) {
  // una vez: leer la prop dos veces crearía sus elementos dos veces
  const title = children(() => props.children);
  const actions = children(() => props.actions);

  return (
    <Show when={actions()} fallback={title()}>
      <div
        data-part="title-bar"
        class={props.class ? `${styles.bar} ${props.class}` : styles.bar}
      >
        {title()}
        <div data-part="title-actions" class={styles.actions}>
          {actions()}
        </div>
      </div>
    </Show>
  );
}
