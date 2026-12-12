// Pastillas de selección múltiple que saltan de renglón.

import { For } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import Chip from '../Chip/Chip';
import FieldRow from '../FieldRow/FieldRow';
import styles from './ChipsRow.module.css';
import type { ChipsRowProps } from './ChipsRow.types';
import { toggleId } from './ChipsRow.utils';

export default function ChipsRow(props: ChipsRowProps) {
  return (
    <FieldRow
      label={props.label}
      as="fieldset"
      class={props.class}
      error={props.error}
      hint={props.hint}
    >
      <div class={styles.options} data-part="chips-row-options">
        <For each={props.options}>
          {(option) => (
            <Chip
              size="md"
              active={props.value.includes(option.id)}
              disabled={props.disabled}
              icon={
                option.icon ? <Dynamic component={option.icon} /> : undefined
              }
              onClick={() => props.onChange(toggleId(props.value, option.id))}
            >
              {option.name}
            </Chip>
          )}
        </For>
      </div>
    </FieldRow>
  );
}
