// Un punto (o cuadrito, según el radio del tema) de estado, suelto: avisa de algo
// pendiente, con problemas, conectado… Tonto y decorativo salvo que se le dé `label`
// o `tooltip`.
import { createSignal, Show } from 'solid-js';
import { useTooltip } from '../../../hooks/useTooltip/useTooltip';
import styles from './Dot.module.css';
import type { DotProps } from './Dot.types';

export default function Dot(props: DotProps) {
  const classes = () =>
    [
      styles.dot,
      styles[`dot--${props.size ?? 'md'}`],
      styles[`dot--${props.tone ?? 'default'}`],
      props.ping && styles['dot--ping'],
      props.ring && styles['dot--ring'],
      props.blink && styles['dot--blink'],
      props.class,
    ]
      .filter(Boolean)
      .join(' ');

  // El tooltip de la lib (el mismo de IconButton): con el mouse al dejarlo
  // encima, en el celular con un long-press.
  const [dot, setDot] = createSignal<HTMLElement>();
  const tooltip = useTooltip(dot, () => props.tooltip ?? '');
  // Lo que dice el tooltip también le llega a un lector de pantalla.
  const name = () => props.label ?? props.tooltip;

  return (
    <Show
      when={name()}
      fallback={<span class={classes()} data-part="dot" aria-hidden="true" />}
    >
      {(label) => (
        <span
          ref={setDot}
          class={classes()}
          data-part="dot"
          role="img"
          aria-label={label()}
          on:pointerenter={tooltip.onPointerEnter}
          on:pointerleave={tooltip.onPointerLeave}
          on:pointerdown={tooltip.onPointerDown}
          on:touchstart={tooltip.onTouchStart}
          on:touchmove={tooltip.onTouchMove}
          on:touchend={() => void tooltip.endTouch()}
          on:touchcancel={tooltip.onTouchCancel}
          on:contextmenu={tooltip.onContextMenu}
        />
      )}
    </Show>
  );
}
