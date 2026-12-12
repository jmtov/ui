import type { JSX } from 'solid-js';

export type RowTone = 'default' | 'danger';

export interface RowProps {
  leading?: JSX.Element; // al inicio (ícono, arte)
  title: string;
  description?: JSX.Element; // debajo del título; envuelve
  // hermano del área principal (un botón no puede anidar otro)
  trailing?: JSX.Element;
  onClick?: (event: MouseEvent) => void;
  // con href es un enlace; con onClick y href, un clic normal no navega
  href?: string;
  tone?: RowTone; // default "default"
  disabled?: boolean;
  class?: string; // a la raíz
}
