import type { JSX } from 'solid-js';

export interface SkeletonProps {
  // ancho del hueso (cualquier valor CSS); default 100%
  width?: string;
  // alto del hueso; default una línea de texto (--font-size-md)
  height?: string;
  // radio de las esquinas; default --space-1
  radius?: string;
  // clases extra para la raíz
  class?: string;
  // estilo de quien lo usa: gana sobre width/height/radius
  style?: JSX.CSSProperties;
}
