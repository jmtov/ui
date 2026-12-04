// `true` cuando `loading()` lleva más de `delayMs` seguido en true: distingue
// una carga normal de una colgada o lenta, para mostrar un aviso con
// «Reintentar». Vuelve a false apenas termina la carga; el temporizador se
// reinicia en cada carga nueva.
import { createEffect, createSignal, onCleanup } from 'solid-js';
import { SLOW_LOADING_DELAY_MS } from './useSlowLoading.constants';

export function useSlowLoading(
  loading: () => boolean,
  delayMs = SLOW_LOADING_DELAY_MS,
) {
  const [slow, setSlow] = createSignal(false);
  createEffect(() => {
    if (!loading()) {
      setSlow(false);
      return;
    }
    const timer = setTimeout(() => setSlow(true), delayMs);
    onCleanup(() => clearTimeout(timer));
  });
  return slow;
}
