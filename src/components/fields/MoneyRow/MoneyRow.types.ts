import type { TextRowProps } from '../TextRow/TextRow.types';

export interface MoneyRowProps
  extends Omit<TextRowProps, 'type' | 'inputmode' | 'inputMode'> {
  /** El de los miles; punto por omisión. */
  separator?: string;
}
