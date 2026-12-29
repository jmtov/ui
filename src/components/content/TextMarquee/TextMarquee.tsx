// Texto de una línea que, si no entra en su contenedor, se desliza en loop
// (dos copias del contenido, la segunda alineada exacto donde arrancó la
// primera — el salto del loop es imperceptible). Si entra, el contenido va
// directo en el contenedor: ni carril ni envoltorios.
// Pausa entre vueltas: se anima una vez (`animation-iteration-count: 1`, no
// `infinite`) y un grupo (ver TextMarquee.hooks) la reinicia con delay — un %
// fijo en @keyframes no puede dar "1s de pausa" igual para textos de largo
// distinto. Con `group`, varios TextMarquee arrancan y reinician juntos.
//
// El contenido es `text` o, si lleva partes interactivas (enlaces), `render`:
// una función que se llama una vez por copia (un nodo no puede estar en dos
// lugares). Se vuelve a medir cuando cambia el contenido o el ancho, no solo al
// montar: la canción cambia sin remontar.
import { createSignal, type JSX, onCleanup, onMount, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { TEXT_MARQUEE_PX_PER_SECOND } from './TextMarquee.constants';
import { createMarqueeGroup, type MarqueeGroup } from './TextMarquee.hooks';
import styles from './TextMarquee.module.css';

export default function TextMarquee(props: {
  text?: string;
  render?: () => JSX.Element;
  class?: string;
  /** La etiqueta del contenedor (por omisión `div`), p. ej. un título. */
  as?: 'div' | 'span' | 'h1' | 'h2' | 'h3';
  // para que este y otros TextMarquee se muevan sincronizados; sin esto va solo
  group?: MarqueeGroup;
}) {
  const group = props.group ?? createMarqueeGroup();
  let containerRef: HTMLElement | undefined;
  let trackRef: HTMLSpanElement | undefined;
  let textRef: HTMLSpanElement | undefined;
  const [overflowing, setOverflowing] = createSignal(false);

  const content = () => props.render?.() ?? props.text;

  onMount(() => {
    const container = containerRef;
    if (!container) return;

    const member = {
      start: () => {
        trackRef?.classList.add(styles['text-marquee__track--animate']);
        container.classList.add(styles['text-marquee--moving']);
      },
      stop: () => {
        trackRef?.classList.remove(styles['text-marquee__track--animate']);
        container.classList.remove(styles['text-marquee--moving']);
      },
    };

    const measure = () => {
      // quieto, el texto está en el contenedor; deslizándose, en su primera copia
      const width = overflowing()
        ? (textRef?.scrollWidth ?? 0)
        : container.scrollWidth;
      if (width <= container.clientWidth) {
        group.unregister(member);
        setOverflowing(false);
        return;
      }
      setOverflowing(true);
      if (!trackRef || !textRef) return;
      // el gap viene del CSS (escala de espacios): se lee, no se repite acá
      const gap = Number.parseFloat(getComputedStyle(trackRef).columnGap) || 0;
      const distance = textRef.scrollWidth + gap;
      container.style.setProperty('--marquee-distance', `${distance}px`);
      container.style.setProperty(
        '--marquee-duration',
        `${distance / TEXT_MARQUEE_PX_PER_SECOND}s`,
      );
      group.register(member);
    };
    // el ancho (avisa también al empezar a mirar), el contenido y la tipografía
    const resize = new ResizeObserver(measure);
    resize.observe(container);
    const mutation = new MutationObserver(measure);
    mutation.observe(container, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    let alive = true;
    void document.fonts?.ready.then(() => alive && measure());

    const finished = () => group.done(member);
    container.addEventListener('animationend', finished);
    onCleanup(() => {
      alive = false;
      resize.disconnect();
      mutation.disconnect();
      container.removeEventListener('animationend', finished);
      group.unregister(member);
    });
  });

  return (
    <Dynamic
      component={props.as ?? 'div'}
      class={`${styles['text-marquee']} ${props.class ?? ''}`}
      classList={{ [styles['text-marquee--overflow']]: overflowing() }}
      ref={(element: HTMLElement) => {
        containerRef = element;
      }}
    >
      <Show when={overflowing()} fallback={content()}>
        <span ref={trackRef} class={styles['text-marquee__track']}>
          <span ref={textRef} class={styles['text-marquee__text']}>
            {content()}
          </span>
          <span class={styles['text-marquee__text']} aria-hidden="true">
            {content()}
          </span>
        </span>
      </Show>
    </Dynamic>
  );
}
