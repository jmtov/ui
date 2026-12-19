import {
  type Accessor,
  createEffect,
  createSignal,
  onCleanup,
  sharedConfig,
} from 'solid-js';
import { readMedia, watchMedia } from './useMediaQuery.utils';

/**
 * Si `query` se cumple ahora, y se actualiza cuando cambia. `query` puede ser
 * un accessor: al cambiar, se vuelve a medir y a escuchar.
 *
 * En el servidor devuelve `false`. En el cliente, el valor inicial ya es el
 * real (no hay parpadeo tras montar), salvo al hidratar: ahí empieza en `false`
 * para coincidir con el HTML pre-renderizado y se corrige al montar.
 *
 * Solo para decidir qué MONTAR. Si basta con cambiar un estilo, usa `@media`
 * en el CSS.
 */
export function useMediaQuery(
  query: string | Accessor<string>,
): Accessor<boolean> {
  const current = typeof query === 'function' ? query : () => query;
  const [matches, setMatches] = createSignal(
    sharedConfig.context ? false : readMedia(current()),
  );
  createEffect(() => {
    const text = current();
    setMatches(readMedia(text));
    onCleanup(watchMedia(text, setMatches));
  });
  return matches;
}
