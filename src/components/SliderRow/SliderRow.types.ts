export interface SliderRowProps {
  label: string;
  /** Sin valor (undefined) el deslizador se ve sin elegir; el primer toque lo fija. */
  value: number | undefined;
  onChange: (value: number) => void;
  /** Por omisión 0. */
  min?: number;
  /** Por omisión 10. */
  max?: number;
  /** Por omisión 1. */
  step?: number;
  /** Cómo se lee el valor a la derecha; por omisión, el número. */
  format?: (value: number) => string;
  /** Textos bajo los extremos, por ejemplo «Nada» y «Mucho». */
  ends?: [string, string];
  /** Qué está mal; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string;
}
