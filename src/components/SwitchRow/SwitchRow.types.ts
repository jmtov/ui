import type { JSX } from 'solid-js';

export interface SwitchRowProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'checked' | 'onChange' | 'class' | 'role'
  > {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Qué está mal; la fila lo dice debajo y el interruptor queda aria-invalid. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string; // a la fila
}
