import type { JSX } from 'solid-js';

export interface GroupProps {
  // encabezado encima de la tarjeta
  title?: string;
  // botones a la derecha del título (IconButton size="xs"); el título no se
  // parte. Sin `title`, quedan solos a la derecha
  actions?: JSX.Element;
  // nota al pie, debajo de la tarjeta
  hint?: string;
  // clase extra para la raíz
  class?: string;
  children: JSX.Element;
}
