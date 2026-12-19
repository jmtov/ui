// Acceso a `matchMedia` sin romper donde no existe (servidor, pruebas sin DOM).

const supported = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function';

/** Si `query` se cumple ahora; `false` sin `matchMedia`. */
export function readMedia(query: string): boolean {
  return supported() && window.matchMedia(query).matches;
}

/** Avisa de cada cambio de `query`; devuelve cómo dejar de escuchar. */
export function watchMedia(
  query: string,
  onChange: (matches: boolean) => void,
): () => void {
  if (!supported()) return () => {};
  const list = window.matchMedia(query);
  const listener = (event: MediaQueryListEvent) => onChange(event.matches);
  list.addEventListener('change', listener);
  return () => list.removeEventListener('change', listener);
}
