import type { Component, JSX } from 'solid-js';

export interface TextRowProps
  extends Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'onInput' | 'value'> {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  value: string;
  onInput: (value: string) => void;
  // al enfocar queda seleccionado, para escribir encima
  selectOnFocus?: boolean;
  // mensaje de error debajo de la fila; el campo queda con aria-invalid
  error?: string;
  // nota debajo de la fila; el error la reemplaza
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string; // a la fila
}
