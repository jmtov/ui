// Aviso que se queda hasta que se resuelve o se cierra: un ícono, un mensaje
// de una línea con un detalle opcional, una acción (solo ícono) y cerrar. Tonto:
// dónde va y cuándo se muestra lo decide quien lo usa (a diferencia de Toast,
// que es global y desaparece solo). Aparece con un escalado desde su borde
// inferior, pensado para salir sobre una barra de navegación, y con `closing`
// hace la animación en reversa. No decide cuándo se monta: se abre con
// `overlay.snackbar`, que lo desmonta al terminar la salida.
import { IconX } from '@tabler/icons-solidjs';
import { Show } from 'solid-js';
import IconButton from '../IconButton/IconButton';
import TextMarquee from '../TextMarquee/TextMarquee';
import { createMarqueeGroup } from '../TextMarquee/TextMarquee.hooks';
import styles from './Snackbar.module.css';
import type { SnackbarProps } from './Snackbar.types';

export default function Snackbar(props: SnackbarProps) {
  // título y detalle se deslizan juntos si no caben
  const marquee = createMarqueeGroup();
  return (
    <div
      class={`${styles.snackbar} ${props.class ?? ''}`}
      classList={{
        [styles['snackbar--danger']]: props.tone === 'danger',
        [styles['snackbar--closing']]: !!props.closing,
      }}
      role="status"
    >
      <Show when={props.icon}>
        <span class={styles.snackbar__icon} aria-hidden="true">
          {props.icon}
        </span>
      </Show>
      <div class={styles.snackbar__text}>
        <TextMarquee
          class={styles.snackbar__message}
          text={props.message}
          group={marquee}
        />
        <Show when={props.detail}>
          {(detail) => (
            <TextMarquee
              class={styles.snackbar__detail}
              text={detail()}
              group={marquee}
            />
          )}
        </Show>
      </div>
      <Show when={props.action}>
        {(action) => (
          <IconButton
            label={action().label}
            size="xs"
            variant="ghost"
            className={styles.snackbar__button}
            onClick={action().onClick}
          >
            {action().icon}
          </IconButton>
        )}
      </Show>
      <Show when={props.onClose}>
        {(close) => (
          <IconButton
            label={props.closeLabel ?? 'Cerrar'}
            size="xs"
            variant="ghost"
            className={styles.snackbar__button}
            onClick={close()}
          >
            <IconX />
          </IconButton>
        )}
      </Show>
    </div>
  );
}
