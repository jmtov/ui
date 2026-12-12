import type { Component, JSX } from 'solid-js';

export interface SegmentedOption<Id extends string> {
  id: Id;
  name: string;
  icon?: Component;
}

export interface SegmentedControlProps<Id extends string>
  extends Pick<
    JSX.HTMLAttributes<HTMLElement>,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
  > {
  options: readonly SegmentedOption<Id>[];
  value: Id;
  disabled?: boolean;
  onChange: (id: Id) => void;
  class?: string;
}
