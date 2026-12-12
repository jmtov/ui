import type { Component, JSX } from 'solid-js';

export type ButtonVariant = 'outline' | 'solid' | 'ghost';
// significado del botón, aparte de su estilo: 'danger' para lo que elimina o
// descarta; 'accent', 'success' y 'warning' para lo que destaca o confirma.
export type ButtonTone =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'class'> {
  class?: string;
  // outline (por defecto): borde. solid: relleno. ghost: sin borde ni fondo,
  // como un tab (antes 'text').
  variant?: ButtonVariant;
  tone?: ButtonTone; // default "default"
  size?: ButtonSize; // default "md"
  icon?: Component; // al inicio; se pinta con <Dynamic>
  // estado sostenido (toggle o la opción elegida): aria-pressed y aspecto activo
  pressed?: boolean;
  // nombre accesible y tooltip para un botón que es solo ícono
  label?: string;
  // con href es un enlace (<a>) con las mismas clases e ícono. Con disabled
  // vuelve a ser un <button>.
  href?: string;
  target?: string;
  rel?: string;
  // en mousedown no le quita el foco a lo que lo tenía (un campo)
  keepFocus?: boolean;
}
