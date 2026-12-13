// Pestañas de carpeta: una línea de lado a lado y, tras la activa, una caja unida
// a ella que se desliza. No sabe de rutas: avisa con onSelect. Son botones de un
// tablist (flechas, Inicio y Fin mueven la selección) o, si las pestañas traen
// `href`, enlaces de una barra de navegación.
import { createEffect, For, onCleanup, onMount, Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { usePill } from '../../../hooks/usePill/usePill';
import fade from '../../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../../scrollFade/useScrollFade';
import styles from './PageTabs.module.css';
import type { PageTab, PageTabsProps } from './PageTabs.types';
import { isPlainClick, keyTarget, scrollToShow } from './PageTabs.utils';

// la activa, sea botón o enlace
const SELECTED = '[aria-selected="true"], [aria-current="page"]';

// lo que asoma junto a la activa al traerla a la vista
const REVEAL_MARGIN = 32;

export default function PageTabs<K extends string>(props: PageTabsProps<K>) {
  let list: HTMLElement | undefined;
  const links = () => props.tabs.some((tab) => tab.href !== undefined);
  const fadeRef = useScrollFade();
  // los contadores y la cantidad cambian los anchos
  // cuál es la activa, qué pestañas hay y sus contadores: todo cambia anchos o lugares
  const watch = () =>
    [
      props.active,
      ...props.tabs.map((tab) => `${tab.key}:${tab.count}`),
    ].join();
  const pill = usePill(SELECTED, watch);

  // Si la barra se desplaza, la activa queda a la vista. Se mueve solo la barra:
  // `scrollIntoView` movería también la página (en iOS, al colapsar la barra del
  // navegador, saltaría de vuelta a las pestañas).
  const reveal = () => {
    const tab = list?.querySelector<HTMLElement>(SELECTED);
    if (list && tab) list.scrollLeft = scrollToShow(tab, list, REVEAL_MARGIN);
  };
  createEffect(() => {
    watch();
    reveal();
  });
  onMount(() => {
    // al montar puede no haber medidas todavía, y con la tipografía cambian
    requestAnimationFrame(reveal);
    void document.fonts?.ready.then(reveal);
    window.addEventListener('resize', reveal);
    onCleanup(() => window.removeEventListener('resize', reveal));
  });

  function onClick(event: MouseEvent, tab: PageTab<K>) {
    if (tab.href !== undefined) {
      if (!props.onSelect || !isPlainClick(event)) return;
      event.preventDefault();
    }
    props.onSelect?.(tab.key);
  }

  function onKeyDown(event: KeyboardEvent) {
    const index = props.tabs.findIndex((tab) => tab.key === props.active);
    const target = keyTarget(event.key, index, props.tabs.length);
    if (links() || target === undefined) return;
    event.preventDefault();
    props.onSelect?.(props.tabs[target].key);
    list?.querySelectorAll<HTMLElement>('[role="tab"]')[target].focus();
  }

  return (
    <div
      class={[styles.bar, props.class].filter(Boolean).join(' ')}
      data-part="page-tabs"
    >
      <Dynamic
        component={links() ? 'nav' : 'div'}
        ref={(element: HTMLElement) => {
          list = element;
          pill.ref(element);
          fadeRef(element);
        }}
        class={`${styles.list} ${fade.fade}`}
        data-part="page-tabs-list"
        role={links() ? undefined : 'tablist'}
        aria-label={props.label}
        data-roomy={props.roomy ? '' : undefined}
        onKeyDown={onKeyDown}
      >
        <For each={props.tabs}>
          {(tab) => (
            <Dynamic
              component={tab.href === undefined ? 'button' : 'a'}
              type={tab.href === undefined ? 'button' : undefined}
              role={tab.href === undefined ? 'tab' : undefined}
              href={tab.href}
              class={styles.tab}
              data-part="page-tab"
              aria-selected={
                tab.href === undefined ? tab.key === props.active : undefined
              }
              aria-current={
                tab.href !== undefined && tab.key === props.active
                  ? 'page'
                  : undefined
              }
              tabIndex={links() || tab.key === props.active ? undefined : -1}
              onClick={(event: MouseEvent) => onClick(event, tab)}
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
                <span class={styles.count} data-part="page-tab-count">
                  {tab.count}
                </span>
              </Show>
            </Dynamic>
          )}
        </For>
        <span
          class={styles.indicator}
          data-part="page-tabs-indicator"
          data-animated={pill.animated() ? '' : undefined}
          style={pill.style()}
          aria-hidden="true"
        />
      </Dynamic>
    </div>
  );
}
