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

/** Un clic que la app puede tomar; con Cmd, Ctrl, Shift, Alt o clic medio decide el navegador. */
export function isPlainClick(event: {
  defaultPrevented: boolean;
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}): boolean {
  return !(
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

/**
 * El `scrollLeft` que deja entera a la vista una pestaña, moviéndose lo menos posible. `margin` es
 * lo que asoma a su lado, para que el borde desvanecido no la tape.
 */
export function scrollToShow(
  tab: { offsetLeft: number; offsetWidth: number },
  list: { scrollLeft: number; clientWidth: number },
  margin = 0,
): number {
  const start = tab.offsetLeft - margin;
  const end = tab.offsetLeft + tab.offsetWidth + margin;
  if (start < list.scrollLeft) return Math.max(0, start);
  if (end > list.scrollLeft + list.clientWidth) return end - list.clientWidth;
  return list.scrollLeft;
}
