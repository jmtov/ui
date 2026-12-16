import type { Component, JSX } from 'solid-js';

export interface ChoiceRowProps {
  label: string;
  /** Ícono delante de la etiqueta. */
  icon?: Component;
  /** Lo elegido ahora, tal como se muestra («Iniciativa», «Ana +2»). */
  value: string;
  /** Nada elegido: el valor («Nadie», «Elegir…») se lee como un placeholder. */
  empty?: boolean;
  /** Una marca (ícono, muestra de color) antes del valor. */
  leading?: JSX.Element;
  /** Qué está mal en este campo; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  /** Qué significa lo elegido; debajo del control, a la derecha. */
  valueText?: string;
  class?: string;
  /** Qué abre la fila; se anuncia al lector de pantalla (por omisión, `dialog`). */
  popup?: 'dialog' | 'menu';
  /** Al tocar la fila: quien la usa abre la hoja, el menú o lo que sea. */
  onClick: () => void;
}
