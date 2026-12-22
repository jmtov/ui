// Celda genérica de grid: arte + título + subtítulo opcional + acciones
// opcionales. Hermano de ListRow (misma forma: image/title/subtitle/onClick),
// para la vista de grilla en vez de lista. `actions` es hermano del botón
// principal, no hijo: un botón no puede anidar otro botón (igual que
// ListRow.trailing).
import { createSignal, type JSX, Show } from 'solid-js';
import { skeletonClass } from '../../content/Skeletons/Skeleton/Skeleton';
import styles from './GridItem.module.css';

export default function GridItem(props: {
  image?: string | null;
  title: string;
  subtitle?: JSX.Element;
  disabled?: boolean;
  onClick: () => void;
  actions?: JSX.Element;
  // pasa a través al <img>/fallback (para View Transitions)
  artTransitionName?: string;
  // '1' (cuadrado, default) o '2 / 3' (póster, que se recorta feo si se
  // fuerza a cuadrado).
  aspectRatio?: string;
}) {
  // Pulso (el mismo de los skeletons) hasta que la imagen real termina de
  // bajar. El tamaño no salta (aspect-ratio ya reserva el lugar), esto es solo
  // la textura.
  const [loaded, setLoaded] = createSignal(false);
  return (
    <div class={styles.cell}>
      <button
        type="button"
        class={styles.item}
        disabled={props.disabled}
        onClick={() => props.onClick()}
      >
        <Show
          when={props.image}
          fallback={
            <div
              class={`${styles.item__art} ${styles['item__art--empty']}`}
              style={{
                'aspect-ratio': props.aspectRatio,
                'view-transition-name': props.artTransitionName,
              }}
            />
          }
        >
          <img
            class={styles.item__art}
            classList={{ [skeletonClass]: !loaded() }}
            src={props.image ?? ''}
            alt=""
            onLoad={() => setLoaded(true)}
            style={{
              'aspect-ratio': props.aspectRatio,
              'view-transition-name': props.artTransitionName,
              // el pulso no fija el alto: aspect-ratio manda
              '--skeleton-h': 'auto',
            }}
          />
        </Show>
        {/* título y subtítulo van pegados; la portada, a `gap` */}
        <div class={styles.item__texts}>
          <p class={styles.item__name}>{props.title}</p>
          <Show when={props.subtitle}>
            <p class={styles.item__subtitle}>{props.subtitle}</p>
          </Show>
        </div>
      </button>
      <Show when={props.actions}>
        {/* data-swipe-ignore: mismo motivo que ListRow.trailing. */}
        <div class={styles.cell__actions} data-swipe-ignore>
          {props.actions}
        </div>
      </Show>
    </div>
  );
}
