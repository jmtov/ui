import type { Component } from 'solid-js';
import type { SwitchProps } from '../../controls/Switch/Switch.types';

export interface SwitchRowProps extends Omit<SwitchProps, 'class'> {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  /** Qué está mal; la fila lo dice debajo y el interruptor queda aria-invalid. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string; // a la fila
}
