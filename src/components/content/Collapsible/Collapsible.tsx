// Sección plegable: el título es un botón y el contenido se despliega debajo.
import ChevronDown from 'lucide-solid/icons/chevron-down';
import { createSignal, createUniqueId, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import styles from './Collapsible.module.css';
import type { CollapsibleProps } from './Collapsible.types';

export default function Collapsible(props: CollapsibleProps) {
  const id = createUniqueId();
  const [internal, setInternal] = createSignal(props.defaultOpen ?? true);
  const open = () => props.open ?? internal();

  function toggle() {
    const next = !open();
    setInternal(next);
    props.onOpenChange?.(next);
  }

  return (
    <section
      class={[styles.collapsible, props.class].filter(Boolean).join(' ')}
      data-part="collapsible"
      data-open={open() ? '' : undefined}
      data-inset={props.inset ? '' : undefined}
    >
      <Dynamic component={props.as ?? 'h2'} class={styles.heading}>
        <button
          type="button"
          class={styles.toggle}
          data-part="collapsible-toggle"
          aria-expanded={open()}
          aria-controls={id}
          onClick={toggle}
        >
          <Show when={props.icon}>
            {(icon) => (
              <span class={styles.icon} aria-hidden="true">
                <Dynamic component={icon()} />
              </span>
            )}
          </Show>
          {props.title}
          <Show when={props.note && (props.noteAlways || !open())}>
            <span class={styles.note}>{props.note}</span>
          </Show>
          <ChevronDown class={styles.chevron} aria-hidden="true" />
        </button>
      </Dynamic>
      {/* sigue montado, para poder animar; plegado no se enfoca ni se lee */}
      <div id={id} class={styles.body} inert={!open()}>
        <div class={styles.clip}>
          <div class={styles.content} data-part="collapsible-content">
            {props.children}
          </div>
        </div>
      </div>
    </section>
  );
}
