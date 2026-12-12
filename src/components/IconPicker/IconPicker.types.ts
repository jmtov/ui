import type { Component } from 'solid-js';

export interface IconOption {
  id: string;
  icon: Component;
  name: string;
}

export interface IconPickerProps {
  label: string;
  options: readonly IconOption[];
  value: string;
  onChange: (id: string) => void;
  /** Muestra el nombre debajo de cada ícono (sirve también de rejilla de opciones). */
  showNames?: boolean;
  /** Qué está mal; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string;
}
