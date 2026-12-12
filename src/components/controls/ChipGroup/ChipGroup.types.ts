import type { Component, JSX } from 'solid-js';

export interface ChipOption {
  id: string;
  name: string;
  /** Ícono al inicio de la pastilla. */
  icon?: Component;
}

export interface ChipGroupProps
  extends Pick<
    JSX.HTMLAttributes<HTMLElement>,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
  > {
  options: readonly ChipOption[];
  /** Los ids elegidos (selección múltiple). */
  value: readonly string[];
  onChange: (ids: string[]) => void;
  disabled?: boolean;
  class?: string;
}
