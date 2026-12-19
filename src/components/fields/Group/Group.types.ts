import type { JSX } from 'solid-js';

export interface GroupProps {
  // encabezado encima de la tarjeta
  title?: string;
  // botones a la derecha del título (IconButton size="xs"); el título no se
  // parte. Sin `title`, quedan solos a la derecha
  actions?: JSX.Element;
  // sin tarjeta: el título se dibuja como `SectionTitle` y el contenido va
  // libre debajo (grillas, listas, otros `Group`), sin borde, fondo ni
  // separadores; cada hijo conserva su estilo. Se puede anidar
  bare?: boolean;
  // nivel del encabezado con `bare`; default h3. Sin `bare` se ignora
  as?: 'h2' | 'h3';
  // nota al pie, debajo de la tarjeta
  hint?: string;
  // clase extra para la raíz
  class?: string;
  children: JSX.Element;
}
