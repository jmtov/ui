import type { JSX } from 'solid-js';

export interface TabContentProps<K extends string = string> {
  current: K;
  /** Las claves de izquierda a derecha: deciden hacia dónde se desliza. */
  order: readonly K[];
  /** Dibuja la que se muestra (va un paso detrás de `current` mientras anima). */
  children: (shown: () => K) => JSX.Element;
  class?: string;
}
