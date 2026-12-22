import type { JSX } from 'solid-js';

export interface TextAreaProps
  extends Omit<
    JSX.TextareaHTMLAttributes<HTMLTextAreaElement>,
    'onInput' | 'value' | 'class'
  > {
  value: string;
  onInput: (value: string) => void;
  /** Caja con borde y texto a la izquierda, para texto libre fuera de una fila. */
  boxed?: boolean;
  class?: string;
}
