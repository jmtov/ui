// Un punto (o cuadrito, según el radio del tema) de estado, suelto: avisa de algo
// pendiente, con problemas, conectado… Tonto y decorativo salvo que se le dé `label`.
import { Show } from 'solid-js';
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
      props.class,
    ]
      .filter(Boolean)
      .join(' ');

  return (
    <Show
      when={props.label}
      fallback={<span class={classes()} data-part="dot" aria-hidden="true" />}
    >
      {(label) => (
        <span
          class={classes()}
          data-part="dot"
          role="img"
          aria-label={label()}
        />
      )}
    </Show>
  );
}
