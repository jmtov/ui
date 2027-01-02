// Fila genérica: leading, título, descripción y trailing. Sin acción es un <div>;
// con onClick, un <button>; con href, un <a>. El trailing va aparte del área
// principal, así no anida un botón dentro de otro.
import ChevronRight from 'lucide-solid/icons/chevron-right';
import { children, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import styles from './Row.module.css';
import type { RowProps } from './Row.types';
import { handleRowClick, rowTag } from './Row.utils';

export default function Row(props: RowProps) {
  const tag = () => rowTag(props);
  // una sola instancia por hueco: cada lectura de un prop JSX lo vuelve a crear
  const leading = children(() => props.leading);
  const meta = children(() => props.meta);
  const description = children(() => props.description);
  const trailing = children(() => props.trailing);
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
        data-part="row-main"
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
        <Show when={leading()}>
          <span
            data-part="row-leading"
            class={
              props.leadingBox
                ? `${styles.leading} ${styles['leading--box']}`
                : styles.leading
            }
          >
            {leading()}
          </span>
        </Show>
        <span data-part="row-texts" class={styles.texts}>
          <span data-part="row-title" class={styles.title}>
            {props.title}
          </span>
          <Show when={description()}>
            <span data-part="row-description" class={styles.description}>
              {description()}
            </span>
          </Show>
        </span>
        <Show when={meta()}>
          <span data-part="row-meta" class={styles.meta}>
            {meta()}
          </span>
        </Show>
        <Show when={props.chevron}>
          <ChevronRight class={styles.chevron} aria-hidden="true" />
        </Show>
      </Dynamic>
      <Show when={trailing()}>
        {/* data-swipe-ignore: SwipeRow no debe arrancar un drag desde acá */}
        <div data-part="row-trailing" class={styles.trailing} data-swipe-ignore>
          {trailing()}
        </div>
      </Show>
    </div>
  );
}
