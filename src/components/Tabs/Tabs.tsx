// Pocas opciones, una activa: un segmentado con un fondo que se desliza hasta la
// activa. Las flechas, Inicio y Fin mueven la selección, como en un tablist.
// Tonto: la app dice cuál está activa y qué pasa al elegir otra.
import { createMemo, For, Show } from 'solid-js';
import { usePill } from '../../hooks/usePill/usePill';
import styles from './Tabs.module.css';
import type { TabsProps } from './Tabs.types';

export default function Tabs<K extends string>(props: TabsProps<K>) {
  let list!: HTMLDivElement;
  const current = createMemo(() => props.active);
  const pill = usePill('[aria-selected="true"]', current);

  function onKeyDown(event: KeyboardEvent) {
    const keys = props.tabs.map((tab) => tab.key);
    const index = keys.indexOf(current());
    const target = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: keys.length - 1,
    }[event.key];
    if (target === undefined || target < 0 || target >= keys.length) return;
    event.preventDefault();
    props.onSelect(keys[target]);
    // con el foco en la nueva, las flechas siguen desde ahí
    list.querySelectorAll<HTMLElement>('[role="tab"]')[target].focus();
  }

  return (
    <div
      ref={(element) => {
        list = element;
        pill.ref(element);
      }}
      class={`${styles.list} ${props.className ?? ''}`}
      data-compact={props.compact ? '' : undefined}
      role="tablist"
      aria-label={props.label}
      onKeyDown={onKeyDown}
    >
      <span
        class={styles.pill}
        data-animated={pill.animated() ? '' : undefined}
        style={pill.style()}
        aria-hidden="true"
      />
      <For each={props.tabs}>
        {(tab) => (
          <button
            type="button"
            role="tab"
            class={styles.tab}
            aria-selected={tab.key === props.active}
            aria-label={tab.icon ? tab.name : undefined}
            title={tab.icon ? tab.name : undefined}
            // solo la activa entra con Tab; las demás, con las flechas
            tabIndex={tab.key === props.active ? 0 : -1}
            onClick={() => props.onSelect(tab.key)}
          >
            <Show when={tab.icon} fallback={tab.name}>
              {(Icon) => {
                const Glyph = Icon();
                return <Glyph />;
              }}
            </Show>
          </button>
        )}
      </For>
    </div>
  );
}
