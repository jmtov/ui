// Fila genérica: leading, título, descripción y trailing. Sin acción es un <div>;
// con onClick, un <button>; con href, un <a>. El trailing va aparte del área
// principal, así no anida un botón dentro de otro.
import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import styles from './Row.module.css';
import type { RowProps } from './Row.types';
import { handleRowClick, rowTag } from './Row.utils';

export default function Row(props: RowProps) {
  const tag = () => rowTag(props);
  const cls = () =>
    [
      styles.row,
      props.tone === 'danger' && styles['row--danger'],
      props.disabled && styles['row--disabled'],
      props.class,
    ]
      .filter(Boolean)
      .join(' ');

  return (
    <div data-part="row" class={cls()}>
      <Dynamic
        component={tag()}
        class={
          tag() === 'div'
            ? styles.main
            : `${styles.main} ${styles['main--action']}`
        }
        href={tag() === 'a' ? props.href : undefined}
        type={tag() === 'button' ? 'button' : undefined}
        disabled={tag() === 'button' ? props.disabled : undefined}
        onClick={(event: MouseEvent) => handleRowClick(event, props)}
      >
        <Show when={props.leading}>
          <span class={styles.leading}>{props.leading}</span>
        </Show>
        <span class={styles.texts}>
          <span class={styles.title}>{props.title}</span>
          <Show when={props.description}>
            <span class={styles.description}>{props.description}</span>
          </Show>
        </span>
      </Dynamic>
      <Show when={props.trailing}>
        {/* data-swipe-ignore: SwipeRow no debe arrancar un drag desde acá */}
        <div class={styles.trailing} data-swipe-ignore>
          {props.trailing}
        </div>
      </Show>
    </div>
  );
}
