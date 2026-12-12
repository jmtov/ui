import type { JSX } from 'solid-js';

export interface HelperTextProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  // 'muted' (default) explica; 'danger' dice qué está mal y lleva icono
  tone?: 'muted' | 'danger';
  // false cuando el icono de error ya está en otro lado (la fila, en su etiqueta)
  icon?: boolean;
}
