import type { JSX } from 'solid-js';

export interface ColorOption {
  id: string;
  // el color de la muestra (cualquier valor CSS)
  color: string;
  // nombre accesible de la muestra
  name: string;
}

export interface ColorPickerProps
  extends Pick<
    JSX.HTMLAttributes<HTMLDivElement>,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
  > {
  options: readonly ColorOption[];
  value: string;
  onChange: (id: string) => void;
  class?: string;
}
