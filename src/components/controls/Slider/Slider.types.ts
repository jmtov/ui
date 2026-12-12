import type { JSX } from 'solid-js';

export interface SliderProps
  extends Pick<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
  > {
  /** Sin valor (undefined) el deslizador se ve sin elegir; el primer toque lo fija. */
  value: number | undefined;
  onChange: (value: number) => void;
  /** Por omisión 0. */
  min?: number;
  /** Por omisión 10. */
  max?: number;
  /** Por omisión 1. */
  step?: number;
  /** Muestra el valor a la derecha, grande. */
  showValue?: boolean;
  /** Cómo se lee el valor (a la derecha y al lector de pantalla). */
  format?: (value: number) => string;
  /** Textos bajo los extremos, por ejemplo «Nada» y «Mucho». */
  ends?: [string, string];
  class?: string; // al envoltorio
}
