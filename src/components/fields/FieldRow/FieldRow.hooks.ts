import { createEffect, createSignal } from 'solid-js';

/**
 * El último texto que hubo. Se conserva mientras su hueco se pliega: si no, el
 * texto desaparecería antes de terminar de cerrarse.
 */
export function useRetainedText(source: () => string | undefined) {
  const [text, setText] = createSignal(source() ?? '');
  createEffect(() => {
    const next = source();
    if (next) setText(next);
  });
  return text;
}
