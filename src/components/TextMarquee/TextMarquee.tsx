// Texto de una línea que, si no entra en su contenedor, se desliza en loop
// (dos copias del contenido, la segunda alineada exacto donde arrancó la
// primera — el salto del loop es imperceptible). Si entra, queda estático.
// Pausa entre vueltas: se anima una vez (`animation-iteration-count: 1`, no
// `infinite`) y un grupo (ver TextMarquee.hooks) la reinicia con delay — un %
// fijo en @keyframes no puede dar "1s de pausa" igual para textos de largo
// distinto. Con `group`, varios TextMarquee arrancan y reinician juntos.
//
// El contenido es `text` o, si lleva partes interactivas (enlaces), `render`:
// una función que se llama una vez por copia (un nodo no puede estar en dos
// lugares). Se vuelve a medir cuando cambia el contenido o el ancho
// (ResizeObserver), no solo al montar: la canción cambia sin remontar.
import { createSignal, type JSX, onCleanup, onMount, Show } from 'solid-js';
import { TEXT_MARQUEE_PX_PER_SECOND } from './TextMarquee.constants';
import { createMarqueeGroup, type MarqueeGroup } from './TextMarquee.hooks';
import styles from './TextMarquee.module.css';

export default function TextMarquee(props: {
  text?: string;
  render?: () => JSX.Element;
  class?: string;
  // para que este y otros TextMarquee se muevan sincronizados; sin esto va solo
  group?: MarqueeGroup;
}) {
  const group = props.group ?? createMarqueeGroup();
  let containerRef: HTMLDivElement | undefined;
  let trackRef: HTMLDivElement | undefined;
  let textRef: HTMLSpanElement | undefined;
  const [overflowing, setOverflowing] = createSignal(false);

  const content = () => props.render?.() ?? props.text;

  onMount(() => {
    if (!containerRef || !trackRef || !textRef) return;
    const container = containerRef;
    const track = trackRef;
    const text = textRef;

    const animateClass = styles['text-marquee__track--animate'];
    const movingClass = styles['text-marquee--moving'];
    const member = {
      start: () => {
        track.classList.add(animateClass);
        container.classList.add(movingClass);
      },
      stop: () => {
        track.classList.remove(animateClass);
        container.classList.remove(movingClass);
      },
    };

    const measure = () => {
      const overflow = text.scrollWidth > container.clientWidth;
      setOverflowing(overflow);
      if (!overflow) {
        group.unregister(member);
        return;
      }
      // el gap viene del CSS (escala de espacios): se lee, no se repite acá
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
      const distance = text.scrollWidth + gap;
      container.style.setProperty('--marquee-distance', `${distance}px`);
      container.style.setProperty(
        '--marquee-duration',
        `${distance / TEXT_MARQUEE_PX_PER_SECOND}s`,
      );
      group.register(member);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(text);

    const finished = () => group.done(member);
    track.addEventListener('animationend', finished);
    onCleanup(() => {
      observer.disconnect();
      track.removeEventListener('animationend', finished);
      group.unregister(member);
    });
  });

  return (
    <div
      class={`${styles['text-marquee']} ${props.class ?? ''}`}
      classList={{ [styles['text-marquee--overflow']]: overflowing() }}
      ref={containerRef}
    >
      <div ref={trackRef} class={styles['text-marquee__track']}>
        <span ref={textRef} class={styles['text-marquee__text']}>
          {content()}
        </span>
        <Show when={overflowing()}>
          <span class={styles['text-marquee__text']} aria-hidden="true">
            {content()}
          </span>
        </Show>
      </div>
    </div>
  );
}
