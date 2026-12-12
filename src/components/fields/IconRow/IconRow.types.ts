import type { Component } from 'solid-js';
import type { IconPickerProps } from '../../controls/IconPicker/IconPicker.types';

export interface IconRowProps
  extends Omit<
    IconPickerProps,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
    | 'class'
  > {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  /** Qué está mal; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string; // a la fila
}
