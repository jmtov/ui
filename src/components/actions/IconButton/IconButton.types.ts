import type { Component, JSX } from 'solid-js';

export type IconButtonSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
export type IconButtonVariant = 'ghost' | 'filled';
// Saca el tamaño fijo de `size` en ese eje (`width`/`height`: auto). No fuerza a
// ocupar el contenedor: lo decide el padre (flex/grid). `width: 100%` pisaría
// mal en una fila con más de un IconButton "auto".
export type IconButtonAutoSize = 'width' | 'height' | 'both';

export interface IconButtonProps
  extends Omit<
    JSX.ButtonHTMLAttributes<HTMLButtonElement>,
    'children' | 'class' | 'onClick'
  > {
  label: string; // aria-label y tooltip — el contenido es solo un ícono
  icon: Component; // se pinta con <Dynamic>
  // sin el evento: la acción llega por useTap (también en el touchend)
  onClick?: () => void;
  size?: IconButtonSize; // default "sm"
  variant?: IconButtonVariant; // default "ghost"
  autoSize?: IconButtonAutoSize; // default: ninguno, tamaño fijo por `size`
  pressed?: boolean; // estado activo (tab actual, toggle) — omitir si no aplica
  // lo que dice el tooltip; por omisión, `label`. Para dar más contexto que el nombre
  tooltip?: string;
  // al presionarlo no le quita el foco (ni la selección) a lo que lo tenía: un editor de texto
  keepFocus?: boolean;
  class?: string;
}
