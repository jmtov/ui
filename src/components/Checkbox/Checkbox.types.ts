import type { JSX } from 'solid-js';

export interface CheckboxProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'checked' | 'onChange' | 'class'
  > {
  checked: boolean;
  onChange: (checked: boolean) => void;
  class?: string; // al envoltorio
}
