import type { JSX } from 'solid-js';

export interface TitleBarProps {
  // botones a la derecha del título; sin ellos, se dibuja solo el título
  actions?: JSX.Element;
  // clase extra para la fila (solo con `actions`)
  class?: string;
  // el título (ya dibujado)
  children: JSX.Element;
}
