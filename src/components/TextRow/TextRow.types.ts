import type { JSX } from 'solid-js';

export interface TextRowProps
  extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'onInput' | 'value'> {
  label: string;
  value: string;
  onInput: (value: string) => void;
  // al enfocar queda seleccionado, para escribir encima
  selectOnFocus?: boolean;
  class?: string; // a la fila
}
