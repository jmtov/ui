import { onCleanup, onMount } from 'solid-js';
import { REDUCED_MOTION_QUERY } from '../useMediaQuery/useMediaQuery.constants';
import { readMedia } from '../useMediaQuery/useMediaQuery.utils';

const prefersReducedMotion = () => readMedia(REDUCED_MOTION_QUERY);

type Options = {
  enabled?: () => boolean; // default: siempre. `() => false` lo apaga.
  duration?: number; // ms, default 150
};

/**
 * Anima la altura de `el` cuando su primer hijo cambia de tamaño. `el` tiene
 * que tener `overflow: hidden`. Se observa el hijo (altura real, nunca animada)
 * y se transiciona `el` con la Web Animations API — sin distorsión de contenido.
 * Apagable vía `options.enabled` por si en algún dispositivo se ve choppy.
 */
export function useAnimatedHeight(
  el: () => HTMLElement | undefined,
  options: Options = {},
) {
  onMount(() => {
    const node = el();
    const inner = node?.firstElementChild as HTMLElement | undefined;
    if (!node || !inner) return;

    const duration = options.duration ?? 150;
    let last = inner.offsetHeight;

    const ro = new ResizeObserver(() => {
      const next = inner.offsetHeight;
      if (next === last) return;
      const from = last;
      last = next;
      if (options.enabled?.() === false || prefersReducedMotion()) return;
      node.animate([{ height: `${from}px` }, { height: `${next}px` }], {
        duration,
        easing: 'ease-out',
      });
    });
    ro.observe(inner);
    onCleanup(() => ro.disconnect());
  });
}
