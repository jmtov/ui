import type { JSX } from 'solid-js';

export interface PickerInputProps
  extends Omit<
    JSX.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'value' | 'onInput' | 'class'
  > {
  // lo que se lee en el control
  text: string;
  type: 'date' | 'time';
  value: string;
  onInput: (value: string) => void;
  class?: string; // al envoltorio
}
