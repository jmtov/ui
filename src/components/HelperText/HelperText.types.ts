import type { JSX } from 'solid-js';

export interface HelperTextProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  // 'muted' (default) explica; 'danger' dice qué está mal y lleva icono
  tone?: 'muted' | 'danger';
}
