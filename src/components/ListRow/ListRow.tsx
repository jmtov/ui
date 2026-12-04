// Fila genérica: arte cuadrado + título + subtítulo opcional. Tonta: quien la
// usa decide qué va en title/subtitle/onClick. `trailing` (ej. un menú) es un
// hermano del botón principal, no un hijo: un botón no puede anidar otro botón.

import { IconStarFilled } from '@tabler/icons-solidjs';
import { type JSX, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import styles from './ListRow.module.css';

export default function ListRow(props: {
  image?: string | null;
  title: string;
  subtitle?: JSX.Element;
  disabled?: boolean;
  // sin onClick la fila es solo informativa: no es un botón ni lo parece
  onClick?: () => void;
  trailing?: JSX.Element;
  // pasa a través al <img>/fallback (para View Transitions)
  artTransitionName?: string;
  // estrellita sobre el arte (estilo Apple Music): absolute, no empuja el layout
  favorite?: boolean;
  // cuando el arte ya se muestra una vez arriba (hero), por fila es redundante
  hideArt?: boolean;
  // sin imagen, lo que va dentro del cuadro de la portada (ej. un ícono del tipo)
  artPlaceholder?: JSX.Element;
}) {
  return (
    <div class={styles.row}>
      {/* sin onClick es un <div>: informativa, ni es un botón ni lo parece */}
      <Dynamic
        component={props.onClick ? 'button' : 'div'}
        type={props.onClick ? 'button' : undefined}
        class={styles.row__main}
        classList={{
          [styles['row__main--hide-art']]: props.hideArt,
          [styles['row__main--static']]: !props.onClick,
        }}
        disabled={props.onClick ? props.disabled : undefined}
        onClick={props.onClick}
      >
        <div class={styles['row__badge-area']}>
          <Show when={props.favorite}>
            <span class={styles['row__favorite-badge']}>
              <IconStarFilled />
            </span>
          </Show>
        </div>
        <Show when={!props.hideArt}>
          <span class={styles['row__art-wrap']}>
            <Show
              when={props.image}
              fallback={
                <div
                  class={`${styles.row__art} ${styles['row__art--empty']}`}
                  style={{ 'view-transition-name': props.artTransitionName }}
                >
                  {props.artPlaceholder}
                </div>
              }
            >
              <img
                class={styles.row__art}
                src={props.image ?? ''}
                alt=""
                style={{ 'view-transition-name': props.artTransitionName }}
              />
            </Show>
          </span>
        </Show>
        <span class={styles.row__titles}>
          <span class={styles.row__title}>{props.title}</span>
          <Show when={props.subtitle}>
            <span class={styles.row__subtitle}>{props.subtitle}</span>
          </Show>
        </span>
      </Dynamic>
      <Show when={props.trailing}>
        {/* data-swipe-ignore: SwipeRow (ver useSwipeAction) no debe arrancar
            un drag desde acá: el trigger de un popover adentro necesita el
            pointerdown intacto para abrirse. */}
        <div class={styles.row__trailing} data-swipe-ignore>
          {props.trailing}
        </div>
      </Show>
    </div>
  );
}
