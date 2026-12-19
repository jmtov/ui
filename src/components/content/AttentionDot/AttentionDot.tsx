// Un cuadrito en la esquina de un botón (el «⋯» de un menú, una campana): avisa de
// que dentro hay algo por ver. De vez en cuando sale una silueta suya y se
// desvanece, para llamar la atención sin parpadear. Tonta: la app dice `show`.
import { Show } from 'solid-js';
import Dot from '../Dot/Dot';
import styles from './AttentionDot.module.css';
import type { AttentionDotProps } from './AttentionDot.types';

export default function AttentionDot(props: AttentionDotProps) {
  return (
    <span class={styles.wrap} data-part="attention-dot">
      {props.children}
      <Show when={props.show}>
        <Dot class={styles.dot} ping />
      </Show>
    </span>
  );
}
