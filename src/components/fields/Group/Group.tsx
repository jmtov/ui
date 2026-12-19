// Filas juntas en una tarjeta, con título (y acciones a su derecha) y nota opcionales.
import { Show } from 'solid-js';
import TitleBar from '../../content/TitleBar/TitleBar';
import HelperText from '../HelperText/HelperText';
import styles from './Group.module.css';
import type { GroupProps } from './Group.types';

export default function Group(props: GroupProps) {
  return (
    <div
      data-part="group"
      class={props.class ? `${styles.group} ${props.class}` : styles.group}
    >
      <Show when={props.title || props.actions}>
        <TitleBar actions={props.actions} class={styles.titleBar}>
          <Show when={props.title}>
            <h3 data-part="group-title" class={styles.title}>
              {props.title}
            </h3>
          </Show>
        </TitleBar>
      </Show>
      <div class={styles.card}>{props.children}</div>
      <Show when={props.hint}>
        <HelperText data-part="group-hint">{props.hint}</HelperText>
      </Show>
    </div>
  );
}
