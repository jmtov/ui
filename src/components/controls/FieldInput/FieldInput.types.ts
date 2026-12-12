import type { JSX } from 'solid-js';

export interface FieldInputProps
  extends JSX.InputHTMLAttributes<HTMLInputElement> {
  class?: string; // se suma a la clase del campo
}
