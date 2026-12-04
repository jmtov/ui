// Sigue a `source()` con `delayMs` de retraso: para un campo de búsqueda, no
// disparar un fetch por cada tecla.
import { createEffect, createSignal, onCleanup } from 'solid-js';

export function useDebouncedValue(
  source: () => string,
  delayMs: number,
): () => string {
  const [debounced, setDebounced] = createSignal(source());
  createEffect(() => {
    const value = source();
    const timer = setTimeout(() => setDebounced(value), delayMs);
    onCleanup(() => clearTimeout(timer));
  });
  return debounced;
}
