// Control segmentado: chips de opciones pegadas, de las que una queda activa. Tonto.
// Sin etiqueta: el nombre del grupo llega con aria-label o aria-labelledby.
import { For, splitProps } from 'solid-js';
import { Dynamic } from 'solid-js/web';
import fade from '../../../scrollFade/scrollFade.module.css';
import { useScrollFade } from '../../../scrollFade/useScrollFade';
import Chip from '../Chip/Chip';
import styles from './SegmentedControl.module.css';
import type { SegmentedControlProps } from './SegmentedControl.types';

export default function SegmentedControl<Id extends string>(
  props: SegmentedControlProps<Id>,
) {
  const [local, root] = splitProps(props, [
    'options',
    'value',
    'disabled',
    'onChange',
    'class',
  ]);

  const fadeRef = useScrollFade();

  return (
    <fieldset
      {...root}
      ref={fadeRef}
      class={[styles.options, fade.fade, local.class].filter(Boolean).join(' ')}
      data-part="segmented-options"
    >
      <For each={local.options}>
        {(option) => (
          <Chip
            size="md"
            icon={option.icon ? <Dynamic component={option.icon} /> : undefined}
            active={local.value === option.id}
            disabled={local.disabled}
            onClick={() => local.onChange(option.id)}
          >
            {option.name}
          </Chip>
        )}
      </For>
    </fieldset>
  );
}
