import type { Component } from 'solid-js';

export interface SegmentedOption<Id extends string> {
  id: Id;
  name: string;
  icon?: Component;
}

export interface SegmentedControlProps<Id extends string> {
  label: string;
  options: readonly SegmentedOption<Id>[];
  value: Id;
  disabled?: boolean;
  onChange: (id: Id) => void;
  /** Qué está mal; la fila lo dice debajo. */
  error?: string;
  /** Nota debajo de la fila; el error la reemplaza. */
  hint?: string;
  class?: string;
}
