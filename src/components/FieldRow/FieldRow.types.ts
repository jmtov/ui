import type { JSX } from 'solid-js';

// 'div' cuando la fila tiene varios controles, cada uno con su propio label
export type FieldRowAs = 'label' | 'fieldset' | 'div';

export interface FieldRowProps {
  label: string;
  // 'fieldset' cuando el control es un grupo (radios, chips)
  as?: FieldRowAs; // default "label"
  // mensaje de error: debajo de la fila, a todo el ancho
  error?: string;
  class?: string;
  children: JSX.Element; // el control
}
