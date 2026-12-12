// Menú "..." nativo: HTML Popover API (top layer) + CSS anchor positioning
// (lo cuelga del botón que lo abrió). Es un popover "manual": cierra con tap
// afuera y Esc a través del store, no del navegador, para no cerrar por
// accidente otras capas abiertas debajo. Lo único que mide es el lado y el alto
// disponibles (ver MenuPanel.utils).

import Check from 'lucide-solid/icons/check';
import {
  createEffect,
  createSignal,
  For,
  onCleanup,
  onMount,
  Show,
} from 'solid-js';
import { Dynamic } from 'solid-js/web';
import { menuAnchorName } from '../../../overlay/overlay.constants';
import type { MenuLayer } from '../../../overlay/overlay.types';
import type { MenuItem } from '../../actions/Menu/Menu.types';
import styles from './MenuPanel.module.css';
import { ariaPressed, placeMenu } from './MenuPanel.utils';

export default function MenuPanel(props: { layer: MenuLayer }) {
  let menuRef: HTMLDivElement | undefined;
  const anchorName = menuAnchorName(props.layer.id);
  const [side, setSide] = createSignal<'bottom' | 'top'>('bottom');
  const [maxHeight, setMaxHeight] = createSignal<number>();
  // Reserva el espacio del check solo si ALGUNA opción está marcada ahora: así
  // la marcada no corre el texto de las demás, y sin marcas el menú queda sin
  // columna de más.
  const hasCheckColumn = () =>
    props.layer
      .content()
      .groups.some((group) => group.items.some((item) => item.checked));

  // Decide hacia dónde cae el menú y cuánto cabe, con el botón donde está
  // ahora. Al abrir, al cambiar la ventana o al desplazar la página, y cuando
  // cambian las opciones. `scrollHeight` mide el alto natural aunque el tope
  // esté puesto.
  const layout = () => {
    if (!menuRef) return;
    const box = props.layer.anchor.getBoundingClientRect();
    const placed = placeMenu({
      anchorTop: box.top,
      anchorBottom: box.bottom,
      viewportHeight: window.innerHeight,
      menuHeight:
        menuRef.scrollHeight + (menuRef.offsetHeight - menuRef.clientHeight),
      gap: Number.parseFloat(getComputedStyle(menuRef).marginTop),
    });
    setSide(placed.side);
    setMaxHeight(placed.maxHeight);
  };

  const select = (item: MenuItem) => {
    if (item.disabled) return;
    item.onSelect();
    props.layer.cancel();
  };

  onMount(() => {
    const { anchor } = props.layer;
    anchor.style.setProperty('anchor-name', anchorName);
    menuRef?.showPopover();
    layout();
    window.addEventListener('resize', layout);
    window.addEventListener('scroll', layout, { passive: true });

    // Tap afuera cierra. El propio botón queda excluido: tocarlo de nuevo lo
    // resuelve el store (alterna), no este listener.
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (menuRef?.contains(target) || anchor.contains(target)) return;
      props.layer.cancel();
    };
    document.addEventListener('pointerdown', onPointerDown, true);

    // Si el botón sale del DOM con el menú abierto (la lista se refrescó y
    // rehízo la fila), el menú perdería su ancla y saltaría a la esquina de la
    // pantalla: mejor cerrarlo.
    const observer = new MutationObserver(() => {
      if (!anchor.isConnected) props.layer.cancel();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    onCleanup(() => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('resize', layout);
      window.removeEventListener('scroll', layout);
      observer.disconnect();
      // Solo si el nombre sigue siendo el de esta capa: si el mismo botón
      // abrió otro menú mientras este terminaba de cerrarse, el nombre ya es el
      // de ese otro, y quitarlo lo dejaría sin ancla.
      if (anchor.style.getPropertyValue('anchor-name') === anchorName) {
        anchor.style.removeProperty('anchor-name');
      }
    });
  });

  // Las opciones cambian mientras está abierto: cambia su alto.
  createEffect(() => {
    props.layer.content();
    layout();
  });

  createEffect(() => {
    if (props.layer.open()) return;
    try {
      menuRef?.hidePopover();
    } catch {
      /* ya estaba cerrado */
    }
  });

  // un grupo sin opciones (todas condicionales) no deja su línea
  const groups = () =>
    props.layer.content().groups.filter((group) => group.items.length > 0);

  return (
    <div
      ref={menuRef}
      popover="manual"
      data-part="menu"
      data-side={side()}
      class={styles.menu}
      style={{
        'position-anchor': anchorName,
        '--menu-max-height':
          maxHeight() === undefined ? undefined : `${maxHeight()}px`,
      }}
    >
      <Show when={props.layer.content().header}>
        {(header) => <div data-part="menu-header">{header()()}</div>}
      </Show>
      <For each={groups()}>
        {(group, i) => (
          <>
            <Show when={i() > 0}>
              <div class={styles.divider} />
            </Show>
            <fieldset class={styles.group}>
              <Show when={group.label}>
                {(label) => (
                  <legend
                    class={styles.group__label}
                    data-part="menu-group-label"
                  >
                    {label()}
                  </legend>
                )}
              </Show>
              <For each={group.items}>
                {(item) => (
                  <button
                    type="button"
                    data-part="menu-item"
                    class={styles.item}
                    classList={{
                      [styles['item--checked']]: item.checked === true,
                      [styles['item--danger']]: item.tone === 'danger',
                    }}
                    aria-pressed={ariaPressed(item.checked)}
                    disabled={item.disabled}
                    onClick={() => select(item)}
                  >
                    <Show when={hasCheckColumn()}>
                      <span
                        class={styles.item__check}
                        classList={{
                          [styles['item__check--hidden']]:
                            item.checked !== true,
                        }}
                        aria-hidden="true"
                      >
                        <Check />
                      </span>
                    </Show>
                    <Show when={item.icon}>
                      {(icon) => (
                        <span class={styles.item__icon} aria-hidden="true">
                          <Dynamic component={icon()} />
                        </span>
                      )}
                    </Show>
                    <span class={styles.item__text}>
                      <span
                        class={styles.item__label}
                        data-part="menu-item-label"
                      >
                        {item.label}
                      </span>
                      <Show when={item.description}>
                        {(description) => (
                          <span
                            class={styles.item__description}
                            data-part="menu-item-description"
                          >
                            {description()}
                          </span>
                        )}
                      </Show>
                    </span>
                  </button>
                )}
              </For>
            </fieldset>
          </>
        )}
      </For>
      <Show when={props.layer.content().note}>
        {(note) => <p class={styles.note}>{note()}</p>}
      </Show>
    </div>
  );
}
