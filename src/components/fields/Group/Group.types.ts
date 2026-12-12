import type { JSX } from 'solid-js';

export interface GroupProps {
  // encabezado encima de la tarjeta
  title?: string;
  // nota al pie, debajo de la tarjeta
  hint?: string;
  // clase extra para la raíz
  class?: string;
  children: JSX.Element;
}
