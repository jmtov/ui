// Dónde cae el menú respecto de su botón.
export interface MenuPlacement {
  // lado del botón: debajo (por defecto) o encima
  side: 'bottom' | 'top';
  // alto máximo de ese lado; lo que no cabe se desplaza
  maxHeight: number;
}
