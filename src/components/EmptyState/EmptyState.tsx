// Estado vacío: título, descripción opcional, ícono y una acción. Tonto.
// Compacto para dentro de un panel: el título pasa a <p> para no sumar encabezado.
import type { Component } from 'solid-js';
import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import Button from '../Button/Button';
import styles from './EmptyState.module.css';
import type { EmptyStateProps } from './EmptyState.types';

// Sin ícono no hay nada que pintar.
function renderIcon(icon: Component | undefined) {
  return icon ? <Dynamic component={icon} /> : undefined;
}

export default function EmptyState(props: EmptyStateProps) {
  return (
    <div
      class={`${styles.root} ${props.class ?? ''}`}
      classList={{
        [styles.compact]: !!props.compact,
        [styles['no-icon']]: !props.icon,
      }}
      data-part="empty-state"
      data-compact={props.compact ? '' : undefined}
      role="status"
    >
      <Show when={props.icon}>
        {(icon) => (
          <span class={styles.icon} aria-hidden="true">
            <Dynamic component={icon()} />
          </span>
        )}
      </Show>
      <Dynamic component={props.compact ? 'p' : 'h2'} class={styles.title}>
        {props.title}
      </Dynamic>
      <Show when={props.description}>
        <p class={styles.description}>{props.description}</p>
      </Show>
      <Show when={props.action}>
        {(action) => (
          <Button
            className={styles.action}
            variant="outline"
            size={props.compact ? 'sm' : 'md'}
            icon={renderIcon(action().icon)}
            onClick={() => action().onClick()}
          >
            {action().label}
          </Button>
        )}
      </Show>
    </div>
  );
}
