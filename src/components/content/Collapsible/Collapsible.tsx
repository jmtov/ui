// Sección plegable: el título es un botón y el contenido se despliega debajo
// (la animación, en Collapsible.hooks).
import ChevronDown from 'lucide-solid/icons/chevron-down';
import { children, createSignal, createUniqueId, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { useFlipCollapse } from './Collapsible.hooks';
import styles from './Collapsible.module.css';
import type { CollapsibleProps } from './Collapsible.types';

export default function Collapsible(props: CollapsibleProps) {
  const id = createUniqueId();
  const [internal, setInternal] = createSignal(props.defaultOpen ?? true);
  const open = () => props.open ?? internal();
  const flip = useFlipCollapse(open);
  // una vez: leer la prop dos veces crearía sus elementos dos veces
  const aside = children(() => props.aside);

  function toggle() {
    const next = !open();
    setInternal(next);
    props.onOpenChange?.(next);
  }

  return (
    <section
      ref={flip.rootRef}
      class={[styles.collapsible, props.class].filter(Boolean).join(' ')}
      data-part="collapsible"
      // con nombre, la sección es una región a la que se puede saltar
      aria-labelledby={`${id}-title`}
      data-open={flip.initial ? '' : undefined}
      data-inset={props.inset ? '' : undefined}
    >
      <div class={styles.header} data-part="collapsible-header">
        <Dynamic
          component={props.as ?? 'h2'}
          id={`${id}-title`}
          class={styles.heading}
        >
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
            <span class={styles.text}>
              <span class={styles.label}>{props.title}</span>
              <Show when={props.note && (props.noteAlways || !open())}>
                <span class={styles.note} data-part="collapsible-note">
                  {props.note}
                </span>
              </Show>
            </span>
            <ChevronDown class={styles.chevron} aria-hidden="true" />
          </button>
        </Dynamic>
        <Show when={aside()}>
          <div class={styles.aside}>{aside()}</div>
        </Show>
      </div>
      {/* sigue montado, para poder animar; plegado no se enfoca ni se lee */}
      <div ref={flip.bodyRef} id={id} class={styles.body} inert={!flip.initial}>
        <div class={styles.clip}>
          <div
            ref={flip.contentRef}
            class={styles.content}
            data-part="collapsible-content"
          >
            {props.children}
          </div>
        </div>
      </div>
    </section>
  );
}
