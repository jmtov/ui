// Pestañas de carpeta: una línea de lado a lado y, tras la activa, una caja unida
// a ella que se desliza. No sabe de rutas: avisa con onSelect. Flechas, Inicio y
// Fin mueven la selección, como en cualquier tablist.
import { For, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { usePill } from '../../../hooks/usePill/usePill';
import fade from '../../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../../scrollFade/useScrollFade';
import styles from './PageTabs.module.css';
import type { PageTabsProps } from './PageTabs.types';
import { keyTarget } from './PageTabs.utils';

export default function PageTabs<K extends string>(props: PageTabsProps<K>) {
  let list: HTMLDivElement | undefined;
  const fadeRef = useScrollFade();
  // los contadores y la cantidad cambian los anchos
  const pill = usePill('[aria-selected="true"]', () =>
    [props.active, ...props.tabs.map((tab) => tab.count)].join(),
  );

  function onKeyDown(event: KeyboardEvent) {
    const index = props.tabs.findIndex((tab) => tab.key === props.active);
    const target = keyTarget(event.key, index, props.tabs.length);
    if (target === undefined) return;
    event.preventDefault();
    props.onSelect(props.tabs[target].key);
    list?.querySelectorAll<HTMLElement>('[role="tab"]')[target].focus();
  }

  return (
    <div
      class={[styles.bar, props.class].filter(Boolean).join(' ')}
      data-part="page-tabs"
    >
      <div
        ref={(element) => {
          list = element;
          pill.ref(element);
          fadeRef(element);
        }}
        class={`${styles.list} ${fade.fade}`}
        role="tablist"
        aria-label={props.label}
        data-roomy={props.roomy ? '' : undefined}
        onKeyDown={onKeyDown}
      >
        <For each={props.tabs}>
          {(tab) => (
            <button
              type="button"
              role="tab"
              class={styles.tab}
              data-part="page-tab"
              aria-selected={tab.key === props.active}
              tabIndex={tab.key === props.active ? 0 : -1}
              onClick={() => props.onSelect(tab.key)}
            >
              <Show when={tab.icon}>
                {(icon) => (
                  <span class={styles.icon} aria-hidden="true">
                    <Dynamic component={icon()} />
                  </span>
                )}
              </Show>
              {tab.name}
              <Show when={tab.count !== undefined}>
                <span class={styles.count}>{tab.count}</span>
              </Show>
            </button>
          )}
        </For>
        <span
          class={styles.indicator}
          data-part="page-tabs-indicator"
          data-animated={pill.animated() ? '' : undefined}
          style={pill.style()}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
