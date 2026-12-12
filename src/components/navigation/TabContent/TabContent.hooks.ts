import { createEffect, createSignal, on, onCleanup } from 'solid-js';
import { transitionMs } from '../../../transitionMs/transitionMs.utils';
import { direction } from './TabContent.utils';

/**
 * Sale la anterior, se cambia y entra la nueva. La duración sale del CSS (0 con
 * «reducir movimiento»: el cambio es directo).
 */
export function useTabContent<K extends string>(options: {
  current: () => K;
  order: () => readonly K[];
  element: () => HTMLElement | undefined;
}) {
  const [shown, setShown] = createSignal<K>(options.current());
  const [phase, setPhase] = createSignal<'idle' | 'leaving' | 'entering'>(
    'idle',
  );
  const [way, setWay] = createSignal<'forward' | 'back'>('forward');
  let timer: ReturnType<typeof setTimeout> | undefined;
  let frame = 0;

  const stop = () => {
    clearTimeout(timer);
    // en el servidor no existe, y tampoco hay cuadro pendiente
    if (frame) cancelAnimationFrame(frame);
  };

  createEffect(
    on(
      options.current,
      (next) => {
        stop();
        const element = options.element();
        if (next === shown()) {
          setPhase('idle');
          return;
        }
        setWay(direction(options.order(), shown(), next));
        const ms = element ? transitionMs(element) : 0;
        if (ms <= 0) {
          setShown(() => next);
          return;
        }
        setPhase('leaving');
        timer = setTimeout(() => {
          setPhase('entering');
          setShown(() => next);
          // con el punto de partida ya calculado, hay transición
          element?.getBoundingClientRect();
          frame = requestAnimationFrame(() => setPhase('idle'));
        }, ms);
      },
      { defer: true },
    ),
  );
  onCleanup(stop);

  return { shown, phase, way };
}
