import type { JSX } from 'solid-js';

export interface CheckRowProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'checked' | 'onChange' | 'class'
  > {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Qué está mal; la fila lo dice debajo y la casilla queda aria-invalid. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string; // a la fila
}
