import type { Component } from 'solid-js';

export interface ChipOption {
  id: string;
  name: string;
  /** Ícono al inicio de la pastilla. */
  icon?: Component;
}

export interface ChipsRowProps {
  label: string;
  options: readonly ChipOption[];
  /** Los ids elegidos (selección múltiple). */
  value: readonly string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
  /** Qué está mal; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string;
}
