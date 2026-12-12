// Pocas opciones, una activa: un segmentado con un fondo que se desliza hasta la
// activa. Las flechas, Inicio y Fin mueven la selección, como en un tablist.
// Con `children`, además, es un selector de vistas: el contenido de cada tab va
// debajo de la barra y su alto se anima al cambiar.
// Controlado (con `onSelect`) o con estado propio (sin él); ver Tabs.types.
import { createEffect, createMemo, createSignal, For, Show } from 'solid-js';
import { useAnimatedHeight } from '../../../hooks/useAnimatedHeight/useAnimatedHeight';
import { usePill } from '../../../hooks/usePill/usePill';
import fade from '../../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../../scrollFade/useScrollFade';
import { ANIMATE_TAB_HEIGHT } from './Tabs.constants';
import styles from './Tabs.module.css';
import type { TabsProps } from './Tabs.types';

export default function Tabs<K extends string>(props: TabsProps<K>) {
  let list!: HTMLDivElement;
  const fadeRef = useScrollFade();
  const controlled = () => props.onSelect !== undefined;
  const firstKey = () => props.tabs[0]?.key;
  const [internal, setInternal] = createSignal<K | undefined>(
    props.defaultActive ?? (props.allowDeselect ? undefined : firstKey()),
  );
  const active = createMemo(() => (controlled() ? props.active : internal()));
  const pill = usePill('[aria-selected="true"]', active);

  const [bodyRef, setBodyRef] = createSignal<HTMLElement>();
  useAnimatedHeight(bodyRef, { enabled: () => ANIMATE_TAB_HEIGHT });

  // Si la activa deja de existir (cambió la lista), se cierra (allowDeselect) o
  // cae a la primera. En modo controlado decide quien lo controla.
  createEffect(() => {
    if (controlled()) return;
    const current = internal();
    if (current !== undefined && !props.tabs.some((t) => t.key === current)) {
      setInternal(() => (props.allowDeselect ? undefined : firstKey()));
    }
  });

  function select(key: K) {
    if (key === active() && props.allowDeselect) {
      if (controlled()) props.onDeselect?.();
      else setInternal(undefined);
      return;
    }
    if (controlled()) props.onSelect?.(key);
    else setInternal(() => key);
  }

  function onKeyDown(event: KeyboardEvent) {
    const keys = props.tabs.map((tab) => tab.key);
    const current = active();
    const index = current === undefined ? -1 : keys.indexOf(current);
    const target = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: keys.length - 1,
    }[event.key];
    if (target === undefined || target < 0 || target >= keys.length) return;
    event.preventDefault();
    select(keys[target]);
    // con el foco en la nueva, las flechas siguen desde ahí
    list.querySelectorAll<HTMLElement>('[role="tab"]')[target].focus();
  }

  // solo la activa entra con Tab; las demás, con las flechas. Sin ninguna
  // activa, entra la primera.
  const focusable = (key: K) =>
    active() === undefined ? key === firstKey() : key === active();

  // la pista lleva el fondo; la lista, dentro, es lo que se desplaza
  const bar = () => (
    <div
      class={`${styles.track} ${props.className ?? ''}`}
      data-compact={props.compact ? '' : undefined}
    >
      <div
        ref={(element) => {
          list = element;
          pill.ref(element);
          // acá y no al montar el componente: con `children` es otro nodo
          fadeRef(element);
        }}
        class={`${styles.list} ${fade.fade}`}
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
              aria-selected={tab.key === active()}
              aria-label={tab.icon ? tab.name : undefined}
              title={tab.icon ? tab.name : undefined}
              tabIndex={focusable(tab.key) ? 0 : -1}
              onClick={() => select(tab.key)}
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
    </div>
  );

  return (
    <Show when={props.children} fallback={bar()}>
      {(children) => (
        <div class={styles.tabs}>
          {bar()}
          {/* overflow hidden: para que useAnimatedHeight recorte durante la
              transición; el contenido va en un único hijo, el que se observa */}
          <div class={styles.body} ref={setBodyRef}>
            <div role="tabpanel">{children()(active)}</div>
          </div>
        </div>
      )}
    </Show>
  );
}
