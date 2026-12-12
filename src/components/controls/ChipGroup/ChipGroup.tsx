// Pastillas de selección múltiple en una línea que se desplaza. Sin etiqueta: el nombre
// del grupo llega con aria-label o aria-labelledby.

import { For, splitProps } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import fade from '../../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../../scrollFade/useScrollFade';
import Chip from '../Chip/Chip';
import styles from './ChipGroup.module.css';
import type { ChipGroupProps } from './ChipGroup.types';
import { toggleId } from './ChipGroup.utils';

export default function ChipGroup(props: ChipGroupProps) {
  const [local, root] = splitProps(props, [
    'options',
    'value',
    'onChange',
    'disabled',
    'class',
  ]);

  const fadeRef = useScrollFade();

  return (
    <fieldset
      {...root}
      ref={fadeRef}
      class={[styles.options, fade.fade, local.class].filter(Boolean).join(' ')}
      data-part="chips-row-options"
    >
      <For each={local.options}>
        {(option) => (
          <Chip
            size="md"
            active={local.value.includes(option.id)}
            disabled={local.disabled}
            icon={option.icon ? <Dynamic component={option.icon} /> : undefined}
            onClick={() => local.onChange(toggleId(local.value, option.id))}
          >
            {option.name}
          </Chip>
        )}
      </For>
    </fieldset>
  );
}
