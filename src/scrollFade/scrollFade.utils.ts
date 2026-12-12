/** De qué lados queda contenido por ver. El margen de 1px absorbe los decimales. */
export function hiddenSides(box: {
  scrollLeft: number;
  clientWidth: number;
  scrollWidth: number;
}) {
  return {
    start: box.scrollLeft > 1,
    end: box.scrollLeft + box.clientWidth < box.scrollWidth - 1,
  };
}
