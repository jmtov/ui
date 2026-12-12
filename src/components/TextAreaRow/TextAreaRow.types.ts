import type { JSX } from 'solid-js';

export interface TextAreaRowProps
  extends Omit<
    JSX.TextareaHTMLAttributes<HTMLTextAreaElement>,
    'onInput' | 'value' | 'class'
  > {
  label: string;
  value: string;
  onInput: (value: string) => void;
  /** Qué está mal; la fila lo dice debajo y el texto queda aria-invalid. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string; // a la fila
}
