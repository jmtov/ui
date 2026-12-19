// Título de sección: encabezado en versalitas, con ícono, contador y acciones
// (a la derecha) opcionales.

import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import TitleBar from '../TitleBar/TitleBar';
import styles from './SectionTitle.module.css';
import type { SectionTitleProps } from './SectionTitle.types';

export default function SectionTitle(props: SectionTitleProps) {
  return (
    <TitleBar actions={props.actions} class={props.class}>
      <Dynamic
        component={props.as ?? 'h2'}
        data-part="section-title"
        class={
          props.class && !props.actions
            ? `${styles.sectionTitle} ${props.class}`
            : styles.sectionTitle
        }
      >
        <Show when={props.icon}>
          <span aria-hidden="true" class={styles.icon}>
            <Dynamic component={props.icon} />
          </span>
        </Show>
        {props.children}
        <Show when={props.count !== undefined}>
          <span>· {props.count}</span>
        </Show>
      </Dynamic>
    </TitleBar>
  );
}
