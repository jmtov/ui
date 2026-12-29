import type { FieldInputProps } from '../FieldInput/FieldInput.types';

export interface MoneyInputProps
  extends Omit<
    FieldInputProps,
    'onInput' | 'value' | 'type' | 'inputmode' | 'inputMode'
  > {
  /** La cifra, con o sin separadores. Lo que no es cifra se muestra tal cual. */
  value: string;
  /** Recibe la cifra ya separada: `80.000`. */
  onInput: (value: string) => void;
  /** El de los miles; punto por omisión. */
  separator?: string;
}
