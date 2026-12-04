import { createEffect, createSignal, onCleanup, onMount } from 'solid-js';

/**
 * El fondo que se desliza hasta el elemento activo de una fila (tabs, barra de
 * navegación). Tonto: `selector` encuentra al activo dentro de la fila y `watch`
 * dice cuándo puede haber cambiado (quién es el activo, o los anchos). La fila
 * debe ser `position: relative`, y el fondo, `position: absolute; left: 0`.
 */
export function usePill(selector: string, watch: () => unknown) {
  let list: HTMLElement | undefined;
  const [box, setBox] = createSignal<{ x: number; width: number }>();
  // la primera vez se coloca sin deslizarse desde la esquina
  const [animated, setAnimated] = createSignal(false);

  function place() {
    const active = list?.querySelector<HTMLElement>(selector);
    // sin activo (ninguno elegido), el fondo se esconde
    if (!active) {
      setBox(undefined);
      return;
    }
    setBox({ x: active.offsetLeft, width: active.offsetWidth });
    requestAnimationFrame(() => setAnimated(true));
  }

  createEffect(() => {
    watch();
    place();
  });

  onMount(() => {
    if (!list) return;
    const observer = new ResizeObserver(place);
    observer.observe(list);
    onCleanup(() => observer.disconnect());
  });

  return {
    /** Va en el `ref` de la fila. */
    ref: (element: HTMLElement) => {
      list = element;
    },
    /** Para `data-animated` del fondo: sin él, no hay transición. */
    animated,
    /** Para el `style` del fondo. */
    style: () => ({
      transform: `translateX(${box()?.x ?? 0}px)`,
      width: `${box()?.width ?? 0}px`,
      opacity: box() ? 1 : 0,
    }),
  };
}
