import type { Component } from 'solid-js';
import type { TextAreaProps } from '../../controls/TextArea/TextArea.types';

export interface TextAreaRowProps extends Omit<TextAreaProps, 'class'> {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  /** Qué está mal; la fila lo dice debajo y el texto queda aria-invalid. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string; // a la fila
}
