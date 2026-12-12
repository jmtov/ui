import type { Component } from 'solid-js';
import type { SegmentedControlProps } from '../../controls/SegmentedControl/SegmentedControl.types';

export interface SegmentedRowProps<Id extends string>
  extends Omit<
    SegmentedControlProps<Id>,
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
