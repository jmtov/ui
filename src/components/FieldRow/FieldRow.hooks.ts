import { createEffect, createSignal } from 'solid-js';

/**
 * El mensaje de error que se pinta. Se conserva mientras la fila se pliega: si
 * no, el texto desaparecería antes de terminar de cerrarse.
 */
export function useErrorMessage(error: () => string | undefined) {
  const [message, setMessage] = createSignal(error() ?? '');
  createEffect(() => {
    const next = error();
    if (next) setMessage(next);
  });
  return message;
}
