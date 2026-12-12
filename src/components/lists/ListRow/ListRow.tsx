// `Row` con imagen cuadrada: título y subtítulo en una línea cada uno, y divisor
// desde el título. Tonta: quien la usa decide qué va en cada hueco.

import Star from 'lucide-solid/icons/star';
import { type JSX, Show } from 'solid-js';
import Row from '../Row/Row';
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
  const art = () => (
    <>
      <Show when={props.favorite}>
        <span class={styles['favorite-area']}>
          <span class={styles.favorite}>
            <Star fill="currentColor" />
          </span>
        </span>
      </Show>
      <Show when={!props.hideArt}>
        <span class={styles['art-wrap']}>
          <Show
            when={props.image}
            fallback={
              <div
                class={`${styles.art} ${styles['art--empty']}`}
                style={{ 'view-transition-name': props.artTransitionName }}
              >
                {props.artPlaceholder}
              </div>
            }
          >
            <img
              class={styles.art}
              src={props.image ?? ''}
              alt=""
              style={{ 'view-transition-name': props.artTransitionName }}
            />
          </Show>
        </span>
      </Show>
    </>
  );

  return (
    <Row
      class={styles.row}
      title={props.title}
      description={props.subtitle}
      leading={!props.hideArt || props.favorite ? art() : undefined}
      trailing={props.trailing}
      onClick={props.onClick}
      // sin onClick la fila es informativa: no se atenúa
      disabled={props.onClick ? props.disabled : undefined}
    />
  );
}
