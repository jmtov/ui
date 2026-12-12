import type { Component, JSX } from 'solid-js';

export interface CheckRowProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'checked' | 'onChange' | 'class'
  > {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Qué está mal; la fila lo dice debajo y la casilla queda aria-invalid. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string; // a la fila
}
