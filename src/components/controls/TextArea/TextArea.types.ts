import type { JSX } from 'solid-js';

export interface TextAreaProps
  extends Omit<
    JSX.TextareaHTMLAttributes<HTMLTextAreaElement>,
    'onInput' | 'value' | 'class'
  > {
  value: string;
  onInput: (value: string) => void;
  class?: string;
}
