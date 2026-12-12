import type { JSX } from 'solid-js';

export interface FieldRowProps {
  label: string;
  // 'fieldset' cuando el control es un grupo (radios, chips)
  as?: 'label' | 'fieldset'; // default "label"
  class?: string;
  children: JSX.Element; // el control
}
