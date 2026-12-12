import { type Accessor, createEffect, createMemo, onCleanup } from 'solid-js';
import { transitionMs } from '../../../transitionMs/transitionMs.utils';
import { neighboursOf } from './Collapsible.utils';

// uno por elemento, entre todas las instancias: dos secciones que cambian a la
// vez mueven a los mismos vecinos
const moves = new WeakMap<Element, Animation>();

// el margen negativo deja ver los aros de foco mientras dura el recorte
const SHOWN = 'inset(-4px)';
const CUT = 'inset(-4px -4px 100% -4px)';

/**
 * Abre y cierra con FLIP: el alto cambia de una vez y lo que se ve es cada
 * vecino viniendo desde donde estaba, mientras el contenido se destapa o se
 * tapa. Así no se recalcula el layout en cada cuadro.
 */
export function useFlipCollapse(open: Accessor<boolean>) {
  let root: HTMLElement | undefined;
  let body: HTMLElement | undefined;
  let content: HTMLElement | undefined;
  let reveal: Animation | undefined;
  const isOpen = createMemo(open);
  let shown = isOpen();

  const endReveal = () => {
    reveal?.cancel();
    reveal = undefined;
    if (body) delete body.dataset.closing;
  };

  function change(next: boolean) {
    if (!root || !body || !content) return;
    const ms = transitionMs(body);
    const easing = getComputedStyle(body).transitionTimingFunction;
    const neighbours = ms > 0 ? neighboursOf(body) : [];
    // con las animaciones en curso: es donde cada uno se ve ahora
    const before = neighbours.map((item) => item.getBoundingClientRect().top);

    endReveal();
    root.toggleAttribute('data-open', next);
    body.inert = !next;
    if (ms <= 0) return;

    for (const item of neighbours) moves.get(item)?.cancel();
    const offsets = neighbours.map(
      (item, index) => (before[index] ?? 0) - item.getBoundingClientRect().top,
    );
    neighbours.forEach((item, index) => {
      const offset = offsets[index];
      if (!offset) return;
      // `translate` y no `transform`: no pisa el que ya tenga
      const move = item.animate(
        [{ translate: `0 ${offset}px` }, { translate: '0 0' }],
        { duration: ms, easing },
      );
      moves.set(item, move);
    });

    if (!next) body.dataset.closing = '';
    reveal = content.animate(
      { clipPath: next ? [CUT, SHOWN] : [SHOWN, CUT] },
      { duration: ms, easing, fill: 'forwards' },
    );
    reveal.onfinish = endReveal;
  }

  createEffect(() => {
    const next = isOpen();
    if (next === shown) return;
    shown = next;
    change(next);
  });
  onCleanup(() => reveal?.cancel());

  return {
    /** Lo que se dibuja de entrada; después manda `change`. */
    initial: shown,
    rootRef: (element: HTMLElement) => {
      root = element;
    },
    bodyRef: (element: HTMLElement) => {
      body = element;
    },
    contentRef: (element: HTMLElement) => {
      content = element;
    },
  };
}
