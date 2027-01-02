import type { JSX } from 'solid-js';

export type RowTone = 'default' | 'danger';

export interface RowProps {
  leading?: JSX.Element; // al inicio (ícono, arte)
  leadingBox?: boolean; // el ícono de `leading` dentro de una caja tenue
  // dentro del área que se toca, al final: un valor o un aviso
  meta?: JSX.Element;
  chevron?: boolean; // flecha al final: la fila lleva a otra pantalla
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
