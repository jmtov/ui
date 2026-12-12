import type { JSX } from 'solid-js';

// mismos nombres que Button.tone
export type CheckboxTone =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

export interface CheckboxProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'checked' | 'onChange' | 'class'
  > {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Color de la casilla encendida; por omisión, el texto del tema. */
  tone?: CheckboxTone;
  class?: string; // al envoltorio
}
