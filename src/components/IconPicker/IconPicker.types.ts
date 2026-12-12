import type { Component, JSX } from 'solid-js';

export interface IconOption {
  id: string;
  icon: Component;
  name: string;
}

export interface IconPickerProps
  extends Pick<
    JSX.HTMLAttributes<HTMLElement>,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
  > {
  options: readonly IconOption[];
  value: string;
  onChange: (id: string) => void;
  /** Muestra el nombre debajo de cada ícono (sirve también de rejilla de opciones). */
  showNames?: boolean;
  class?: string;
}
