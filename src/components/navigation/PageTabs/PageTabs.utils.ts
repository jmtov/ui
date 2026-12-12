/** A qué posición lleva una tecla; `undefined` si no mueve. */
export function keyTarget(
  key: string,
  index: number,
  count: number,
): number | undefined {
  const target = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    Home: 0,
    End: count - 1,
  }[key];
  if (target === undefined || target < 0 || target >= count) return undefined;
  return target;
}
