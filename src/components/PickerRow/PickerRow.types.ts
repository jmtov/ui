import type { JSX } from 'solid-js';

export interface PickerRowProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'value' | 'onInput' | 'class'
  > {
  label: string;
  // lo que se lee en la fila
  text: string;
  type: 'date' | 'time';
  value: string;
  onInput: (value: string) => void;
  class?: string; // a la fila
  error?: string;
  // nota debajo de la fila; el error la reemplaza
  hint?: string;
}
