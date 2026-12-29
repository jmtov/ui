// Header de pantalla: título + flecha atrás opcional a la izquierda y contenido
// libre a la derecha. Tonto — `onBack` ya viene resuelto. Sticky, el fondo/blur
// aparece recién al scrollear.
import ArrowLeft from 'lucide-solid/icons/arrow-left';
import { createSignal, For, onCleanup, onMount, Show } from 'solid-js';
import IconButton from '../../actions/IconButton/IconButton';
import TextMarquee from '../../content/TextMarquee/TextMarquee';
import {
  BLUR_LAYER_COUNT,
  BLUR_LAYERS,
  SCROLLED_THRESHOLD_PX,
} from './ScreenHeader.constants';
import styles from './ScreenHeader.module.css';
import type { ScreenHeaderProps } from './ScreenHeader.types';

export default function ScreenHeader(props: ScreenHeaderProps) {
  const size = () => props.size ?? 'sm';

  const [scrolled, setScrolled] = createSignal(false);
  onMount(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLLED_THRESHOLD_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    onCleanup(() => window.removeEventListener('scroll', onScroll));
  });

  return (
    <header
      data-part="screen-header"
      class={`${styles.header} ${styles[`header--${size()}`]} ${props.className ?? ''}`}
      classList={{
        [styles['header--sticky']]: props.sticky,
        [styles['header--transparent']]: !scrolled(),
        [styles['header--fade']]: props.sticky && props.fade,
      }}
    >
      <Show when={props.sticky && props.fade}>
        <div
          class={styles.fade}
          style={{ '--layers': BLUR_LAYER_COUNT }}
          aria-hidden="true"
        >
          <For each={BLUR_LAYERS}>
            {(layer) => (
              <span class={styles.layer} style={{ '--layer': layer }} />
            )}
          </For>
        </div>
      </Show>
      <div
        data-part="screen-header-content"
        class={`${styles.content} ${props.contentClassName ?? ''}`}
      >
        <Show when={props.onBack}>
          {(onBack) => (
            <IconButton
              label="Volver"
              size="sm"
              variant="filled"
              icon={ArrowLeft}
              onClick={() => onBack()()}
            />
          )}
        </Show>
        <TextMarquee
          as="h2"
          class={`${styles.title} ${styles[`title--${size()}`]}`}
          text={props.title}
        />
        {props.right}
      </div>
    </header>
  );
}
