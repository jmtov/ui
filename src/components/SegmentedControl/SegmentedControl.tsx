// Control segmentado: una fila con chips de opciones, de las que una queda activa. Tonto.
import { For } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import Chip from '../Chip/Chip';
import FieldRow from '../FieldRow/FieldRow';
import styles from './SegmentedControl.module.css';
import type { SegmentedControlProps } from './SegmentedControl.types';

export default function SegmentedControl<Id extends string>(
  props: SegmentedControlProps<Id>,
) {
  return (
    <FieldRow
      label={props.label}
      as="fieldset"
      class={props.class}
      error={props.error}
      hint={props.hint}
    >
      <div class={styles.options} data-part="segmented-options">
        <For each={props.options}>
          {(option) => (
            <Chip
              size="md"
              icon={
                option.icon ? <Dynamic component={option.icon} /> : undefined
              }
              active={props.value === option.id}
              disabled={props.disabled}
              onClick={() => props.onChange(option.id)}
            >
              {option.name}
            </Chip>
          )}
        </For>
      </div>
    </FieldRow>
  );
}
