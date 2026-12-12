import type { Component } from 'solid-js';
import type {
  SelectGroup,
  SelectItem,
  SelectSelection,
  SelectSheetOptions,
} from '../../layers/SelectSheet/SelectSheet.types';

export interface SelectRowProps {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  items: SelectItem[];
  groups?: SelectGroup[];
  selection: SelectSelection;
  /** Los ids elegidos. */
  value: string[];
  onChange: (ids: string[]) => void;
  /** Lo que se lee cuando no hay nada elegido («Nadie», «Elegir…»). */
  placeholder: string;
  /** Cuántos títulos se muestran; el resto, «+N» (por omisión 2). */
  maxShown?: number;
  /** Con un solo elegido, su ícono o su marca acompañan al valor. */
  showLeading?: boolean;
  /** Qué está mal en este campo; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string;
  /** Opciones de la hoja que se abre. El título, por omisión, es `label`. */
  sheet?: SelectSheetOptions & { title?: string };
}
