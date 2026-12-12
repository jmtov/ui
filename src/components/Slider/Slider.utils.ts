/** El punto medio, alineado al paso: es donde cae el deslizador sin valor. */
export function middleOf(min: number, max: number, step: number): number {
  return min + Math.round((max - min) / 2 / step) * step;
}

/** Lo que muestra el deslizador: el valor, o el medio mientras no hay valor. */
export function shownValue(
  value: number | undefined,
  min: number,
  max: number,
  step: number,
): number {
  return value ?? middleOf(min, max, step);
}

/** Lo que se lee a la derecha: «—» sin valor, si no el formato (o el número). */
export function valueText(
  value: number | undefined,
  format?: (value: number) => string,
): string {
  if (value === undefined) return '—';
  return format ? format(value) : String(value);
}
