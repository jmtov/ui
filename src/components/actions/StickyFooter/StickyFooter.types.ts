import type { JSX } from 'solid-js';

export interface StickyFooterProps {
  children: JSX.Element;
  /** A la raíz: la disposición de lo que lleva (fila, columna) es de quien lo usa. */
  class?: string;
}
