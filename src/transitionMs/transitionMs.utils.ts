/** Duración de la transición según el CSS (0 si no hay o se pidió menos movimiento). */
export function transitionMs(element: HTMLElement): number {
  const first =
    getComputedStyle(element).transitionDuration.split(',')[0]?.trim() ?? '';
  const value = Number.parseFloat(first);
  if (!Number.isFinite(value)) return 0;
  return first.endsWith('ms') ? value : value * 1000;
}
