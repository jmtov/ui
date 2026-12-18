// Aviso que se queda hasta que se resuelve o se cierra: un ícono, un mensaje
// de una línea con un detalle opcional, una acción (solo ícono) y cerrar. Tonto:
// dónde va y cuándo se muestra lo decide quien lo usa (a diferencia de Toast,
// que es global y desaparece solo). Aparece con un escalado desde su borde
// inferior, pensado para salir sobre una barra de navegación, y con `closing`
// hace la animación en reversa. No decide cuándo se monta: se abre con
// `overlay.snackbar`, que lo desmonta al terminar la salida.
import X from 'lucide-solid/icons/x';
import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import IconButton from '../../actions/IconButton/IconButton';
import TextMarquee from '../../content/TextMarquee/TextMarquee';
import { createMarqueeGroup } from '../../content/TextMarquee/TextMarquee.hooks';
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
        [styles['snackbar--success']]: props.tone === 'success',
        [styles['snackbar--closing']]: !!props.closing,
      }}
      role="status"
    >
      {/* con `onClick` el icono y el texto son un botón; la acción y la «X»
          quedan fuera, nunca un botón dentro de otro */}
      <Dynamic
        component={props.onClick ? 'button' : 'div'}
        class={styles.snackbar__body}
        classList={{ [styles['snackbar__body--button']]: !!props.onClick }}
        type={props.onClick ? 'button' : undefined}
        onClick={props.onClick}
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
      </Dynamic>
      <Show when={props.action}>
        {(action) => (
          <IconButton
            label={action().label}
            size="xs"
            variant="ghost"
            class={styles.snackbar__button}
            icon={() => action().icon}
            onClick={action().onClick}
          />
        )}
      </Show>
      <Show when={props.onClose}>
        {(close) => (
          <IconButton
            label={props.closeLabel ?? 'Cerrar'}
            size="xs"
            variant="ghost"
            class={styles.snackbar__button}
            icon={X}
            onClick={close()}
          />
        )}
      </Show>
    </div>
  );
}
