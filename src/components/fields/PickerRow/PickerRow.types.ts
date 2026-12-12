import type { Component } from 'solid-js';
import type { PickerInputProps } from '../../controls/PickerInput/PickerInput.types';

export interface PickerRowProps extends Omit<PickerInputProps, 'class'> {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  error?: string;
  // nota debajo de la fila; el error la reemplaza
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string; // a la fila
}
