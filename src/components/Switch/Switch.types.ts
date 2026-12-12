import type { JSX } from 'solid-js';

// mismos nombres que Button.tone
export type SwitchTone =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

export interface SwitchProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'checked' | 'onChange' | 'class' | 'role'
  > {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Color del interruptor encendido; por omisión, el texto del tema. */
  tone?: SwitchTone;
  class?: string; // al envoltorio
}
