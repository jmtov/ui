// Estado vacío: título, descripción opcional, ícono y una acción. Tonto.
// Compacto para dentro de un panel: el título pasa a <p> para no sumar encabezado.
import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import Button from '../../actions/Button/Button';
import styles from './EmptyState.module.css';
import type { EmptyStateProps } from './EmptyState.types';

export default function EmptyState(props: EmptyStateProps) {
  return (
    <div
      class={`${styles.root} ${props.class ?? ''}`}
      classList={{
        [styles.compact]: !!props.compact,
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
      {/* en compacto, texto y acción van juntos para que ella pueda bajar */}
      <div class={styles.body}>
        <div class={styles.text}>
          <Dynamic component={props.compact ? 'p' : 'h2'} class={styles.title}>
            {props.title}
          </Dynamic>
          <Show when={props.description}>
            <p class={styles.description}>{props.description}</p>
          </Show>
        </div>
        <Show when={props.action}>
          {(action) => (
            <Button
              class={styles.action}
              variant="outline"
              size={props.compact ? 'sm' : 'md'}
              icon={action().icon}
              href={action().href}
              onClick={action().onClick}
            >
              {action().label}
            </Button>
          )}
        </Show>
      </div>
    </div>
  );
}
